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
function pt2ClsImg(cls){try{const k='pc'+cls;if(typeof PORT!=='undefined'&&PORT.img&&PORT.img[cls])return PORT.img[cls];if(IC2[k])return IC2[k];
  const c=document.createElement('canvas');c.width=c.height=160;const g=c.getContext('2d');
  const pal={war:['#e85a3a','#4a160c','#ffe08a'],nin:['#4cd8a0','#0c3428','#b4ffdf'],sura:['#b86cff','#2a0e46','#ecd2ff'],sham:['#ffca52','#462808','#fff3bd']}[cls]||['#e8c063','#2a1a0a','#fff0c0'];
  const bg=g.createRadialGradient(80,68,8,80,80,82);bg.addColorStop(0,pal[0]+'88');bg.addColorStop(.55,pal[1]);bg.addColorStop(1,'#090604');
  g.fillStyle=bg;g.fillRect(0,0,160,160);
  // ince rün halkası
  g.strokeStyle=pal[2]+'55';g.lineWidth=2;g.beginPath();g.arc(80,80,66,0,TAU);g.stroke();
  g.strokeStyle=pal[0]+'44';g.lineWidth=1;g.beginPath();g.arc(80,80,58,0,TAU);g.stroke();
  g.save();g.translate(80,82);g.lineJoin='round';g.lineCap='round';
  const met=g.createLinearGradient(-34,-40,34,40);met.addColorStop(0,'#fff8d6');met.addColorStop(.45,pal[2]);met.addColorStop(.8,pal[0]);met.addColorStop(1,'#4a280a');
  g.fillStyle=met;g.strokeStyle='#140a04';g.lineWidth=3;g.shadowColor=pal[0];g.shadowBlur=16;
  if(cls==='war'){// Büyük savaş kılıcı & miğfer tacı
    g.beginPath();g.moveTo(0,-46);g.lineTo(11,-18);g.lineTo(9,16);g.lineTo(24,16);g.lineTo(24,25);g.lineTo(6,25);g.lineTo(6,44);g.lineTo(-6,44);g.lineTo(-6,25);g.lineTo(-24,25);g.lineTo(-24,16);g.lineTo(-9,16);g.lineTo(-11,-18);g.closePath();g.fill();g.stroke();
    g.strokeStyle='#ffffff88';g.lineWidth=2;g.beginPath();g.moveTo(0,-38);g.lineTo(0,14);g.stroke();}
  else if(cls==='nin'){// Çapraz suikastçı hançerleri
    for(const s of [-1,1]){g.save();g.scale(s,1);g.rotate(.48);g.beginPath();g.moveTo(0,-46);g.quadraticCurveTo(14,-16,6,18);g.lineTo(16,18);g.lineTo(16,25);g.lineTo(4,25);g.lineTo(4,42);g.lineTo(-4,42);g.lineTo(-4,25);g.lineTo(-14,25);g.lineTo(-14,18);g.lineTo(-6,18);g.quadraticCurveTo(-8,-14,0,-46);g.closePath();g.fill();g.stroke();g.restore();}}
  else if(cls==='sura'){// Kara büyü hilali & rün kılıcı
    g.beginPath();g.arc(0,0,36,.4,TAU-.4);g.arc(10,0,28,TAU-.55,.55,true);g.closePath();g.fill();g.stroke();
    g.beginPath();g.moveTo(4,-42);g.lineTo(16,-6);g.lineTo(4,40);g.lineTo(-8,-6);g.closePath();g.fill();g.stroke();}
  else{// Şaman ejderha yelpazesi & güneş mührü
    g.beginPath();g.moveTo(0,22);g.arc(0,18,46,-Math.PI*.88,-Math.PI*.12);g.closePath();g.fill();g.stroke();
    g.strokeStyle='#2a1606';g.lineWidth=2;for(let i=-3;i<=3;i++){const a=-Math.PI/2+i*.34;g.beginPath();g.moveTo(0,20);g.lineTo(Math.cos(a)*44,18+Math.sin(a)*44);g.stroke();}
    g.fillStyle='#fff6cc';g.beginPath();g.arc(0,22,8,0,TAU);g.fill();g.stroke();}
  g.restore();return IC2[k]=c.toDataURL();}catch(e){}return '';}
