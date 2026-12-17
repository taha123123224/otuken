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
  const stamp=[P.lvl,P.hp,mh,P.mp,mm,P.exp].join('/');
  if(s.dataset.kentStats===stamp)return;
  s.dataset.kentStats=stamp;
  const need=typeof expNeed==='function'?expNeed(P.lvl):1,ex=Math.max(0,Math.min(1,(P.exp||0)/Math.max(1,need)));const q=s.querySelectorAll('#ukCer .b i');
  q[0].style.width=Math.max(0,Math.min(100,P.hp/mh*100))+'%';q[1].style.width=Math.max(0,Math.min(100,P.mp/mm*100))+'%';q[2].style.width=(ex*100)+'%';
  s.querySelector('.lv').textContent=P.lvl;
  s.querySelectorAll('#ukToplar .t').forEach((t,i)=>{const f=Math.max(0,Math.min(1,ex*4-i));t.querySelector('i').style.setProperty('--k',((1-f)*100)+'%');t.title='Tecrübe %'+(ex*100).toFixed(1);});
}catch(e){}},150);
// çanta: Yang satırı en alta, setin Yang çubuğu olarak
{const ri=renderInv;renderInv=function(){const r=ri.apply(this,arguments);try{const b=document.getElementById('b-inv');if(!b)return r;b.querySelector('.ukYang')?.remove();
  if(CFG.uiTema==='kahve'){const y=document.createElement('div');y.className='ukYang';y.textContent=(typeof fmt==='function'?fmt(P.gold):P.gold)+' Yang';b.appendChild(y);}}catch(e){}return r;};}
document.addEventListener('click',e=>{if(e.target.closest('[data-uitema]'))setTimeout(()=>{try{renderInv();}catch(_){}},0);});

// ================= UT1 v10.77: KARAKTER PENCERESİ (setin düzeni) + CANLILIK =================
UT.ct='durum';
const UT_DUYGU=[['👋','Selam'],['😄','Gül'],['💃','Dans'],['🙇','Selâm ver'],['😠','Kız'],['😢','Ağla'],['👏','Alkış'],['💪','Güç göster'],['🎉','Kutla'],['❤️','Sevgi'],['🤔','Düşün'],['😴','Uyu']];
function utCharHtml(){const c=CLS[P.cls],need=expNeed(P.lvl),pc=Math.min(100,P.exp/Math.max(1,need)*100),port=typeof m2Port==='function'?m2Port():'';
  const f=v=>typeof fmt==='function'?fmt(v):v;const kut=(a,b,cls='')=>`<div class="r ${cls}"><span>${a}</span><b>${b}</b></div>`;
  const st=[['vit','CAN'],['int','ZEK'],['str','GÜÇ'],['dex','ÇEV']];
  let h=`<div class="ukC"><div class="ukC-top"><div class="ukC-av">${port}<em>${P.lvl}</em></div><div class="ukC-id"><div class="ukC-nm">${esc(P.name)}</div><div class="ukC-cl">${c.n}${P.clan?' · '+esc(P.clan.n||P.clan.name||''):''}</div></div></div>
   <div class="ukC-lv"><div><small>SEVİYE</small><b>${P.lvl}</b></div><div><small>TECRÜBE</small><b>${f(Math.floor(P.exp))}</b></div><div><small>HEDEF</small><b>${f(need)}</b></div></div>
   <div class="ukC-xp"><i style="width:${pc.toFixed(2)}%"></i><span>%${pc.toFixed(2)}</span></div><div class="ukC-ic">`;
  if(UT.ct==='durum'){h+=`<h5>KARAKTER DURUMU<span class="${P.statPts>0?'on':''}">Puan: ${P.statPts}</span></h5><div class="ukC-g"><div>`;
    for(const [k,n] of st){const bo=S[k]-P[k];h+=`<div class="r s"><span>${n}</span><b>${P[k]}${bo?`<small>+${bo}</small>`:''}</b><button class="ukP" data-stat="${k}" ${P.statPts>0&&P[k]<90?'':'disabled'} aria-label="${n} artır">+</button></div>`;}
    h+=`</div><div>${kut('HP',f(S.maxHp))}${kut('SP',f(S.maxMp))}${kut('SALDIRI',S.atkMin+'–'+S.atkMax)}${kut('SAVUNMA',S.def)}</div></div>
    <h5>ÖZELLİKLER</h5><div class="ukC-g2">${kut('Hareket Hızı','%'+Math.round(S.mspd*100))}${kut('Saldırı Hızı','%'+Math.round(S.aspd*100))}${kut('Büyü Saldırısı',S.matk)}${kut('Kritik Vuruş','%'+S.crit.toFixed(1))}
      ${kut('Delici Vuruş','%'+S.pen.toFixed(0))}${kut('HP Emme','%'+S.steal)}${kut('Beceri Hasarı','%'+S.skill)}${kut('Canavarlara Karşı','%'+S.mon)}${kut('Metinlere Karşı','%'+S.metin)}${kut('EXP Bonusu','%'+Math.round((S.expB||0)*100))}</div>`;}
  else if(UT.ct==='duygu'){h+=`<h5>DUYGULAR<span>karakterin başında görünür</span></h5><div class="ukC-du">${UT_DUYGU.map(([e,n],i)=>`<button data-ukduygu="${i}"><b>${e}</b><small>${n}</small></button>`).join('')}</div>`;}
  h+=`</div><div class="ukC-tab">${[['durum','DURUM'],['beceri','BECERİ'],['duygu','DUYGULAR'],['gorev','GÖREVLER']].map(([k,n])=>`<button data-ukct="${k}" class="${UT.ct===k?'on':''}">${n}</button>`).join('')}</div></div>`;
  return h;}
{const rc=renderChar;renderChar=function(){const r=rc.apply(this,arguments);try{const b=document.getElementById('b-char');if(!b)return r;b.querySelector('.ukC')?.remove();
  if(CFG.uiTema==='kahve'){b.insertAdjacentHTML('afterbegin',utCharHtml());}}catch(e){console.warn('ut char',e);}return r;};}
