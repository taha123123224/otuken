# Pollinations.ai (ücretsiz, anahtarsız) ile görsel adayları üretir -> aday/*.webp
# Kullanım: gorsel.py "<prompt>" "11,27"  ya da  gorsel.py '[{"ad":"s1","prompt":"...","seed":5}, ...]' ""
import sys,urllib.parse,urllib.request,io,os,time,json
from PIL import Image
os.makedirs('aday',exist_ok=True)
if sys.argv[1].lstrip().startswith('['):
    isler=[(j['ad'],j['prompt'],int(j.get('seed',1))) for j in json.loads(sys.argv[1])]
else:
    isler=[('menu_%s'%s,sys.argv[1],int(s)) for s in sys.argv[2].split(',')]
for ad,prompt,sd in isler:
    u='https://image.pollinations.ai/prompt/'+urllib.parse.quote(prompt)+f'?width=1920&height=1080&nologo=true&seed={sd}&model=flux&enhance=false'
    for t in range(5):
        try:
            b=urllib.request.urlopen(urllib.request.Request(u,headers={'User-Agent':'otuken'}),timeout=240).read()
            im=Image.open(io.BytesIO(b)).convert('RGB');im.save(f'aday/{ad}.webp',quality=90);print('ok',ad,im.size);break
        except Exception as e:
            print('hata',ad,e);time.sleep(25)
    time.sleep(8)
