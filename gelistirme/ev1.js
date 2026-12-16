// ================= EV1 v10.12: dünya etkinlikleri + zorluk =================
// Etkinlikler gerçek saate bağlıdır: her 30 dakikalık dilimin ilk 12 dakikası bir etkinliktir ve dilime göre seçilir,
// böylece aynı anda oynayan herkes aynı etkinliği görür. Üstte bir şerit kalan süreyi ya da sıradakini gösterir.
//  · Altın Saat — ganimet düşme şansı ve altın 2 kat
//  · Tecrübe Rüzgârı — tecrübe 1.5 kat
//  · Metin Yağmuru — açık dünyada her bölgede fazladan Metin taşları
//  · Köy Baskını — köyün kuzey kapısına canavar dalgaları ve bir elit lider; temizleyene sandık
// Zorluk: açık dünya canavarları %20 daha sert vurur, %15 daha dayanıklı; elit çıkma şansı %6 -> %9.
const EV={cur:null,end:0,slot:-1,raid:null};
// 10.14: 56 etkinlik. f: etkiler — drop/gold/exp çarpanı, up (+% demirci başarısı), metin/ore (bölge başına ek),
// elite (bölge başına geçici elit), raid (köy ve canavar türleri), zx (yalnız o bölgelerde tecrübe çarpanı)
function evRaidAt(idx,cx,cy,ang0){
  const g=(typeof WL!=='undefined'&&WL.rings&&WL.rings[idx])||{x:cx,y:cy,r:idx===0?60:42};
  for(let dr=18;dr<=38;dr+=3)for(const da of [0,.18,-.18,.36,-.36,.58,-.58,.85,-.85]){
    const a=ang0+da,tx=Math.floor(g.x+Math.cos(a)*(g.r+dr)),ty=Math.floor(g.y+Math.sin(a)*(g.r+dr));
    if(tx<8||ty<8||tx>=MW-8||ty>=MH-8)continue;const i=ty*MW+tx;
    if(solid[i]||ground[i]===3||ground[i]===2)continue;
    if(typeof inSafeTile==='function'&&inSafeTile(tx,ty,12))continue;
    return [tx+.5,ty+.5];}
  return [g.x+Math.cos(ang0)*(g.r+22),g.y+Math.sin(ang0)*(g.r+22)];}
