// ================= BOLUM v10.72: AYRI HARİTALAR (bölüm sistemi) =================
// Dünya 5 ayrı haritaya (bölüme) ayrıldı. Bir bölümdeyken diğer bölümler hiç görünmez: son işlem aşamasında derinlikten
// dünya konumu bulunur ve bölüm dışında kalan her şey (arazi, ağaç, ev, canavar) haritanın kenarındaki sise karışır.
// Başka bölümdeki canavar, NPC ve oyuncular çizilmez, seçilemez. Bölümler arasında yürüyerek geçilmez; her bölümün
// kasabasındaki BÖLÜM KAPISI'ndan (zindan kapıları gibi) yükleme ekranıyla ışınlanılır. Kilitli bölümlere kapı açılmaz;
// şartlar (seviye + önceki bölümde canavar/metin) tamamlanınca bölüm kendiliğinden açılır ve tanıtım ekranı çıkar.
const BL_MOB=!!(/iPhone|iPad|iPod|Android|Mobile|Tablet/i.test(navigator.userAgent)||(navigator.platform==='MacIntel'&&navigator.maxTouchPoints>1));
const BOLUM={L:[
  {id:1,n:'Yongan Vadisi',de:"Yongan Vadisi'nde",z:[0,1],lv:1,ar:'Sv. 1–15',c:'#9fe08a',town:'village',tn:'Yongan Köyü',
   d:'Bozkurt soyunun yurdu. Bambu ormanlarında ilk avlarını yap, Köy Muhafızı\'nın görevlerini tamamla ve ilk ekipmanını topla.'},
  {id:2,n:'Derin Orman',de:"Derin Orman'da",z:[2,5],lv:15,ar:'Sv. 15–25',c:'#6fd0a0',town:'deep',tn:'Orman Kampı',k:50,
   d:'Güneşin zor süzüldüğü kadim orman. Alfa kurtlar ve orman ruhları yaşar; Maymun Zindanı burada açılır.'},
  {id:3,n:'Kızıl Vadi',de:"Kızıl Vadi'de",z:[3,6],lv:25,ar:'Sv. 25–40',c:'#ff9a6a',town:'vk_ergene',tn:'Ergene Köyü',k:100,m:2,
   d:'Kızıl kayalıklar arasında savaş kampları ve Örümcek Mağarası. Ergene Köyü bu bölgenin sığınağıdır.'},
  {id:4,n:'Buzul Dağları',de:"Buzul Dağları'nda",z:[4,10,8,14],lv:40,ar:'Sv. 40–55',c:'#9fd8ff',town:'vk_kayi',tn:'Kayı Obası',k:150,m:3,
   d:'Karlı doruklar ve sisli bataklıklar. Buzul Mağarası ve Kara Tapınak burada. Kayı Obası tek sıcak ocaktır.'},
  {id:5,n:'Uzak Diyarlar',de:"Uzak Diyarlar'da",z:[9,11,12,13,15],lv:55,ar:'Sv. 55+',c:'#e0a8ff',town:'vk_tengri',tn:'Tengri Obası',k:200,m:5,
   d:'Kurgan Bozkırı, Ay Ormanı, Kızıl Kanyon ve Kara Yayla. Erlik\'in en güçlü kulları ve Ateş Kalesi seni bekliyor.'}],
  zb:new Int8Array(32),cur:0,msgT:0,mesh:null,lab:[],sig:'',ok:[0,0,0,0,0,0],lp:null,kp:null,mask:null,maskSig:''};
for(const b of BOLUM.L)for(const z of b.z)BOLUM.zb[z]=b.id;
const blB=id=>BOLUM.L[id-1];
function blZ(x,y){try{return zoneW(x,y);}catch(e){return 0;}}
function blOf(x,y){return BOLUM.zb[blZ(x,y)]||0;}
function blAcik(id){return !id||!!(P&&P.bolum&&P.bolum.a.indexOf(id)>=0);}
function blSt(){if(!P)return null;if(!P.bolum||!Array.isArray(P.bolum.a))P.bolum={a:[1],k:{},m:{},v:1,yeni:1};return P.bolum;}
// bir bölümün şartları: [metin, tamam mı, ilerleme]
function blSart(b){const s=blSt(),pr=blB(b.id-1),out=[];if(!s)return out;
  out.push([`Seviye ${b.lv}`,P.lvl>=b.lv,`${Math.min(P.lvl,b.lv)}/${b.lv}`]);
  if(pr&&b.k){const n=s.k[pr.id]||0;out.push([`${pr.de} ${b.k} canavar yen`,n>=b.k,`${Math.min(n,b.k)}/${b.k}`]);}
  if(pr&&b.m){const n=s.m[pr.id]||0;out.push([`${pr.de} ${b.m} metin taşı kır`,n>=b.m,`${Math.min(n,b.m)}/${b.m}`]);}
  if(pr&&!blAcik(pr.id))out.unshift([`Önce ${pr.n} açılmalı`,false,'']);
  return out;}
