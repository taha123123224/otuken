// ================= LB3 v10.25: lobi menüsü ve Karakterlerim =================
// Lobi: soldaki menü bronz çerçeveli, perçinli bir levha; başlık Alegreya SC, Göktürk yazısı süslü çizgilerle; düğmeler
// ince kabartmalı bronz plakalar (simge + başlık + alt satır), seçili düğmede turkuaz ışık. Karakterlerim: her karakter için
// büyük kart — sınıf renginde şerit, portre, ad, sınıf/seviye, bölge, son giriş, altın ve Oyna/Sil düğmeleri; boş yuvalar
// kesik çizgili "Yeni karakter" kartı.
{const st=document.createElement('style');st.textContent=`
body #mainmenu .mcard{position:absolute!important;left:0!important;top:0!important;bottom:0!important;width:min(440px,92vw)!important;max-width:none!important;margin:0!important;border:0!important;border-radius:0!important;box-shadow:none!important;padding:34px 46px 18px 38px!important;display:flex!important;flex-direction:column;justify-content:center;
  background:linear-gradient(90deg,#050302f5 0%,#070504e8 62%,#07050400 100%)!important;transform:none!important}
body #mainmenu .mcard::after{content:"";position:absolute;right:6px;top:0;bottom:0;width:28px;background:url("data:image/svg+xml,<svg xmlns='http://www.w3.org/2000/svg' width='28' height='120' viewBox='0 0 28 120'><path d='M14 0V120' stroke='%23cfa865' stroke-opacity='.55' stroke-width='1'/><path d='M14 0V120' stroke='%23000' stroke-opacity='.6' stroke-width='3' transform='translate(2 0)'/><path d='M14 50l6 10-6 10-6-10z' fill='%23120c07' stroke='%23cfa865' stroke-width='1'/><circle cx='14' cy='60' r='2' fill='%233cc0b0'/><path d='M14 30c4 6 4 12 0 16M14 30c-4 6-4 12 0 16M14 74c4 6 4 12 0 16M14 74c-4 6-4 12 0 16' fill='none' stroke='%23cfa865' stroke-opacity='.7' stroke-width='.9'/></svg>") center/28px 120px repeat-y;opacity:.85;pointer-events:none;-webkit-mask:linear-gradient(180deg,transparent,#000 12%,#000 88%,transparent);mask:linear-gradient(180deg,transparent,#000 12%,#000 88%,transparent)}
body #mainmenu .mcard::before{display:none!important}
body #mainmenu .logo{text-align:center!important;font-family:'Alegreya SC','Cinzel',serif!important;font-size:clamp(46px,5vw,64px)!important;letter-spacing:.16em!important;font-weight:700!important;margin:0 0 4px!important;
  background:linear-gradient(180deg,#fff6d8 10%,#f0cf84 45%,#a8742e 75%,#6a4418)!important;-webkit-background-clip:text!important;background-clip:text!important;color:transparent!important;filter:drop-shadow(0 3px 0 #000) drop-shadow(0 0 22px #e8c47a55)}
body #mainmenu .logo .gokturk{display:block;font-size:12px!important;letter-spacing:.42em!important;color:#3cc0b0!important;-webkit-text-fill-color:#3cc0b0;filter:none;margin-bottom:8px;opacity:.85}
body #mainmenu .logo .sub{display:block;font:600 13px 'Alegreya SC',serif!important;letter-spacing:.42em!important;color:#cfa865!important;-webkit-text-fill-color:#cfa865;margin-top:6px;padding-bottom:26px;background:url("data:image/svg+xml,<svg xmlns='http://www.w3.org/2000/svg' width='320' height='24' viewBox='0 0 320 24'><defs><linearGradient id='g' x1='0' x2='1'><stop offset='0' stop-color='%23cfa865' stop-opacity='0'/><stop offset='.5' stop-color='%23f3d28a'/><stop offset='1' stop-color='%23cfa865' stop-opacity='0'/></linearGradient></defs><path d='M10 12H128M192 12H310' stroke='url(%23g)' stroke-width='1.2'/><path d='M128 12c8-8 16-8 22-2-6-2-10 0-12 2 2 2 6 4 12 2-6 6-14 6-22-2zM192 12c-8-8-16-8-22-2 6-2 10 0 12 2-2 2-6 4-12 2 6 6 14 6 22-2z' fill='%23cfa865'/><path d='M160 3l9 9-9 9-9-9z' fill='none' stroke='%23f3d28a' stroke-width='1.4'/><path d='M160 8l4 4-4 4-4-4z' fill='%233cc0b0'/><circle cx='138' cy='12' r='1.6' fill='%23f3d28a'/><circle cx='182' cy='12' r='1.6' fill='%23f3d28a'/></svg>") center bottom/300px 24px no-repeat}
body #mainmenu .logo .sub::before,body #mainmenu .logo .sub::after{display:none}
body #mainmenu .tag{text-align:center;font:italic 14.5px/1.55 'Alegreya Sans',serif!important;color:#bfae90!important;border:0!important;padding:0 6px!important;margin:12px 0 22px!important;text-shadow:0 1px 2px #000}
body #mainmenu .mbtns{gap:2px!important;width:100%!important}
body #mainmenu .mbtns .mbtn{position:relative;clip-path:none!important;border:0!important;border-radius:0!important;padding:12px 18px 12px 46px!important;min-height:0!important;background:transparent!important;box-shadow:none!important;transition:background .25s,padding .2s!important;overflow:visible!important}
body #mainmenu .mbtns .mbtn::before{content:"";position:absolute;left:16px;top:50%;width:9px;height:9px;transform:translateY(-50%) rotate(45deg);border:1px solid #cfa865;background:#120c07;box-shadow:none;transition:all .2s}
body #mainmenu .mbtns .mbtn::after{content:"";position:absolute;left:0;right:0;bottom:0;height:1px;background:linear-gradient(90deg,transparent,#cfa86544 30%,#cfa86544 70%,transparent);display:block!important;opacity:1!important;border:0!important;transform:none!important}
body #mainmenu .mbtns .mbtn:hover{padding-left:54px!important;background:linear-gradient(90deg,#cfa86500,#cfa86526 35%,#cfa86510 75%,#cfa86500)!important;transform:none!important;filter:none!important}
body #mainmenu .mbtns .mbtn:hover::before{background:#3cc0b0;border-color:#f3d28a;box-shadow:0 0 10px #3cc0b0}
body #mainmenu .mbtns .mbtn span{font:700 19px 'Alegreya SC',serif!important;letter-spacing:.1em!important;color:#e8d4a8!important;text-shadow:0 2px 3px #000;transition:color .2s}
body #mainmenu .mbtns .mbtn:hover span{color:#fff3cf!important;text-shadow:0 0 12px #f3d28a88,0 2px 3px #000}
body #mainmenu .mbtns .mbtn small{font:500 12px 'Alegreya Sans',sans-serif!important;color:#8f8068!important;letter-spacing:.04em}
body #mainmenu .mbtns .mbtn>*:last-child:not(span):not(small){display:none}
body #mainmenu .mbtns .mbtn:first-child{margin:0 0 14px!important;padding:16px 26px!important;text-align:center!important;align-items:center!important;border:14px solid transparent!important;border-image:url("data:image/svg+xml,<svg xmlns='http://www.w3.org/2000/svg' width='90' height='60' viewBox='0 0 90 60'><path d='M14 2H76L88 30 76 58H14L2 30Z' fill='none' stroke='%23f3d28a' stroke-width='2'/><path d='M18 7H72L82 30 72 53H18L8 30Z' fill='none' stroke='%23cfa865' stroke-opacity='.6' stroke-width='1'/><path d='M2 30l6-4v8zM88 30l-6-4v8z' fill='%23f3d28a'/></svg>") 20 26 fill stretch!important;
  background:radial-gradient(ellipse at 50% 50%,#1f8a8055,#0c3a3655 60%,transparent 80%)!important}
body #mainmenu .mbtns .mbtn:first-child::before,body #mainmenu .mbtns .mbtn:first-child::after{display:none!important}
body #mainmenu .mbtns .mbtn:first-child span{font-size:22px!important;color:#fff3cf!important;letter-spacing:.16em!important;text-shadow:0 0 16px #3cc0b0aa,0 2px 3px #000}
body #mainmenu .mbtns .mbtn:first-child small{color:#9fd8cf!important}
body #mainmenu .mbtns .mbtn:first-child:hover{filter:brightness(1.18)!important;padding:16px 26px!important}
body #mainmenu .mfoot{text-align:center;font:500 11.5px 'Alegreya Sans',sans-serif!important;color:#6f634e!important;border:0!important;margin-top:18px!important;padding-top:22px!important;background:url("data:image/svg+xml,<svg xmlns='http://www.w3.org/2000/svg' width='320' height='24' viewBox='0 0 320 24'><defs><linearGradient id='g' x1='0' x2='1'><stop offset='0' stop-color='%23cfa865' stop-opacity='0'/><stop offset='.5' stop-color='%23f3d28a'/><stop offset='1' stop-color='%23cfa865' stop-opacity='0'/></linearGradient></defs><path d='M10 12H128M192 12H310' stroke='url(%23g)' stroke-width='1.2'/><path d='M128 12c8-8 16-8 22-2-6-2-10 0-12 2 2 2 6 4 12 2-6 6-14 6-22-2zM192 12c-8-8-16-8-22-2 6-2 10 0 12 2-2 2-6 4-12 2 6 6 14 6 22-2z' fill='%23cfa865'/><path d='M160 3l9 9-9 9-9-9z' fill='none' stroke='%23f3d28a' stroke-width='1.4'/><path d='M160 8l4 4-4 4-4-4z' fill='%233cc0b0'/><circle cx='138' cy='12' r='1.6' fill='%23f3d28a'/><circle cx='182' cy='12' r='1.6' fill='%23f3d28a'/></svg>") center top/220px 18px no-repeat}
body #mainmenu .audiohint{text-align:center}
/* Karakterlerim */
#charsM .mbox{width:min(920px,96vw)!important}
#charsBody .slots{display:grid!important;grid-template-columns:repeat(auto-fill,minmax(260px,1fr))!important;gap:14px!important;padding:4px}
#charsBody .slotc{position:relative;display:flex!important;flex-direction:column!important;align-items:stretch!important;gap:0!important;padding:0!important;border-radius:6px!important;overflow:hidden;
  background:linear-gradient(180deg,#22180f,#120c07)!important;border:1px solid #8a6a45!important;box-shadow:0 0 0 1px #000,0 0 0 3px #2a1d10,0 10px 22px #000a!important;transition:transform .15s,box-shadow .15s}
#charsBody .slotc:hover{transform:translateY(-3px);box-shadow:0 0 0 1px #000,0 0 0 3px #3a2812,0 0 18px var(--sc,#cfa86555),0 14px 26px #000c!important}
#charsBody .slotc::before{content:"";display:block;height:4px;background:linear-gradient(90deg,transparent,var(--sc,#cfa865),transparent)}
#charsBody .slotc canvas{width:100%!important;height:200px!important;object-fit:contain;background:radial-gradient(ellipse at 50% 85%,var(--sc2,#cfa86533),transparent 65%),linear-gradient(180deg,#1a130c,#0b0806)!important;border-bottom:1px solid #3a2812}
#charsBody .slotc .si{padding:12px 14px 14px!important}
html body #charsM .mbox #charsBody .slotc .si .sn,html body #charsM #charsBody .slotc .sn{font:700 21px 'Alegreya SC',serif!important;color:#f3d28a!important;-webkit-text-fill-color:#f3d28a!important;background:none!important;letter-spacing:.04em;text-shadow:0 1px 0 #000}
#charsBody .slotc .sc{font:700 13px 'Alegreya SC',serif!important;color:var(--sc,#3cc0b0)!important;letter-spacing:.08em;margin:2px 0 6px}
#charsBody .slotc .sm{font:500 12.5px 'Alegreya Sans',sans-serif!important;color:#b7a68a!important;line-height:1.5}
#charsBody .slotc .btns{display:flex;gap:8px;margin-top:12px}#charsBody .slotc .btns .btn{flex:1}
#charsBody .slotc.empty{min-height:320px;justify-content:center!important;align-items:center!important;text-align:center;border:2px dashed #5a3d1a!important;background:repeating-linear-gradient(45deg,#ffffff03 0 6px,transparent 6px 14px),#0d0907!important;box-shadow:none!important;gap:8px!important}
#charsBody .slotc.empty::before{display:none}
html body #charsM #charsBody .slotc.empty .sn{font:700 16px 'Alegreya SC',serif!important;color:#8a7a5e!important;-webkit-text-fill-color:#8a7a5e!important;background:none!important;text-shadow:none}
#charsBody .slotc.empty .se{color:#6a5c46;font-size:12px}
#charsBody .slotc.empty .btn{margin-top:6px}
#charsBody .slotc .lvb{position:absolute;right:10px;top:14px;width:42px;height:42px;display:grid;place-items:center;border-radius:50%;font:800 15px 'Alegreya Sans',sans-serif;color:#fff;
  background:radial-gradient(circle at 40% 35%,var(--sc,#3cc0b0),#0b0806 80%);border:2px solid #cfa865;box-shadow:0 0 0 2px #000,0 0 12px var(--sc,#3cc0b0)}`;document.head.appendChild(st);}
