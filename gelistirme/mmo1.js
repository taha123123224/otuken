// ================= MMO1 v10.15: yazı tipleri, karakter penceresi, NPC dükkânları (Silahçı · Bakkal · Kütüphaneci) =================
// Yazı: başlıklar Cinzel Decorative (oymalı, destansı), arayüz metni Alegreya Sans, etiket/düğme Alegreya Sans SC — hepsi SIL OFL, Türkçe karakterli.
{const L='U+0000-00FF,U+0131,U+0152-0153,U+02BB-02BC,U+02C6,U+02DA,U+02DC,U+0304,U+0308,U+0329,U+2000-206F,U+20AC,U+2122,U+2191,U+2193,U+2212,U+2215,U+FEFF,U+FFFD',
  X='U+0100-02BA,U+02BD-02C5,U+02C7-02CC,U+02CE-02D7,U+02DD-02FF,U+0304,U+0308,U+0329,U+1D00-1DBF,U+1E00-1E9F,U+1EF2-1EFF,U+2020,U+20A0-20AB,U+20AD-20C0,U+2113,U+2C60-2C7F,U+A720-A7FF';
  const ff=(fam,file,w)=>`@font-face{font-family:'${fam}';font-style:normal;font-weight:${w};font-display:swap;src:url(fonts/${file}-latin-${w}-normal.woff2) format('woff2');unicode-range:${L}}
@font-face{font-family:'${fam}';font-style:normal;font-weight:${w};font-display:swap;src:url(fonts/${file}-latin-ext-${w}-normal.woff2) format('woff2');unicode-range:${X}}`;
  const st=document.createElement('style');st.id='mmoFonts';st.textContent=[ff('Cinzel Decorative','cinzel-decorative',400),ff('Cinzel Decorative','cinzel-decorative',700),ff('Alegreya Sans','alegreya-sans',400),ff('Alegreya Sans','alegreya-sans',500),ff('Alegreya Sans','alegreya-sans',700),ff('Alegreya Sans SC','alegreya-sans-sc',500),ff('Alegreya Sans SC','alegreya-sans-sc',700)].join('\n')+`
:root{--body:'Alegreya Sans',system-ui,sans-serif;--disp:'Cinzel Decorative','Cinzel',serif;--lab:'Alegreya Sans SC','Alegreya Sans',sans-serif}
body,#game,.panel,.panel .body,#portal,.modal,.card,#chat,#log{font-family:var(--body)!important}
.panel>header,.panel header span,#portal h2,#portal h3,#portal .pt-logo,.modal h2,.modal h3{font-family:var(--disp)!important;letter-spacing:.06em}
.panel .tabs button,.btn,button.btn,#portal .pbtn,#portal nav button,.dmenu span,.hotbar .key,.pts,.stat span,.derived span:nth-child(odd){font-family:var(--lab)!important}
#portal{font-family:var(--body)!important}#portal .pmuted,#portal .psk{font-family:var(--body)!important}
`;document.head.appendChild(st);}
// ---------- ortak pencere süslemesi ----------
{const st=document.createElement('style');st.textContent=`
.m2{--g1:#f3d58f;--g2:#b8863a;--g3:#5a3a14;--ink:#120c07;color:#eadcb8;font:15px/1.45 var(--body)}
.m2 .hd{display:flex;gap:14px;align-items:center;padding:12px 14px;margin:-4px -4px 12px;border-radius:12px;position:relative;overflow:hidden;
  background:radial-gradient(120% 140% at 0% 0%,#4a3218aa,transparent 60%),linear-gradient(180deg,#22180f,#120c08);border:1px solid #d8b26a44;box-shadow:inset 0 1px 0 #ffe7a822,0 6px 16px #0008}
.m2 .hd::after{content:"";position:absolute;left:12px;right:12px;bottom:0;height:1px;background:linear-gradient(90deg,transparent,var(--g1),transparent);opacity:.6}
.m2 .por{width:74px;height:74px;flex:none;border-radius:50%;overflow:hidden;background:#000;box-shadow:0 0 0 2px #120c07,0 0 0 4px var(--g2),0 0 0 5px #120c07,0 6px 16px #000c;position:relative}
.m2 .por img,.m2 .por canvas{width:100%;height:100%;object-fit:cover;display:block}
.m2 .nm{font:700 22px/1.1 var(--disp);color:#ffe8b0;text-shadow:0 2px 6px #000;letter-spacing:.04em}
.m2 .sub{font:500 13px var(--lab);color:#c9b48a;letter-spacing:.08em}
.m2 .lv{position:absolute;left:52px;top:52px;width:30px;height:30px;transform:rotate(45deg);background:linear-gradient(135deg,#6cc4a4,#1e5a48);box-shadow:0 0 0 2px #0b1a14,0 0 0 3px #a8e6cc88;display:grid;place-items:center}
.m2 .lv b{transform:rotate(-45deg);font:800 13px var(--body);color:#fff}
.m2 .sec{margin:12px 0 6px;font:700 12px var(--lab);letter-spacing:.16em;color:#d8b26a;display:flex;align-items:center;gap:8px}
.m2 .sec::before,.m2 .sec::after{content:"";flex:1;height:1px;background:linear-gradient(90deg,transparent,#d8b26a66,transparent)}
.m2 .gbtn{border:0;cursor:pointer;border-radius:8px;padding:7px 14px;font:700 13px var(--lab);letter-spacing:.06em;color:#1a1006;background:linear-gradient(180deg,#ffe8a8,#d8a03a 55%,#9a6a1e);box-shadow:inset 0 1px 0 #fff8,0 3px 8px #000a,0 0 0 1px #3a2408}
.m2 .gbtn:hover{filter:brightness(1.1)}.m2 .gbtn:disabled{filter:grayscale(.8) brightness(.6);cursor:not-allowed}
.m2 .sbtn{border:1px solid #d8b26a55;background:#ffffff0a;color:#eadcb8;border-radius:8px;padding:6px 12px;font:600 13px var(--lab);cursor:pointer}.m2 .sbtn.on{background:#d8b26a26;color:#ffe08a;border-color:#d8b26a}
/* karakter */
.m2 .xp{height:12px;border-radius:7px;background:#000a;box-shadow:inset 0 1px 3px #000,0 0 0 1px #d8b26a44;position:relative;overflow:hidden;margin-top:8px}
.m2 .xp i{position:absolute;inset:0 auto 0 0;background:linear-gradient(90deg,#3a6aa8,#7ac8ff);box-shadow:0 0 10px #7ac8ff88}.m2 .xp s{position:absolute;inset:0;background:repeating-linear-gradient(90deg,transparent 0 calc(25% - 1px),#000a calc(25% - 1px) 25%)}
.m2 .xp em{position:absolute;inset:0;display:grid;place-items:center;font:700 10px var(--body);color:#fff;text-shadow:0 1px 2px #000;font-style:normal}
.m2 .stt{display:grid;grid-template-columns:repeat(2,1fr);gap:8px}
.m2 .sr{display:flex;align-items:center;gap:10px;padding:8px 10px;border-radius:10px;background:linear-gradient(180deg,#1c150d,#0f0b07);border:1px solid #d8b26a2a}
.m2 .sr .ic{width:34px;height:34px;border-radius:50%;display:grid;place-items:center;font:800 13px var(--lab);color:#120c07;flex:none;box-shadow:0 0 0 2px #120c07,0 0 0 3px #d8b26a66}
.m2 .sr .t{flex:1;min-width:0}.m2 .sr .t b{display:block;font:700 15px var(--lab);color:#f0dcae}.m2 .sr .t small{color:#9a8c70;font-size:12px}
.m2 .sr .v{font:800 20px var(--body);color:#ffe08a;min-width:36px;text-align:right}.m2 .sr .v small{font-size:12px;color:#8fe0b0}
.m2 .sr button{width:28px;height:28px;border-radius:50%;border:0;cursor:pointer;font:800 17px/1 var(--body);color:#1a1006;background:radial-gradient(circle at 35% 30%,#fff0b8,#d8a03a 60%,#8a5a14);box-shadow:0 0 0 2px #120c07,0 3px 6px #000a}
.m2 .sr button:disabled{filter:grayscale(1) brightness(.5);cursor:default}
.m2 .pp{display:flex;justify-content:space-between;align-items:center;padding:6px 10px;margin-bottom:8px;border-radius:8px;background:#d8b26a14;border:1px dashed #d8b26a55;font:600 14px var(--lab)}
.m2 .pp b{font:800 18px var(--body);color:#ffe08a}
.m2 .dv{display:grid;grid-template-columns:1fr 1fr;gap:0 16px}.m2 .dv div{display:flex;justify-content:space-between;padding:4px 2px;border-bottom:1px solid #ffffff0a;font-size:14px}.m2 .dv div span{color:#b8a684}.m2 .dv div b{color:#f6e6c0;font-weight:700}
/* dükkân */
#p-shop{width:min(820px,96vw)!important}
.m2 .shop{display:grid;grid-template-columns:1fr 280px;gap:12px}
.m2 .cats{display:flex;gap:6px;flex-wrap:wrap;margin-bottom:8px}
.m2 .sg{display:grid;grid-template-columns:repeat(auto-fill,minmax(64px,1fr));gap:6px;max-height:360px;overflow:auto;padding:8px;border-radius:12px;background:linear-gradient(180deg,#0e0a06,#17110b);box-shadow:inset 0 2px 10px #000;border:1px solid #d8b26a26}
.m2 .sl{position:relative;aspect-ratio:1;border-radius:9px;cursor:pointer;background:radial-gradient(circle at 50% 30%,#2a2016,#0b0805 75%);box-shadow:inset 0 0 0 1px #000,inset 0 0 0 2px #d8b26a33}
.m2 .sl img{position:absolute;inset:4px;width:calc(100% - 8px);height:calc(100% - 8px)}
.m2 .sl:hover{box-shadow:inset 0 0 0 1px #000,inset 0 0 0 2px #f3d58f,0 0 12px #f0b04a55}.m2 .sl.on{box-shadow:inset 0 0 0 1px #000,inset 0 0 0 2px #6cc4a4,0 0 14px #6cc4a466}
.m2 .sl .pc{position:absolute;left:0;right:0;bottom:-1px;text-align:center;font:700 10px var(--body);color:#ffe08a;text-shadow:0 1px 2px #000,0 0 4px #000}
.m2 .sl .cn{position:absolute;right:3px;top:2px;font:800 10px var(--body);color:#fff;text-shadow:0 1px 2px #000}
.m2 .sl.no{opacity:.45}
.m2 .det{border-radius:12px;padding:12px;max-height:430px;overflow:auto;background:linear-gradient(180deg,#1c150d,#0e0a07);border:1px solid #d8b26a33;display:flex;flex-direction:column;gap:8px;min-height:300px}
.m2 .det .big{width:96px;height:96px;margin:0 auto;border-radius:14px;background:radial-gradient(circle at 50% 35%,#3a2a18,#0b0805 75%);box-shadow:0 0 0 2px #120c07,0 0 0 3px #d8b26a66}
.m2 .det .big img{width:100%;height:100%}
.m2 .det .card{background:none!important;border:0!important;padding:0!important;box-shadow:none!important;font-size:13px}
.m2 .qty{display:flex;gap:4px;flex-wrap:wrap}.m2 .tot{display:flex;justify-content:space-between;align-items:center;padding:8px 10px;border-radius:8px;background:#00000055;font:700 14px var(--lab)}.m2 .tot b{font:800 17px var(--body);color:#ffe08a}
.m2 .say{font:italic 15px/1.4 Georgia,serif;color:#e8d6aa}
.m2 .yang{display:flex;align-items:center;gap:6px;font:700 15px var(--lab);color:#f0dcae}.m2 .yang i{width:16px;height:16px;border-radius:50%;background:radial-gradient(circle at 35% 30%,#fff4b8,#e0a83a 55%,#7a4a12)}
@media (max-width:760px){.m2 .shop{grid-template-columns:1fr}.m2 .stt{grid-template-columns:1fr}}`;document.head.appendChild(st);}
function m2Port(){try{if(typeof PCARD!=='undefined'&&PCARD.img){if(!PCARD._u||PCARD._us!==PCARD.sig){PCARD._u=PCARD.img.toDataURL();PCARD._us=PCARD.sig;}return `<img src="${PCARD._u}" alt="">`;}}catch(e){}const p=document.querySelector('#portrait img,#portrait canvas');return p&&p.src?`<img src="${p.src}" alt="">`:'';}
// ---------- karakter penceresi ----------
renderChar=function(){const c=CLS[P.cls],need=expNeed(P.lvl),pc=Math.min(100,P.exp/Math.max(1,need)*100);
  const st=[['vit','Canlılık','Can ve savunma','#ff8a7a'],['int','Zeka','SP ve büyü gücü','#7ac8ff'],['str','Güç','Fiziksel saldırı','#ffb070'],['dex','Çeviklik','Kritik, hız, isabet','#9fe08a']];
  let h=`<div class="m2"><div class="hd"><div class="por">${m2Port()}</div><div class="lv"><b>${P.lvl}</b></div><div style="flex:1;min-width:0"><div class="nm">${esc(P.name)}</div><div class="sub">${c.n.toUpperCase()}${P.clan?' · '+esc(P.clan.n||P.clan.name||''):''}</div>
    <div class="xp"><i style="width:${pc.toFixed(1)}%"></i><s></s><em>${fmt(P.exp)} / ${fmt(need)} · %${pc.toFixed(2)}</em></div></div></div>`;
  h+=`<div class="pp"><span>Statü Puanı</span><b>${P.statPts}</b></div><div class="stt">`;
  for(const [k,n,ds,col] of st)h+=`<div class="sr"><div class="ic" style="background:radial-gradient(circle at 35% 30%,#fff,${col} 55%,#2a1a10)">${n.slice(0,3).toUpperCase()}</div><div class="t"><b>${n}</b><small>${ds}</small></div><div class="v">${P[k]}${S[k]!==P[k]?`<small> +${S[k]-P[k]}</small>`:''}</div><button data-stat="${k}" ${P.statPts>0&&P[k]<90?'':'disabled'} aria-label="${n} artır">+</button></div>`;
  const row=(a,b)=>`<div><span>${a}</span><b>${b}</b></div>`;
  h+=`</div><div class="sec">SALDIRI</div><div class="dv">${row('Saldırı Değeri',S.atkMin+' – '+S.atkMax)}${row('Büyü Saldırısı',S.matk)}${row('Kritik Vuruş','%'+S.crit.toFixed(1))}${row('Delici Vuruş','%'+S.pen.toFixed(0))}${row('Saldırı Hızı','%'+Math.round(S.aspd*100))}${row('Beceri Hasarı','%'+S.skill)}</div>
   <div class="sec">SAVUNMA</div><div class="dv">${row('Max. HP',fmt(S.maxHp))}${row('Max. SP',fmt(S.maxMp))}${row('Savunma',S.def)}${row('HP Emme','%'+S.steal)}${row('Hareket Hızı','%'+Math.round(S.mspd*100*(P.mounted?1.65+((P.horseLv||1)-1)*.08:1)))}${row('Binek Seviyesi',P.horse?(P.horseLv||1):'—')}</div>
   <div class="sec">BONUSLAR</div><div class="dv">${row('Canavarlara Karşı','%'+S.mon)}${row('Metinlere Karşı','%'+S.metin)}${row('EXP Bonusu','%'+Math.round((S.expB||0)*100))}${row('Düşme Bonusu','%'+Math.round((S.dropB||0)*100))}</div></div>`;
  $('#b-char').innerHTML=h;};
