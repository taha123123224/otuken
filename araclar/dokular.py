# Poly Haven (CC0) arazi dokularını indirir, 1024 webp'e çevirir: veri/ph_<ad>_c.webp (renk), veri/ph_<ad>_n.webp (normal, OpenGL)
import json,urllib.request,io,sys,os
from PIL import Image
IDS=sys.argv[1].split(',')
os.makedirs('veri',exist_ok=True)
def get(u):
    r=urllib.request.Request(u,headers={'User-Agent':'otuken-doku/1.0'});return urllib.request.urlopen(r,timeout=60).read()
for i in IDS:
    j=json.loads(get('https://api.polyhaven.com/files/'+i))
    for key,suf in (('Diffuse','c'),('nor_gl','n')):
        try:
            u=j[key]['1k']['jpg']['url']
        except Exception:
            print('yok',i,key);continue
        im=Image.open(io.BytesIO(get(u))).convert('RGB').resize((1024,1024),Image.LANCZOS)
        out='veri/ph_%s_%s.webp'%(i,suf);im.save(out,'WEBP',quality=84 if suf=='c' else 88,method=6)
        print(out,os.path.getsize(out))