const EVR={yongan:()=>evRaidAt(0,VCX+.5,VCY+.5,-Math.PI/2),ergene:()=>{const v=VK[0];return evRaidAt(1,v.x+.5,v.y+.5,v.face+Math.PI);},kayi:()=>{const v=VK[1];return evRaidAt(2,v.x+.5,v.y+.5,v.face+Math.PI);},tengri:()=>{const v=VK[2];return evRaidAt(3,v.x+.5,v.y+.5,v.face+Math.PI);}};
const EV_LIST=[
 {id:'altin',n:'Altın Saat',d:'Ganimet ve altın 2 kat!',col:'#ffd56a',ic:'✦',f:{drop:2,gold:2}},
 {id:'tecrube',n:'Tecrübe Rüzgârı',d:'Tecrübe 1.5 kat!',col:'#8fd0ff',ic:'✧',f:{exp:1.5}},
 {id:'metin',n:'Metin Yağmuru',d:'Her bölgeye fazladan Metin taşları düştü!',col:'#c48cff',ic:'◆',f:{metin:3}},
 {id:'baskin',n:'Yongan Baskını',d:'Kurt sürüleri Yongan\'ın kuzey kapısında!',col:'#ff7a5a',ic:'⚔',f:{raid:['yongan',['wolf','boar','awolf','orc']]}},
 {id:'bergene',n:'Ergene Baskını',d:'Hayaletler Ergene Köyü\'nün çitlerine dayandı!',col:'#ff7a5a',ic:'⚔',f:{raid:['ergene',['ghost','demon','orc','demon']]}},
 {id:'bkayi',n:'Kayı Obası Savunması',d:'Yetiler Kayı Obası\'na iniyor!',col:'#ff7a5a',ic:'⚔',f:{raid:['kayi',['icewolf','yeti','yeti','icewitch']]}},
 {id:'btengri',n:'Tengri Kuşatması',d:'Bataklık yaratıkları Tengri Obası\'nı kuşattı!',col:'#ff7a5a',ic:'⚔',f:{raid:['tengri',['bogfox','bogspider','bogwitch','bogwitch']]}},
 {id:'demirci',n:'Demirci Bereketi',d:'Yükseltme başarısı +%10!',col:'#ffb040',ic:'⚒',f:{up:10}},
 {id:'demirci2',n:'Büyük Örs Şenliği',d:'Yükseltme başarısı +%15!',col:'#ffb040',ic:'⚒',f:{up:15}},
 {id:'altin3',n:'Altın Akını',d:'Canavarlardan 3 kat altın!',col:'#ffd56a',ic:'✦',f:{gold:3}},
 {id:'ganimet',n:'Ganimet Fırtınası',d:'Eşya düşme şansı 2.5 kat!',col:'#ffd56a',ic:'✦',f:{drop:2.5}},
 {id:'cifte',n:'Çifte Tecrübe',d:'Tecrübe 2 kat!',col:'#8fd0ff',ic:'✧',f:{exp:2}},
 {id:'av1',n:'Bambu Ormanı Avı',d:'Bambu Ormanı\'nda tecrübe 2 kat!',col:'#9fe08a',ic:'➶',f:{zx:[[1],2]}},
 {id:'av2',n:'Derin Orman Avı',d:'Derin Orman\'da tecrübe 2 kat!',col:'#9fe08a',ic:'➶',f:{zx:[[2],2]}},
 {id:'av3',n:'Kızıl Vadi Avı',d:'Kızıl Vadi\'de tecrübe 2 kat!',col:'#ff9a7a',ic:'➶',f:{zx:[[3],2]}},
 {id:'av4',n:'Buzul Avı',d:'Buzul Dağları\'nda tecrübe 2 kat!',col:'#bfeaff',ic:'➶',f:{zx:[[4],2]}},
 {id:'av9',n:'Kurgan Avı',d:'Kurgan Bozkırı\'nda tecrübe 2 kat!',col:'#e8d080',ic:'➶',f:{zx:[[9],2]}},
 {id:'av10',n:'Bataklık Avı',d:'Sis Bataklığı\'nda tecrübe 2 kat!',col:'#8ac08a',ic:'➶',f:{zx:[[10],2]}},
 {id:'av11',n:'Ay Ormanı Avı',d:'Ay Ormanı\'nda tecrübe 2 kat!',col:'#9fd0ff',ic:'➶',f:{zx:[[11],2]}},
 {id:'av12',n:'Kanyon Avı',d:'Kızıl Kanyon\'da tecrübe 2 kat!',col:'#ffa070',ic:'➶',f:{zx:[[12],2]}},
 {id:'av13',n:'Kara Yayla Avı',d:'Kara Yayla\'da tecrübe 2 kat!',col:'#c4a0ff',ic:'➶',f:{zx:[[13],2]}},
 {id:'cevher',n:'Cevher Bolluğu',d:'Maden damarları her yerde!',col:'#d8a060',ic:'⛏',f:{ore:4}},
 {id:'maden',n:'Maden Şenliği',d:'Damarlar ve 1.5 kat altın!',col:'#d8a060',ic:'⛏',f:{ore:6,gold:1.5}},
 {id:'elit',n:'Elit Akını',d:'Her bölgede elit canavarlar dolaşıyor!',col:'#ff5a5a',ic:'☠',f:{elite:3}},
 {id:'tumen',n:'Kara Tümen',d:'Elit ordular ve 1.5 kat ganimet!',col:'#ff5a5a',ic:'☠',f:{elite:5,drop:1.5}},
 {id:'tutulma',n:'Ay Tutulması',d:'Tecrübe ve ganimet 1.3 kat.',col:'#c48cff',ic:'☾',f:{exp:1.3,drop:1.3}},
 {id:'tengri',n:'Tengri\'nin Lütfu',d:'Tecrübe ve altın 1.5 kat.',col:'#8fd0ff',ic:'☀',f:{exp:1.5,gold:1.5}},
 {id:'umay',n:'Umay Ana\'nın Bereketi',d:'Ganimet 1.5 kat, yükseltme +%5.',col:'#9fe08a',ic:'❀',f:{drop:1.5,up:5}},
 {id:'erlik',n:'Erlik\'in Gazabı',d:'Elit canavarlar uyandı, tecrübe 1.6 kat!',col:'#ff4a4a',ic:'☠',f:{elite:4,exp:1.6}},
 {id:'kizilay',n:'Kızıl Ay',d:'Metin taşları ve elitler!',col:'#ff6a6a',ic:'☾',f:{metin:2,elite:2}},
 {id:'bozkurt',n:'Bozkurt Uluması',d:'Kurtlar Yongan\'a iniyor!',col:'#ff7a5a',ic:'⚔',f:{raid:['yongan',['wolf','wolf','awolf','awolf']]}},
 {id:'ork',n:'Ork Akını',d:'Ork sürüsü Ergene\'ye yürüyor!',col:'#ff7a5a',ic:'⚔',f:{raid:['ergene',['orc','orc','orc','demon']]}},
 {id:'hayalet',n:'Hayaletler Gecesi',d:'Ruhlar Kayı Obası\'nda!',col:'#9fd0ff',ic:'⚔',f:{raid:['kayi',['ghost','ghost','demon','icewitch']]}},
 {id:'buzdev',n:'Buz Devleri',d:'Yetiler Tengri Obası\'na saldırıyor!',col:'#bfeaff',ic:'⚔',f:{raid:['tengri',['yeti','yeti','icewolf','icewitch']]}},
 {id:'kervan',n:'Kara Kervan',d:'Canavarlardan 2.5 kat altın!',col:'#ffd56a',ic:'✦',f:{gold:2.5}},
 {id:'bilge',n:'Bilgeler Meclisi',d:'Tecrübe 1.75 kat!',col:'#8fd0ff',ic:'✧',f:{exp:1.75}},
 {id:'avci',n:'Avcı Mevsimi',d:'Ganimet 1.75 kat!',col:'#ffd56a',ic:'✦',f:{drop:1.75}},
 {id:'metin2',n:'Göktaşı Gecesi',d:'Gökten metinler yağıyor (bölge başına 5)!',col:'#c48cff',ic:'◆',f:{metin:5}},
 {id:'kurultay',n:'Kurultay',d:'Tecrübe, altın ve ganimet 1.25 kat.',col:'#ffe08a',ic:'♛',f:{exp:1.25,gold:1.25,drop:1.25}},
 {id:'nevruz',n:'Nevruz Şenliği',d:'Ganimet 2 kat, yükseltme +%5!',col:'#9fe08a',ic:'❀',f:{drop:2,up:5}},
 {id:'ergenekon',n:'Ergenekon Ateşi',d:'Demir dövülür: yükseltme +%12, cevher bolluğu.',col:'#ff9a40',ic:'⚒',f:{up:12,ore:3}},
 {id:'otuken',n:'Ötüken Bayramı',d:'Her şey 1.5 kat!',col:'#ffd56a',ic:'♛',f:{exp:1.5,gold:1.5,drop:1.5}},
 {id:'kam',n:'Kam Ayini',d:'Ruhlar uyanık: elitler ve 1.5 kat tecrübe.',col:'#c48cff',ic:'☾',f:{elite:2,exp:1.5}},
 {id:'boran',n:'Boran',d:'Fırtına canavarları kızdırdı: elitler ve ganimet.',col:'#bfeaff',ic:'☁',f:{elite:3,drop:1.6}},
 {id:'bozkir',n:'Bozkır Şöleni',d:'Altın 2 kat, tecrübe 1.25 kat.',col:'#e8d080',ic:'✦',f:{gold:2,exp:1.25}},
 {id:'kartal',n:'Kartal Gözü',d:'Ganimet 2 kat!',col:'#ffd56a',ic:'✦',f:{drop:2}},
 {id:'yildiz',n:'Yıldız Kayması',d:'Metinler ve 1.4 kat tecrübe.',col:'#c48cff',ic:'◆',f:{metin:2,exp:1.4}},
 {id:'kut',n:'Kut Alımı',d:'Tecrübe 1.8 kat!',col:'#8fd0ff',ic:'✧',f:{exp:1.8}},
 {id:'cerig',n:'Çerig Talimi',d:'Kuşatma tatbikatı: Yongan\'a ork akını!',col:'#ff7a5a',ic:'⚔',f:{raid:['yongan',['orc','orc','boar','orc']]}},
 {id:'yasak',n:'Yasak Av',d:'Elit canavarlar ve 2 kat altın.',col:'#ff5a5a',ic:'☠',f:{elite:3,gold:2}},
 {id:'ates',n:'Ateş Gecesi',d:'Kamp ateşleri yanıyor: tecrübe 1.5, ganimet 1.3.',col:'#ff9a40',ic:'♨',f:{exp:1.5,drop:1.3}},
 {id:'demir',n:'Demir Günü',d:'Yükseltme +%8 ve cevher.',col:'#c8ccd4',ic:'⚒',f:{up:8,ore:3}},
 {id:'gokturk',n:'Göktürk Yürüyüşü',d:'Bütün bölgelerde metin ve elitler!',col:'#8fd0ff',ic:'♛',f:{metin:2,elite:2,exp:1.3}},
 {id:'kurgan',n:'Kurgan Uyanışı',d:'Kurgan muhafızları uyandı, ganimet 2 kat.',col:'#e8d080',ic:'☠',f:{elite:2,drop:2}},
 {id:'su',n:'Yer-Su Bereketi',d:'Altın 1.5, ganimet 1.5 kat.',col:'#5ad0c0',ic:'❀',f:{gold:1.5,drop:1.5}},
 {id:'tamga',n:'Tamga Yarışı',d:'Tecrübe 1.6 kat!',col:'#8fd0ff',ic:'✧',f:{exp:1.6}}];
