# Resize and recolour the Quaternius textures (CC0) for the game: 1024px JPEG, class colour variants of the outfits.
import sys,os,numpy as np
from PIL import Image
UBC=sys.argv[1];MCO=sys.argv[2];OUT=sys.argv[3]
def load(p,n=1024):return Image.open(p).convert('RGB').resize((n,n),Image.LANCZOS)
def save(im,name,q=82):im.save(os.path.join(OUT,name),quality=q,optimize=True,progressive=False)
B=os.path.join(UBC,'Base Characters','Godot - UE');O=os.path.join(MCO,'Textures');H=os.path.join(UBC,'Hairstyles','Textures')
for g in ['Male','Female']:
  save(load(os.path.join(B,f'T_Superhero_{g}_'+('Dark.png' if g=='Male' else 'Dark_BaseColor.png'))),f'sh_{g}_col.jpg')
  save(load(os.path.join(B,f'T_Superhero_{g}_Normal.png')),f'sh_{g}_nrm.jpg',88)
  save(load(os.path.join(B,f'T_Superhero_{g}_Roughness.png'),512),f'sh_{g}_rgh.jpg')
  save(load(os.path.join(O,'Base',f'T_Regular_{g}_Dark_BaseColor.png')),f'rg_{g}_col.jpg')
  save(load(os.path.join(O,'Base',f'T_Regular_{g}_Normal.png')),f'rg_{g}_nrm.jpg',88)
  save(load(os.path.join(O,'Base',f'T_Regular_{g}_Roughness.png'),512),f'rg_{g}_rgh.jpg')
for k in ['1','2']:
  save(load(os.path.join(H,f'T_Hair_{k}_BaseColor.png'),512),f'hair{k}_col.jpg')
  save(load(os.path.join(H,f'T_Hair_{k}_Normal.png'),512),f'hair{k}_nrm.jpg',88)
save(load(os.path.join(B,'T_Eye_Brown.png'),256),'eye_col.jpg')
for o in ['Ranger','Peasant']:
  save(load(os.path.join(O,o,f'T_{o}_Normal.png')),f'{o.lower()}_nrm.jpg',88)
  save(load(os.path.join(O,o,f'T_{o}_ORM.png')),f'{o.lower()}_orm.jpg',88)
save(load(os.path.join(O,'Ranger','T_Ranger_BaseColor.png')),'ranger_col.jpg')
save(load(os.path.join(O,'Ranger','T_Ranger_3_BaseColor.png')),'ranger3_col.jpg')
save(load(os.path.join(O,'Peasant','T_Peasant_BaseColor.png')),'peasant_col.jpg')
save(load(os.path.join(O,'Peasant','T_Peasant_2_BaseColor.png')),'peasant2_col.jpg')
