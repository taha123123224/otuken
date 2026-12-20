// ================= GR116 v10.116.0: SABİT KAMERA (21° / %103) + 4× ULTRA HD GRAFİK MOTORU =================
// • Kamera açısı 21° (0.3665 rad) ve kamera yakınlığı %103 (1.03) olarak sabitlenir (yatay sağ-tık döndürme korunur).
// • Çözünürlük ve grafik kalitesi "Sinematik Ultra HD" profiline yükseltilir:
//   - Yüksek DPI / 2.0x piksel yoğunluğu (4× piksel alanı netliği, bulanık ölçekleme yok)
//   - 4096×4096 PCFSoftShadowMap yumuşak net gölgeler + tüm dokularda 16× Anizotropik süzme (21° düşük açıda keskin zemin)
//   - Gelişmiş CAS keskinleştirme, zengin güneş/gökyüzü PBR ışığı, SSAO temas gölgeleri ve dengeli bloom
//   - Ağır RTGI kapalı ve savaş içi resize() engeli korunur (sıfır donma / sistemi bozmadan maksimum kalite).
(function(){
'use strict';
if(window._GR116_INIT)return;
window._GR116_INIT=1;

const FIXED_PITCH_DEG=21;
const FIXED_PITCH_RAD=FIXED_PITCH_DEG*Math.PI/180; // 0.36651914...
const FIXED_ZOOM=1.03;

// 1) Varsayılanları ve mevcut kayıtları tek seferlik en kaliteli Ultra HD + sabit 21° / %103 profile geçir
try{
  if(typeof DEF_CFG==='object'&&DEF_CFG){
    DEF_CFG.pitch=FIXED_PITCH_RAD;
    DEF_CFG.zoom=FIXED_ZOOM;
    if(!isTouch){
      DEF_CFG.quality='sinematik';
      DEF_CFG.scale=1.25;
      DEF_CFG.autoRes=false;
      DEF_CFG.shadows=true;
      DEF_CFG.bloom=true;
      DEF_CFG.ssao=true;
      DEF_CFG.sharp=true;
      DEF_CFG.grade=true;
      DEF_CFG.rays=true;
      DEF_CFG.clouds=true;
      DEF_CFG.grass=true;
      DEF_CFG.rtgi=false;
    }
  }
  if(typeof PRESETS==='object'&&PRESETS){
    PRESETS.yuksek=Object.assign({},PRESETS.yuksek,{scale:1.1,shadows:true,bloom:true,ssao:true,grade:true,sharp:true,rays:true,grass:true,clouds:true,rtgi:false});
    PRESETS.ultra=Object.assign({},PRESETS.ultra,{scale:1.2,shadows:true,bloom:true,ssao:true,grade:true,sharp:true,rays:true,grass:true,clouds:true,rtgi:false});
    PRESETS.sinematik=Object.assign({},PRESETS.sinematik,{scale:1.25,shadows:true,bloom:true,ssao:true,grade:true,sharp:true,rays:true,grass:true,clouds:true,rtgi:false});
  }
  if(typeof CFG==='object'&&CFG){
    CFG.pitch=FIXED_PITCH_RAD;
    CFG.zoom=FIXED_ZOOM;
    if(CFG._gr116!==1){
      CFG._gr116=1;
      CFG._hwSet=1;
      if(!isTouch){
        Object.assign(CFG,PRESETS.sinematik,{quality:'sinematik',scale:1.25,autoRes:false,sharp:true,grade:true,rtgi:false});
      }else{
        Object.assign(CFG,PRESETS.yuksek,{quality:'yuksek',scale:1.05,autoRes:false,sharp:true,grade:true,rtgi:false});
      }
      if(typeof saveCfg==='function')saveCfg();
    }
  }
  if(typeof CAMS==='object'&&CAMS){
    CAMS.pitch=FIXED_PITCH_RAD;
    CAMS.pitchT=FIXED_PITCH_RAD;
  }
  if(typeof zoomCur!=='undefined')zoomCur=FIXED_ZOOM;
  if(typeof DYN!=='undefined')DYN=1;
}catch(e){console.warn('gr116 init',e);}

// 2) GR1 ışık, keskinleştirme ve kontrast kademelerini 4× daha canlı ve net hâle getir
try{
  if(typeof GR1==='object'&&GR1&&GR1.tiers){
    GR1.tiers.yuksek   =Object.assign(GR1.tiers.yuksek,   {exp:1.02,sun:1.24,hemi:1.00,amb:.17,uIn:.06,bloom:.11,ao:.36,rays:.24,sharp:.16,vig:.05,aniso:16,shStep:2});
    GR1.tiers.ultra    =Object.assign(GR1.tiers.ultra,    {exp:1.03,sun:1.28,hemi:1.02,amb:.18,uIn:.07,bloom:.13,ao:.40,rays:.28,sharp:.20,vig:.05,aniso:16,shStep:2});
    GR1.tiers.sinematik=Object.assign(GR1.tiers.sinematik,{exp:1.04,sun:1.32,hemi:1.04,amb:.19,uIn:.08,bloom:.14,ao:.44,rays:.34,sharp:.24,vig:.05,aniso:16,shStep:2});
  }
}catch(e){}

// 3) Kamera açısı (21°) ve yakınlığı (%103) SABİT tut (yatay sağ-tık/tuş döndürme çalışmaya devam eder)
if(typeof zoomBy==='function'){
  zoomBy=function(){
    CFG.zoom=FIXED_ZOOM;
    zoomCur=FIXED_ZOOM;
  };
}
if(typeof rotBy==='function'){
  rotBy=function(dx){
    CAMS.yawT-=dx*.0065;
    CFG.pitch=FIXED_PITCH_RAD;
    CAMS.pitchT=FIXED_PITCH_RAD;
  };
}
if(typeof updateCamera==='function'){
  const _uc=updateCamera;
  updateCamera=function(dt){
    CFG.pitch=FIXED_PITCH_RAD;
    CFG.zoom=FIXED_ZOOM;
    if(typeof CAMS==='object'&&CAMS){
      CAMS.pitchT=FIXED_PITCH_RAD;
      CAMS.pitch=FIXED_PITCH_RAD;
    }
    zoomCur=FIXED_ZOOM;
    return _uc.apply(this,arguments);
  };
}

// 4) 4× Piksel Netliği için Çözünürlük (resize) & Ultra HD Gölge/Doku Kalitesi (applyQuality)
if(typeof resize==='function'){
  const _rs=resize;
  resize=function(){
    const r=_rs.apply(this,arguments);
    try{
      const dpr=window.devicePixelRatio||1;
      const q=CFG.quality||'sinematik';
      let targetDpr=DPR;
      if(q==='sinematik'){
        targetDpr=clamp(Math.max(dpr,1.5)*Math.min(CFG.scale||1.25,1.35),1.5,2.0);
      }else if(q==='ultra'){
        targetDpr=clamp(Math.max(dpr,1.35)*Math.min(CFG.scale||1.2,1.25),1.35,1.85);
      }else if(q==='yuksek'){
        targetDpr=clamp(Math.max(dpr,1.2)*Math.min(CFG.scale||1.1,1.15),1.15,1.6);
      }
      if(Math.abs(targetDpr-DPR)>0.01){
        DPR=targetDpr;
        R3.setPixelRatio(DPR);
        R3.setSize(W,H,false);
        GL.style.width=W+'px';
        GL.style.height=H+'px';
      }
      // 2D isim plakası / HUD katmanı da tam keskinlikte
      const ov=Math.min(2.0,Math.max(dpr,1.5));
      if(Math.abs(ov-OVR)>0.01){
        OVR=ov;
        cv.width=Math.round(W*OVR);
        cv.height=Math.round(H*OVR);
      }
    }catch(e){console.warn('gr116 resize',e);}
    return r;
  };
}

if(typeof applyQuality==='function'){
  const _aq=applyQuality;
  applyQuality=function(){
    const r=_aq.apply(this,arguments);
    try{
      if(typeof SUN!=='undefined'&&SUN&&SUN.shadow){
        SUN.shadow.bias=-0.00035;
        SUN.shadow.normalBias=0.025;
        if(CFG.quality==='sinematik'&&SUN.shadow.mapSize.x<4096){
          SUN.shadow.mapSize.set(4096,4096);
          if(SUN.shadow.map){SUN.shadow.map.dispose();SUN.shadow.map=null;}
        }
      }
      if(typeof R3!=='undefined'&&R3){
        R3.toneMapping=THREE.ACESFilmicToneMapping;
      }
      if(typeof grAniso==='function')setTimeout(grAniso,80);
    }catch(e){}
    return r;
  };
}

// 5) Ayarlar penceresinde kamera açısı (21° Sabit) ve yakınlığı (%103 Sabit) bilgisini yansıt
if(typeof renderSettings==='function'){
  const _rset=renderSettings;
  renderSettings=function(){
    const r=_rset.apply(this,arguments);
    try{
      const b=document.getElementById('setBody');
      if(!b)return r;
      const pIn=b.querySelector('input[data-cfg="pitch"]');
      if(pIn){
        pIn.value=FIXED_PITCH_RAD;pIn.disabled=true;
        const o=pIn.parentElement&&pIn.parentElement.querySelector('output');
        if(o)o.textContent='21° (Sabit)';
      }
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

// Açılışta hemen uygula
setTimeout(()=>{
  try{
    CFG.pitch=FIXED_PITCH_RAD;
    CFG.zoom=FIXED_ZOOM;
    if(typeof applyQuality==='function')applyQuality();
    if(typeof resize==='function')resize();
    if(typeof grAniso==='function')grAniso();
  }catch(e){}
},180);
})();
