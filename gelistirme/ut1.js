// ================= UT1 v10.75: ARAYÜZ TEMASI (Ötüken / Kahverengi) =================
// Ayarlar › Grafik › "Arayüz teması". Kahverengi tema, kullanıcının kendi arayüz setinden (veri/uik/*.webp) çıkarılan
// parçalarla çizilir: oymalı çiçekli pencere çerçevesi, yeşil başlık çubuğu, kapat düğmesi, düğmeler, yuvalar,
// mini harita halkası, görev çubuğu, menü düğmeleri, kaydırma çubuğu, giriş kutuları, ipucu kutusu ve can/SP çubukları.
// Ötüken teması (varsayılan) hiçbir şeyi değiştirmez; seçim anında uygulanır ve kaydedilir.
const UT={u:n=>`url(veri/uik/${n}.webp?v=1)`};
function utUygula(){const k=CFG.uiTema==='kahve';document.documentElement.classList.toggle('uik',k);}
{const u=UT.u,H='html.uik body:not(#_u1):not(#_u2):not(#_u3) ';const st=document.createElement('style');st.id='ut1css';st.textContent=`
/* pencereler */
${H}.panel,${H}.mbox,${H}#kvW .kvb,${H}#blP .bx,${H}#pzP{background:${u('k_doku')} 0 0/170px 200px repeat,#1b140f!important;border:0!important;border-radius:0!important;
  box-shadow:0 22px 60px #000e,inset 0 0 40px #000c!important}
${H}.panel::after,${H}.mbox::after,${H}#pzP::after,html.uik body #p-inv::after,html.uik body #p-char::after,html.uik body #p-skill::after,html.uik body #p-quest::after,html.uik body #p-smith::after,html.uik body #p-shop::after,html.uik body #p-social::after,html.uik body #p-npc::after{
  content:""!important;position:absolute!important;inset:-10px!important;background:none!important;border:17px solid transparent!important;border-image:${u('k_cerceve')} 40 / 20px stretch!important;
  pointer-events:none!important;z-index:6!important;display:block!important;filter:drop-shadow(0 3px 4px #000c)!important}
${H}#kvW .kvb,${H}#blP .bx{position:relative;overflow:visible!important}
${H}#kvW .kvb::after,${H}#blP .bx::after{content:"";position:absolute;inset:-10px;border:17px solid transparent;border-image:${u('k_cerceve')} 40 / 20px stretch;pointer-events:none;z-index:6}
/* başlık çubuğu ve kapat */
${H}.panel>header,${H}.mbox>header,${H}.modal .mbox>header,${H}#pzP>.pzh,${H}#kvW header,${H}#blP header{background:${u('k_baslik')} center/100% 100% no-repeat!important;border:0!important;box-shadow:0 2px 6px #000a!important;border-radius:0!important;margin:4px 6px 0!important}
${H}.panel>header::before,${H}.mbox>header::before{background:linear-gradient(90deg,transparent,#d8f07a88 50%,transparent)!important}
${H}.panel>header span,${H}.mbox>header span,${H}.mbox>header h2,${H}#kvW header b,${H}#blP header b{color:#fbf6dc!important;-webkit-text-fill-color:#fbf6dc!important;background:none!important;text-shadow:0 1px 0 #000,0 0 6px #000,0 2px 8px #000c!important}
${H}.panel>header .x,${H}.mbox>header .x,${H}#pzP .pzx,${H}#kvW header .x,${H}#blP header [data-blp="x"]{background:${u('k_kapat')} center/22px 22px no-repeat!important;border:0!important;box-shadow:none!important;color:transparent!important;-webkit-text-fill-color:transparent!important;font-size:0!important;width:24px!important;height:24px!important;min-width:24px!important;padding:0!important}
${H}.panel>header .x:hover,${H}.mbox>header .x:hover{filter:brightness(1.3)!important}
${H}.panel>header .x svg,${H}.mbox>header .x svg{display:none!important}
/* düğmeler */
${H}.btn,${H}.mbtn,${H}.blbtn,${H}#kvW header button:not(.x),${H}#kvTur button{background:${u('k_btn_n')} 0 0/100% 100% no-repeat!important;border:0!important;border-radius:0!important;box-shadow:none!important;color:#f3dfb6!important;text-shadow:0 1px 2px #000!important;clip-path:none!important}
${H}.btn:hover,${H}.mbtn:hover,${H}.blbtn:hover,${H}#kvTur button:hover{background-image:${u('k_btn_h')}!important}
${H}.btn:active,${H}.mbtn:active,${H}.blbtn:active{background-image:${u('k_btn_a')}!important}
${H}.btn.pri,${H}.mbtn.pri,${H}.blbtn.pri,${H}#kvTur button.pri{background:${u('k_btnp_n')} 0 0/100% 100% no-repeat!important;color:#fffbe6!important;text-shadow:0 1px 0 #000,0 0 6px #000!important;padding-top:7px!important;padding-bottom:7px!important}
${H}.btn.pri:hover,${H}.mbtn.pri:hover,${H}.blbtn.pri:hover{background-image:${u('k_btnp_h')}!important}
${H}.btn.pri:active,${H}.mbtn.pri:active,${H}.blbtn.pri:active{background-image:${u('k_btnp_a')}!important}
/* yuvalar */
${H}.slot,${H}#hotbar .slot{background:${u('k_yuva2')} center/100% 100% no-repeat!important;border:0!important;border-radius:4px!important;box-shadow:none!important}
${H}.slot:hover,${H}.slot.sel,${H}.slot.on{background-image:${u('k_yuva5')}!important}
${H}.slot::before{opacity:.25!important}
${H}.invgrid,${H}.eqgrid{background:#0d0907cc!important;border:1px solid #3c2a18!important;box-shadow:inset 0 0 18px #000!important}
/* bölüm başlıkları */
${H}.c10-sec,${H}.eqv-h,${H}#kvW article h3,${H}#blP h4{background:${u('k_bolum')} left center/100% 100% no-repeat!important;padding:7px 14px!important;color:#e9dcc0!important;-webkit-text-fill-color:#e9dcc0!important;border:0!important}
/* giriş kutuları */
${H}input[type=text],${H}input[type=search],${H}input[type=password],${H}input:not([type]),${H}textarea,${H}select{background:${u('k_girdi')} 0 0/100% 100% no-repeat,#120c08!important;border:0!important;color:#f0e2c4!important;border-radius:0!important}
/* kaydırma çubuğu */
${H}*::-webkit-scrollbar{width:10px;height:10px}
${H}*::-webkit-scrollbar-track{background:${u('k_kaydir')} center/8px 100% no-repeat,#0b0806}
${H}*::-webkit-scrollbar-thumb{background:${u('k_tutamak')} center/10px 100% no-repeat;border-radius:2px}
${H}*{scrollbar-color:#9a7444 #0b0806}
/* alt görev çubuğu ve menü */
${H}.dock-in{background:${u('k_gorev')} center bottom/100% 100% no-repeat!important}
${H}.dock-in>svg{opacity:0!important}
${H}#menu>button,${H}#menu button,${H}.dmenu button{background:${u('k_mb_n')} center/100% 100% no-repeat!important;border:0!important;border-radius:2px!important;box-shadow:0 2px 4px #000a!important}
${H}#menu button:hover,${H}.dmenu button:hover{background-image:${u('k_mb_h')}!important}
${H}#menu button.on,${H}.dmenu button.on{background-image:${u('k_mb_a')}!important}
/* mini harita halkası */
${H}.mini .mapwrap{position:relative}
${H}.mini .mapwrap::after{content:"";position:absolute;inset:-13%;background:${u('k_halka')} center/100% 100% no-repeat;pointer-events:none;z-index:4}
${H}.mini .mapwrap>svg{opacity:0!important}
${H}#menu button::before,${H}#menu button::after{display:none!important}
${H}.pbars .pb{background:#0c0806!important;border:1px solid #3a2a18!important;box-shadow:inset 0 0 4px #000!important}
/* can / SP / tecrübe çubukları */
${H}.pbars .pb.hp>i,${H}.pbars .bar.hp>i,${H}#tframe .bar.hp>i{background:${u('k_hp')} 0 0/100% 100% no-repeat!important}
${H}.pbars .pb.sp>i,${H}.pbars .pb.mp>i,${H}.pbars .bar.mp>i,${H}.pbars .bar.sp>i{background:${u('k_mp')} 0 0/100% 100% no-repeat!important}
${H}#expFill{background:${u('k_sp')} 0 0/100% 100% no-repeat!important}
/* ipucu kutusu ve uyarılar */
${H}.tip>div,${H}#tip>div,${H}#blKilit,${H}#kvTur{background:#15100b!important;border:15px solid transparent!important;border-image:${u('k_uyari')} 34 fill / 15px stretch!important;border-radius:0!important}
/* tema seçici */
.utSec{display:flex;gap:8px}.utSec button{display:flex;align-items:center;gap:8px;padding:6px 10px;border-radius:6px;border:1px solid #6a4c2a;background:#120c08;color:#e8d8b4;cursor:pointer;font:600 13px 'Alegreya Sans'}
.utSec button.on{border-color:#e8c063;box-shadow:0 0 0 1px #e8c063 inset,0 0 10px #e8c06344;color:#fff2c8}
.utSec i{width:34px;height:20px;border-radius:3px;flex:none}
`;document.head.appendChild(st);}
// Ayarlar › Grafik: tema seçimi en üstte
{const rs=renderSettings;renderSettings=function(){const r=rs.apply(this,arguments);try{if(setTab!=='graphics')return r;const b=document.getElementById('setBody');if(!b||b.querySelector('.utRow'))return r;
  const row=document.createElement('div');row.className='srow utRow';
  row.innerHTML=`<div class="lbl">Arayüz teması<small>Pencereler, düğmeler, yuvalar, alt çubuk ve mini harita görünümü</small></div><div class="utSec">
    <button data-uitema="otuken" class="${CFG.uiTema!=='kahve'?'on':''}"><i style="background:linear-gradient(180deg,#33271c,#120d09);border:1px solid #765a3a"></i>Ötüken</button>
    <button data-uitema="kahve" class="${CFG.uiTema==='kahve'?'on':''}"><i style="background:${UT.u('k_baslik')} center/100% 60% no-repeat,${UT.u('k_doku')} 0 0/40px;border:1px solid #c8a050"></i>Kahverengi</button></div>`;
  const tabs=b.querySelector('.tabs');const host=tabs&&tabs.nextElementSibling||b;host.insertBefore(row,host.firstChild);}catch(e){console.warn('ut1',e);}return r;};}
document.addEventListener('click',e=>{const t=e.target.closest('[data-uitema]');if(!t)return;CFG.uiTema=t.dataset.uitema;try{saveCfg();}catch(_){}utUygula();
  document.querySelectorAll('[data-uitema]').forEach(b=>b.classList.toggle('on',b===t));try{AU.play('click');}catch(_){}});
utUygula();
