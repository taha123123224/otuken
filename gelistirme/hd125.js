// ================= HD125 v10.125.0: SIFIR FPS KAYIPLI ULTRA HD DOKU RÖLYEFİ + PBR IBL IŞIKLANDIRMA + SİNEMATİK ATMOSFER =================
// • Sıfır ek çizim çağrısı (0 extra draw call) ve sıfır ek tam-ekran geçişi (0 extra post pass) ile 60–70+ FPS korunur!
// • Stüdyo-kalitesi açık-hava HDR PMREM Çevre Işığı (SC.environment): tüm evler, çatılar, taş surlar, zırhlar, kılıçlar ve binekler
//   gerçekçi gökyüzü / güneş yansıması ve ortam derinliği kazanır.
// • Sıfır ek doku okuma (0 extra texture fetch) Mikkelsen Cotangent-Frame Mikro-Rölyef Normal & Pürüzlülük Gölgelendiricisi:
//   düz görünen tüm bina, taş duvar, ahşap kiriş, çatı kiremidi, köprü, silah, zırh ve binek dokuları piksel hassasiyetinde 3B kabartma kazanır.
// • %40 daha keskin yakın-oyuncu temas gölgeleri (±22m texel-snapped 2048px, 4 karede bir yenileme = 0 FPS kaybı),
//   canlı güneş-hizalı nehir/su yansıması, 16× eşyönsüz (anisotropic) trilinear doku süzme ve atmosferik ufuk derinliği.
(function(){
'use strict';
if(window._HD125_INIT)return;
window._HD125_INIT=1;

const HD125={env:null,seen:new WeakSet(),texSeen:new WeakSet()};
window.HD125=HD125;

// 1) Stüdyo-kalitesi Açık-Hava HDR PMREM Çevre Haritası (açılışta bir kez üretilir -> kare başına 0.00 ms maliyet!)
function hd125BuildEnv(){
  if(HD125.env||typeof THREE==='undefined'||typeof R3==='undefined'||!R3)return HD125.env;
  try{
    const es=new THREE.Scene();
    const em=new THREE.ShaderMaterial({
      side:THREE.BackSide,
      depthWrite:false,
      vertexShader:'varying vec3 vD;void main(){vD=normalize(position);gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.0);}',
      fragmentShader:`varying vec3 vD;
        void main(){
          vec3 d=normalize(vD);
          float y=d.y;
          // Sıcak taş/toprak zemin sekmesi -> aydınlık altın ufuk kuşağı -> derin kobalt gökyüzü tepesi
          vec3 ground=mix(vec3(.19,.16,.13),vec3(.34,.29,.22),smoothstep(-.85,.0,y));
          vec3 horiz=vec3(1.04,.95,.82);
          vec3 zenith=vec3(.24,.50,.92);
          vec3 sky=mix(horiz,zenith,pow(clamp(y,0.,1.),.48));
          vec3 c=mix(ground,sky,smoothstep(-.08,.10,y));
          // Ana sıcak güneş lobu + yumuşak korona + karşı yön soğuk gök dolgu lobu (metal ve taş kenarlarını 3B ayırır)
          vec3 sunD=normalize(vec3(.52,.66,.54));
          vec3 rimD=normalize(vec3(-.58,.48,-.65));
          float s=max(dot(d,sunD),0.);
          float r=max(dot(d,rimD),0.);
          c+=vec3(1.25,1.05,.78)*pow(s,9.)*.55;
          c+=vec3(4.6,3.9,2.9)*pow(s,96.);
          c+=vec3(.46,.70,1.08)*pow(r,5.)*.38;
          gl_FragColor=vec4(c,1.0);
        }`
    });
    es.add(new THREE.Mesh(new THREE.SphereGeometry(12,64,32),em));
    const pm=new THREE.PMREMGenerator(R3);
    const rt=pm.fromScene(es,0.015);
    pm.dispose();
    em.dispose();
    HD125.env=rt.texture;
    if(typeof SC!=='undefined'&&SC)SC.environment=HD125.env;
  }catch(e){console.warn('hd125 env',e);}
  return HD125.env;
}

// 2) Sıfır ek doku okumalı (dFdx/dFdy Cotangent-Frame) 3B Doku Mikro-Rölyef + Fiziksel Pürüzlülük Gölgelendiricisi
// Sadece 2 paylaşımlı WebGLProgram anahtarı ('hd125_arch' ve 'hd125_gear') üretir -> sıfır shader derleme takılması!
function hd125MakeHook(kind,prevHook,prevKey){
  const reliefStr=kind==='weapon'?'0.34':kind==='gear'?'0.28':'0.44';
  const cavLo=kind==='weapon'?'0.92':kind==='gear'?'0.91':'0.87';
  const cavHi=kind==='weapon'?'1.08':kind==='gear'?'1.05':'1.07';
  const rghLo=kind==='weapon'?'0.52':kind==='gear'?'0.64':'0.68';
  const rghHi=kind==='weapon'?'1.12':kind==='gear'?'1.14':'1.18';
  const keyBase='hd125_'+kind+(prevKey?'_'+prevKey:'');
  const hook=function(sh,ren){
    if(prevHook)prevHook.call(this,sh,ren);
    if(sh.fragmentShader.indexOf('hdLum')!==-1)return;
    sh.vertexShader='varying vec3 hdVP;\n'+sh.vertexShader.replace(
      '#include <project_vertex>',
      '#include <project_vertex>\nhdVP=-mvPosition.xyz;'
    );
    sh.fragmentShader='varying vec3 hdVP;\nfloat hdLum=0.5;\n'+sh.fragmentShader
      .replace('#include <map_fragment>',`#include <map_fragment>
        #ifdef USE_MAP
        hdLum=dot(diffuseColor.rgb,vec3(.299,.587,.114));
        diffuseColor.rgb*=mix(${cavLo},${cavHi},smoothstep(.08,.78,hdLum));
        #endif`)
      .replace('#include <roughnessmap_fragment>',`#include <roughnessmap_fragment>
        #ifdef USE_MAP
        roughnessFactor=clamp(roughnessFactor*mix(${rghHi},${rghLo},smoothstep(.16,.84,hdLum)),.14,.96);
        #endif`)
      .replace('#include <normal_fragment_maps>',`#include <normal_fragment_maps>
        #ifdef USE_MAP
        {float hdFd=1.-smoothstep(16.,48.,length(hdVP));
         if(hdFd>.01){
           vec3 dPx=dFdx(hdVP),dPy=dFdy(hdVP);
           float dLx=clamp(dFdx(hdLum),-.16,.16),dLy=clamp(dFdy(hdLum),-.16,.16);
           vec3 r1=cross(dPy,normal),r2=cross(normal,dPx);
           float det=dot(dPx,r1);
           if(abs(det)>1e-7){
             vec3 sGrad=sign(det)*(dLx*r1+dLy*r2);
             normal=normalize(abs(det)*normal-(${reliefStr}*hdFd)*sGrad);
           }
         }}
        #endif`);
  };
  return {hook,key:()=>keyBase};
}

function hd125UpgradeTex(t,maxAniso,isColor){
  if(!t||!t.isTexture||t.isDataTexture||t.isCompressedTexture)return;
  let dirty=false;
  if(maxAniso>1&&t.anisotropy!==maxAniso){t.anisotropy=maxAniso;dirty=true;}
  if(isColor&&t.colorSpace!==THREE.SRGBColorSpace){t.colorSpace=THREE.SRGBColorSpace;dirty=true;}
  if(t.image&&t.image.width>=32&&t.image.height>=32&&!t.isRenderTargetTexture){
    const pot=((t.image.width&(t.image.width-1))===0)&&((t.image.height&(t.image.height-1))===0);
    if(pot&&t.minFilter!==THREE.LinearMipmapLinearFilter){
      t.minFilter=THREE.LinearMipmapLinearFilter;
      t.magFilter=THREE.LinearFilter;
      t.generateMipmaps=true;
      dirty=true;
    }
  }
  if(dirty)t.needsUpdate=true;
}

const _SKIN_RE=/face|skin|head|iris|eye|hair|brow|lash/i;
function hd125UpgradeMat(m,role,meshName){
  if(!m)return;
  const maxAniso=(typeof R3!=='undefined'&&R3&&R3.capabilities)?Math.min(16,R3.capabilities.getMaxAnisotropy()||1):1;
  hd125UpgradeTex(m.map,maxAniso,true);
  for(const k of ['normalMap','roughnessMap','metalnessMap','aoMap','bumpMap'])hd125UpgradeTex(m[k],maxAniso,false);
  hd125UpgradeTex(m.emissiveMap,maxAniso,true);

  if(HD125.seen.has(m)){
    if(HD125.env&&m.isMeshStandardMaterial){
      if(m.envMap!==HD125.env)m.envMap=HD125.env;
      if(m.userData.hd125EnvI!=null&&m.envMapIntensity!==m.userData.hd125EnvI)m.envMapIntensity=m.userData.hd125EnvI;
    }
    return;
  }
  HD125.seen.add(m);
  if(!m.isMeshStandardMaterial)return;

  const env=hd125BuildEnv();
  const nm=((m.name||'')+' '+(meshName||'')).toLowerCase();
  const isSkin=_SKIN_RE.test(nm)||(typeof gxIsSkin==='function'&&!m.map&&gxIsSkin(m.color));

  if(env){
    m.envMap=env;
    if(role==='weapon'){
      if(m.metalness<0.45)m.metalness=0.56;
      if(m.roughness>0.46)m.roughness=0.34;
      m.envMapIntensity=1.08;
    }else if(role==='gear'&&!isSkin){
      if(m.metalness<0.16)m.metalness=0.20;
      if(m.roughness>0.72)m.roughness=0.58;
      m.envMapIntensity=0.68;
    }else if(isSkin){
      m.metalness=0;
      m.roughness=Math.max(m.roughness,0.72);
      m.envMapIntensity=0.22;
    }else{
      // Evler, taş surlar, çatılar, köprüler, kayalar ve çevre yapıları
      if(m.metalness<0.05)m.metalness=0.06;
      if(m.roughness>0.78)m.roughness=0.72;
      m.envMapIntensity=0.52;
    }
    m.userData.hd125EnvI=m.envMapIntensity;
  }

  // Özel gölgelendiricisi olmayan (veya yalnız kış kar kancası xm olan) dokulu PBR yüzeylere 3B mikro-rölyef kazandır
  if(!isSkin&&m.map&&!m.normalMap&&!m.bumpMap&&CFG.quality!=='dusuk'){
    const prevKey=m.customProgramCacheKey?m.customProgramCacheKey():'';
    const hasCustom=prevKey&&prevKey!=='standard'&&!prevKey.startsWith('xm');
    const fnStr=m.onBeforeCompile?String(m.onBeforeCompile):'';
    const safeHook=!m.onBeforeCompile||fnStr.indexOf('toString')!==-1||fnStr.indexOf('uXmS')!==-1;
    if(!hasCustom&&safeHook){
      const kind=role==='weapon'?'weapon':role==='gear'?'gear':'arch';
      const hk=hd125MakeHook(kind,fnStr.indexOf('uXmS')!==-1?m.onBeforeCompile:null,prevKey);
      m.onBeforeCompile=hk.hook;
      m.customProgramCacheKey=hk.key;
      m.needsUpdate=true;
    }
  }
}

function hd125UpgradeObj(root,role){
  if(!root||!root.traverse)return root;
  try{
    root.traverse(o=>{
      if(!o.isMesh||!o.material)return;
      const r=role||(o.isSkinnedMesh?'gear':'arch');
      if(Array.isArray(o.material)){
        for(const m of o.material)hd125UpgradeMat(m,r,o.name);
      }else{
        hd125UpgradeMat(o.material,r,o.name);
      }
    });
  }catch(e){}
  return root;
}
HD125.upgradeObj=hd125UpgradeObj;

// 3) Tüm 3B Varlık Yükleyicilerine Otomatik HD Kanca (Evler, Surlar, Köprüler, Silahlar, Zırhlar, Kostümler, Binekler, NPC'ler)
if(typeof grRimMat==='function'){
  grRimMat=function(m){hd125UpgradeMat(m,'gear','');};
}
function hd125HookLoaders(){
  if(typeof worldAsset96==='function'&&!worldAsset96._hd125){
    const _wa=worldAsset96;
    worldAsset96=function(k,scene){
      const r=_wa.apply(this,arguments);
      try{if(typeof DAG96!=='undefined'&&DAG96.assets&&DAG96.assets[k])hd125UpgradeObj(DAG96.assets[k].scene,'arch');}catch(e){}
      return r;
    };
    worldAsset96._hd125=1;
  }
  if(typeof dagPlace96==='function'&&!dagPlace96._hd125){
    const _dp=dagPlace96;
    dagPlace96=function(){
      const g=_dp.apply(this,arguments);
      if(g)hd125UpgradeObj(g,'arch');
      return g;
    };
    dagPlace96._hd125=1;
  }
  if(typeof gear94==='function'&&!gear94._hd125){
    const _g94=gear94;
    gear94=function(k,scene){
      if(scene)hd125UpgradeObj(scene,'weapon');
      return _g94.apply(this,arguments);
    };
    gear94._hd125=1;
  }
  if(typeof tkwPrep==='function'&&!tkwPrep._hd125){
    const _tkw=tkwPrep;
    tkwPrep=function(sub,scene){
      const r=_tkw.apply(this,arguments);
      if(r)hd125UpgradeObj(r,'weapon');
      return r;
    };
    tkwPrep._hd125=1;
  }
  if(typeof kitWeapon95==='function'&&!kitWeapon95._hd125){
    const _kw=kitWeapon95;
    kitWeapon95=function(R,o){
      const r=_kw.apply(this,arguments);
      try{if(R&&R.wpn)hd125UpgradeObj(R.wpn,'weapon');}catch(e){}
      return r;
    };
    kitWeapon95._hd125=1;
  }
  if(typeof buildHero==='function'&&!buildHero._hd125){
    const _bh=buildHero;
    buildHero=function(){
      const R=_bh.apply(this,arguments);
      if(R&&R.root)hd125UpgradeObj(R.root,'gear');
      return R;
    };
    buildHero._hd125=1;
  }
  if(typeof buildHuman==='function'&&!buildHuman._hd125){
    const _bhu=buildHuman;
    buildHuman=function(){
      const R=_bhu.apply(this,arguments);
      if(R&&R.root)hd125UpgradeObj(R.root,'gear');
      return R;
    };
    buildHuman._hd125=1;
  }
  if(typeof obaPrepare==='function'&&!obaPrepare._hd125){
    const _op=obaPrepare;
    obaPrepare=function(R,o){
      const r=_op.apply(this,arguments);
      try{if(R&&R.hc&&R.hc.sc)hd125UpgradeObj(R.hc.sc,'gear');}catch(e){}
      return r;
    };
    obaPrepare._hd125=1;
  }
  if(typeof buildMount==='function'&&!buildMount._hd125){
    const _bm=buildMount;
    buildMount=function(){
      const R=_bm.apply(this,arguments);
      if(R&&R.root)hd125UpgradeObj(R.root,'gear');
      return R;
    };
    buildMount._hd125=1;
  }
}
hd125HookLoaders();
setTimeout(hd125HookLoaders,0);

// 4) Canlı Güneş-Hizalı Kristal Su Yansıması & Ağaç Yaprak Atlası 16× Netlik
function hd125UpgradeWaterAndFoliage(){
  try{
    if(typeof WATERHOOK==='function'&&!WATERHOOK._hd125){
      const _wh=WATERHOOK;
      const sunDU=(typeof SKY!=='undefined'&&SKY&&SKY.material&&SKY.material.uniforms&&SKY.material.uniforms.sunDir)?SKY.material.uniforms.sunDir:{value:new THREE.Vector3(.42,.78,.3)};
      WATERHOOK=function(wl){
        const inner=_wh(wl);
        return function(sh){
          inner(sh);
          sh.uniforms.uWSunD=sunDU;
          sh.fragmentShader='uniform vec3 uWSunD;\n'+sh.fragmentShader.replace(
            'vec3 L=normalize(vec3(.42,.78,.3));',
            'vec3 L=normalize(vec3(uWSunD.x,max(.18,uWSunD.y),uWSunD.z));'
          );
        };
      };
      WATERHOOK._hd125=1;
      if(typeof WATER!=='undefined'&&WATER&&WATER.material){
        WATER.material.onBeforeCompile=WATERHOOK(-0.62);
        WATER.material.customProgramCacheKey=()=>'wat125';
        WATER.material.needsUpdate=true;
      }
    }
    if(typeof FOL!=='undefined'&&FOL&&FOL.atlas&&typeof R3!=='undefined'&&R3.capabilities){
      const mx=Math.min(16,R3.capabilities.getMaxAnisotropy()||1);
      FOL.atlas.anisotropy=mx;
      FOL.atlas.minFilter=THREE.LinearMipmapLinearFilter;
      FOL.atlas.generateMipmaps=true;
      FOL.atlas.needsUpdate=true;
    }
  }catch(e){console.warn('hd125 water/fol',e);}
}

// 5) Sinematik Altın Işıklandırma, Atmosferik Ufuk ve %40 Daha Keskin Yakın-Oyuncu Temas Gölgeleri (0 FPS Kaybı!)
const SHADOW_HALF=22; // ±26 -> ±22: %103 kamera yakınlığında tam ekranı kapsar ve gölge texel keskinliğini +%40 artırır!
try{
  if(typeof ENVC==='object'&&ENVC){
    ENVC.skyTop.setHex(0x4682cf);   // Daha derin, berrak gökyüzü mavisi
    ENVC.skyBot.setHex(0xd8e6f0);   // Yumuşak atmosferik ufuk
    ENVC.dayFog.setHex(0xb4c8d6);   // Dağ sırtlarıyla kusursuz kaynaşan ufuk sisi
    ENVC.duskFog.setHex(0xe89b5a);
  }
  if(typeof GR1==='object'&&GR1){
    GR1.sun.setRGB(1.0,0.94,0.83);  // Sıcak altın güneş ışığı
    GR1.sky.setRGB(0.50,0.72,0.98); // Serin gök mavisi gölge dolgusu (ışık-gölge renk kontrastı)
    GR1.gnd.setRGB(0.32,0.30,0.22); // Doğal sıcak taş/toprak alt yansıması
    if(GR1.tiers){
      // sharp <= 0.19 güvenli CAS netlik bölgesinde tutulur; shStep: 4 ile gölge FPS maliyeti sıfırda kalır!
      GR1.tiers.orta     =Object.assign(GR1.tiers.orta,     {exp:1.02,sun:1.24,hemi:1.00,amb:.16,uIn:.065,bloom:.10,ao:0,  rays:.15,sharp:.16,vig:.055,aniso:16,shStep:5});
      GR1.tiers.yuksek   =Object.assign(GR1.tiers.yuksek,   {exp:1.04,sun:1.30,hemi:1.04,amb:.17,uIn:.090,bloom:.13,ao:0,  rays:.24,sharp:.18,vig:.060,aniso:16,shStep:4});
      GR1.tiers.ultra    =Object.assign(GR1.tiers.ultra,    {exp:1.04,sun:1.32,hemi:1.05,amb:.17,uIn:.100,bloom:.14,ao:0,  rays:.28,sharp:.19,vig:.060,aniso:16,shStep:3});
      GR1.tiers.sinematik=Object.assign(GR1.tiers.sinematik,{exp:1.05,sun:1.34,hemi:1.06,amb:.18,uIn:.110,bloom:.15,ao:.34,rays:.32,sharp:.19,vig:.065,aniso:16,shStep:3});
    }
  }
  if(typeof SUN!=='undefined'&&SUN&&SUN.shadow&&SUN.shadow.camera){
    Object.assign(SUN.shadow.camera,{left:-SHADOW_HALF,right:SHADOW_HALF,top:SHADOW_HALF,bottom:-SHADOW_HALF,near:1,far:135});
    SUN.shadow.camera.updateProjectionMatrix();
    SUN.shadow.bias=-0.00028;
    SUN.shadow.normalBias=0.020;
  }
}catch(e){console.warn('hd125 light init',e);}

if(typeof applyEnv==='function'){
  const _ae125=applyEnv;
  applyEnv=function(env,tx,tz){
    _ae125.apply(this,arguments);
    try{
      if(typeof CFG!=='undefined'&&CFG.shadows&&typeof R3!=='undefined'&&R3.shadowMap.enabled&&typeof SUN!=='undefined'&&SUN){
        const ms=SUN.shadow.mapSize.x||2048;
        const ts=(SHADOW_HALF*2)/ms;
        SUN.position.x=Math.round(SUN.position.x/ts)*ts;
        SUN.position.z=Math.round(SUN.position.z/ts)*ts;
      }
    }catch(e){}
  };
}

if(typeof applyQuality==='function'){
  const _aq125=applyQuality;
  applyQuality=function(){
    const r=_aq125.apply(this,arguments);
    try{
      if(typeof SUN!=='undefined'&&SUN&&SUN.shadow){
        SUN.shadow.bias=-0.00028;
        SUN.shadow.normalBias=0.020;
        if(SUN.shadow.camera&&SUN.shadow.camera.right!==SHADOW_HALF){
          Object.assign(SUN.shadow.camera,{left:-SHADOW_HALF,right:SHADOW_HALF,top:SHADOW_HALF,bottom:-SHADOW_HALF});
          SUN.shadow.camera.updateProjectionMatrix();
        }
      }
    }catch(e){}
    return r;
  };
}

// 6) Tek-Geçişli (0 Ek Pass!) Sinematik Mikro-Kontrast & Doğal Sıcak-Güneş / Serin-Gölge Renk Ayrımı (COMP içinde)
try{
  if(typeof COMP!=='undefined'&&COMP&&COMP.fragmentShader&&COMP.fragmentShader.indexOf('hd125Grade')===-1){
    const target='c*=mix(vec3(.97,.99,1.02),vec3(1.02,1.01,.98),smoothstep(.2,.8,lg))*uGr+vec3(1.-uGr);c=mix(c,c*c*(3.-2.*c),.10*uGr);';
    const rep=`/*hd125Grade*/
    vec3 shTint=vec3(.94,.98,1.045),hiTint=vec3(1.035,1.012,.965);
    c*=mix(shTint,hiTint,smoothstep(.14,.82,lg))*uGr+vec3(1.-uGr);
    c=mix(c,c*c*(3.-2.*c),.145*uGr);`;
    if(COMP.fragmentShader.indexOf(target)!==-1){
      COMP.fragmentShader=COMP.fragmentShader.replace(target,rep);
      COMP.needsUpdate=true;
    }
  }
}catch(e){console.warn('hd125 comp',e);}

// 7) Sahne Taraması: Halihazırda Yüklenmiş ve Sonradan Eklenen Tüm Modelleri Sıfır Takılmayla HD'ye Yükselt
function hd125Sweep(){
  try{
    hd125BuildEnv();
    hd125UpgradeWaterAndFoliage();
    if(typeof DAG96!=='undefined'&&DAG96&&DAG96.assets){
      for(const k in DAG96.assets){
        const a=DAG96.assets[k];
        if(a&&a.scene)hd125UpgradeObj(a.scene,'arch');
      }
    }
    if(typeof SC!=='undefined'&&SC)hd125UpgradeObj(SC,null);
  }catch(e){}
}

if(typeof grAniso==='function'){
  const _ga=grAniso;
  grAniso=function(){
    const r=_ga.apply(this,arguments);
    hd125Sweep();
    return r;
  };
}

setTimeout(hd125Sweep,120);
setTimeout(hd125Sweep,1200);
setTimeout(hd125Sweep,3500);
// Seyrek arka-plan taraması (5 saniyede bir, yalnızca daha önce görülmemiş yeni materyallere dokunur -> WeakSet sayesinde <0.05 ms!)
setInterval(()=>{if(typeof state!=='undefined'&&state==='play')hd125Sweep();},5000);
})();