// ---------- NPC dükkânları ----------
const M2S={sel:null,q:1,cat:'all'};
const M2_NPC={arms:{say:['"Çelik sözden keskindir, yiğit. Seç bakalım."','"Her kılıcı kendi ellerimle dövdüm."','"Zırhsız savaşa giren, mezarını kazar."'],ic:'arms',
    cats:[['all','Hepsi'],['weapon','Silahlar'],['armor','Zırh & Kask'],['acc','Takılar']],cat:d=>d.type==='weapon'?'weapon':['armor','helmet','shield','shoes'].includes(d.slot)?'armor':'acc'},
  shop:{say:['"Yol uzun, iksir eksik olmasın."','"Taze iksirler, kutsanmış kâğıtlar!"','"Ne lazımsa bende var, kardeşim."'],ic:'shop',
    cats:[['all','Hepsi'],['pot','İksirler'],['elx','Eliksirler'],['scr','Kâğıt & Efsun'],['oth','Diğer']],cat:d=>d.type==='pot'?'pot':d.type==='elixir'?'elx':['scroll','efsun','tele'].includes(d.type)?'scr':'oth'},
  books:{say:['"Bilgi, kılıçtan güçlüdür."','"Eski Türk bilgelerinin kitapları burada."','"Okuyan alp, iki kez yaşar."'],ic:'books',cats:[['all','Hepsi']],cat:()=>'all'}};
