// ================= GY1 v10.88: giriş yüzü — tek yükleme ekranı, menü arka plan resmi, modern menü düğmeleri =================
// İlk açılıştaki ayrı "ÖTÜKEN" logolu ekran kalkar: sayfa açılır açılmaz menüyle aynı resim görünür, altta tek bir yükleme kartı
// (ana çubuk + o an inen dosya + toplam/hız + ipucu) durur; ayrı köşe kutusu yoktur. Ana menünün arkasında 3B şehir yerine resim.
const GY={bg:'veri/giris_bg.webp'};
{const st=document.createElement('style');st.id='gy1';st.textContent=`
/* birleşik yükleme kartı: indirme bilgisi kartın içinde */
.gyKart #dlBox,#pfload .pfl-c #dlBox{order:2;position:static!important;width:auto!important;padding:8px 0 0!important;margin:10px 0 0!important;border:0!important;border-top:1px solid rgba(216,170,92,.22)!important;border-radius:0!important;
  background:none!important;box-shadow:none!important;opacity:1!important;transform:none!important;display:flex!important;align-items:center;gap:8px;font-size:12.5px!important;text-align:left;text-shadow:none}
.gyKart #dlBox .dl-h,#pfload .pfl-c #dlBox .dl-h{order:0;flex:none}
.gyKart #dlBox .dl-h b,.gyKart #dlBox .dl-h span,.gyKart #dlBox .dl-bar,#pfload .pfl-c #dlBox .dl-h b,#pfload .pfl-c #dlBox .dl-h span,#pfload .pfl-c #dlBox .dl-bar{display:none!important}
.gyKart #dlBox .dl-f,#pfload .pfl-c #dlBox .dl-f{margin:0!important;flex:1;min-width:0;font-weight:600;color:#f3e4c4}
.gyKart #dlBox .dl-s,#pfload .pfl-c #dlBox .dl-s{margin:0!important;flex:none;color:#b8a27e;font-size:11.5px}
#pfload .pfl-c{background:linear-gradient(180deg,rgba(28,20,14,.78),rgba(12,9,6,.88));backdrop-filter:blur(8px);border-radius:14px;padding:16px 20px 12px;box-shadow:0 0 0 1px rgba(216,170,92,.42),0 20px 50px #000c}
/* ana menü arka planı */
#mainmenu>.gyBg{position:absolute;inset:0;z-index:0;pointer-events:none;overflow:hidden;background:#0b0806}
#mainmenu>.gyBg i{position:absolute;inset:-3%;background:url("${GY.bg}") center/cover no-repeat;animation:gyKb 50s ease-in-out infinite alternate}
#mainmenu>.gyBg::after{content:"";position:absolute;inset:0;background:linear-gradient(90deg,#0b0806f2 0%,#0b0806b0 26%,#0b080630 52%,transparent 70%),linear-gradient(0deg,#0b0806d0 0%,transparent 35%),radial-gradient(120% 100% at 60% 40%,transparent 55%,#000b 100%)}
@keyframes gyKb{from{transform:scale(1)}to{transform:scale(1.07) translate(-1%,-1%)}}
#mainmenu>.gyBg~*{position:relative;z-index:1}#mainmenu .lb-news{position:absolute!important;z-index:5}#mainmenu .lb-vig{display:none!important}
/* kahverengi tema: modern ana menü düğmeleri */
html.uik body:not(#_u1):not(#_u2):not(#_u3) #mainmenu .mbtns{gap:7px!important}
html.uik body:not(#_u1):not(#_u2):not(#_u3) #mainmenu .mbtns .mbtn{background:linear-gradient(180deg,rgba(44,32,22,.78),rgba(18,13,9,.86))!important;backdrop-filter:blur(6px);border:0!important;border-image:none!important;border-radius:10px!important;
  box-shadow:0 0 0 1px rgba(216,170,92,.32),inset 0 1px 0 rgba(255,230,170,.08),0 6px 16px rgba(0,0,0,.45)!important;padding:13px 20px 13px 46px!important;min-height:0!important;clip-path:none!important;filter:none!important;
  transition:transform .18s,box-shadow .18s,background .18s,padding .18s!important;text-align:left!important;justify-content:flex-start!important}
html.uik body:not(#_u1):not(#_u2):not(#_u3) #mainmenu .mbtns .mbtn::before{content:""!important;display:block!important;position:absolute!important;left:18px!important;top:50%!important;margin:0!important;width:8px!important;height:8px!important;transform:translateY(-50%) rotate(45deg)!important;border:1px solid #d8aa5c;background:#1a120a;box-shadow:none;transition:background .18s,box-shadow .18s}
html.uik body:not(#_u1):not(#_u2):not(#_u3) #mainmenu .mbtns .mbtn::after{content:""!important;display:block!important;position:absolute!important;left:0!important;right:auto!important;top:10px!important;bottom:10px!important;width:3px!important;height:auto!important;border:0!important;border-radius:0 3px 3px 0!important;background:linear-gradient(#f3d58e,#c8923e)!important;opacity:0!important;transition:opacity .18s;transform:none!important;box-shadow:none!important}
html.uik body:not(#_u1):not(#_u2):not(#_u3) #mainmenu .mbtns .mbtn:hover{transform:translateX(5px)!important;padding-left:50px!important;background:linear-gradient(180deg,rgba(70,50,30,.85),rgba(28,19,12,.9))!important;
  box-shadow:0 0 0 1px rgba(243,213,142,.75),0 0 22px rgba(243,200,120,.22),0 8px 20px rgba(0,0,0,.5)!important}
html.uik body:not(#_u1):not(#_u2):not(#_u3) #mainmenu .mbtns .mbtn:hover::before{background:#f3d58e;box-shadow:0 0 10px #f3d58e}
html.uik body:not(#_u1):not(#_u2):not(#_u3) #mainmenu .mbtns .mbtn:hover::after{opacity:1!important}
html.uik body:not(#_u1):not(#_u2):not(#_u3) #mainmenu .mbtns .mbtn span{font:700 17px 'Alegreya SC',serif!important;letter-spacing:.12em!important;color:#ecd9b0!important;-webkit-text-fill-color:#ecd9b0!important;text-shadow:0 1px 3px #000!important}
html.uik body:not(#_u1):not(#_u2):not(#_u3) #mainmenu .mbtns .mbtn{display:flex!important;flex-direction:row!important;align-items:center!important;justify-content:flex-start!important;gap:10px;height:auto!important}
html.uik body:not(#_u1):not(#_u2):not(#_u3) #mainmenu .mbtns .mbtn span{text-align:left!important;flex:none!important;margin:0!important}
html.uik body:not(#_u1):not(#_u2):not(#_u3) #mainmenu .mbtns .mbtn small{display:inline!important;margin-left:auto!important;position:static!important;width:auto!important;height:auto!important;background:none!important;border:0!important;box-shadow:none!important;
  font:500 12px 'Alegreya Sans',sans-serif!important;letter-spacing:.02em!important;color:#9c8a6c!important;-webkit-text-fill-color:#9c8a6c!important;text-transform:none!important;opacity:1!important;transform:none!important}
html.uik body:not(#_u1):not(#_u2):not(#_u3) #mainmenu .mbtns .mbtn:first-child small{display:none!important}
html.uik body:not(#_u1):not(#_u2):not(#_u3) #mainmenu .mbtns .mbtn:hover span{color:#fff6dc!important;-webkit-text-fill-color:#fff6dc!important}
html.uik body:not(#_u1):not(#_u2):not(#_u3) #mainmenu .mbtns .mbtn:first-child{background:linear-gradient(180deg,#8cc04e,#4d7a22 55%,#36581a)!important;box-shadow:0 0 0 1px #c8e88a,0 0 24px rgba(150,210,80,.28),0 8px 20px rgba(0,0,0,.5)!important;
  padding:15px 20px!important;margin:0 0 10px!important;justify-content:center!important;text-align:center!important;border:0!important}
html.uik body:not(#_u1):not(#_u2):not(#_u3) #mainmenu .mbtns .mbtn:first-child::before,html.uik body:not(#_u1):not(#_u2):not(#_u3) #mainmenu .mbtns .mbtn:first-child::after{display:none!important}
html.uik body:not(#_u1):not(#_u2):not(#_u3) #mainmenu .mbtns .mbtn:first-child span{color:#fbffe8!important;-webkit-text-fill-color:#fbffe8!important;text-shadow:0 1px 2px #1a2a08!important;font-size:19px!important}
html.uik body:not(#_u1):not(#_u2):not(#_u3) #mainmenu .mbtns .mbtn:first-child:hover{transform:translateY(-1px)!important;padding:15px 20px!important;background:linear-gradient(180deg,#a0d460,#5a8a2a 55%,#3e641e)!important}
`;document.head.appendChild(st);}
function gyMenuBg(){const mm=document.getElementById('mainmenu');if(!mm||mm.querySelector(':scope>.gyBg'))return;const d=document.createElement('div');d.className='gyBg';d.setAttribute('aria-hidden','true');d.innerHTML='<i></i>';mm.prepend(d);}
// indirme bilgisini görünen yükleme kartının içine taşı
function gyKartBul(){const vis=e=>e&&!e.hidden&&!e.classList.contains('off')&&getComputedStyle(e).display!=='none';
  const a=document.getElementById('loading');if(vis(a))return a.querySelector('.gyKart');const b=document.getElementById('pfload');if(vis(b))return b.querySelector('.pfl-c');return null;}
setInterval(()=>{try{gyMenuBg();if(typeof DL==='undefined'||!DL.el)return;const k=gyKartBul();if(k){if(DL.el.parentNode!==k)k.appendChild(DL.el);}else if(DL.el.parentNode!==document.body)document.body.appendChild(DL.el);}catch(e){}},250);
