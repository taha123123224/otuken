// ================= MB2 v10.36: mobil (Android / iPhone) =================
// Telefonda ve tablette kendiliğinden açılır; masaüstüne hiç dokunmaz.
// Sol: kayan analog çubuk. Sağ: Saldır + 4 beceri + iksirler + Topla/Binek/Konuş/Yuvarlan. Üst: küçültülmüş plaka, harita, menü.
// Ekranı tek parmakla sürükle: kamerayı döndür. İki parmak: yakınlaştır/döndür. Dokun: yürü, hedef seç, NPC ile konuş.
// Ana ekrana ekleme: Android'de "Yükle" düğmesi, iPhone'da Paylaş → Ana Ekrana Ekle yönergesi.
const MB=(()=>{const ua=navigator.userAgent||'';const ios=/iPhone|iPad|iPod/.test(ua)||(navigator.platform==='MacIntel'&&navigator.maxTouchPoints>1);
  const and=/Android/i.test(ua);const on=(ios||and||/Mobile|Tablet/i.test(ua))&&(navigator.maxTouchPoints>0||'ontouchstart' in window);
  const sa=(()=>{try{return matchMedia('(display-mode: fullscreen)').matches||matchMedia('(display-mode: standalone)').matches||navigator.standalone===true;}catch(e){return false;}})();
  return {on,ios,and,sa,inst:null,jz:null};})();
// Telefonların ekran kartı belleği sınırlı: dokular yüklenirken en fazla 512 piksele (tablette 1024) küçültülür.
// Telefon ekranında fark edilmez, bellek kullanımı ~4 kat düşer; iPhone'da bellek taşıp oyunun baştan açılmasını önler.
const Q_ORDER0=['dusuk','orta','yuksek','ultra','sinematik'];
MB.tab=MB.on&&Math.min(screen.width,screen.height)>=700;
// three.js en büyük doku boyunu açılışta sakladığı için (capabilities değişikliği işe yaramaz) küçültme, doku
// yüklemeye işaretlendiği anda yapılır: resim/tuval/ImageBitmap 512 pikselden büyükse küçük bir tuvale çizilip onunla değiştirilir.
// HAFİFLİK KADEMESİ: telefon belleği yetmeyip oyun kapanırsa (dünya yüklenirken ya da ilk yarım dakikada)
// bir sonraki açılışta kademe 1 artar (en fazla 4). Böylece oyun, o telefona sığan ayara kendiliğinden oturur.
MB.lite=0;MB.dustu=0;
if(MB.on){try{if(localStorage.getItem('mbLiteV')!=='2'){localStorage.setItem('mbLiteV','2');localStorage.removeItem('mbLite');localStorage.setItem('mbDurum','menu');MB.sifir=1;}}catch(e){}}
if(MB.on){try{MB.lite=Math.max(0,Math.min(4,+(localStorage.getItem('mbLite')||0)));if(localStorage.getItem('mbDurum')==='yukleniyor'){MB.lite=Math.min(4,MB.lite+1);localStorage.setItem('mbLite',String(MB.lite));MB.dustu=1;}localStorage.setItem('mbDurum','menu');}catch(e){}}
MB.cap=MB.tab?[1024,768,512,384,256][MB.lite]:[256,192,160,128,96][MB.lite];MB.dprCap=[1.3,1.15,1,.9,.8][MB.lite];MB.kucuk=0;
// Telefonda belleği en çok yiyen efektler kapalı (gölge haritası ve gölge gölgelendiricileri, parlama, ortam gölgesi);
// kademe yükseldikçe ot, bulut, hava ve parçacıklar da azalır.
function mbCfg(){if(!MB.on)return;try{if(MB.sifir&&MB.lite===0){CFG.quality='orta';CFG.scale=1;}Object.assign(CFG,{shadows:false,bloom:false,ssao:false,rtgi:false,rays:false,autoRes:true,eqGlow:false});
  if(MB.lite>=1)Object.assign(CFG,{grass:false,clouds:false,weather:false,particles:Math.min(CFG.particles||.5,.45)});
  if(MB.lite>=2){CFG.quality='dusuk';CFG.scale=Math.min(CFG.scale||1,.75);}
  saveCfg();}catch(e){}}
if(MB.on){mbCfg();setTimeout(mbCfg,0);}
// TELEFONDA ÇİZİM YÜKÜ (ölçülen: iPhone 11'de karede 2,3 milyon üçgen, 1106 çizim → ekran kartı bağlamı koptu)
// • görüş mesafesi kısa (sis aynı oranda yaklaşır), • binekler sadeleştirilmiş modelle (kaplan 89 bin → 24 bin üçgen,
// at 62 bin → 21 bin), • arazi ağı telefonda iki karede bir köşe ile çizilir (dörtte bir üçgen), • yükseltme parıltısı kapalı.
if(MB.on){try{if(typeof PF_FAR!=='undefined')Object.assign(PF_FAR,MB.tab?{dusuk:46,orta:54,yuksek:60,ultra:64,sinematik:68}:{dusuk:40,orta:48,yuksek:54,ultra:58,sinematik:62});
  if(typeof PF_LOD!=='undefined')Object.assign(PF_LOD,MB.tab?{dusuk:20,orta:28,yuksek:34,ultra:40,sinematik:46}:{dusuk:16,orta:22,yuksek:26,ultra:30,sinematik:34});}catch(e){}
  try{if(typeof BN_DEF!=='undefined')for(const k in BN_DEF){const d=BN_DEF[k];if(d&&(d.f==='m_kaplan.glb'||d.f==='m_at.glb'))d.f=d.f.replace('.glb','_m.glb');}}catch(e){}
  try{const ts=tchSplit;tchSplit=function(){const r=ts.apply(this,arguments);try{mbTerrLod();}catch(e){console.warn('mb2 arazi lod',e);}return r;};}catch(e){}}
if(MB.on){try{const ae=applyEnv;applyEnv=function(env,tx,tz){const r=ae.apply(this,arguments);try{if(typeof DGENV!=='undefined'&&env&&DGENV[env.z])return r;const F=(PF_FAR[CFG.quality]||48)+(MB.tab?14:10);
  if(SC.fog){SC.fog.far=Math.min(SC.fog.far,F);SC.fog.near=Math.min(SC.fog.near,F*.5);}const nf=Math.round(F+8);if(CAM3.far!==nf){CAM3.far=nf;CAM3.updateProjectionMatrix();}}catch(e){}return r;};}catch(e){}}
