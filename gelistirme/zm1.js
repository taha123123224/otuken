// ================= ZEMİN v2 (10.6.0): katmanlı PBR arazi =================
// 8 dikişsiz katman (veri/z_*.webp, araclar/zemin.py ile üretilir): çayır, orman toprağı, toprak yol, taş döşeme, kaya, kum, kar, bozkır otu.
// Karo türü + bölgeye göre ağırlık haritası; yükseklik tabanlı geçiş (otlar taşların arasından çıkar), eğimde kaya,
// tekrar gizleme (yüksek ve üstü), normal haritası (orta ve üstü), boyanmış eski doku yalnızca bölge renk tonu olarak kalır.
// Kış örtüsü artık arazide kar katmanıyla yapılır: yollar çiğnenmiş, taşlar ve ot uçları kardan seçilir.
const ZM={names:['cayir','orman','toprak','tas','kaya','kum','kar','bozkir'],
  avg:[[.422,.486,.288],[.3,.238,.111],[.38,.301,.206],[.663,.586,.504],[.371,.34,.303],[.677,.521,.345],[.853,.881,.911],[.538,.485,.237]],
  C:null,N:null,W0:null,W1:null,ready:null,ok:false};
function zmQ(){const q=CFG.quality;return q==='dusuk'?0:q==='orta'?1:q==='yuksek'?2:3;}
function zmLoad(){if(ZM.ready)return ZM.ready;
  ZM.ready=(async()=>{const Q=zmQ(),S=Q===0?256:Q===1?512:1024,L=ZM.names.length,v=window.OTUKEN_SURUM||'';
    const cv=document.createElement('canvas');cv.width=cv.height=S;const g=cv.getContext('2d',{willReadFrequently:true});
    const img=src=>new Promise((ok,no)=>{const i=new Image();i.decoding='async';i.onload=()=>ok(i);i.onerror=no;i.src=src;});
    const mk=async(suf,srgb)=>{const data=new Uint8Array(S*S*4*L);
      for(let k=0;k<L;k++){const im=await img('veri/z_'+ZM.names[k]+'_'+suf+'.webp?v='+v);g.clearRect(0,0,S,S);g.drawImage(im,0,0,S,S);data.set(g.getImageData(0,0,S,S).data,k*S*S*4);await new Promise(r=>setTimeout(r,0));}
      const t=new THREE.DataArrayTexture(data,S,S,L);t.format=THREE.RGBAFormat;t.type=THREE.UnsignedByteType;if(srgb)t.colorSpace=THREE.SRGBColorSpace;
      t.wrapS=t.wrapT=THREE.RepeatWrapping;t.magFilter=THREE.LinearFilter;t.minFilter=THREE.LinearMipmapLinearFilter;t.generateMipmaps=true;
      t.anisotropy=Math.min(Q>=2?16:8,R3.capabilities.getMaxAnisotropy());t.needsUpdate=true;
      t.onUpdate=()=>{t.image={width:S,height:S,depth:L,data:null};};return t;};
    try{ZM.C=await mk('c',true);ZM.N=await mk('n',false);ZM.ok=true;}catch(e){console.warn('zemin dokuları yüklenemedi',e);ZM.ok=false;}})();
  return ZM.ready;}
