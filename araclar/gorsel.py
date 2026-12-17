# Pollinations.ai (ücretsiz, anahtarsız) ile menü arka planı adayları üretir -> aday/*.webp
import sys,urllib.parse,urllib.request,io,os,time
from PIL import Image
prompt=sys.argv[1];seeds=[int(x) for x in sys.argv[2].split(',')]
os.makedirs('aday',exist_ok=True)
for sd in seeds:
    u='https://image.pollinations.ai/prompt/'+urllib.parse.quote(prompt)+f'?width=1920&height=1080&nologo=true&seed={sd}&model=flux&enhance=false'
    for t in range(4):
        try:
            b=urllib.request.urlopen(urllib.request.Request(u,headers={'User-Agent':'otuken'}),timeout=240).read()
            im=Image.open(io.BytesIO(b)).convert('RGB');im.save(f'aday/menu_{sd}.webp',quality=86);print('ok',sd,im.size);break
        except Exception as e:
            print('hata',sd,e);time.sleep(20)
