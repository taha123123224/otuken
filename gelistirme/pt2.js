// ================= PT2 v10.16: Ötüken Portalı tasarım yenilemesi =================
// Tam genişlik sinematik kahraman alanı, canlı sayaç şeridi, boyalı küçük resimli haber kartları, sınıf vitrini,
// sıralamada ilk üç için kürsü, solda kategori menülü Market, alt bilgi. Hepsi oyunun altın-bronz diliyle.
{const st=document.createElement('style');st.textContent=`
#portal{background:#0a0908 radial-gradient(1200px 600px at 50% -10%,#3a2614 0%,transparent 60%)}
#portal .pt-top{height:70px;background:linear-gradient(180deg,#1b140dee,#0c0907ee);backdrop-filter:blur(8px);border-bottom:0;box-shadow:0 1px 0 #d8b26a44,0 10px 30px #000c}
#portal .pt-top::after{content:"";position:absolute;left:0;right:0;bottom:-1px;height:2px;background:linear-gradient(90deg,transparent,#e8c063,#fff0b8,#e8c063,transparent);opacity:.55}
#portal .pt-logo{display:flex;align-items:center;gap:10px;font-family:'Cinzel Decorative','Cinzel',serif!important;font-size:26px}
#portal .pt-logo i{width:34px;height:34px;border-radius:50%;background:radial-gradient(circle,#fff0b8 0 12%,transparent 13% 34%,#e8c063 35% 40%,transparent 41% 56%,#e8c063 57% 62%,transparent 63%);filter:drop-shadow(0 0 6px #e8c06388)}
#portal nav button{font:700 14px 'Alegreya Sans SC',sans-serif!important;letter-spacing:.08em;padding:10px 16px;border-radius:0;position:relative}
#portal nav button.on{background:none;box-shadow:none;color:#ffe08a}#portal nav button.on::after{content:"";position:absolute;left:14px;right:14px;bottom:-14px;height:3px;border-radius:3px;background:linear-gradient(90deg,#8a5a1e,#ffe08a,#8a5a1e);box-shadow:0 0 10px #e8c06388}
#portal .pt-wrap{max-width:1240px}
#portal .phero{position:relative;height:min(460px,52vh);margin:-28px -28px 0;overflow:hidden}
#portal .phero canvas{position:absolute;inset:0;width:100%;height:100%}
#portal .phero::after{content:"";position:absolute;inset:0;background:linear-gradient(90deg,#0a0908f0 0%,#0a090899 35%,transparent 70%),linear-gradient(0deg,#0a0908 0%,transparent 30%)}
#portal .phero .in{position:absolute;z-index:1;left:56px;top:50%;transform:translateY(-50%);max-width:560px}
#portal .phero h1{font:700 clamp(44px,6vw,80px)/1 'Cinzel Decorative','Cinzel',serif;letter-spacing:.14em;margin:0;background:linear-gradient(180deg,#fff2c8,#d8a448 60%,#8a5a1e);-webkit-background-clip:text;background-clip:text;color:transparent;filter:drop-shadow(0 4px 12px #000)}
#portal .phero .tg{font:700 14px 'Alegreya Sans SC',sans-serif;letter-spacing:.42em;color:#f0dcae;margin:12px 0 14px}
#portal .phero p{font:17px/1.55 'Alegreya Sans',sans-serif;color:#e8dcc0;margin:0 0 20px;text-shadow:0 2px 6px #000}
#portal .pbtn{font-family:'Alegreya Sans SC',sans-serif!important;letter-spacing:.06em;padding:12px 22px;font-size:15px}
#portal .pbtn.big{padding:14px 28px;font-size:17px;border-radius:12px}
#portal .strip{display:grid;grid-template-columns:repeat(4,1fr);gap:1px;margin:0 -28px 26px;background:#d8b26a26;border-block:1px solid #d8b26a33}
#portal .strip div{background:#100c09;padding:18px 24px;display:flex;align-items:center;gap:14px}
#portal .strip b{display:block;font:800 26px 'Alegreya Sans',sans-serif;color:#ffe08a;line-height:1}#portal .strip span{font:600 12px 'Alegreya Sans SC',sans-serif;letter-spacing:.14em;color:#9a8c70}
#portal .strip i{width:12px;height:12px;border-radius:50%;background:#5ad07a;box-shadow:0 0 10px #5ad07a}
#portal .sh{display:flex;align-items:end;justify-content:space-between;margin:30px 0 14px}#portal .sh h3{margin:0;font-size:22px}
#portal .news{display:grid;grid-template-columns:2fr 1fr 1fr;gap:14px}
#portal .nw{position:relative;border-radius:16px;overflow:hidden;min-height:220px;border:1px solid #d8b26a33;background:#120d09;box-shadow:0 14px 30px #000a;display:flex;flex-direction:column;justify-content:flex-end;padding:18px;cursor:default;transition:transform .2s,border-color .2s}
#portal .nw:hover{transform:translateY(-3px);border-color:#e8c06388}
#portal .nw .img{position:absolute;inset:0;background-size:cover;background-position:center;opacity:.95}
#portal .nw .img img{position:absolute;right:8%;top:10%;width:46%;max-width:190px;filter:drop-shadow(0 10px 20px #000)}
#portal .nw::before{content:"";position:absolute;inset:0;background:linear-gradient(0deg,#0b0806f4 20%,#0b080680 55%,transparent);z-index:0}
#portal .nw>*:not(.img){position:relative;z-index:1}
#portal .nw .tag{display:inline-block;font:800 10px 'Alegreya Sans SC';letter-spacing:.16em;padding:4px 10px;border-radius:20px;background:#e8c06322;color:#ffe08a;border:1px solid #e8c06355;margin-bottom:8px;align-self:flex-start}
#portal .nw b{font:700 20px 'Cinzel',serif;color:#fff0c8;display:block}#portal .nw p{margin:6px 0 0;color:#cbb88c;font-size:14px}
#portal .clsg{display:grid;grid-template-columns:repeat(4,1fr);gap:14px}
#portal .cl{position:relative;border-radius:16px;overflow:hidden;border:1px solid #d8b26a33;min-height:240px;padding:18px;display:flex;flex-direction:column;justify-content:flex-end;background:radial-gradient(120% 90% at 50% 10%,var(--cc) 0%,#100c09 62%);box-shadow:0 12px 28px #000a}
#portal .cl img{position:absolute;left:50%;top:22px;transform:translateX(-50%);width:124px;height:124px;border-radius:50%;object-fit:cover;box-shadow:0 0 0 3px #120c07,0 0 0 5px #d8b26a,0 12px 24px #000c}
#portal .cl h4{position:relative;margin:0;font:700 22px 'Cinzel Decorative','Cinzel',serif;color:#fff0c8;text-shadow:0 2px 8px #000}#portal .cl small{position:relative;color:#e8dcc0;font-size:13px}
#portal .pfoot{margin:50px -28px -60px;padding:30px 28px 40px;border-top:1px solid #d8b26a26;background:#080706;display:flex;gap:40px;flex-wrap:wrap;color:#8a7c64;font-size:13px}
#portal .pfoot b{display:block;color:#d8c49a;font:700 13px 'Alegreya Sans SC';letter-spacing:.12em;margin-bottom:8px}
/* sıralama kürsüsü */
#portal .pod{display:grid;grid-template-columns:1fr 1.15fr 1fr;gap:14px;align-items:end;margin:8px 0 18px}
#portal .pd{border-radius:16px;padding:18px;text-align:center;border:1px solid #d8b26a33;background:linear-gradient(180deg,#1c150d,#0f0b08);box-shadow:0 14px 30px #000a;position:relative}
#portal .pd.p1{padding-top:30px;border-color:#e8c063aa;box-shadow:0 0 40px #e8c06322,0 14px 30px #000a}
#portal .pd .md{width:58px;height:58px;margin:0 auto 10px;border-radius:50%;display:grid;place-items:center;font:800 22px 'Cinzel',serif}
#portal .pd b{font:700 19px 'Cinzel',serif;color:#fff0c8;display:block}#portal .pd .lv{font:800 30px 'Alegreya Sans';color:#ffe08a}
/* market */
#portal .mk{display:grid;grid-template-columns:210px 1fr;gap:20px}
#portal .mside{display:flex;flex-direction:column;gap:4px;position:sticky;top:0;align-self:start}
#portal .mside button{text-align:left;border:0;background:none;color:#cbb88c;font:700 15px 'Alegreya Sans SC';letter-spacing:.05em;padding:11px 14px;border-radius:10px;cursor:pointer;border-left:3px solid transparent}
#portal .mside button:hover{background:#ffffff08;color:#fff0c8}#portal .mside button.on{background:linear-gradient(90deg,#e8c06322,transparent);color:#ffe08a;border-left-color:#e8c063}
#portal .mside .bal{margin-bottom:10px;padding:14px;border-radius:12px;background:linear-gradient(180deg,#2a1e10,#140e08);border:1px solid #e8c06355}
#portal .mside .bal b{display:block;font:800 26px 'Alegreya Sans';color:#ffe08a}#portal .mside .bal span{font:600 11px 'Alegreya Sans SC';letter-spacing:.14em;color:#9a8c70}
#portal .pmi{padding:0;overflow:hidden;transition:transform .18s,border-color .18s,box-shadow .18s}#portal .pmi:hover{transform:translateY(-4px);border-color:#e8c06399;box-shadow:0 18px 36px #000c,0 0 24px #e8c06322}
#portal .pmi .top{position:relative;height:130px;display:grid;place-items:center;background:radial-gradient(60% 70% at 50% 55%,var(--rc,#e8c06333),transparent 70%),linear-gradient(180deg,#1e170f,#120d09)}
#portal .pmi .top .pics{gap:2px;justify-content:center;align-items:center}#portal .pmi .top .pics img{width:72px;height:72px;background:none;border:0;filter:drop-shadow(0 8px 12px #000)}
#portal .pmi .top .pics span:nth-child(n+2) img{width:48px;height:48px}
#portal .pmi .bd{padding:14px 16px 16px;display:flex;flex-direction:column;gap:6px;flex:1}
#portal .pmi .bd>b{font:700 17px 'Cinzel',serif;color:#fff0c8}
#portal .pmi .ppr b{font:800 22px 'Alegreya Sans'}
@media (max-width:900px){#portal .news,#portal .clsg,#portal .strip{grid-template-columns:1fr 1fr}#portal .mk{grid-template-columns:1fr}#portal .mside{position:static;flex-direction:row;flex-wrap:wrap}#portal .phero .in{left:20px}}`;document.head.appendChild(st);}
// boyalı küçük resimler
function pt2Art(kind){const k='pa'+kind;if(IC2[k])return IC2[k];const c=document.createElement('canvas');c.width=c.height=160;const g=c.getContext('2d');g.scale(2.5,2.5);g.lineJoin='round';g.lineCap='round';
  try{({event:()=>{ic2Halo(g,'#c48cff',.6);ic2Gem(g,'#b070ff');},market:()=>{ic2Halo(g,'#ffc040',.6);ic2Chest(g,'#8a5a2e','#9aa0a8');},world:()=>{ic2Halo(g,'#ffb040',.5);IC2_MENU.map(g);},dungeon:()=>{ic2Halo(g,'#ff4a3a',.55);ic2Crystal(g,'#e0302a');},guide:()=>{ic2Halo(g,'#5ac8ff',.5);ic2Scroll(g,'#7ad8ff');},rank:()=>{ic2Halo(g,'#ffd56a',.6);ic2Coin(g,'#e8c063','#ffd56a');}})[kind]();}catch(e){}
  return IC2[k]=c.toDataURL();}