// Tekrarlı (instanced) modeller: ağır olanlar (örnek başına çok üçgen) yalnızca yakında çizilir. Her karede çizimden hemen
// önce uygulanır; yalnızca burada gizlenenler yeniden açılır (oyunun kendi gizledikleri dokunulmaz).
const MBI={list:[],t:0,sph:new THREE.Sphere()};
function mbInstCull(){const now=performance.now();if(now-MBI.t>2500){MBI.t=now;const L=[];SC.traverse(o=>{if(o.isInstancedMesh&&o.count>0){const g=o.geometry;const tri=(g.index?g.index.count:(g.attributes.position?g.attributes.position.count:0))/3;
    if(!o.boundingSphere&&o.computeBoundingSphere)o.computeBoundingSphere();if(!o.boundingSphere)return;L.push(o);o.userData.mbTri=tri;}});MBI.list=L;}
  const cp=CAM3.position,far=CAM3.far,tab=MB.tab;
  for(const o of MBI.list){const tri=o.userData.mbTri;const lim=tri>5000?(tab?44:32):tri>1500?(tab?54:42):tri>400?far*.85:far+10;
    MBI.sph.copy(o.boundingSphere).applyMatrix4(o.matrixWorld);const d=MBI.sph.center.distanceTo(cp)-MBI.sph.radius;
    if(d>lim){if(o.visible){o.visible=false;o.userData.mbH=1;}}else if(o.userData.mbH){o.userData.mbH=0;o.visible=true;}}}
// Oyunda hazır duran uzak-sade model (LOD) sistemi telefonda açılır: kameradan uzak ağaç/çalı/kaya/köy parçaları
// yükleme sırasında üretilmiş sade kopyayla çizilir, yakındakiler tam ayrıntıda kalır.
MBI.lt=0;const _mbc=new THREE.Vector3();
function mbLod(){const now=performance.now();if(now-MBI.lt<250||typeof LODX==='undefined'||!LODX.list)return;MBI.lt=now;const cp=CAM3.position,D=MB.tab?30:24;let f=0,l=0;
  for(const im of LODX.list){const U=im.userData;if(!U.lodLow||!U.lodFull||!im.parent)continue;if(!im.boundingSphere&&im.computeBoundingSphere)im.computeBoundingSphere();if(!im.boundingSphere)continue;
    MBI.sph.copy(im.boundingSphere).applyMatrix4(im.matrixWorld);const d=Math.hypot(MBI.sph.center.x-cp.x,MBI.sph.center.z-cp.z)-MBI.sph.radius;const g=d>D?U.lodLow:U.lodFull;if(im.geometry!==g)im.geometry=g;if(g===U.lodLow)l++;else f++;}
  MBI.lod=[f,l];}
if(MB.on){try{const r0=render;render=function(dt){try{if(typeof state!=='undefined'&&state==='play'){mbInstCull();mbLod();}}catch(e){}return r0.apply(this,arguments);};}catch(e){console.warn('mb2 render',e);}}
if(MB.on){try{const bt0=buildTerrain;buildTerrain=function(){try{if(MB.lite>=1&&typeof ZM!=='undefined')ZM.ok=false;}catch(e){}return bt0.apply(this,arguments);};}catch(e){}}
function mbTerrLod(){if(typeof TCH==='undefined'||!TCH.parts)return;const HWn=MW+1;let n0=0,n1=0;
  const lat=(a,b)=>{const L=[];for(let v=a;v<b;v+=2)L.push(v);L.push(b);return L;};
  for(const m of TCH.parts){const g=m.geometry,bb=g.boundingBox;if(!bb||!g.index)continue;const x0=Math.round(bb.min.x),x1=Math.round(bb.max.x),y0=Math.round(bb.min.z),y1=Math.round(bb.max.z);
    const xs=lat(x0,x1),ys=lat(y0,y1);const idx=new Uint32Array((xs.length-1)*(ys.length-1)*6);let k=0;
    for(let j=0;j<ys.length-1;j++)for(let i=0;i<xs.length-1;i++){const a=ys[j]*HWn+xs[i],b=ys[j+1]*HWn+xs[i],c=ys[j+1]*HWn+xs[i+1],d=ys[j]*HWn+xs[i+1];idx[k++]=a;idx[k++]=b;idx[k++]=d;idx[k++]=b;idx[k++]=c;idx[k++]=d;}
    n0+=g.index.count;n1+=k;g.setIndex(new THREE.BufferAttribute(idx,1));}
  MB.terr=[n0/3,n1/3];}
// Arazi boya tuvali bu sınıra göre boyutlanır (telefonda 3520 yerine 1760 piksel: ~50 MB daha az bellek)
if(MB.on){try{R3.capabilities.maxTextureSize=Math.min(R3.capabilities.maxTextureSize,MB.tab?2816:2048);}catch(e){}}
if(MB.on){try{const TP=THREE.Texture.prototype,d=Object.getOwnPropertyDescriptor(TP,'needsUpdate');
  if(d&&d.set)Object.defineProperty(TP,'needsUpdate',{configurable:true,get:d.get,set(v){if(v===true)try{mbShrink(this);}catch(e){}d.set.call(this,v);}});}catch(e){console.warn('mb2 doku',e);}}
function mbShrink(t){if(t.isDataTexture||t.isCompressedTexture||t.isDepthTexture||t.isVideoTexture||t.isRenderTargetTexture||t.isCubeTexture||t.isData3DTexture||t.isDataArrayTexture||t._mbk)return;
  const im=t.image;if(!im||Array.isArray(im))return;const w=im.naturalWidth||im.videoWidth||im.width||0,h=im.naturalHeight||im.videoHeight||im.height||0;const C=MB.cap;
  if(!w||!h||Math.max(w,h)<=C)return;if(typeof HTMLImageElement!=='undefined'&&im instanceof HTMLImageElement&&!im.complete)return;
  if(!(typeof HTMLImageElement!=='undefined'&&im instanceof HTMLImageElement)&&!(typeof HTMLCanvasElement!=='undefined'&&im instanceof HTMLCanvasElement)&&!(typeof ImageBitmap!=='undefined'&&im instanceof ImageBitmap)&&!(typeof OffscreenCanvas!=='undefined'&&im instanceof OffscreenCanvas))return;
  if(t.isCanvasTexture&&typeof HTMLCanvasElement!=='undefined'&&im instanceof HTMLCanvasElement)return;// canlı çizilen tuvaller (yazılar, haritalar) olduğu gibi kalır
  const f=C/Math.max(w,h),nw=Math.max(1,Math.round(w*f)),nh=Math.max(1,Math.round(h*f));const c=document.createElement('canvas');c.width=nw;c.height=nh;const g=c.getContext('2d');g.imageSmoothingQuality='high';g.drawImage(im,0,0,nw,nh);
  t.image=c;t._mbk=1;MB.kucuk++;}
