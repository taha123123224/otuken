# Mixamo FBX -> small animation-only GLB (Blender 4.4+/5.x: layered actions).
# Same output as mx2glb.py: armature with the 22 body bones, one clip, no mesh/skin/materials.
# usage: blender -b --factory-startup --python mx2glb5.py -- in.fbx out.glb [frame_step]
import bpy, sys
args = sys.argv[sys.argv.index('--') + 1:]
src, out = args[:2]
step = int(args[2]) if len(args) > 2 else 1
KEEP = {'Hips','Spine','Spine1','Spine2','Neck','Head','LeftShoulder','LeftArm','LeftForeArm','LeftHand','RightShoulder','RightArm','RightForeArm','RightHand','LeftUpLeg','LeftLeg','LeftFoot','LeftToeBase','RightUpLeg','RightLeg','RightFoot','RightToeBase'}
bpy.ops.wm.read_factory_settings(use_empty=True)
bpy.ops.import_scene.fbx(filepath=src, automatic_bone_orientation=False, ignore_leaf_bones=True)
arm = [o for o in bpy.data.objects if o.type == 'ARMATURE'][0]
for o in list(bpy.data.objects):
    if o.type != 'ARMATURE':
        bpy.data.objects.remove(o, do_unlink=True)
bpy.context.view_layer.objects.active = arm
bpy.ops.object.mode_set(mode='EDIT')
for b in list(arm.data.edit_bones):
    if b.name.split(':')[-1] not in KEEP:
        arm.data.edit_bones.remove(b)
bpy.ops.object.mode_set(mode='OBJECT')
act = arm.animation_data.action
act.name = 'clip'
f0, f1 = act.frame_range
bpy.context.scene.frame_start, bpy.context.scene.frame_end = int(f0), int(f1)
# drop scale keys and location keys of every bone except Hips
def channel_lists(a):
    if hasattr(a, 'layers') and len(a.layers):
        for L in a.layers:
            for s in L.strips:
                for cb in s.channelbags:
                    yield cb.fcurves
    elif hasattr(a, 'fcurves'):
        yield a.fcurves
removed = 0
for fcs in channel_lists(act):
    for fc in list(fcs):
        nm = fc.data_path.split('"')[1].split(':')[-1] if '"' in fc.data_path else ''
        if (nm and nm not in KEEP) or fc.data_path.endswith('scale') or (fc.data_path.endswith('location') and nm != 'Hips'):
            fcs.remove(fc); removed += 1
print('removed fcurves', removed, 'frames', f0, f1)
bpy.ops.export_scene.gltf(filepath=out, export_format='GLB', export_animations=True, export_frame_step=step,
                          export_optimize_animation_size=True, export_skins=False, export_materials='NONE', export_yup=True)
print('OK', out)