function pt2ClsImg(cls){try{const k='pc'+cls;if(IC2[k])return IC2[k];if(typeof PORT!=='undefined'&&PORT.img&&PORT.img[cls])return PORT.img[cls];}catch(e){}return '';}
ptHome=function(){const ev=evNowNext(4),hhmm=t=>new Date(t).toLocaleTimeString('tr-TR',{hour:'2-digit',minute:'2-digit'});const now=ev[0]&&ev[0].now?ev[0]:null;
  const online=(typeof SOC!=='undefined'?[...SOC.others.values()].filter(o=>o.show).length+1:1),reg=typeof SOC!=='undefined'?Math.max(SOC.players.size,1):1,cl=typeof SOC!=='undefined'?SOC.clans.size:0;
  const CC={war:'#7a2a1a',nin:'#1e3a5a',sura:'#4a1a5a',sham:'#1a4a3a'};
  return `<div class="phero"><canvas></canvas><div class="in"><h1>ÖTÜKEN</h1><div class="tg">BOZKURT'UN DESTANI</div><p>Erlik Han'ın kara taşları bozkıra düştü. Obanı koru, metinleri kır, zindanların derinliklerinde efsanevi silahlar ara.</p>
     <div style="display:flex;gap:10px;flex-wrap:wrap"><button class="pbtn big" onclick="ptClose()">▶ Oyuna Dön</button><button class="pbtn ghost big" data-go="market">💎 Market</button><button class="pbtn ghost big" data-go="events">⏳ Etkinlikler</button></div></div></div>
   <div class="strip"><div><i></i><div><b>${online}</b><span>ÇEVRİMİÇİ</span></div></div><div><div><b>${fmt(reg)}</b><span>KAYITLI ALP</span></div></div><div><div><b>${cl}</b><span>KLAN</span></div></div><div><div><b>${EV_LIST.length}</b><span>DÜNYA ETKİNLİĞİ</span></div></div></div>
   <div class="sh"><h3>Haberler</h3><span class="pmuted">Sürüm ${window.OTUKEN_SURUM||''}</span></div>
   <div class="news">
     <div class="nw"><div class="img" style="background:radial-gradient(80% 90% at 75% 30%,#5a3a1a,#120d09)"><img src="${pt2Art('world')}" alt=""></div><span class="tag">GÜNCELLEME</span><b>Bozkır genişledi</b><p>Dünya 6 kat büyüdü; büyük yollarda kervansaraylar, çitli obalar ve kamp ateşleri seni bekliyor.</p></div>
     <div class="nw"><div class="img" style="background:radial-gradient(80% 90% at 70% 30%,#3a1a4a,#120d09)"><img src="${pt2Art('event')}" alt=""></div><span class="tag">ETKİNLİK</span><b>${now?now.e.n:'Sıradaki: '+(ev[0]?ev[0].e.n:'')}</b><p>${now?now.e.d:ev[0]?hhmm(ev[0].st)+' başlıyor':''}</p></div>
     <div class="nw"><div class="img" style="background:radial-gradient(80% 90% at 70% 30%,#4a3010,#120d09)"><img src="${pt2Art('market')}" alt=""></div><span class="tag">MARKET</span><b>12 Çeşit Efsun Kağıdı</b><p>Kutsama Küresi, Mühürlü Efsun, Yükseltme ve Gök Tengri Mührü Market\'te!</p></div></div>
   <div class="sh"><h3>Sınıflar</h3><button class="pbtn ghost" data-go="guide">Rehberde incele</button></div>
   <div class="clsg">${Object.keys(CLS).map(c=>`<div class="cl" style="--cc:${CC[c]||'#3a2a1a'}">${pt2ClsImg(c)?`<img src="${pt2ClsImg(c)}" alt="">`:''}<h4>${CLS[c].n}</h4><small>${(SKILLS[c]||[]).map(s=>s.n).slice(0,3).join(' · ')}</small></div>`).join('')}</div>
   <div class="sh"><h3>Sıradaki etkinlikler</h3><button class="pbtn ghost" data-go="events">Tüm takvim</button></div>
   <div class="pgrid">${ev.slice(0,4).map(x=>`<div class="pcard pev ${x.now?'now':''}"><div class="t">${x.now?'ŞİMDİ':hhmm(x.st)}</div><div class="ic" style="color:${x.e.col}">${x.e.ic}</div><div><b style="color:${x.e.col}">${x.e.n}</b><div class="pmuted">${x.e.d}</div></div></div>`).join('')}</div>
   ${pt2Foot()}`;};