function mbLost(){try{const l=Math.min(4,(+(localStorage.getItem('mbLite')||0))+1);localStorage.setItem('mbLite',String(l));localStorage.setItem('mbDurum','menu');}catch(e){}let n=0;try{const k=JSON.parse(sessionStorage.getItem('mbKayip')||'{}');n=(Date.now()-(k.t||0)<120000?k.n||0:0)+1;sessionStorage.setItem('mbKayip',JSON.stringify({n,t:Date.now()}));}catch(e){}
  try{const i=Q_ORDER.indexOf(CFG.quality);const q=i>0?Q_ORDER[i-1]:'dusuk';if(PRESETS[q])Object.assign(CFG,PRESETS[q]);CFG.quality=q;CFG.scale=Math.min(CFG.scale||1,q==='dusuk'?.6:.75);CFG.autoRes=true;saveCfg();}catch(e){}
  if(n>=3){try{const d=document.createElement('div');d.style.cssText='position:fixed;inset:0;z-index:2147483600;display:grid;place-items:center;background:#0b0806f2;color:#f2dca8;font:600 16px sans-serif;text-align:center;padding:28px';
      d.innerHTML='Telefonun belleği bu ayarlar için yetmedi.<br>Grafik en düşüğe alındı.<br><br><button style="padding:12px 22px;border-radius:10px;border:1px solid #e8c27a;background:#6a3e12;color:#fff6dc;font:700 15px sans-serif">Tekrar dene</button>';
      d.querySelector('button').onclick=()=>{try{sessionStorage.removeItem('mbKayip');}catch(e){}location.reload();};document.body.appendChild(d);}catch(e){}return true;}
  return false;}
if(MB.on){const de=document.documentElement;de.classList.add('mob');if(MB.ios)de.classList.add('ios');if(MB.and)de.classList.add('android');if(MB.sa)de.classList.add('pwa');
  try{hwShow=function(){};}catch(e){}}
// servis çalışanı (ana ekrana eklenebilmesi için) — masaüstünde de zararsız
try{if('serviceWorker' in navigator&&/^https?:/.test(location.protocol)&&!/localhost|127\.0\.0\.1/.test(location.hostname))addEventListener('load',()=>navigator.serviceWorker.register('sw.js').catch(()=>{}));}catch(e){}
addEventListener('beforeinstallprompt',e=>{e.preventDefault();MB.inst=e;mbInstUi();});
addEventListener('appinstalled',()=>{MB.inst=null;mbInstUi();try{localStorage.setItem('otuken-kuruldu','1');}catch(e){}});

