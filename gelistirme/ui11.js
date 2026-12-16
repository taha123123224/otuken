// ================= UI11 v10.69: can/SP çubukları, alt konsol, simgeler (yalnız bilgisayar) =================
// • Can ve SP çubuklarında hasar izi (kaybedilen kısım önce sarı kalır, sonra erir), %10 çentikleri, parıltı geçişi,
//   can %30'un altına inince nabız gibi kırmızı uyarı, sağda yüzde.
// • Alt tecrübe çubuğu: akan altın parıltı, ucunda ışıyan nokta, "Sv. 26 · %19.6" etiketi.
// • Beceri/iksir yuvaları: yuvarlatılmış çift yaldızlı çerçeve, madalyon tuş rozeti, üzerine gelince yükselme ve ışıma.
// • Alt menü: el çizimi iki tonlu altın simgeler (miğfer, kese, kitap, tomar, yoldaşlar, harita, at, sohbet, soru, çark),
//   yuvarlak bronz madalyon düğmeler. • Can/SP küreleri: cam parlaması ve dövme halka.
const U11={on:!(/iPhone|iPad|iPod|Android|Mobile|Tablet/i.test(navigator.userAgent)||(navigator.platform==='MacIntel'&&navigator.maxTouchPoints>1)),tr:new Map()};
const U11_IC={
  char:'<path d="M12 2.6c-4.3 0-7.3 3.2-7.3 7.6v3.1c0 .9.4 1.7 1.1 2.2l1.3 1V20c0 .8.6 1.4 1.4 1.4h7c.8 0 1.4-.6 1.4-1.4v-3.5l1.3-1c.7-.5 1.1-1.3 1.1-2.2v-3.1c0-4.4-3-7.6-7.3-7.6z" class="a"/><path d="M7.3 10.6h9.4v2.2c0 .5-.3.9-.8 1.1l-2.1.8v-1.6h-3.6v1.6l-2.1-.8c-.5-.2-.8-.6-.8-1.1z" class="b"/><path d="M11.2 3.1h1.6v6.6h-1.6z" class="c"/>',
  inv:'<path d="M8.6 6.4c0-2 1.5-3.6 3.4-3.6s3.4 1.6 3.4 3.6" class="s"/><path d="M5.2 8.2c.2-1 1-1.7 2-1.7h9.6c1 0 1.8.7 2 1.7l1.6 10.4c.2 1.4-.9 2.7-2.3 2.7H5.9c-1.4 0-2.5-1.3-2.3-2.7z" class="a"/><path d="M4.6 11.4h14.8v2.2H4.6z" class="b"/><circle cx="12" cy="12.5" r="1.9" class="c"/>',
  skill:'<path d="M3 5.2c3-1.3 6.1-1.2 9 .7v15c-2.9-1.9-6-2-9-.7z" class="a"/><path d="M21 5.2c-3-1.3-6.1-1.2-9 .7v15c2.9-1.9 6-2 9-.7z" class="b"/><path d="M16.4 7.4l.8 1.8 1.9.2-1.4 1.3.4 1.9-1.7-1-1.7 1 .4-1.9-1.4-1.3 1.9-.2z" class="c"/>',
  quest:'<path d="M6.5 3.5h11c1.4 0 2.5 1.1 2.5 2.5v.8h-3v12.7c0 1.4-1.1 2.5-2.5 2.5H5.5c-1.4 0-2.5-1.1-2.5-2.5v-1.2h3z" class="a"/><path d="M6 3.5c-1.7 0-3 1.3-3 3v.3h3z" class="b"/><path d="M8.6 9h6.6v1.5H8.6zm0 3.2h6.6v1.5H8.6zm0 3.2h4.4v1.5H8.6z" class="c"/>',
  social:'<circle cx="8.4" cy="7.6" r="3.3" class="a"/><path d="M2.4 19.5c.3-4.1 2.8-6.4 6-6.4s5.7 2.3 6 6.4z" class="a"/><circle cx="16.4" cy="8.6" r="2.7" class="b"/><path d="M15.6 13.4c3.3-.4 5.7 1.6 6 5.3h-5.4c-.1-2-.3-3.6-.6-5.3z" class="b"/>',
  map:'<path d="M2.8 5.6l5.6-2 7.2 2 5.6-2v14.8l-5.6 2-7.2-2-5.6 2z" class="a"/><path d="M8.4 3.6v14.8l7.2 2V5.6z" class="b"/><path d="M12 7.2a2.6 2.6 0 0 1 2.6 2.6c0 1.9-2.6 4.6-2.6 4.6s-2.6-2.7-2.6-4.6A2.6 2.6 0 0 1 12 7.2z" class="c"/>',
  mount:'<path d="M12 3.2c-4.6 0-7.6 3.6-7.6 8.4 0 3.4 1.3 6.6 3 9.2h3.1c-1.7-2.6-3-5.6-3-9 0-3 1.8-5.3 4.5-5.3s4.5 2.3 4.5 5.3c0 3.4-1.3 6.4-3 9h3.1c1.7-2.6 3-5.8 3-9.2 0-4.8-3-8.4-7.6-8.4z" class="a"/><circle cx="6.4" cy="11.4" r=".9" class="c"/><circle cx="17.6" cy="11.4" r=".9" class="c"/><circle cx="7.4" cy="15.6" r=".9" class="c"/><circle cx="16.6" cy="15.6" r=".9" class="c"/><circle cx="8.6" cy="7.4" r=".9" class="c"/><circle cx="15.4" cy="7.4" r=".9" class="c"/>',
  chat:'<path d="M4.6 4h14.8c1 0 1.8.8 1.8 1.8v9.4c0 1-.8 1.8-1.8 1.8H10l-4.6 3.6V17h-.8c-1 0-1.8-.8-1.8-1.8V5.8c0-1 .8-1.8 1.8-1.8z" class="a"/><path d="M7.2 8.2h9.6v1.6H7.2zm0 3.2h6.4V13H7.2z" class="c"/>',
  help:'<circle cx="12" cy="12" r="9.2" class="a"/><circle cx="12" cy="12" r="6.6" class="b"/><path d="M9.4 9.6c.2-1.6 1.4-2.5 2.8-2.5 1.6 0 2.8 1 2.8 2.4 0 1.2-.7 1.8-1.5 2.3-.6.4-.9.7-.9 1.4v.5h-1.8v-.6c0-1.2.5-1.8 1.3-2.3.6-.4 1-.7 1-1.3 0-.6-.5-1-1.1-1-.7 0-1.1.4-1.2 1.1zm1.4 6.2h2v2h-2z" class="c"/>',
  pause:'<path d="M10.4 2.6h3.2l.5 2.6c.7.2 1.4.5 2 .9l2.2-1.5 2.3 2.3-1.5 2.2c.4.6.7 1.3.9 2l2.6.5v3.2l-2.6.5c-.2.7-.5 1.4-.9 2l1.5 2.2-2.3 2.3-2.2-1.5c-.6.4-1.3.7-2 .9l-.5 2.6h-3.2l-.5-2.6c-.7-.2-1.4-.5-2-.9l-2.2 1.5-2.3-2.3 1.5-2.2c-.4-.6-.7-1.3-.9-2l-2.6-.5v-3.2l2.6-.5c.2-.7.5-1.4.9-2L4.4 6.9l2.3-2.3 2.2 1.5c.6-.4 1.3-.7 2-.9z" class="a"/><circle cx="12" cy="12" r="4.2" class="b"/><circle cx="12" cy="12" r="2" class="c"/>'};