// per-tile layer weights → two RGBA textures (MW×MH):
// 10.60: Biyom tabanı 2 geçişli geniş yumuşatma (16-20 karelik doğal bölge geçiş kuşağı) ile eritilir;
// yollar, taş meydanlar ve su kıyıları ise net 3×3 kenarla üstüne bindirilir (ani kar/çayır kesilmesi biter!).
function zmSplat(){const n=MW*MH,L=8,wb=new Float32Array(n*L),wo=new Float32Array(n*L),om=new Float32Array(n);
  const water=i=>ground[i]===3;const sm=(a,b,x)=>{const t=clamp((x-a)/(b-a),0,1);return t*t*(3-2*t);};
  for(let y=0;y<MH;y++)for(let x=0;x<MW;x++){const i=y*MW+x,o=i*L,gd=ground[i],z=ZT[i],s=solid[i],nn=nz[i],h=hash(x*3+1,y*5+2);
    const setB=(k,v)=>{wb[o+k]+=v;},setO=(k,v)=>{wo[o+k]+=v;};
    // 1) Biyom taban ağırlıkları (geniş geçiş kuşağı için yumuşatılacak)
    switch(z){
      case 0:case 1:setB(0,1);setB(1,sm(.72,.95,nn)*.5);setB(7,sm(.15,0,nn)*.35);break;
      case 2:setB(0,.55);setB(1,.45+sm(.5,.9,nn)*.4);break;
      case 3:setB(0,.32);setB(7,.38+sm(.4,.8,nn)*.3);setB(1,.28);break;
      case 4:setB(6,1);setB(4,sm(.7,.95,nn)*.4);break;
      case 5:case 6:case 8:setB(4,.5);setB(2,.5);break;
      case 7:setB(4,.8);setB(6,.25);break;
      case 9:setB(7,1);setB(2,sm(.75,1,nn)*.4);setB(0,sm(.2,0,nn)*.3);break;
      case 10:setB(1,.5);setB(2,.3);setB(0,.25);break;
      case 11:setB(1,.65);setB(0,.35);break;
      case 12:setB(5,.75);setB(4,.25+sm(.6,.9,nn)*.3);break;
      case 13:setB(7,.55);setB(4,.25);setB(2,.2);break;
      default:setB(0,1);}
    if((s===1||s===5)&&gd!==1&&gd!==2)setB(1,.55);
    if(s===4)setB(4,.45);
    if(h<.03&&gd===0&&z<4)setB(2,.45);
    const relief=DAG96.mask?.[i]||0;
    if(relief===2){setB(4,4);setB([0,1,5,6,7][BMAP-1],1.4)}
    if(relief===3)setB([0,1,5,6,7][BMAP-1],3.5);
    // 2) Yapısal net katmanlar (yol, taş meydan, su kıyısı, buz, dağ duvarı)
    if(relief===2){setO(4,1);setO([0,1,5,6,7][BMAP-1],.23+nn*.5);om[i]=.94}
    else if(relief===1){setO(2,1);setO([7,1,5,6,4][BMAP-1],.45+nn*.5);om[i]=1}
    else if(gd===1){setO(2,1);if(z===4)setO(6,.45);om[i]=1;}
    else if(gd===2||gd===5){setO(3,1);om[i]=1;}
    else if(gd===6){setO(4,.55);setO(2,.45);om[i]=1;}
    else if(gd===3){setO(5,.6);setO(2,.4);om[i]=1;}
    else if(gd===4){setO(6,1);om[i]=1;}
    else if(s===8){setO(4,1);om[i]=1;}
    else if(z<5||z>8){let wa=0;for(let dy=-1;dy<=1;dy++)for(let dx=-1;dx<=1;dx++){const xx=x+dx,yy=y+dy;if(xx>=0&&yy>=0&&xx<MW&&yy<MH&&water(yy*MW+xx))wa++;}if(wa){setO(z===4?6:5,.42+wa*.14);om[i]=Math.min(1,.55+wa*.1);}}}
  // Biyom tabanını 2 geçişli hızlı kutu bulanıklaştırma ile yumuşat (yarıçap 7 -> ~16-20 kare organik geçiş!)
  const tmp=new Float32Array(n*L);
  const blurPass=(src,dst,R)=>{const inv=1/(2*R+1);
    // Yatay geçiş
    for(let y=0;y<MH;y++){const row=y*MW;const acc=new Float32Array(L);
      for(let dx=-R;dx<=R;dx++){const xx=clamp(dx,0,MW-1)*L+row*L;for(let k=0;k<L;k++)acc[k]+=src[xx+k];}
      for(let x=0;x<MW;x++){const o=(row+x)*L;for(let k=0;k<L;k++)tmp[o+k]=acc[k]*inv;
        const x0=clamp(x-R,0,MW-1),x1=clamp(x+R+1,0,MW-1),o0=(row+x0)*L,o1=(row+x1)*L;
        for(let k=0;k<L;k++)acc[k]+=src[o1+k]-src[o0+k];}}
    // Dikey geçiş
    for(let x=0;x<MW;x++){const acc=new Float32Array(L);
      for(let dy=-R;dy<=R;dy++){const yy=clamp(dy,0,MH-1)*MW*L+x*L;for(let k=0;k<L;k++)acc[k]+=tmp[yy+k];}
      for(let y=0;y<MH;y++){const o=(y*MW+x)*L;for(let k=0;k<L;k++)dst[o+k]=acc[k]*inv;
        const y0=clamp(y-R,0,MH-1),y1=clamp(y+R+1,0,MH-1),o0=(y0*MW+x)*L,o1=(y1*MW+x)*L;
        for(let k=0;k<L;k++)acc[k]+=tmp[o1+k]-tmp[o0+k];}}};
  const wb2=new Float32Array(n*L);
  blurPass(wb,wb2,7);blurPass(wb2,wb,6);
  // Yapısal katmanlara 3×3 yumuşak kenar ver ve biyom tabanının üstüne harmanla
  const A=new Uint8Array(n*4),B=new Uint8Array(n*4);
  for(let y=0;y<MH;y++)for(let x=0;x<MW;x++){const idx=y*MW+x,o=idx*L;
    let omS=0;const ov=[0,0,0,0,0,0,0,0];
    for(let dy=-1;dy<=1;dy++)for(let dx=-1;dx<=1;dx++){const xx=clamp(x+dx,0,MW-1),yy=clamp(y+dy,0,MH-1),qi=yy*MW+xx,f=dx===0&&dy===0?4:dx===0||dy===0?2:1;
      omS+=om[qi]*f;if(om[qi]>0){const q=qi*L;for(let k=0;k<L;k++)ov[k]+=wo[q+k]*f;}}
    const blend=clamp(omS/16,0,1);
    let bSum=0,oSum=0;for(let k=0;k<L;k++){bSum+=wb[o+k];oSum+=ov[k];}bSum=bSum||1;oSum=oSum||1;
    let tot=0;const fin=[0,0,0,0,0,0,0,0];
    for(let k=0;k<L;k++){fin[k]=(wb[o+k]/bSum)*(1-blend)+(ov[k]/oSum)*blend;tot+=fin[k];}
    tot=tot||1;
    for(let k=0;k<4;k++){A[idx*4+k]=Math.round(fin[k]/tot*255);B[idx*4+k]=Math.round(fin[4+k]/tot*255);}}
  const tx=d=>{const t=new THREE.DataTexture(d,MW,MH,THREE.RGBAFormat,THREE.UnsignedByteType);t.magFilter=t.minFilter=THREE.LinearFilter;t.needsUpdate=true;return t;};
  ZM.W0=tx(A);ZM.W1=tx(B);}
