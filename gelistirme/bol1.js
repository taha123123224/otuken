// ================= BOLUM v10.73: AYRI HARİTALAR =================
// Her bölüm kendi başına, tam boy (880x880) ayrı bir haritadır: ortada kasabası, kenarlarında geçilmez dağlar, içi tamamen
// o bölümün doğası ve canlıları (merkezden uzaklaştıkça zorlaşır). Bölümler arasında yalnızca kasabadaki BÖLÜM KAPISI'ndan
// geçilir: yükleme ekranı çıkar, oyun yeni haritayı oluşturur ve kaldığın yerden kendiliğinden devam eder.
// Çok oyunculuda her haritanın kendi odası vardır (aynı kanal + aynı harita = aynı dünya).
const BMAP=(()=>{let m=1;try{m=+localStorage.getItem('otuken-harita')||1;}catch(e){}return m>=1&&m<=5?m|0:1;})();
const BOLUM={L:[
  {id:1,n:'Yongan Vadisi',de:"Yongan Vadisi'nde",z:[0,1],lv:1,ar:'Sv. 1–15',c:'#9fe08a',tn:'Yongan Köyü',ks:'Yongan',
   d:'Bozkurt soyunun yurdu. Uçsuz bucaksız bambu ormanları ve kurt sürüleri; ilk avlarını yap, Köy Muhafızı\'nın görevlerini tamamla.'},
  {id:2,n:'Derin Orman',de:"Derin Orman'da",z:[2,5],lv:15,ar:'Sv. 15–25',c:'#6fd0a0',tn:'Bozkurt Kampı',ks:'Bozkurt Kampı',k:50,
   d:'Güneşin zor süzüldüğü kadim, kocaman bir orman. Alfa kurtlar, ayılar ve ork savaşçıları; Maymun Zindanı ve Büyük Pazar burada.'},
  {id:3,n:'Kızıl Vadi',de:"Kızıl Vadi'de",z:[3,6],lv:25,ar:'Sv. 25–40',c:'#ff9a6a',tn:'Kızıl Hisar',ks:'Kızıl Hisar',k:100,m:2,
   d:'Kızıl kayalıklar ve lanetli savaş alanları. Hayaletler ve şeytanlar dolaşır; Örümcek Mağarası burada açılır.'},
  {id:4,n:'Buzul Dağları',de:"Buzul Dağları'nda",z:[4,10,8,14],lv:40,ar:'Sv. 40–55',c:'#9fd8ff',tn:'Ak Kale',ks:'Ak Kale',k:150,m:3,
   d:'Karlı doruklar ve doğusunda sisli bataklıklar. Buz kurtları, yetiler ve cadılar; Buzul Mağarası ile Kara Tapınak burada.'},
  {id:5,n:'Uzak Diyarlar',de:"Uzak Diyarlar'da",z:[9,11,12,13,15],lv:55,ar:'Sv. 55+',c:'#e0a8ff',tn:'Gök Ordu',ks:'Gök Ordu',k:200,m:5,
   d:'Kurgan Bozkırı, Ay Ormanı, Kızıl Kanyon ve Kara Yayla tek bir dev haritada. Erlik\'in en güçlü kulları ve Ateş Kalesi.'}],
  kapi:[],msgT:0,kp:null};
const blB=id=>BOLUM.L[id-1];
const BL_B=blB(BMAP),BL_KASABA=BL_B.ks;
function blOda(n){return BMAP>1?'ch'+n+'b'+BMAP:'ch'+n;}
function blAcik(id){return !!(P&&P.bolum&&P.bolum.a.indexOf(id)>=0);}
function blSt(){if(!P)return null;if(!P.bolum||!Array.isArray(P.bolum.a))P.bolum={a:[1],k:{},m:{},v:2};return P.bolum;}
function blSart(b){const s=blSt(),pr=blB(b.id-1),out=[];if(!s)return out;
  out.push([`Seviye ${b.lv}`,P.lvl>=b.lv,`${Math.min(P.lvl,b.lv)}/${b.lv}`]);
  if(pr&&b.k){const n=s.k[pr.id]||0;out.push([`${pr.de} ${b.k} canavar yen`,n>=b.k,`${Math.min(n,b.k)}/${b.k}`]);}
  if(pr&&b.m){const n=s.m[pr.id]||0;out.push([`${pr.de} ${b.m} metin taşı kır`,n>=b.m,`${Math.min(n,b.m)}/${b.m}`]);}
  if(pr&&!blAcik(pr.id))out.unshift([`Önce ${pr.n} açılmalı`,false,'']);
  return out;}
const blHazir=b=>blSart(b).every(x=>x[1]);

// ---------- dünya üretimi: bu haritanın bölgeleri ----------
const BL_DGMAP={5:2,6:3,8:4,14:4,15:5};
const BL_DR={1:[12,40],2:[40,56],3:[56,80],4:[80,103],9:[103,158],10:[103,158],11:[103,158],12:[103,158],13:[103,158]};
const BL_ZC0=zoneCalc;
zoneCalc=function(tx,ty){const z=BL_ZC0(tx,ty);if(z===0||z===7)return z;if(BL_DGMAP[z]!=null)return z;
  const a=Math.atan2(ty+.5-VCY,tx+.5-VCX);
  switch(BMAP){case 1:return 1;case 2:return 2;case 3:return 3;case 4:return (a>-.6&&a<1.0)?10:4;
    default:if(a>-Math.PI/2+.1&&a<.23)return 9;if(a>=.23&&a<2.35)return 11;if(a>=2.35||a<-2.45)return 12;return 13;}};