function u11Icons(){const nav=document.getElementById('menu');if(!nav||nav.dataset.u11)return;nav.dataset.u11=1;
  const map={char:'[data-open="char"]',inv:'[data-open="inv"]',skill:'[data-open="skill"]',quest:'[data-open="quest"]',social:'[data-open="social"]',map:'[data-act="map"]',mount:'[data-act="mount"]',chat:'[data-act="chat"]',help:'[data-act="help"]',pause:'[data-act="pause"]'};
  for(const k in map){const b=nav.querySelector(map[k]);if(!b)continue;const sv=b.querySelector('svg,img');if(!sv)continue;
    const n=document.createElementNS('http://www.w3.org/2000/svg','svg');n.setAttribute('viewBox','0 0 24 24');n.setAttribute('aria-hidden','true');n.classList.add('u11i');n.innerHTML=U11_IC[k];sv.replaceWith(n);}
  if(!document.getElementById('u11defs')){const d=document.createElement('div');d.id='u11defs';d.style.cssText='position:absolute;width:0;height:0;overflow:hidden';
    d.innerHTML='<svg width="0" height="0"><defs><linearGradient id="u11g1" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff2c4"/><stop offset=".45" stop-color="#e9b552"/><stop offset="1" stop-color="#8c5a16"/></linearGradient>'+
      '<linearGradient id="u11g2" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#5a3510"/><stop offset="1" stop-color="#1e1004"/></linearGradient>'+
      '<linearGradient id="u11g3" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffffff"/><stop offset="1" stop-color="#ffd98a"/></linearGradient></defs></svg>';document.body.appendChild(d);}}
