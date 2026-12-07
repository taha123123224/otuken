# ÖTÜKEN 10.6.0 zemin dokuları: dikişsiz, prosedürel PBR katmanları (renk+yükseklik, normal+AO).
# Çıktı: <out>/z_<ad>_c.webp (RGB renk, ortam gölgesi işlenmiş) ve z_<ad>_n.webp (RG normal, B yükseklik)
# Tamamen bu betikle üretilir; dış kaynak yok.  python3 zemin.py <out> [boyut]
import sys,os,math,numpy as np
from PIL import Image,ImageDraw,ImageFilter
from scipy.spatial import cKDTree
from scipy import ndimage as ndi
OUT=sys.argv[1];N=int(sys.argv[2]) if len(sys.argv)>2 else 1024
os.makedirs(OUT,exist_ok=True)

def fbm(seed,beta=2.0,lo=2,hi=None,n=N):
  """periodic fractal noise via spectral synthesis, normalised to 0..1"""
  r=np.random.default_rng(seed);w=r.standard_normal((n,n))
  f=np.fft.fftfreq(n)*n;fx,fy=np.meshgrid(f,f);k=np.sqrt(fx*fx+fy*fy);k[0,0]=1
  amp=k**(-beta/2);amp[k<lo]=0
  if hi:amp[k>hi]=0
  o=np.real(np.fft.ifft2(np.fft.fft2(w)*amp));o-=o.min();o/=o.max();return o
def blur(a,s):return ndi.gaussian_filter(a,s,mode='wrap')
def ss(a,b,x):t=np.clip((x-a)/(b-a),0,1);return t*t*(3-2*t)
def voronoi(seed,cnt,jit=1.0,n=N):
  """periodic F1, F2 (in pixels) and cell id"""
  r=np.random.default_rng(seed);g=int(math.sqrt(cnt));pts=[]
  for j in range(g):
    for i in range(g):pts.append(((i+.5+(r.random()-.5)*jit)/g,(j+.5+(r.random()-.5)*jit)/g))
  pts=np.array(pts)*n;ids=np.arange(len(pts))
  P=[];I=[]
  for dy in(-1,0,1):
    for dx in(-1,0,1):P.append(pts+[dx*n,dy*n]);I.append(ids)
  P=np.concatenate(P);I=np.concatenate(I);t=cKDTree(P)
  yy,xx=np.mgrid[0:n,0:n];q=np.stack([xx.ravel()+.5,yy.ravel()+.5],1)
  d,ix=t.query(q,k=2);return d[:,0].reshape(n,n),d[:,1].reshape(n,n),I[ix[:,0]].reshape(n,n),r
def hexc(h):h=h.lstrip('#');return np.array([int(h[i:i+2],16)/255 for i in(0,2,4)])
def ramp(t,cols):
  t=np.clip(t,0,1)[...,None];c=[hexc(x) for x in cols];k=len(c)-1;s=t*k;i=np.clip(np.floor(s).astype(int),0,k-1);f=s-i
  C=np.array(c);return C[i[...,0]]*(1-f)+C[i[...,0]+1]*f
class Canvas:
  """RGB + height painted with PIL, wrapping at edges (draws 9 copies near borders)"""
  def __init__(s,base,hbase):
    s.c=Image.fromarray((np.clip(base,0,1)*255).astype(np.uint8));s.h=Image.fromarray((np.clip(hbase,0,1)*255).astype(np.uint8));s.dc=ImageDraw.Draw(s.c);s.dh=ImageDraw.Draw(s.h)
  def _off(s,pts,pad):
    xs=[p[0] for p in pts];ys=[p[1] for p in pts];o=[(0,0)]
    for dx in(-N,0,N):
      for dy in(-N,0,N):
        if (dx,dy)==(0,0):continue
        if min(xs)+dx<N+pad and max(xs)+dx>-pad and min(ys)+dy<N+pad and max(ys)+dy>-pad:o.append((dx,dy))
    return o
  def line(s,pts,col,h,w):
    for dx,dy in s._off(pts,w+2):
      q=[(x+dx,y+dy) for x,y in pts];s.dc.line(q,fill=col,width=w);s.dh.line(q,fill=h,width=w)
  def poly(s,pts,col,h):
    for dx,dy in s._off(pts,2):
      q=[(x+dx,y+dy) for x,y in pts];s.dc.polygon(q,fill=col);s.dh.polygon(q,fill=h)
  def arr(s):return np.asarray(s.c).astype(np.float32)/255,np.asarray(s.h).astype(np.float32)/255
def C(v):v=np.clip(v,0,1);return tuple(int(x*255) for x in v)