document.addEventListener('click',e=>{const t=e.target.closest('[data-ukct],[data-ukduygu]');if(!t)return;
  if(t.dataset.ukct){const k=t.dataset.ukct;if(k==='beceri'){togglePanel('skill');return;}if(k==='gorev'){togglePanel('quest');return;}UT.ct=k;try{AU.play('click');}catch(_){}renderChar();return;}
  const d=UT_DUYGU[+t.dataset.ukduygu];if(d&&P){try{ftext(P.x,P.y-90,d[0],'#ffffff',30);}catch(_){}try{log(`${P.name}: ${d[0]} ${d[1]}`,'sys');}catch(_){}try{AU.play('pick');}catch(_){}}});
{const u=UT.u,H='html.uik body:not(#_u1):not(#_u2):not(#_u3) ';const st=document.createElement('style');st.textContent=`
${H}#b-char>.c10{display:none!important}
${H}#p-char{width:380px!important;max-width:96vw!important}
.ukC{display:flex;flex-direction:column;gap:8px;color:#e6d6b4;font:13px/1.35 'Alegreya Sans',sans-serif}
.ukC-top{display:flex;gap:12px;align-items:center}
.ukC-av{position:relative;width:86px;height:86px;flex:none;background:${u('k_avatar')} center/100% 100% no-repeat;display:grid;place-items:center}
.ukC-av>*:not(em){width:70px!important;height:70px!important;border-radius:2px;overflow:hidden}
.ukC-av em{position:absolute;right:-6px;bottom:-6px;min-width:26px;height:22px;padding:0 5px;border-radius:3px;background:linear-gradient(180deg,#5a2a10,#2a1206);border:1px solid #e8b45a;font:700 12px/20px 'Cinzel',serif;font-style:normal;color:#ffe6a8;text-align:center;box-shadow:0 2px 6px #000}
.ukC-id{flex:1;min-width:0}
.ukC-nm{background:${u('k_baslik')} center/100% 100% no-repeat;padding:5px 12px;font:700 16px 'Cinzel',serif;color:#fbf6dc;text-shadow:0 1px 0 #000,0 0 6px #000;letter-spacing:.04em;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.ukC-cl{margin-top:5px;padding:5px 12px;background:${u('k_girdi')} 0 0/100% 100% no-repeat;color:#d8c49a;font-weight:600}
.ukC-lv{display:grid;grid-template-columns:repeat(3,1fr);text-align:center;padding:4px 0}
.ukC-lv small{display:block;font:700 10px 'Alegreya Sans';letter-spacing:.14em;color:#a89070}
.ukC-lv b{font:700 14px 'Alegreya Sans';color:#f0a840;text-shadow:0 0 8px #f0a84044}
.ukC-xp{position:relative;height:10px;border-radius:5px;background:#0a0705;box-shadow:inset 0 0 3px #000,0 0 0 1px #3a2a18;overflow:hidden}
.ukC-xp i{position:absolute;inset:0 auto 0 0;background:${u('k_sp')} 0 0/100% 100% no-repeat}
.ukC-xp span{position:absolute;inset:0;text-align:center;font:700 8px/10px 'Alegreya Sans';color:#fff;text-shadow:0 1px 1px #000}
.ukC h5{margin:4px 0 2px;display:flex;justify-content:space-between;align-items:center;background:${u('k_bolum')} 0 0/100% 100% no-repeat;padding:7px 12px;font:700 11px 'Alegreya Sans';letter-spacing:.14em;color:#e8dcc0}
.ukC h5 span{font-weight:600;letter-spacing:.02em;color:#a89070}.ukC h5 span.on{color:#9fe870;text-shadow:0 0 8px #9fe87088;animation:ukNab 1.4s ease-in-out infinite}
.ukC-g{display:grid;grid-template-columns:1fr 1fr;gap:6px 14px}.ukC-g>div{display:flex;flex-direction:column;gap:5px}
.ukC .r{display:flex;align-items:center;gap:6px}.ukC .r span{flex:1;font:700 11px 'Alegreya Sans';letter-spacing:.08em;color:#c8b48e}
.ukC .r b{min-width:62px;padding:3px 8px;text-align:right;background:#0c0806;border:1px solid #4a3620;box-shadow:inset 0 0 6px #000;color:#f2e2bc;font-weight:700}
.ukC .r b small{color:#8fe070;margin-left:3px;font-size:10px}
.ukC .ukP{width:22px;height:22px;padding:0;border:0;cursor:pointer;background:${u('k_mb_n')} center/100% 100% no-repeat;color:#ffe6a8;font:800 14px/1 Arial}
.ukC .ukP:hover:not(:disabled){background-image:${u('k_mb_h')};filter:drop-shadow(0 0 5px #ffd06a)}.ukC .ukP:disabled{opacity:.35;cursor:default}
.ukC-g2{display:grid;grid-template-columns:1fr 1fr;gap:5px 14px}.ukC-g2 .r span{font-size:11px;letter-spacing:.02em}.ukC-g2 .r b{min-width:54px}
.ukC-du{display:grid;grid-template-columns:repeat(4,1fr);gap:6px}
.ukC-du button{display:flex;flex-direction:column;align-items:center;gap:2px;padding:7px 2px;border:0;cursor:pointer;background:${u('k_yuva2')} center/100% 100% no-repeat;color:#e6d6b4}
.ukC-du button b{font-size:22px;transition:transform .15s}.ukC-du button small{font-size:10px;color:#b8a27e}
.ukC-du button:hover{background-image:${u('k_yuva5')}}.ukC-du button:hover b{transform:scale(1.25) rotate(-6deg)}
.ukC-tab{display:grid;grid-template-columns:repeat(4,1fr);gap:3px;margin-top:4px}
.ukC-tab button{height:30px;border:0;cursor:pointer;background:${u('k_btn_n')} 0 0/100% 100% no-repeat;font:700 10.5px 'Alegreya Sans';letter-spacing:.1em;color:#a89070}
.ukC-tab button:hover{background-image:${u('k_btn_h')};color:#e8d2a8}
.ukC-tab button.on{background:${u('k_sekme_a')} 0 0/100% 100% no-repeat,#3a0e08;color:#ff8a6a;text-shadow:0 0 8px #ff5a3a88;box-shadow:inset 0 0 0 1px #8a2a18}
/* ---------- canlılık ---------- */
@keyframes ukAc{from{opacity:0;transform:translateY(10px) scale(.97)}to{opacity:1}}
@keyframes ukParla{0%{background-position:-160% 0}60%,100%{background-position:260% 0}}
@keyframes ukNab{50%{opacity:.55}}
@keyframes ukCan{50%{box-shadow:0 0 0 1px #ff3a2a,0 0 12px #ff2a1a}}
@keyframes ukTop{0%,100%{filter:drop-shadow(0 0 2px #ffd85a88)}50%{filter:drop-shadow(0 0 9px #ffe27a)}}
@keyframes ukSv{0%{transform:scale(1);filter:brightness(1)}30%{transform:scale(1.25);filter:brightness(2.2) drop-shadow(0 0 14px #fff2a0)}100%{transform:scale(1);filter:brightness(1)}}
${H}.panel:not([hidden]),${H}.modal:not([hidden]) .mbox{animation:ukAc .24s ease-out}
${H}.panel>header,${H}.mbox>header{overflow:hidden}
${H}.panel>header::after,${H}.mbox>header::after{content:""!important;display:block!important;position:absolute!important;inset:0!important;left:0!important;right:0!important;bottom:0!important;height:auto!important;opacity:1!important;
  background:linear-gradient(105deg,transparent 35%,#ffffff40 50%,transparent 65%) 0 0/60% 100% no-repeat!important;animation:ukParla 5.5s ease-in-out infinite!important;pointer-events:none!important;mix-blend-mode:screen}
${H}.btn,${H}.mbtn,${H}.blbtn{transition:filter .15s,transform .1s!important}
${H}.btn:hover,${H}.mbtn:hover,${H}.blbtn:hover{filter:brightness(1.18) drop-shadow(0 0 6px #ffcf6a66)!important}
${H}.btn:active,${H}.mbtn:active,${H}.blbtn:active{transform:translateY(1px)!important}
${H}.slot{transition:transform .12s,box-shadow .15s!important}
${H}.slot:hover{transform:translateY(-1px) scale(1.04)!important;box-shadow:0 0 10px #ffcf6a55!important;z-index:2}
${H}#menu button{transition:transform .12s,filter .15s!important}
${H}#menu button:hover{transform:translateY(-3px)!important;filter:brightness(1.25) drop-shadow(0 4px 6px #000) drop-shadow(0 0 6px #ffb05a88)!important}
html.uik #ukCer .b i::after{content:"";position:absolute;inset:0;background:linear-gradient(100deg,transparent 30%,#ffffff66 50%,transparent 70%) 0 0/50% 100% no-repeat;animation:ukParla 3.2s ease-in-out infinite}
html.uik #ukCer.dusuk .b1{animation:ukCan .9s ease-in-out infinite}
html.uik #ukToplar .t.dolu{animation:ukTop 2.4s ease-in-out infinite}
html.uik #ukToplar.sv .t{animation:ukSv .9s ease-out}
html.uik #ukBar::after{content:"";position:absolute;left:0;right:0;top:0;height:2px;background:linear-gradient(90deg,transparent,#f2c66a 50%,transparent) 0 0/40% 100% no-repeat;animation:ukParla 7s linear infinite;opacity:.7}
${H}.mini .mapwrap{overflow:visible!important}
${H}.mini::before{opacity:0!important}
${H}.mini .mapwrap::after{inset:-16%!important;filter:drop-shadow(0 3px 6px #000c)}
`;document.head.appendChild(st);}
// canlılık: düşük can nabzı, dolu toplar, seviye atlama parlaması
setInterval(()=>{try{if(CFG.uiTema!=='kahve'||typeof state==='undefined'||state!=='play'||!P)return;const cer=document.getElementById('ukCer');if(!cer)return;
  cer.classList.toggle('dusuk',P.hp/Math.max(1,S.maxHp)<.3);const ts=document.querySelectorAll('#ukToplar .t');const need=expNeed(P.lvl),ex=Math.max(0,Math.min(1,P.exp/Math.max(1,need)));
  ts.forEach((t,i)=>t.classList.toggle('dolu',ex*4-i>=1));
  if(UT.svl!=null&&P.lvl>UT.svl){const tp=document.getElementById('ukToplar');tp.classList.remove('sv');void tp.offsetWidth;tp.classList.add('sv');setTimeout(()=>tp.classList.remove('sv'),1000);}UT.svl=P.lvl;}catch(e){}},300);