{const st=document.createElement('style');st.textContent=`
.mob,.mob body{overscroll-behavior:none;-webkit-user-select:none;user-select:none;-webkit-touch-callout:none;-webkit-tap-highlight-color:transparent}
.mob #game,.mob #gl,.mob #world{touch-action:none}
.mob input,.mob select,.mob textarea{font-size:16px!important;-webkit-user-select:text;user-select:text}
.mob #hwBox,.mob #hwOk{display:none!important}
/* masaüstü dokunmatik katmanı yerine mobil katman */
.mob #touch{display:none!important}
#mbL,#mbR,#mbTop{display:none}
.mob #mbL,.mob #mbR,.mob #mbTop{display:block}
.mob #mbL{position:absolute;left:0;bottom:0;width:42%;height:54%;z-index:6;touch-action:none;pointer-events:auto}
.mbJoy{position:absolute;left:max(96px,30%);top:60%;width:124px;height:124px;margin:-62px 0 0 -62px;border-radius:50%;pointer-events:none;opacity:.7;transition:opacity .15s;
  background:radial-gradient(circle,#00000055 0,#00000030 58%,transparent 71%);border:2px solid #d9b26a55;box-shadow:inset 0 0 18px #000a}
.mbJoy.on{opacity:1}
.mbJoy::before{content:"";position:absolute;inset:14px;border-radius:50%;border:1px dashed #ffe3a02a}
.mbKnob{position:absolute;left:50%;top:50%;width:54px;height:54px;margin:-27px 0 0 -27px;border-radius:50%;
  background:radial-gradient(circle at 38% 32%,#fff0c0,#d0a050 42%,#6a4314 78%,#2a1806);box-shadow:0 4px 10px #000c,0 0 14px #ffcf6a55;border:1px solid #fff2c088}
.mob #mbR{position:absolute;right:0;bottom:0;width:0;height:0;z-index:7}
.mbB{position:absolute;border-radius:50%;pointer-events:auto;touch-action:none;display:grid;place-items:center;color:#fff3d6;font:800 11px var(--body);letter-spacing:.02em;
  background:radial-gradient(circle at 40% 32%,#3a3026,#120d08 72%);border:2px solid #b38a48;box-shadow:0 4px 12px #000b,inset 0 1px 0 #ffffff22;text-shadow:0 1px 2px #000}
.mbB svg{width:22px;height:22px;fill:none;stroke:#f2d08a;stroke-width:1.8;stroke-linecap:round;stroke-linejoin:round}
.mbB:active,.mbB.dn{transform:scale(.93);filter:brightness(1.25)}
.mbB[hidden]{display:none}
#mbAtk{width:92px;height:92px;right:calc(var(--sr) + 14px);bottom:calc(var(--sb) + 14px);font:700 15px var(--display);
  background:radial-gradient(circle at 40% 30%,#c0543c,#6a1a10 58%,#2a0806);border:3px solid #e8c27a;box-shadow:0 6px 18px #000c,0 0 0 4px #00000055,0 0 22px #ff6a3a44}
#mbAtk svg{width:40px;height:40px;stroke:#fff1c8;stroke-width:2}
.mbS{width:40px;height:40px}
.mbS svg{width:19px;height:19px}
/* beceri çubuğu: daire şeklinde, Saldır düğmesinin çevresinde */
html.mob #mbR #hotbar{position:absolute!important;right:0;bottom:0;left:auto;top:auto;width:300px!important;height:200px!important;display:block!important;contain:none!important;overflow:visible!important;pointer-events:none;clip-path:none!important;z-index:7;transform:none!important;margin:0!important;padding:0!important;background:none!important;border:0!important;box-shadow:none!important;border-image:none!important}
html.mob #mbR #hotbar::before,html.mob #mbR #hotbar::after,html.mob #mbR #hotbar .sep,html.mob #mbR #hotbar [data-hot^="f"]{display:none!important}
html.mob #mbR #hotbar .slot{position:absolute!important;pointer-events:auto;clip-path:none!important;width:54px!important;height:54px!important;border-radius:50%!important;overflow:hidden;touch-action:none;margin:0!important;
  border:2px solid #c89a50!important;box-shadow:0 4px 12px #000c,0 0 0 3px #00000055!important}
html.mob #mbR #hotbar .slot.off img{opacity:.6!important;filter:grayscale(.7) brightness(1.3)!important}
html.mob #mbR #hotbar .slot img{width:100%!important;height:100%!important;object-fit:cover;border-radius:50%}
html.mob #mbR #hotbar .slot .key{display:none}
html.mob #mbR #hotbar .slot .lv{font-size:9px;bottom:2px;left:0;right:0;text-align:center}
html.mob #mbR #hotbar .slot .cd{border-radius:50%;font-size:15px}
html.mob #mbR #hotbar .slot .cnt{right:9px;bottom:5px;font-size:11px}
html.mob #mbR #hotbar [data-hot="s0"]{right:calc(var(--sr) + 116px);bottom:calc(var(--sb) + 8px)}
html.mob #mbR #hotbar [data-hot="s1"]{right:calc(var(--sr) + 112px);bottom:calc(var(--sb) + 72px)}
html.mob #mbR #hotbar [data-hot="s2"]{right:calc(var(--sr) + 70px);bottom:calc(var(--sb) + 118px)}
html.mob #mbR #hotbar [data-hot="s3"]{right:calc(var(--sr) + 10px);bottom:calc(var(--sb) + 124px)}
html.mob #mbR #hotbar [data-hot="red"]{right:calc(var(--sr) + 184px);bottom:calc(var(--sb) + 8px);width:44px!important;height:44px!important}
html.mob #mbR #hotbar [data-hot="blue"]{right:calc(var(--sr) + 234px);bottom:calc(var(--sb) + 8px);width:44px!important;height:44px!important}
#mbPick{right:calc(var(--sr) + 180px);bottom:calc(var(--sb) + 64px)}
#mbRoll{right:calc(var(--sr) + 166px);bottom:calc(var(--sb) + 112px)}
#mbMount{right:calc(var(--sr) + 176px);bottom:calc(var(--sb) + 160px)}
#mbTalk{right:calc(var(--sr) + 226px);bottom:calc(var(--sb) + 108px);width:50px;height:50px;border-color:#ffd56a;animation:mbPulse 1.2s infinite}
#mbTgt{right:calc(var(--sr) + 232px);bottom:calc(var(--sb) + 60px)}
@keyframes mbPulse{50%{box-shadow:0 0 0 6px #ffd56a33,0 4px 12px #000b}}
/* alt göstergeler: küçük küreler ortada */
.mob .dock{transform:translateX(-50%) scale(.52)!important;transform-origin:50% 100%!important;left:50%!important;right:auto!important;bottom:calc(var(--sb) - 2px)!important;width:auto!important}
.mob .dock .dockart,.mob .dock .crest{display:none!important}
.mob .dock .xpbar{min-width:420px}
/* üst bölge */
.mob #hud .plate{zoom:.62}
.mob #hud .buffs,.mob #hud .party{zoom:.75}
.mob #hud .mini{zoom:.56}
.mob #hud .tracker{zoom:.68;max-height:64px;overflow:hidden}
.mob #hud .tframe{zoom:.72}
.mob #hud .ann{zoom:.75}
.mob #evRib,.mob #evCmp,.mob #evCalB,.mob #ptBtns{zoom:.72}
.mob #evRib{display:none!important}
/* sohbet: küçük, son satırlar, dokununca açılır */
.mob .cbox{zoom:.74;top:calc((env(safe-area-inset-top,0px) + 108px)/.74);bottom:auto!important;left:calc((env(safe-area-inset-left,0px) + 6px)/.74);width:340px!important}
html.mob #chatbox .log,html.mob .cbox .log{max-height:62px!important}
html.mob #chatbox.mbOpen .log{max-height:220px!important}
.mob #chatForm{zoom:.9}
/* menü: sağ üstte simge sırası */
.mob #mbTop{position:absolute;top:calc(env(safe-area-inset-top,0px) + 4px);left:calc(env(safe-area-inset-left,0px) + 216px);z-index:8;pointer-events:none}
.mob #evCalB{left:auto!important;right:calc(env(safe-area-inset-right,0px) + 150px)!important;top:46px!important}
.mob #mbTop>nav#menu [data-act="mount"]{display:none!important}
.mob #mbTop>nav#menu{position:static!important;display:flex!important;flex-direction:row!important;gap:4px;pointer-events:auto;transform:none!important;background:#0d0a07cc!important;
  border:1px solid #8a6a3a!important;border-radius:22px!important;padding:3px 6px!important;width:auto!important;height:auto!important;margin:0!important;box-shadow:0 4px 14px #000a}
.mob #mbTop>nav#menu button{width:34px!important;height:34px!important;min-width:0!important;padding:0!important;margin:0!important;border-radius:50%!important;display:grid!important;place-items:center}
.mob #mbTop>nav#menu button span,.mob #mbTop>nav#menu button kbd{display:none!important}
.mob #mbTop>nav#menu button svg{width:19px!important;height:19px!important}
.mob #mbTop>nav#menu [data-act="help"]{display:none!important}
/* pencereler ekrana sığsın */
.mob .panel:not([hidden]){zoom:.74;top:calc((env(safe-area-inset-top,0px) + 50px)/.74)!important;bottom:auto!important;max-height:calc((100vh - env(safe-area-inset-top,0px) - 58px)/.74)!important;display:flex!important;flex-direction:column}
.mob .panel>.body{overflow-y:auto!important;min-height:0;flex:1 1 auto;overscroll-behavior:contain;touch-action:pan-y}
.mob .modal>.box,.mob .modal .card,.mob .mbox{zoom:.82}
.mob #btnMenu{display:none!important}
@media (max-height:440px){.mob #mainmenu .mcard{zoom:.8;max-height:calc(100vh/.8);overflow-y:auto}.mob #create{zoom:.86}}
.mob .dock{left:40%!important}
.mob #evBan{zoom:.6}
.mob #toast,.mob .toast{zoom:.8}
@media (max-width:760px){.mob #ptBtns{top:48px!important}.mob #evCalB{top:88px!important}.mob .dock{transform:translateX(-50%) scale(.46)!important}.mob .cbox{width:300px!important}}
.mob #portal{zoom:.72}
.mob #ptModal,.mob #pzWin,.mob .pzw{zoom:.8}
/* dikey uyarı */
#mbRot{position:fixed;inset:0;z-index:2147483000;display:none;place-items:center;text-align:center;padding:30px;background:radial-gradient(circle at 50% 40%,#2a1a0c,#070504);color:#f2dca8;font:600 17px var(--body)}
#mbRot svg{width:84px;height:84px;margin:0 auto 18px;display:block;fill:none;stroke:#e8c27a;stroke-width:1.6;animation:mbTurn 2.2s ease-in-out infinite}
@keyframes mbTurn{0%,30%{transform:rotate(0)}60%,100%{transform:rotate(-90deg)}}
@media (orientation:portrait){.mob.mbPlay #mbRot{display:grid}}
/* ana ekrana ekleme */
#mbInst{position:fixed;left:50%;bottom:calc(env(safe-area-inset-bottom,0px) + 14px);transform:translateX(-50%);z-index:2147482000;display:none;align-items:center;gap:12px;padding:10px 14px 10px 10px;border-radius:14px;
  background:linear-gradient(180deg,#22170cf2,#0c0806f2);border:1px solid #c99d58;box-shadow:0 10px 30px #000d;color:#f4e4bc;font:600 13.5px var(--body);width:min(520px,92vw);box-sizing:border-box}
@media (max-height:520px){#mbInst{top:calc(env(safe-area-inset-top,0px) + 10px);bottom:auto;left:auto;right:calc(env(safe-area-inset-right,0px) + 10px);transform:none;width:min(400px,56vw)}}
#mbInst.show{display:flex}
#mbInst img{width:46px;height:46px;border-radius:11px;flex:none}
#mbInst b{font-family:var(--display);color:#ffe2a0;font-size:15px;display:block;margin-bottom:2px}
#mbInst .st{line-height:1.45}
#mbInst .sh{display:inline-grid;place-items:center;width:22px;height:22px;vertical-align:-6px;border-radius:5px;background:#ffffff14;margin:0 2px}
#mbInst .sh svg{width:15px;height:15px;fill:none;stroke:#7ab8ff;stroke-width:2}
#mbInst button{flex:none;border-radius:9px;padding:8px 12px;font:800 13px var(--body);border:1px solid #e8c27a;background:linear-gradient(180deg,#c0843a,#6a3e12);color:#fff6dc}
#mbInst button.x{background:none;border:0;color:#bfae88;padding:6px;font-size:20px;line-height:1}
`;document.head.appendChild(st);}