// çubuklara hasar izi + yüzde (oyun ilk çocuğa genişlik, son çocuğa yazı yazar: eklenenler araya girer)
function u11Bars(){const pb=document.querySelectorAll('#hud .pbars .pb.hp,#hud .pbars .pb.sp,#tframe .bar.hp');
  for(const b of pb){const f=b.querySelector('i');if(!f)continue;let t=b.querySelector('.u11t');if(!t){t=document.createElement('b');t.className='u11t';f.after(t);const g=document.createElement('em');g.className='u11g';t.after(g);}
    const w=parseFloat(f.style.width)||0;let s=U11.tr.get(b);if(!s){s={w,t:0,shown:w};U11.tr.set(b,s);t.style.width=w+'%';}
    if(w<s.w-.05){s.t=performance.now();if(s.shown<s.w)s.shown=s.w;}else if(w>s.w){s.shown=w;}
    s.w=w;if(performance.now()-s.t>420&&s.shown>w){s.shown=Math.max(w,s.shown-Math.max(.6,(s.shown-w)*.12));}t.style.width=Math.max(w,s.shown)+'%';
    if(b.classList.contains('hp')&&b.closest('.pbars'))b.classList.toggle('u11low',w>0&&w<30);
    if(b.closest('.pbars')&&!b.classList.contains('ex')){let pc=b.querySelector('.u11p');if(!pc){pc=document.createElement('small');pc.className='u11p';const g=b.querySelector('.u11g');(g||f).after(pc);}pc.textContent=Math.round(w)+'%';}}
  const xb=document.querySelector('#hud .xpbar');if(xb){const i=xb.querySelector('i');let tip=xb.querySelector('.u11tip');if(!tip){tip=document.createElement('em');tip.className='u11tip';xb.appendChild(tip);}
    const w=i?(parseFloat(i.style.width)||0):0;tip.style.left='calc('+w+'% - 7px)';tip.style.opacity=w>0.5&&w<99.5?1:0;
    const lb=xb.querySelector('b');if(lb&&typeof P!=='undefined'&&P&&!/^Sv\./.test(lb.textContent))lb.textContent='Sv. '+P.lvl+' · '+lb.textContent;}}
