// ================= GR1 v10.40: tam AAA grafik paketi — PBR yansıma, RTGI, 3D rüzgârlı çimen, karakter kenar ışığı ve sinematik DoF =================
// · Ekran alanı ışın izleme (RTGI): yüzeylerden sıçrayan dolaylı ışık ve keskin temas gölgeleri.
// · PBR ortam yansıması (ENVMAP) tüm zırh, kılıç, yapı, sur ve zemin malzemelerine bağlanır; karakterlerde altın kenar ışığı (rim light).
// · GPU tabanlı rüzgârda dalgalanan 3D bozkır/çayır çimen halısı (oyuncu yürüyünce hafifçe aralanır, yalnızca açık çayırlarda çıkar).
// · Sinematik kademede ufuk alan derinliği (DoF), 4096px sıkı gölge haritası ve hacimsel güneş hüzmeleri.
if(CFG.vivid===undefined)CFG.vivid=true;
if(CFG.rtgi===undefined)CFG.rtgi=CFG.quality==='yuksek'||CFG.quality==='ultra'||CFG.quality==='sinematik';
const GR1={
  sun:new THREE.Color(1.0,.91,.76),
  sky:new THREE.Color(.52,.70,.94),
  gnd:new THREE.Color(.34,.32,.21),
  fog:new THREE.Color(.74,.82,.90),
  tiers:{
    dusuk:    {exp:1.03,sun:1.10,hemi:1.05,amb:.19,uIn:0,  bloom:0,  ao:0,  rtgi:0,  rays:0,  sharp:0,  dof:0,  vig:.08,aniso:2, grass:0},
    orta:     {exp:1.06,sun:1.18,hemi:1.08,amb:.19,uIn:.14,bloom:.32,ao:0,  rtgi:0,  rays:.30,sharp:.09,dof:0,  vig:.10,aniso:4, grass:1800},
    yuksek:   {exp:1.09,sun:1.26,hemi:1.10,amb:.19,uIn:.24,bloom:.48,ao:.42,rtgi:.68,rays:.78,sharp:.15,dof:0,  vig:.12,aniso:8, grass:3600},
    ultra:    {exp:1.11,sun:1.34,hemi:1.12,amb:.20,uIn:.34,bloom:.58,ao:.56,rtgi:.92,rays:1.05,sharp:.19,dof:0,  vig:.14,aniso:16,grass:5400},
    sinematik:{exp:1.13,sun:1.42,hemi:1.15,amb:.20,uIn:.42,bloom:.68,ao:.68,rtgi:1.15,rays:1.25,sharp:.23,dof:.55,vig:.17,aniso:16,grass:7200}
  }
};
function grTier(){return GR1.tiers[CFG.quality]||GR1.tiers.yuksek;}
{const ae=applyEnv;applyEnv=function(env,tx,tz){ae(env,tx,tz);try{
  if(!env||env.menu||(typeof DGENV!=='undefined'&&DGENV[env.z]))return;
  const day=clamp(1-(env.dark||0)*1.6,0,1);if(day<=0)return;
  const T=grTier();
  R3.toneMappingExposure*=lerp(1,T.exp,day);
  SUN.intensity*=lerp(1,T.sun,day);SUN.color.lerp(GR1.sun,.48*day);
  HEMI.intensity*=lerp(1,T.hemi,day);HEMI.color.lerp(GR1.sky,.42*day);HEMI.groundColor.lerp(GR1.gnd,.45*day);
  if(typeof AMB!=='undefined'&&AMB)AMB.intensity=Math.min(Math.max(AMB.intensity,T.amb),.22);
  SC.fog.near*=1+.5*day;SC.fog.far*=1+.4*day;SC.fog.color.lerp(GR1.fog,.28*day);
}catch(e){}};}
// post-işleme katmanını kalite kademesine göre ince ayarla (pass(COMP,null) öncesi çağrılır)
function grApplyComp(u,env,outdoor,ri){try{
  const T=grTier(),dg=env&&typeof DGENV!=='undefined'&&DGENV[env.z];
  u.uIn.value=outdoor&&!dg&&CFG.lighting!==false?T.uIn*(1-(weather.k||0)*.5):0;
  u.uStr.value=CFG.bloom?T.bloom:0;
  u.uAO.value=CFG.ssao?(env&&env.z>=5?Math.max(T.ao,.62):T.ao):0;
  if(u.uGI)u.uGI.value=CFG.rtgi&&typeof PP!=='undefined'&&PP.gi?(T.rtgi||.65):0;
  if(u.uDoF)u.uDoF.value=outdoor&&!dg?T.dof:0;
  u.uR.value=ri>0?T.rays:0;
  u.uFl.value=ri>0&&(CFG.quality==='ultra'||CFG.quality==='sinematik')?ri*(CFG.quality==='sinematik'?.95:.55):0;
  u.uSh.value=CFG.sharp===false?0:T.sharp;
  u.uVig.value=T.vig;
  u.uGr.value=CFG.grade===false?0:1;
}catch(e){}}
// ---- karakter, binek ve canavarlara altın kenar ışığı (rim light) + PBR metalik çevre yansıması ----
function grRimMat(m,boost){if(!m||m.userData.grRim||!(m.isMeshStandardMaterial||m.isMeshLambertMaterial))return;m.userData.grRim=1;
  if(m.isMeshStandardMaterial&&typeof ENVMAP!=='undefined'&&ENVMAP){
    if(!m.envMap)m.envMap=ENVMAP;
    m.envMapIntensity=Math.max(m.envMapIntensity||1,(m.metalness||0)>.35?1.45:boost?.85:.65);}
  const ob=m.onBeforeCompile;m.onBeforeCompile=function(sh,r){if(ob)ob.call(this,sh,r);
    sh.fragmentShader=sh.fragmentShader.replace('#include <opaque_fragment>',
      '{float rim=pow(1.0-clamp(dot(normalize(normal),normalize(vViewPosition)),0.0,1.0),3.2);outgoingLight+=vec3(.30,.25,.16)*rim*('+(boost?'1.15':'.72')+');}\n#include <opaque_fragment>');};
  m.customProgramCacheKey=()=>'grRim'+(boost?'1':'0')+(m.type||'');m.needsUpdate=true;}