const blHazir=b=>blSart(b).every(x=>x[1]);
function blTownAt(b){try{const d=TELE_DEST.find(t=>t.id===b.town);if(d)return d.at();}catch(e){}return [VCX*T+20,(VCY+1.6)*T];}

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
// ---------- kilit uyarısı ----------
function blUyari(b){const now=performance.now();let el=document.getElementById('blKilit');if(!el){el=document.createElement('div');el.id='blKilit';document.body.appendChild(el);}
  if(BOLUM.kp!==b.id||now-BOLUM.msgT>900){el.innerHTML=`<b>🔒 ${b.n} · Bölüm ${b.id}</b>${blSart(b).map(([t,ok,pr])=>`<div class="r ${ok?'ok':''}"><i>${ok?'✓':'✗'}</i>${t}<em>${pr}</em></div>`).join('')}`;
    if(now-BOLUM.msgT>2500){try{AU.play('err');}catch(e){}}BOLUM.msgT=now;BOLUM.kp=b.id;}
  el.classList.add('on');clearTimeout(BOLUM.ut);BOLUM.ut=setTimeout(()=>el.classList.remove('on'),2600);}
// ---------- sayım ----------
{const km=killMob;killMob=function(m){const r=km.apply(this,arguments);try{if(P&&m){const s=blSt(),b=blOf(m.x,m.y);if(s&&b){if(m.metin)s.m[b]=(s.m[b]||0)+1;else s.k[b]=(s.k[b]||0)+1;}}}catch(e){}return r;};}

// ---------- tanıtım ekranları ----------
function blCanli(b){const say={};try{for(const m of mobs){if(m.dead||m.metin)continue;const z=blZ(m.x,m.y);if(b.z.indexOf(z)<0)continue;const n=(typeof mobName==='function'?mobName(m):m.d&&m.d.n)||'';if(n)say[n]=(say[n]||0)+1;}}catch(e){}
  return Object.keys(say).sort((a,c)=>say[c]-say[a]).slice(0,8);}
function blEkran(b,o={}){document.getElementById('blAc')?.remove();const el=document.createElement('div');el.id='blAc';el.style.setProperty('--bc',b.c);
  const cn=blCanli(b),zn=b.z.map(z=>ZONE_N[z]).filter(Boolean);
  el.innerHTML=`<div class="bx"><div class="t1">${o.t1||'YENİ BÖLÜM AÇILDI'}</div><div class="t2">${b.n}</div><div class="t3">BÖLÜM ${b.id} · ${b.ar}</div><hr>
   <p>${o.ac||b.d}</p>${o.ac?`<p style="color:#c9b58e">${b.d}</p>`:''}
   <div class="ch">${zn.map(z=>`<span>📍 ${z}</span>`).join('')}${zn.indexOf(b.tn)<0?`<span>🏠 ${b.tn}</span>`:''}</div>
   ${cn.length?`<div class="ch">${cn.map(n=>`<span>⚔ ${n}</span>`).join('')}</div>`:''}
   <div class="bt">${o.git!==null?`<button class="blbtn pri" data-bl="git">${o.git||b.n+' bölümüne geç'}</button>`:''}<button class="blbtn" data-bl="kapat">${o.git===null?'Tamam':'Daha sonra'}</button></div></div>`;
  document.body.appendChild(el);try{AU.play('level');}catch(e){}
  el.addEventListener('click',e=>{const k=e.target.closest('[data-bl]');if(!k)return;el.remove();if(k.dataset.bl==='git'){blGec(b);}});}