const MB_IC={atk:'<svg viewBox="0 0 24 24"><path d="M4 20 15 9M15 9l2-5 3 3-5 2M6.5 14.5l3 3M3.5 20.5l2-2"/></svg>',
  pick:'<svg viewBox="0 0 24 24"><path d="M7 11V6.5a1.5 1.5 0 0 1 3 0V11M10 10V5a1.5 1.5 0 0 1 3 0v5M13 10V6a1.5 1.5 0 0 1 3 0v6M16 10.5a1.5 1.5 0 0 1 3 0V15a6 6 0 0 1-6 6h-1a6 6 0 0 1-5-2.7L4.3 15a1.6 1.6 0 0 1 2.6-1.8L7 13.4"/></svg>',
  roll:'<svg viewBox="0 0 24 24"><path d="M20 12a8 8 0 1 1-3-6.2"/><path d="M17 2.5v4h-4"/></svg>',
  mount:'<svg viewBox="0 0 24 24"><path d="M6.5 20V11a5.5 5.5 0 0 1 11 0v9"/><path d="M4.5 20h4M15.5 20h4"/></svg>',
  talk:'<svg viewBox="0 0 24 24"><path d="M4 5h16v11H10l-4.5 3.5V16H4z"/><path d="M8 9.5h8M8 12.5h5"/></svg>',
  tgt:'<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="7"/><circle cx="12" cy="12" r="2.5"/><path d="M12 2v3M12 19v3M2 12h3M19 12h3"/></svg>',
  rot:'<svg viewBox="0 0 24 24"><rect x="7" y="2.5" width="10" height="19" rx="2"/><path d="M11 18.5h2"/></svg>',
  share:'<svg viewBox="0 0 24 24"><path d="M12 15V3M8 7l4-4 4 4"/><path d="M6 11H5v10h14V11h-1"/></svg>'};

function mbBuild(){if(!MB.on||MB.built)return;const hud=$('#hud');if(!hud)return;MB.built=true;
  // sol: kayan analog çubuk
  const L=document.createElement('div');L.id='mbL';L.innerHTML='<div class="mbJoy" id="mbJoy"><div class="mbKnob" id="mbKnob"></div></div>';hud.appendChild(L);
  const J=L.querySelector('#mbJoy'),K=L.querySelector('#mbKnob');let jid=null,jx=0,jy=0;
  const home=()=>{J.style.left='';J.style.top='';};
  L.addEventListener('pointerdown',e=>{if(jid!==null)return;e.preventDefault();jid=e.pointerId;try{L.setPointerCapture(jid);}catch(er){}const r=L.getBoundingClientRect();jx=e.clientX;jy=e.clientY;
    J.style.left=(jx-r.left)+'px';J.style.top=(jy-r.top)+'px';J.classList.add('on');joy.on=true;joy.x=joy.y=0;if(P){P.moveTo=null;}});
  L.addEventListener('pointermove',e=>{if(e.pointerId!==jid)return;let dx=(e.clientX-jx)/46,dy=(e.clientY-jy)/46;const l=Math.hypot(dx,dy);if(l>1){dx/=l;dy/=l;}joy.x=dx;joy.y=dy;K.style.transform=`translate(${dx*36}px,${dy*36}px)`;});
  const jend=e=>{if(e.pointerId!==jid)return;jid=null;joy.on=false;joy.x=joy.y=0;K.style.transform='';J.classList.remove('on');home();};
  // analog bölgesine kısa dokunuş: dünyaya dokunulmuş sayılır (yürü / hedef seç / NPC)
  let jt=0;L.addEventListener('pointerdown',()=>{jt=performance.now();});L.addEventListener('pointerup',e=>{if(performance.now()-jt<220&&Math.hypot(e.clientX-jx,e.clientY-jy)<8&&state==='play')setTimeout(()=>{try{$('#world').dispatchEvent(new PointerEvent('pointerdown',{clientX:e.clientX,clientY:e.clientY,button:0,buttons:1,pointerId:99,pointerType:'mb',bubbles:true,cancelable:true}));}catch(er){}},0);});
  L.addEventListener('pointerup',jend);L.addEventListener('pointercancel',jend);
  // sağ: düğmeler
  const R=document.createElement('div');R.id='mbR';
  R.innerHTML=`<button class="mbB" id="mbAtk" aria-label="Saldır">${MB_IC.atk}</button>
   <button class="mbB mbS" id="mbPick" aria-label="Topla">${MB_IC.pick}</button><button class="mbB mbS" id="mbRoll" aria-label="Yuvarlan">${MB_IC.roll}</button>
   <button class="mbB mbS" id="mbMount" aria-label="Binek">${MB_IC.mount}</button><button class="mbB mbS" id="mbTgt" aria-label="En yakın hedef">${MB_IC.tgt}</button>
   <button class="mbB" id="mbTalk" aria-label="Konuş" hidden>${MB_IC.talk}</button>`;hud.appendChild(R);
  {const hb=$('#hotbar');if(hb)R.appendChild(hb);}// beceri yuvaları ölçeklenen alt çubuktan çıkarılır, Saldır'ın çevresine dizilir
  const A=R.querySelector('#mbAtk');const aon=e=>{e.preventDefault();keys.Space=true;A.classList.add('dn');},aoff=()=>{keys.Space=false;A.classList.remove('dn');};
  A.addEventListener('pointerdown',aon);['pointerup','pointercancel','pointerleave'].forEach(v=>A.addEventListener(v,aoff));
  const tap=(id,f)=>R.querySelector(id).addEventListener('pointerdown',e=>{e.preventDefault();e.stopPropagation();if(state==='play'&&P&&!paused)f();});
  tap('#mbPick',()=>{if(!pickupNear(130))log('Yakında toplanacak bir şey yok.');});
  tap('#mbRoll',()=>{P.wantRoll=true;});
  tap('#mbMount',()=>{try{toggleMount();}catch(e){}});
  tap('#mbTalk',()=>{const n=mbNearNpc();if(n)openNpc(n);});
  tap('#mbTgt',()=>{const m=mbNearMob();if(m){P.target=m;P.auto=true;P.moveTo=null;}else log('Yakında saldırılacak yaratık yok.');});
  // beceri ve iksir yuvaları: dokununca hemen çalışsın (click gecikmesi olmadan)
  const hb=$('#hotbar');if(hb){hb.addEventListener('pointerdown',e=>{const s=e.target.closest('[data-hot]');if(!s||state!=='play'||!P||paused)return;e.preventDefault();e.stopPropagation();
      const h=s.dataset.hot;if(h[0]==='s')useSkill(+h[1]);else if(h[0]==='f')useQuick(+h[1]);else usePotion(h);s.classList.add('dn');setTimeout(()=>s.classList.remove('dn'),140);MB.hbT=performance.now();},true);
    hb.addEventListener('click',e=>{if(performance.now()-(MB.hbT||0)<700){e.preventDefault();e.stopPropagation();}},true);}
  // üst: menü simgeleri
  const T=document.createElement('div');T.id='mbTop';hud.appendChild(T);const nav=$('#menu');if(nav){T.appendChild(nav);nav.classList.add('open');}
  // sohbet satırları: dokununca açılır
  const lg=$('#log'),cb=lg&&lg.closest('.cbox');if(lg)lg.addEventListener('click',()=>(cb||lg).classList.toggle('mbOpen'));
  // dikey ekran uyarısı
  const rot=document.createElement('div');rot.id='mbRot';rot.innerHTML=`<div>${MB_IC.rot}Telefonunu <b>yan çevir</b>.<br><small style="opacity:.75">ÖTÜKEN yatay ekranda oynanır.</small></div>`;document.body.appendChild(rot);
  // kamera: ekranda tek parmakla sürükleyince döner (kısa dokunuş yine yürür / hedef seçer)
  const cvs=$('#world');let cid=null,cx=0,cy=0,mv=0;
  // dokunuş, parmak kaldırılınca işlenir: kamerayı çevirirken ağaca, NPC'ye ya da yaratığa basılmış sayılmaz
  let ct=0;cvs.addEventListener('pointerdown',e=>{if(e.pointerType!=='touch')return;if(cid===null){cid=e.pointerId;cx=e.clientX;cy=e.clientY;mv=0;ct=performance.now();
    if(state==='play'&&pinch.size===0){pinch.set(e.pointerId,[cx,cy]);e.stopImmediatePropagation();}}else cid=-1;},true);
  cvs.addEventListener('pointermove',e=>{if(e.pointerId!==cid||e.pointerType!=='touch')return;const dx=e.clientX-cx,dy=e.clientY-cy;mv+=Math.abs(dx)+Math.abs(dy);cx=e.clientX;cy=e.clientY;
    if(mv>14&&state==='play'){if(P&&P.moveTo&&P.moveTo.x!=null&&!MB.kept){P.moveTo=null;}try{rotBy(dx*1.15,dy*.9);}catch(er){}e.stopImmediatePropagation();}},true);
  const cend=e=>{if(e.pointerId===cid&&e.type==='pointerup'&&mv<=14&&state==='play'&&performance.now()-ct<600)try{cvs.dispatchEvent(new PointerEvent('pointerdown',{clientX:cx,clientY:cy,button:0,buttons:1,pointerId:99,pointerType:'mb',bubbles:true,cancelable:true}));}catch(er){}
    if(e.pointerId===cid||cid===-1)cid=null;};addEventListener('pointerup',cend,true);addEventListener('pointercancel',cend,true);
  setInterval(mb2Tick,200);}