function grPatchEntity(root,boost){if(!root||CFG.quality==='dusuk')return;try{root.traverse(o=>{if(!o.isMesh||!o.material)return;
  const ms=Array.isArray(o.material)?o.material:[o.material];for(const m of ms)grRimMat(m,boost);});}catch(e){}}
if(typeof buildHero==='function'){const _bh=buildHero;buildHero=function(){const R=_bh.apply(this,arguments);if(R&&R.root)grPatchEntity(R.root,true);return R;};}
if(typeof buildMount==='function'){const _bm=buildMount;buildMount=function(){const R=_bm.apply(this,arguments);if(R&&R.root)grPatchEntity(R.root,true);return R;};}
// ---- GPU tabanlı rüzgârda dalgalanan 3D bozkır/çayır çimen halısı (1 draw call) ----
const GR_G={im:null,n:0,cx:-999,cz:-999,u:{uT:{value:0},uP:{value:new THREE.Vector3()}},m4:new THREE.Matrix4(),q:new THREE.Quaternion(),s:new THREE.Vector3(),p:new THREE.Vector3(),e:new THREE.Euler(),c:new THREE.Color()};
function grGrassGeo(){const g=new THREE.BufferGeometry(),P=[],C=[],N=[];
  const rootC=new THREE.Color('#6b663a'),midC=new THREE.Color('#7f7a48'),tipC=new THREE.Color('#a49c62');
  const push=(a,b,c,ca,cb,cc)=>{P.push(...a,...b,...c);C.push(ca.r,ca.g,ca.b,cb.r,cb.g,cb.b,cc.r,cc.g,cc.b);N.push(0,1,0,0,1,0,0,1,0);};
  for(let k=0;k<6;k++){const a=k*1.0472+.25,ca=Math.cos(a),sa=Math.sin(a),ox=ca*.11,oz=sa*.11,w=.048,h=.20+(k%3)*.07,ln=.14+(k%2)*.06;
    const px=-sa*w,pz=ca*w,mx=ox+ca*ln*.45,mz=oz+sa*ln*.45,tx=ox+ca*ln,tz=oz+sa*ln;
    push([ox-px,0,oz-pz],[ox+px,0,oz+pz],[mx+px*.55,h*.55,mz+pz*.55],rootC,rootC,midC);
    push([ox-px,0,oz-pz],[mx+px*.55,h*.55,mz+pz*.55],[mx-px*.55,h*.55,mz-pz*.55],rootC,midC,midC);
    push([mx-px*.55,h*.55,mz-pz*.55],[mx+px*.55,h*.55,mz+pz*.55],[tx,h,tz],midC,midC,tipC);}
  g.setAttribute('position',new THREE.Float32BufferAttribute(P,3));g.setAttribute('color',new THREE.Float32BufferAttribute(C,3));g.setAttribute('normal',new THREE.Float32BufferAttribute(N,3));return g;}