document.addEventListener('click',e=>{if(e.target.closest('[data-uitema]'))setTimeout(()=>{try{renderChar();}catch(_){}},0);});

// ================= UT1 v10.78: GÖREV ÇUBUĞU v2 — temiz yuvalar, renkli menü taşları =================
{const u=UT.u,H='html.uik body:not(#_u1):not(#_u2):not(#_u3) ';const st=document.createElement('style');st.textContent=`
${H}#hotbar{gap:3px!important;align-items:center!important;bottom:9px!important}
${H}#hotbar .slot{position:relative!important;width:40px!important;height:40px!important;padding:0!important;overflow:visible!important;
  background:radial-gradient(circle at 50% 35%,#2a1f16,#0c0806 75%)!important;border:0!important;border-radius:6px!important;box-shadow:inset 0 0 6px #000,0 2px 4px #000c!important}
${H}#hotbar .slot>img{position:absolute!important;inset:3px!important;width:34px!important;height:34px!important;border-radius:4px!important;object-fit:cover!important;margin:0!important;z-index:1}
${H}#hotbar .slot::after{content:""!important;display:block!important;position:absolute!important;inset:-2px!important;background:${u('k_cer2')} center/100% 100% no-repeat!important;z-index:2!important;pointer-events:none!important;opacity:1!important;border:0!important;box-shadow:none!important}
${H}#hotbar .slot[data-hot^="s"]::after{background-image:${u('k_cer5')}!important}
${H}#hotbar .slot::before{display:none!important}
${H}#hotbar .slot.off>img{filter:grayscale(.85) brightness(.45)!important}
${H}#hotbar .slot .key{position:absolute!important;left:-4px!important;top:-6px!important;right:auto!important;bottom:auto!important;z-index:4!important;min-width:15px!important;height:15px!important;padding:0 3px!important;
  display:flex!important;align-items:center!important;justify-content:center!important;border-radius:8px!important;background:radial-gradient(circle at 50% 30%,#5a3a1a,#1a0f06)!important;border:1px solid #d8aa5c!important;
  font:700 9px/1 'Alegreya Sans',sans-serif!important;color:#ffe6a8!important;box-shadow:0 1px 3px #000!important;text-shadow:none!important}
${H}#hotbar .slot .lv{position:absolute!important;right:2px!important;bottom:1px!important;left:auto!important;top:auto!important;z-index:4!important;font:800 10px/1 'Alegreya Sans',sans-serif!important;color:#ffd77a!important;
  text-shadow:0 0 3px #000,0 1px 1px #000!important;background:none!important;border:0!important;padding:0!important}
${H}#hotbar .slot.off .lv{display:none!important}
${H}#hotbar .slot .cnt{position:absolute!important;right:2px!important;bottom:1px!important;z-index:4!important;font:800 10px/1 'Alegreya Sans'!important;color:#fff!important;text-shadow:0 0 3px #000,0 1px 1px #000!important;background:none!important}
${H}#hotbar .slot .cd{position:absolute!important;inset:3px!important;z-index:3!important;border-radius:4px!important}
${H}#hotbar .sep{display:block!important;width:2px!important;height:30px!important;margin:0 7px!important;background:linear-gradient(180deg,transparent,#d8aa5c,transparent)!important;opacity:.7;border:0!important}
${H}#hotbar .slot:not(.off):not(.cdOn)[data-hot^="s"]>img{animation:ukHazir 2.6s ease-in-out infinite}
${H}#hotbar .slot.ukBas{transform:translateY(2px) scale(.94)!important}
${H}#hotbar .slot.ukBas::after{filter:brightness(1.9) drop-shadow(0 0 8px #ffd06a)!important}
${H}#hotbar .slot:hover{transform:translateY(-2px)!important}
@media (max-width:1440px){${H}#hotbar .slot{width:36px!important;height:36px!important}${H}#hotbar .slot>img{width:30px!important;height:30px!important}${H}#hotbar .sep{margin:0 4px!important}${H}#menu>button{width:32px!important;height:32px!important;border-radius:7px!important}${H}#menu>button svg{width:18px!important;height:18px!important}${H}#menu{gap:3px!important}${H}#hotbar{left:calc(50% - 30px)!important}}
@keyframes ukHazir{0%,100%{filter:none}50%{filter:brightness(1.18) saturate(1.15)}}
/* menü taşları: her biri kendi renginde */
${H}#menu{gap:5px!important;bottom:10px!important;right:12px!important}
${H}#menu>button{--mc:#b07a3a;position:relative!important;width:38px!important;height:38px!important;padding:0!important;display:grid!important;place-items:center!important;border-radius:9px!important;
  background:radial-gradient(circle at 50% 28%,color-mix(in srgb,var(--mc) 70%,#fff 10%) 0%,color-mix(in srgb,var(--mc) 55%,#000) 48%,color-mix(in srgb,var(--mc) 25%,#000) 100%)!important;
  border:1px solid #d8aa5c!important;box-shadow:inset 0 1px 0 #ffffff55,inset 0 -3px 6px #0009,0 0 0 1px #000,0 3px 6px #000b!important;transition:transform .14s,box-shadow .2s,filter .2s!important}
${H}#menu>button::before{content:""!important;display:block!important;position:absolute!important;left:4px!important;right:4px!important;top:3px!important;height:40%!important;border-radius:6px 6px 40% 40%!important;background:linear-gradient(180deg,#ffffff40,transparent)!important;pointer-events:none!important;opacity:1!important}
${H}#menu>button svg,${H}#menu>button img{width:21px!important;height:21px!important;filter:drop-shadow(0 1px 1px #000)!important;position:relative;z-index:1}
${H}#menu>button svg *{fill:#fff4dc!important;stroke:none!important}
${H}#menu>button:hover{transform:translateY(-4px)!important;box-shadow:inset 0 1px 0 #ffffff66,inset 0 -3px 6px #0009,0 0 0 1px #000,0 6px 10px #000c,0 0 14px var(--mc)!important;filter:brightness(1.15)!important}
${H}#menu>button.on,${H}#menu>button.ukAcik{box-shadow:inset 0 1px 0 #ffffff66,0 0 0 1px #000,0 0 0 2px var(--mc),0 0 16px var(--mc)!important;animation:ukTas 2.2s ease-in-out infinite}
@keyframes ukTas{50%{filter:brightness(1.22)}}
${H}#menu>button[data-open="char"]{--mc:#c0392b}${H}#menu>button[data-open="inv"]{--mc:#c07a2a}${H}#menu>button[data-open="skill"]{--mc:#8e5cd8}
${H}#menu>button[data-open="quest"]{--mc:#d4a017}${H}#menu>button[data-open="social"]{--mc:#2a9d8f}${H}#menu>button[data-act="map"]{--mc:#4f9d3a}
${H}#menu>button[data-act="mount"]{--mc:#a0522d}${H}#menu>button[data-act="chat"]{--mc:#3a86c8}${H}#menu>button[data-act="help"]{--mc:#1fb5c9}
${H}#menu>button[data-act="pause"],${H}#menu>button[data-act="settings"]{--mc:#6f7c8c}
${H}#menu>button .badge,${H}#menu>button [class*="badge"],${H}#menu>button>b,${H}#menu>button>i{z-index:3!important}
`;document.head.appendChild(st);}
// tuşa basınca yuva ışıması; açık pencerenin taşı parlar
addEventListener('keydown',e=>{if(CFG.uiTema!=='kahve'||typeof state==='undefined'||state!=='play')return;if(document.activeElement&&/INPUT|TEXTAREA/.test(document.activeElement.tagName))return;
  const m={Digit1:'s0',Digit2:'s1',Digit3:'s2',Digit4:'s3',KeyQ:'red',KeyE:'blue',F1:'f0',F2:'f1',F3:'f2',F4:'f3'}[e.code];if(!m)return;
  const s=document.querySelector(`#hotbar .slot[data-hot="${m}"]`)||[...document.querySelectorAll('#hotbar .slot')][['s0','s1','s2','s3','red','blue','f0','f1','f2','f3'].indexOf(m)];
  if(s){s.classList.add('ukBas');setTimeout(()=>s.classList.remove('ukBas'),140);}},true);