// Arazi ağı ekran kartına yüklendikten ve parçalara bölündükten sonra işlemcideki kopyası (~60 MB) telefonda serbest bırakılır.
function mbFreeTerrain(){try{if(typeof TMESH==='undefined'||!TMESH||typeof TCH==='undefined'||!TCH.n)return;let b=0;
  const free=a=>{if(a&&a.array&&a.array.length>4096){b+=a.array.byteLength;a.array=new a.array.constructor(0);}};
  const g=TMESH.geometry;for(const k in g.attributes)free(g.attributes[k]);free(g.index);for(const m of TCH.parts)if(m.geometry)free(m.geometry.index);MB.freed=b;}catch(e){console.warn('mb2 arazi',e);}}
function mbNearNpc(){if(!P)return null;try{return NPCS.concat(GATES).find(n=>hyp(n.x-P.x,n.y-P.y)<95)||null;}catch(e){return null;}}
function mbNearMob(){if(!P)return null;let best=null,bd=420;try{for(const m of mobs){if(!m||m.dead||m.hp<=0)continue;const d=hyp(m.x-P.x,m.y-P.y);if(d<bd){bd=d;best=m;}}}catch(e){}return best;}
// iPhone belleği taşınca sekmeyi hiç uyarmadan kapatıp yeniden açar: dünya yüklenirken ya da oyunun ilk
// yarım dakikasında kapanmışsa bir sonraki açılışta kalite kendiliğinden bir kademe düşer (döngüye girmez).
MB.ok=0;MB.durumYaz=v=>{try{localStorage.setItem('mbDurum',v);}catch(e){}};
function mb2Tick(){if(!MB.on)return;const play=state==='play';
  if(state==='loading'||play){if(!MB.yk){MB.yk=1;MB.durumYaz('yukleniyor');}}
  if(play&&!paused){MB.ok+=.2;if(MB.ok>12&&!MB.tf){MB.tf=1;mbFreeTerrain();}if(MB.ok>30&&MB.yk!==2){MB.yk=2;MB.durumYaz('tamam');if(MB.lite)try{log('Telefonun belleğine göre hafif grafik kademesi: '+MB.lite+'/4.','sys');}catch(e){}}}document.documentElement.classList.toggle('mbPlay',play);
  const t=$('#mbTalk');if(t){const n=play&&!paused&&mbNearNpc();t.hidden=!n;}
  if(MB.and&&play&&!MB.fsTried)mbFull();}
// Android tarayıcıda (yüklenmemişken) ilk dokunuşta tam ekran + yatay kilit
function mbFull(){MB.fsTried=true;const go=()=>{removeEventListener('pointerup',go,true);try{const d=document.documentElement;if(!document.fullscreenElement&&d.requestFullscreen&&!MB.sa)d.requestFullscreen({navigationUI:'hide'}).then(()=>{try{screen.orientation.lock('landscape').catch(()=>{});}catch(e){}}).catch(()=>{});
    else if(screen.orientation&&screen.orientation.lock)screen.orientation.lock('landscape').catch(()=>{});}catch(e){}};addEventListener('pointerup',go,true);}