if(U11.on){
  const st=document.createElement('style');st.id='u11css';const W='html:not(.mob) body ';st.textContent=`
/* ---------- can / SP / tecrübe çubukları ---------- */
${W}#hud .pb .u11t{position:absolute;left:0;top:0;bottom:0;z-index:0;border-radius:0 7px 7px 0;background:linear-gradient(180deg,#fff6c8,#f2c04c 50%,#a8701a);opacity:.9;transition:none}
${W}#hud .pb.sp .u11t{background:linear-gradient(180deg,#e6f4ff,#8cc4ff 50%,#3a6cb0)}
${W}#hud .pb i{z-index:1}
${W}#hud .pb::before{content:""!important;position:absolute!important;inset:0!important;z-index:2!important;pointer-events:none!important;
  background:repeating-linear-gradient(90deg,transparent 0 calc(10% - 1px),#00000066 calc(10% - 1px) 10%)!important;display:block!important}
${W}#hud .pb .u11g{position:absolute;top:0;bottom:0;left:-40%;width:28%;z-index:2;pointer-events:none;background:linear-gradient(100deg,transparent,#ffffff40 45%,#ffffff10 60%,transparent);animation:u11sweep 5.5s ease-in-out infinite}
${W}#hud .pb.sp .u11g{animation-delay:1.4s}
@keyframes u11sweep{0%,62%{left:-40%}100%{left:120%}}
${W}#hud .pb .u11p{position:absolute;right:7px;top:0;bottom:0;z-index:4;display:flex;align-items:center;font:800 8.5px/1 var(--body),sans-serif;color:#ffffffcc;text-shadow:0 1px 2px #000,0 0 3px #000;letter-spacing:.04em}
${W}#hud .pb span{inset:0 30px 0 12px!important}
${W}#hud .pb.hp.u11low{animation:u11low 1s ease-in-out infinite}
@keyframes u11low{0%,100%{box-shadow:0 0 0 1px #080503,0 0 0 2.5px #3d2c1b,0 0 0 3.5px #080503,inset 0 1px 3px #000f,0 4px 9px #000b}50%{box-shadow:0 0 0 1px #080503,0 0 0 2.5px #9a1a10,0 0 0 3.5px #080503,0 0 18px #ff2a1acc,0 4px 9px #000b}}
${W}#tframe .bar.hp{position:relative;overflow:hidden}
${W}#tframe .bar.hp .u11t{position:absolute;left:0;top:0;bottom:0;background:linear-gradient(180deg,#fff6c8,#f2c04c 50%,#a8701a);opacity:.85;z-index:0}
${W}#tframe .bar.hp i{position:relative;z-index:1}
${W}#tframe .bar.hp .u11g{display:none}
/* tecrübe */
${W}#hud .xpbar{height:13px!important}
${W}#hud .xpbar i{position:relative!important;overflow:hidden!important}
${W}#hud .xpbar i::after{content:"";position:absolute;inset:0;background:linear-gradient(100deg,transparent 0 30%,#fffbe080 45%,transparent 60%);background-size:220% 100%;animation:u11xp 3.2s linear infinite}
@keyframes u11xp{from{background-position:120% 0}to{background-position:-120% 0}}
${W}#hud .xpbar .u11tip{position:absolute;top:50%;width:14px;height:14px;margin-top:-7px;border-radius:50%;z-index:3;pointer-events:none;
  background:radial-gradient(circle,#ffffff 0,#fff1a8 30%,#f0b83a66 55%,transparent 72%);animation:u11tipP 1.6s ease-in-out infinite;transition:left .3s ease-out}
@keyframes u11tipP{0%,100%{transform:scale(.85);opacity:.8}50%{transform:scale(1.25);opacity:1}}
${W}#hud .xpbar b{z-index:4!important;font-size:10px!important}
/* ---------- beceri / iksir yuvaları ---------- */
${W}#hud .hotbar .slot,${W}#hud .hotbar .qs{border-radius:7px!important;border:1px solid #b88d4e!important;
  background:radial-gradient(ellipse at 50% 30%,#2e2218 0%,#140e09 62%,#0a0705 100%)!important;
  box-shadow:0 0 0 1px #000,0 0 0 2.5px #4a3520,0 0 0 3.5px #000,inset 0 0 0 1px #000,inset 0 1px 0 #ffeec433,inset 0 -6px 10px #0009,0 4px 10px #000c!important}
${W}#hud .hotbar .slot img{border-radius:5px!important}
${W}#hud .hotbar .slot::after{content:""!important;position:absolute!important;inset:1px!important;border-radius:6px!important;pointer-events:none!important;z-index:3!important;
  background:linear-gradient(180deg,#ffffff26 0%,transparent 38%)!important;display:block!important}
${W}#hud .hotbar .slot:hover{transform:translateY(-3px)!important;border-color:#ffd98a!important;
  box-shadow:0 0 0 1px #000,0 0 0 2.5px #8a6230,0 0 0 3.5px #000,0 0 18px #ffbf5a88,0 8px 16px #000c!important}
${W}#hud .hotbar .slot .key{left:-5px!important;top:-6px!important;min-width:16px!important;height:16px!important;padding:0 3px!important;border-radius:8px!important;display:flex!important;align-items:center!important;justify-content:center!important;
  background:radial-gradient(circle at 40% 30%,#4a3420,#140d07 70%)!important;border:1px solid #d8aa5c!important;box-shadow:0 0 0 1px #000,0 2px 4px #000c!important;
  font:800 9px/1 'Cinzel',serif!important;color:#ffe7ae!important;z-index:5!important}
${W}#hud .hotbar .slot .cd{border-radius:6px!important}
${W}#hud .hotbar .sep{width:3px!important;height:34px!important;margin:0 5px!important;border-radius:3px!important;
  background:linear-gradient(180deg,transparent,#e8bf72 30%,#ffe9b0 50%,#e8bf72 70%,transparent)!important;box-shadow:0 0 8px #e8b0505e!important;border:0!important}
/* ---------- alt menü: madalyon düğmeler ve yeni simgeler ---------- */
${W}#hud .dmenu{gap:5px!important;padding:5px 6px!important;border-radius:8px!important;background:linear-gradient(180deg,#0e0a07,#070504)!important;border:1px solid #6e5232!important}
${W}#hud .dmenu button{width:38px!important;height:34px!important;border-radius:8px!important;display:grid!important;place-items:center!important;
  background:radial-gradient(ellipse at 50% 28%,#3a2a1b 0%,#1a120c 60%,#0d0907 100%)!important;border:1px solid #a07a46!important;
  box-shadow:0 0 0 1px #000,inset 0 1px 0 #ffedc040,inset 0 -3px 6px #0008,0 3px 6px #000b!important}
${W}#hud .dmenu button .u11i{width:22px!important;height:22px!important;display:block!important;filter:drop-shadow(0 1px 1px #000) drop-shadow(0 0 2px #000a);transition:transform .15s,filter .15s}
${W}#hud .dmenu button .u11i .a{fill:url(#u11g1)}
${W}#hud .dmenu button .u11i .b{fill:url(#u11g2)}
${W}#hud .dmenu button .u11i .c{fill:url(#u11g3)}
${W}#hud .dmenu button .u11i .s{fill:none;stroke:url(#u11g1);stroke-width:1.8;stroke-linecap:round}
${W}#hud .dmenu button:hover .u11i{transform:scale(1.12);filter:drop-shadow(0 1px 1px #000) drop-shadow(0 0 6px #ffc65a)}
${W}#hud .dmenu button.on{background:radial-gradient(ellipse at 50% 28%,#8a2e16 0%,#4a140a 60%,#240804 100%)!important;border-color:#ffd078!important}
/* ---------- can / SP küreleri: cam parlaması ---------- */
${W}#hud .globe{position:relative!important}
${W}#hud .globe::after{content:""!important;position:absolute!important;left:18%!important;top:9%!important;width:46%!important;height:30%!important;border-radius:50%!important;pointer-events:none!important;z-index:4!important;display:block!important;
  background:radial-gradient(ellipse at 50% 40%,#ffffff70,#ffffff18 55%,transparent 72%)!important;transform:rotate(-18deg)!important}
${W}#hud .globe .gtxt b{font:800 13.5px/1 'Cinzel',serif!important;letter-spacing:.02em!important;text-shadow:0 1px 2px #000,0 0 6px #000,0 0 10px #000!important}
`;document.head.appendChild(st);
  const loop=()=>{try{if(typeof state!=='undefined'&&state==='play'){u11Icons();u11Bars();}}catch(e){}setTimeout(loop,60);};setTimeout(loop,500);}
