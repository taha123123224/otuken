// ================= LB3 v10.25: lobi menüsü ve Karakterlerim =================
// Lobi: soldaki menü bronz çerçeveli, perçinli bir levha; başlık Alegreya SC, Göktürk yazısı süslü çizgilerle; düğmeler
// ince kabartmalı bronz plakalar (simge + başlık + alt satır), seçili düğmede turkuaz ışık. Karakterlerim: her karakter için
// büyük kart — sınıf renginde şerit, portre, ad, sınıf/seviye, bölge, son giriş, altın ve Oyna/Sil düğmeleri; boş yuvalar
// kesik çizgili "Yeni karakter" kartı.
{const st=document.createElement('style');st.textContent=`
body #mainmenu .mcard{background:var(--perc) 6px 6px/9px 9px no-repeat,var(--perc) calc(100% - 6px) 6px/9px 9px no-repeat,var(--perc) 6px calc(100% - 6px)/9px 9px no-repeat,var(--perc) calc(100% - 6px) calc(100% - 6px)/9px 9px no-repeat,
  linear-gradient(180deg,#1d150ef0,#0f0a07f5)!important;border:2px solid var(--kenar)!important;border-radius:6px!important;box-shadow:0 0 0 1px #000,0 0 0 4px #2a1d10,0 0 0 5px #b8904e55,0 30px 60px #000c,inset 0 0 40px #000a!important;padding:26px 24px 18px!important}
body #mainmenu .logo{font-family:'Alegreya SC','Cinzel',serif!important;letter-spacing:.14em!important;font-weight:700!important;background:linear-gradient(180deg,#fff3cf,#e8c47a 45%,#9a6a2a)!important;-webkit-background-clip:text!important;background-clip:text!important;color:transparent!important;filter:drop-shadow(0 2px 0 #000) drop-shadow(0 0 16px #e8c47a44)}
body #mainmenu .logo .gokturk{display:block;font-size:13px!important;letter-spacing:.3em!important;color:#3cc0b0!important;-webkit-text-fill-color:#3cc0b0;filter:none;margin-bottom:4px;opacity:.9}
body #mainmenu .logo .sub{display:block;font:600 14px 'Alegreya SC',serif!important;letter-spacing:.32em!important;color:#cfa865!important;-webkit-text-fill-color:#cfa865;margin-top:2px}
body #mainmenu .logo .sub::before,body #mainmenu .logo .sub::after{content:"";display:inline-block;width:38px;height:1px;background:linear-gradient(90deg,transparent,#cfa865);vertical-align:middle;margin:0 10px}
body #mainmenu .logo .sub::after{transform:scaleX(-1)}
body #mainmenu .tag{font:italic 14px/1.5 'Alegreya Sans',serif!important;color:#c9b89a!important;border-left:2px solid #8a6a45;padding-left:12px!important}
body #mainmenu .mbtns{gap:8px!important}
body #mainmenu .mbtns .mbtn{clip-path:none!important;border-radius:4px!important;border:1px solid #0b0704!important;padding:11px 16px 11px 54px!important;min-height:52px!important;
  background:linear-gradient(180deg,#3a2a18,#22180e 55%,#170f09)!important;box-shadow:inset 0 1px 0 #f3dca433,inset 0 -2px 0 #0008,0 0 0 1px #8a6a45,0 4px 10px #0009!important;transition:transform .12s,box-shadow .15s,filter .15s!important}
body #mainmenu .mbtns .mbtn::before{content:"";position:absolute;left:12px;top:50%;width:30px;height:30px;transform:translateY(-50%) rotate(45deg);border:1px solid #cfa865;background:radial-gradient(circle,#3cc0b0 0 3px,#14403c 4px,#0c2826 70%);box-shadow:0 0 8px #3cc0b044}
body #mainmenu .mbtns .mbtn:hover{transform:translateX(3px);filter:brightness(1.15);box-shadow:inset 0 1px 0 #f3dca455,0 0 0 1px #cfa865,0 0 16px #cfa86544,0 6px 14px #000a!important}
body #mainmenu .mbtns .mbtn span{font:700 16px 'Alegreya SC',serif!important;letter-spacing:.06em!important;color:#f3d28a!important;text-shadow:0 1px 0 #000}
body #mainmenu .mbtns .mbtn small{font:500 12px 'Alegreya Sans',sans-serif!important;color:#b7a68a!important;letter-spacing:.02em}
body #mainmenu .mbtns .mbtn:first-child{background:linear-gradient(180deg,#1f8a80,#145c55 55%,#0c3a36)!important;box-shadow:inset 0 1px 0 #ffffff44,0 0 0 1px #6fe0d2,0 0 18px #3cc0b055,0 4px 10px #0009!important}
body #mainmenu .mbtns .mbtn:first-child span{color:#fff!important}body #mainmenu .mbtns .mbtn:first-child small{color:#c8f2ec!important}
body #mainmenu .mbtns .mbtn:first-child::before{background:radial-gradient(circle,#fff3cf 0 3px,#cfa865 4px,#5a3d1a 70%);border-color:#fff3cf}
body #mainmenu .mfoot{font:500 11.5px 'Alegreya Sans',sans-serif!important;color:#8a7a5e!important;border-top:1px solid #3a2812;padding-top:10px!important}
/* Karakterlerim */
#charsM .mbox{width:min(920px,96vw)!important}
#charsBody .slots{display:grid!important;grid-template-columns:repeat(auto-fill,minmax(260px,1fr))!important;gap:14px!important;padding:4px}
#charsBody .slotc{position:relative;display:flex!important;flex-direction:column!important;align-items:stretch!important;gap:0!important;padding:0!important;border-radius:6px!important;overflow:hidden;
  background:linear-gradient(180deg,#22180f,#120c07)!important;border:1px solid #8a6a45!important;box-shadow:0 0 0 1px #000,0 0 0 3px #2a1d10,0 10px 22px #000a!important;transition:transform .15s,box-shadow .15s}
#charsBody .slotc:hover{transform:translateY(-3px);box-shadow:0 0 0 1px #000,0 0 0 3px #3a2812,0 0 18px var(--sc,#cfa86555),0 14px 26px #000c!important}
#charsBody .slotc::before{content:"";display:block;height:4px;background:linear-gradient(90deg,transparent,var(--sc,#cfa865),transparent)}
#charsBody .slotc canvas{width:100%!important;height:200px!important;object-fit:contain;background:radial-gradient(ellipse at 50% 85%,var(--sc2,#cfa86533),transparent 65%),linear-gradient(180deg,#1a130c,#0b0806)!important;border-bottom:1px solid #3a2812}
#charsBody .slotc .si{padding:12px 14px 14px!important}
#charsM #charsBody .slotc .sn,#charsM #charsBody .slotc .si .sn{font:700 21px 'Alegreya SC',serif!important;color:#f3d28a!important;letter-spacing:.04em;text-shadow:0 1px 0 #000}
#charsBody .slotc .sc{font:700 13px 'Alegreya SC',serif!important;color:var(--sc,#3cc0b0)!important;letter-spacing:.08em;margin:2px 0 6px}
#charsBody .slotc .sm{font:500 12.5px 'Alegreya Sans',sans-serif!important;color:#b7a68a!important;line-height:1.5}
#charsBody .slotc .btns{display:flex;gap:8px;margin-top:12px}#charsBody .slotc .btns .btn{flex:1}
#charsBody .slotc.empty{min-height:320px;justify-content:center!important;align-items:center!important;text-align:center;border:2px dashed #5a3d1a!important;background:repeating-linear-gradient(45deg,#ffffff03 0 6px,transparent 6px 14px),#0d0907!important;box-shadow:none!important;gap:8px!important}
#charsBody .slotc.empty::before{display:none}
#charsBody .slotc.empty .sn{font:700 16px 'Alegreya SC',serif!important;color:#8a7a5e!important}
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
