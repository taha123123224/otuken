# render çıktılarından atlas + ic4.js üretir
import glob,os,json
from PIL import Image, ImageFilter, ImageEnhance
SRC='/tmp/icf';S=128;C=10
fs=sorted(glob.glob(SRC+'/*.png'));ids=[os.path.basename(f)[:-4] for f in fs]
R=(len(ids)+C-1)//C;at=Image.new('RGBA',(C*S,R*S),(0,0,0,0));mp={}
for i,(f,idn) in enumerate(zip(fs,ids)):
  im=Image.open(f).convert('RGBA');a0=im.split()[3]
  rgb=ImageEnhance.Color(im.convert('RGB')).enhance(1.18);rgb=ImageEnhance.Contrast(rgb).enhance(1.06);im=rgb.convert('RGBA');im.putalpha(a0)
  im=im.resize((S,S),Image.LANCZOS).filter(ImageFilter.UnsharpMask(1.2,70,2))
  # yumuşak koyu kontur: okunurluk
  a=im.split()[3].filter(ImageFilter.MaxFilter(3)).filter(ImageFilter.GaussianBlur(1.2))
  sh=Image.new('RGBA',(S,S),(8,6,4,0));sh.putalpha(a.point(lambda v:int(v*.75)))
  cell=Image.alpha_composite(sh,im)
  x,y=(i%C)*S,(i//C)*S;at.paste(cell,(x,y));mp[idn]=[x,y]
at.save('/home/claude/src/zt/ikon4.webp','WEBP',quality=90,method=6)
js=open('/home/claude/tk/ic4_tpl.js').read().replace('__MAP__',json.dumps(mp,separators=(',',':'))).replace('__S__',str(S))
open('/home/claude/src/ic4.js','w').write(js);print(len(mp),os.path.getsize('/home/claude/src/zt/ikon4.webp'))
