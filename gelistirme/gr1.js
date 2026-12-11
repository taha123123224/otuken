// ================= GR1 v10.41: her sisteme dengeli AAA grafik + otomatik donanım algılama + PBR/RTGI =================
// · Cihazın GPU, işlemci çekirdeği, RAM ve ekranını algılayıp en ideal kalite kademesini otomatik önerir/uygular.
// · Düşük ayarda bile net PBR zemin, doğal güneş ışığı, yüksek çözünürlüklü ağaç/kaya dokuları ve 4× anizotropik süzme korunur.
// · Ekran alanı ışın izleme (RTGI), karakter altın kenar ışığı ve tüm mesafelerde jilet gibi net Sinematik mod.
if(CFG.vivid===undefined)CFG.vivid=true;
if(CFG.rtgi===undefined)CFG.rtgi=CFG.quality==='yuksek'||CFG.quality==='ultra'||CFG.quality==='sinematik';
const GR1={
  sun:new THREE.Color(1.0,.91,.76),
  sky:new THREE.Color(.52,.70,.94),
  gnd:new THREE.Color(.34,.32,.21),
  fog:new THREE.Color(.74,.82,.90),
  tiers:{
    dusuk:    {exp:1.06,sun:1.18,hemi:1.09,amb:.20,uIn:.08,bloom:0,  ao:0,  rtgi:0,  rays:0,  sharp:.06,vig:.08,aniso:4},
    orta:     {exp:1.08,sun:1.22,hemi:1.10,amb:.19,uIn:.16,bloom:.34,ao:0,  rtgi:0,  rays:.35,sharp:.10,vig:.10,aniso:4},
    yuksek:   {exp:1.09,sun:1.28,hemi:1.11,amb:.19,uIn:.24,bloom:.48,ao:.42,rtgi:.68,rays:.78,sharp:.15,vig:.12,aniso:8},
    ultra:    {exp:1.11,sun:1.35,hemi:1.13,amb:.20,uIn:.34,bloom:.58,ao:.56,rtgi:.92,rays:1.05,sharp:.19,vig:.13,aniso:16},
    sinematik:{exp:1.13,sun:1.42,hemi:1.15,amb:.20,uIn:.40,bloom:.66,ao:.66,rtgi:1.12,rays:1.22,sharp:.22,vig:.14,aniso:16}
  },
  hw:null
};
// ---- otomatik donanım algılama (GPU + CPU + RAM + Mobil) ----
function grHWInfo(){if(GR1.hw)return GR1.hw;
  let gpu='Standart GPU';try{const gl=R3&&R3.getContext?R3.getContext():null;
    if(gl){const ext=gl.getExtension('WEBGL_debug_renderer_info');
      const raw=ext?gl.getParameter(ext.UNMASKED_RENDERER_WEBGL):gl.getParameter(gl.RENDERER);
      if(raw)gpu=String(raw).replace(/^ANGLE\s*\([^,]+,\s*/i,'').replace(/\s*Direct3D.*$/i,'').replace(/\s*\(0x[0-9a-f]+\).*$/i,'').replace(/\)$/, '').trim().slice(0,44);}}catch(e){}
  const cores=navigator.hardwareConcurrency||4,ram=navigator.deviceMemory||0,mob=!!(typeof isTouch!=='undefined'&&isTouch),g=gpu.toLowerCase();
  let rec='yuksek';
  if(/rtx\s*(40[6-9]0|50[6-9]0|30[7-9]0|4090|3090|3080)|rx\s*(7[89]00|6[89]00|9070)|apple\s*m[234]\s*(pro|max|ultra)/i.test(g))rec='sinematik';
  else if(/rtx\s*(20|30|40|50)|rx\s*(6[67]00|7[67]00|5700)|arc\s*a7|apple\s*m[234]|gtx\s*(1080|1660|1070)/i.test(g))rec='ultra';
  else if(/gtx\s*(1050|1060|1650|960|970|980)|rx\s*(5[6-9]0|6[45]00|5500)|apple\s*m1|iris\s*xe|radeon\s*(780m|680m|vega)/i.test(g))rec='yuksek';
  else if(mob||/intel.*(uhd|hd\s*graphics|iris)|mali|adreno|powervr|swiftshader|llvmpipe|basic\s*render|geforce\s*(mx|gt\s*[6789]|820|920|940)/i.test(g)){
    rec=(/swiftshader|llvmpipe|basic\s*render|hd\s*4000|hd\s*520|uhd\s*600|mali-g5|adreno\s*[45]/i.test(g)||(ram&&ram<=4)||cores<=2)?'dusuk':'orta';}
  else if(cores>=12&&(ram>=16||!ram))rec='ultra';
  else if(cores<=4||(ram&&ram<=4))rec='orta';
  if(mob&&(rec==='sinematik'||rec==='ultra'))rec='yuksek';
  return GR1.hw={gpu,cores,ram,mob,rec};}