const EV_SLOT=30*60e3,EV_LEN=12*60e3;
function evIdx(slot){let x=(slot*2654435761)>>>0;x^=x>>>15;x=Math.imul(x,2246822519)>>>0;x^=x>>>13;x=Math.imul(x,3266489917)>>>0;x^=x>>>16;return (x>>>0)%EV_LIST.length;}
function evOf(slot){let i=evIdx(slot);if(i===evIdx(slot-1))i=(i+7)%EV_LIST.length;return EV_LIST[i];}
function evUI(){let el=document.getElementById('evRib');if(!el){el=document.createElement('div');el.id='evRib';document.body.appendChild(el);
    const st=document.createElement('style');st.textContent=`#evRib{position:fixed;left:368px;top:14px;transform:none;z-index:20;pointer-events:none;display:flex;align-items:center;gap:8px;padding:5px 14px 5px 11px;border-radius:18px;
      background:linear-gradient(180deg,#1c1610ee,#0b0907ee);border:1px solid #d8b26a55;box-shadow:0 6px 18px #000a;font:600 12px/1.2 system-ui,sans-serif;color:#e8d6a8;white-space:nowrap}
      #evRib b{font-family:Cinzel,serif;letter-spacing:.04em}#evRib i{font-style:normal;font-size:14px}#evRib.on{border-color:var(--ec);box-shadow:0 0 18px color-mix(in srgb,var(--ec) 40%,transparent),0 6px 18px #000a}
      #evRib small{opacity:.75}body:not(.inplay) #evRib{display:none}`;document.head.appendChild(st);}return el;}