function m2NpcIcon(k){const key='npc'+k;if(IC2[key])return IC2[key];const c=document.createElement('canvas');c.width=c.height=96;const g=c.getContext('2d');g.scale(1.5,1.5);g.lineJoin='round';g.lineCap='round';
  try{if(k==='arms'){ic2Halo(g,'#ff9a40',.5);g.save();g.translate(32,32);g.rotate(-.7);g.fillStyle=ic2Lin(g,-3,0,3,0,[[0,'#8a929c'],[.5,'#f4f8fc'],[1,'#5a6068']]);g.beginPath();g.moveTo(-3,-24);g.lineTo(0,-28);g.lineTo(3,-24);g.lineTo(3,10);g.lineTo(-3,10);g.closePath();g.fill();ic2Ink(g,1.2);
      g.fillStyle=ic2Lin(g,-10,0,10,0,[[0,'#8a5a12'],[.5,'#ffe090'],[1,'#8a5a12']]);g.beginPath();g.roundRect(-10,10,20,4,2);g.fill();ic2Ink(g,1);g.fillStyle='#5a3a22';g.fillRect(-2,14,4,10);g.beginPath();g.rect(-2,14,4,10);ic2Ink(g,1);g.fillStyle='#e8c063';g.beginPath();g.arc(0,26,3,0,TAU);g.fill();ic2Ink(g,1);g.restore();}
    else if(k==='shop'){ic2Halo(g,'#ff4a4a',.5);ic2Potion(g,'#ff3a3a',false);}else{ic2Halo(g,'#5ac8ff',.5);ic2Book(g,'#2a3a6a','#7ad8ff',true);}}catch(e){}
  return IC2[key]=c.toDataURL();}
