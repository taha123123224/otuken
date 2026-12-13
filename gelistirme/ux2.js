// ================= UX2 v10.18: yüzen eşya kartı, her şeye fareyle bilgi kutusu, yeni kart tasarımı, karakter penceresi sığması =================
// · Çantada bir eşyaya tıklayınca bilgi kartı artık pencerenin en altında değil, çantanın yanında, tıklanan yuvanın hizasında süzülür.
// · Fareyle bir eşyanın, yuvanın, beceri çubuğunun, dükkân ızgarasının ya da başlıklı herhangi bir düğmenin üstünde durunca modern bir bilgi kutusu açılır.
// · Eşya kartı: nadirlik rengine göre parlayan çerçeve, simgeli başlık bandı, bölümler; okunaklı yazı.
// · Karakter penceresi genişliğe sığar, yana kaydırma gerekmez.
{const st=document.createElement('style');st.textContent=`
#p-char{width:min(470px,calc(100vw - 24px))!important;overflow-x:hidden!important}#p-char .body{overflow-x:hidden!important}
#p-char .m2 .stt{grid-template-columns:1fr 1fr}#p-char .m2 .sr{min-width:0;padding:7px 8px;gap:7px}#p-char .m2 .sr .ic{width:30px;height:30px;font-size:11px}
#p-char .m2 .sr .t small{display:block;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}#p-char .m2 .sr .v{font-size:18px;min-width:28px}
#p-char .m2 .dv{gap:0 12px}#p-char .m2 .dv div{font-size:13px;min-width:0}#p-char .m2 .dv div span{white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
#invPop{position:fixed;z-index:60;width:300px;max-height:calc(100vh - 40px);overflow:auto;pointer-events:auto;filter:drop-shadow(0 18px 30px #000c)}
#invPop .card{margin:0!important}
#hvTip{position:fixed;z-index:9800;pointer-events:none;max-width:320px;opacity:0;transform:translateY(4px);transition:opacity .12s,transform .12s;filter:drop-shadow(0 16px 28px #000d)}
#hvTip.on{opacity:1;transform:none}#hvTip .card{margin:0!important}
#hvTip .tx{padding:9px 13px;border-radius:10px;background:linear-gradient(180deg,#1f1812f8,#0f0b08fa);border:1px solid #d8b26a66;color:#f0e2c0;font:600 13px/1.4 'Alegreya Sans',sans-serif;box-shadow:inset 0 1px 0 #ffe7a822}
#hvTip .tx b{display:block;font:700 14px 'Cinzel',serif;color:#ffe08a;margin-bottom:2px}
/* eşya kartı */
.card.tpc,#invPop .card,#hvTip .card{--rc:#b8a888;position:relative;border-radius:14px!important;overflow:hidden;padding:0 0 12px!important;font:14px/1.45 'Alegreya Sans',sans-serif!important;
  background:radial-gradient(120% 60% at 50% 0%,color-mix(in srgb,var(--rc) 22%,transparent),transparent 60%),linear-gradient(180deg,#1c150e,#0e0a07)!important;
  border:1px solid color-mix(in srgb,var(--rc) 55%,#2a1e12)!important;box-shadow:inset 0 1px 0 #ffffff14,0 0 0 1px #000,0 0 26px color-mix(in srgb,var(--rc) 28%,transparent)!important}
.card .tp-hd{display:flex;align-items:center;gap:10px;padding:12px 14px 10px!important;margin:0 0 8px!important;background:linear-gradient(180deg,#00000055,transparent)!important;border-bottom:1px solid color-mix(in srgb,var(--rc) 35%,transparent)!important}
.card .tp-ic{width:52px!important;height:52px!important;border-radius:10px!important;background:radial-gradient(circle at 50% 40%,color-mix(in srgb,var(--rc) 35%,#2a2016),#0b0805 75%)!important;box-shadow:0 0 0 1px #000,0 0 0 2px color-mix(in srgb,var(--rc) 60%,transparent)!important}
.card .cn{font:700 17px/1.2 'Cinzel',serif!important;text-shadow:0 1px 6px #000,0 0 12px color-mix(in srgb,var(--rc) 40%,transparent)}
.card .ct{font:600 12px 'Alegreya Sans SC',sans-serif!important;letter-spacing:.08em}
.card>div:not(.tp-hd),.card p{padding:0 14px}`;document.head.appendChild(st);}
function uxRar(it){try{return typeof nameCol==='function'?nameCol(it):'#d8c8a0';}catch(e){return '#d8c8a0';}}
function uxCard(it,extra){const h=itemCard(it,extra||'');return h.replace('<div class="card','<div style="--rc:'+uxRar(it)+'" class="card');}
// ---- çanta: tıklanan eşya için alt sabit işlem şeridi (bilgi kutucuğunu asla kapatmaz!)
{const ri=renderInv;renderInv=function(){ri();try{const pop=document.getElementById('invPop');if(pop)pop.remove();
  const b=$('#b-inv');if(!b)return;const c=b.querySelector(':scope>.card');if(!c)return;
  const it=getRef(sel);const btns=c.querySelector('.btns');
  if(!it||!btns){c.remove();return;}
  const d=ITEMS[it.id],rc=uxRar(it),r=typeof itRar==='function'?itRar(it):-1;
  let sub='';
  if(d.slot){const bits=[];if(r>=0&&RAR[r])bits.push(RAR[r].n);if(typeof itPow==='function')bits.push('Güç '+fmt(itPow(it)));if(it.bonus&&it.bonus.length)bits.push(it.bonus.length+' Efsun');sub=bits.join(' · ');}
  else sub=d.type==='efsun'?'Eşyanın üstüne sürükle veya eşyayı seç':('Satış: '+fmt(sellPrice(it))+' Yang');
  const bar=document.createElement('div');bar.className='inv-selbar';bar.style.setProperty('--rc',rc);
  bar.innerHTML=`<div class="sb-top"><span class="sb-ic"><img src="${iconUrl(it.id,it.plus||0)}" alt=""></span><div class="sb-info"><div class="sb-nm" style="color:${rc}">${itName(it)}${it.count>1?' <small>×'+it.count+'</small>':''}</div><div class="sb-sub">${sub}</div></div><button class="sb-x" data-act="desel" title="Seçimi kapat">×</button></div>`;
  const actW=document.createElement('div');actW.className='sb-acts';
  // Kilitle düğmesini de şeride ekle (varsa kilit durumu gösterilsin)
  if(d.slot&&!btns.querySelector('[data-act="lock"]')){const lk=document.createElement('button');lk.className='btn';lk.dataset.act='lock';lk.textContent=it.lk?'Kilidi aç':'Kilitle';btns.appendChild(lk);}
  actW.appendChild(btns);bar.appendChild(actW);c.replaceWith(bar);}catch(e){}};}
