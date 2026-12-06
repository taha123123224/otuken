# Mixamo FBX (user's Adobe account; in-game use allowed, raw files not redistributed) -> small animation-only GLB
import bpy,sys,os
src,out=sys.argv[sys.argv.index('--')+1:][:2]
KEEP={'Hips','Spine','Spine1','Spine2','Neck','Head','LeftShoulder','LeftArm','LeftForeArm','LeftHand','RightShoulder','RightArm','RightForeArm','RightHand','LeftUpLeg','LeftLeg','LeftFoot','LeftToeBase','RightUpLeg','RightLeg','RightFoot','RightToeBase'}
bpy.ops.wm.read_factory_settings(use_empty=True)
bpy.ops.import_scene.fbx(filepath=src,automatic_bone_orientation=False,ignore_leaf_bones=True)
arm=[o for o in bpy.data.objects if o.type=='ARMATURE'][0]
for o in list(bpy.data.objects):
    if o.type!='ARMATURE':bpy.data.objects.remove(o,do_unlink=True)
bpy.context.view_layer.objects.active=arm;bpy.ops.object.mode_set(mode='EDIT')
for b in list(arm.data.edit_bones):
    if b.name.split(':')[-1] not in KEEP:arm.data.edit_bones.remove(b)
bpy.ops.object.mode_set(mode='OBJECT')
act=arm.animation_data.action if arm.animation_data else None
if act:
    for fc in list(act.fcurves):
        nm=fc.data_path.split('"')[1].split(':')[-1] if '"' in fc.data_path else ''
        if (nm and nm not in KEEP) or fc.data_path.endswith('scale') or (fc.data_path.endswith('location') and nm!='Hips'):act.fcurves.remove(fc)
    act.name='clip'
bpy.ops.export_scene.gltf(filepath=out,export_format='GLB',export_animations=True,export_frame_step=2,export_optimize_animation_size=True,export_skins=False,export_materials='NONE',export_yup=True)