// canavar türü: merkezden uzaklık, bölgenin eski seviye aralığına yayılır (kasabaya yakın kolay, kenarlara doğru zor)
const BL_TF0=typeFor;
typeFor=function(z,d){const r=BL_DR[z];if(r&&d!=null){const f=Math.max(0,Math.min(1,(d-12)/(158-12)));d=r[0]+f*(r[1]-r[0]);}return BL_TF0(z,d);};
function blWant(){return [{1:420},{2:420},{3:420},{4:300,10:150},{9:110,11:110,12:110,13:110}][BMAP-1];}
{const gm=genMap;genMap=function(){const r=gm.apply(this,arguments);try{
    // yalnızca bu haritanın zindan kapıları
    for(let i=GATES.length-1;i>=0;i--){const g=GATES[i],d=DG[g.dg];if(d&&BL_DGMAP[d.z]!==BMAP)GATES.splice(i,1);}
    // ışınlayıcı: kasaba, obalar ve bu haritanın zindan kapıları / uzak bölgeleri
    const keep={1:[],2:[],3:[],4:['snow','swamp'],5:['steppe','moon','canyon','highland']}[BMAP];
    for(let i=TELE_DEST.length-1;i>=0;i--){const t=TELE_DEST[i];if(t.id==='village'){t.n=BL_B.tn;continue;}if(/^vk_/.test(t.id)||keep.indexOf(t.id)>=0)continue;
      if(/^g_/.test(t.id)){const k=t.id.slice(2);if(DG[k]&&BL_DGMAP[DG[k].z]===BMAP)continue;}TELE_DEST.splice(i,1);}
    for(const z in BL_DGMAP)if(BL_DGMAP[z]!==BMAP&&spawnPts[z])spawnPts[z].length=0; // başka haritanın zindanı boş kalır
    for(const k in BOSS_AT){const [bx,by]=BOSS_AT[k];const z0=BL_ZC0(bx,by);if(BL_B.z.indexOf(z0)<0)delete BOSS_AT[k];}
    ZONE_N[0]=BL_B.tn;
  }catch(e){console.warn('bolum harita',e);}return r;};}
{const iw=initWorld;initWorld=function(){const r=iw.apply(this,arguments);try{const zs=Object.keys(blWant()).map(Number);for(let k=0;k<12;k++)spawnMetin(zs[k%zs.length]);}catch(e){}return r;};}
try{if(typeof MP2_Z!=='undefined')for(const z in MP2_Z){if(BL_B.z.indexOf(+z)<0)delete MP2_Z[z];else MP2_Z[z][1]=BL_B.ar;}}catch(e){}

// ---------- haritalar arası geçiş (yeniden yükleme + kendiliğinden devam) ----------
const BL_GEC=(()=>{try{const v=JSON.parse(sessionStorage.getItem('otk-gec')||'null');if(v&&Date.now()-v.t<90000)return v;}catch(e){}return null;})();
function blHaritaIcin(p){if(!p)return 1;let b=p.bolum;
  if(!b||!Array.isArray(b.a)){b=p.bolum={a:[1],k:{},m:{},v:2};}
  if(!b.v2){b.v2=1;for(const x of BOLUM.L)if((p.lvl||1)>=x.lv&&b.a.indexOf(x.id)<0)b.a.push(x.id);b.a.sort();if(!b.h){b.h=Math.max(...b.a);b.varis=1;if((p.lvl||1)>=5)b.ilk=1;}}
  if(!b.h||b.a.indexOf(b.h)<0){b.h=Math.max(...b.a);b.varis=1;}
  return b.h;}
function blGit(m,slot,ch,sv){const b=blB(m);try{if(sv){sv.p.played=Date.now();store.setItem(slotKey(slot),JSON.stringify(sv));}}catch(e){}
  try{localStorage.setItem('otuken-harita',String(m));sessionStorage.setItem('otk-gec',JSON.stringify({slot,ch:ch||0,t:Date.now(),m}));}catch(e){}
  BOLUM.gidiyor=1;blYukle(b,true);setTimeout(()=>{try{location.reload();}catch(e){}},900);}
{const pc=pickChannel;pickChannel=function(n){BOLUM.ch=n;return pc.apply(this,arguments);};}
{const sg=startGame;startGame=function(sv){
  try{if(sv&&sv.p){const m=blHaritaIcin(sv.p);if(m!==BMAP){blGit(m,CUR_SLOT,BOLUM.ch||0,sv);return;}}}catch(e){console.warn('bolum',e);}
  const r=sg.apply(this,arguments);
  try{const s=blSt();if(!sv){s.v2=1;s.a=[1];s.h=1;if(BMAP!==1){s.varis=1;save();blGit(1,CUR_SLOT,BOLUM.ch||0,null);return r;}}
    s.h=BMAP;blKapiKur();if(s.varis){delete s.varis;const [x,y]=blVaris();P.x=x;P.y=y;cam.x=x;cam.y=y;}
    BOLUM.ilkGoster=!!s.ilk;delete s.ilk;save();setTimeout(()=>{blKart();if(BOLUM.ilkGoster)setTimeout(blGoc,2200);},1200);}catch(e){console.warn('bolum',e);}
  return r;};}
// yeniden yüklemeden sonra: menüyü atla, karakteri aç, kanala gir
if(BL_GEC){try{sessionStorage.removeItem('otk-gec');}catch(e){}
  const iv=setInterval(()=>{try{if(typeof state==='undefined')return;if(state==='menu'&&typeof loadSave==='function'){const sv=loadSave(BL_GEC.slot);if(!sv){clearInterval(iv);return;}clearInterval(iv);
      CUR_SLOT=BL_GEC.slot;try{document.querySelectorAll('.modal').forEach(m=>m.hidden=true);}catch(e){}startGame(sv);
      const t0=Date.now(),jv=setInterval(()=>{if(SOC.room&&!SOC.chJoining){clearInterval(jv);if(BL_GEC.ch>0&&!SOC.ch)joinChannel(BL_GEC.ch);}else if(Date.now()-t0>20000)clearInterval(jv);},400);}}catch(e){console.warn(e);}},250);}