function evTick(){if(!P||state!=='play'){document.body.classList.remove('inplay');return;}document.body.classList.add('inplay');
  const t=Date.now(),slot=Math.floor(t/EV_SLOT),into=t-slot*EV_SLOT,e=evOf(slot),on=into<EV_LEN;
  if(on&&EV.slot!==slot){EV.slot=slot;evStart(e);}if(!on&&EV.cur)evEnd();
  const el=evUI(),mm=s=>{const m=Math.floor(s/60),x=Math.floor(s%60);return m+':'+String(x).padStart(2,'0');};
  if(EV.cur){el.className='on';el.style.setProperty('--ec',EV.cur.col);el.innerHTML=`<i style="color:${EV.cur.col}">${EV.cur.ic}</i><b style="color:${EV.cur.col}">${EV.cur.n}</b><small>${EV.raid?'Kalan canavar: '+EV.raid.left()+' · ':''}${mm((EV_LEN-into)/1000)}</small>`;}
  else{const nx=evOf(slot+1);el.className='';el.innerHTML=`<small>Sıradaki etkinlik</small><b style="color:${nx.col}">${nx.n}</b><small>${mm((EV_SLOT-into)/1000)}</small>`;}}
function evStart(e){EV.cur=e;const f=e.f||{};toast(e.n,e.d);try{AU.play('gong',{v:.8});}catch(x){}log(`Etkinlik başladı: ${e.n} — ${e.d}`,'good');
  const isMir=typeof MOB!=='undefined'&&MOB.active&&!MOB.host;
  const Z=[1,2,3,4,9,10,11,12,13];
  if(!isMir&&f.metin)for(const z of Z)for(let k=0;k<f.metin;k++)try{spawnMetin(z);}catch(x){}
  if(!isMir&&f.ore&&typeof spawnOre==='function'&&typeof ORE_Z!=='undefined')for(const z in ORE_Z)for(let k=0;k<f.ore;k++)try{spawnOre(+z);}catch(x){}
  if(!isMir&&f.elite)for(const z of Z){const pts=spawnPts[z]||[];for(let k=0;k<f.elite&&pts.length;k++){const sp=pick(pts);if(typeof inSafeTown==='function'&&inSafeTown(sp.x,sp.y,8*T))continue;try{const [ex,ey]=freeSpotNear(sp.x,sp.y,45);if(typeof inSafeTown==='function'&&inSafeTown(ex,ey,6*T))continue;const m=mkMob(typeFor(z,sp.d),ex,ey,{temp:1});m.elite=true;m.hp=m.maxHp=m.maxHp*3;m.atk=m.atk.map(v=>Math.round(v*1.4));m.size*=1.14;m.exp*=3;mobs.push(m);if(typeof mpPushNew==='function')mpPushNew(m);}catch(x){}}}
  if(f.up&&typeof UP_RATE!=='undefined'){EV.upSave=UP_RATE.slice();for(let i=0;i<UP_RATE.length;i++)UP_RATE[i]=Math.min(100,UP_RATE[i]+f.up);}
  if(!isMir&&f.raid)evRaid(f.raid[0],f.raid[1]);}