setInterval(()=>{try{if(CFG.uiTema!=='kahve')return;const map={char:'p-char',inv:'p-inv',skill:'p-skill',quest:'p-quest',social:'p-social'};
  document.querySelectorAll('#menu>button[data-open]').forEach(b=>{const p=document.getElementById(map[b.dataset.open]);b.classList.toggle('ukAcik',!!(p&&!p.hidden));});
  document.querySelectorAll('#hotbar .slot').forEach(s=>{const c=s.querySelector('.cd');s.classList.toggle('cdOn',!!(c&&c.textContent.trim()));});}catch(e){}},250);

// ================= UT1 v10.79: KAHVERENGİ TEMA — MODERN UYARLAMA =================
// Setin renkleri ve süsleri korunur ama modern bir dille: yarı saydam buzlu deri pencereler, ince altın kenar, süsler
// yalnızca köşelerde; başlıklar şerit yerine altın yazı + ince çizgi; yuvarlak köşeli düğme / yuva / kutular;
// alt çubuk ekranın ortasında yüzen cam bir panel (üstte ince tecrübe çizgisi, solda seviye ve ince çubuklar).
{const u=UT.u,H='html.uik body:not(#_u1):not(#_u2):not(#_u3) ';const st=document.createElement('style');st.id='ut1modern';st.textContent=`
:root{--ukG:#d8aa5c;--ukG2:#f3d58e;--ukY:#7fae3e;--ukW:min(1180px,98vw)}
/* pencereler */
${H}.panel,${H}.mbox,${H}#kvW .kvb,${H}#blP .bx,${H}#pzP{background:linear-gradient(180deg,rgba(34,25,18,.90),rgba(14,10,7,.94)),${u('k_doku')} 0 0/170px 200px repeat!important;
  backdrop-filter:blur(8px) saturate(1.1)!important;border-radius:12px!important;border:0!important;
  box-shadow:0 0 0 1px rgba(216,170,92,.55),0 0 0 4px rgba(8,6,4,.55),0 26px 70px rgba(0,0,0,.72),inset 0 1px 0 rgba(255,230,170,.10)!important}
${H}.panel::after,${H}.mbox::after,${H}#pzP::after,${H}#kvW .kvb::after,${H}#blP .bx::after,html.uik body:not(#_u1):not(#_u2):not(#_u3) #p-inv::after,html.uik body:not(#_u1):not(#_u2):not(#_u3) #p-char::after{
  inset:-7px!important;border-width:15px!important;border-image:${u('k_cerceve')} 40 / 15px stretch!important;filter:drop-shadow(0 2px 3px #000a)!important;
  -webkit-mask:linear-gradient(#000 0 0) top left/46px 46px no-repeat,linear-gradient(#000 0 0) top right/46px 46px no-repeat,linear-gradient(#000 0 0) bottom left/46px 46px no-repeat,linear-gradient(#000 0 0) bottom right/46px 46px no-repeat!important;
  mask:linear-gradient(#000 0 0) top left/46px 46px no-repeat,linear-gradient(#000 0 0) top right/46px 46px no-repeat,linear-gradient(#000 0 0) bottom left/46px 46px no-repeat,linear-gradient(#000 0 0) bottom right/46px 46px no-repeat!important}
${H}.panel::after,${H}.mbox::after,${H}#pzP::after,${H}#kvW .kvb::after,${H}#blP .bx::after,html.uik body:not(#_u1):not(#_u2):not(#_u3) #p-inv::after,html.uik body:not(#_u1):not(#_u2):not(#_u3) #p-char::after,html.uik body:not(#_u1):not(#_u2):not(#_u3) #p-skill::after,html.uik body:not(#_u1):not(#_u2):not(#_u3) #p-quest::after,html.uik body:not(#_u1):not(#_u2):not(#_u3) #p-smith::after,html.uik body:not(#_u1):not(#_u2):not(#_u3) #p-shop::after,html.uik body:not(#_u1):not(#_u2):not(#_u3) #p-social::after,html.uik body:not(#_u1):not(#_u2):not(#_u3) #p-npc::after{display:none!important}
${H}.panel>header,${H}.mbox>header,${H}.modal .mbox>header,${H}#pzP>.pzh,${H}#kvW header,${H}#blP header{background:linear-gradient(180deg,rgba(255,220,150,.06),transparent)!important;margin:0!important;border-radius:12px 12px 0 0!important;
  box-shadow:inset 0 -1px 0 rgba(216,170,92,.35)!important;position:relative}
${H}.panel>header::before,${H}.mbox>header::before{content:""!important;display:block!important;position:absolute!important;left:12%!important;right:12%!important;bottom:-1px!important;top:auto!important;height:1px!important;width:auto!important;
  background:linear-gradient(90deg,transparent,var(--ukG2),transparent)!important;opacity:.9!important}
${H}.panel>header span,${H}.mbox>header span,${H}.mbox>header h2,${H}#kvW header b,${H}#blP header b{background:linear-gradient(180deg,#fff8e4,#f0cf86 60%,#c8923e)!important;-webkit-background-clip:text!important;background-clip:text!important;
  -webkit-text-fill-color:transparent!important;color:transparent!important;text-shadow:none!important;filter:drop-shadow(0 1px 2px #000)!important;letter-spacing:.09em!important}
${H}.panel>header .x,${H}.mbox>header .x,${H}#pzP .pzx,${H}#kvW header .x,${H}#blP header [data-blp="x"]{background:radial-gradient(circle at 50% 35%,#4a1d14,#1c0a06)!important;border:1px solid rgba(216,170,92,.6)!important;border-radius:50%!important;
  width:26px!important;height:26px!important;min-width:26px!important;font-size:0!important}
${H}.panel>header .x::before,${H}.mbox>header .x::before,${H}#kvW header .x::before{content:"✕"!important;position:absolute!important;inset:0!important;display:grid!important;place-items:center!important;font:700 12px/1 Arial!important;color:#ffd9b0!important;-webkit-text-fill-color:#ffd9b0!important}
${H}.panel>header .x:hover,${H}.mbox>header .x:hover{background:radial-gradient(circle at 50% 35%,#8a2a18,#3a0e08)!important;box-shadow:0 0 10px #ff6a3a88!important;filter:none!important}
/* düğmeler */
${H}.btn,${H}.mbtn,${H}.blbtn,${H}#kvW header button:not(.x),${H}#kvTur button{background:linear-gradient(180deg,#4a3524,#261a10)!important;border:1px solid rgba(216,170,92,.5)!important;border-radius:7px!important;
  box-shadow:inset 0 1px 0 rgba(255,230,170,.14),0 2px 6px rgba(0,0,0,.5)!important;color:#f3e2bf!important}
${H}.btn:hover,${H}.mbtn:hover,${H}.blbtn:hover,${H}#kvTur button:hover{background:linear-gradient(180deg,#5c4330,#32221a)!important;border-color:var(--ukG2)!important;filter:none!important;box-shadow:inset 0 1px 0 rgba(255,230,170,.2),0 0 12px rgba(243,213,142,.25)!important}
${H}.btn:active,${H}.mbtn:active,${H}.blbtn:active{background:linear-gradient(180deg,#241810,#3a2a1c)!important}
${H}.btn.pri,${H}.mbtn.pri,${H}.blbtn.pri,${H}#kvTur button.pri{background:linear-gradient(180deg,#86b84a,#4d7a22 55%,#36581a)!important;border:1px solid #c8e88a!important;color:#fbffe8!important;text-shadow:0 1px 2px #1a2a08!important;padding-top:inherit!important;padding-bottom:inherit!important}
${H}.btn.pri:hover,${H}.mbtn.pri:hover,${H}.blbtn.pri:hover{background:linear-gradient(180deg,#9ccc5c,#5a8a2a 55%,#3e641e)!important;box-shadow:0 0 14px rgba(160,220,90,.35)!important}
/* yuvalar */
${H}.slot{background:radial-gradient(circle at 50% 30%,#2a2018,#0d0907 78%)!important;border-radius:7px!important;box-shadow:inset 0 0 0 1px rgba(216,170,92,.28),inset 0 2px 7px #000!important}
${H}.slot:hover,${H}.slot.sel,${H}.slot.on{background-image:radial-gradient(circle at 50% 30%,#3a2c1e,#120c08 78%)!important;box-shadow:inset 0 0 0 1px var(--ukG2),0 0 10px rgba(243,213,142,.35)!important}
${H}.invgrid,${H}.eqgrid{background:rgba(6,4,3,.55)!important;border:1px solid rgba(216,170,92,.18)!important;border-radius:9px!important;box-shadow:inset 0 0 16px #000!important}
/* bölüm başlıkları */
${H}.c10-sec,${H}.eqv-h,${H}#kvW article h3,${H}#blP h4,.uik .ukC h5{background:none!important;border:0!important;border-bottom:1px solid rgba(216,170,92,.3)!important;border-radius:0!important;padding:4px 2px 6px!important;
  font:700 11px 'Alegreya Sans',sans-serif!important;letter-spacing:.16em!important;text-transform:uppercase;color:var(--ukG2)!important;-webkit-text-fill-color:var(--ukG2)!important}
/* kutular, kaydırma */
${H}input[type=text],${H}input[type=search],${H}input[type=password],${H}input:not([type]),${H}textarea,${H}select{background:rgba(8,6,4,.75)!important;border:1px solid rgba(216,170,92,.35)!important;border-radius:7px!important}
${H}input:focus,${H}textarea:focus{border-color:var(--ukG2)!important;box-shadow:0 0 0 3px rgba(243,213,142,.15)!important;outline:0!important}
${H}*::-webkit-scrollbar{width:7px;height:7px}${H}*::-webkit-scrollbar-track{background:transparent}${H}*::-webkit-scrollbar-thumb{background:linear-gradient(180deg,#e8c070,#9a6a2a);border-radius:4px}
/* ipucu / uyarı kutuları */
${H}.tip>div,${H}#tip>div,${H}#blKilit,${H}#kvTur{border:0!important;border-image:none!important;border-radius:10px!important;background:linear-gradient(180deg,rgba(32,24,17,.96),rgba(14,10,7,.97))!important;box-shadow:0 0 0 1px rgba(216,170,92,.5),0 14px 40px #000c!important;backdrop-filter:blur(6px)}
/* çanta */
${H}#p-inv .bagtab{background:rgba(8,6,4,.6)!important;border:1px solid rgba(216,170,92,.3)!important;border-radius:999px!important;height:24px!important;line-height:22px!important;filter:none!important;color:#c8b08a!important}
${H}#p-inv .bagtab.on{background:linear-gradient(180deg,#86b84a,#4d7a22)!important;border-color:#c8e88a!important;color:#fbffe8!important;filter:none!important;box-shadow:0 0 10px rgba(160,220,90,.3)!important}
${H}#p-inv .ukYang{background:linear-gradient(180deg,rgba(40,28,14,.9),rgba(16,11,6,.95))!important;border:1px solid rgba(216,170,92,.45);border-radius:999px;width:230px;padding:0 14px 0 40px}
${H}#p-inv .ukYang::before{left:4px!important;top:2px!important;width:28px!important;height:28px!important}
/* karakter penceresi */
.uik .ukC-av{background:radial-gradient(circle at 50% 30%,#3a2a1a,#120c08)!important;border-radius:14px;box-shadow:0 0 0 1px var(--ukG),0 0 0 4px rgba(8,6,4,.6),0 6px 18px #000a}
.uik .ukC-av>*:not(em){border-radius:10px!important}
.uik .ukC-av em{border-radius:999px!important;background:linear-gradient(180deg,#86b84a,#3e641e)!important;border-color:#c8e88a!important;color:#fbffe8!important}
.uik .ukC-nm{background:none!important;padding:0 0 2px!important;font-size:19px!important;background-image:linear-gradient(180deg,#fff8e4,#f0cf86 60%,#c8923e)!important;-webkit-background-clip:text!important;background-clip:text;-webkit-text-fill-color:transparent;text-shadow:none!important;filter:drop-shadow(0 1px 2px #000)}
.uik .ukC-cl{background:none!important;padding:0!important;color:#b8a27e!important}
.uik .ukC .r b{border-radius:6px!important;border-color:rgba(216,170,92,.3)!important;background:rgba(6,4,3,.6)!important}
.uik .ukC .ukP{border-radius:6px!important;background:linear-gradient(180deg,#86b84a,#3e641e)!important;border:1px solid #c8e88a!important;color:#fbffe8!important}
.uik .ukC-tab button{background:rgba(8,6,4,.6)!important;border:1px solid rgba(216,170,92,.25)!important;border-radius:8px!important}
.uik .ukC-tab button.on{background:linear-gradient(180deg,#86b84a,#4d7a22)!important;border-color:#c8e88a!important;color:#fbffe8!important;text-shadow:0 1px 2px #1a2a08!important;box-shadow:0 0 12px rgba(160,220,90,.3)!important}
.uik .ukC-du button{background:rgba(8,6,4,.6)!important;border:1px solid rgba(216,170,92,.22)!important;border-radius:10px!important}
.uik .ukC-du button:hover{border-color:var(--ukG2)!important;box-shadow:0 0 12px rgba(243,213,142,.25)}
/* ---------- yüzen alt panel ---------- */
html.uik #ukBar{left:50%!important;right:auto!important;transform:translateX(-50%);width:var(--ukW);bottom:8px!important;height:64px!important;border-radius:18px;
  background:linear-gradient(180deg,rgba(36,26,18,.86),rgba(12,9,6,.92))!important;backdrop-filter:blur(10px) saturate(1.15);
  box-shadow:0 0 0 1px rgba(216,170,92,.5),0 0 0 4px rgba(8,6,4,.45),0 18px 40px rgba(0,0,0,.6),inset 0 1px 0 rgba(255,230,170,.12)!important;overflow:hidden}
html.uik #ukBar::after{top:auto!important;bottom:0!important;height:1px!important}
html.uik #ukExp{position:absolute;left:0;right:0;top:0;height:3px;background:rgba(0,0,0,.5)}
html.uik #ukExp i{position:absolute;left:0;top:0;bottom:0;background:linear-gradient(90deg,#c8923e,#f3d58e);box-shadow:0 0 8px #f3d58e;transition:width .3s}
html.uik #ukSol{left:calc(50% - var(--ukW)/2 + 12px)!important;bottom:8px!important;height:64px!important}
html.uik #ukCer{width:176px!important;height:46px!important;background:none!important;padding-left:44px;box-sizing:border-box}
html.uik #ukCer .lv{left:0!important;right:auto!important;top:5px!important;width:38px;height:38px;border-radius:50%;display:grid;place-items:center;background:radial-gradient(circle at 50% 30%,#5a3a1a,#1a0f06);
  box-shadow:0 0 0 1px var(--ukG),0 0 10px rgba(243,213,142,.25);font:700 13px/1 'Cinzel',serif!important;color:#ffe6a8!important;letter-spacing:0!important}
html.uik #ukCer .b{left:46px!important;width:126px!important;height:7px!important;border-radius:4px!important;background:rgba(0,0,0,.6)!important;box-shadow:inset 0 0 0 1px rgba(216,170,92,.25)!important}
html.uik #ukCer .b i{background-size:126px 7px!important;border-radius:4px}
html.uik #ukCer .b1{top:9px!important}html.uik #ukCer .b2{top:20px!important}html.uik #ukCer .b3{top:31px!important}
html.uik #ukCer .hpN{position:absolute;left:46px;width:126px;top:-3px;font:700 9px 'Alegreya Sans';color:#e8d6b0;text-align:right;text-shadow:0 1px 2px #000}
html.uik #ukToplar{margin-left:6px!important}
html.uik #ukToplar .t{width:30px!important;height:30px!important;margin-left:-2px!important}
html.uik #ukToplar .t i{background-size:100% 30px!important}
${H}#hotbar{left:calc(50% - var(--ukW)/2 + 318px)!important;transform:none!important;bottom:20px!important}
${H}#hotbar .slot{width:42px!important;height:42px!important;border-radius:9px!important;background:radial-gradient(circle at 50% 30%,#2a2018,#0b0806 78%)!important;box-shadow:inset 0 0 0 1px rgba(216,170,92,.32),inset 0 2px 8px #000,0 2px 6px rgba(0,0,0,.5)!important}
${H}#hotbar .slot[data-hot^="s"]{box-shadow:inset 0 0 0 1px rgba(243,213,142,.7),inset 0 2px 8px #000,0 0 10px rgba(243,213,142,.15)!important}
${H}#hotbar .slot::after{display:none!important}
${H}#hotbar .slot>img{inset:4px!important;width:34px!important;height:34px!important;border-radius:6px!important}
${H}#hotbar .slot .key{top:-7px!important;left:-5px!important}
${H}#hotbar .sep{height:34px!important;margin:0 6px!important}
${H}#menu{right:calc(50% - var(--ukW)/2 + 12px)!important;bottom:21px!important}
${H}#menu>button{width:36px!important;height:36px!important;border-radius:10px!important;border-color:rgba(255,230,170,.55)!important}
@media (max-width:1240px){html.uik body .dock,html.uik #ukSol{zoom:.86}}
@media (max-width:1060px){html.uik body .dock,html.uik #ukSol{zoom:.74}}
`;document.head.appendChild(st);}
// tecrübe çizgisi ve can sayısı
setInterval(()=>{try{if(CFG.uiTema!=='kahve'||typeof state==='undefined'||state!=='play'||!P)return;const bar=document.getElementById('ukBar');if(!bar)return;
  const key=[P.lvl,P.exp,Math.round(P.hp),Math.round(S.maxHp)].join('/');
  if(bar.dataset.kentHp===key)return;
  bar.dataset.kentHp=key;
  let x=document.getElementById('ukExp');if(!x){x=document.createElement('div');x.id='ukExp';x.innerHTML='<i></i>';bar.appendChild(x);}
  const need=expNeed(P.lvl);x.firstChild.style.width=Math.max(0,Math.min(100,P.exp/Math.max(1,need)*100))+'%';
  const cer=document.getElementById('ukCer');if(cer){const lv=cer.querySelector('.lv');if(lv)lv.textContent=P.lvl;let n=cer.querySelector('.hpN');if(!n){n=document.createElement('div');n.className='hpN';cer.appendChild(n);}
    n.textContent=`${Math.round(P.hp)} / ${Math.round(S.maxHp)}`;}}catch(e){}},200);