renderShop=function(){const key=curNpc&&SHOPS[curNpc.id]?curNpc.id:'shop',shop=SHOPS[key],cfg=M2_NPC[key]||M2_NPC.shop;$('#shopTitle').textContent=shop.n;
  if(M2S.key!==key){M2S.key=key;M2S.sel=null;M2S.cat='all';M2S.q=1;M2S.say=cfg.say[Math.floor(Math.random()*cfg.say.length)];}
  const ids=shop.items().filter(id=>ITEMS[id]),list=ids.filter(id=>M2S.cat==='all'||cfg.cat(ITEMS[id])===M2S.cat);
  let h=`<div class="m2"><div class="hd"><div class="por" style="background:radial-gradient(circle,#2a2016,#0b0805)"><img src="${m2NpcIcon(cfg.ic)}" alt=""></div><div style="flex:1"><div class="nm">${shop.n}</div><div class="say">${M2S.say}</div></div><div class="yang"><i></i>${fmt(P.gold)}</div></div>
    <div class="cats"><button class="sbtn ${shopTab==='buy'?'on':''}" data-tab="buy">Satın Al</button><button class="sbtn ${shopTab==='sell'?'on':''}" data-tab="sell">Sat</button>${shopTab==='buy'&&cfg.cats.length>1?'<span style="width:10px"></span>'+cfg.cats.map(([k,n])=>`<button class="sbtn ${M2S.cat===k?'on':''}" data-m2cat="${k}">${n}</button>`).join(''):''}</div><div class="shop">`;
  if(shopTab==='buy'){h+=`<div class="sg">${list.map(id=>{const d=ITEMS[id];return `<div class="sl ${M2S.sel===id?'on':''} ${P.gold<d.price?'no':''}" data-m2sel="${id}" title="${d.name}"><img src="${iconUrl(id,0)}" alt=""><span class="pc">${fmt(d.price)}</span></div>`;}).join('')}</div>`;
    const id=M2S.sel&&ITEMS[M2S.sel]?M2S.sel:null;
    if(id){const d=ITEMS[id],stk=d.stack&&d.type!=='pet',q=stk?M2S.q:1,cost=d.price*q,it=d.slot?mkItem(id,{nsock:3}):mkItem(id,{count:q});
      h+=`<div class="det"><div class="big"><img src="${iconUrl(id,0)}" alt=""></div>${itemCard(it)}${stk?`<div class="qty">${[1,5,10,50,100].map(n=>`<button class="sbtn ${q===n?'on':''}" data-m2q="${n}">×${n}</button>`).join('')}</div>`:''}
        <div class="tot"><span>Toplam</span><b>${fmt(cost)} Yang</b></div><button class="gbtn" data-buy="${id}" data-n="${q}" ${P.gold>=cost?'':'disabled'}>${P.gold>=cost?'Satın Al':'Yang yetmiyor'}</button></div>`;}
    else h+=`<div class="det" style="justify-content:center;text-align:center;color:#9a8c70">Bir eşyaya tıkla:<br>özellikleri ve fiyatı burada görünür.</div>`;}
  else{const inv=P.inv.map((it,i)=>[it,i]).filter(x=>x[0]);const si=M2S.sell!=null&&P.inv[M2S.sell]?M2S.sell:null;
    h+=`<div class="sg">${inv.map(([it,i])=>`<div class="sl ${si===i?'on':''}" data-m2sell="${i}" title="${itName(it)}"><img src="${iconUrl(it.id,it.plus)}" alt="">${it.count>1?`<span class="cn">${it.count}</span>`:''}<span class="pc">${fmt(sellPrice(it))}</span></div>`).join('')||'<div style="grid-column:1/-1;color:#9a8c70;padding:20px;text-align:center">Satacak bir şeyin yok.</div>'}</div>`;
    if(si!=null){const it=P.inv[si];h+=`<div class="det"><div class="big"><img src="${iconUrl(it.id,it.plus)}" alt=""></div>${itemCard(it)}<div class="tot"><span>Satış</span><b>${fmt(sellPrice(it))} Yang</b></div><button class="gbtn" data-sell="${si}">Sat</button></div>`;}
    else h+=`<div class="det" style="justify-content:center;text-align:center;color:#9a8c70">Satmak istediğin eşyayı seç.</div>`;}
  h+='</div></div>';$('#b-shop').innerHTML=h;};
document.addEventListener('click',e=>{const t=e.target.closest&&e.target.closest('[data-m2sel],[data-m2q],[data-m2cat],[data-m2sell]');if(!t||!t.closest('#b-shop'))return;e.stopPropagation();
  const d=t.dataset;if(d.m2sel){M2S.sel=d.m2sel;M2S.q=1;}else if(d.m2q)M2S.q=+d.m2q;else if(d.m2cat){M2S.cat=d.m2cat;}else if(d.m2sell!=null)M2S.sell=+d.m2sell;try{AU.play('click',{v:.4});}catch(x){}renderShop();},true);