def save(name,col,h,strength,ao_k=1.0):
  h=np.clip(h,0,1)
  gx=(np.roll(h,-1,1)-np.roll(h,1,1))*.5;gy=(np.roll(h,-1,0)-np.roll(h,1,0))*.5
  nx=-gx*strength;ny=gy*strength;nz=np.ones_like(h);L=np.sqrt(nx*nx+ny*ny+nz*nz);nx/=L;ny/=L
  ao=np.clip(1-np.maximum(0,blur(h,N/160)-h)*3.2*ao_k-np.maximum(0,blur(h,N/48)-h)*1.4*ao_k,.25,1)
  col=np.clip(col*(.55+.45*ao[...,None]),0,1)
  Image.fromarray((col*255+.5).astype(np.uint8),'RGB').save(f'{OUT}/z_{name}_c.webp',quality=80,method=6)
  n=np.dstack([nx*.5+.5,ny*.5+.5,h]);Image.fromarray((np.clip(n,0,1)*255+.5).astype(np.uint8),'RGB').save(f'{OUT}/z_{name}_n.webp',quality=82,method=6)
  m=col.reshape(-1,3).mean(0);print(name,'avg',np.round(m,3).tolist());return m

S=N/1024
def blades(cv,r,count,cols,lens,width,clump=None,lean=0.0):
  """top-down grass blades: tapered strokes with colour/height rising to the tip"""
  for k in range(count):
    if clump is not None and r.random()<.75:
      cx,cy,cr=clump[r.integers(len(clump))];a=r.random()*math.tau;d=abs(r.normal())*cr;x=cx+math.cos(a)*d;y=cy+math.sin(a)*d;ang=a+r.normal()*.5
    else:x=r.random()*N;y=r.random()*N;ang=r.random()*math.tau
    ang+=lean;L=(lens[0]+r.random()*(lens[1]-lens[0]))*S;bend=r.normal()*.35;seg=4;pts=[(x,y)];hh=.25+r.random()*.15;tip=.55+r.random()*.45
    c0=hexc(cols[r.integers(len(cols))]);sh=.78+r.random()*.4
    for i in range(1,seg+1):
      t=i/seg;a2=ang+bend*t;x+=math.cos(a2)*L/seg;y+=math.sin(a2)*L/seg;pts.append((x,y))
    for i in range(seg):
      t=(i+1)/seg;col=c0*sh*(.55+.6*t);w=max(1,int(round(width*S*(1-t*.6))))
      cv.line([pts[i],pts[i+1]],C(col),int(255*(hh+(tip-hh)*t)),w)

def grass():
  r=np.random.default_rng(11)
  m=fbm(1,2.6,2,40);m2=fbm(2,2.0,8)
  base=ramp(m*.7+m2*.3,['#24351a','#30461f','#3c5424','#4a5f2a'])
  soil=ramp(fbm(3,1.6,16),['#3a2f20','#4a3c28','#5a4a32'])
  bare=ss(.62,.8,fbm(4,2.4,3,30))*.6;base=base*(1-bare[...,None])+soil*bare[...,None]
  cv=Canvas(base,base[...,1]*.4)
  clump=[(r.random()*N,r.random()*N,(10+r.random()*26)*S) for _ in range(900)]
  blades(cv,r,52000,['#2f4a1c','#3d5a22','#4b6a28','#5a7a2e','#6b8a34','#7c9638','#8a9a3c'],(14,30),3.2,clump)
  blades(cv,r,9000,['#9aa84a','#a8b05a','#7d8f34'],(10,20),2.2)
  col,h=cv.arr()
  # a few clover/flowers
  for k in range(260):
    x,y=r.random()*N,r.random()*N;rr=(2.2+r.random()*2)*S;c=['#e8e0c8','#f0d050','#d07aa0','#ffffff'][r.integers(4)]
    cv.poly([(x+math.cos(a)*rr,y+math.sin(a)*rr) for a in np.linspace(0,math.tau,9)[:-1]],C(hexc(c)*.85),245)
  col,h=cv.arr();h=h*.85+fbm(5,2.2,2,30)*.15
  return save('cayir',col,h,6.0)

