import bpy,os,bmesh,math
from mathutils import Vector
F=os.environ['F'];OUT=os.environ['OUT'];KEEP=os.environ.get('KEEP','');DEC=os.environ.get('DEC','');TEX=int(os.environ.get('TEX','1024'))
bpy.ops.wm.read_factory_settings(use_empty=True)
bpy.ops.wm.usd_import(filepath=F)
keep=set(KEEP.split(',')) if KEEP else None
for o in list(bpy.data.objects):
    if o.type=='MESH' and keep is not None and o.name not in keep:bpy.data.objects.remove(o,do_unlink=True)
# decimate
for spec in [x for x in DEC.split(',') if x]:
    n,r=spec.split(':');o=bpy.data.objects.get(n)
    if not o:continue
    m=o.modifiers.new('dec','DECIMATE');m.ratio=float(r);bpy.context.view_layer.objects.active=o
    # move decimate before armature
    while o.modifiers.find('dec')>0:bpy.ops.object.modifier_move_up(modifier='dec')
    bpy.ops.object.modifier_apply(modifier='dec')
    print('decimated',n,len(o.data.vertices))
# shrink images
for im in bpy.data.images:
    if im.size[0]>TEX:
        s=TEX/im.size[0];im.scale(TEX,max(1,int(im.size[1]*s)))
    print('img',im.name,im.size[:])
for a in bpy.data.actions:print('act',a.name,a.frame_range[:])
bpy.ops.export_scene.gltf(filepath=OUT,export_format='GLB',export_image_format='WEBP',export_image_quality=82,export_animations=True,export_skins=True,export_apply=False,export_yup=True,export_texcoords=True,export_normals=True,export_tangents=False,export_materials='EXPORT')
print('OUT',os.path.getsize(OUT))