// ---------- görsel stil ----------
{const st=document.createElement('style');st.textContent=`
#blKilit{position:fixed;left:50%;top:92px;transform:translateX(-50%);z-index:7800;min-width:340px;max-width:92vw;padding:12px 18px 12px;border-radius:12px;pointer-events:none;
  background:linear-gradient(180deg,#2a0e0af2,#120605f4);border:1px solid #ff7a5a;box-shadow:0 0 0 1px #000,0 12px 36px #000c,0 0 26px #ff5a3a33;color:#f3dcc4;font:600 14px/1.5 'Alegreya Sans',sans-serif;opacity:0;transition:opacity .25s}
#blKilit.on{opacity:1}
#blKilit b{display:block;font:700 17px 'Cinzel',serif;color:#ffb08a;letter-spacing:.04em;margin-bottom:4px}
#blKilit .r{display:flex;gap:10px;align-items:center}#blKilit .r i{font-style:normal;width:16px;text-align:center}
#blKilit .r.ok{color:#a8e69a}#blKilit .r em{margin-left:auto;font-style:normal;color:#e8c38a;font-weight:700}
#blKart{position:fixed;left:50%;top:12%;transform:translateX(-50%);z-index:7700;text-align:center;pointer-events:none;opacity:0;transition:opacity .9s;font-family:'Cinzel',serif}
#blKart.on{opacity:1}
#blKart small{display:block;font:700 13px 'Cinzel',serif;letter-spacing:.42em;color:#e8c38a;text-shadow:0 2px 8px #000}
#blKart b{display:block;font:700 44px 'Cinzel',serif;letter-spacing:.08em;background:linear-gradient(180deg,#fff,#ffe1a0 55%,#c8923e);-webkit-background-clip:text;background-clip:text;-webkit-text-fill-color:transparent;filter:drop-shadow(0 3px 10px #000)}
#blKart span{display:block;margin-top:2px;font:600 15px 'Alegreya Sans';color:#f0e4c8;text-shadow:0 2px 6px #000}
#blKart hr{width:260px;margin:8px auto;border:0;height:1px;background:linear-gradient(90deg,transparent,#e8c38a,transparent)}
#blAc{position:fixed;inset:0;z-index:9100;display:grid;place-items:center;background:radial-gradient(ellipse at center,#1a0f06ee,#000f);animation:blF .6s ease-out}
@keyframes blF{from{opacity:0}}
#blAc .bx{width:min(720px,92vw);text-align:center;color:#eadcbc;font:500 15px/1.6 'Alegreya Sans',sans-serif}
#blAc .t1{font:700 14px 'Cinzel',serif;letter-spacing:.5em;color:#e8c38a}
#blAc .t2{font:700 52px/1.1 'Cinzel',serif;letter-spacing:.06em;margin:8px 0 2px;background:linear-gradient(180deg,#fff,#ffe1a0 55%,#c8923e);-webkit-background-clip:text;background-clip:text;-webkit-text-fill-color:transparent;filter:drop-shadow(0 4px 14px #000)}
#blAc .t3{font:700 16px 'Cinzel',serif;color:var(--bc,#ffd98a);letter-spacing:.08em}
#blAc hr{width:340px;margin:16px auto;border:0;height:1px;background:linear-gradient(90deg,transparent,#e8c38a,transparent)}
#blAc .ch{display:flex;flex-wrap:wrap;gap:6px;justify-content:center;margin:12px 0}
#blAc .ch span{padding:3px 10px;border-radius:999px;border:1px solid #5a4226;background:#ffffff08;font-size:13px}
#blAc .bt{display:flex;gap:10px;justify-content:center;margin-top:18px}
.blbtn{border:1px solid #8a6a3a;background:#1a120b;color:#f2dca8;border-radius:9px;padding:8px 18px;font:700 14px 'Alegreya Sans';cursor:pointer}
.blbtn.pri{background:linear-gradient(180deg,#c0843a,#6a3e12);border-color:#ffd98a;color:#fff6dc}
.blbtn:hover{filter:brightness(1.15)}
#blP{position:fixed;inset:0;z-index:9050;display:grid;place-items:center;background:#000b;backdrop-filter:blur(3px)}
#blP .bx{width:min(900px,94vw);max-height:88vh;display:grid;grid-template-columns:280px 1fr;grid-template-rows:auto 1fr;border-radius:12px;overflow:hidden;
  background:linear-gradient(180deg,#1d150e,#0c0906);border:1px solid #c99d58;box-shadow:0 0 0 1px #000,0 0 0 4px #2a1d10,0 30px 80px #000e;color:#eadcbc;font:500 14.5px/1.55 'Alegreya Sans',sans-serif}
#blP header{grid-column:1/3;display:flex;align-items:center;gap:12px;padding:12px 16px;border-bottom:1px solid #5a4226;background:linear-gradient(180deg,#2a1e12,#150f09)}
#blP header b{font:700 20px 'Cinzel',serif;letter-spacing:.08em;color:#ffe1a0;flex:1}
#blP nav{padding:10px;border-right:1px solid #3d2c19;overflow:auto}
#blP nav button{display:grid;grid-template-columns:34px 1fr;gap:2px 10px;width:100%;padding:9px 10px;margin-bottom:6px;border-radius:9px;border:1px solid #3a2b19;background:#ffffff05;color:#d8c8a4;cursor:pointer;text-align:left;font:600 14px 'Alegreya Sans'}
#blP nav button i{grid-row:1/3;width:34px;height:34px;border-radius:50%;display:grid;place-items:center;font:700 15px 'Cinzel',serif;font-style:normal;color:#1a0e04;background:var(--bc)}
#blP nav button.kil i{background:#3a3027;color:#9a8a70}
#blP nav button small{color:#a8977a;font-weight:500}
#blP nav button.on{border-color:#d8aa5c;background:linear-gradient(90deg,#3a2210,#1a1008)}
#blP article{padding:18px 24px;overflow:auto}
#blP h3{margin:0;font:700 26px 'Cinzel',serif;color:var(--bc,#ffd98a)}
#blP .alt{color:#c9b58e;margin-bottom:10px}
#blP h4{margin:14px 0 6px;font:700 14px 'Cinzel',serif;letter-spacing:.06em;color:#ffd98a}
#blP .sr{display:flex;gap:10px;align-items:center;padding:6px 10px;border-radius:8px;background:#ffffff06;border:1px solid #3a2b19;margin-bottom:5px}
#blP .sr.ok{border-color:#3d6a32;color:#b8eaa8}#blP .sr em{margin-left:auto;font-style:normal;font-weight:700;color:#e8c38a}
#blP .bar{height:5px;border-radius:3px;background:#2a2016;overflow:hidden;margin-top:3px}#blP .bar i{display:block;height:100%;background:linear-gradient(90deg,#c0843a,#ffd98a)}
#blP .ch{display:flex;flex-wrap:wrap;gap:6px}#blP .ch span{padding:3px 10px;border-radius:999px;border:1px solid #5a4226;background:#ffffff08;font-size:13px}
#blP .rozet{display:inline-block;margin-left:8px;padding:2px 10px;border-radius:999px;font:700 12px 'Alegreya Sans';vertical-align:middle}
`;document.head.appendChild(st);}
{const st=document.createElement('style');st.textContent=`
#blYuk{position:fixed;inset:0;z-index:9500;display:grid;place-items:center;background:radial-gradient(ellipse at center,#1a1008,#050302 75%);opacity:0;transition:opacity .45s}
#blYuk.on{opacity:1}#blYuk.off{opacity:0}
#blYuk .bx{text-align:center;width:min(640px,90vw);color:#eadcbc;font:500 15px/1.6 'Alegreya Sans',sans-serif}
#blYuk small{font:700 13px 'Cinzel',serif;letter-spacing:.5em;color:#e8c38a}
#blYuk b{display:block;font:700 56px/1.1 'Cinzel',serif;letter-spacing:.06em;margin:8px 0 4px;background:linear-gradient(180deg,#fff,#ffe1a0 55%,#c8923e);-webkit-background-clip:text;background-clip:text;-webkit-text-fill-color:transparent;filter:drop-shadow(0 4px 14px #000)}
#blYuk span{font:700 16px 'Cinzel',serif;color:var(--bc)}
#blYuk .bar{width:340px;height:4px;margin:22px auto 16px;border-radius:2px;background:#2a2016;overflow:hidden}
#blYuk .bar i{display:block;height:100%;width:0;background:linear-gradient(90deg,#c0843a,#ffd98a);animation:blBar 1.6s ease-out forwards}
@keyframes blBar{to{width:100%}}
#blYuk p{color:#c9b58e}
`;document.head.appendChild(st);}
// ---------- sayım (bu haritada yenilen canavar / kırılan metin) ----------
{const km=killMob;killMob=function(m){const r=km.apply(this,arguments);try{if(P&&m){const s=blSt();if(s){if(m.metin)s.m[BMAP]=(s.m[BMAP]||0)+1;else s.k[BMAP]=(s.k[BMAP]||0)+1;}}}catch(e){}return r;};}