def forest():
  r=np.random.default_rng(21)
  soil=ramp(fbm(6,1.8,4)*.6+fbm(7,1.2,30)*.4,['#1e160e','#2c2014','#3a2b1a','#4a3a24'])
  cv=Canvas(soil,fbm(8,2,4)*.3)
  pal=['#5a3a1a','#6e4520','#8a5a26','#9c6a2c','#7a5a2a','#5a4a24','#4a4a22','#3a3a1c','#8a7040','#a07a3a']
  for k in range(int(16000)):
    x,y=r.random()*N,r.random()*N;a=r.random()*math.tau;L=(7+r.random()*12)*S;Wd=L*(.32+r.random()*.2)
    c=hexc(pal[r.integers(len(pal))])*(.6+r.random()*.55);hh=int(90+k/16000*160)
    pts=[]
    for t in np.linspace(0,1,9):
      wv=math.sin(t*math.pi)*Wd*(1 if t<1 else 0);px=(t-.5)*L
      pts.append((px,wv))
    pts+= [((t-.5)*L,-math.sin(t*math.pi)*Wd) for t in np.linspace(1,0,9)]
    ca,sa=math.cos(a),math.sin(a);P=[(x+px*ca-py*sa,y+px*sa+py*ca) for px,py in pts]
    cv.poly(P,C(c),hh)
    if L>13*S:cv.line([P[0],P[8]],C(c*.6),hh+6 if hh<249 else 255,max(1,int(S)))
  for k in range(500):
    x,y=r.random()*N,r.random()*N;a=r.random()*math.tau;L=(20+r.random()*50)*S
    p=[(x,y)];
    for i in range(5):a+=r.normal()*.3;x+=math.cos(a)*L/5;y+=math.sin(a)*L/5;p.append((x,y))
    cv.line(p,C(hexc('#3a2816')*(.7+r.random()*.5)),250,max(2,int(3*S)))
  col,h=cv.arr()
  moss=ss(.62,.78,fbm(9,2.2,3,40));mc=ramp(fbm(10,1.5,20),['#2e4a1a','#3e5e20','#55702a'])
  col=col*(1-moss[...,None]*.85)+mc*moss[...,None]*.85;h=np.maximum(h,moss*.55+fbm(11,1,60)*.2*moss)
  return save('orman',col,h,5.0)

def dirt():
  r=np.random.default_rng(31)
  m=fbm(12,2.2,2,50);g=fbm(13,1.0,40)
  col=ramp(m*.65+g*.35,['#3e2e1e','#56412a','#6a5236','#7e6644','#8c7450'])
  h=m*.5+g*.25
  # tyre-free ruts of compacted soil, cracks
  F1,F2,cid,_=voronoi(14,90);cr=1-ss(0,2.2*S,F2-F1);crk=cr*ss(.45,.7,fbm(15,2,4))
  col*=1-crk[...,None]*.45;h-=crk*.18
  # pebbles
  F1,F2,cid,rr=voronoi(16,3600,1.0);rad=(rr.random(cid.max()+1)**2*1.1+.2)*(N/3600**.5)*.36
  sel=(rr.random(cid.max()+1)<.3)[cid]>ss(.35,.6,fbm(47,2,3))*0;sel=(rr.random(cid.max()+1)<.32);R=rad[cid];peb=(F1<R)&sel[cid];dome=np.sqrt(np.clip(1-(F1/np.maximum(R,1e-3))**2,0,1))
  pc=ramp(rr.random(cid.max()+1)[cid],['#4e463c','#62584a','#746856','#56483a','#857762'])*(.6+.35*dome[...,None])*(.85+.3*fbm(48,.5,80)[...,None])
  col=np.where(peb[...,None],pc,col);h=np.where(peb,h*.5+.25+dome*.35,h)
  sh=peb.astype(float);sh=blur(np.roll(np.roll(sh,int(2*S),0),int(2*S),1),1.5*S);col*=1-np.clip(sh-peb,0,1)[...,None]*.5
  return save('toprak',col,h,7.0)

def stone():
  r=np.random.default_rng(41)
  F1,F2,cid,rr=voronoi(17,64,.9);e=F2-F1
  gap=1-ss(2.5*S,9*S,e);bev=ss(2.5*S,26*S,e)
  nc=cid.max()+1;tone=rr.random(nc);warm=rr.random(nc)
  base=ramp(tone[cid]*.8+fbm(18,1.6,6)*.2,['#5e5850','#6e675c','#7e766a','#8e8576','#9a917f'])
  base=base*(1-warm[cid][...,None]*.15)+hexc('#8a6e52')*warm[cid][...,None]*.15
  surf=fbm(19,1.4,20)*.6+fbm(50,.5,90)*.4;pit=ss(.7,.85,fbm(20,1.2,40))
  col=base*(.82+.3*surf[...,None])*(1-pit[...,None]*.25)
  h=bev*.75+surf*.18-pit*.08+tone[cid]*.07
  dirt=ramp(fbm(21,1.6,10)*.6+fbm(49,.6,80)*.4,['#2a2216','#3a3020','#4a3e2a','#38401e'])
  mossy=ss(.5,.75,fbm(22,2,3,24))
  gc=dirt*(1-mossy[...,None]*.6)+hexc('#3e4e24')*mossy[...,None]*.6
  col=col*(1-gap[...,None])+gc*gap[...,None];h=h*(1-gap)+gap*.04
  edge=ss(.5,1,1-ss(2*S,12*S,e))*(1-gap);col*=1-edge[...,None]*.25
  # moss creeping onto slab edges
  mo=mossy*ss(6*S,0,e-3*S)*.8;col=col*(1-mo[...,None])+hexc('#4a6a2a')*mo[...,None]
  return save('tas',col,h,9.0)

