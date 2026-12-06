// ================= GEAR SURFACES (10.2.0): armour that reads as forged metal, tooled leather and woven cloth =================
// Procedural detail maps (normal + roughness), generated once on canvases, are given to the class outfit materials:
// hammered and scratched steel for metal, pebbled grain with creases for leather, a twill weave for cloth.
// Skin is left untouched. Colour stays as designed; only the light now catches dents, grain and threads.
const GX={};
function gxNoise(w,seed){const a=new Float32Array(w*w);let s=seed||1;const rnd=()=>{s=(s*16807)%2147483647;return s/2147483647;};
  const oct=(n,amp)=>{const g=new Float32Array((n+1)*(n+1));for(let i=0;i<g.length;i++)g[i]=rnd();for(let y=0;y<w;y++)for(let x=0;x<w;x++){const fx=x/w*n,fy=y/w*n,x0=Math.floor(fx),y0=Math.floor(fy),tx=fx-x0,ty=fy-y0,sx=tx*tx*(3-2*tx),sy=ty*ty*(3-2*ty);
    const i=y0*(n+1)+x0,v=g[i]*(1-sx)*(1-sy)+g[i+1]*sx*(1-sy)+g[i+n+1]*(1-sx)*sy+g[i+n+2]*sx*sy;a[y*w+x]+=v*amp;}};
  return {a,rnd,oct};}
function gxNormalTex(h,w,str){const c=document.createElement('canvas');c.width=c.height=w;const g=c.getContext('2d'),im=g.createImageData(w,w),d=im.data;
  for(let y=0;y<w;y++)for(let x=0;x<w;x++){const L=h[y*w+(x-1+w)%w],R=h[y*w+(x+1)%w],U=h[((y-1+w)%w)*w+x],D=h[((y+1)%w)*w+x];let nx=(L-R)*str,ny=(U-D)*str,nz=1;const l=Math.hypot(nx,ny,nz);
    const i=(y*w+x)*4;d[i]=(nx/l*.5+.5)*255;d[i+1]=(ny/l*.5+.5)*255;d[i+2]=(nz/l*.5+.5)*255;d[i+3]=255;}
  g.putImageData(im,0,0);const t=new THREE.CanvasTexture(c);t.wrapS=t.wrapT=THREE.RepeatWrapping;t.anisotropy=4;return t;}
function gxGrayTex(v,w,lo,hi){const c=document.createElement('canvas');c.width=c.height=w;const g=c.getContext('2d'),im=g.createImageData(w,w),d=im.data;let mn=1e9,mx=-1e9;for(const x of v){if(x<mn)mn=x;if(x>mx)mx=x;}
  for(let i=0;i<v.length;i++){const k=lo+(hi-lo)*(v[i]-mn)/Math.max(1e-6,mx-mn);d[i*4]=d[i*4+1]=d[i*4+2]=k*255;d[i*4+3]=255;}g.putImageData(im,0,0);const t=new THREE.CanvasTexture(c);t.wrapS=t.wrapT=THREE.RepeatWrapping;return t;}
function gxMaps(kind){if(GX[kind])return GX[kind];const w=256;let h,r,str;
  if(kind==='metal'){const N=gxNoise(w,7);N.oct(4,.5);N.oct(16,.25);h=N.a;
    for(let k=0;k<70;k++){const cx=N.rnd()*w,cy=N.rnd()*w,rr=6+N.rnd()*16,dep=.25+N.rnd()*.35;for(let y=-rr;y<=rr;y++)for(let x=-rr;x<=rr;x++){const d=Math.hypot(x,y)/rr;if(d>1)continue;const i=(((cy+y)|0)+w)%w*w+((((cx+x)|0)+w)%w);h[i]-=dep*(1-d*d);}}
    r=new Float32Array(w*w);const R=gxNoise(w,3);R.oct(8,1);for(let i=0;i<r.length;i++)r[i]=R.a[i];
    for(let k=0;k<160;k++){let x=N.rnd()*w,y=N.rnd()*w;const a=N.rnd()*Math.PI,l=8+N.rnd()*40;for(let s=0;s<l;s++){const i=((y|0)+w)%w*w+(((x|0)+w)%w);h[i]-=.12;r[i]+=1.5;x+=Math.cos(a);y+=Math.sin(a);}}
    str=2.2;GX[kind]={n:gxNormalTex(h,w,str),r:gxGrayTex(r,w,.18,.7),rep:3,ns:.7};}
  else if(kind==='leather'){const N=gxNoise(w,11);N.oct(32,.6);N.oct(64,.4);N.oct(6,.4);h=N.a;
    for(let k=0;k<26;k++){let x=N.rnd()*w,y=N.rnd()*w,a=N.rnd()*Math.PI*2;for(let s=0;s<50;s++){const i=((y|0)+w)%w*w+(((x|0)+w)%w);h[i]-=.5;a+=(N.rnd()-.5)*.4;x+=Math.cos(a);y+=Math.sin(a);}}
    r=N.a;GX[kind]={n:gxNormalTex(h,w,3.0),r:gxGrayTex(r,w,.5,.92),rep:3,ns:.95};}
  else{h=new Float32Array(w*w);const N=gxNoise(w,5);N.oct(64,.15);for(let y=0;y<w;y++)for(let x=0;x<w;x++){const u=(x+y)%8,v=(x-y+w*4)%8;h[y*w+x]=(u<4?Math.sin(u/4*Math.PI):0)*.6+(v<4?Math.sin(v/4*Math.PI)*.3:0)+N.a[y*w+x];}
    GX[kind]={n:gxNormalTex(h,w,2.4),r:gxGrayTex(N.a,w,.75,.95),rep:4,ns:.6};}
  return GX[kind];}
