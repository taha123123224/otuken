// ================= EV2 v10.18: daha yaratıcı etkinlikler ve gösterişli bildirimler =================
// · Etkinlik başlayınca ekranın üstünde sinematik bir afiş (simge, ad, açıklama, süre) ve gong; 3 dk ve 1 dk kala uyarı.
// · Üstteki şeridin yanındaki takvim düğmesi sıradaki 8 etkinliği saatleriyle gösterir.
// · Yeni etkinlikler (toplam 66): Altın Balık Akını, Hazine Avı, Gök Taşı Yağmuru, Ejder Gölgesi, Pazar Şenliği ve dahası.
// · Hazine Avı: bölgende 5 sandık belirir; haritada ve ekrandaki pusulada görünür, yanına gidince açılır.
// · Gök Taşı: yakına bir gök taşı düşer (ışıklı iz + patlama), çevresinde muhafızlar belirir; hepsi ölünce kristal sandığı açılır.
const EV2={chests:[],met:null,warn:-1,ban:null};
EV_LIST.push(
 {id:'balik5',n:'Altın Balık Akını',d:'Nehir ve göllerde Altın Balık ile Mersin Balığı şansı 5 kat!',col:'#ffc030',ic:'🎣',f:{fish:5}},
 {id:'hazine',n:'Hazine Avı',d:'Bölgene 5 hazine sandığı gömüldü — pusulayı takip et!',col:'#ffd56a',ic:'🗝',f:{hunt:5}},
 {id:'hazine2',n:'Kayıp Kervan',d:'Yağmalanan kervanın sandıkları dünyaya saçıldı. Bul ve aç!',col:'#e8b060',ic:'🐫',f:{hunt:7,gold:1.3}},
 {id:'gokt',n:'Gök Taşı Yağmuru',d:'Yakına bir gök taşı düşecek! Muhafızları yen, kristali al.',col:'#9fd8ff',ic:'☄',f:{meteor:3}},
 {id:'gokt2',n:'Tengri\'nin Öfkesi',d:'Gökten alevli taşlar yağıyor; her biri muhafızlı bir hazine taşıyor.',col:'#ff8a4a',ic:'🔥',f:{meteor:5,exp:1.2}},
 {id:'ejder',n:'Ejder Gölgesi',d:'Bölgende dev bir elit belirdi. Yenene büyük ganimet!',col:'#ff5a5a',ic:'🐉',f:{wboss:1}},
 {id:'senlik',n:'Pazar Şenliği',d:'Büyük Pazar\'da fenerler yandı: ganimet ve altın 1.5 kat!',col:'#ff9a4a',ic:'🏮',f:{drop:1.5,gold:1.5}},
 {id:'avci',n:'Avcı Ayı',d:'Elit canavarlar her yerde; tecrübe 1.4 kat.',col:'#c8e070',ic:'🏹',f:{elite:3,exp:1.4}},
 {id:'kurban',n:'Bozkır Şöleni',d:'Tecrübe 1.6 kat, demircide +5% başarı!',col:'#ffb070',ic:'🔥',f:{exp:1.6,up:5}},
 {id:'yildiz',n:'Yıldız Kayması',d:'Gece göğünden taşlar düşüyor: gök taşı ve hazine birlikte!',col:'#c8a0ff',ic:'✨',f:{meteor:2,hunt:3}});