function pt2Foot(){return `<div class="pfoot"><div><b>ÖTÜKEN</b>Tarayıcıda oynanan Türk mitolojisi MMORPG'si.<br>© ${new Date().getFullYear()} Ötüken</div><div><b>OYUN</b>Rehber · Sıralama · Etkinlikler · Market</div><div><b>DESTEK</b>Ayarlar › Yardım · Oyun içi sohbet</div><div><b>YASAL</b>Kullanım şartları · Gizlilik · Lisanslar</div></div>`;}
{const pr=ptRank;ptRank=function(){const html=pr();try{if((PT.rtab||'lvl')==='clan')return html;const t=PT.rtab||'lvl';const pl=[...SOC.players.values()].map(v=>({n:cleanName(v.n,14)||'?',c:v.c,l:v.l|0})).concat(P&&SOC.uid&&!SOC.players.has(SOC.uid)?[{n:P.name,c:P.cls,l:P.lvl}]:[]).filter(p=>t==='lvl'||p.c===t).sort((a,b)=>b.l-a.l);
  if(pl.length<1)return html;const md=['#fff4b8,#e0a83a 55%,#7a4a12','#fff,#b8c0c8 55%,#5a6068','#ffd8b0,#c07a3a 55%,#5a3010'];const one=(p,i)=>p?`<div class="pd ${i===0?'p1':''}"><div class="md" style="background:radial-gradient(circle at 35% 30%,${md[i]})">${i+1}</div><b>${p.n}</b><div class="pmuted">${CLS[p.c]?CLS[p.c].n:''}</div><div class="lv">${p.l}</div><div class="pmuted">SEVİYE</div></div>`:'<div></div>';
  const pod=`<div class="pod">${one(pl[1],1)}${one(pl[0],0)}${one(pl[2],2)}</div>`;return html.replace('<div class="pcard" style="padding:6px 8px">',pod+'<div class="pcard" style="padding:6px 8px">');}catch(e){return html;}};}