// ---- ana ekrana ekle / yükle
function mbInstUi(){if(!MB.on||MB.sa)return;let el=$('#mbInst');const seen=(()=>{try{return localStorage.getItem('otuken-ekle-kapat');}catch(e){return null;}})();
  const playing=typeof state!=='undefined'&&state==='play';
  const want=!seen&&!playing&&(MB.inst||(MB.ios&&/Safari/.test(navigator.userAgent)&&!/CriOS|FxiOS|EdgiOS/.test(navigator.userAgent)));
  if(!want){if(el)el.classList.remove('show');return;}
  if(!el){el=document.createElement('div');el.id='mbInst';document.body.appendChild(el);
    el.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;if(b.dataset.k==='x'){el.classList.remove('show');try{localStorage.setItem('otuken-ekle-kapat','1');}catch(er){}return;}
      if(b.dataset.k==='yukle'&&MB.inst){MB.inst.prompt();MB.inst.userChoice.then(()=>{MB.inst=null;mbInstUi();}).catch(()=>{});}});}
  el.innerHTML=`<img src="pwa/ikon-192.png" alt=""><div class="st"><b>ÖTÜKEN'i ana ekrana ekle</b>${MB.inst?'Uygulama gibi tam ekran açılır, adres çubuğu olmaz.':`Alttaki <span class="sh">${MB_IC.share}</span> <b style="display:inline;font:inherit;color:#ffe2a0">Paylaş</b> düğmesine dokun, sonra <b style="display:inline;font:inherit;color:#ffe2a0">Ana Ekrana Ekle</b>'yi seç.`}</div>${MB.inst?'<button data-k="yukle">Yükle</button>':''}<button class="x" data-k="x" aria-label="Kapat">×</button>`;
  el.classList.add('show');}
if(MB.on){const boot=()=>{try{mbBuild();}catch(e){console.warn('mb1',e);}setTimeout(mbInstUi,2500);};if(document.readyState==='loading')addEventListener('DOMContentLoaded',boot);else setTimeout(boot,0);
  // iOS: sayfanın iki parmakla büyümesini ve çift dokunuş yakınlaşmasını engelle (oyun içi yakınlaştırma çalışmaya devam eder)
  ['gesturestart','gesturechange'].forEach(v=>document.addEventListener(v,e=>e.preventDefault(),{passive:false}));
  let lt=0;document.addEventListener('touchend',e=>{const n=Date.now();if(n-lt<300&&!(e.target.closest&&e.target.closest('input,textarea,select')))e.preventDefault();lt=n;},{passive:false});
  setInterval(()=>{const el=$('#mbInst');if(el&&typeof state!=='undefined'&&state==='play')el.classList.remove('show');},1500);}