// ---- bildirim afişi
function ev2Ban(e,sub){let el=document.getElementById('evBan');if(!el){el=document.createElement('div');el.id='evBan';document.body.appendChild(el);const st=document.createElement('style');st.textContent=`
  #evBan{position:fixed;left:50%;top:58px;transform:translateX(-50%) translateY(-30px);opacity:0;z-index:45;pointer-events:none;min-width:min(560px,92vw);text-align:center;padding:16px 40px 14px;
    background:radial-gradient(ellipse at 50% 0%,color-mix(in srgb,var(--ec) 35%,transparent),transparent 70%),linear-gradient(180deg,#1a120bf0,#0a0705f0);border-radius:6px;
    border-top:2px solid var(--ec);border-bottom:2px solid var(--ec);box-shadow:0 0 40px color-mix(in srgb,var(--ec) 35%,transparent),0 20px 50px #000c;transition:opacity .5s,transform .5s cubic-bezier(.2,1.4,.4,1)}
  #evBan.on{opacity:1;transform:translateX(-50%) translateY(0)}#evBan::before,#evBan::after{content:"";position:absolute;top:50%;width:60px;height:2px;background:linear-gradient(90deg,transparent,var(--ec))}#evBan::before{left:-50px}#evBan::after{right:-50px;transform:scaleX(-1)}
  #evBan .k{font:700 11px 'Alegreya Sans SC',sans-serif;letter-spacing:.35em;color:var(--ec);opacity:.9}#evBan .i{font-size:34px;line-height:1;margin:4px 0;filter:drop-shadow(0 0 10px var(--ec))}
  #evBan .n{font:700 30px 'Cinzel Decorative',Cinzel,serif;letter-spacing:.06em;background:linear-gradient(180deg,#fff,var(--ec));-webkit-background-clip:text;background-clip:text;color:transparent;text-shadow:none}
  #evBan .d{font:500 15px 'Alegreya Sans',sans-serif;color:#f0e2c0;margin-top:4px}#evBan .t{font:600 12px 'Alegreya Sans',sans-serif;color:#cbb88c;margin-top:6px}`;document.head.appendChild(st);}
  el.style.setProperty('--ec',e.col);el.innerHTML=`<div class="k">${sub||'ETKİNLİK BAŞLADI'}</div><div class="i">${e.ic}</div><div class="n">${e.n}</div><div class="d">${e.d}</div>${sub?'':'<div class="t">12 dakika sürecek · Üst şeritte kalan süre</div>'}`;
  el.classList.add('on');clearTimeout(EV2.ban);EV2.ban=setTimeout(()=>el.classList.remove('on'),sub?4500:7000);}
{const es=evStart;evStart=function(e){es(e);try{ev2Ban(e);const f=e.f||{};if(f.hunt)ev2Hunt(f.hunt);if(f.meteor)for(let k=0;k<f.meteor;k++)setTimeout(()=>{if(EV.cur===e)ev2Meteor();},k*150e3+4e3);if(f.wboss)setTimeout(()=>{if(EV.cur===e)ev2WBoss();},5e3);}catch(x){console.warn('ev2',x);}};}
{const ee=evEnd;evEnd=function(){ee();for(const c of EV2.chests)if(c.m)SC.remove(c.m);EV2.chests=[];};}
// takvim düğmesi + uyarılar
function ev2Cal(){let b=document.getElementById('evCalB');if(!b){b=document.createElement('button');b.id='evCalB';b.title='Etkinlik takvimi';b.textContent='📅';document.body.appendChild(b);
    const p=document.createElement('div');p.id='evCal';p.hidden=true;document.body.appendChild(p);b.onclick=()=>{p.hidden=!p.hidden;if(!p.hidden)ev2CalR();};
    const st=document.createElement('style');st.textContent=`#evCalB{position:fixed;left:348px;top:12px;z-index:21;width:30px;height:30px;border-radius:50%;border:1px solid #d8b26a66;background:#140e09ee;cursor:pointer;font-size:14px;box-shadow:0 4px 12px #000a}
      body:not(.inplay) #evCalB,body:not(.inplay) #evCal{display:none}#evCal{position:fixed;left:348px;top:50px;transform:none;z-index:22;width:min(380px,92vw);padding:12px;border-radius:14px;background:linear-gradient(180deg,#1a130cf4,#0b0806f4);border:1px solid #d8b26a55;box-shadow:0 16px 40px #000c;color:#ecdcb8;font:500 13px 'Alegreya Sans',sans-serif}
      #evCal[hidden]{display:none}#evCal h5{margin:0 0 8px;font:700 13px Cinzel,serif;letter-spacing:.14em;color:#e8c063}#evCal .r{display:flex;gap:10px;align-items:center;padding:7px 8px;border-radius:9px}#evCal .r:nth-child(even){background:#ffffff08}
      #evCal .r i{font-style:normal;width:22px;text-align:center}#evCal .r b{font-family:Cinzel,serif}#evCal .r small{margin-left:auto;color:#a8977a;white-space:nowrap}#evCal .r.now{background:color-mix(in srgb,var(--ec) 20%,transparent)}`;document.head.appendChild(st);}return b;}