function grApplyAutoHW(notify){try{const hw=grHWInfo(),q=hw.rec;
  if(typeof PRESETS!=='undefined'&&PRESETS[q]){Object.assign(CFG,PRESETS[q],{quality:q,_hwSet:1});
    if(typeof saveCfg==='function')saveCfg();if(typeof resize==='function')resize();if(typeof applyQuality==='function')applyQuality();
    if(typeof renderSettings==='function'&&document.querySelector('#settings:not([hidden])'))renderSettings();
    if(notify&&typeof toast==='function')toast('Otomatik Grafik Ayarı',`${hw.gpu} için ${(typeof QN!=='undefined'&&QN[q])||q} ayar uygulandı`);}
}catch(e){}}
// ilk açılışta daha önce kullanıcı ayarı kaydedilmediyse donanıma göre otomatik ayarla
setTimeout(()=>{try{if(!CFG._hwSet&&!(store&&store.getItem(CFG_KEY)))grApplyAutoHW(false);}catch(e){}},600);
document.addEventListener('click',e=>{const b=e.target&&e.target.closest&&e.target.closest('[data-act="hwauto"]');if(b)grApplyAutoHW(true);});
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
function grPatchEntity(root,boost){if(!root)return;try{root.traverse(o=>{if(!o.isMesh||!o.material)return;
  const ms=Array.isArray(o.material)?o.material:[o.material];for(const m of ms)grRimMat(m,boost);});}catch(e){}}
if(typeof buildHero==='function'){const _bh=buildHero;buildHero=function(){const R=_bh.apply(this,arguments);if(R&&R.root)grPatchEntity(R.root,true);return R;};}
if(typeof buildMount==='function'){const _bm=buildMount;buildMount=function(){const R=_bm.apply(this,arguments);if(R&&R.root)grPatchEntity(R.root,true);return R;};}
// ---- sıfır takılma: açılışta yetenek efektleri ve gölgelendiricileri ön-ısıt + periyodik tam sahne taraması yerine tek seferlik anizotropik geçiş ----
{const GA={seen:new WeakSet(),last:0,warm:0};
function grAniso(){try{if(typeof R3==='undefined'||!R3.capabilities)return;
  const mx=Math.min(grTier().aniso,R3.capabilities.getMaxAnisotropy()||1);if(mx<=1)return;
  if(GA.last!==mx){GA.seen=new WeakSet();GA.last=mx;}
  SC.traverse(o=>{const ms=o.material?(Array.isArray(o.material)?o.material:[o.material]):null;if(!ms)return;for(const m of ms){if(!m||GA.seen.has(m))continue;GA.seen.add(m);
    if(m.isMeshStandardMaterial&&typeof ENVMAP!=='undefined'&&ENVMAP&&!m.envMap){m.envMap=ENVMAP;m.envMapIntensity=Math.max(m.envMapIntensity||.6,(m.metalness||0)>.35?1.35:.62);m.needsUpdate=true;}
    for(const k of ['map','normalMap','roughnessMap','aoMap','emissiveMap']){const t=m[k];if(t&&t.isTexture&&!t.isDataTexture&&t.anisotropy!==mx){t.anisotropy=mx;t.needsUpdate=true;}}}});
  if(typeof FOL!=='undefined'&&FOL.atlas&&FOL.atlas.anisotropy!==mx){FOL.atlas.anisotropy=mx;FOL.atlas.needsUpdate=true;}
}catch(e){}}
function grPrewarm(){if(GA.warm)return;GA.warm=1;try{
  if(typeof fx2Init==='function')fx2Init();
  if(typeof fx3ShieldTex==='function')fx3ShieldTex();
  if(typeof glowTex==='function')glowTex();
  grAniso();
  if(typeof R3!=='undefined'&&R3.compile&&typeof SC!=='undefined'&&typeof CAM3!=='undefined')R3.compile(SC,CAM3);
}catch(e){}}
if(typeof applyQuality==='function'){const _aq2=applyQuality;applyQuality=function(){_aq2.apply(this,arguments);setTimeout(grAniso,120);};}
const _wt=setInterval(()=>{if(state==='play'&&typeof P!=='undefined'&&P){clearInterval(_wt);setTimeout(grPrewarm,450);}},600);}