ptHome=function(){const ev=evNowNext(4),hhmm=t=>new Date(t).toLocaleTimeString('tr-TR',{hour:'2-digit',minute:'2-digit'});const now=ev[0]&&ev[0].now?ev[0]:null;
  const online=(typeof SOC!=='undefined'?[...SOC.others.values()].filter(o=>o.show).length+1:1),reg=typeof SOC!=='undefined'?Math.max(SOC.players.size,1):1,cl=typeof SOC!=='undefined'?SOC.clans.size:0;
  const CC={war:'#8a2c1c',nin:'#1e4268',sura:'#582070',sham:'#1a5846'};
  const ROLE={war:'Yakın Dövüş · Tank & Fiziksel Güç',nin:'Hız · Kritik & Suikastçı',sura:'Kara Büyü · Kılıç & Lanet',sham:'Ejderha Ateşi · Şifa & Destek'};
  return `<div class="phero"><canvas></canvas><div class="in"><div class="ph-pill"><i></i><b>${online} ALP ÇEVRİMİÇİ</b><span>Sürüm ${window.OTUKEN_SURUM||''}</span></div>
     <h1>ÖTÜKEN</h1><div class="tg">BOZKURT'UN DESTANI</div><p>Erlik Han'ın kara taşları bozkıra düştü. Obanı koru, Metin taşlarını kır, zindanların derinliklerinde efsanevi silahlar ve nadir efsunlar ara.</p>
     <div class="ph-acts"><button class="pbtn big" onclick="ptClose()">▶ Oyuna Dön</button><button class="pbtn ghost big" data-go="market">💎 Nesne Market</button><button class="pbtn ghost big" data-go="rank">🏆 Sıralama</button><button class="pbtn ghost big" data-go="events">⏳ Etkinlikler</button></div></div></div>
   <div class="strip">
     <div class="st-it"><div class="st-ic live"><i></i></div><div><b>${online}</b><span>ÇEVRİMİÇİ ALP</span></div></div>
     <div class="st-it"><div class="st-ic">⚔</div><div><b>${fmt(reg)}</b><span>KAYITLI SAVAŞÇI</span></div></div>
     <div class="st-it"><div class="st-ic">🛡</div><div><b>${cl}</b><span>AKTİF KLAN</span></div></div>
     <div class="st-it"><div class="st-ic">✦</div><div><b>${EV_LIST.length}</b><span>DÜNYA ETKİNLİĞİ</span></div></div></div>
   <div class="sh"><h3><span class="sh-s">✦</span> Haberler & Öne Çıkanlar</h3><span class="pmuted">Sürüm ${window.OTUKEN_SURUM||''}</span></div>
   <div class="news">
     <div class="nw go" data-go="market"><div class="img" style="background:radial-gradient(80% 90% at 76% 32%,#582a68,#120d09)"><img src="${iconUrl('e_gokturk',0)}" alt=""></div><span class="tag">YENİ · 12 EFSUN</span><b>Efsun Kağıtları Yenilendi</b><p>Kutsama Küresi (5. efsun), Mühürlü Efsun, Yükseltme Kağıdı, sınıf odaklı efsunlar ve Gök Tengri Mührü hem canavarlardan hem Market'te!</p></div>
     <div class="nw go" data-go="events"><div class="img" style="background:radial-gradient(80% 90% at 70% 30%,#2a2452,#120d09)"><img src="${pt2Art('event')}" alt=""></div><span class="tag">${now?'ŞU AN CANLI':'SIRADAKİ ETKİNLİK'}</span><b>${now?now.e.n:(ev[0]?ev[0].e.n:'Dünya Etkinliği')}</b><p>${now?now.e.d:ev[0]?hhmm(ev[0].st)+' başlıyor · '+ev[0].e.d:''}</p></div>
     <div class="nw go" data-go="rank"><div class="img" style="background:radial-gradient(80% 90% at 70% 30%,#4a3010,#120d09)"><img src="${pt2Art('rank')}" alt=""></div><span class="tag">DENGELİ EXP</span><b>Zirveye Tırman</b><p>Dengeli seviye atlama sistemiyle 25–30 ve üstü seviyelere keyifle ulaş, Ötüken Sıralaması'nda tahtını al.</p></div></div>
   <div class="sh"><h3><span class="sh-s">✦</span> Dört Savaşçı Sınıfı</h3><button class="pbtn ghost" data-go="guide">Rehberde İncele</button></div>
   <div class="clsg">${Object.keys(CLS).map(c=>`<div class="cl" style="--cc:${CC[c]||'#3a2a1a'}"><div class="cl-ring">${pt2ClsImg(c)?`<img src="${pt2ClsImg(c)}" alt="">`:''}</div><div class="cl-bd"><h4>${CLS[c].n}</h4><div class="cl-role">${ROLE[c]||''}</div><div class="cl-sks">${(SKILLS[c]||[]).slice(0,3).map(s=>`<span>${s.n}</span>`).join('')}</div></div></div>`).join('')}</div>
   <div class="sh"><h3><span class="sh-s">✦</span> Etkinlik Takvimi</h3><button class="pbtn ghost" data-go="events">Tüm Takvimi Gör</button></div>
   <div class="pgrid">${ev.slice(0,4).map(x=>`<div class="pcard pev ${x.now?'now':''}" style="--ec:${x.e.col}"><div class="t">${x.now?'ŞİMDİ':hhmm(x.st)}</div><div class="ic" style="color:${x.e.col}">${x.e.ic}</div><div><b style="color:${x.e.col}">${x.e.n}</b><div class="pmuted">${x.e.d}</div></div></div>`).join('')}</div>
   ${pt2Foot()}`;};
