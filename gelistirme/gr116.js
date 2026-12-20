// ================= GR116 v10.116.3: 60+ FPS NET HD + 21° BAŞLANGIÇ + YUKARI-AŞAĞI BAKIŞ + SABİT %103 YAKINLIK =================
// • Başlangıç kamera açısı 21° (0.3665 rad); fareyle sağ-tık yukarı-aşağı ve yatay bakış serbesttir.
// • Kamera yakınlığı %103 (1.03) olarak SABİT kalır (fare tekerleği yakınlığı bozmaz).
// • Yüksek FPS (60–70+) + Jilet Netlik dengesi:
//   - Doğal 1:1 keskin çözünürlük (scale: 1.0, DPR ≤ 1.25 — gereksiz 4K üst-örnekleme yok)
//   - Ağır SSAO ve 4096 gölge yükü kapalı (2048px gölge, 4 karede bir güncelleme = 8× hızlı gölge geçişi)
//   - Sıfır FPS maliyetli görsel netlik: 16× Anizotropik doku süzme + CAS keskinleştirme + canlı ACESFilmic ışık/renk
(function(){
'use strict';
if(window._GR116_INIT)return;
window._GR116_INIT=1;

const FIXED_PITCH_DEG=21;
const FIXED_PITCH_RAD=FIXED_PITCH_DEG*Math.PI/180;
const FIXED_ZOOM=1.03;

// 1) Varsayılanları ve önceki ağır v10.116.0-2 kayıtlarını 60+ FPS Net HD + 21° / %103 profiline geçir
try{
  if(typeof DEF_CFG==='object'&&DEF_CFG){
    DEF_CFG.pitch=FIXED_PITCH_RAD;
    DEF_CFG.zoom=FIXED_ZOOM;
    DEF_CFG.quality=isTouch?'orta':'yuksek';
    DEF_CFG.scale=1.0;
    DEF_CFG.autoRes=false;
    DEF_CFG.shadows=true;
    DEF_CFG.bloom=true;
    DEF_CFG.ssao=false;
    DEF_CFG.rtgi=false;
    DEF_CFG.sharp=true;
    DEF_CFG.grade=true;
    DEF_CFG.rays=true;
    DEF_CFG.clouds=true;
    DEF_CFG.grass=true;
  }
  if(typeof PRESETS==='object'&&PRESETS){
    PRESETS.yuksek=Object.assign({},PRESETS.yuksek,{scale:1.0,shadows:true,bloom:true,ssao:false,rtgi:false,grade:true,sharp:true,rays:true,grass:true,clouds:true});
    PRESETS.ultra=Object.assign({},PRESETS.ultra,{scale:1.0,shadows:true,bloom:true,ssao:false,rtgi:false,grade:true,sharp:true,rays:true,grass:true,clouds:true});
    PRESETS.sinematik=Object.assign({},PRESETS.sinematik,{scale:1.1,shadows:true,bloom:true,ssao:true,rtgi:false,grade:true,sharp:true,rays:true,grass:true,clouds:true});
  }
  if(typeof CFG==='object'&&CFG){
    CFG.zoom=FIXED_ZOOM;
    if(CFG._gr116!==2){
      CFG._gr116=2;
      CFG._hwSet=1;
      if(CFG.pitch==null||CFG.pitch>0.5)CFG.pitch=FIXED_PITCH_RAD;
      const q=isTouch?'orta':'yuksek';
      Object.assign(CFG,PRESETS[q],{quality:q,scale:1.0,autoRes:false,ssao:false,rtgi:false,sharp:true,grade:true});
      if(typeof saveCfg==='function')saveCfg();
    }
  }
  if(typeof CAMS==='object'&&CAMS){
    const p0=(typeof CFG==='object'&&CFG&&CFG.pitch!=null)?CFG.pitch:FIXED_PITCH_RAD;
    CAMS.pitch=p0;
    CAMS.pitchT=p0;
  }
  if(typeof zoomCur!=='undefined')zoomCur=FIXED_ZOOM;
  if(typeof DYN!=='undefined')DYN=1;
}catch(e){console.warn('gr116 init',e);}

// 2) Sıfır FPS maliyetli canlı renk, CAS keskinleştirme ve 16× anizotropik doku süzme
try{
  if(typeof GR1==='object'&&GR1&&GR1.tiers){
    GR1.tiers.orta     =Object.assign(GR1.tiers.orta,     {exp:1.01,sun:1.20,hemi:0.98,amb:.16,uIn:.04,bloom:.09,ao:0,  rays:.14,sharp:.16,vig:.05,aniso:16,shStep:5});
    GR1.tiers.yuksek   =Object.assign(GR1.tiers.yuksek,   {exp:1.03,sun:1.26,hemi:1.02,amb:.18,uIn:.06,bloom:.12,ao:0,  rays:.22,sharp:.20,vig:.05,aniso:16,shStep:4});
    GR1.tiers.ultra    =Object.assign(GR1.tiers.ultra,    {exp:1.03,sun:1.28,hemi:1.03,amb:.18,uIn:.07,bloom:.13,ao:.30,rays:.26,sharp:.22,vig:.05,aniso:16,shStep:3});
    GR1.tiers.sinematik=Object.assign(GR1.tiers.sinematik,{exp:1.04,sun:1.30,hemi:1.04,amb:.19,uIn:.08,bloom:.14,ao:.36,rays:.30,sharp:.24,vig:.05,aniso:16,shStep:3});
  }
}catch(e){}

// 3) Kamera yakınlığı (%103) SABİT, fareyle yukarı-aşağı (pitch) ve yatay (yaw) bakış SERBEST
if(typeof zoomBy==='function'){
  zoomBy=function(){
    CFG.zoom=FIXED_ZOOM;
    zoomCur=FIXED_ZOOM;
  };
}
if(typeof updateCamera==='function'){
  const _uc=updateCamera;
  updateCamera=function(dt){
    CFG.zoom=FIXED_ZOOM;
    zoomCur=FIXED_ZOOM;
    return _uc.apply(this,arguments);
  };
}
if(typeof renderSettings==='function'){
  const _rset=renderSettings;
  renderSettings=function(){
    const r=_rset.apply(this,arguments);
    try{
      const b=document.getElementById('setBody');
      if(!b)return r;
      const zIn=b.querySelector('input[data-cfg="zoom"]');
      if(zIn){
        zIn.value=FIXED_ZOOM;zIn.disabled=true;
        const o=zIn.parentElement&&zIn.parentElement.querySelector('output');
        if(o)o.textContent='%103 (Sabit)';
      }
    }catch(e){}
    return r;
  };
}

// 4) Dengeli 60+ FPS gölge haritası (en fazla 2048px) + 16× anizotropi
if(typeof applyQuality==='function'){
  const _aq=applyQuality;
  applyQuality=function(){
    const r=_aq.apply(this,arguments);
    try{
      if(typeof SUN!=='undefined'&&SUN&&SUN.shadow){
        SUN.shadow.bias=-0.00035;
        SUN.shadow.normalBias=0.025;
        const targetMs=CFG.quality==='dusuk'?1024:CFG.quality==='orta'?1024:2048;
        if(SUN.shadow.mapSize.x!==targetMs){
          SUN.shadow.mapSize.set(targetMs,targetMs);
          if(SUN.shadow.map){SUN.shadow.map.dispose();SUN.shadow.map=null;}
        }
      }
      if(typeof grAniso==='function')setTimeout(grAniso,80);
    }catch(e){}
    return r;
  };
}

setTimeout(()=>{
  try{
    if(typeof applyQuality==='function')applyQuality();
    if(typeof resize==='function')resize();
    if(typeof grAniso==='function')grAniso();
  }catch(e){}
},180);
})();
