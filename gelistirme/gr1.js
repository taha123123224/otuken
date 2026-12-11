// ================= GR1 v10.38: modern doğal güneş ışığı, sinematik renk tonlaması ve 5 kademeli grafik kalitesi =================
// · Aşırı doygun plastik renkler yerine modern AAA oyunlardaki soluk-doğal ama ışıklı renk dengesi (ACES + hafif filmik desatürasyon).
// · Güçlü sıcak güneş ışığı + serin gökyüzü dolgu ışığı (gölgeler simsiyah boşluk olmaz, doğal atmosferik derinlik taşır).
// · Düşük / Orta / Yüksek / Ultra / Sinematik ayarlarına göre gölge çözünürlüğü, SSAO, hacimsel güneş ışığı, atmosferik pus ve anizotropik doku süzme.
if(CFG.vivid===undefined)CFG.vivid=true;
const GR1={
  sun:new THREE.Color(1.0,.93,.80),
  sky:new THREE.Color(.58,.74,.93),
  gnd:new THREE.Color(.38,.36,.24),
  fog:new THREE.Color(.76,.83,.90),
  tiers:{
    dusuk:    {exp:1.02,sun:1.05,hemi:1.22,amb:.26,uIn:0,  bloom:0,  ao:0,  rays:0,  sharp:0,  vig:.06,aniso:2},
    orta:     {exp:1.05,sun:1.12,hemi:1.26,amb:.25,uIn:.18,bloom:.28,ao:0,  rays:.25,sharp:.08,vig:.09,aniso:4},
    yuksek:   {exp:1.07,sun:1.18,hemi:1.30,amb:.25,uIn:.30,bloom:.42,ao:.38,rays:.72,sharp:.14,vig:.11,aniso:8},
    ultra:    {exp:1.09,sun:1.24,hemi:1.34,amb:.26,uIn:.42,bloom:.52,ao:.54,rays:1.0,sharp:.18,vig:.13,aniso:16},
    sinematik:{exp:1.11,sun:1.30,hemi:1.38,amb:.27,uIn:.52,bloom:.62,ao:.66,rays:1.2,sharp:.22,vig:.16,aniso:16}
  }
};
function grTier(){return GR1.tiers[CFG.quality]||GR1.tiers.yuksek;}
{const ae=applyEnv;applyEnv=function(env,tx,tz){ae(env,tx,tz);try{
  if(!env||env.menu||(typeof DGENV!=='undefined'&&DGENV[env.z]))return;
  const day=clamp(1-(env.dark||0)*1.6,0,1);if(day<=0)return;
  const T=grTier();
  // doğal güneş ışığı + serin gökyüzü dolgu ışığı (gölgeler yumuşak ve okunaklı kalır)
  R3.toneMappingExposure*=lerp(1,T.exp,day);
  SUN.intensity*=lerp(1,T.sun,day);SUN.color.lerp(GR1.sun,.42*day);
  HEMI.intensity*=lerp(1,T.hemi,day);HEMI.color.lerp(GR1.sky,.45*day);HEMI.groundColor.lerp(GR1.gnd,.48*day);
  if(typeof AMB!=='undefined'&&AMB)AMB.intensity=Math.max(AMB.intensity,T.amb);
  SC.fog.near*=1+.45*day;SC.fog.far*=1+.35*day;SC.fog.color.lerp(GR1.fog,.32*day);
}catch(e){}};}
// post-işleme katmanını kalite kademesine göre ince ayarla (pass(COMP,null) öncesi çağrılır)
function grApplyComp(u,env,outdoor,ri){try{
  const T=grTier(),dg=env&&typeof DGENV!=='undefined'&&DGENV[env.z];
  u.uIn.value=outdoor&&!dg&&CFG.lighting!==false?T.uIn*(1-(weather.k||0)*.5):0;
  u.uStr.value=CFG.bloom?T.bloom:0;
  u.uAO.value=CFG.ssao?(env&&env.z>=5?Math.max(T.ao,.6):T.ao):0;
  u.uR.value=ri>0?T.rays:0;
  u.uFl.value=ri>0&&(CFG.quality==='ultra'||CFG.quality==='sinematik')?ri*(CFG.quality==='sinematik'?.95:.55):0;
  u.uSh.value=CFG.sharp===false?0:T.sharp;
  u.uVig.value=T.vig;
  u.uGr.value=CFG.grade===false?0:1;
}catch(e){}}
// anizotropik doku süzme: kalite kademesine göre tüm dokularda net eğik açı ayrıntısı
{const GA={seen:new WeakSet(),last:0};function grAniso(){try{if(typeof R3==='undefined'||!R3.capabilities)return;
  const mx=Math.min(grTier().aniso,R3.capabilities.getMaxAnisotropy()||1);if(mx<=1)return;
  if(GA.last!==mx){GA.seen=new WeakSet();GA.last=mx;}
  SC.traverse(o=>{const ms=o.material?(Array.isArray(o.material)?o.material:[o.material]):null;if(!ms)return;for(const m of ms){if(!m||GA.seen.has(m))continue;GA.seen.add(m);
    for(const k of ['map','normalMap','roughnessMap','aoMap','emissiveMap']){const t=m[k];if(t&&t.isTexture&&!t.isDataTexture&&t.anisotropy!==mx){t.anisotropy=mx;t.needsUpdate=true;}}}});
  if(typeof FOL!=='undefined'&&FOL.atlas&&FOL.atlas.anisotropy!==mx){FOL.atlas.anisotropy=mx;FOL.atlas.needsUpdate=true;}
}catch(e){}}
setInterval(()=>{if(state==='play')grAniso();},3500);}