function pt2Foot(){return `<div class="pfoot"><div><b>ÖTÜKEN</b>Tarayıcıda oynanan Türk mitolojisi 3B MMORPG'si.<br>© ${new Date().getFullYear()} Ötüken</div><div><b>PORTAL</b>Ana Sayfa · Sıralama · Etkinlikler · Rehber · Nesne Market</div><div><b>DESTEK</b>Ayarlar › Yardım · Oyun içi sohbet</div><div><b>YASAL</b>Kullanım şartları · Gizlilik · Lisanslar</div></div>`;}
ptRank=function(){const t=PT.rtab||'lvl';
  const pl=[...SOC.players.entries()].map(([id,v])=>({id,n:cleanName(v.n,14)||'?',c:v.c,l:v.l|0,k:v.k,cx:v.cx|0,seen:v.seen||0}));
  if(P&&SOC.uid&&!SOC.players.has(SOC.uid))pl.push({id:SOC.uid,n:P.name,c:P.cls,l:P.lvl,k:P.clan&&P.clan.id,cx:P.clanXp||0});
  const clsN=c=>CLS[c]?CLS[c].n:'—';
  const clsCol={war:'#ef7055',nin:'#5ad8a4',sura:'#c48aff',sham:'#ffd86b'};
  const tabs=[['lvl','Genel',pl.length],['war','Savaşçı',pl.filter(p=>p.c==='war').length],['nin','Ninja',pl.filter(p=>p.c==='nin').length],['sura','Sura',pl.filter(p=>p.c==='sura').length],['sham','Şaman',pl.filter(p=>p.c==='sham').length],['clan','Klanlar',SOC.clans.size]];
  let pod='',head='',rows='';
  const medal=['#fff6c4,#e8b03a 52%,#7a4a10','#ffffff,#c4ccd4 52%,#565e68','#ffe0ba,#c87c3a 52%,#5c3010'];
  const crown=['👑','✦','◈'];
  if(t==='clan'){
    const cl=[...SOC.clans.entries()].map(([id,v])=>({id,n:cleanName(v.n||v.name,18)||'Klan',col:v.col||v.c||'#d9a548',xp:0,m:0,top:0}));
    const by=new Map(cl.map(c=>[c.id,c]));for(const p of pl)if(p.k&&by.has(p.k)){const c=by.get(p.k);c.xp+=p.cx;c.m++;c.top=Math.max(c.top,p.l);}
    cl.sort((a,b)=>b.xp-a.xp||b.m-a.m);
    if(cl.length){const one=(c,i)=>c?`<div class="pd p${i+1}" style="--pc:${okColor(c.col)}"><div class="pd-cr">${crown[i]}</div><div class="md" style="background:radial-gradient(circle at 35% 30%,${medal[i]})">${i+1}</div><b style="color:${okColor(c.col)}">${c.n}</b><div class="pmuted">${c.m} Üye · En Yüksek Sv. ${c.top||'—'}</div><div class="lv">${fmt(c.xp)}</div><div class="pmuted">KLAN TECRÜBESİ</div></div>`:'<div></div>';
      pod=`<div class="pod">${one(cl[1],1)}${one(cl[0],0)}${one(cl[2],2)}</div>`;}
    head='<tr><th style="width:62px">Sıra</th><th>Klan Adı</th><th>Üye</th><th>En Yüksek Sv.</th><th style="text-align:right">Klan Tecrübesi</th></tr>';
    rows=cl.slice(0,100).map((c,i)=>`<tr class="${P&&P.clan&&P.clan.id===c.id?'me':''}"><td><div class="prk ${i<3?'r'+(i+1):''}">${i+1}</div></td><td><b style="color:${okColor(c.col)}">${c.n}</b></td><td>${c.m}</td><td><span class="rk-lv">Sv. ${c.top||'—'}</span></td><td style="text-align:right"><b style="color:#ffe08a">${fmt(c.xp)}</b></td></tr>`).join('');
  }else{
    let L=t==='lvl'?pl.slice():pl.filter(p=>p.c===t);L.sort((a,b)=>b.l-a.l||b.cx-a.cx);
    if(L.length){const one=(p,i)=>{if(!p)return '<div></div>';const cl=p.k&&SOC.clans.get(p.k);const av=pt2ClsImg(p.c);
      return `<div class="pd p${i+1}" style="--pc:${clsCol[p.c]||'#e8c063'}"><div class="pd-cr">${crown[i]}</div><div class="pd-av">${av?`<img src="${av}" alt="">`:''}<div class="md" style="background:radial-gradient(circle at 35% 30%,${medal[i]})">${i+1}</div></div><b>${p.n}</b><div class="pd-meta"><span class="rk-cls" style="--cc:${clsCol[p.c]||'#e8c063'}">${clsN(p.c)}</span>${cl?`<span class="rk-cl" style="color:${okColor(cl.col||cl.c)}">&lt;${cleanName(cl.n||cl.name,12)}&gt;</span>`:''}</div><div class="lv">Sv. ${p.l}</div></div>`;};
      pod=`<div class="pod">${one(L[1],1)}${one(L[0],0)}${one(L[2],2)}</div>`;}
    head='<tr><th style="width:62px">Sıra</th><th>Savaşçı</th><th>Sınıf</th><th>Klan</th><th style="text-align:right">Seviye</th></tr>';
    rows=L.slice(0,100).map((p,i)=>{const cl=p.k&&SOC.clans.get(p.k);const me=p.id===SOC.uid;
      return `<tr class="${me?'me':''}"><td><div class="prk ${i<3?'r'+(i+1):''}">${i+1}</div></td><td><b>${p.n}</b>${me?' <span class="rk-me">SEN</span>':''}</td><td><span class="rk-cls" style="--cc:${clsCol[p.c]||'#e8c063'}">${clsN(p.c)}</span></td><td>${cl?`<span class="rk-cl" style="color:${okColor(cl.col||cl.c)}">&lt;${cleanName(cl.n||cl.name,16)}&gt;</span>`:'<span class="pmuted">—</span>'}</td><td style="text-align:right"><span class="rk-lv">Sv. ${p.l}</span></td></tr>`;}).join('');
  }
  return `<div class="pt-hd"><div><h2>Ötüken Sıralaması</h2><div class="pmuted">Diyarın en güçlü Alpleri ve klanları · sunucudan canlı güncellenir</div></div>
    <div class="pt-hd-st"><span><b>${fmt(pl.length)}</b> Kayıtlı Alp</span><span><b>${fmt(SOC.clans.size)}</b> Klan</span></div></div>
    <div class="pseg">${tabs.map(([k,n,c])=>`<button data-rtab="${k}" class="${t===k?'on':''}">${n}<em>${c}</em></button>`).join('')}</div>
    ${pod}<div class="pcard rk-wrap"><table class="rk-tbl">${head}${rows||'<tr><td colspan="5" class="pmuted" style="padding:28px;text-align:center">Henüz sıralama verisi yok — sunucuya bağlanınca liste dolar.</td></tr>'}</table></div>${pt2Foot()}`;};