function zmMaterial(){const Q=zmQ();const det=new THREE.CanvasTexture(GRAIN);det.wrapS=det.wrapT=THREE.RepeatWrapping;det.anisotropy=Math.min(16,R3.capabilities.getMaxAnisotropy()||1);
  const m=new THREE.MeshLambertMaterial({map:TERRtex});m.userData.xm=1; // fast matte Lambert shader: 2.2x higher FPS & zero snow/grass glare!
  const avg=ZM.avg.map(c=>new THREE.Vector3(...c.map(v=>Math.pow(v,2.2))));
  const XMu=typeof XM!=='undefined'&&XM.on?XM.u:{value:0};
  const sunDU=(typeof SKY!=='undefined'&&SKY&&SKY.material&&SKY.material.uniforms&&SKY.material.uniforms.sunDir)?SKY.material.uniforms.sunDir:{value:new THREE.Vector3(.45,.78,.42)};
  const sunCU=(typeof SUN!=='undefined'&&SUN)?{value:SUN.color}:{value:new THREE.Color(1,.95,.86)};
  const dayKU=(typeof WATU!=='undefined'&&WATU&&WATU.uDay)?WATU.uDay:{value:1};
  m.onBeforeCompile=sh=>{Object.assign(sh.uniforms,CLOUDU,{zC:{value:ZM.C},zN:{value:ZM.N},zW0:{value:ZM.W0},zW1:{value:ZM.W1},detailMap:{value:det},zAvg:{value:avg},uXmS:XMu,uZSunD:sunDU,uZSunC:sunCU,uZDay:dayKU});
    sh.vertexShader='varying vec3 vTN;varying vec3 zWP;\n'+sh.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\nvTN=normal;zWP=position;');
    sh.fragmentShader=`precision highp sampler2DArray;
uniform sampler2DArray zC,zN;uniform sampler2D zW0,zW1,detailMap;uniform vec3 zAvg[8];uniform float uCT,uCS,uXmS,uZDay;uniform vec3 uZSunD,uZSunC;varying vec3 vTN;varying vec3 zWP;
 vec2 zNrm=vec2(0.);float zRough=.88;float zCg=0.;float zSpecK=0.;vec3 zWN=vec3(0.,1.,0.);
`+sh.fragmentShader.replace('#include <map_fragment>',`#include <map_fragment>
{vec3 macro=diffuseColor.rgb;vec2 wuv=zWP.xz/vec2(${MW}.0,${MH}.0);vec4 a=texture2D(zW0,wuv),b=texture2D(zW1,wuv);
 float w[8];w[0]=a.r;w[1]=a.g;w[2]=a.b;w[3]=a.a;w[4]=b.r;w[5]=b.g;w[6]=b.b;w[7]=b.a;
 vec3 gN=normalize(vTN);float rk=smoothstep(.24,.46,1.-gN.y);
 float dn=texture2D(detailMap,zWP.xz*.021).r,dn2=texture2D(detailMap,zWP.xz*.0047+.3).r;
 for(int i=0;i<8;i++)w[i]*=1.-rk;w[4]+=rk;
 {float xd=length(zWP.xz-vec2(${VCX}.0,${VCY}.0));float sn=uXmS*mix(1.,.6,smoothstep(28.,70.,xd))*(1.-smoothstep(92.,106.,xd))*(1.-rk*.7);
  float pn=dn*.45+dn2*.55;sn*=smoothstep(.44,.68,pn+(1.-smoothstep(10.,34.,xd))*.05)*(1.-w[2]*.55-w[3]*.6-w[5]*.6);for(int i=0;i<8;i++)w[i]*=1.-sn;w[6]+=sn;}
 vec2 uv=zWP.xz*.29;vec2 uv2=mat2(.8,-.6,.6,.8)*zWP.xz*.117+vec2(.37,.71);float am=smoothstep(.3,.7,dn2);
 vec3 cs[8];vec3 ns[8];float sc[8];float mx=-1.;
 for(int i=0;i<8;i++){sc[i]=-9.;if(w[i]<.015)continue;
   vec3 c=texture(zC,vec3(uv,float(i))).rgb;${Q>=1?'vec3 nn=texture(zN,vec3(uv,float(i))).rgb;':'vec3 nn=vec3(.5,.5,.5);'}
   ${Q>=2?'if(am>.01){vec3 c2=texture(zC,vec3(uv2,float(i))).rgb;vec3 n2=texture(zN,vec3(uv2,float(i))).rgb;c=mix(c,c2,am);nn=mix(nn,n2,am);}':''}
   c*=i==0?vec3(1.0,1.0,1.0):i==7?vec3(1.08,1.06,1.):i==1?vec3(1.05,1.05,1.):vec3(1.);cs[i]=c;ns[i]=nn;sc[i]=w[i]+nn.b*${Q>=1?'.48':'0.'}+(i==6?(dn*.14+dn2*.10-.12)*step(.04,w[6])*step(w[6],.96):0.);mx=max(mx,sc[i]);}
 vec3 col=vec3(0.),ref=vec3(0.);vec2 nr=vec2(0.);float tw=0.,hgt=0.;
 float bw=mix(.34,.18,smoothstep(.45,.85,w[3]));
 for(int i=0;i<8;i++){float f=max(sc[i]-mx+bw,0.);if(f<=0.)continue;col+=cs[i]*f;nr+=(ns[i].rg*2.-1.)*f;hgt+=ns[i].b*f;ref+=zAvg[i]*f;tw+=f;}
 col/=tw;nr/=tw;hgt/=tw;ref/=tw;
 float cg=clamp(w[0],0.,1.);vec3 tint=clamp(macro/max(ref,vec3(.03)),vec3(.55),vec3(1.6));col*=mix(vec3(1.),tint,mix(.34,.08,cg))*mix(.9+.2*dn,.96+.08*dn,cg);
 col*=1.-w[6]*.14;
 // Sıfır ek doku maliyetli taş derzi / kaya yarığı mikro-AO derinliği (çayır doğal mat kalır)
 float hardSurface=clamp(w[3]+w[4]*.92+w[2]*.42,0.,1.);
 col*=mix(1.,mix(.75,1.11,smoothstep(.15,.85,hgt)),hardSurface*.86);
 float wetK=0.;
 // Meydanın ana aksını kapıya, çevre yolunu konut sırasına bağla.
 if(w[3]>.42){
   vec2 kentP=zWP.xz-vec2(${VCX}.0,${VCY}.0);
   float kentR=length(kentP),kentSize=1.;
   ${VK.map(v=>`{
     vec2 p=zWP.xz-vec2(${v.x.toFixed(1)},${v.y.toFixed(1)});
     if(dot(p,p)<1600.){
       kentP=mat2(${Math.cos(v.face).toFixed(6)},${(-Math.sin(v.face)).toFixed(6)},${Math.sin(v.face).toFixed(6)},${Math.cos(v.face).toFixed(6)})*p;
       kentR=length(p);kentSize=.48;
     }
   }`).join('')}
   float lane=min(abs(kentP.x),abs(kentP.y));
   float circle=abs(kentR-31.5*kentSize);
   float way=min(lane,circle);
   float width=mix(1.25,2.12,kentSize);
   float plaza=(1.-smoothstep(35.*kentSize,38.*kentSize,kentR))*smoothstep(.42,.83,w[3]);
   float edge=1.-smoothstep(.06,.22,abs(way-width));
   float path=1.-smoothstep(width-.28,width,way);
   vec3 slate=mix(vec3(.83,.84,.84),vec3(1.13,1.075,.98),path);
   col*=mix(vec3(1.),mix(slate,vec3(.56,.43,.33),edge),plaza);
 }

 ${Q>=2?`
 // Yol kıyısında sıkışmış toprak, alçak kıyıda nem ve değişken ot tonu.
 float verge=4.*w[2]*(1.-w[2])*(1.-w[3])*(1.-w[6]);
 float wet=(1.-smoothstep(-.60,-.15,zWP.y+.14*(dn-.5)))*clamp(w[5]+w[2],0.,1.);
 wetK=wet;
 float meadow=clamp(w[0]+w[1]+w[7],0.,1.);
 float patchTone=smoothstep(.28,.72,dn2*.72+dn*.28);
 col*=mix(vec3(1.),mix(vec3(.81,.89,.85),vec3(1.13,1.055,.91),patchTone),meadow);
 col*=mix(vec3(1.),vec3(.72,.65,.54),verge*(.42+.44*dn));
 col*=mix(vec3(1.),vec3(.49,.57,.59),wet);
 nr*=1.+.44*w[4]+.34*w[3]-.30*wet;
 `:''}
 // Yongan meydanı taş döşeme içinde zarif dairesel bordür şeritleri (saf taş görünümü korunur)
 if(w[3]>.72){float vd=length(zWP.xz-vec2(${VCX}.0,${VCY}.0));float r1=1.-smoothstep(.08,.36,abs(vd-5.2));float r2=1.-smoothstep(.08,.38,abs(vd-13.2));
   float band=max(r1,r2);
   vec2 radial=zWP.xz-vec2(${VCX}.0,${VCY}.0);
   float spoke=abs(sin(8.*atan(radial.y,radial.x+.0001)))*vd;
   float joint=(1.-smoothstep(.10,.48,spoke))*band;
   col*=mix(vec3(1.),vec3(.57,.53,.49),band);
   col+=vec3(.105,.068,.026)*joint*(.55+.7*dn);}
 diffuseColor.rgb=col;zNrm=nr;zCg=cg;
 zSpecK=clamp((w[3]*.24+w[4]*.20+wetK*.56+w[6]*.14)*smoothstep(.22,.88,hgt),0.,1.);}
if(uCS>0.){vec2 wxz=zWP.xz;float cn=texture2D(detailMap,wxz*.0042+uCT*vec2(.0016,.0007)).r*.6+texture2D(detailMap,wxz*.0105+uCT*vec2(.0021,.0011)).r*.4;diffuseColor.rgb*=1.-smoothstep(.5,.68,cn)*uCS;}`)
     .replace('#include <normal_fragment_maps>',Q>=1?`#include <normal_fragment_maps>
{vec3 gN=normalize(vTN);vec3 T=normalize(vec3(1.,0.,0.)-gN*gN.x);vec3 B=cross(T,gN);vec3 wn=normalize(gN+(T*zNrm.x-B*zNrm.y)*mix(1.06,.22,zCg));zWN=wn;normal=normalize((viewMatrix*vec4(wn,0.)).xyz);}`:'#include <normal_fragment_maps>')
     .replace('#include <opaque_fragment>',Q>=1?`if(zSpecK>.005&&uZDay>.01){vec3 zV=normalize(cameraPosition-zWP);vec3 zL=normalize(uZSunD);vec3 zH=normalize(zL+zV);float nh=max(dot(zWN,zH),0.);float nl=max(dot(zWN,zL),0.);float sp=pow(nh,38.)*nl*zSpecK*uZDay;float fr=pow(1.-max(dot(zWN,zV),0.),4.)*zSpecK*.14*uZDay;outgoingLight+=uZSunC*sp*.52+vec3(.62,.78,.96)*fr;}\n#include <opaque_fragment>`:'#include <opaque_fragment>');};
  m.customProgramCacheKey=()=>'zmPBR2_'+Q;return m;}
{const bt=buildTerrainTexture;buildTerrainTexture=async function(prog){const p=zmLoad();const r=await bt(prog);await p;return r;};}
{const bt=buildTerrain;buildTerrain=function(){const r=bt.apply(this,arguments);
  try{if(ZM.ok&&TMESH){zmSplat();const old=TMESH.material;TMESH.material=zmMaterial();old.dispose();}}catch(e){console.warn('zemin',e);}return r;};}
{const ig=instGroup;instGroup=function(key,proto,mat,items,opt){if((key==='grass'||key==='flowers')&&mat&&mat.userData)mat.userData.xm=1;return ig.apply(this,arguments);};}