const GX_MAT=new Map();
function gxIsSkin(c){const hsl={};c.getHSL(hsl,THREE.SRGBColorSpace);return hsl.h>.02&&hsl.h<.11&&hsl.s>.18&&hsl.s<.55&&hsl.l>.42&&hsl.l<.72;}
function gxDetail(m){if(!m||!m.isMeshStandardMaterial||m.map||m.normalMap||m.userData.gx)return m;let d=GX_MAT.get(m.uuid);if(d)return d;
  if(gxIsSkin(m.color)||m.emissive.getHex()>0x202020||m.transparent){GX_MAT.set(m.uuid,m);return m;}
  const kind=m.metalness>.5?'metal':m.side===THREE.DoubleSide?'cloth':'leather',M=gxMaps(kind);d=m.clone();d.userData.gx=1;
  d.normalMap=M.n.clone();d.normalMap.needsUpdate=true;d.normalMap.repeat.set(M.rep,M.rep);d.normalScale=new THREE.Vector2(M.ns,M.ns);
  d.roughnessMap=M.r.clone();d.roughnessMap.needsUpdate=true;d.roughnessMap.repeat.set(M.rep,M.rep);if(kind==='metal'){d.roughness=Math.min(1,m.roughness*1.6);}else d.roughness=1;
  GX_MAT.set(m.uuid,d);return d;}
function gxApply(root){if(CFG.quality==='dusuk')return;root.traverse(k=>{if(k.isMesh&&k.userData.noSnow&&!k.isSkinnedMesh&&k.material&&!Array.isArray(k.material))k.material=gxDetail(k.material);
  else if(k.isSkinnedMesh&&k.userData.pfSkin&&k.material&&!Array.isArray(k.material))k.material=gxDetail(k.material);});}
{const ha=hcAttach;hcAttach=function(R,o){ha(R,o);try{if(R.hc&&R.hc.holder)gxApply(R.root||R.hc.holder);}catch(e){console.warn('gx',e);}};}
// the 3D item icons get the same surfaces
{const io=typeof ico3Obj==='function'?ico3Obj:null;if(io)ico3Obj=function(){const r=io.apply(this,arguments);try{if(r&&CFG.quality!=='dusuk')r.traverse(k=>{if(k.isMesh&&k.material&&k.material.isMeshStandardMaterial&&k.material.metalness>.5)k.material=gxDetail(k.material);});}catch(e){}return r;};}
// taking a heavy blow: the hero flinches (hit reaction clip) unless mid-swing or casting
{const hp=hurtPlayer;hurtPlayer=function(raw,m){const h0=P&&P.hp;hp(raw,m);try{if(!P||P.dead||!(h0>P.hp))return;const L=typeof LIVE!=='undefined'&&LIVE.get(P),R=L&&L.R;if(!R||!R.uh0)return;
  if((h0-P.hp)>S.maxHp*.06&&!(P.swing>0)&&!(R.U&&R.U.on)&&now-(P._hitAn||0)>1.2){P._hitAn=now;if(!(typeof MX!=='undefined'&&MX.ready&&Math.random()<.6&&mxPlay(R,'Sword And Shield Impact',.55,{full:true})))ualPlay(R,Math.random()<.5?'Hit_Chest':'Hit_Head',1.35);}}catch(e){}};}