ptEvents=function(){const t=Date.now(),slot=Math.floor(t/EV_SLOT);
  const curStart=slot*EV_SLOT,curEnd=curStart+EV_LEN,isNow=t<curEnd,curE=evOf(slot),nextE=evOf(slot+1);
  const remMin=Math.max(1,Math.ceil((isNow?curEnd-t:(slot+1)*EV_SLOT-t)/60000));
  const hero=isNow
    ?`<div class="ev-hero live" style="--ec:${curE.col}"><div class="ev-h-ic">${curE.ic}</div><div class="ev-h-bd"><span class="ev-badge live">● ŞU AN CANLI · ${remMin} DAKİKA KALDI</span><h3>${curE.n}</h3><p>${curE.d}</p></div><div class="ev-h-tm"><b>12 DK</b><span>SÜRE</span></div></div>`
    :`<div class="ev-hero" style="--ec:${nextE.col}"><div class="ev-h-ic">${nextE.ic}</div><div class="ev-h-bd"><span class="ev-badge">⏳ ${remMin} DAKİKA SONRA BAŞLIYOR</span><h3>${nextE.n}</h3><p>${nextE.d}</p></div><div class="ev-h-tm"><b>${new Date((slot+1)*EV_SLOT).toLocaleTimeString('tr-TR',{hour:'2-digit',minute:'2-digit'})}</b><span>BAŞLANGIÇ</span></div></div>`;
  let h='',day='';
  for(let i=0;i<36;i++){const s=slot+i,st=s*EV_SLOT,e=evOf(s),now=i===0&&t-st<EV_LEN;if(i===0&&!now&&t-st>=EV_LEN)continue;
    const d=new Date(st),dk=d.toLocaleDateString('tr-TR',{weekday:'long',day:'numeric',month:'long'});
    if(dk!==day){if(day)h+='</div>';day=dk;h+=`<div class="ev-day"><span>✦</span>${dk}<i></i></div><div class="ev-grid">`;}
    h+=`<div class="pcard pev ${now?'now':''}" style="--ec:${e.col}"><div class="t">${now?'ŞİMDİ':d.toLocaleTimeString('tr-TR',{hour:'2-digit',minute:'2-digit'})}<small>12 dk</small></div><div class="ic" style="color:${e.col}">${e.ic}</div><div class="ev-tx"><b style="color:${e.col}">${e.n}</b>${now?' <span class="ev-nowtag">CANLI</span>':''}<div class="pmuted">${e.d}</div></div></div>`;}
  if(day)h+='</div>';
  return `<div class="pt-hd"><div><h2>Dünya Etkinlik Takvimi</h2><div class="pmuted">${EV_LIST.length} farklı etkinlik · her yarım saatte bir, tüm kanallarda eşzamanlı</div></div></div>${hero}${h}${pt2Foot()}`;};
