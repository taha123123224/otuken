import bpy,sys
import os;f=os.environ["F"]
bpy.ops.wm.read_factory_settings(use_empty=True)
bpy.ops.wm.usd_import(filepath=f)
for o in bpy.data.objects:
    print(o.type,o.name,o.parent.name if o.parent else '-',[round(x,3) for x in o.dimensions],len(o.data.vertices) if o.type=='MESH' else '')
for a in bpy.data.actions:print('ACTION',a.name,a.frame_range[:])
arm=[o for o in bpy.data.objects if o.type=='ARMATURE']
if arm:
    A=arm[0];mw=A.matrix_world
    def walk(b,d):
        h=mw@b.head_local;print('  '*d+b.name,[round(x,2) for x in h],len(b.children))
        for c in b.children:walk(c,d+1)
    for b in A.data.bones:
        if not b.parent:walk(b,0)