// ================= ÇÖKME RAPORU (yalnızca telefon/tablet) =================
// Oyun her saniye durumunu kaydeder. iPhone oyunu zorla kapatırsa (bellek taşması) ya da ekran kartı bağlamı
// koparsa, bir sonraki açılışta son kayıt ekranda gösterilir: hangi sürüm, ne kadar süre oynandı, kaç doku/model
// yüklüydü, son hata. Bu ekranın görüntüsü sorunun kesin nedenini gösterir.
const MBR={k:'mbRapor',last:null,err:'',lost:0,tex:new Map(),buf:new Map(),pr:[]};
if(MB.on){
  try{const o=JSON.parse(localStorage.getItem(MBR.k)||'null');if(o&&!o.kapat&&(o.st==='play'||o.st==='loading'||o.lost)){MBR.last=o;try{o.pr=JSON.parse(localStorage.getItem('mbPr')||'null');}catch(e){}}localStorage.removeItem('mbPr');}catch(e){}
  addEventListener('error',e=>{MBR.err=(String(e.message||'')+' @'+String(e.filename||'').split('/').pop()+':'+(e.lineno||'')).slice(0,200);},true);
  addEventListener('unhandledrejection',e=>{MBR.err=('söz: '+String(e.reason&&e.reason.message||e.reason)).slice(0,200);});
  addEventListener('pagehide',()=>mbDiagYaz(true));
  document.addEventListener('visibilitychange',()=>mbDiagYaz(document.visibilityState==='hidden'));
  try{GL.addEventListener('webglcontextlost',()=>{MBR.lost++;mbDiagYaz(false);},false);}catch(e){}
  // ekran kartına yüklenen doku ve tampon boyutlarını say (hafif)
  try{for(const C of [window.WebGL2RenderingContext,window.WebGLRenderingContext]){if(!C)continue;const p=C.prototype,bt=new WeakMap(),bb=new WeakMap();
    const o1=p.bindTexture;p.bindTexture=function(t,x){bt.set(this,x);return o1.apply(this,arguments);};
    const o2=p.texImage2D;p.texImage2D=function(){try{const a=arguments,x=bt.get(this);if(x&&a[1]===0){let w,h;if(a.length>=8){w=a[3];h=a[4];}else{const im=a[a.length-1];w=im&&im.width||0;h=im&&im.height||0;}MBR.tex.set(x,w*h*4*1.33);}}catch(e){}return o2.apply(this,arguments);};
    if(p.texStorage2D){const o3=p.texStorage2D;p.texStorage2D=function(tg,l,f,w,h){try{const x=bt.get(this);if(x)MBR.tex.set(x,w*h*4*(l>1?1.33:1));}catch(e){}return o3.apply(this,arguments);};}
    const o4=p.deleteTexture;p.deleteTexture=function(t){MBR.tex.delete(t);return o4.apply(this,arguments);};
    const o5=p.bindBuffer;p.bindBuffer=function(tg,b){bb.set(this,b);return o5.apply(this,arguments);};
    const o6=p.bufferData;p.bufferData=function(tg,d){try{const b=bb.get(this);if(b)MBR.buf.set(b,typeof d==='number'?d:(d&&d.byteLength)||0);}catch(e){}return o6.apply(this,arguments);};
    const o7=p.deleteBuffer;p.deleteBuffer=function(b){MBR.buf.delete(b);return o7.apply(this,arguments);};
    // her gölgelendirici bağlanmadan hemen önce adı kaydedilir: bağlam koparsa son derlenenler rapora girer
    const o8=p.linkProgram;p.linkProgram=function(pr){try{let nm='?',ids=[],L=0;const sh=this.getAttachedShaders(pr)||[];for(const x of sh){const src=this.getShaderSource(x)||'';L+=src.length;const m=src.match(/#define SHADER_NAME ([^\n]+)/);if(m)nm=m[1];
        const u=src.match(/uniform\s+\w+\s+(\w+)/g)||[];for(const q of u){const k=q.split(/\s+/).pop();if(!/^(modelMatrix|modelViewMatrix|projectionMatrix|viewMatrix|normalMatrix|cameraPosition|isOrthographic|toneMappingExposure|diffuse|emissive|opacity|map|alphaTest|fogColor|fogNear|fogFar|fogDensity|ambientLightColor|lightProbe|directionalLights|pointLights|spotLights|hemisphereLights|rectAreaLights|roughness|metalness|normalMap|normalScale|envMap|envMapIntensity|flipEnvMap|envMapRotation|bumpMap|bumpScale|boneTexture|bindMatrix|bindMatrixInverse|mapTransform|normalMapTransform|bumpMapTransform|specular|shininess|reflectivity|ior|refractionRatio|aoMap|aoMapIntensity|lightMap|lightMapIntensity|emissiveMap|alphaMap|roughnessMap|metalnessMap|logDepthBufFC|clippingPlanes|directionalShadowMap|spotShadowMap|pointShadowMap|directionalShadowMatrix|spotLightMatrix|pointShadowMatrix|directionalLightShadows|spotLightShadows|pointLightShadows|numSpotLightShadowsWithMaps|ltc_1|ltc_2|size|scale|rotation|center|uvTransform|mapTransform|alphaMapTransform|lightMapTransform|aoMapTransform|emissiveMapTransform|specularMap|gradientMap|morphTargetBaseInfluence|morphTargetInfluences|morphTargetsTexture|morphTargetsTextureSize|batchingTexture|batchingIdTexture|batchingColorTexture)$/.test(k)&&!/Transform$|^(clearcoat|sheen|iridescence|transmission|thickness|anisotropy|specular|attenuation|dispersion|displacement|metalnessMap|roughnessMap|matcap|referencePosition|nearDistance|farDistance)/.test(k)&&ids.indexOf(k)<0)ids.push(k);}}
        nm+=' ['+ids.slice(0,6).join(',')+'] '+L;
      MBR.pr.push(Math.round((MB.ok||0)*10)/10+'s '+nm);if(MBR.pr.length>14)MBR.pr.shift();MBR.prn=(MBR.prn||0)+1;if(typeof state!=='undefined'&&state==='play')localStorage.setItem('mbPr',JSON.stringify({n:MBR.prn,l:MBR.pr}));}catch(e){}return o8.apply(this,arguments);};}}catch(e){}
  setInterval(()=>mbDiagYaz(false),1000);
  const goster=()=>{if(MBR.last)mbRaporGoster(MBR.last);};if(document.readyState==='loading')addEventListener('DOMContentLoaded',()=>setTimeout(goster,800));else setTimeout(goster,800);}
function mbDiagYaz(kapat){if(!MB.on)return;try{let t=0,b=0;for(const v of MBR.tex.values())t+=v;for(const v of MBR.buf.values())b+=v;const I=R3.info;
  const st=typeof state!=='undefined'?state:'?';const ld=document.querySelector('#loading:not([hidden]) .lmsg,#loading:not([hidden]) small,#loading:not([hidden]) p');
  const r={v:typeof OTUKEN_SURUM!=='undefined'?OTUKEN_SURUM:'?',zaman:new Date().toLocaleTimeString('tr-TR'),st,oyunSn:Math.round(MB.ok||0),kademe:MB.lite,doku:MB.cap,
    dpr:+R3.getPixelRatio().toFixed(2),kalite:CFG.quality,dokuMB:Math.round(t/1e6),tamponMB:Math.round(b/1e6),dokuSay:MBR.tex.size,
    golgelendirici:I.programs?I.programs.length:0,geometri:I.memory.geometries,cizim:I.render.calls,ucgen:I.render.triangles,
    yaratik:typeof mobs!=='undefined'?mobs.length:0,bolge:(document.getElementById('zoneName')||{}).textContent||'',yukleme:ld?ld.textContent.slice(0,60):'',
    hata:MBR.err,baglamKaybi:MBR.lost,lost:MBR.lost,kapat:!!kapat,ekran:screen.width+'x'+screen.height+'@'+devicePixelRatio};
  localStorage.setItem(MBR.k,JSON.stringify(r));}catch(e){}}
function mbRaporGoster(o){try{const d=document.createElement('div');d.id='mbRapor';
  d.style.cssText='position:fixed;inset:0;z-index:2147483640;display:grid;place-items:center;background:#000c;padding:12px';
  const L=[['Sürüm',o.v],['Saat',o.zaman],['Durum',o.st==='play'?'oyunda ('+o.oyunSn+' sn)':o.st==='loading'?'dünya yükleniyordu':o.st],['Yükleme adımı',o.yukleme||'-'],['Bölge',o.bolge||'-'],
    ['Hafiflik kademesi',o.kademe+'/4 · doku '+o.doku+' px · çözünürlük '+o.dpr],['Ekran kartı belleği','doku '+o.dokuMB+' MB ('+o.dokuSay+') · model '+o.tamponMB+' MB'],
    ['Gölgelendirici / geometri',o.golgelendirici+' / '+o.geometri],['Çizim / üçgen',o.cizim+' / '+o.ucgen],['Yaratık sayısı',o.yaratik],['Bağlam kaybı',o.baglamKaybi],['Son hata',o.hata||'yok'],['Cihaz',o.ekran],['Gölgelendirici izi',o.pr?('toplam '+o.pr.n+' · '+o.pr.l.slice(-8).join(' | ')):'-']];
  d.innerHTML=`<div style="width:min(560px,96vw);max-height:92vh;overflow:auto;background:linear-gradient(180deg,#22170c,#0c0806);border:1px solid #c99d58;border-radius:14px;padding:14px 16px;color:#f2e2bc;font:500 13px/1.45 -apple-system,sans-serif">
    <div style="font:700 16px -apple-system,sans-serif;color:#ffd27a;margin-bottom:4px">Oyun kapandı — son durum raporu</div>
    <div style="color:#c9b48e;margin-bottom:10px">Bu ekranın görüntüsünü gönder; kapanmanın nedeni buradan anlaşılır.</div>
    <table style="width:100%;border-collapse:collapse">${L.map(([a,b])=>`<tr><td style="padding:3px 8px 3px 0;color:#c9a86a;white-space:nowrap;vertical-align:top">${a}</td><td style="padding:3px 0;word-break:break-word">${String(b).replace(/</g,'&lt;')}</td></tr>`).join('')}</table>
    <div style="display:flex;gap:8px;justify-content:flex-end;margin-top:12px"><button data-k="kopya" style="padding:9px 14px;border-radius:9px;border:1px solid #8a6a3a;background:#2a1c10;color:#f2e2bc;font:700 13px sans-serif">Kopyala</button><button data-k="kapat" style="padding:9px 16px;border-radius:9px;border:1px solid #e8c27a;background:#6a3e12;color:#fff6dc;font:700 13px sans-serif">Kapat</button></div></div>`;
  d.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;if(b.dataset.k==='kopya'){try{navigator.clipboard.writeText(JSON.stringify(o));b.textContent='Kopyalandı';}catch(er){}return;}d.remove();});
  document.body.appendChild(d);}catch(e){}}