const LB3_COL={war:'#e0563f',nin:'#56c08a',sura:'#b97cff',sham:'#4fb6e8'};
{const rc=renderChars;renderChars=function(){rc();try{const all=listSaves();document.querySelectorAll('#charsBody .slotc').forEach(el=>{const cv=el.querySelector('canvas[data-slotprev]');if(!cv)return;const i=+cv.dataset.slotprev,sv=all[i];if(!sv)return;
    const c=LB3_COL[sv.p.cls]||'#cfa865';el.style.setProperty('--sc',c);el.style.setProperty('--sc2',c+'40');if(!el.querySelector('.lvb'))el.insertAdjacentHTML('afterbegin',`<i class="lvb">${sv.p.lvl}</i>`);});}catch(e){}};}
// lobi "Yenilikler" kutusu güncel
setInterval(()=>{const nb=document.querySelector('#mainmenu .lb-news');if(!nb||nb.dataset.v3)return;nb.dataset.v3=1;nb.querySelectorAll('article').forEach(a=>a.remove());
  const N=[['Yeni karakter görünümü','Daha dolgun bedenler, her zırhın kendi renk düzeni ve parçaları (omuzluk, göğüs plakası, kolluk, baldırlık), yapı ve yüz boyası seçimi.'],
    ['Köprüler ve su','Köprüler yolun doğrultusuna oturur, gereksizler kalktı; gerçekçi su ve kıyılar.'],['Yoldaşlar ve yeni eşyalar','6 yoldaş, yeni silahlar ve 4 sınıf takımı; kalıcı pazar tezgâhı.']];
  const h=nb.querySelector('header');const html=N.map((x,i)=>`<article class="${i?'':'hot'}"><b>${x[0]}</b><p>${x[1]}</p></article>`).join('');if(h)h.insertAdjacentHTML('afterend',html);else nb.insertAdjacentHTML('afterbegin',html);},1500);