function grGrassInit(){if(GR_G.im||!SC)return;const MAX=7200;
  const m=new THREE.MeshLambertMaterial({vertexColors:true,side:THREE.DoubleSide});m.userData.xm=1;m.userData.noSnow=1;
  m.onBeforeCompile=sh=>{sh.uniforms.uT=GR_G.u.uT;sh.uniforms.uP=GR_G.u.uP;
    sh.vertexShader='uniform float uT;uniform vec3 uP;varying float vGF;\n'+sh.vertexShader.replace('#include <begin_vertex>',`#include <begin_vertex>
      vec4 gp=instanceMatrix*vec4(0.,0.,0.,1.);float bend=clamp(position.y*3.2,0.,1.);
      float wv=sin(uT*1.8+gp.x*.45+gp.z*.32)*.09+sin(uT*3.1+gp.x*1.1-gp.z*.8)*.035;
      transformed.x+=wv*bend*bend;transformed.z+=wv*.6*bend*bend;
      vec2 dp=gp.xz-uP.xz;float dl=length(dp);float push=(1.-smoothstep(.35,1.45,dl))*bend;
      if(dl>.01){transformed.xz+=normalize(dp)*push*.28;transformed.y-=push*.12;}
      vGF=1.-smoothstep(18.,29.,dl);`);
    sh.fragmentShader='varying float vGF;\n'+sh.fragmentShader.replace('#include <opaque_fragment>','if(vGF<.03)discard;\noutgoingLight+=diffuseColor.rgb*vec3(.16,.15,.09);\n#include <opaque_fragment>');};
  m.customProgramCacheKey=()=>'grGrass1';
  const im=new THREE.InstancedMesh(grGrassGeo(),m,MAX);im.frustumCulled=false;im.castShadow=false;im.receiveShadow=true;im.count=0;SC.add(im);GR_G.im=im;}
