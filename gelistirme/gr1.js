// ================= GR1 v10.40.1: tam AAA grafik paketi — PBR yansıma, RTGI, karakter kenar ışığı ve tüm mesafelerde net Sinematik kalite =================
// · Ekran alanı ışın izleme (RTGI): yüzeylerden sıçrayan dolaylı ışık ve keskin temas gölgeleri.
// · PBR ortam yansıması (ENVMAP) tüm zırh, kılıç, yapı, sur ve zemin malzemelerine bağlanır; karakterlerde altın kenar ışığı (rim light).
// · Sinematik kademede uzak yapılar ve ufuk tamamen net (DoF ve renk ayrışması / chromatic aberration kapalı).
if(CFG.vivid===undefined)CFG.vivid=true;
if(CFG.rtgi===undefined)CFG.rtgi=CFG.quality==='yuksek'||CFG.quality==='ultra'||CFG.quality==='sinematik';
const GR1={
  sun:new THREE.Color(1.0,.91,.76),
  sky:new THREE.Color(.52,.70,.94),
  gnd:new THREE.Color(.34,.32,.21),
  fog:new THREE.Color(.74,.82,.90),
  tiers:{
    dusuk:    {exp:1.03,sun:1.10,hemi:1.05,amb:.19,uIn:0,  bloom:0,  ao:0,  rtgi:0,  rays:0,  sharp:0,  vig:.08,aniso:2},
    orta:     {exp:1.06,sun:1.18,hemi:1.08,amb:.19,uIn:.14,bloom:.32,ao:0,  rtgi:0,  rays:.30,sharp:.09,vig:.10,aniso:4},
    yuksek:   {exp:1.09,sun:1.26,hemi:1.10,amb:.19,uIn:.24,bloom:.48,ao:.42,rtgi:.68,rays:.78,sharp:.15,vig:.12,aniso:8},
    ultra:    {exp:1.11,sun:1.34,hemi:1.12,amb:.20,uIn:.34,bloom:.58,ao:.56,rtgi:.92,rays:1.05,sharp:.19,vig:.14,aniso:16},
    sinematik:{exp:1.13,sun:1.42,hemi:1.15,amb:.20,uIn:.42,bloom:.68,ao:.68,rtgi:1.15,rays:1.25,sharp:.23,vig:.14,aniso:16}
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
  if(u.uDoF)u.uDoF.value=0;
  if(u.uCA)u.uCA.value=0;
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