// ================= UT1 v10.79b: ALT MENÜ — PAKETİN GÖREV ÇUBUĞU DÜĞMELERİ =================
// Setteki "Taskbar button R" düğmesinin birebir çerçevesi (altın kenar, koyu iç hat, iki tonlu deri dolgu) ve
// setin bronz-krem kabartma ikon stili. Renkli taşlar kaldırıldı.
{const u=UT.u,H='html.uik body:not(#_u1):not(#_u2):not(#_u3) ';const st=document.createElement('style');st.id='ut1menu';
const ic={char:'char',inv:'inv',skill:'skill',quest:'quest',social:'social'},ia={map:'map',mount:'mount',chat:'chat',help:'help',pause:'pause',settings:'pause'};
let c='';for(const k in ic)c+=`${H}#menu>button[data-open="${k}"]::after{background-image:${u('m_'+ic[k])}!important}`;for(const k in ia)c+=`${H}#menu>button[data-act="${k}"]::after{background-image:${u('m_'+ia[k])}!important}`;
st.textContent=c+`
${H}#menu{gap:4px!important}
${H}#menu>button{--mc:transparent;width:36px!important;height:36px!important;border-radius:0!important;padding:0!important;animation:none!important;
  background:linear-gradient(180deg,#352b25 0 50%,#25170f 50% 100%)!important;border:1px solid transparent!important;
  border-image:linear-gradient(180deg,#d5ab75,#867052 45%,#745b3a 55%,#d0a267) 1!important;
  box-shadow:inset 0 0 0 1px #161616,inset 0 0 0 2px #4c382c,0 3px 7px #000c!important;filter:none!important;transform:none!important;transition:filter .15s,transform .12s!important}
${H}#menu>button::before{display:none!important}
${H}#menu>button>svg,${H}#menu>button>img{opacity:0!important}
${H}#menu>button::after,${H}#menu>button.on::after,${H}#menu>button.ukAcik::after{content:""!important;display:block!important;position:absolute!important;inset:4px!important;top:4px!important;left:4px!important;right:4px!important;bottom:4px!important;width:auto!important;height:auto!important;transform:none!important;opacity:1!important;background-color:transparent!important;background-position:center!important;background-size:100% 100%!important;background-repeat:no-repeat!important;pointer-events:none;z-index:2!important;border:0!important}
${H}#menu>button>i.dot{display:none!important}${H}#menu>button>i.bdg,${H}#menu>button .badge{z-index:5!important}
${H}#menu>button:hover{transform:translateY(-2px)!important;filter:brightness(1.22)!important;box-shadow:inset 0 0 0 1px #161616,inset 0 0 0 2px #6a4c34,0 3px 7px #000c,0 0 12px rgba(243,200,120,.45)!important}
@media (max-width:1320px){${H}#menu>button{width:31px!important;height:31px!important}${H}#menu>button::after{top:3px!important;left:3px!important;right:3px!important;bottom:3px!important}${H}#hotbar .slot{width:36px!important;height:36px!important}${H}#hotbar .slot>img{width:28px!important;height:28px!important}${H}#hotbar .sep{margin:0 3px!important}}
${H}#menu>button:active{transform:translateY(1px)!important;filter:brightness(.9)!important}
${H}#menu>button.on,${H}#menu>button.ukAcik{background:linear-gradient(180deg,#4a201a 0 50%,#2a0a07 50% 100%)!important;
  border-image:linear-gradient(180deg,#ffe08a,#e0a640 50%,#ffd070) 1!important;box-shadow:inset 0 0 0 1px #161616,inset 0 0 0 2px #7a2a1e,0 0 12px rgba(255,190,90,.5)!important;animation:none!important}
`;document.head.appendChild(st);}