function evEnd(){if(EV.cur)log(`Etkinlik sona erdi: ${EV.cur.n}`,'');if(EV.upSave){for(let i=0;i<EV.upSave.length;i++)UP_RATE[i]=EV.upSave[i];EV.upSave=null;}EV.cur=null;EV.raid=null;}
function evRaid(where,types0){if(typeof MOB!=='undefined'&&MOB.active&&!MOB.host)return;const [gx,gy]=(EVR[where]||EVR.yongan)();const types=types0.filter(t=>MD[t]);if(!types.length)types.push('wolf');const list=[];
  const wave=(n,lv)=>{if(typeof MOB!=='undefined'&&MOB.active&&!MOB.host)return;for(let k=0;k<n;k++){const t=types[Math.min(types.length-1,lv+(k%2))];const a=R()*TAU,r=rnd(2,7),[wx,wy]=freeSpotNear((gx+Math.cos(a)*r)*T,(gy+Math.sin(a)*r)*T,60);if(typeof inSafeTown==='function'&&inSafeTown(wx,wy,6*T))continue;const m=mkMob(t,wx,wy,{temp:1,aggro:0});m.raid=1;mobs.push(m);if(typeof mpPushNew==='function')mpPushNew(m);list.push(m);}};
  const same=()=>EV.cur&&EV.cur.f&&EV.cur.f.raid&&EV.cur.f.raid[0]===where;
  wave(8,0);setTimeout(()=>{if(same())wave(8,1);},90e3);setTimeout(()=>{if(same()&&!(typeof MOB!=='undefined'&&MOB.active&&!MOB.host)){wave(6,2);const [lx,ly]=freeSpotNear(gx*T,gy*T,50);if(!(typeof inSafeTown==='function'&&inSafeTown(lx,ly,6*T))){const L=mkMob(types[types.length-1],lx,ly,{temp:1});L.elite=true;L.hp=L.maxHp=L.maxHp*6;L.size*=1.3;L.raid=1;L.raidBoss=1;mobs.push(L);if(typeof mpPushNew==='function')mpPushNew(L);list.push(L);toast('Baskın Lideri','Elit lider saldırıyor!');}}},180e3);
  EV.raid={list,left:()=>list.filter(m=>!m.dead).length};}
// ganimet / altın / tecrübe çarpanları
{const rl=rollLoot;rollLoot=function(m){const f=EV.cur&&EV.cur.f||{};const db=S.dropB||0,gb=S.goldB||0;if(!m.ore&&(f.drop||f.gold)){S.dropB=(1+db)*(f.drop||1)-1;S.goldB=gb+((f.gold||1)-1)*100;}
  let out;try{out=rl(m);}finally{S.dropB=db;S.goldB=gb;}
  if(!m.boss&&!m.metin&&!m.raidBoss)out=out.filter(o=>!(o.item&&ITEMS[o.item.id]&&(ITEMS[o.item.id].slot)&&R()<.3));
  if(m.raidBoss){out.push({item:genEquip(m.lvl+4,true)});out.push({gold:Math.round(m.lvl*120)});}return out;};}
{const ge=gainExp;gainExp=function(n){const f=EV.cur&&EV.cur.f||{};let k=(f.exp||1);if(f.zx&&P&&f.zx[0].includes(zoneW(P.x,P.y)))k*=f.zx[1];return ge(Math.max(1,Math.round(n*k)));};}
// zorluk (mirrored mobs keep Host's exact stats without random local mutations!)
{const mm=mkMob;mkMob=function(type,x,y,o={}){const m=mm(type,x,y,o);if(o&&o.mirror)return m;try{if(!m.boss&&!(m.d&&m.d.dg)){if(!m.elite&&!o.temp&&R()<.025){m.elite=true;m.hp=m.maxHp=m.maxHp*3;m.atk=m.atk.map(v=>Math.round(v*1.4));m.size*=1.14;m.exp*=3;}
    m.hp=m.maxHp=Math.round(m.maxHp*1.15);m.atk=m.atk.map(v=>Math.round(v*1.2));}}catch(e){}return m;};}
setInterval(()=>{try{evTick();}catch(e){}},1000);
