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

// ================= UT1 v10.76: KAHVERENGİ TEMANIN KENDİ DÜZENİ =================
// Alt bar setin görev çubuğuna döner: tam genişlik ince çubuk, solda boynuzlu çerçeve içinde HP / SP / tecrübe çubukları
// ve 4 tecrübe topu (her biri seviyenin %25'i), ortada hızlı yuvalar, sağda tek sıra menü düğmeleri. Küreler gizlenir.
// Çanta setin ekipman penceresi düzenine döner: dar pencere, üstte ekipman, I–IV sekmeleri, 5 sütunlu ızgara, altta Yang çubuğu.
{const u=UT.u,H='html.uik body:not(#_u1):not(#_u2):not(#_u3) ';const st=document.createElement('style');st.textContent=`
#ukBar{display:none}
html.uik #ukBar{display:block;position:absolute;left:0;right:0;bottom:0;height:58px;z-index:0;pointer-events:none;background:${u('k_gorevdoku')} 0 0/auto 100% repeat-x;box-shadow:0 -6px 18px #000a}
html.uik #ukSol{position:absolute;left:6px;bottom:0;height:58px;z-index:2;display:flex;align-items:center;pointer-events:auto}
html.uik #ukCer{position:relative;width:196px;height:61px;background:${u('k_solcerceve')} 0 0/100% 100% no-repeat}
html.uik #ukCer .b{position:absolute;left:38px;width:120px;height:8px;border-radius:4px;background:#0a0605;box-shadow:inset 0 0 3px #000;overflow:hidden}
html.uik #ukCer .b i{position:absolute;left:0;top:0;bottom:0;background-size:120px 8px;background-repeat:no-repeat;transition:width .2s}
html.uik #ukCer .b1{top:18px}html.uik #ukCer .b1 i{background-image:${u('k_hp')}}
html.uik #ukCer .b2{top:31px}html.uik #ukCer .b2 i{background-image:${u('k_mp')}}
html.uik #ukCer .b3{top:44px}html.uik #ukCer .b3 i{background-image:${u('k_sp')}}
html.uik #ukCer .lv{position:absolute;left:0;right:0;top:2px;text-align:center;font:700 10px 'Alegreya Sans';color:#e8d6b0;text-shadow:0 1px 2px #000;letter-spacing:.05em}
html.uik #ukToplar{display:flex;margin-left:-16px}
html.uik #ukToplar .t{position:relative;width:46px;height:46px;margin-left:-6px;background:${u('k_top_bos')} center/100% 100% no-repeat}
html.uik #ukToplar .t i{position:absolute;inset:0;background:${u('k_top')} center bottom/100% 46px no-repeat;clip-path:inset(var(--k,100%) 0 0 0)}
html.uik #ukToplar span{position:absolute;left:2px;right:0;bottom:-2px;text-align:center;font:700 9px 'Alegreya Sans';color:#f2e2b8;text-shadow:0 1px 2px #000}
${H}.dock .globe,${H}.dock .dk-drg,${H}.dock-in>svg,${H}.dock .xpbar{display:none!important}
${H}.dock{position:fixed!important;left:0!important;right:0!important;bottom:0!important;top:auto!important;width:100%!important;height:58px!important;transform:none!important;margin:0!important;z-index:17!important;pointer-events:none!important}
${H}.dock-in{position:relative!important;left:0!important;width:100%!important;height:58px!important;transform:none!important;margin:0!important;padding:0!important;display:block!important;background:none!important;border:0!important;box-shadow:none!important;scale:none!important}
${H}.dock-in::before,${H}.dock-in::after,${H}.dock::before,${H}.dock::after{display:none!important}
${H}#hotbar{position:absolute!important;left:50%!important;bottom:11px!important;top:auto!important;transform:translateX(-50%)!important;z-index:17!important;background:none!important;border:0!important;box-shadow:none!important;padding:0!important;gap:4px!important;pointer-events:auto!important;margin:0!important}
${H}#hotbar::before,${H}#hotbar::after{display:none!important}
${H}#hotbar .slot{width:36px!important;height:36px!important}
${H}#hotbar .sep{width:8px!important;background:none!important;border:0!important}
${H}#menu,${H}.dmenu{position:absolute!important;left:auto!important;right:10px!important;bottom:12px!important;top:auto!important;transform:none!important;display:flex!important;flex-wrap:nowrap!important;gap:3px!important;padding:0!important;background:none!important;border:0!important;box-shadow:none!important;z-index:17!important;grid-template-columns:none!important;pointer-events:auto!important}
${H}#menu button{width:33px!important;height:33px!important;min-width:0!important;padding:5px!important}
${H}#menu button svg,${H}#menu button img{width:20px!important;height:20px!important}
${H}.plate .pbars{display:none!important}
/* çanta */
${H}#p-inv{width:302px!important;max-width:302px!important;min-width:0!important}
${H}#p-inv .invtop{display:flex!important;flex-direction:column!important;align-items:center!important;gap:8px!important;grid-template-columns:none!important}
${H}#p-inv .invstats{width:100%!important;background:none!important;border:0!important;box-shadow:none!important;padding:0!important}
${H}#p-inv .invstats .isr{display:none!important}
${H}#p-inv .invstats .btn{width:100%!important}
${H}#p-inv .invbar{justify-content:space-between!important;gap:6px!important}
${H}#p-inv .invbar small{display:none!important}
${H}#p-inv .bagtabs{display:flex!important;justify-content:center!important;gap:3px!important;grid-template-columns:none!important}
${H}#p-inv .bagtab{flex:none!important;width:62px!important;height:21px!important;padding:0!important;background:${u('k_sekme')} 0 0/100% 100% no-repeat!important;border:0!important;border-radius:0!important;box-shadow:none!important;font:700 11px 'Cinzel',serif!important;color:#e8d2a8!important;line-height:21px!important}
${H}#p-inv .bagtab.on{filter:brightness(1.45) saturate(1.2)!important;color:#fff6dc!important}
${H}#p-inv .bagtab small{display:none!important}
${H}#p-inv .invgrid{grid-template-columns:repeat(5,42px)!important;gap:3px!important;justify-content:center!important;padding:6px!important}
${H}#p-inv .invgrid .slot{width:42px!important;height:42px!important}
${H}#p-inv .ukYang{display:flex;align-items:center;justify-content:flex-end;gap:6px;height:33px;margin:4px auto 0;width:210px;padding:0 12px 0 34px;position:relative;background:${u('k_yang')} 0 0/100% 100% no-repeat;font:700 13px 'Alegreya Sans';color:#f2dca6;text-shadow:0 1px 2px #000}
${H}#p-inv .ukYang::before{content:"";position:absolute;left:-8px;top:-5px;width:42px;height:42px;background:${u('k_coin')} center/100% 100% no-repeat}
`;document.head.appendChild(st);}
function utBarKur(){if(document.getElementById('ukBar'))return;const dk=document.querySelector('.dock')||document.body;const b=document.createElement('div');b.id='ukBar';dk.insertBefore(b,dk.firstChild);
  const s=document.createElement('div');s.id='ukSol';s.innerHTML=`<div id="ukCer"><div class="lv"></div><div class="b b1" title="Can"><i></i></div><div class="b b2" title="SP"><i></i></div><div class="b b3" title="Tecrübe"><i></i></div></div><div id="ukToplar">${[0,1,2,3].map(()=>'<div class="t"><i></i></div>').join('')}</div>`;dk.appendChild(s);}