ptTopup=function(){
  const tiers=[
    {nm:'Alp Kesesi',ic:'box_gold',col:'#c89652',tag:''},
    {nm:'Bozkurt Kesesi',ic:'box_gold',col:'#5ac8ff',tag:'+%4 HEDİYE'},
    {nm:'Sancak Sandığı',ic:'e_kutsama',col:'#6fdc8c',tag:'+%8 HEDİYE'},
    {nm:'Ejder Hazinesi',ic:'e_rare',col:'#ff6a4a',tag:'EN ÇOK SATAN',best:1},
    {nm:'Kağan Hazinesi',ic:'e_kilit',col:'#c98cff',tag:'+%16 HEDİYE'},
    {nm:'Gök Tengri Hazinesi',ic:'e_gokturk',col:'#ffe478',tag:'EN AVANTAJLI · +%20',best:2}];
  return `<div class="tl-hero"><div><span class="tl-k">ÖTÜKEN HAZİNESİ</span><h2>Ötüken TL Yükle</h2><p class="pmuted">Ötüken TL ile Nesne Market'ten 12 çeşit efsun kağıdı, Kutsama Küresi, Gök Tengri Mührü, binek, yoldaş ve çanta genişletmeleri alabilirsin.</p></div>
    <div class="tl-bal-box"><div class="nm-coin big">TL</div><div><small>MEVCUT BAKİYEN</small><b>${tlFmt(ptTL())} TL</b></div><button class="pbtn ghost" data-go="market">Markete Git</button></div></div>
   <div class="tl-grid">${TL_PKG.map(([v,b,p],i)=>{const tr=tiers[i]||tiers[0];
     return `<div class="pcard tl-card ${tr.best===1?'best':tr.best===2?'king':''}" style="--tc:${tr.col}">${tr.tag?`<span class="tl-rib">${tr.tag}</span>`:''}
       <div class="tl-art"><img src="${iconUrl(tr.ic,0)}" alt=""></div>
       <div class="tl-nm">${tr.nm}</div>
       <div class="tl-val"><i class="nm-coin">TL</i><b>${tlFmt(v)}</b><span>TL</span></div>
       <div class="tl-bon">${b?`+${tlFmt(b)} TL Hediye · Toplam ${tlFmt(v+b)} TL`:'Standart Paket'}</div>
       <div class="tl-pr">${p} ₺</div>
       <button class="pbtn tl-btn" data-pkg="${i}">Yükle · ${p} ₺</button></div>`;}).join('')}</div>
   <div class="tl-safe"><span>🛡</span><div><b>Güvenli Ödeme Altyapısı</b><p>Ödemeler lisanslı ödeme kuruluşu (iyzico / PayTR) üzerinden şifreli olarak alınacaktır. Kart bilgilerin oyuna hiçbir zaman girilmez ve saklanmaz. Ödeme entegrasyonu tamamlanana kadar gerçek ödeme alınmaz; her gün girişte <b>+5 TL</b> ücretsiz hediye kazanırsın.</p></div></div>
   ${pt2Foot()}`;};
