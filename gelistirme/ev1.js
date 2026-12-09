// ================= EV1 v10.12: dünya etkinlikleri + zorluk =================
// Etkinlikler gerçek saate bağlıdır: her 30 dakikalık dilimin ilk 12 dakikası bir etkinliktir ve dilime göre seçilir,
// böylece aynı anda oynayan herkes aynı etkinliği görür. Üstte bir şerit kalan süreyi ya da sıradakini gösterir.
//  · Altın Saat — ganimet düşme şansı ve altın 2 kat
//  · Tecrübe Rüzgârı — tecrübe 1.5 kat
//  · Metin Yağmuru — açık dünyada her bölgede fazladan Metin taşları
//  · Köy Baskını — köyün kuzey kapısına canavar dalgaları ve bir elit lider; temizleyene sandık
// Zorluk: açık dünya canavarları %20 daha sert vurur, %15 daha dayanıklı; elit çıkma şansı %6 -> %9.
const EV={cur:null,end:0,slot:-1,raid:null};
const EV_LIST=[
  {id:'altin',n:'Altın Saat',d:'Ganimet ve altın 2 kat!',col:'#ffd56a',ic:'✦'},
  {id:'tecrube',n:'Tecrübe Rüzgârı',d:'Tecrübe 1.5 kat!',col:'#8fd0ff',ic:'✧'},
  {id:'metin',n:'Metin Yağmuru',d:'Her bölgeye fazladan Metin taşları düştü!',col:'#c48cff',ic:'◆'},
  {id:'baskin',n:'Köy Baskını',d:'Canavarlar Yongan\'ın kuzey kapısına saldırıyor!',col:'#ff7a5a',ic:'⚔'}];
const EV_SLOT=30*60e3,EV_LEN=12*60e3;
function evOf(slot){const h=Math.abs(Math.sin(slot*12.9898)*43758.5453)%1;return EV_LIST[Math.floor(h*EV_LIST.length)];}
function evUI(){let el=document.getElementById('evRib');if(!el){el=document.createElement('div');el.id='evRib';document.body.appendChild(el);
    const st=document.createElement('style');st.textContent=`#evRib{position:fixed;left:50%;top:10px;transform:translateX(-50%);z-index:20;pointer-events:none;display:flex;align-items:center;gap:8px;padding:5px 16px 5px 12px;border-radius:20px;
      background:linear-gradient(180deg,#1c1610ee,#0b0907ee);border:1px solid #d8b26a55;box-shadow:0 6px 18px #000a;font:600 12px/1.2 system-ui,sans-serif;color:#e8d6a8;white-space:nowrap}
      #evRib b{font-family:Cinzel,serif;letter-spacing:.04em}#evRib i{font-style:normal;font-size:14px}#evRib.on{border-color:var(--ec);box-shadow:0 0 18px color-mix(in srgb,var(--ec) 40%,transparent),0 6px 18px #000a}
      #evRib small{opacity:.75}body:not(.inplay) #evRib{display:none}`;document.head.appendChild(st);}return el;}
function evTick(){if(!P||state!=='play'){document.body.classList.remove('inplay');return;}document.body.classList.add('inplay');
  const t=Date.now(),slot=Math.floor(t/EV_SLOT),into=t-slot*EV_SLOT,e=evOf(slot),on=into<EV_LEN;
  if(on&&EV.slot!==slot){EV.slot=slot;evStart(e);}if(!on&&EV.cur)evEnd();
  const el=evUI(),mm=s=>{const m=Math.floor(s/60),x=Math.floor(s%60);return m+':'+String(x).padStart(2,'0');};
  if(EV.cur){el.className='on';el.style.setProperty('--ec',EV.cur.col);el.innerHTML=`<i style="color:${EV.cur.col}">${EV.cur.ic}</i><b style="color:${EV.cur.col}">${EV.cur.n}</b><small>${EV.cur.id==='baskin'&&EV.raid?'Kalan canavar: '+EV.raid.left()+' · ':''}${mm((EV_LEN-into)/1000)}</small>`;}
  else{const nx=evOf(slot+1);el.className='';el.innerHTML=`<small>Sıradaki etkinlik</small><b style="color:${nx.col}">${nx.n}</b><small>${mm((EV_SLOT-into)/1000)}</small>`;}}
function evStart(e){EV.cur=e;toast(e.n,e.d);try{AU.play('gong',{v:.8});}catch(x){}log(`Etkinlik başladı: ${e.n} — ${e.d}`,'good');
  if(e.id==='metin'){for(const z of [1,2,3,4,9,10,11,12,13])for(let k=0;k<3;k++)try{spawnMetin(z);}catch(x){}}
  if(e.id==='baskin')evRaid();}
function evEnd(){if(EV.cur)log(`Etkinlik sona erdi: ${EV.cur.n}`,'');EV.cur=null;EV.raid=null;}
function evRaid(){const gx=VCX+.5,gy=VCY-40,types=['wolf','boar','awolf','orc'],list=[];
  const wave=(n,lv)=>{for(let k=0;k<n;k++){const t=types[Math.min(types.length-1,lv+(k%2))];if(!MD[t])continue;const a=R()*TAU,r=rnd(2,7);const m=mkMob(t,(gx+Math.cos(a)*r)*T,(gy+Math.sin(a)*r)*T,{temp:1,aggro:0});m.raid=1;mobs.push(m);list.push(m);}};
  wave(8,0);setTimeout(()=>{if(EV.cur&&EV.cur.id==='baskin')wave(8,1);},90e3);setTimeout(()=>{if(EV.cur&&EV.cur.id==='baskin'){wave(6,2);const t=MD.orc?'orc':'boar';const L=mkMob(t,gx*T,gy*T,{temp:1});L.elite=true;L.hp=L.maxHp=L.maxHp*6;L.size*=1.3;L.raid=1;L.raidBoss=1;mobs.push(L);list.push(L);toast('Baskın Lideri','Elit lider kuzey kapısında!');}},180e3);
  EV.raid={list,left:()=>list.filter(m=>!m.dead).length};}
// ganimet / altın / tecrübe çarpanları
{const rl=rollLoot;rollLoot=function(m){if(EV.cur&&EV.cur.id==='altin'&&!m.ore){const db=S.dropB||0,gb=S.goldB||0;S.dropB=db+1;S.goldB=gb+100;try{return rl(m);}finally{S.dropB=db;S.goldB=gb;}}
  const out=rl(m);if(m.raidBoss){out.push({item:genEquip(m.lvl+4,true)});out.push({gold:Math.round(m.lvl*120)});}return out;};}
{const ge=gainExp;gainExp=function(n){return ge(EV.cur&&EV.cur.id==='tecrube'?Math.round(n*1.5):n);};}
// zorluk
{const mm=mkMob;mkMob=function(type,x,y,o={}){const m=mm(type,x,y,o);try{if(!m.boss&&!(m.d&&m.d.dg)){if(!m.elite&&!o.temp&&R()<.025){m.elite=true;m.hp=m.maxHp=m.maxHp*3;m.atk=m.atk.map(v=>Math.round(v*1.4));m.size*=1.14;m.exp*=3;}
    m.hp=m.maxHp=Math.round(m.maxHp*1.15);m.atk=m.atk.map(v=>Math.round(v*1.2));}}catch(e){}return m;};}
setInterval(()=>{try{evTick();}catch(e){}},1000);
