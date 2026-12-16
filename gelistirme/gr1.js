// ================= GR1 v10.32: aydınlık ve canlı dünya =================
// Gündüz dış mekânda pozlama ve gökten gelen dolgu ışığı artırıldı, sis uzağa itildi ve açıldı, yer yansıması ılık-yeşil;
// ekrana hafif doygunluk ve kontrast. Kasaba döşemeleri açık taş + çimen; çayır dokusu açık ve yumuşak.
if(CFG.vivid===undefined)CFG.vivid=true;
const GR1={c:new THREE.Color(),g:new THREE.Color(.34,.36,.24),sky:new THREE.Color(.78,.86,.95),sun:new THREE.Color(1,.9,.74),sky2:new THREE.Color(.7,.8,1)};
{const ae=applyEnv;applyEnv=function(env,tx,tz){ae(env,tx,tz);try{if(!env||env.menu||CFG.vivid===false||(typeof DGENV!=='undefined'&&DGENV[env.z]))return;
  const day=clamp(1-(env.dark||0)*1.6,0,1);if(day<=0)return;
  // doğal ışık: güçlü, ılık güneş + az dolgu = belirgin gölge ve derinlik; gökyüzü dolgusu hafif serin
  R3.toneMappingExposure*=1+.06*day;SUN.intensity*=1+.22*day;SUN.color.lerp(GR1.sun,.35*day);HEMI.intensity*=1-.1*day;HEMI.color.lerp(GR1.sky2,.3*day);HEMI.groundColor.lerp(GR1.g,.35*day);
  SC.fog.near*=1+.4*day;SC.fog.far*=1+.3*day;SC.fog.color.lerp(GR1.sky,.25*day);}catch(e){}};}
{const st=document.createElement('style');st.textContent='canvas#gl.vivid{filter:saturate(1.1) contrast(1.08)}';document.head.appendChild(st);
  const ap=()=>{try{const c=document.getElementById('gl')||(typeof GL!=='undefined'&&GL);if(c){if(!c.id)c.id='gl';c.classList.toggle('vivid',CFG.vivid!==false);}}catch(e){}};ap();setInterval(ap,2000);}
// tüm dokulara anizotropik süzme: bina, zemin ve eşya dokuları eğik açılarda bulanıklaşmaz (daha net ayrıntı)
{const GA={seen:new WeakSet(),n:0};function grAniso(){try{if(typeof R3==='undefined'||!R3.capabilities)return;const mx=Math.min(CFG.quality==='dusuk'?2:CFG.quality==='orta'?4:8,R3.capabilities.getMaxAnisotropy()||1);if(mx<=1)return;
  SC.traverse(o=>{const ms=o.material?(Array.isArray(o.material)?o.material:[o.material]):null;if(!ms)return;for(const m of ms){if(!m||GA.seen.has(m))continue;GA.seen.add(m);
    for(const k of ['map','normalMap','roughnessMap','aoMap','emissiveMap']){const t=m[k];if(t&&t.isTexture&&!t.isDataTexture&&t.anisotropy<mx){t.anisotropy=mx;t.needsUpdate=true;}}}});}catch(e){}}
 setInterval(()=>{if(state==='play')grAniso();},4000);}