def rock():
  m=fbm(23,2.0,2,60);rd=1-np.abs(fbm(24,2.2,3)*2-1);rd2=1-np.abs(fbm(25,2.0,8)*2-1)
  yy=np.mgrid[0:N,0:N][0]/N;warp=fbm(26,2.6,1,8)
  strata=.5+.5*np.sin((yy*7+warp*2.2)*math.tau)
  h=m*.3+rd**2*.35+rd2**3*.2+strata*.15
  col=ramp(h*.7+fbm(27,1.0,30)*.3,['#2c2824','#433d36','#5a524a','#6e655a','#857a6c','#9a8e7e'])
  crk=(1-ss(0,.012,np.abs(fbm(28,1.8,6,80)-.5)))*ss(.5,.75,fbm(45,2,3));col*=1-crk[...,None]*.35;h-=crk*.06
  grit=fbm(46,.5,90);col*=(.86+.28*grit[...,None]);h+=grit*.08
  lic=ss(.72,.8,fbm(29,1.6,10))*ss(.4,.6,h);col=col*(1-lic[...,None]*.7)+ramp(fbm(30,1,40),['#8a8a60','#a09a6a','#6a7a40'])*lic[...,None]*.7
  return save('kaya',col,h,9.0,1.3)

def sand():
  r=np.random.default_rng(51)
  m=fbm(31,2.4,2,30);gr=fbm(32,.6,60)
  xx,yy=np.mgrid[0:N,0:N][1]/N,np.mgrid[0:N,0:N][0]/N;w=fbm(33,2.8,1,6)
  rip=.5+.5*np.sin((xx*9+yy*3+w*3)*math.tau)
  rip=rip**1.6*ss(.3,.7,fbm(34,2.2,2,10))
  h=m*.35+rip*.4+gr*.25
  col=ramp(m*.5+gr*.25+rip*.25,['#8a6440','#a47a4e','#b88e5e','#c8a070','#d4b080'])
  F1,F2,cid,rr=voronoi(35,2600);R=(rr.random(cid.max()+1)*.6+.3)[cid]*(N/2600**.5)*.22;sel=(rr.random(cid.max()+1)<.25)[cid];pb=(F1<R)&sel
  dome=np.sqrt(np.clip(1-(F1/np.maximum(R,1e-3))**2,0,1));pc=ramp(rr.random(cid.max()+1)[cid],['#6a4a34','#8a6448','#9a8270','#5a4030'])
  col=np.where(pb[...,None],pc*(.7+.3*dome[...,None]),col);h=np.where(pb,.5+dome*.4,h)
  return save('kum',col,h,5.0)

def snow():
  m=fbm(36,2.8,1,20);d=fbm(37,1.8,6);g=fbm(38,.4,80)
  h=m*.6+d*.3+g*.1
  col=ramp(h,['#a8b8cc','#c4d0de','#dce4ee','#eef2f8','#f8faff'])
  # wind-sculpted streaks and sparkles
  xx=np.mgrid[0:N,0:N][1]/N;st=.5+.5*np.sin((xx*14+fbm(39,2.6,1,5)*4)*math.tau);h+=st*.06
  r=np.random.default_rng(61);sp=np.zeros((N,N));ix=r.integers(0,N,(9000,2));sp[ix[:,0],ix[:,1]]=1
  col=np.clip(col+sp[...,None]*.18,0,1)
  # a few grass tips poking through
  cv=Canvas(col,h);blades(cv,r,700,['#9aa47e','#a8b08a','#8a9670'],(5,10),2);col,h=cv.arr()
  return save('kar',col,h,3.0,.6)

def steppe():
  r=np.random.default_rng(71)
  soil=ramp(fbm(40,1.8,4)*.6+fbm(41,1,40)*.4,['#5a4a30','#6e5a3a','#826c46','#947c52'])
  tuft=ss(.45,.7,fbm(42,2.4,4,40))
  base=soil*(1-tuft[...,None]*.5)+ramp(fbm(43,1.4,10),['#6a6a34','#7e7a3e','#8e8448'])*tuft[...,None]*.5
  cv=Canvas(base,fbm(44,2,4)*.3)
  clump=[(r.random()*N,r.random()*N,(8+r.random()*20)*S) for _ in range(700)]
  blades(cv,r,30000,['#8a7a42','#a08c4c','#b49e5a','#c6b06a','#7a7a3e','#6a6e36','#d0bc7a'],(14,32),2.6,clump)
  col,h=cv.arr()
  return save('bozkir',col,h,5.5)

avg={}
for f in(grass,forest,dirt,stone,rock,sand,snow,steppe):avg[f.__name__]=f()
import json;json.dump({k:[round(float(x),4) for x in v] for k,v in avg.items()},open(OUT+'/z_ort.json','w'))