// ---- her şeye fareyle bilgi kutusu
const HV={el:null,t:0,cur:null};
function hvEl(){if(!HV.el){HV.el=document.createElement('div');HV.el.id='hvTip';document.body.appendChild(HV.el);}return HV.el;}
function hvContent(t){const d=t.dataset;try{
  if(d.inv!=null&&P&&P.inv[+d.inv])return uxCard(P.inv[+d.inv]);
  if(d.eq&&P&&P.eq[d.eq])return uxCard(P.eq[d.eq]);
  if(d.m2sel&&ITEMS[d.m2sel]){const x=ITEMS[d.m2sel];return uxCard(x.slot?mkItem(d.m2sel,{nsock:3}):mkItem(d.m2sel,{count:1}));}
  if(d.m2sell!=null&&P&&P.inv[+d.m2sell])return uxCard(P.inv[+d.m2sell]);
  if(d.hot){const h=d.hot;if(h[0]==='s'){const sk=SKILLS[P.cls][+h[1]];if(sk)return `<div class="tx"><b>${sk.n}</b>${sk.d}<br><span style="color:#8fd0ff">SP ${sk.mp} · ${sk.cd} sn bekleme · Sv. ${P.skills[+h[1]]||0}</span></div>`;}
    else if(ITEMS[h])return uxCard(mkItem(h,{count:countItem(h)||1}));}
  const ti=t.getAttribute('data-tip')||t.getAttribute('title');if(ti){if(!t.dataset.tip){t.dataset.tip=ti;t.removeAttribute('title');}return `<div class="tx">${esc(t.dataset.tip)}</div>`;}}catch(e){}return null;}
document.addEventListener('mouseover',e=>{const efsOpen=typeof EFS!=='undefined'&&EFS.el&&!EFS.el.hidden;
  if(efsOpen){if(HV.cur){HV.cur=null;hvEl().classList.remove('on');}return;}
  const t=e.target.closest&&e.target.closest('[data-m2sel],[data-m2sell],[data-tip],[title]');
  if(!t||t.closest('#portal,#hvTip')){if(HV.cur){HV.cur=null;hvEl().classList.remove('on');}return;}if(t===HV.cur)return;HV.cur=t;clearTimeout(HV.t);
  HV.t=setTimeout(()=>{if(HV.cur!==t)return;const h=hvContent(t);const el=hvEl();if(!h){el.classList.remove('on');return;}el.innerHTML=h;hvPos(e.clientX,e.clientY);el.classList.add('on');},140);},true);
document.addEventListener('mousemove',e=>{if(HV.cur&&HV.el&&HV.el.classList.contains('on'))hvPos(e.clientX,e.clientY);},true);
document.addEventListener('mouseout',e=>{if(HV.cur&&!(e.relatedTarget&&HV.cur.contains(e.relatedTarget))){HV.cur=null;if(HV.el)HV.el.classList.remove('on');}},true);
document.addEventListener('mousedown',()=>{if(HV.el)HV.el.classList.remove('on');HV.cur=null;},true);
function hvPos(x,y){const el=hvEl(),w=el.offsetWidth||260,h=el.offsetHeight||120;let px=x+18,py=y+18;if(px+w>innerWidth-8)px=x-w-14;if(py+h>innerHeight-8)py=Math.max(8,innerHeight-h-8);el.style.left=px+'px';el.style.top=py+'px';}