ptMarket=function(){const t=PT.mtab||'one';const L=t==='one'?MK.filter(m=>m.hot):MK.filter(m=>m.c===t);const RC={efsun:'#e8b0ff55',paket:'#c48cff55',guc:'#5ac8ff44',iksir:'#ff5a5a44',binek:'#ffb04055',kolay:'#9fe08a44',tas:'#8fd0ff44'};
  const ic=(id,n)=>ITEMS[id]?`<span title="${ITEMS[id].name}"><img src="${iconUrl(id,0)}" alt=""><small>${n>1?'×'+n:''}</small></span>`:'';
  return `<h2>Market</h2><div class="pmuted" style="margin-bottom:16px">Ötüken TL ile al · satın alınanlar anında çantana gelir</div><div class="mk"><div class="mside"><div class="bal"><span>BAKİYEN</span><b>${tlFmt(ptTL())} TL</b><button class="pbtn" data-go="tl" style="margin-top:8px;width:100%">TL Yükle</button></div>
    ${MK_CAT.map(([k,n])=>`<button data-mtab="${k}" class="${t===k?'on':''}">${n}</button>`).join('')}</div>
    <div class="pgrid" style="grid-template-columns:repeat(auto-fill,minmax(230px,1fr))">${L.map(m=>`<div class="pcard pmi" style="--rc:${RC[m.c]||'#e8c06333'}">${m.hot?'<span class="phot">POPÜLER</span>':''}<div class="top"><div class="pics">${m.bag?`<span><img src="${iconUrl('box_gold',0)}" alt=""></span>`:(m.items||[]).slice(0,3).map(([id,n])=>ic(id,n)).join('')}</div></div>
      <div class="bd"><b>${m.n}</b><div class="pmuted">${m.d}</div><div class="ppr" style="margin-top:auto"><b>${tlFmt(m.tl)} TL</b><button class="pbtn" data-buy="${m.id}" ${ptTL()<m.tl||(m.bag&&P&&P.bagPages>=m.bag)?'disabled':''}>${m.bag&&P&&P.bagPages>=m.bag?'Sahipsin':'Satın al'}</button></div></div></div>`).join('')}</div></div>${pt2Foot()}`;};
{const o=ptOpen;ptOpen=function(tab){o(tab);const lg=document.querySelector('#portal .pt-logo');if(lg&&!lg.querySelector('i'))lg.insertAdjacentHTML('afterbegin','<i></i>');};}
{const r=ptRender;ptRender=function(){r();try{if(PT.tab==='home'){const c=document.querySelector('#portal .phero canvas');if(c&&typeof ldsDraw==='function'){const loop=()=>{if(!PT.open||PT.tab!=='home'||!c.isConnected){PT.raf=0;return;}if(c.width!==c.clientWidth)c.width=c.clientWidth;if(c.height!==c.clientHeight)c.height=c.clientHeight;LDS.t=(LDS.t||0)+.016;try{ldsDraw(c,LDS.t);}catch(e){}PT.raf=requestAnimationFrame(loop);};if(PT.raf)cancelAnimationFrame(PT.raf);PT.raf=requestAnimationFrame(loop);}}}catch(e){}};}
