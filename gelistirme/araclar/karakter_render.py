# Tripo gövdesini duruşla render eder: blender -b -P pose.py -- in.glb out.png [yaw] [w h] [armdown]
import bpy,sys,math
from mathutils import Vector,Euler
a=sys.argv[sys.argv.index('--')+1:];IN,OUT=a[0],a[1];YAW=float(a[2]) if len(a)>2 else 0.35;W=int(a[3]) if len(a)>3 else 600;H=int(a[4]) if len(a)>4 else 800;AD=float(a[5]) if len(a)>5 else 62;AX=a[6] if len(a)>6 else 'X';SG=float(a[7]) if len(a)>7 else 1
bpy.ops.wm.read_factory_settings(use_empty=True);sc=bpy.context.scene
bpy.ops.import_scene.gltf(filepath=IN)
arm=[o for o in bpy.data.objects if o.type=='ARMATURE'][0]
bpy.context.view_layer.objects.active=arm;bpy.ops.object.mode_set(mode='POSE')
def rot(name,ax,deg):
    for pb in arm.pose.bones:
        if pb.name.endswith(name):
            pb.rotation_mode='XYZ';r=list(pb.rotation_euler);r['XYZ'.index(ax)]+=math.radians(deg);pb.rotation_euler=r;return pb
RAX=a[8] if len(a)>8 else AX;RSG=float(a[9]) if len(a)>9 else SG
for s,sg in (('Left',1),('Right',-1)):
    ax,sgn=(RAX,RSG) if s=='Right' else (AX,SG)
    rot(s+'Arm',ax,sg*AD*sgn);rot(s+'ForeArm',ax,sg*14*sgn);rot(s+'ForeArm','X',-10)
    for f in ('Index','Middle','Ring','Pinky'):
        for k in (1,2,3):rot(f'{s}Hand{f}{k}','X',38 if k==1 else 45)
rot('Spine','X',-3);rot('Head','X',4)
rot('LeftUpLeg','Z',-4);rot('RightUpLeg','Z',4)
bpy.ops.object.mode_set(mode='OBJECT')
for o in bpy.data.objects:
    if o.parent is None:o.rotation_mode='XYZ';o.rotation_euler[2]+=YAW
bpy.context.view_layer.update()
dg=bpy.context.evaluated_depsgraph_get();mn=Vector((1e9,)*3);mx=Vector((-1e9,)*3)
for o in bpy.data.objects:
    if o.type=='MESH':
        ev=o.evaluated_get(dg);me=ev.to_mesh()
        for v in me.vertices:
            w=ev.matrix_world@v.co;mn=Vector(map(min,mn,w));mx=Vector(map(max,mx,w))
        ev.to_mesh_clear()
hgt=mx.z-mn.z;cz=(mn.z+mx.z)/2;print('BB',tuple(mn),tuple(mx))
cam=bpy.data.objects.new('c',bpy.data.cameras.new('c'));sc.collection.objects.link(cam);sc.camera=cam
cam.data.lens=85;d=hgt*2.35;cam.location=((mn.x+mx.x)/2,(mn.y+mx.y)/2-d,cz+hgt*.36);cam.rotation_euler=(math.radians(89.5),0,0)
def L(n,loc,e,c,sz=3):
    l=bpy.data.lights.new(n,'AREA');l.energy=e;l.color=c;l.size=sz;o=bpy.data.objects.new(n,l);o.location=loc;sc.collection.objects.link(o)
    o.rotation_euler=(Vector((0,0,cz))-Vector(loc)).to_track_quat('-Z','Y').to_euler()
L('key',(2.5,-3,cz+2.2),900,(1,.9,.78));L('fill',(-3,-2.5,cz+.4),220,(.6,.7,1));L('rim',(-1.6,3,cz+2),1400,(1,.62,.3),2);L('rim2',(2.2,2.6,cz+1.2),900,(.5,.7,1),2)
w=bpy.data.worlds.new('w');sc.world=w;w.use_nodes=True;w.node_tree.nodes['Background'].inputs[0].default_value=(.03,.03,.04,1)
sc.render.engine='BLENDER_EEVEE';sc.render.resolution_x=W;sc.render.resolution_y=H;sc.render.film_transparent=True
try:sc.eevee.taa_render_samples=24
except:pass
sc.view_settings.view_transform='AgX'
try:sc.view_settings.look='AgX - Punchy'
except:pass
sc.render.filepath=OUT;bpy.ops.render.render(write_still=True)
