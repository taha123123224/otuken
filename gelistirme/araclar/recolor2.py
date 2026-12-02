# Class colour variants of the CC0 Quaternius outfit textures, recoloured per outfit part (UV masks) and per material (hue/saturation).
import sys,os,numpy as np
from PIL import Image,ImageFilter
T,MK=sys.argv[1],sys.argv[2];N=1024
def mask(n):
  p=os.path.join(MK,n+'.raw');m=np.fromfile(p,np.uint8).reshape(N,N)
  return np.asarray(Image.fromarray(m).filter(ImageFilter.MaxFilter(5)).filter(ImageFilter.GaussianBlur(1.5))).astype(float)/255
def hsv(a):
  r,g,b=a[...,0],a[...,1],a[...,2];mx=a.max(-1);mn=a.min(-1);d=mx-mn+1e-6
  h=np.where(mx==r,((g-b)/d)%6,np.where(mx==g,(b-r)/d+2,(r-g)/d+4))*60;s=np.where(mx>0,(mx-mn)/(mx+1e-6),0);return h,s,mx
soft=lambda x,a,b:np.clip((x-a)/(b-a),0,1)
def tint(a,col,m,gain=2.3,keep=.1):
  c=np.array(col,float)/255;lum=(a*[.3,.59,.11]).sum(-1,keepdims=True);out=c*np.clip(lum*gain,0,1.7)*(1-keep)+a*keep;m=m[...,None];return a*(1-m)+out*m
def run(src,dst,rules):
  a=np.asarray(Image.open(os.path.join(T,src)).convert('RGB')).astype(float)/255;h,s,v=hsv(a)
  M={'cloth':soft(v,.2,.32)*(1-soft(s,.24,.38)),'green':((h>55)&(h<170)).astype(float)*soft(s,.14,.26),'leather':((h>8)&(h<48)).astype(float)*soft(s,.28,.42),'any':np.ones(v.shape)}
  for part,kind,col,gain in rules:
    pm=np.ones(v.shape) if part=='*' else sum(mask(p) for p in part.split('|'));pm=np.clip(pm,0,1)
    a=tint(a,col,pm*M[kind],gain)
  Image.fromarray((np.clip(a,0,1)*255).astype(np.uint8)).save(os.path.join(T,dst),quality=84)
R='ranger_';P='peasant_'
run('ranger_col.jpg','c_war.jpg',[(R+'Body|'+R+'Head_Hood','green',(160,30,24),2.5),(R+'Arms','green',(96,34,28),2.3),(R+'Legs','green',(56,50,46),2.1),('*','green',(70,40,32),2.0),('*','leather',(84,52,32),2.0)])
run('ranger_col.jpg','c_nin.jpg',[('*','green',(38,46,62),2.4),(R+'Legs','any',(26,28,34),2.0),('*','leather',(44,36,34),2.0)])
run('ranger_col.jpg','c_sura.jpg',[(R+'Body|'+R+'Head_Hood','green',(96,38,134),2.5),(R+'Arms','green',(52,32,64),2.3),(R+'Legs','green',(32,26,40),2.0),('*','green',(46,30,52),2.0),('*','leather',(44,28,40),2.0)])
run('peasant_col.jpg','c_sham.jpg',[(P+'Body','cloth',(30,90,78),2.3),(P+'Arms','cloth',(40,104,90),2.2),(P+'Legs','cloth',(70,52,36),2.0)])
