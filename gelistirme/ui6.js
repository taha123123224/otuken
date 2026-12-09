// ================= ARAYÜZ v6 (10.7.0): sade lobi ve sahneye oturan karakter oluşturma =================
(()=>{const css=`
/* ---- lobi: dar, sade sol sütun; karakter sağda sahnede ---- */
#mainmenu .mcard{width:min(372px,100%)!important;padding:26px 26px 16px!important;gap:12px!important;border:10px solid transparent!important;border-image:var(--fr) 32 / 24px / 0 stretch!important;border-radius:0!important;
  background:var(--felt),linear-gradient(180deg,#140f0bf0,#0a0806f4)!important;background-clip:border-box!important;box-shadow:24px 0 60px #0009!important;backdrop-filter:blur(4px)}
#mainmenu .mcard::before{display:none!important}
#mainmenu .mcard h1.logo{font-size:clamp(48px,8vh,70px)!important}
#mainmenu .mcard p.tag{display:none!important}
#mainmenu .xm-rib{padding:7px 12px!important;border-radius:0!important;clip-path:polygon(8px 0,calc(100% - 8px) 0,100% 50%,calc(100% - 8px) 100%,8px 100%,0 50%);box-shadow:inset 0 0 0 1px #f3d58f88!important}
#mainmenu .xm-rib small{display:none}
#mainmenu .mbtns{gap:7px!important;margin-top:6px}
#mainmenu .mbtns .mbtn{min-height:0!important;padding:11px 18px!important;border-radius:0!important;border:0!important;clip-path:polygon(10px 0,calc(100% - 10px) 0,100% 50%,calc(100% - 10px) 100%,10px 100%,0 50%);
  background:linear-gradient(180deg,#261c13,#120d09)!important;box-shadow:inset 0 0 0 1px #8a643099!important;transform:none!important}
#mainmenu .mbtns .mbtn small{display:none!important}
#mainmenu .mbtns .mbtn span{font:700 16px var(--display)!important;letter-spacing:.1em;color:#ead9b4!important}
#mainmenu .mbtns .mbtn::after{content:"";position:absolute;right:20px;top:50%;width:7px;height:7px;border-top:2px solid #c4914a;border-right:2px solid #c4914a;transform:translateY(-50%) rotate(45deg);opacity:.6}
#mainmenu .mbtns .mbtn:hover{background:linear-gradient(180deg,#3a2a1a,#1a120b)!important;box-shadow:inset 0 0 0 1px #f3d58f,inset 0 0 24px #f3d58f22!important}
#mainmenu .mbtns .mbtn:hover span{color:#fff3d6!important}
#mainmenu .mbtns .mbtn.pri{padding:15px 18px!important;background:linear-gradient(180deg,#b83a2a,#7a1a12 55%,#4c0e09)!important;box-shadow:inset 0 0 0 1px #f3d58f,inset 0 2px 0 #ffd0a855!important}
#mainmenu .mbtns .mbtn.pri span{font-size:19px!important;color:#fff1dc!important;text-shadow:0 1px 2px #000}
#mainmenu .mbtns .mbtn.pri::after{border-color:#ffe6c8;opacity:.9}
#mainmenu .mbtns .mbtn.pri:hover{background:linear-gradient(180deg,#d4462f,#8e2016 55%,#5a100a)!important}
#mainmenu .mfoot{opacity:.7}
.lb-news{width:min(290px,24vw)!important;top:86px!important;right:24px!important;padding:12px 14px!important;border-radius:0!important;border:5px solid transparent!important;border-image:var(--frl) 8 / 8px / 0 stretch!important;
  background:var(--felt),linear-gradient(180deg,#140f0be6,#0a0806ee)!important;background-clip:border-box!important}
.lb-news article{border-radius:0!important;padding:7px 9px!important;margin-bottom:5px!important;background:#ffffff07!important;border:0!important;border-left:2px solid #8a6430!important}
.lb-news article.hot{border-left-color:#3fcfb8!important;background:linear-gradient(90deg,#3fcfb81a,transparent)!important}
.lb-news article:nth-of-type(n+4){display:none}
.lb-news header em{border-radius:0!important;clip-path:polygon(5px 0,calc(100% - 5px) 0,100% 50%,calc(100% - 5px) 100%,5px 100%,0 50%)}
.lb-vig{background:radial-gradient(ellipse at 66% 55%,transparent 40%,#000b 100%),linear-gradient(90deg,#000a,transparent 34%),linear-gradient(180deg,#0005,transparent 16%,transparent 80%,#000a)!important}
#mainmenu .mcorner{opacity:.85}
#stCls{position:absolute;left:calc(50% + min(186px,15vw));bottom:88px;transform:translateX(-50%);z-index:2;text-align:center;pointer-events:none;--cc:#ffb347}
#stCls small{display:block;font:800 11px var(--body);letter-spacing:.32em;text-transform:uppercase;color:var(--cc);text-shadow:0 0 12px var(--cc)}
#stCls b{display:block;font:700 40px var(--display);letter-spacing:.1em;background:linear-gradient(180deg,#fff6dc,#e8c46a 60%,#a87434);-webkit-background-clip:text;background-clip:text;color:transparent;filter:drop-shadow(0 2px 6px #000)}
#stCls.in{animation:stIn .7s cubic-bezier(.2,.8,.2,1)}
@keyframes stIn{from{opacity:0;transform:translate(-50%,12px)}}
@media (max-width:900px){#stCls{display:none}}
/* ---- karakter oluşturma ---- */
#create .stage{border:0!important;box-shadow:none!important;background:none!important}
#create .stage::before,#create .stage::after{display:none!important}
#create .cname{bottom:4px!important;font:700 38px var(--display)!important;letter-spacing:.12em;background:linear-gradient(180deg,#fff6dc,#e8c46a 60%,#a87434);-webkit-background-clip:text;background-clip:text;color:transparent!important;-webkit-text-fill-color:transparent;filter:drop-shadow(0 2px 8px #000)}
#create .ccard{border-radius:0!important;border:5px solid transparent!important;border-image:var(--frl) 8 / 8px / 0 stretch!important;background:var(--felt),linear-gradient(90deg,#1a130ddd,#0d0a07cc)!important;background-clip:border-box!important;
  box-shadow:none!important;transition:transform .15s,background .15s;margin-bottom:4px}
#create .ccard:hover{transform:translateX(4px)}
#create .ccard.on{background:var(--felt),linear-gradient(90deg,#3a2814ee,#140e09dd)!important;box-shadow:inset 3px 0 0 #3fcfb8,0 0 24px #e8c46a33!important}
#create .ccard canvas.port{border-radius:0!important;clip-path:polygon(50% 0,100% 25%,100% 75%,50% 100%,0 75%,0 25%);box-shadow:none!important}
#create .ccard b{font:700 18px var(--display)!important;letter-spacing:.06em}
#create .cinfo{padding:18px 20px!important;border:10px solid transparent!important;border-image:var(--fr) 32 / 24px / 0 stretch!important;background:var(--felt),linear-gradient(180deg,#160f0aee,#0a0806f2)!important;background-clip:border-box!important;max-height:calc(100vh - 40px);overflow:auto}
#create .cinfo h2{font-size:30px!important;background:linear-gradient(180deg,#fff6dc,#e8c46a 60%,#a87434);-webkit-background-clip:text;background-clip:text;color:transparent!important}
#create .cinfo .role{color:#3fcfb8!important;letter-spacing:.26em!important}
#create .sbar i{border-radius:0!important;clip-path:polygon(3px 0,100% 0,calc(100% - 3px) 100%,0 100%);background:#ffffff12!important}
#create .sbar i.on{background:linear-gradient(180deg,#ffe9a8,#c4914a 60%,#7a5220)!important;box-shadow:none!important}
#create .cinfo input{border-radius:0!important;background:#0a0705!important;border:0!important;box-shadow:inset 0 0 0 1px #6a4a22,inset 0 2px 6px #000!important}
#create .cinfo input:focus{box-shadow:inset 0 0 0 1px #f3d58f,0 0 0 3px #3fcfb833!important}
#create .seg button,#create .cinfo .seg>*{border-radius:0!important}
#create .cinfo h3,#create .cinfo .h3{color:#e8c46a!important;letter-spacing:.2em}
#create .cinfo h3::after,#create .cinfo .h3::after{content:"";display:block;height:10px;margin-top:4px;background:var(--band) left center/30px 10px repeat-x;opacity:.8}
#create .stage-hint{position:absolute;left:50%;top:10px;transform:translateX(-50%);font:700 11px var(--body);letter-spacing:.2em;text-transform:uppercase;color:#f3d58f99;pointer-events:none}
#mainmenu .mbtns .mbtn span{-webkit-text-fill-color:currentColor!important;background:none!important}
#create .cinfo{padding:14px 14px!important;border-image:var(--fr) 32 / 20px / 0 stretch!important}
#create .cname{bottom:30px!important}
body.st-on #mfx{opacity:0!important;transition:opacity .4s}
`;const st=document.createElement('style');st.id='ui6';st.textContent=css;document.head.appendChild(st);
  const fix=()=>{const mm=document.getElementById('mainmenu');if(mm&&!document.getElementById('stCls')){mm.insertAdjacentHTML('beforeend','<div id="stCls" hidden></div>');}
    const n=mm&&mm.querySelector('.lb-news');if(n&&!n.dataset.v7){n.dataset.v7=1;const arts=n.querySelectorAll('article');const items=[['Yeni kasklar ve zırhlar','Sivri miğferler, zincir ense örtüleri, kartal sorgucu; savaşçıya pul pul lamel zırh ve altın göğüs aynası.'],
      ['Gerçek çelik silahlar','Bıçaklar artık boyalı değil, gerçek çelik; seviye kabza, taş ve ışıklı şeritte görünür. Motifli, arması işli pelerinler.'],['Köy meydanında lobi','Karakterin akşam ışığında köy meydanında, rün halkalı kürsüde. Sürükleyerek döndür.']];
      arts.forEach((a,i)=>{if(items[i]){a.querySelector('b').textContent=items[i][0];a.querySelector('p').textContent=items[i][1];}});}
    const sg=document.getElementById('stage');if(sg&&!sg.querySelector('.stage-hint'))sg.insertAdjacentHTML('afterbegin','<div class="stage-hint">Döndürmek için sürükle</div>');};
  setInterval(()=>{try{fix();}catch(e){}},700);})();
