import bpy,os,math
from mathutils import Vector
F=os.environ['F'];OUT=os.environ['OUT']
bpy.ops.wm.read_factory_settings(use_empty=True)
bpy.ops.wm.usd_import(filepath=F)
me=[o for o in bpy.data.objects if o.type=='MESH'][0]
# bake transforms
bpy.ops.object.select_all(action='DESELECT');me.select_set(True);bpy.context.view_layer.objects.active=me
mw=me.matrix_world.copy();me.parent=None;me.matrix_world=mw
bpy.ops.object.transform_apply(location=True,rotation=True,scale=True)
V=[v.co.copy() for v in me.data.vertices]
xs=[v.x for v in V];ys=[v.y for v in V];zs=[v.z for v in V]
ex,ey,ez=max(xs)-min(xs),max(ys)-min(ys),max(zs)-min(zs);print('ext',ex,ey,ez)
# up axis = smallest? assume z up
z0=min(zs);H=ez
LA=0 if ex>=ey else 1;SA=1-LA
co=lambda v,a:(v.x,v.y)[a]
lmin=min(co(v,LA) for v in V);lmax=max(co(v,LA) for v in V);L=lmax-lmin;smid=sum(co(v,SA) for v in V)/len(V)
def endz(lo,hi):
    s=[v.z for v in V if lo<=co(v,LA)<=hi];return sum(s)/max(1,len(s))
front=1 if endz(lmax-.15*L,lmax)>endz(lmin,lmin+.15*L) else -1
print('LA',LA,'front',front)
def P(l,s,z):  # l: 0..1 back->front
    a=lmin+(l if front>0 else 1-l)*L;r=[0,0,z];r[LA]=a;r[SA]=s;return Vector(r)
lp=lambda v:((co(v,LA)-lmin)/L) if front>0 else ((lmax-co(v,LA))/L)
# feet clusters
feet={}
for v in V:
    if v.z<z0+.18*H:
        k=('F' if lp(v)>.5 else 'B')+('L' if co(v,SA)>smid else 'R');feet.setdefault(k,[]).append(v)
FC={k:(sum(lp(v) for v in vs)/len(vs),sum(co(v,SA) for v in vs)/len(vs)) for k,vs in feet.items()};print(FC)
lb=(FC['BL'][0]+FC['BR'][0])/2;lf=(FC['FL'][0]+FC['FR'][0])/2
arm_d=bpy.data.armatures.new('rig');arm=bpy.data.objects.new('rig',arm_d);bpy.context.collection.objects.link(arm)
bpy.context.view_layer.objects.active=arm;bpy.ops.object.mode_set(mode='EDIT')
def bone(n,h,t,par=None):
    b=arm_d.edit_bones.new(n);b.head=h;b.tail=t
    if par:b.parent=arm_d.edit_bones[par]
    return b
hipP=P(lb,smid,z0+.62*H);chP=P(lf,smid,z0+.66*H)
bone('hips',hipP,P((lb+lf)/2,smid,z0+.64*H));bone('chest',P((lb+lf)/2,smid,z0+.64*H),chP,'hips')
bone('neck',chP,P(min(.93,lf+.14),smid,z0+.82*H),'chest');bone('head',P(min(.93,lf+.14),smid,z0+.82*H),P(1.0,smid,z0+.72*H),'neck')
bone('tail1',hipP,P(max(.02,lb-.12),smid,z0+.6*H),'hips');bone('tail2',P(max(.02,lb-.12),smid,z0+.6*H),P(0,smid,z0+.45*H),'tail1')
legs={}
for k,(l,s) in FC.items():
    par='chest' if k[0]=='F' else 'hips'
    bone('leg'+k+'_u',P(l,s,z0+.6*H),P(l,s,z0+.32*H),par);bone('leg'+k+'_l',P(l,s,z0+.32*H),P(l,s,z0+.07*H),'leg'+k+'_u');bone('leg'+k+'_f',P(l,s,z0+.07*H),P(l+.04,s,z0+.0*H),'leg'+k+'_l')
bpy.ops.object.mode_set(mode='OBJECT')
# weights
for b in arm_d.bones:me.vertex_groups.new(name=b.name)
chain=[('tail2',0.0),('tail1',max(.02,lb-.12)),('hips',lb),('chest',(lb+lf)/2),('neck',lf),('head',min(.93,lf+.14)),('head',1.0)]
def segw(v):
    t=lp(v);
    for i in range(len(chain)-1):
        a,ta=chain[i];b,tb=chain[i+1]
        if t<=tb or i==len(chain)-2:
            u=0 if tb==ta else max(0,min(1,(t-ta)/(tb-ta)));return [(a,1-u),(b,u)]
legR=.11
for i,v in enumerate(me.data.vertices):
    c=v.co;w={}
    best=None
    for k,(l,s) in FC.items():
        d=math.hypot((lp(c)-l)*L,co(c,SA)-s)
        if best is None or d<best[0]:best=(d,k)
    hz=(c.z-z0)/H
    legness=0
    if best and best[0]<legR*L*1.2 and hz<.62:
        legness=max(0,min(1,(.6-hz)/.12))
    for n,ww in segw(c):w[n]=w.get(n,0)+ww*(1-legness)
    if legness>0:
        k=best[1]
        if hz>.32:u=(hz-.32)/.28;w['leg'+k+'_u']=w.get('leg'+k+'_u',0)+legness*min(1,1-u*0.3);w['leg'+k+'_l']=w.get('leg'+k+'_l',0)+legness*max(0,.3-u)*0
        elif hz>.07:u=(hz-.07)/.25;w['leg'+k+'_l']=w.get('leg'+k+'_l',0)+legness*(1-max(0,u-.7)/.3*.5);w['leg'+k+'_u']=w.get('leg'+k+'_u',0)+legness*max(0,u-.7)/.3*.5
        else:w['leg'+k+'_f']=w.get('leg'+k+'_f',0)+legness*.7;w['leg'+k+'_l']=w.get('leg'+k+'_l',0)+legness*.3
    s=sum(w.values()) or 1
    for n,ww in w.items():
        if ww>0:me.vertex_groups[n].add([i],ww/s,'REPLACE')
md=me.modifiers.new('arm','ARMATURE');md.object=arm;me.parent=arm
for im in bpy.data.images:
    if im.size[0]>2048:im.scale(2048,2048)
bpy.ops.export_scene.gltf(filepath=OUT,export_format='GLB',export_image_format='WEBP',export_image_quality=82,export_animations=False,export_skins=True,export_yup=True)
print('OUT',os.path.getsize(OUT))