ptMarket=function(){const t=PT.mtab||'one';const L=t==='one'?MK.filter(m=>m.hot):MK.filter(m=>m.c===t);const RC={efsun:'#e8b0ff55',paket:'#c48cff55',guc:'#5ac8ff44',iksir:'#ff5a5a44',binek:'#ffb04055',kolay:'#9fe08a44',tas:'#8fd0ff44'};
  const ic=(id,n)=>ITEMS[id]?`<span title="${ITEMS[id].name}"><img src="${iconUrl(id,0)}" alt=""><small>${n>1?'×'+n:''}</small></span>`:'';
  return `<h2>Market</h2><div class="pmuted" style="margin-bottom:16px">Ötüken TL ile al · satın alınanlar anında çantana gelir</div><div class="mk"><div class="mside"><div class="bal"><span>BAKİYEN</span><b>${tlFmt(ptTL())} TL</b><button class="pbtn" data-go="tl" style="margin-top:8px;width:100%">TL Yükle</button></div>
    ${MK_CAT.map(([k,n])=>`<button data-mtab="${k}" class="${t===k?'on':''}">${n}</button>`).join('')}</div>
    <div class="pgrid" style="grid-template-columns:repeat(auto-fill,minmax(230px,1fr))">${L.map(m=>`<div class="pcard pmi" style="--rc:${RC[m.c]||'#e8c06333'}">${m.hot?'<span class="phot">POPÜLER</span>':''}<div class="top"><div class="pics">${m.bag?`<span><img src="${iconUrl('box_gold',0)}" alt=""></span>`:(m.items||[]).slice(0,3).map(([id,n])=>ic(id,n)).join('')}</div></div>
      <div class="bd"><b>${m.n}</b><div class="pmuted">${m.d}</div><div class="ppr" style="margin-top:auto"><b>${tlFmt(m.tl)} TL</b><button class="pbtn" data-buy="${m.id}" ${ptTL()<m.tl||(m.bag&&P&&P.bagPages>=m.bag)?'disabled':''}>${m.bag&&P&&P.bagPages>=m.bag?'Sahipsin':'Satın al'}</button></div></div></div>`).join('')}</div></div>${pt2Foot()}`;};
{const o=ptOpen;ptOpen=function(tab){o(tab);const lg=document.querySelector('#portal .pt-logo');if(lg&&!lg.querySelector('i'))lg.insertAdjacentHTML('afterbegin','<i></i>');};}
{const r=ptRender;ptRender=function(){r();try{if(PT.tab==='home'){const c=document.querySelector('#portal .phero canvas');if(c&&typeof ldsDraw==='function'){const loop=()=>{if(!PT.open||PT.tab!=='home'||!c.isConnected){PT.raf=0;return;}if(c.width!==c.clientWidth)c.width=c.clientWidth;if(c.height!==c.clientHeight)c.height=c.clientHeight;LDS.t=(LDS.t||0)+.016;try{ldsDraw(c,LDS.t);}catch(e){}PT.raf=requestAnimationFrame(loop);};if(PT.raf)cancelAnimationFrame(PT.raf);PT.raf=requestAnimationFrame(loop);}}}catch(e){}};}