function ev2CalR(){const p=document.getElementById('evCal');if(!p)return;const t=Date.now(),s0=Math.floor(t/EV_SLOT);let h='<h5>ETKİNLİK TAKVİMİ</h5>';
  for(let k=0;k<8;k++){const s=s0+k,e=evOf(s),st=new Date(s*EV_SLOT),on=k===0&&t-s*EV_SLOT<EV_LEN;h+=`<div class="r ${on?'now':''}" style="--ec:${e.col}" title="${e.d}"><i>${e.ic}</i><div><b style="color:${e.col}">${e.n}</b><br><span style="opacity:.75">${e.d}</span></div><small>${on?'ŞİMDİ':st.toLocaleTimeString('tr-TR',{hour:'2-digit',minute:'2-digit'})}</small></div>`;}
  p.innerHTML=h;}
setInterval(()=>{try{if(!P||state!=='play')return;ev2Cal();const t=Date.now(),s=Math.floor(t/EV_SLOT),left=(s+1)*EV_SLOT-t,nx=evOf(s+1);
  for(const [ms,tag] of [[180e3,'3 DAKİKA SONRA'],[60e3,'1 DAKİKA SONRA']]){const key=s*10+(ms===60e3?1:0);if(left<ms&&left>ms-5e3&&EV2.warn!==key){EV2.warn=key;ev2Ban(nx,tag);log(`⏳ ${tag.toLowerCase()}: ${nx.n} — ${nx.d}`,'sys');try{AU.play('quest',{v:.5});}catch(e){}}}
  const p=document.getElementById('evCal');if(p&&!p.hidden)ev2CalR();ev2HuntTick();ev2MetTick();}catch(e){}},1000);
// ---- hazine avı
function ev2Spot(minD,maxD){
  const inTown=typeof inSafeTown==='function'&&inSafeTown(P.x,P.y,12*T);
  const d0=inTown?Math.max(minD,68):minD,d1=inTown?Math.max(maxD,108):maxD;
  let z0=zoneW(P.x,P.y);if(z0===0)z0=1;
  for(let k=0;k<480;k++){const a=R()*TAU,d=rnd(d0,d1),x=P.x/T+Math.cos(a)*d,y=P.y/T+Math.sin(a)*d,tx=Math.floor(x),ty=Math.floor(y);if(tx<6||ty<6||tx>=MW-6||ty>=MH-6)continue;const i=ty*MW+tx;
    if(solid[i]||ground[i]===3||ground[i]===4||ground[i]===2)continue;
    if(typeof inSafeTile==='function'&&inSafeTile(tx,ty,10))continue;
    const z=ZT[i];if(!OUTZ(z)||z===0)continue;if(k<260&&z!==z0)continue;return [tx+.5,ty+.5];}return null;}
function ev2ChestMesh(col){const G=new THREE.Group(),w=new THREE.MeshLambertMaterial({color:0x6a3a1a}),g=new THREE.MeshLambertMaterial({color:col||0xe8c063,emissive:0x3a2a08});
  const b=new THREE.Mesh(new THREE.BoxGeometry(.9,.5,.6),w);b.position.y=.25;b.castShadow=true;G.add(b);const l=new THREE.Mesh(new THREE.CylinderGeometry(.3,.3,.9,10,1,false,0,Math.PI),w);l.rotation.z=Math.PI/2;l.position.y=.5;l.castShadow=true;G.add(l);
  for(const x of [-.32,.32]){const s=new THREE.Mesh(new THREE.BoxGeometry(.08,.82,.64),g);s.position.set(x,.42,0);G.add(s);}const lk=new THREE.Mesh(new THREE.BoxGeometry(.14,.16,.06),g);lk.position.set(0,.45,.32);G.add(lk);
  if(typeof glowSprite==='function'){const s=glowSprite('#ffd56a',1.6,G,.55);s.position.y=.6;}return G;}