function blKart(id){const b=blB(id);if(!b)return;let el=document.getElementById('blKart');if(!el){el=document.createElement('div');el.id='blKart';document.body.appendChild(el);}
  el.innerHTML=`<small>BÖLÜM ${b.id}</small><b>${b.n}</b><hr><span>${b.ar}</span>`;el.style.setProperty('--bc',b.c);el.classList.add('on');clearTimeout(BOLUM.kt);BOLUM.kt=setTimeout(()=>el.classList.remove('on'),3200);}

function blPanel(sec,kapi){document.getElementById('blP')?.remove();const s=blSt();if(!s)return;const el=document.createElement('div');el.id='blP';
  el.innerHTML=`<div class="bx"><header><b>${kapi?'Bölüm Kapısı':'Ötüken Bölümleri'}</b><button class="blbtn" data-blp="x">Kapat</button></header><nav></nav><article></article></div>`;document.body.appendChild(el);
  let cur=sec||(kapi?(BOLUM.L.find(b=>blAcik(b.id)&&b.id!==blOf(P.x,P.y))||blB(1)).id:blOf(P.x,P.y))||1;
  const ciz=()=>{el.querySelector('nav').innerHTML=BOLUM.L.map(b=>`<button data-blp="${b.id}" class="${b.id===cur?'on':''} ${blAcik(b.id)?'':'kil'}" style="--bc:${b.c}"><i>${blAcik(b.id)?b.id:'🔒'}</i>${b.n}<small>${b.ar}${blOf(P.x,P.y)===b.id?' · buradasın':''}</small></button>`).join('');
    const b=blB(cur),ac=blAcik(b.id),sr=blSart(b),cn=blCanli(b),ar=el.querySelector('article');ar.style.setProperty('--bc',b.c);
    ar.innerHTML=`<h3>${b.n}<span class="rozet" style="background:${ac?'#2c5a24':'#5a2418'};color:${ac?'#c8f0b8':'#ffc8b0'}">${ac?'AÇIK':'KİLİTLİ'}</span></h3><div class="alt">Bölüm ${b.id} · ${b.ar} · Kasaba: ${b.tn}</div><p>${b.d}</p>
      <h4>Bölgeler</h4><div class="ch">${b.z.map(z=>ZONE_N[z]?`<span>📍 ${ZONE_N[z]} <small style="color:#a8977a">${ZONE_LV[z]||''}</small></span>`:'').join('')}</div>
      ${cn.length?`<h4>Canlılar</h4><div class="ch">${cn.map(n=>`<span>⚔ ${n}</span>`).join('')}</div>`:''}
      <h4>${b.id===1?'Başlangıç bölümü':'Giriş şartları'}</h4>${b.id===1?'<p>Herkese açık.</p>':sr.map(([t,ok,pr])=>{const p=pr.split('/');const w=p.length===2?Math.min(100,(+p[0])/(+p[1])*100):ok?100:0;
        return `<div class="sr ${ok?'ok':''}">${ok?'✓':'✗'} ${t}<em>${pr}</em></div>${!ok&&p.length===2?`<div class="bar"><i style="width:${w}%"></i></div>`:''}`;}).join('')}
      ${ac&&blOf(P.x,P.y)!==b.id?(kapi?`<div style="margin-top:14px"><button class="blbtn pri" data-blp="git">${b.n} bölümüne ışınlan</button></div>`:`<p style="margin-top:14px;color:#c9b58e">Bu bölüme geçmek için bulunduğun bölümün kasabasındaki <b>Bölüm Kapısı</b>'nı kullan.</p>`):''}`;};
  ciz();el.addEventListener('click',e=>{if(e.target===el){el.remove();return;}const k=e.target.closest('[data-blp]');if(!k)return;const v=k.dataset.blp;
    if(v==='x'){el.remove();return;}if(v==='git'){el.remove();blGec(blB(cur));return;}cur=+v;ciz();try{AU.play('click');}catch(e){}});}
addEventListener('keydown',e=>{if(e.code==='Escape'){const p=document.getElementById('blP');if(p){e.preventDefault();e.stopImmediatePropagation();p.remove();}}},true);

// ---------- ayrı harita: bölüm maskesi (3B son işlem + harita/minimap) ----------
function blMaskYap(cur){if(typeof ZT==='undefined')return;const W=MW,H=MH,N=W*H;let a=new Uint8Array(N),t=new Uint8Array(N);
  for(let i=0;i<N;i++){const b=BOLUM.zb[ZT[i]];a[i]=b===cur?255:0;}
  const R=3;const box=()=>{for(let y=0;y<H;y++){let s=0;const o=y*W;for(let x=-R;x<=R;x++)s+=a[o+Math.min(W-1,Math.max(0,x))];for(let x=0;x<W;x++){t[o+x]=s/(2*R+1);s+=a[o+Math.min(W-1,x+R+1)]-a[o+Math.max(0,x-R)];}}
    for(let x=0;x<W;x++){let s=0;for(let y=-R;y<=R;y++)s+=t[Math.min(H-1,Math.max(0,y))*W+x];for(let y=0;y<H;y++){a[y*W+x]=s/(2*R+1);s+=t[Math.min(H-1,y+R+1)*W+x]-t[Math.max(0,y-R)*W+x];}}};
  // geçilmez dağlar (bölge 7) yalnızca bu bölüme yakınsa görünür
  {const c0=a.slice();const RR=R;for(let k=0;k<4;k++){box();for(let i=0;i<N;i++)a[i]=a[i]>0?255:0;}for(let i=0;i<N;i++)a[i]=c0[i]||(a[i]&&ZT[i]===7)?255:0;}
  // önce görünür alanı dışa doğru genişlet (sis oynanan alana taşmasın), sonra yumuşat
  for(let k=0;k<2;k++){box();for(let i=0;i<N;i++)a[i]=a[i]>0?255:0;}
  box();box();box();
  if(!BL_MOB&&typeof THREE!=='undefined'){const d=new Uint8Array(N*4);for(let i=0;i<N;i++){const v=a[i];d[i*4]=v;d[i*4+1]=v;d[i*4+2]=v;d[i*4+3]=255;}
    if(BOLUM.tex)BOLUM.tex.dispose();const tx=new THREE.DataTexture(d,W,H,THREE.RGBAFormat,THREE.UnsignedByteType);tx.magFilter=THREE.LinearFilter;tx.minFilter=THREE.LinearFilter;tx.generateMipmaps=false;tx.needsUpdate=true;BOLUM.tex=tx;}
  // harita katmanı: bölüm dışı koyu
  const c=document.createElement('canvas');c.width=W;c.height=H;const g=c.getContext('2d'),im=g.createImageData(W,H);
  for(let i=0;i<N;i++){const v=a[i];if(v>200)continue;const k=1-v/200;im.data[i*4]=12;im.data[i*4+1]=10;im.data[i*4+2]=8;im.data[i*4+3]=Math.round(255*Math.min(1,k*1.4));}
  g.putImageData(im,0,0);BOLUM.mc=c;BOLUM.mcur=cur;}
function blComp(){if(BL_MOB||typeof COMP==='undefined'||COMP.userData.bl)return;const u=COMP.uniforms;let f=COMP.fragmentShader;
  const an='if(uFl>0.)c+=flare(vUv)*uFl;';if(f.indexOf(an)<0||f.indexOf('uniform sampler2D tM,')<0){console.warn('bolum: COMP bulunamadı');return;}
  u.tBL={value:null};u.uBL={value:0};u.uCP={value:new THREE.Vector3()};u.uBLc={value:new THREE.Color()};u.uBW={value:new THREE.Vector2(MW,MH)};u.uBT={value:0};
  f=f.replace('uniform sampler2D tM,','uniform sampler2D tBL;uniform float uBL,uBT;uniform vec3 uCP,uBLc;uniform vec2 uBW;\nuniform sampler2D tM,');
  f=f.replace(an,`if(uBL>0.){float bd=texture2D(tD,vUv).x;if(bd<.99999){vec3 bw=uCP+uCR*vpos(vUv);float bm=texture2D(tBL,bw.xz/uBW).r;
      float n=sin(bw.x*.9+uBT*.4)*sin(bw.z*.8-uBT*.3)*.08;float bk=smoothstep(.9,.25,bm+n)*uBL;c=mix(c,uBLc,bk);}}\n    `+an);
  COMP.fragmentShader=f;COMP.needsUpdate=true;COMP.userData.bl=1;}
BLV=(x,y)=>{if(!BOLUM.cur||typeof state==='undefined'||state!=='play')return true;const b=blOf(x,y);return !b||b===BOLUM.cur;};
if(!BL_MOB)BLPP=true;
{const rf=renderFinal;renderFinal=function(env){try{blComp();if(COMP.userData.bl){const u=COMP.uniforms,on=state==='play'&&P&&BOLUM.tex&&BOLUM.mcur===BOLUM.cur;u.uBL.value=on?1:0;
    if(on){u.tBL.value=BOLUM.tex;u.uCP.value.setFromMatrixPosition(CAM3.matrixWorld);u.uBLc.value.copy(SC.fog.color);u.uBT.value=performance.now()/1000;}}}catch(e){}
  return rf.apply(this,arguments);};}
{const dm=drawMini;drawMini=function(){const r=dm.apply(this,arguments);try{if(state!=='play'||!P||!BOLUM.mc)return r;const c=$('#mini'),g=c.getContext('2d'),N=70,sz=c.width;
  g.save();g.setTransform(1,0,0,1,0,0);g.imageSmoothingEnabled=true;g.drawImage(BOLUM.mc,P.x/T-N/2,P.y/T-N/2,N,N,0,0,sz,sz);g.restore();
  g.save();g.setTransform(1,0,0,1,0,0);g.translate(sz/2,sz/2);g.rotate(P.face||0);g.fillStyle='#fff6d8';g.strokeStyle='#1a0e04';g.lineWidth=2;g.beginPath();g.moveTo(7,0);g.lineTo(-5,-5);g.lineTo(-2,0);g.lineTo(-5,5);g.closePath();g.stroke();g.fill();g.restore();}catch(e){}return r;};}
if(typeof mp2Draw==='function'){const md=mp2Draw;mp2Draw=function(){const r=md.apply(this,arguments);try{if(!BOLUM.mc)return r;const cv=document.getElementById('mp2cv');if(!cv)return r;
  const g=cv.getContext('2d'),W2=cv.width,H2=cv.height,k=mp2K(cv),sx=x=>(x-MP2.cx)*k+W2/2,sy=y=>(y-MP2.cy)*k+H2/2;
  g.save();g.imageSmoothingEnabled=true;g.drawImage(BOLUM.mc,sx(0),sy(0),MW*k,MH*k);g.restore();
  {const X=sx(P.x/T),Y=sy(P.y/T);g.save();g.translate(X,Y);g.rotate(P.face||0);g.fillStyle='#fff6d8';g.strokeStyle='#1a0e04';g.lineWidth=2.5;g.beginPath();g.moveTo(13,0);g.lineTo(-8,-8);g.lineTo(-4,0);g.lineTo(-8,8);g.closePath();g.stroke();g.fill();g.restore();}
  for(const p of BOLUM.kapi)if(p.b===BOLUM.cur){const X=sx(p.x/T),Y=sy(p.y/T);g.fillStyle='#120a04';g.beginPath();g.arc(X,Y,9,0,TAU);g.fill();g.fillStyle=blB(p.b).c;g.beginPath();g.arc(X,Y,6,0,TAU);g.fill();
    g.font='700 13px Cinzel,serif';g.textAlign='center';g.lineWidth=4;g.strokeStyle='rgba(10,4,2,.9)';g.strokeText('Bölüm Kapısı',X,Y-16);g.fillStyle='#ffe1a0';g.fillText('Bölüm Kapısı',X,Y-16);}
  const zn=document.getElementById('mp2z');const b=blB(BOLUM.cur);if(zn&&b&&zn.textContent.indexOf('Bölüm')<0)zn.textContent=`Bölüm ${b.id} · ${b.n}  ·  `+zn.textContent;
  const f=document.querySelector('#mp2 .mp2-f');if(f&&!document.getElementById('blMapBtn')){const bt=document.createElement('button');bt.id='blMapBtn';bt.className='blbtn pri';bt.textContent='Bölümler';
    bt.style.cssText='position:absolute;left:18px;top:74px;z-index:3';bt.addEventListener('click',e=>{e.stopPropagation();try{mp2Close();}catch(_){}blPanel();});f.appendChild(bt);}
}catch(e){}return r;};}

// ---------- sınırlar herkese kapalı (oyuncu ve canavarlar) ----------
function blSinir(){const now=performance.now();if(now-(BOLUM.snT||0)<4000)return;BOLUM.snT=now;try{toast('Haritanın sınırı','Diğer bölümlere Bölüm Kapısı\'ndan geçilir');}catch(e){}}
{const me=moveEnt;moveEnt=function(e,dx,dy,r){try{if(BOLUM.on&&state==='play'){const b0=blOf(e.x,e.y);if(b0){
    if(dx&&blOf(e.x+dx+Math.sign(dx)*r,e.y)!==b0){dx=0;if(e===P)blSinir();}
    if(dy&&blOf(e.x,e.y+dy+Math.sign(dy)*r)!==b0){dy=0;if(e===P)blSinir();}
    if(!dx&&!dy)return false;}}}catch(_){}
  return me.call(this,e,dx,dy,r);};}
// ışınlanma: kilitli bölüme yok; başka bölüme geçerken yükleme ekranı
function blYukle(b,fn){document.getElementById('blYuk')?.remove();const el=document.createElement('div');el.id='blYuk';el.style.setProperty('--bc',b.c);
  el.innerHTML=`<div class="bx"><small>BÖLÜM ${b.id}</small><b>${b.n}</b><span>${b.ar}</span><div class="bar"><i></i></div><p>${b.d}</p></div>`;document.body.appendChild(el);
  requestAnimationFrame(()=>el.classList.add('on'));setTimeout(()=>{try{fn();}catch(e){console.warn(e);}},650);setTimeout(()=>{el.classList.add('off');setTimeout(()=>el.remove(),700);},1900);}
{const tp=teleportPlayer;teleportPlayer=function(x,y,label){try{if(P&&state==='play'&&BOLUM.on){const b=blOf(x,y);if(b&&!blAcik(b)){blUyari(blB(b));log(`${blB(b).n} henüz kilitli.`,'bad');return;}
    if(b&&b!==BOLUM.cur&&!BOLUM.yuk){BOLUM.yuk=1;const a=arguments,t=this;blYukle(blB(b),()=>{BOLUM.yuk=0;tp.apply(t,a);});return;}}}catch(e){BOLUM.yuk=0;}
  return tp.apply(this,arguments);};}
{const td=teleDest;teleDest=function(id){try{const d=TELE_DEST.find(x=>x.id===id);if(d&&P){const p=d.at();const b=p&&blOf(p[0],p[1]);if(b&&!blAcik(b)){blUyari(blB(b));log(`${blB(b).n} henüz kilitli.`,'bad');return;}}}catch(e){}return td.apply(this,arguments);};}
{const rv=revive;revive=function(here){const c=BOLUM.cur;const r=rv.apply(this,arguments);try{if(!here&&c>1&&BOLUM.on){const [x,y]=blVaris(blB(c));P.x=x;P.y=y;cam.x=x;cam.y=y;}}catch(e){}return r;};}

// ---------- bölüm kapıları (her bölümün kasabasında) ----------
BOLUM.kapi=[];
function blVaris(b){const k=BOLUM.kapi.find(p=>p.b===b.id);if(k)return [k.x,k.y+2.4*T];return blTownAt(b);}
function blGec(b){if(!blAcik(b.id)){blUyari(b);return;}if(blOf(P.x,P.y)===b.id){log(`Zaten ${b.n} bölümündesin.`,'sys');return;}const [x,y]=blVaris(b);teleportPlayer(x,y,b.n);}
function blKapiKur(){if(BOLUM.kapi.length||typeof SC==='undefined')return;
  const bos=(cx,cy,b)=>{for(let yy=cy-2;yy<=cy+3;yy++)for(let xx=cx-3;xx<=cx+3;xx++){if(xx<2||yy<2||xx>=MW-2||yy>=MH-2)return false;const i=yy*MW+xx;if(solid[i]||ground[i]===3||ground[i]===4||BOLUM.zb[ZT[i]]!==b)return false;}
    for(const n of NPCS)if(Math.hypot(n.x/T-cx,n.y/T-cy)<5)return false;for(const d of decos)if(Math.abs(d.tx-cx)<4&&Math.abs(d.ty-cy)<4)return false;return true;};
  for(const b of BOLUM.L){const [ax,ay]=blTownAt(b);let px=ax,py=ay;const tx0=Math.round(ax/T),ty0=Math.round(ay/T);let bul=false;
    for(let r=7;r<=22&&!bul;r++)for(let k=0;k<32&&!bul;k++){const an=k/32*Math.PI*2+Math.PI/2,cx=Math.round(tx0+Math.cos(an)*r),cy=Math.round(ty0+Math.sin(an)*r);if(bos(cx,cy,b.id)){px=(cx+.5)*T;py=(cy+.5)*T;bul=true;}}
    if(blOf(px,py)!==b.id){px=ax;py=ay;}
    const G=new THREE.Group(),x=px/T,z=py/T,h=hAt(x,z);G.position.set(x,h,z);G.name='blKapi';
    const tas=new THREE.MeshStandardMaterial({color:0x5e5248,roughness:.85,metalness:.05});
    const halka=new THREE.Mesh(new THREE.TorusGeometry(1.55,.26,14,48),tas);halka.position.y=1.9;halka.castShadow=true;G.add(halka);
    const run=new THREE.Mesh(new THREE.TorusGeometry(1.55,.07,8,64),new THREE.MeshBasicMaterial({color:new THREE.Color(b.c),toneMapped:false}));run.position.set(0,1.9,.24);G.add(run);
    const run2=run.clone();run2.position.z=-.24;G.add(run2);
    const taban=new THREE.Mesh(new THREE.BoxGeometry(4.2,.4,1.4),tas);taban.position.y=.1;taban.castShadow=true;taban.receiveShadow=true;G.add(taban);
    for(const sx of [-1.75,1.75]){const ay2=new THREE.Mesh(new THREE.BoxGeometry(.55,1.3,.7),tas);ay2.position.set(sx,.85,0);ay2.castShadow=true;G.add(ay2);}
    const disk=new THREE.Mesh(new THREE.CircleGeometry(1.42,48),new THREE.ShaderMaterial({transparent:true,depthWrite:false,side:THREE.DoubleSide,blending:THREE.AdditiveBlending,
      uniforms:{uT:{value:0},uC:{value:new THREE.Color(b.c)}},vertexShader:'varying vec2 vU;void main(){vU=uv*2.-1.;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
      fragmentShader:'uniform float uT;uniform vec3 uC;varying vec2 vU;void main(){float r=length(vU),a=atan(vU.y,vU.x);float sw=.5+.5*sin(a*4.+r*9.-uT*2.6);float sw2=.5+.5*sin(-a*3.+r*14.-uT*1.7);float e=smoothstep(1.,.86,r);float core=smoothstep(.55,0.,r);vec3 col=mix(uC,vec3(1.),core*.55+sw2*.15);float al=e*(.30+.45*sw*sw2+core*.35);gl_FragColor=vec4(col*al,al);}'}));
    disk.position.y=1.9;G.add(disk);
    const c=document.createElement('canvas');c.width=512;c.height=112;const g=c.getContext('2d');g.textAlign='center';g.font='700 46px Cinzel, serif';g.lineWidth=8;g.strokeStyle='#120a04';g.strokeText('BÖLÜM KAPISI',256,56);g.fillStyle='#ffe1a0';g.fillText('BÖLÜM KAPISI',256,56);
    g.font='600 28px "Alegreya Sans", sans-serif';g.lineWidth=6;g.strokeText('Diğer bölümlere geçiş · F',256,96);g.fillStyle='#e8d8b8';g.fillText('Diğer bölümlere geçiş · F',256,96);
    const tx=new THREE.CanvasTexture(c);tx.colorSpace=THREE.SRGBColorSpace;const sp=new THREE.Sprite(new THREE.SpriteMaterial({map:tx,transparent:true,depthWrite:false}));sp.scale.set(4.6,1,1);sp.position.y=4.3;G.add(sp);
    SC.add(G);BOLUM.kapi.push({b:b.id,x:px,y:py,G,disk});
    // kapının çevresi yürünebilir kalsın
    try{for(let yy=Math.floor(z)-1;yy<=Math.floor(z)+1;yy++)for(let xx=Math.floor(x)-2;xx<=Math.floor(x)+2;xx++){const i=yy*MW+xx;if(solid[i]===1||solid[i]===4)solid[i]=0;}}catch(e){}}}
function blKapiYakin(r){if(!P)return null;for(const k of BOLUM.kapi)if(Math.hypot(k.x-P.x,k.y-P.y)<r)return k;return null;}
addEventListener('keydown',e=>{if(e.code!=='KeyF'||typeof state==='undefined'||state!=='play'||!P||BOLUM.yuk)return;if(document.activeElement&&/INPUT|TEXTAREA/.test(document.activeElement.tagName))return;
  if(blKapiYakin(110)){e.preventDefault();e.stopImmediatePropagation();blPanel(0,true);}},true);
setInterval(()=>{try{if(typeof state==='undefined'||state!=='play'||!P)return;for(const k of BOLUM.kapi)k.disk.material.uniforms.uT.value=performance.now()/1000;
  const k=blKapiYakin(48);if(k&&!BOLUM.kAcik&&!document.getElementById('blP')&&!BOLUM.yuk){BOLUM.kAcik=1;blPanel(0,true);}if(!blKapiYakin(95))BOLUM.kAcik=0;}catch(e){}},120);

// ---------- başlangıç / göç ----------
function blGir(b,ilk){BOLUM.cur=b;blMaskYap(b);if(!ilk)setTimeout(()=>blKart(b),700);}
function blBasla(){const s=blSt();if(!s)return;BOLUM.on=true;blKapiKur();
  if(s.yeni){delete s.yeni;s.ilk=1;for(const b of BOLUM.L)if(P.lvl>=b.lv&&s.a.indexOf(b.id)<0)s.a.push(b.id);s.a.sort();}
  if(s.a.indexOf(1)<0)s.a.unshift(1);
  const here=blOf(P.x,P.y);if(here&&!blAcik(here)){const top=blB(Math.max(...s.a));const [x,y]=blVaris(top);P.x=x;P.y=y;try{cam.x=x;cam.y=y;}catch(e){}log(`Kilitli bir bölümdeydin; ${top.n} bölümüne taşındın.`,'sys');}
  BOLUM.lp=[P.x,P.y];blGir(blOf(P.x,P.y)||1,true);setTimeout(()=>blKart(BOLUM.cur),1800);
  if(s.ilk){delete s.ilk;if(P.lvl>=5)setTimeout(()=>blGoc(),2600);}}
function blGoc(){const s=blSt();if(!s)return;const top=blB(Math.max(...s.a));const here=blOf(P.x,P.y);
  blEkran(top,{t1:'ÖTÜKEN ARTIK AYRI HARİTALARA BÖLÜNDÜ',ac:`Dünya beş ayrı bölüme ayrıldı. Bölümler arasında yürünmez; her kasabadaki <b>Bölüm Kapısı</b>'ndan ışınlanılır. Seviyene göre açık bölümlerin: <b>${s.a.map(i=>blB(i).n).join(', ')}</b>.`,
    git:top.id!==here&&top.id>1?`${top.n} bölümüne geç`:null});}

// ---------- döngü ----------
let BL_P=null;
setInterval(()=>{try{if(typeof state==='undefined'||state!=='play'||!P){BL_P=null;return;}
  if(BL_P!==P){BL_P=P;blBasla();return;}
  const s=blSt();
  for(const b of BOLUM.L){if(blAcik(b.id))continue;if(blHazir(b)){s.a.push(b.id);s.a.sort();try{save();}catch(e){}log(`Yeni bölüm açıldı: ${b.n}!`,'gold');blEkran(b);}break;}
}catch(e){console.warn('bolum',e);}},500);
// her karede: sınırı aşan küçük hareketler (itilme, atılma) geri alınır; ışınlanma gibi büyük sıçramalar bölüm değiştirir
{const rf=renderFinal;renderFinal=function(){try{if(P&&state==='play'&&BOLUM.on&&BOLUM.lp){const b=blOf(P.x,P.y);
    if(b&&b!==BOLUM.cur){const j=Math.hypot(P.x-BOLUM.lp[0],P.y-BOLUM.lp[1]);if(j>6*T){if(!blAcik(b)){P.x=BOLUM.lp[0];P.y=BOLUM.lp[1];}else{blGir(b);BOLUM.lp=[P.x,P.y];}}else{P.x=BOLUM.lp[0];P.y=BOLUM.lp[1];if(P.dash)P.dash=null;}}
    else BOLUM.lp=[P.x,P.y];}}catch(e){}return rf.apply(this,arguments);};}