// Karakterlerim: her kayıt için karakterin gerçek 3D modeli (kuşandığı silah ve zırh, yüz/saç/ten seçimleriyle) tam boy çizilir
const LB3P={cache:new Map()};
function lb3Shot(sv,cv){if(typeof HERO==='undefined'||!HERO.ready||!HC.ready)return false;const key=JSON.stringify([sv.p.cls,sv.p.look,sv.p.eq&&Object.values(sv.p.eq).map(x=>x&&x.id+(x.plus|0)),typeof TK!=='undefined'?TK.gen:0,typeof TKW!=='undefined'?TKW.n:0]);
  const draw=img=>{cv.width=240;cv.height=300;const g=cv.getContext('2d');g.clearRect(0,0,240,300);g.drawImage(img,0,0);};if(LB3P.cache.has(key)){draw(LB3P.cache.get(key));return true;}
  const P0=P;let R=null;try{P=sv.p;P.eq=P.eq||{};const ap=Object.assign({},appearP(),{pc:1,aura:null,lk:hcLookStr(sv.p.look||{})});P=P0;
    const PS=new THREE.Scene();PS.background=new THREE.Color('#110c08');PS.add(new THREE.HemisphereLight(0xfff0dc,0x2a2018,1.25));const k=new THREE.DirectionalLight(0xfff2e0,2.8);k.position.set(1.4,2.6,3);PS.add(k);
    const rim=new THREE.DirectionalLight(new THREE.Color(LB3_COL[sv.p.cls]||'#cfa865'),3.2);rim.position.set(-2.5,1.8,-2.2);PS.add(rim);const fl=new THREE.PointLight(0xffb070,6,6,2);fl.position.set(.6,.4,1.5);PS.add(fl);
    const fg=new THREE.Mesh(new THREE.CircleGeometry(.9,32),new THREE.MeshStandardMaterial({color:0x2a1d12,roughness:.9}));fg.rotation.x=-Math.PI/2;PS.add(fg);
    R=buildHuman(ap);PS.add(R.root);for(let f=0;f<4;f++)animHuman(R,{face:Math.PI/2+.4,walk:0,moving:false,swing:0,combo:0,cast:0,seed:1},.016);R.root.updateMatrixWorld(true);
    const cam=new THREE.PerspectiveCamera(26,240/300,.05,50);const hb=R.hc&&R.hc.bones&&R.hc.bones.Head;const hy=hb?hb.getWorldPosition(new THREE.Vector3()).y:1.6;cam.position.set(.7,hy*.62,5.3);cam.lookAt(0,hy*.5,0);
    const W=240,H=300,vp=new THREE.Vector4(),sc=new THREE.Vector4();R3.getViewport(vp);R3.getScissor(sc);const st=R3.getScissorTest(),rt=R3.getRenderTarget(),pr=R3.getPixelRatio();R3.setRenderTarget(null);
    R3.setViewport(0,0,W/pr,H/pr);R3.setScissor(0,0,W/pr,H/pr);R3.setScissorTest(true);R3.render(PS,cam);const c=document.createElement('canvas');c.width=W;c.height=H;c.getContext('2d').drawImage(R3.domElement,0,R3.domElement.height-H,W,H,0,0,W,H);
    R3.setScissorTest(st);R3.setViewport(vp);R3.setScissor(sc);R3.setRenderTarget(rt);PS.remove(R.root);LB3P.cache.set(key,c);draw(c);return true;}catch(e){P=P0;console.warn('karakter portresi',e);return false;}}
{const rc2=renderChars;renderChars=function(){rc2();const all=listSaves();const L=[...document.querySelectorAll('#charsBody canvas[data-slotprev]')];
  let i=0;const next=()=>{if(i>=L.length)return;const cv=L[i++],sv=all[+cv.dataset.slotprev];if(sv&&!lb3Shot(sv,cv)){setTimeout(()=>{i--;next();},800);return;}setTimeout(next,30);};setTimeout(next,60);};}