function ev2Hunt(n){for(const c of EV2.chests)if(c.m)SC.remove(c.m);EV2.chests=[];for(let k=0;k<n;k++){const s=ev2Spot(25,90);if(!s)continue;const m=ev2ChestMesh();m.position.set(s[0],hAt(s[0],s[1]),s[1]);SC.add(m);EV2.chests.push({x:s[0],y:s[1],m});}}
function ev2HuntTick(){if(!EV2.chests.length)return;const px=P.x/T,py=P.y/T;let best=null,bd=1e9;
  for(const c of EV2.chests){if(c.done)continue;const d=Math.hypot(c.x-px,c.y-py);if(c.m)c.m.rotation.y+=.04;if(d<1.8){c.done=1;if(c.m){SC.remove(c.m);c.m=null;}const g=Math.round(400+P.lvl*P.lvl*22*(.7+R()*.8));P.gold+=g;
      const pool=['s_bless','b_skill','p_red_l','p_blue_l','x_dg_atk','x_dg_def','s_manual','m_soul'];const id=pool[(R()*pool.length)|0];if(ITEMS[id]&&freeCount()>0)addItem(mkItem(id));
      burst(c.x*T,c.y*T,'rgba(255,213,106,.9)',26,140,.8);ftext(P.x,P.y-70,'Hazine! +'+fmt(g)+' Yang','#ffd56b',20,{force:1});AU.play('level');log(`Hazine sandığı açtın: +${fmt(g)} Yang${ITEMS[id]?' ve '+ITEMS[id].name:''}`,'gold');
      const left=EV2.chests.filter(x=>!x.done).length;toast('Hazine bulundu',left?left+' sandık kaldı':'Bütün sandıkları buldun!');refreshUI&&refreshUI();continue;}if(d<bd){bd=d;best=c;}}
  let el=document.getElementById('evCmp');if(!best){if(el)el.hidden=true;return;}if(!el){el=document.createElement('div');el.id='evCmp';document.body.appendChild(el);const st=document.createElement('style');st.textContent=`#evCmp{position:fixed;left:50%;top:92px;transform:translateX(-50%);z-index:19;display:flex;align-items:center;gap:8px;padding:5px 14px;border-radius:18px;background:#140e09dd;border:1px solid #ffd56b77;color:#ffe08a;font:700 13px 'Alegreya Sans SC',sans-serif;pointer-events:none}
    #evCmp i{display:inline-block;font-style:normal;font-size:18px;transition:transform .2s}body:not(.inplay) #evCmp{display:none}`;document.head.appendChild(st);}
  el.hidden=false;const fw=new THREE.Vector3();CAM3.getWorldDirection(fw);const a=Math.atan2(best.y-py,best.x-px)-Math.atan2(fw.z,fw.x);el.innerHTML=`<i style="transform:rotate(${a}rad)">⬆</i>Hazine · ${Math.round(bd)} adım · ${EV2.chests.filter(x=>!x.done).length} kaldı`;}