function grGrassSeed(cx,cz,want){const im=GR_G.im;if(!im||!want){if(im)im.count=0;return;}
  const R=28,step=Math.sqrt((R*2)*(R*2)/want);let k=0;
  const x0=Math.floor((cx-R)/step)*step,z0=Math.floor((cz-R)/step)*step;
  for(let gx=x0;gx<=cx+R&&k<7200;gx+=step)for(let gz=z0;gz<=cz+R&&k<7200;gz+=step){
    const h1=hash(gx*13.7|0,gz*29.3|0),h2=hash(gx*31.1|0,gz*17.9|0);
    const x=gx+(h1-.5)*step*.9,z=gz+(h2-.5)*step*.9;
    if((x-cx)*(x-cx)+(z-cz)*(z-cz)>R*R)continue;
    const tx=Math.floor(x),tz=Math.floor(z);if(tx<3||tz<3||tx>=MW-3||tz>=MH-3)continue;
    const i=tz*MW+tx;if(ground[i]!==0||solid[i])continue;
    const zn=typeof ZT!=='undefined'?ZT[i]:0;if(zn!==0&&zn!==1&&zn!==2&&zn!==3&&zn!==9)continue;
    const y=hAt(x,z)-.03;const sc=.75+h1*.75;
    GR_G.p.set(x,y,z);GR_G.e.set(0,h2*TAU,0);GR_G.q.setFromEuler(GR_G.e);GR_G.s.set(sc,sc*(.85+h2*.55),sc);
    GR_G.m4.compose(GR_G.p,GR_G.q,GR_G.s);im.setMatrixAt(k,GR_G.m4);
    const sh=.84+h1*.28;GR_G.c.setRGB(sh,sh*(.96+h2*.07),sh*.9);im.setColorAt(k,GR_G.c);k++;}
  im.count=k;im.instanceMatrix.needsUpdate=true;if(im.instanceColor)im.instanceColor.needsUpdate=true;}
{const rf=renderFinal;renderFinal=function(env){try{
  if(state==='play'&&P&&typeof hAt==='function'){
    const T=grTier(),on=CFG.grass!==false&&T.grass>0&&env&&typeof OUTZ==='function'&&OUTZ(env.z)&&!(typeof DGENV!=='undefined'&&DGENV[env.z]);
    if(on&&!GR_G.im)grGrassInit();
    if(GR_G.im){GR_G.im.visible=!!on;if(on){
      const px=P.x*U,pz=P.y*U;GR_G.u.uT.value=now;GR_G.u.uP.value.set(px,hAt(px,pz),pz);
      if(Math.hypot(px-GR_G.cx,pz-GR_G.cz)>3.8||GR_G.n!==T.grass){GR_G.cx=px;GR_G.cz=pz;GR_G.n=T.grass;grGrassSeed(px,pz,T.grass);}}}}
}catch(e){}return rf.apply(this,arguments);};}
// ---- anizotropik doku süzme + tüm PBR yapı/zırh malzemelerine ENVMAP bağlama ----
{const GA={seen:new WeakSet(),last:0};function grAniso(){try{if(typeof R3==='undefined'||!R3.capabilities)return;
  const mx=Math.min(grTier().aniso,R3.capabilities.getMaxAnisotropy()||1);if(mx<=1)return;
  if(GA.last!==mx){GA.seen=new WeakSet();GA.last=mx;}
  SC.traverse(o=>{const ms=o.material?(Array.isArray(o.material)?o.material:[o.material]):null;if(!ms)return;for(const m of ms){if(!m||GA.seen.has(m))continue;GA.seen.add(m);
    if(m.isMeshStandardMaterial&&typeof ENVMAP!=='undefined'&&ENVMAP&&!m.envMap){m.envMap=ENVMAP;m.envMapIntensity=Math.max(m.envMapIntensity||.6,(m.metalness||0)>.35?1.35:.62);m.needsUpdate=true;}
    for(const k of ['map','normalMap','roughnessMap','aoMap','emissiveMap']){const t=m[k];if(t&&t.isTexture&&!t.isDataTexture&&t.anisotropy!==mx){t.anisotropy=mx;t.needsUpdate=true;}}}});
  if(typeof FOL!=='undefined'&&FOL.atlas&&FOL.atlas.anisotropy!==mx){FOL.atlas.anisotropy=mx;FOL.atlas.needsUpdate=true;}
}catch(e){}}
setInterval(()=>{if(state==='play')grAniso();},3500);}