// ---------- uyarı, tanıtım, başlık kartı, yükleme ekranı ----------
function blUyari(b){const now=performance.now();let el=document.getElementById('blKilit');if(!el){el=document.createElement('div');el.id='blKilit';document.body.appendChild(el);}
  el.innerHTML=`<b>🔒 ${b.n} · Bölüm ${b.id}</b>${blSart(b).map(([t,ok,pr])=>`<div class="r ${ok?'ok':''}"><i>${ok?'✓':'✗'}</i>${t}<em>${pr}</em></div>`).join('')}`;
  if(now-BOLUM.msgT>1500){try{AU.play('err');}catch(e){}}BOLUM.msgT=now;el.classList.add('on');clearTimeout(BOLUM.ut);BOLUM.ut=setTimeout(()=>el.classList.remove('on'),3200);}
function blTurler(b){const out=[];try{for(const z of b.z){if(z===0)continue;const r=BL_DR[z]||[0,40];for(let i=0;i<6;i++){const d=r[0]+(r[1]-r[0])*(i+.5)/6;const t=BL_TF0(z,d),n=MD[t]&&MD[t].n;if(n&&out.indexOf(n)<0)out.push(n);}}}catch(e){}return out.slice(0,9);}
function blEkran(b,o={}){document.getElementById('blAc')?.remove();const el=document.createElement('div');el.id='blAc';el.style.setProperty('--bc',b.c);
  const cn=blTurler(b),zn=b.z.map(z=>z===0?null:ZONE_N[z]).filter(Boolean);
  el.innerHTML=`<div class="mz">${blManzara(b.id)}</div><div class="bx"><div class="t1">${o.t1||'YENİ BÖLÜM AÇILDI'}</div><div class="t2">${b.n}</div><div class="t3">BÖLÜM ${b.id} · ${b.ar}</div><hr>
   <p>${o.ac||b.d}</p>${o.ac?`<p style="color:#c9b58e">${b.d}</p>`:''}
   <div class="ch"><span>🏠 ${b.tn}</span>${zn.map(z=>`<span>📍 ${z}</span>`).join('')}</div>
   ${cn.length?`<div class="ch">${cn.map(n=>`<span>⚔ ${n}</span>`).join('')}</div>`:''}
   <div class="bt">${o.git!==null&&b.id!==BMAP?`<button class="blbtn pri" data-bl="git">${o.git||b.n+' haritasına geç'}</button>`:''}<button class="blbtn" data-bl="kapat">${o.git===null||b.id===BMAP?'Tamam':'Daha sonra'}</button></div></div>`;
  document.body.appendChild(el);try{AU.play('level');}catch(e){}
  el.addEventListener('click',e=>{const k=e.target.closest('[data-bl]');if(!k)return;el.remove();if(k.dataset.bl==='git')blGec(b);});}
function blKart(){const b=BL_B;let el=document.getElementById('blKart');if(!el){el=document.createElement('div');el.id='blKart';document.body.appendChild(el);}
  el.innerHTML=`<small>BÖLÜM ${b.id}</small><b>${b.n}</b><hr><span>${b.ar} · ${b.tn}</span>`;el.classList.add('on');clearTimeout(BOLUM.kt);BOLUM.kt=setTimeout(()=>el.classList.remove('on'),3600);}
function blGoc(){const s=blSt();if(!s)return;blEkran(BL_B,{t1:'ÖTÜKEN ARTIK AYRI HARİTALARDAN OLUŞUYOR',git:null,
  ac:`Her bölüm artık kenarları dağlarla çevrili, kocaman ayrı bir harita. Haritalar arasında kasabadaki <b>Bölüm Kapısı</b>'ndan geçilir. Seviyene göre açık haritaların: <b>${s.a.map(i=>blB(i).n).join(', ')}</b>.`});}
function blYukle(b,kalici){let el=document.getElementById('blYuk');if(!el){el=document.createElement('div');el.id='blYuk';(document.body||document.documentElement).appendChild(el);}
  el.style.setProperty('--bc',b.c);el.className='';
  el.innerHTML=`<div class="mz">${blManzara(b.id)}</div><div class="bx"><small>BÖLÜM ${b.id}</small><b>${b.n}</b><span>${b.ar} · ${b.tn}</span><div class="bar"><i></i></div><p>${b.d}</p><p style="font-size:13px;opacity:.7">Harita yükleniyor…</p></div>`;
  requestAnimationFrame(()=>el.classList.add('on'));if(!kalici)setTimeout(()=>blYukKapat(),1900);}
function blYukKapat(){const el=document.getElementById('blYuk');if(!el)return;el.classList.add('off');setTimeout(()=>el.remove(),700);}
if(BL_GEC){const go=()=>blYukle(BL_B,true);if(document.body)go();else addEventListener('DOMContentLoaded',go);
  const iv=setInterval(()=>{try{if(typeof state!=='undefined'&&state==='play'){clearInterval(iv);setTimeout(blYukKapat,600);}}catch(e){}},200);setTimeout(()=>{clearInterval(iv);blYukKapat();},45000);}

// ---------- Bölüm Kapısı (kasabada) ----------
function blVaris(){const k=BOLUM.kapi[0];if(k)return [k.vx,k.vy];return [VCX*T+20,(VCY+1.6)*T];}
function blGec(b){if(!blAcik(b.id)){blUyari(b);return;}if(b.id===BMAP){log(`Zaten ${b.n} haritasındasın.`,'sys');return;}if(BOLUM.gidiyor)return;
  const s=blSt();s.h=b.id;s.varis=1;try{save();}catch(e){}blGit(b.id,CUR_SLOT,SOC.ch||BOLUM.ch||0,null);}
function blKapiYakin(r){if(!P)return null;for(const k of BOLUM.kapi)if(Math.hypot(k.x+(k.vx-k.x)*.35-P.x,k.y+(k.vy-k.y)*.35-P.y)<r)return k;return null;}
addEventListener('keydown',e=>{if(e.code!=='KeyF'||typeof state==='undefined'||state!=='play'||!P||BOLUM.gidiyor)return;if(document.activeElement&&/INPUT|TEXTAREA/.test(document.activeElement.tagName))return;
  if(blKapiYakin(110)){e.preventDefault();e.stopImmediatePropagation();blPanel(0,true);}},true);
