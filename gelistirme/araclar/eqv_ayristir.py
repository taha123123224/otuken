import bpy,mathutils,json,sys
A="/tmp/kk/addons/kaykit_character_pack_adventures/"
S="/tmp/ksk/addons/kaykit_character_pack_skeletons/"
JOBS={ # out-name: (file, object, kind)
 'h_sovalye':(A+"Characters/gltf/Knight.glb","Knight_Helmet",'head'),
 'h_boynuz':(A+"Characters/gltf/Barbarian.glb","Barbarian_Hat",'head'),
 'h_buyucu':(A+"Characters/gltf/Mage.glb","Mage_Hat",'head'),
 'h_kemik':(S+"Characters/gltf/Skeleton_Warrior.glb","Skeleton_Warrior_Helmet",'head'),
 'h_kukuleta':(S+"Characters/gltf/Skeleton_Rogue.glb","Skeleton_Rogue_Hood",'head'),
 'h_sapka':(S+"Characters/gltf/Skeleton_Mage.glb","Skeleton_Mage_Hat",'head'),
 'c_sovalye':(A+"Characters/gltf/Knight.glb","Knight_Cape",'chest'),
 'c_barbar':(A+"Characters/gltf/Barbarian.glb","Barbarian_Cape",'chest'),
 'c_buyucu':(A+"Characters/gltf/Mage.glb","Mage_Cape",'chest'),
 'c_haydut':(A+"Characters/gltf/Rogue.glb","Rogue_Cape",'chest'),
 'c_kemik':(S+"Characters/gltf/Skeleton_Rogue.glb","Skeleton_Rogue_Cape",'chest'),
 's_rozet':(A+"Characters/gltf/Knight.glb","Badge_Shield",'shield'),
 's_dortgen':(A+"Characters/gltf/Knight.glb","Rectangle_Shield",'shield'),
 's_yuvarlak':(A+"Characters/gltf/Knight.glb","Round_Shield",'shield'),
 's_diken':(A+"Characters/gltf/Knight.glb","Spike_Shield",'shield'),
 's_barbar':(A+"Characters/gltf/Barbarian.glb","Barbarian_Round_Shield",'shield'),
}
meta={}
bpy.ops.wm.read_factory_settings(use_empty=True)
# reference: knight head bbox relative to head bone, body/shoulder metrics
def imp(f):
    before=set(bpy.data.objects);bpy.ops.import_scene.gltf(filepath=f);new=[o for o in bpy.data.objects if o not in before]
    for o in new:
        if o.type=='ARMATURE':o.data.pose_position='REST'
    bpy.context.view_layer.update();return new
def wverts(o):
    dg=bpy.context.evaluated_depsgraph_get();e=o.evaluated_get(dg);me=e.to_mesh();r=[o.matrix_world@v.co for v in me.vertices];e.to_mesh_clear();return r
def bbox(vs):
    mn=mathutils.Vector((min(v.x for v in vs),min(v.y for v in vs),min(v.z for v in vs)));mx=mathutils.Vector((max(v.x for v in vs),max(v.y for v in vs),max(v.z for v in vs)));return mn,mx
cache={}
def load(f):
    if f in cache:return cache[f]
    new=imp(f);arm=[o for o in new if o.type=='ARMATURE'][0]
    d={'objs':{o.name.split('.')[0]:o for o in new},'arm':arm};cache[f]=d;return d
K=load(A+"Characters/gltf/Knight.glb")
def bw(d,b):return d['arm'].matrix_world@d['arm'].data.bones[b].head_local
hv=wverts(K['objs']['Knight_Head']);hmn,hmx=bbox(hv);hc=(hmn+hmx)/2;hd=hmx-hmn;hoff=hc-bw(K,'head')
bv=wverts(K['objs']['Knight_Body']);bmn,bmx=bbox(bv)
shw=(bw(K,'upperarm.l')-bw(K,'upperarm.r')).length
print("HEAD",tuple(hd),"SHW",shw,"BODY",tuple(bmx-bmn))
outcol=bpy.data.collections.new('OUT');bpy.context.scene.collection.children.link(outcol)
groups={'head':[],'chest':[],'shield':[]}
for name,(f,on,kind) in JOBS.items():
    d=load(f);o=d['objs'][on];vs=wverts(o)
    if kind=='head':
        c=bw(d,'head')+hoff;M=lambda v:mathutils.Vector(((v.x-c.x)/hd.x,(v.y-c.y)/hd.y,(v.z-c.z)/hd.z))
    elif kind=='chest':
        c=bw(d,'chest');M=lambda v:(v-c)/shw
    else:
        mn,mx=bbox(vs);c=(mn+mx)/2;s=max(mx.x-mn.x,mx.z-mn.z);M=lambda v:(v-c)/s
    me=o.data.copy();me.transform(o.matrix_world)  # rest pose world (data is unaffected by pose; matrix_world uses rest since REST)
    for v in me.vertices:v.co=M(v.co)
    me.transform(mathutils.Matrix.Identity(4))
    no=bpy.data.objects.new(name,me);outcol.objects.link(no)
    vs2=[v.co for v in me.vertices];mn,mx=bbox(vs2)
    meta[name]={'kind':kind,'verts':len(me.vertices),'tris':sum(len(p.vertices)-2 for p in me.polygons),'min':[round(x,3) for x in mn],'max':[round(x,3) for x in mx],'src':on,'file':f.split('/')[-1]}
    groups[kind].append(no)
# hide everything else, export per group
for kind,fn in [('head','eqv_bas'),('chest','eqv_pel'),('shield','eqv_kal')]:
    bpy.ops.object.select_all(action='DESELECT')
    for o in groups[kind]:o.select_set(True)
    bpy.ops.export_scene.gltf(filepath='/home/claude/kkx/out/'+fn+'.glb',use_selection=True,export_format='GLB',export_yup=True,export_apply=True,export_image_format='WEBP' if False else 'AUTO')
json.dump({'meta':meta,'head':list(hd),'shw':shw},open('/home/claude/kkx/out/meta.json','w'),indent=1)
