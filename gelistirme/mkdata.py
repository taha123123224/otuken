import base64,json
A='/home/claude/assets/'
b=lambda p:base64.b64encode(open(A+p,'rb').read()).decode()
tex={k:b(f'tex/c_{k}.jpg') for k in ['war','nin','sura','sham']}
tex.update({'p1':b('tex/peasant_col.jpg'),'p2':b('tex/peasant2_col.jpg'),'r3':b('tex/ranger3_col.jpg')})
d={'male':b('glb/hero_male.glb'),'female':b('glb/hero_female.glb'),'tex':tex}
open('/home/claude/src/hc.js','w').write('// Ötüken hero bodies: Quaternius Universal Base Characters + Modular Character Outfits - Fantasy (CC0 1.0)\nconst HERO_C='+json.dumps(d)+';\n')