// ---------- Bölümler paneli (kapıda: geçiş; haritada: göz atma) ----------
function blPanel(sec,kapi){document.getElementById('blP')?.remove();const s=blSt();if(!s)return;const el=document.createElement('div');el.id='blP';
  el.innerHTML=`<div class="bx"><header><b>${kapi?'Bölüm Kapısı':'Ötüken Bölümleri'}</b><button class="blbtn" data-blp="x">Kapat</button></header><nav></nav><article></article></div>`;document.body.appendChild(el);
  let cur=sec||(kapi?((BOLUM.L.slice().reverse().find(b=>blAcik(b.id)&&b.id!==BMAP))||BL_B).id:BMAP);
  const ciz=()=>{el.querySelector('nav').innerHTML=BOLUM.L.map(b=>`<button data-blp="${b.id}" class="${b.id===cur?'on':''} ${blAcik(b.id)?'':'kil'}" style="--bc:${b.c}"><i>${blAcik(b.id)?b.id:'🔒'}</i>${b.n}<small>${b.ar}${b.id===BMAP?' · buradasın':''}</small></button>`).join('');
    const b=blB(cur),ac=blAcik(b.id),sr=blSart(b),cn=blTurler(b),ar=el.querySelector('article');ar.style.setProperty('--bc',b.c);
    ar.innerHTML=`<div class="blMz">${blManzara(b.id)}<b>${b.n}</b><em style="background:${ac?'#2c5a24':'#5a2418'};color:${ac?'#c8f0b8':'#ffc8b0'}">${ac?'AÇIK':'🔒 KİLİTLİ'}</em></div><div class="alt">Bölüm ${b.id} · ${b.ar} · Kasaba: ${b.tn}</div><p>${b.d}</p>
      <h4>Bölgeler</h4><div class="ch">${b.z.filter(z=>z).map(z=>ZONE_N[z]?`<span>📍 ${ZONE_N[z]}</span>`:'').join('')}</div>
      ${cn.length?`<h4>Canlılar</h4><div class="ch">${cn.map(n=>`<span>⚔ ${n}</span>`).join('')}</div>`:''}
      <h4>${b.id===1?'Başlangıç haritası':'Giriş şartları'}</h4>${b.id===1?'<p>Herkese açık.</p>':sr.map(([t,ok,pr])=>{const p=pr.split('/');const w=p.length===2?Math.min(100,(+p[0])/(+p[1])*100):ok?100:0;
        return `<div class="sr ${ok?'ok':''}">${ok?'✓':'✗'} ${t}<em>${pr}</em></div>${!ok&&p.length===2?`<div class="bar"><i style="width:${w}%"></i></div>`:''}`;}).join('')}
      ${ac&&b.id!==BMAP?(kapi?`<div style="margin-top:14px"><button class="blbtn pri" data-blp="git">${b.n} haritasına geç</button></div>`:`<p style="margin-top:14px;color:#c9b58e">Bu haritaya geçmek için kasabandaki <b>Bölüm Kapısı</b>'nı kullan.</p>`):''}`;};
  ciz();el.addEventListener('click',e=>{if(e.target===el){el.remove();return;}const k=e.target.closest('[data-blp]');if(!k)return;const v=k.dataset.blp;
    if(v==='x'){el.remove();return;}if(v==='git'){el.remove();blGec(blB(cur));return;}cur=+v;ciz();try{AU.play('click');}catch(e){}});}
addEventListener('keydown',e=>{if(e.code==='Escape'){const p=document.getElementById('blP');if(p){e.preventDefault();e.stopImmediatePropagation();p.remove();}}},true);
// harita (M): kapı işareti, başlıkta bölüm adı, Bölümler düğmesi
if(typeof mp2Draw==='function'){const md=mp2Draw;mp2Draw=function(){const r=md.apply(this,arguments);try{const cv=document.getElementById('mp2cv');if(!cv)return r;
  const g=cv.getContext('2d'),W2=cv.width,H2=cv.height,k=mp2K(cv),sx=x=>(x-MP2.cx)*k+W2/2,sy=y=>(y-MP2.cy)*k+H2/2;
  for(const p of BOLUM.kapi){const X=sx(p.x/T),Y=sy(p.y/T);g.fillStyle='#120a04';g.beginPath();g.arc(X,Y,9,0,TAU);g.fill();g.fillStyle=BL_B.c;g.beginPath();g.arc(X,Y,6,0,TAU);g.fill();
    if(k>1.3){g.font='700 13px Cinzel,serif';g.textAlign='center';g.lineWidth=4;g.strokeStyle='rgba(10,4,2,.9)';g.strokeText('Bölüm Kapısı',X,Y-16);g.fillStyle='#ffe1a0';g.fillText('Bölüm Kapısı',X,Y-16);}}
  const zn=document.getElementById('mp2z');if(zn&&zn.textContent.indexOf('Bölüm')<0)zn.textContent=`Bölüm ${BMAP} · ${BL_B.n}  ·  `+zn.textContent;
  const f=document.querySelector('#mp2 .mp2-f');if(f&&!document.getElementById('blMapBtn')){const bt=document.createElement('button');bt.id='blMapBtn';bt.className='blbtn pri';bt.textContent='Bölümler';
    bt.style.cssText='position:absolute;left:18px;top:74px;z-index:3';bt.addEventListener('click',e=>{e.stopPropagation();try{mp2Close();}catch(_){}blPanel();});f.appendChild(bt);}
}catch(e){}return r;};}

// ---------- döngü ----------
let BL_P=null;
setInterval(()=>{try{if(typeof state==='undefined'||state!=='play'||!P){BL_P=null;return;}
  if(BL_P!==P){BL_P=P;blKapiKur();return;}
  blKapiAnim();
  const kk=blKapiYakin(48);if(kk&&!BOLUM.kAcik&&!document.getElementById('blP')&&!BOLUM.gidiyor){BOLUM.kAcik=1;blPanel(0,true);}if(!blKapiYakin(95))BOLUM.kAcik=0;
}catch(e){}},120);
setInterval(()=>{try{if(typeof state==='undefined'||state!=='play'||!P)return;const s=blSt();
  for(const b of BOLUM.L){if(blAcik(b.id))continue;if(blHazir(b)){s.a.push(b.id);s.a.sort();try{save();}catch(e){}log(`Yeni harita açıldı: ${b.n}!`,'gold');blEkran(b);}break;}
}catch(e){console.warn('bolum',e);}},800);

// ================= 10.74: HARİTALARIN KENDİ KİMLİĞİ =================
// Zemin dokuları (Poly Haven CC0, veri/ph_*.webp): her harita 8 zemin katmanının bir kısmını kendi dokusuyla değiştirir.
const BL_SAK=({2:[.55,1.25,.55],3:[1.15,.6,.42],4:[1.25,1.35,1.45],5:[.75,.85,1.35]})[BMAP]||null;
const BL_ZOV=({1:{orman:'forrest_ground_01'},
  2:{cayir:'forest_leaves_02',orman:'brown_mud_leaves_01',bozkir:'forest_floor',kaya:'mossy_rock',toprak:'forest_ground_04'},
  3:{cayir:'red_laterite_soil_stones',orman:'cracked_red_ground',kum:'red_sand',bozkir:'dry_ground_rocks'},
  4:{cayir:'snow_field_aerial',kaya:'rock_boulder_dry',orman:'brown_mud_leaves_01',bozkir:'grass_path_2'},
  5:{cayir:'aerial_grass_rock',bozkir:'dry_ground_rocks',kum:'sandstone_cracks',orman:'forrest_ground_01'}})[BMAP]||{};
function blZmOv(n){return !!BL_ZOV[n];}
function blZmDosya(n,suf,v){const o=BL_ZOV[n];return o?'veri/ph_'+o+'_'+suf+'.webp?v='+v:'veri/z_'+n+'_'+suf+'.webp?v='+v;}
// hava: sis, gökyüzü, güneş ve ortam ışığı haritaya göre
const BL_HAVA={1:{fog:'#cfe6c4',fk:.12,sky:'#7fb8e8',sk:.1,sun:'#fff2d6',hemi:'#d8f0c8',fogF:1},
  2:{fog:'#4f6e4e',fk:.5,sky:'#6f9a86',sk:.35,sun:'#e8f0c0',hemi:'#a8d0a0',fogF:.78},
  3:{fog:'#c98258',fk:.42,sky:'#d4865e',sk:.32,sun:'#ffc890',hemi:'#f0b890',fogF:.95},
  4:{fog:'#e4ecf5',fk:.45,sky:'#a8c6e6',sk:.3,sun:'#f2f6ff',hemi:'#dfe8f6',fogF:.92},
  5:{fog:'#cdb6d8',fk:.18,sky:'#8a7ac0',sk:.22,sun:'#ffe6c8',hemi:'#e0d0f0',fogF:1}}[BMAP];
{const _c=new THREE.Color(),H=BL_HAVA;const C=k=>new THREE.Color(H[k]);const cf=C('fog'),cs=C('sky'),cu=C('sun'),ch=C('hemi');
 const ae=applyEnv;applyEnv=function(env,tx,tz){const r=ae.apply(this,arguments);try{if(!env||(typeof DGENV!=='undefined'&&DGENV[env.z])||state==='menu'||state==='create')return r;
   const day=1-Math.min(1,(env.dark||0)*1.2);
   SC.fog.color.lerp(cf,H.fk*(.4+.6*day));R3.setClearColor(SC.fog.color);SC.fog.far*=H.fogF;SC.fog.near*=H.fogF;
   const su=SKY.material.uniforms;su.top.value.lerp(cs,H.sk*day);su.bot.value.copy(SC.fog.color);
   SUN.color.lerp(cu,.35*day);HEMI.color.lerp(ch,.3*day);}catch(e){}return r;};}
// kasabalar: çatı, sıva, tuğla ve ahşap renkleri haritaya göre
const BL_KOY={2:{roof:'#6f9460',plaster:'#c8d0b4',brick:'#9aa088',wood:'#7c6c58'},3:{roof:'#7a3428',plaster:'#e6b48a',brick:'#d08c68',wood:'#6e4a36'},
  4:{roof:'#8fa8c4',plaster:'#f2f6fa',brick:'#c8d0dc',wood:'#b4aca4'},5:{roof:'#2f9690',plaster:'#ecdcb4',brick:'#c8a878',wood:'#9c7448'}}[BMAP];
if(BL_KOY&&typeof koyMat==='function'){const km=koyMat;koyMat=function(m){const had=KOY.mats[(m&&(m.name||m.uuid))];const r=km.apply(this,arguments);try{if(!had&&r&&r.color&&!r.userData.blT){r.userData.blT=1;const k=r.name||'';
  const t=/Roof|Tile/i.test(k)?BL_KOY.roof:/Plaster/i.test(k)?BL_KOY.plaster:/Brick|Stone|Rock/i.test(k)?BL_KOY.brick:/Wood|Plank|Beam|Log|Door/i.test(k)?BL_KOY.wood:null;
  if(t){const c=new THREE.Color(t);if(/Roof|Tile|Plaster/i.test(k)&&r.map){const tc=c.clone();const ob=r.onBeforeCompile;r.onBeforeCompile=function(sh){if(ob)ob.apply(this,arguments);sh.uniforms.blTn={value:tc};
      sh.fragmentShader='uniform vec3 blTn;\n'+sh.fragmentShader.replace('#include <map_fragment>','#include <map_fragment>\n{float l=dot(diffuseColor.rgb,vec3(.299,.587,.114));diffuseColor.rgb=mix(diffuseColor.rgb,blTn*l*2.1,.82);}');};
      const ck=r.customProgramCacheKey?r.customProgramCacheKey.bind(r):()=>'';r.customProgramCacheKey=()=>ck()+'blTn';r.needsUpdate=true;}
    else r.color.multiply(c).multiplyScalar(1.15);}}}catch(e){}return r;};}

// ---------- harita manzaraları (panel, yükleme ve tanıtım ekranı için SVG) ----------
function blManzara(id){const P2={
  1:{s:['#8fd0ff','#ffe2a8'],l:['#86b860','#5f9a46','#3f7a34'],x:'<circle cx="760" cy="110" r="46" fill="#fff4c8" opacity=".9"/><path d="M180 205 l26-30 l26 30 h-12 l-14-16 l-14 16z M190 205h32v30h-32z" fill="#3a2a1c" opacity=".55"/>'},
  2:{s:['#3c5a4a','#9fbf98'],l:['#2e4a34','#21382a','#142418'],x:'<g fill="#0e1c12">'+Array.from({length:26},(_,i)=>{const x=i*38+(i%3)*9,h=70+((i*37)%50);return `<path d="M${x} 300 l18-${h} l18 ${h}z"/>`;}).join('')+'</g><rect width="960" height="300" fill="#cfe8cf" opacity=".08"/>'},
  3:{s:['#c2563a','#ffc27a'],l:['#a8482e','#86321f','#5a1e14'],x:'<path d="M80 170 h120 l16 40 h-150z M560 150 h150 l20 60 h-190z" fill="#6e2416"/><circle cx="480" cy="120" r="54" fill="#ffe0a0" opacity=".85"/>'},
  4:{s:['#9cc0e6','#f2f7ff'],l:['#e8f0fa','#c4d4e8','#8fa8c4'],x:'<path d="M120 190 l90-120 l90 120z M520 200 l120-150 l120 150z" fill="#f8fbff"/><path d="M210 70 l-22 30 h44z M640 50 l-28 36 h56z" fill="#fff"/>'},
  5:{s:['#3a2c6a','#e8a8c8'],l:['#8a7a4a','#6e5c34','#4a3c22'],x:'<circle cx="720" cy="90" r="34" fill="#f4e8ff" opacity=".9"/><circle cx="800" cy="70" r="16" fill="#ffd8f0" opacity=".8"/><g fill="#2a1e14"><path d="M200 230 q30-40 60 0z"/><path d="M290 236 q22-30 44 0z"/></g>'}}[id];
  const L=P2.l;return `<svg viewBox="0 0 960 300" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg"><defs><linearGradient id="bls${id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${P2.s[0]}"/><stop offset="1" stop-color="${P2.s[1]}"/></linearGradient></defs>
    <rect width="960" height="300" fill="url(#bls${id})"/>${P2.x}
    <path d="M0 200 Q120 150 240 190 T480 180 T720 175 T960 190 V300 H0z" fill="${L[0]}"/>
    <path d="M0 230 Q160 190 320 225 T640 215 T960 230 V300 H0z" fill="${L[1]}"/>
    <path d="M0 262 Q200 235 400 258 T800 252 T960 262 V300 H0z" fill="${L[2]}"/></svg>`;}
{const st=document.createElement('style');st.textContent=`
.blMz{position:relative;height:150px;margin:-18px -24px 14px;overflow:hidden;border-bottom:1px solid #5a4226}
.blMz svg{position:absolute;inset:0;width:100%;height:100%}
.blMz::after{content:'';position:absolute;inset:0;background:linear-gradient(180deg,transparent 40%,#0c0906 100%)}
.blMz b{position:absolute;left:22px;bottom:12px;z-index:1;font:700 30px 'Cinzel',serif;letter-spacing:.05em;color:#fff6dc;text-shadow:0 3px 12px #000,0 0 2px #000}
.blMz em{position:absolute;right:18px;bottom:16px;z-index:1;font:700 12px 'Alegreya Sans';font-style:normal;padding:3px 12px;border-radius:999px}
#blYuk .mz,#blAc .mz{position:absolute;inset:0;opacity:.55}#blYuk .mz svg,#blAc .mz svg{width:100%;height:100%}
#blYuk .bx,#blAc .bx{position:relative;z-index:1}
#blYuk::after,#blAc::after{content:'';position:absolute;inset:0;background:radial-gradient(ellipse at center,#0008 0%,#000c 75%);pointer-events:none}
#blP nav button i{box-shadow:0 0 0 2px #120a04,0 0 12px var(--bc)}
#blP nav button.on{box-shadow:inset 3px 0 0 var(--bc)}
#blKart b{filter:drop-shadow(0 4px 14px #000) drop-shadow(0 0 22px var(--bc,#ffd98a))}
`;document.head.appendChild(st);}
// ---------- Bölüm Kapısı v2: kasaba girişinde, yolun kenarında taş kemerli büyük geçit ----------
function blKapiKur(){if(BOLUM.kapi.length||typeof SC==='undefined')return;const b=BL_B,col=new THREE.Color(b.c);
  const bos=(cx,cy)=>{for(let yy=cy-3;yy<=cy+3;yy++)for(let xx=cx-4;xx<=cx+4;xx++){if(xx<2||yy<2||xx>=MW-2||yy>=MH-2)return false;const i=yy*MW+xx;if(solid[i]||ground[i]===3||ground[i]===4||ground[i]===1)return false;}
    for(const n of NPCS)if(Math.hypot(n.x/T-cx,n.y/T-cy)<6)return false;for(const d of decos)if(Math.abs(d.tx-cx)<5&&Math.abs(d.ty-cy)<5)return false;for(const g of GATES)if(Math.hypot(g.x/T-cx,g.y/T-cy)<10)return false;return true;};
  // kasaba meydanının dışında, dört ana yoldan birinin kenarı
  let best=null;
  for(let r=36;r<=58&&!best;r+=2)for(const a0 of [Math.PI/2,0,Math.PI,-Math.PI/2]){if(best)break;for(const da of [0,.06,-.06,.12,-.12]){const a=a0+da,rx=Math.round(VCX+Math.cos(a)*r),ry=Math.round(VCY+Math.sin(a)*r);
      if(ground[ry*MW+rx]!==1)continue;const tx=-Math.sin(a),ty=Math.cos(a);
      for(const side of [1,-1])for(const off of [6,7,8]){const cx=Math.round(rx+tx*off*side),cy=Math.round(ry+ty*off*side);if(bos(cx,cy)){best={cx,cy,rx,ry};break;}}if(best)break;}}
  if(!best){for(let r=16;r<=40&&!best;r++)for(let k=0;k<32&&!best;k++){const an=k/32*Math.PI*2,cx=Math.round(VCX+Math.cos(an)*r),cy=Math.round(VCY+Math.sin(an)*r);if(bos(cx,cy))best={cx,cy,rx:VCX,ry:VCY};}}
  if(!best)best={cx:VCX,cy:VCY+8,rx:VCX,ry:VCY};
  const x=best.cx+.5,z=best.cy+.5,h=hAt(x,z),face=Math.atan2(best.rx+.5-x,best.ry+.5-z);
  const G=new THREE.Group();G.position.set(x,h,z);G.rotation.y=face;G.name='blKapi';
  const tas=new THREE.MeshStandardMaterial({color:0x8a7f72,roughness:.9,metalness:.02}),tasK=new THREE.MeshStandardMaterial({color:0x5c534a,roughness:.92}),
        run=new THREE.MeshStandardMaterial({color:0x221a14,emissive:col,emissiveIntensity:1.6,roughness:.5});
  const add=(g,m,px,py,pz,ry)=>{const o=new THREE.Mesh(g,m);o.position.set(px,py,pz);if(ry)o.rotation.y=ry;o.castShadow=true;o.receiveShadow=true;G.add(o);return o;};
  // iki katlı dairesel taş zemin + basamak
  add(new THREE.CylinderGeometry(3.6,3.8,.3,40),tasK,0,.12,0);add(new THREE.CylinderGeometry(2.9,3.05,.28,40),tas,0,.4,0);
  for(let i=0;i<3;i++)add(new THREE.BoxGeometry(2.6-i*.3,.16,.5),tas,0,.08+i*.16,3.3-i*.32);
  // sütunlar, başlıklar, iç rün şeritleri
  for(const sx of [-1.9,1.9]){add(new THREE.BoxGeometry(.75,4.4,.75),tas,sx,2.75,0);add(new THREE.BoxGeometry(1.05,.4,1.05),tasK,sx,.75,0);add(new THREE.BoxGeometry(1.05,.36,1.05),tasK,sx,5.0,0);
    add(new THREE.BoxGeometry(.08,3.4,.3),run,sx-Math.sign(sx)*.39,2.75,0);
    // mangal ve alevi
    add(new THREE.CylinderGeometry(.34,.22,.5,12),tasK,sx*1.62,.8,1.1);const fl=add(new THREE.ConeGeometry(.24,.7,10),new THREE.MeshBasicMaterial({color:0xffb050,transparent:true,opacity:.85,blending:THREE.AdditiveBlending,depthWrite:false}),sx*1.62,1.35,1.1);fl.castShadow=false;fl.userData.alev=1;}
  // kemer ve kilit taşı
  const kem=add(new THREE.TorusGeometry(1.9,.36,12,36,Math.PI),tas,0,5.0,0);kem.scale.set(1,.85,1);
  const kilit=add(new THREE.OctahedronGeometry(.36,0),run,0,6.95,0);kilit.userData.don=1;
  // geçit yüzeyi: kemer biçimli, dönen ışık
  const geo=new THREE.PlaneGeometry(3.05,5.6,1,1);
  const disk=new THREE.Mesh(geo,new THREE.ShaderMaterial({transparent:true,depthWrite:false,side:THREE.DoubleSide,blending:THREE.AdditiveBlending,
    uniforms:{uT:{value:0},uC:{value:col}},vertexShader:'varying vec2 vU;void main(){vU=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
    fragmentShader:`uniform float uT;uniform vec3 uC;varying vec2 vU;
      void main(){vec2 p=vec2((vU.x-.5)*3.05,vU.y*5.6);float top=4.1;float inside=p.y<top?step(abs(p.x),1.52):step(length(vec2(p.x,(p.y-top)*1.18)),1.52);if(inside<.5)discard;
        vec2 c=p-vec2(0.,2.6);float r=length(c*vec2(1.,.62)),a=atan(c.y,c.x);
        float sw=.5+.5*sin(a*3.+r*5.5-uT*2.4),sw2=.5+.5*sin(-a*5.+r*9.-uT*1.6);float core=smoothstep(1.6,0.,r);
        float edge=p.y<top?smoothstep(1.2,1.52,abs(p.x)):smoothstep(1.2,1.52,length(vec2(p.x,(p.y-top)*1.18)));
        vec3 col=mix(uC*.9,vec3(1.,.98,.9),core*.6+sw2*.12);float al=.28+.42*sw*sw2+core*.42+edge*.5;al*=smoothstep(0.,.35,p.y);
        gl_FragColor=vec4(col*al,al);}`}));
  disk.position.set(0,.55,0);disk.renderOrder=3;G.add(disk);
  // yerde dönen rün halkası
  const halka=new THREE.Mesh(new THREE.RingGeometry(2.1,2.75,64),new THREE.ShaderMaterial({transparent:true,depthWrite:false,blending:THREE.AdditiveBlending,
    uniforms:{uT:{value:0},uC:{value:col}},vertexShader:'varying vec2 vP;void main(){vP=position.xy;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
    fragmentShader:'uniform float uT;uniform vec3 uC;varying vec2 vP;void main(){float a=atan(vP.y,vP.x)+uT*.25,r=length(vP);float rune=step(.55,fract(a*6.366))*step(abs(r-2.42),.16);float rim=smoothstep(.07,0.,abs(r-2.15))+smoothstep(.07,0.,abs(r-2.7));float al=(rune*.75+rim*.9)*(.75+.25*sin(uT*2.+a*3.));gl_FragColor=vec4(uC*al,al);}'}));
  halka.rotation.x=-Math.PI/2;halka.position.y=.56;G.add(halka);
  // yüzen rün taşları
  const tasl=[];for(let i=0;i<3;i++){const o=add(new THREE.OctahedronGeometry(.16,0),run,0,0,0);o.castShadow=false;tasl.push(o);}
  // tabela
  const c=document.createElement('canvas');c.width=640;c.height=150;const g=c.getContext('2d');g.textAlign='center';
  g.font='700 54px Cinzel, serif';g.lineWidth=10;g.strokeStyle='#120a04';g.strokeText('BÖLÜM KAPISI',320,66);const gr=g.createLinearGradient(0,20,0,70);gr.addColorStop(0,'#fff6d8');gr.addColorStop(1,'#e8b45a');g.fillStyle=gr;g.fillText('BÖLÜM KAPISI',320,66);
  g.font='600 30px "Alegreya Sans", sans-serif';g.lineWidth=7;g.strokeText('Haritalar arası geçiş · F',320,118);g.fillStyle='#efe2c4';g.fillText('Haritalar arası geçiş · F',320,118);
  const tx=new THREE.CanvasTexture(c);tx.colorSpace=THREE.SRGBColorSpace;const sp=new THREE.Sprite(new THREE.SpriteMaterial({map:tx,transparent:true,depthWrite:false}));sp.scale.set(4.4,1.03,1);sp.position.y=8.0;G.add(sp);
  SC.add(G);
  try{LIGHTSRC.push({x,y:h+3,z,c:col.getHex(),i:1.8});for(const sx of [-1,1]){const lx=x+Math.cos(face)*sx*1.62*1+Math.sin(face)*1.1,lz=z-Math.sin(face)*sx*1.62+Math.cos(face)*1.1;LIGHTSRC.push({x:lx,y:h+1.4,z:lz,c:0xff9a40,i:1.1});}}catch(e){}
  // kapının çevresi yürünemez (yalnız önü açık); varış noktası kapının önü
  const fx=Math.sin(face),fz=Math.cos(face);
  try{for(let yy=best.cy-2;yy<=best.cy+2;yy++)for(let xx=best.cx-3;xx<=best.cx+3;xx++){const dx=xx+.5-x,dz=yy+.5-z,front=dx*fx+dz*fz;if(front<1.2)solid[yy*MW+xx]=solid[yy*MW+xx]||2;}}catch(e){}
  BOLUM.kapi.push({b:b.id,x:x*T,y:z*T,G,disk,halka,tasl,face,vx:(x+fx*3.6)*T,vy:(z+fz*3.6)*T});}
function blKapiAnim(){const t=performance.now()/1000;for(const k of BOLUM.kapi){k.disk.material.uniforms.uT.value=t;k.halka.material.uniforms.uT.value=t;
  k.tasl.forEach((o,i)=>{const a=t*.8+i*2.094;o.position.set(Math.cos(a)*2.6,3.2+Math.sin(t*1.3+i)*.35,Math.sin(a)*.9);o.rotation.y=t*2+i;});
  k.G.traverse(o=>{if(o.userData.alev){o.scale.y=.85+Math.sin(t*9+o.position.x)*.15;}else if(o.userData.don){o.rotation.y=t*1.2;o.position.y=6.95+Math.sin(t*1.6)*.08;}});}}
