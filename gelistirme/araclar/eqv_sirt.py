import bpy,mathutils
A="/tmp/kk/addons/kaykit_character_pack_adventures/Assets/gltf/"
bpy.ops.wm.read_factory_settings(use_empty=True)
outs=[]
for nm,f in [('b_sadak','quiver.gltf'),('b_ok','arrow_bundle.gltf')]:
    before=set(bpy.data.objects);bpy.ops.import_scene.gltf(filepath=A+f);new=[o for o in bpy.data.objects if o not in before and o.type=='MESH']
    o=new[0];me=o.data.copy();me.transform(o.matrix_world)
    vs=[v.co for v in me.vertices];mn=mathutils.Vector([min(v[i] for v in vs) for i in range(3)]);mx=mathutils.Vector([max(v[i] for v in vs) for i in range(3)]);c=(mn+mx)/2;s=max(mx-mn)
    for v in me.vertices:v.co=(v.co-c)/s
    no=bpy.data.objects.new(nm,me);bpy.context.scene.collection.objects.link(no);outs.append(no);print(nm,tuple(round(x,2) for x in (mx-mn)/s))
bpy.ops.object.select_all(action='DESELECT')
for o in outs:o.select_set(True)
bpy.ops.export_scene.gltf(filepath='/home/claude/kkx/out/eqv_sirt.glb',use_selection=True,export_format='GLB',export_yup=True)