setInterval(()=>{try{if(CFG.uiTema!=='kahve'||typeof state==='undefined'||state!=='play'||!P){const s=document.getElementById('ukSol');if(s)s.style.display='none';return;}
  utBarKur();const s=document.getElementById('ukSol');s.style.display='';const mh=(typeof S!=='undefined'&&S.maxHp)||P.hp||1,mm=(typeof S!=='undefined'&&S.maxMp)||P.mp||1;
  const need=typeof expNeed==='function'?expNeed(P.lvl):1,ex=Math.max(0,Math.min(1,(P.exp||0)/Math.max(1,need)));const q=s.querySelectorAll('#ukCer .b i');
  q[0].style.width=Math.max(0,Math.min(100,P.hp/mh*100))+'%';q[1].style.width=Math.max(0,Math.min(100,P.mp/mm*100))+'%';q[2].style.width=(ex*100)+'%';
  s.querySelector('.lv').textContent=`Sv. ${P.lvl}  ·  ${Math.round(P.hp)}/${Math.round(mh)}`;
  s.querySelectorAll('#ukToplar .t').forEach((t,i)=>{const f=Math.max(0,Math.min(1,ex*4-i));t.querySelector('i').style.setProperty('--k',((1-f)*100)+'%');t.title='Tecrübe %'+(ex*100).toFixed(1);});
}catch(e){}},150);
// çanta: Yang satırı en alta, setin Yang çubuğu olarak
{const ri=renderInv;renderInv=function(){const r=ri.apply(this,arguments);try{const b=document.getElementById('b-inv');if(!b)return r;b.querySelector('.ukYang')?.remove();
  if(CFG.uiTema==='kahve'){const y=document.createElement('div');y.className='ukYang';y.textContent=(typeof fmt==='function'?fmt(P.gold):P.gold)+' Yang';b.appendChild(y);}}catch(e){}return r;};}
document.addEventListener('click',e=>{if(e.target.closest('[data-uitema]'))setTimeout(()=>{try{renderInv();}catch(_){}},0);});
