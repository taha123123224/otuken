// ================= BL1 v10.71: BÖLÜM SİSTEMİ (Aşama 1) =================
// Dünya 5 bölüme ayrıldı. Her bölümün kendi bölgeleri, zindanları, kasabası ve giriş şartı var.
// Kilitli bir bölüme yürüyerek, binekle, beceriyle ya da ışınlanarak girilemez; sınırda parlayan mühür duvarı ve
// bölüm kapısı tabelası durur, yaklaşınca eksik şartlar listelenir. Şartlar tamamlanınca bölüm kendiliğinden açılır
// ve tanıtım ekranı çıkar. Haritada (M) kilitli bölümler karartılır; "Bölümler" panelinden her bölüme göz atılır.
// Mevcut karakterler: seviyelerinin yettiği bölümler baştan açık sayılır (ilerleme kaybı yok).
const BOLUM={L:[
  {id:1,n:'Yongan Vadisi',de:"Yongan Vadisi'nde",z:[0,1],lv:1,ar:'Sv. 1–15',c:'#9fe08a',town:'village',tn:'Yongan Köyü',
   d:'Bozkurt soyunun yurdu. Bambu ormanlarında ilk avlarını yap, Köy Muhafızı\'nın görevlerini tamamla ve ilk ekipmanını topla.'},
  {id:2,n:'Derin Orman',de:"Derin Orman'da",z:[2,5],lv:15,ar:'Sv. 15–25',c:'#6fd0a0',town:'village',tn:'Yongan Köyü',k:50,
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

// ---------- kilit uyarısı ----------
function blUyari(b){const now=performance.now();let el=document.getElementById('blKilit');if(!el){el=document.createElement('div');el.id='blKilit';document.body.appendChild(el);}
  if(BOLUM.kp!==b.id||now-BOLUM.msgT>900){el.innerHTML=`<b>🔒 ${b.n} · Bölüm ${b.id}</b>${blSart(b).map(([t,ok,pr])=>`<div class="r ${ok?'ok':''}"><i>${ok?'✓':'✗'}</i>${t}<em>${pr}</em></div>`).join('')}`;
    if(now-BOLUM.msgT>2500){try{AU.play('err');}catch(e){}}BOLUM.msgT=now;BOLUM.kp=b.id;}
  el.classList.add('on');clearTimeout(BOLUM.ut);BOLUM.ut=setTimeout(()=>el.classList.remove('on'),2600);}
// ---------- hareket engeli ----------
{const me=moveEnt;moveEnt=function(e,dx,dy,r){if(e===P&&P&&state==='play'){const b0=blOf(e.x,e.y);
    if(dx){const b=blOf(e.x+dx+Math.sign(dx)*r,e.y);if(b&&b!==b0&&!blAcik(b)){blUyari(blB(b));dx=0;}}
    if(dy){const b=blOf(e.x,e.y+dy+Math.sign(dy)*r);if(b&&b!==b0&&!blAcik(b)){blUyari(blB(b));dy=0;}}
    if(!dx&&!dy)return false;}
  return me.call(this,e,dx,dy,r);};}
{const tp=teleportPlayer;teleportPlayer=function(x,y,label){try{if(P&&state==='play'){const b=blOf(x,y);if(b&&!blAcik(b)){blUyari(blB(b));log(`${blB(b).n} henüz kilitli.`,'bad');return;}}}catch(e){}return tp.apply(this,arguments);};}
// ışınlayıcı: kilitli bölüme ücret alınmadan reddedilir
{const td=teleDest;teleDest=function(id){try{const d=TELE_DEST.find(x=>x.id===id);if(d&&P){const p=d.at();const b=p&&blOf(p[0],p[1]);if(b&&!blAcik(b)){blUyari(blB(b));log(`${blB(b).n} henüz kilitli.`,'bad');return;}}}catch(e){}return td.apply(this,arguments);};}
// ---------- sayım ----------
{const km=killMob;killMob=function(m){const r=km.apply(this,arguments);try{if(P&&m){const s=blSt(),b=blOf(m.x,m.y);if(s&&b){if(m.metin)s.m[b]=(s.m[b]||0)+1;else s.k[b]=(s.k[b]||0)+1;}}}catch(e){}return r;};}

// ---------- başlangıç / göç ----------
function blBasla(){const s=blSt();if(!s)return;
  if(s.yeni){delete s.yeni;s.ilk=1;for(const b of BOLUM.L)if(P.lvl>=b.lv&&s.a.indexOf(b.id)<0)s.a.push(b.id);s.a.sort();}
  if(s.a.indexOf(1)<0)s.a.unshift(1);
  // kilitli bir bölümde kalmışsa en yüksek açık bölümün kasabasına
  const here=blOf(P.x,P.y);if(here&&!blAcik(here)){const top=blB(Math.max(...s.a));const [x,y]=blTownAt(top);P.x=x;P.y=y;try{cam.x=x;cam.y=y;}catch(e){}log(`Kilitli bir bölümdeydin; ${top.tn}'ne taşındın.`,'sys');}
  BOLUM.cur=blOf(P.x,P.y);BOLUM.sig='';BOLUM.lp=[P.x,P.y];blDuvar();
  if(s.ilk){delete s.ilk;if(P.lvl>=5){setTimeout(()=>blGoc(),2500);return;}}else setTimeout(()=>blKart(BOLUM.cur),1800);}
function blGoc(){const s=blSt();if(!s)return;const top=blB(Math.max(...s.a));const here=blOf(P.x,P.y);
  blEkran(top,{t1:'ÖTÜKEN ARTIK BÖLÜMLERE AYRILDI',ac:`Dünya beş bölüme bölündü. Seviyen ve başarıların yeni bölümlerin kapılarını açar. Seviyene göre açık bölümlerin: <b>${s.a.map(i=>blB(i).n).join(', ')}</b>.`,
    git:top.id!==here&&top.id>1?`${top.tn}'ne git`:null});}

// ---------- tanıtım ekranları ----------
function blCanli(b){const say={};try{for(const m of mobs){if(m.dead||m.metin)continue;const z=blZ(m.x,m.y);if(b.z.indexOf(z)<0)continue;const n=(typeof mobName==='function'?mobName(m):m.d&&m.d.n)||'';if(n)say[n]=(say[n]||0)+1;}}catch(e){}
  return Object.keys(say).sort((a,c)=>say[c]-say[a]).slice(0,8);}
function blEkran(b,o={}){document.getElementById('blAc')?.remove();const el=document.createElement('div');el.id='blAc';el.style.setProperty('--bc',b.c);
  const cn=blCanli(b),zn=b.z.map(z=>ZONE_N[z]).filter(Boolean);
  el.innerHTML=`<div class="bx"><div class="t1">${o.t1||'YENİ BÖLÜM AÇILDI'}</div><div class="t2">${b.n}</div><div class="t3">BÖLÜM ${b.id} · ${b.ar}</div><hr>
   <p>${o.ac||b.d}</p>${o.ac?`<p style="color:#c9b58e">${b.d}</p>`:''}
   <div class="ch">${zn.map(z=>`<span>📍 ${z}</span>`).join('')}${zn.indexOf(b.tn)<0?`<span>🏠 ${b.tn}</span>`:''}</div>
   ${cn.length?`<div class="ch">${cn.map(n=>`<span>⚔ ${n}</span>`).join('')}</div>`:''}
   <div class="bt">${o.git!==null?`<button class="blbtn pri" data-bl="git">${o.git||b.tn+"'ne ışınlan"}</button>`:''}<button class="blbtn" data-bl="kapat">${o.git===null?'Tamam':'Daha sonra'}</button></div></div>`;
  document.body.appendChild(el);try{AU.play('level');}catch(e){}
  el.addEventListener('click',e=>{const k=e.target.closest('[data-bl]');if(!k)return;el.remove();if(k.dataset.bl==='git'){const [x,y]=blTownAt(b);teleportPlayer(x,y,b.tn);}});}
function blKart(id){const b=blB(id);if(!b)return;let el=document.getElementById('blKart');if(!el){el=document.createElement('div');el.id='blKart';document.body.appendChild(el);}
  el.innerHTML=`<small>BÖLÜM ${b.id}</small><b>${b.n}</b><hr><span>${b.ar}</span>`;el.style.setProperty('--bc',b.c);el.classList.add('on');clearTimeout(BOLUM.kt);BOLUM.kt=setTimeout(()=>el.classList.remove('on'),3200);}

// ---------- sınır mühür duvarı + bölüm kapısı tabelaları ----------
function blDuvar(){const s=blSt();if(!s||typeof SC==='undefined'||typeof THREE==='undefined')return;const sig=s.a.join(',');if(sig===BOLUM.sig)return;BOLUM.sig=sig;
  if(BOLUM.mesh){SC.remove(BOLUM.mesh);BOLUM.mesh.geometry.dispose();BOLUM.mesh=null;}for(const l of BOLUM.lab){SC.remove(l);l.material.map.dispose();l.material.dispose();}BOLUM.lab=[];
  const pos=[],uv=[],H=3.3,gates=[];const bz=(i)=>BOLUM.zb[ZT[i]]||0;
  const kil=new Uint8Array(MW*MH),acik=new Uint8Array(MW*MH);for(let i=0;i<MW*MH;i++){const b=bz(i);if(!b)continue;if(blAcik(b))acik[i]=1;else kil[i]=1;}
  for(let y=1;y<MH-1;y++)for(let x=1;x<MW-1;x++){const i=y*MW+x,a=bz(i);if(!a)continue;
    for(const [dx,dy] of [[1,0],[0,1]]){const j=i+dy*MW+dx,c=bz(j);if(c&&c!==a&&(ground[i]===1||ground[j]===1))gates.push([x+.5+dx*.5,y+.5+dy*.5,Math.max(a,c)]);}}
  // kilitli alanın sınırı: tile merkezleri üzerinde marching squares, sonra yumuşatma (basamak görüntüsü olmaz)
  const V=new Map(),E=[];const vk=(x,y)=>{const k=Math.round(x*2)*4096+Math.round(y*2);let v=V.get(k);if(!v){v={x,y,n:[]};V.set(k,v);}return v;};
  const yakinAcik=(x,y)=>{const cx=Math.floor(x),cy=Math.floor(y);for(let yy=cy-1;yy<=cy+1;yy++)for(let xx=cx-1;xx<=cx+1;xx++)if(acik[yy*MW+xx])return true;return false;};
  const seg=(ax,ay,bx,by)=>{if(!yakinAcik((ax+bx)/2,(ay+by)/2))return;const A=vk(ax,ay),B=vk(bx,by);if(A===B)return;A.n.push(B);B.n.push(A);E.push([A,B]);};
  for(let y=1;y<MH-2;y++)for(let x=1;x<MW-2;x++){const i=y*MW+x;const c=kil[i]|kil[i+1]<<1|kil[i+MW+1]<<2|kil[i+MW]<<3;if(c===0||c===15)continue;
    const X=x+.5,Y=y+.5,t=[X+.5,Y],r=[X+1,Y+.5],b=[X+.5,Y+1],l=[X,Y+.5];
    const L={1:[[l,t]],2:[[t,r]],3:[[l,r]],4:[[r,b]],5:[[l,t],[r,b]],6:[[t,b]],7:[[l,b]],8:[[b,l]],9:[[t,b]],10:[[t,r],[b,l]],11:[[r,b]],12:[[r,l]],13:[[t,r]],14:[[l,t]]}[c];
    for(const [p,q] of L)seg(p[0],p[1],q[0],q[1]);}
  for(let it=0;it<5;it++){for(const v of V.values()){if(v.n.length!==2)continue;v.nx=v.x*.5+(v.n[0].x+v.n[1].x)*.25;v.ny=v.y*.5+(v.n[0].y+v.n[1].y)*.25;}
    for(const v of V.values())if(v.nx!=null){v.x=v.nx;v.y=v.ny;v.nx=null;}}
  for(const v of V.values())v.h=hAt(v.x,v.y)-.5;
  for(const [A,B] of E){const L=Math.hypot(B.x-A.x,B.y-A.y);const u0=(A.x+A.y)*.5,u1=u0+L*.5;
    pos.push(A.x,A.h,A.y, B.x,B.h,B.y, B.x,B.h+H,B.y, A.x,A.h,A.y, B.x,B.h+H,B.y, A.x,A.h+H,A.y);uv.push(u0,0,u1,0,u1,1,u0,0,u1,1,u0,1);}
  if(pos.length){const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(pos,3));g.setAttribute('uv',new THREE.Float32BufferAttribute(uv,2));
    if(!BOLUM.mat)BOLUM.mat=new THREE.ShaderMaterial({transparent:true,depthWrite:false,side:THREE.DoubleSide,blending:THREE.AdditiveBlending,fog:false,uniforms:{uT:{value:0},uC:{value:new THREE.Color('#ff6a3a')}},
      vertexShader:`varying vec2 vUv;varying float vD;void main(){vUv=uv;vec4 w=modelMatrix*vec4(position,1.);vD=distance(w.xyz,cameraPosition);gl_Position=projectionMatrix*viewMatrix*w;}`,
      fragmentShader:`uniform float uT;uniform vec3 uC;varying vec2 vUv;varying float vD;
        float h(float n){return fract(sin(n*12.9898)*43758.5453);}
        void main(){float y=vUv.y,u=vUv.x*4.;float glow=pow(1.-y,1.7);float id=floor(u),f=fract(u),r=h(id);
          float streak=smoothstep(.5,0.,abs(f-.5))*(.45+.55*sin(uT*1.7+r*6.283))*r;
          float rise=fract(y*1.3-uT*.22+r);float flow=smoothstep(0.,.12,rise)*smoothstep(.36,.12,rise)*(1.-y);
          float a=(glow*.62+streak*glow*.55+flow*.35*r+smoothstep(.07,0.,y)*.8)*smoothstep(75.,22.,vD)*smoothstep(1.,5.,vD);
          gl_FragColor=vec4(mix(uC,vec3(1.,.78,.5),glow*.35)*a,a);}`});
    BOLUM.mesh=new THREE.Mesh(g,BOLUM.mat);BOLUM.mesh.frustumCulled=false;BOLUM.mesh.renderOrder=5;BOLUM.mesh.name='blDuvar';SC.add(BOLUM.mesh);}
  // yol geçişlerine tabela (her kümeden bir tane)
  const used=[];for(const [x,y,hi] of gates){if(used.some(u=>Math.hypot(u[0]-x,u[1]-y)<14))continue;used.push([x,y]);
    const b=blB(hi),acik=blAcik(hi),c=document.createElement('canvas');c.width=512;c.height=128;const g=c.getContext('2d');
    const gr=g.createLinearGradient(0,0,0,128);gr.addColorStop(0,'#2a1d12');gr.addColorStop(1,'#0e0905');g.fillStyle=gr;g.beginPath();g.roundRect(6,6,500,116,18);g.fill();
    g.lineWidth=4;g.strokeStyle=acik?'#d8aa5c':'#ff7a5a';g.stroke();g.textAlign='center';g.fillStyle=acik?'#ffe1a0':'#ffb08a';g.font='700 40px Cinzel, serif';g.fillText((acik?'':'🔒 ')+b.n,256,62);
    g.font='600 26px "Alegreya Sans", sans-serif';g.fillStyle='#e8d8b8';g.fillText(`Bölüm ${b.id} · ${acik?b.ar:'Sv. '+b.lv+' gerekli'}`,256,100);
    const tx=new THREE.CanvasTexture(c);tx.colorSpace=THREE.SRGBColorSpace;const sp=new THREE.Sprite(new THREE.SpriteMaterial({map:tx,transparent:true,depthWrite:false,fog:false}));
    sp.scale.set(4.4,1.1,1);sp.position.set(x,hAt(x,y)+3.9,y);sp.renderOrder=6;sp.name='blTabela';SC.add(sp);BOLUM.lab.push(sp);}
  BOLUM.mask=null;}

// ---------- büyük harita: kilitli bölümler karartılır + Bölümler paneli ----------
function blMask(){const s=blSt(),sig=s?s.a.join(','):'';if(BOLUM.mask&&BOLUM.maskSig===sig)return BOLUM.mask;BOLUM.maskSig=sig;const N=440,m=document.createElement('canvas');m.width=m.height=N;
  const mg=m.getContext('2d'),id=mg.createImageData(N,N),cen={};
  for(let py=0;py<N;py++)for(let px=0;px<N;px++){const tx=px*MW/N|0,ty=py*MH/N|0,z=ZT[ty*MW+tx],b=BOLUM.zb[z];if(!b||blAcik(b))continue;const o=(py*N+px)*4,st=((px+py)%7)<2;
    id.data[o]=st?60:6;id.data[o+1]=st?16:3;id.data[o+2]=st?10:3;id.data[o+3]=st?175:150;(cen[z]=cen[z]||[0,0,0]);cen[z][0]+=tx;cen[z][1]+=ty;cen[z][2]++;}
  mg.putImageData(id,0,0);BOLUM.mask=m;BOLUM.cen=cen;return m;}
// harita (M): kilitli bölümler karartılıp taranır, üstlerine kilit ve şart yazılır; "Bölümler" düğmesi
if(typeof mp2Draw==='function'){const md=mp2Draw;mp2Draw=function(){const r=md.apply(this,arguments);try{const s=blSt();if(!s)return r;const cv=document.getElementById('mp2cv');if(!cv)return r;
  const g=cv.getContext('2d'),W2=cv.width,H2=cv.height,k=mp2K(cv),sx=x=>(x-MP2.cx)*k+W2/2,sy=y=>(y-MP2.cy)*k+H2/2;const m=blMask();
  g.save();g.globalCompositeOperation='source-over';g.imageSmoothingEnabled=true;g.drawImage(m,sx(0),sy(0),MW*k,MH*k);g.restore();
  g.textAlign='center';g.textBaseline='middle';const fs=Math.max(12,Math.min(22,9+k*4));
  const RING={2:[Math.PI/2,122],3:[Math.PI/2,172],4:[Math.PI/2,228]};for(const z in BOLUM.cen){const q=BOLUM.cen[z];if(q[2]<40)continue;const b=blB(BOLUM.zb[z]),rg=RING[z],X=rg?sx(VCX+Math.cos(rg[0])*rg[1]):sx(q[0]/q[2]),Y=rg?sy(VCY+Math.sin(rg[0])*rg[1]):sy(q[1]/q[2]);
    g.lineJoin='round';g.font=`700 ${fs}px Cinzel,serif`;g.lineWidth=4;g.strokeStyle='rgba(10,4,2,.9)';g.strokeText('🔒 KİLİTLİ',X,Y-fs*.9);g.fillStyle='#ff9a7a';g.fillText('🔒 KİLİTLİ',X,Y-fs*.9);
    g.font=`600 ${fs*.7}px "Alegreya Sans",sans-serif`;g.strokeText(`Bölüm ${b.id} · Sv. ${b.lv} gerekli`,X,Y+fs*1.6);g.fillStyle='#f0d8c0';g.fillText(`Bölüm ${b.id} · Sv. ${b.lv} gerekli`,X,Y+fs*1.6);}
  const f=document.querySelector('#mp2 .mp2-f');if(f&&!document.getElementById('blMapBtn')){const bt=document.createElement('button');bt.id='blMapBtn';bt.className='blbtn pri';bt.textContent='Bölümler';
    bt.style.cssText='position:absolute;left:18px;top:74px;z-index:3';bt.addEventListener('click',e=>{e.stopPropagation();try{mp2Close();}catch(_){}blPanel();});f.appendChild(bt);}
}catch(e){}return r;};}
function blPanel(sec){document.getElementById('blP')?.remove();const s=blSt();if(!s)return;const el=document.createElement('div');el.id='blP';
  el.innerHTML=`<div class="bx"><header><b>Ötüken Bölümleri</b><button class="blbtn" data-blp="x">Kapat</button></header><nav></nav><article></article></div>`;document.body.appendChild(el);
  let cur=sec||blOf(P.x,P.y)||1;
  const ciz=()=>{el.querySelector('nav').innerHTML=BOLUM.L.map(b=>`<button data-blp="${b.id}" class="${b.id===cur?'on':''} ${blAcik(b.id)?'':'kil'}" style="--bc:${b.c}"><i>${blAcik(b.id)?b.id:'🔒'}</i>${b.n}<small>${b.ar}${blOf(P.x,P.y)===b.id?' · buradasın':''}</small></button>`).join('');
    const b=blB(cur),ac=blAcik(b.id),sr=blSart(b),cn=blCanli(b),ar=el.querySelector('article');ar.style.setProperty('--bc',b.c);
    ar.innerHTML=`<h3>${b.n}<span class="rozet" style="background:${ac?'#2c5a24':'#5a2418'};color:${ac?'#c8f0b8':'#ffc8b0'}">${ac?'AÇIK':'KİLİTLİ'}</span></h3><div class="alt">Bölüm ${b.id} · ${b.ar} · Kasaba: ${b.tn}</div><p>${b.d}</p>
      <h4>Bölgeler</h4><div class="ch">${b.z.map(z=>ZONE_N[z]?`<span>📍 ${ZONE_N[z]} <small style="color:#a8977a">${ZONE_LV[z]||''}</small></span>`:'').join('')}</div>
      ${cn.length?`<h4>Canlılar</h4><div class="ch">${cn.map(n=>`<span>⚔ ${n}</span>`).join('')}</div>`:''}
      <h4>${b.id===1?'Başlangıç bölümü':'Giriş şartları'}</h4>${b.id===1?'<p>Herkese açık.</p>':sr.map(([t,ok,pr])=>{const p=pr.split('/');const w=p.length===2?Math.min(100,(+p[0])/(+p[1])*100):ok?100:0;
        return `<div class="sr ${ok?'ok':''}">${ok?'✓':'✗'} ${t}<em>${pr}</em></div>${!ok&&p.length===2?`<div class="bar"><i style="width:${w}%"></i></div>`:''}`;}).join('')}
      ${ac&&blOf(P.x,P.y)!==b.id?`<div style="margin-top:14px"><button class="blbtn pri" data-blp="git">${b.tn}'ne ışınlan</button></div>`:''}`;};
  ciz();el.addEventListener('click',e=>{if(e.target===el){el.remove();return;}const k=e.target.closest('[data-blp]');if(!k)return;const v=k.dataset.blp;
    if(v==='x'){el.remove();return;}if(v==='git'){el.remove();const b=blB(cur),[x,y]=blTownAt(b);teleportPlayer(x,y,b.tn);return;}cur=+v;ciz();try{AU.play('click');}catch(e){}});}
addEventListener('keydown',e=>{if(e.code==='Escape'){const p=document.getElementById('blP');if(p){e.preventDefault();e.stopImmediatePropagation();p.remove();}}},true);

// ---------- döngü ----------
let BL_P=null;
setInterval(()=>{try{if(typeof state==='undefined'||state!=='play'||!P){BL_P=null;return;}
  if(BL_P!==P){BL_P=P;blBasla();return;}
  const s=blSt();
  // açılabilecek bölüm var mı?
  for(const b of BOLUM.L){if(blAcik(b.id))continue;if(blHazir(b)){s.a.push(b.id);s.a.sort();blDuvar();try{save();}catch(e){}log(`Yeni bölüm açıldı: ${b.n}!`,'gold');blEkran(b);}break;}
  // bölüm değişimi: başlık kartı
  const here=blOf(P.x,P.y);if(here&&here!==BOLUM.cur){BOLUM.cur=here;blKart(here);}
}catch(e){console.warn('bl1',e);}},500);
// her karede: bir şekilde kilitli bölüme düşerse (itilme, atılma) geri al; duvar canlandırması
{const rf=renderFinal;renderFinal=function(){try{if(P&&state==='play'&&P.bolum){const b=blOf(P.x,P.y);if(b&&!blAcik(b)&&BOLUM.lp){P.x=BOLUM.lp[0];P.y=BOLUM.lp[1];if(P.dash)P.dash=null;}else BOLUM.lp=[P.x,P.y];}
  if(BOLUM.mat)BOLUM.mat.uniforms.uT.value=performance.now()/1000;}catch(e){}return rf.apply(this,arguments);};}