// ---- gök taşı
function ev2Meteor(){if(!P||state!=='play'||P.dead||(typeof MOB!=='undefined'&&MOB.active&&!MOB.host))return;const s=ev2Spot(18,40);if(!s)return;const z=zoneW(s[0]*T,s[1]*T);
  const types=[...new Set(mobs.filter(m=>!m.dead&&!m.boss&&!m.metin&&!m.d.dg&&zoneW(m.x,m.y)===z).map(m=>m.type))];if(!types.length)types.push('wolf');
  ev2Ban({n:'Gök Taşı Düştü!',d:'Kuzeyden parlayan izi takip et — muhafızları yen.',col:'#9fd8ff',ic:'☄'},'GÖKYÜZÜNDEN');
  // iz: gökten inen parlak küre
  const G=new THREE.Group(),core=new THREE.Mesh(new THREE.SphereGeometry(.7,14,10),new THREE.MeshBasicMaterial({color:0xfff0c0}));G.add(core);if(typeof glowSprite==='function')glowSprite('#ffb060',6,G,.9);
  const y0=hAt(s[0],s[1]);G.position.set(s[0]+30,y0+60,s[1]-20);SC.add(G);const t0=performance.now();
  const step=()=>{const k=Math.min(1,(performance.now()-t0)/2200);G.position.set(s[0]+30*(1-k),y0+60*(1-k)+.6,s[1]-20*(1-k));if(k<1){requestAnimationFrame(step);return;}
    SC.remove(G);burst(s[0]*T,s[1]*T,'rgba(255,190,110,.95)',60,260,1.2);try{sfxAt('boom',s[0]*T,s[1]*T,{v:1});}catch(e){try{AU.play('boom');}catch(x){}}try{shakeT=Math.max(shakeT,.35);}catch(e){}
    const rock=new THREE.Mesh(new THREE.DodecahedronGeometry(1.1,0),new THREE.MeshLambertMaterial({color:0x3a3440,emissive:0x5a2a10}));rock.position.set(s[0],y0+.4,s[1]);rock.castShadow=true;SC.add(rock);
    const glow=typeof glowSprite==='function'?glowSprite('#ff8a3a',4,rock,.6):null;const list=[];for(let k=0;k<6;k++){const a=k/6*TAU,t=types[k%types.length],[mx,my]=freeSpotNear((s[0]+Math.cos(a)*3.5)*T,(s[1]+Math.sin(a)*3.5)*T,48,12);
      if(typeof inSafeTown==='function'&&inSafeTown(mx,my,6*T))continue;
      const m=mkMob(t,mx,my,{temp:1,aggro:1});
      m.hp=m.maxHp=Math.round(m.maxHp*1.8);m.size*=1.1;m.elite=k===0;if(m.elite){m.hp=m.maxHp=m.maxHp*3;m.size*=1.15;}m.raid=1;mobs.push(m);if(typeof mpPushNew==='function')mpPushNew(m);list.push(m);}
    EV2.met={x:s[0],y:s[1],list,rock,glow,t:0};log('Gök taşı düştü! Muhafızları yen ve kristali al.','gold');};requestAnimationFrame(step);}
function ev2MetTick(){const M=EV2.met;if(!M)return;M.t++;if(M.t>480||M.list.every(m=>m.dead)){const won=M.list.every(m=>m.dead);SC.remove(M.rock);EV2.met=null;
    if(won){const near=Math.hypot(P.x/T-M.x,P.y/T-M.y)<30;if(near){const g=Math.round(800+P.lvl*P.lvl*30);P.gold+=g;const id=R()<.5?'m_soul':'s_bless';if(ITEMS[id]&&freeCount()>0)addItem(mkItem(id,{count:R()<.3?2:1}));gainExp(Math.round(100+P.lvl*P.lvl*6));
      toast('Gök Taşı Kristali','+'+fmt(g)+' Yang ve '+(ITEMS[id]?ITEMS[id].name:''));AU.play('level');log(`Gök taşından ödül: +${fmt(g)} Yang`,'gold');refreshUI&&refreshUI();}}}}
// ---- dünya patronu
function ev2WBoss(){if(typeof MOB!=='undefined'&&MOB.active&&!MOB.host)return;const s=ev2Spot(20,45);if(!s)return;const z=zoneW(s[0]*T,s[1]*T);const types=mobs.filter(m=>!m.dead&&!m.boss&&!m.metin&&!m.d.dg&&zoneW(m.x,m.y)===z).map(m=>m.type).sort((a,b)=>MD[b].lvl-MD[a].lvl);const t=types[0]||'wolf';
  const m=mkMob(t,s[0]*T,s[1]*T,{temp:1,aggro:1});m.elite=true;m.raid=1;m.raidBoss=1;m.hp=m.maxHp=m.maxHp*14;m.atk=m.atk.map(v=>Math.round(v*1.8));m.size*=1.7;m.exp*=12;mobs.push(m);if(typeof mpPushNew==='function')mpPushNew(m);EV2.wb=m;
  ev2Ban({n:'Ejder Gölgesi: '+MD[t].n,d:'Dev bir elit belirdi — haritada kırmızı işaret.',col:'#ff5a5a',ic:'🐉'},'BÖLGENDE');}
