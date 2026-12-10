// ================= PZ3 v10.35: Büyük Pazar — sunucuda 24 saat açık kalan tezgâhlar =================
// Tezgâh açınca seçilen eşyalar çantadan çıkar ve sunucuda emanette durur; oyundan çıksan, meydandan ayrılsan da tezgâh
// 24 saat açık kalır. Alıcı sunucudan satın alır; Yang kasanda birikir, oyuna girince (ya da çevrimiçiyken hemen) gelir.
// 24 saat dolunca ya da tezgâhı kapatınca satılmayan eşyalar çantana döner. Tezgâhlar sunucu listesinden sabit anahtarla
// çizilir (gidip gelmez). Tezgâh tabelası ekranda hep aynı boyda durur: uzaktan okunur, yakında büyümez.
const PZS={list:new Map(),room:null,mine:null,pend:null,pendT:0,last:0,hooked:false};
const pzSrvOk=()=>typeof NET!=='undefined'&&NET&&NET.ready&&typeof NET.send==='function';
function pzRoomName(){try{const r=typeof CR==='function'?CR():null;return r&&r.name||null;}catch(e){return null;}}
function pzSync(){if(!pzSrvOk())return;PZS.room=pzRoomName();if(PZS.room)NET.send({t:'pzListe',r:PZS.room});NET.send({t:'pzTahsil'});PZS.last=performance.now();}
function pzMkItem(d){if(!d||!ITEMS[d.id])return null;const it=mkItem(d.id,{count:clamp(d.count|0||1,1,999)});it.plus=clamp(d.plus|0,0,15);it.bonus=Array.isArray(d.bonus)?d.bonus.slice(0,8):[];return it;}
function pzGive(list){const kalan=[];for(const d of list||[]){const it=pzMkItem(d);if(!it)continue;if(!addItem(it))kalan.push(d);}if(kalan.length){P.pzBekle=(P.pzBekle||[]).concat(kalan).slice(-200);log(`Çantan dolu: ${kalan.length} eşya pazarda bekliyor, yer açınca gelecek.`,'bad');}
  try{if(typeof renderInv==='function')renderInv();save();}catch(e){}}
function pzHook(m){switch(m.t){
  case 'welcome':setTimeout(pzSync,1200);return false;
  case 'pzL':if(m.r===PZS.room){PZS.list=new Map((m.l||[]).map(s=>[s.uid,s]));pzMineUpd();}return true;
  case 'pzS':if(m.s&&m.s.r===PZS.room){PZS.list.set(m.s.uid,m.s);pzMineUpd();pzViewRef(m.s.uid);}return true;
  case 'pzD':PZS.list.delete(m.uid);pzMineUpd();if(PZ.view&&PZ.view.srv&&PZ.view.peer===m.uid){PZ.view.items=[];pzRender();}return true;
  case 'pzAcildi':PZS.pend=null;P.pzPend=null;PZS.mine=m.s;if(m.s&&m.s.r===PZS.room)PZS.list.set(m.s.uid,m.s);PZ.items=[];P.pzSave=null;try{save();}catch(e){}
    log('Tezgâhın açıldı: 24 saat açık kalacak. Oyundan çıksan da satış sürer, kazancın kasanda birikir.','good');AU.play('quest');pzRender();return true;
  case 'pzRed':{const r=PZS.pend;PZS.pend=null;P.pzPend=null;if(r)pzGive(r.map(x=>x.d));log({zaten:'Zaten açık bir tezgâhın var.',kanal:'Önce bir kanala gir.',gecersiz:'Tezgâh açılamadı.'}[m.code]||'Tezgâh açılamadı.','bad');pzRender();return true;}
  case 'pzOk':{const it=pzMkItem(m.it);if(!it)return true;const price=Math.max(0,+m.price||0);if(!addItem(it)){log('Çantanda yer yok — eşya pazarda bekliyor.','bad');P.pzBekle=(P.pzBekle||[]).concat([m.it]);}
    P.gold=Math.max(0,P.gold-price);AU.play('buy');log(`${ITEMS[it.id].name}${it.plus?' +'+it.plus:''} satın aldın: −${fmt(price)} Yang`,'good');try{save();if(typeof renderInv==='function')renderInv();}catch(e){}pzRender();return true;}
  case 'pzNo':log('Bu eşya artık satışta değil.','bad');pzSync();return true;
  case 'pzKasa':{PZS.mine=m.acik||null;const g=Math.max(0,+m.g||0);if(g){P.gold+=g;AU.play('gold');}
    const sat=Array.isArray(m.satis)?m.satis:[];for(const x of sat.slice(-8))if(ITEMS[x.id])log(`Pazar: ${ITEMS[x.id].name}${x.plus?' +'+x.plus:''}${x.count>1?' ×'+x.count:''} ${x.kime?x.kime+' oyuncusuna ':''}satıldı (+${fmt(x.price)} Yang)`,'gold');
    if(sat.length>8)log(`Pazar: ${sat.length} satış, toplam +${fmt(g)} Yang`,'gold');
    if(Array.isArray(m.iade)&&m.iade.length){log(`Pazar: satılmayan ${m.iade.length} eşya çantana döndü.`,'sys');pzGive(m.iade);}else if(g)try{save();}catch(e){}
    pzMineUpd();pzRender();return true;}
  case 'pzHaber':if(pzSrvOk())NET.send({t:'pzTahsil'});return true;}
  return false;}
function pzMineUpd(){try{if(pzSrvOk()&&NET.uid){const s=PZS.list.get(NET.uid);if(s)PZS.mine=s;}}catch(e){}}
function pzViewRef(uid){if(PZ.view&&PZ.view.srv&&PZ.view.peer===uid){const s=PZS.list.get(uid);PZ.view.items=s?s.items.map(e=>Object.assign({},e.it,{u:e.u,price:e.price})):[];pzRender();}}
setInterval(()=>{try{if(typeof NET!=='undefined'&&NET&&!PZS.hooked){NET.hooks=NET.hooks||[];NET.hooks.push(pzHook);PZS.hooked=true;}
  if(!pzSrvOk()||!P||state!=='play')return;const r=pzRoomName();if(r!==PZS.room||performance.now()-PZS.last>90000)pzSync();
  const now=Date.now();for(const [u,s] of PZS.list)if(!(s.exp>now))PZS.list.delete(u);
  if(P.pzBekle&&P.pzBekle.length&&freeCount()>0){const l=P.pzBekle;P.pzBekle=[];pzGive(l);}
  if(PZS.pend&&performance.now()-PZS.pendT>25000){const r2=PZS.pend;PZS.pend=null;P.pzPend=null;pzGive(r2.map(x=>x.d));log('Sunucu yanıt vermedi; eşyaların çantana geri kondu.','bad');}}catch(e){}},2000);
// girişte, yanıtı gelmemiş emanet varsa geri ver
setInterval(()=>{try{if(P&&state==='play'&&P.pzPend&&!PZS.pend){const l=P.pzPend;P.pzPend=null;pzGive(l);}}catch(e){}},5000);
// açma / kapatma
{const o=pzOpen;pzOpen=function(){if(!pzSrvOk()||PZ.restoring)return o.apply(this,arguments);
  if(PZS.mine){log('Zaten açık bir tezgâhın var.','bad');return;}if(!pzIn()){log('Tezgâh yalnızca Büyük Pazar meydanında açılabilir.','bad');return;}if(!PZ.items.length){log('Önce tezgâha en az bir eşya koy.','bad');return;}
  const r=pzRoomName();if(!r||r==='lobby'){log('Önce bir kanala gir.','bad');return;}
  const pend=[],items=[];for(const e of PZ.items){const k=P.inv.findIndex(x=>x&&x.u===e.u);if(k<0)continue;const it=P.inv[k];const d=pzSer(it);delete d.u;pend.push({d});items.push({it:d,price:e.price});P.inv[k]=null;}
  if(!items.length){log('Seçtiğin eşyalar çantanda yok.','bad');return;}
  PZS.pend=pend;PZS.pendT=performance.now();P.pzPend=pend.map(x=>x.d);P.pzSave=null;PZ.title=(PZ.title||P.name+' Tezgâhı').slice(0,32);
  NET.send({t:'pzAc',r,st:{n:P.name,ti:PZ.title,x:P.x/T+Math.cos(P.face)*1.3,y:P.y/T+Math.sin(P.face)*1.3,a:P.face,items}});
  try{save();if(typeof renderInv==='function')renderInv();}catch(e){}log('Tezgâh açılıyor…','sys');};}
{const c=pzClose;pzClose=function(msg){if(PZS.mine&&pzSrvOk()&&!PZ.open){NET.send({t:'pzKapat'});PZS.mine=null;if(NET.uid)PZS.list.delete(NET.uid);log('Tezgâhın kapandı; satılmayan eşyalar çantana dönüyor.','sys');pzRender();return;}return c.apply(this,arguments);};}
// başkasının tezgâhı
{const v=pzView;pzView=function(peer){const s=PZS.list.get(peer);if(!s)return v.apply(this,arguments);
  PZ.view={peer,srv:1,n:s.n,title:s.ti,items:s.items.map(e=>Object.assign({},e.it,{u:e.u,price:e.price}))};pzPanel(true);pzRender();};}
{const b=pzBuy;pzBuy=function(u){const v=PZ.view;if(!v||!v.srv)return b.apply(this,arguments);const e=(v.items||[]).find(x=>x.u===u);if(!e)return;
  if(P.gold<e.price){log('Yeterli Yang yok.','bad');AU.play('err');return;}if(freeCount()<1){log('Çantanda yer yok.','bad');return;}
  if(!pzSrvOk()){log('Sunucuya bağlı değilsin.','bad');return;}NET.send({t:'pzAl',o:v.peer,u,price:e.price,n:P.name});};}
// kendi açık tezgâhın paneli
{const rr=pzRender;pzRender=function(){rr.apply(this,arguments);try{const el=document.getElementById('pzP');if(!el||el.hidden||PZ.view||!PZS.mine)return;const s=PZS.mine;
  const kal=Math.max(0,s.exp-Date.now()),sa=Math.floor(kal/3600000),dk=Math.floor(kal%3600000/60000);
  el.innerHTML=`<div class="pzh"><div><small>Büyük Pazar · 24 saatlik tezgâh</small><br><b>${String(s.ti||'Tezgâhım').replace(/</g,'')}</b></div><button class="pzx" data-pz="x">✕</button></div><div class="pzb">
    <div class="pzm">🟢 Tezgâhın açık · kalan süre <b style="color:#ffd56b">${sa} sa ${dk} dk</b>. Oyundan çıksan da satış sürer; kazancın kasanda birikir.</div>
    <div><h4>SATIŞTAKİLER (${s.items.length})</h4>${s.items.map(e=>{const d=ITEMS[e.it.id];if(!d)return'';return `<div class="pzr"><img src="${iconUrl(e.it.id,0)}"><b>${d.name}${e.it.plus?' +'+e.it.plus:''}${e.it.count>1?' ×'+e.it.count:''}</b><span class="pr">${fmt(e.price)} Yang</span></div>`;}).join('')||'<div class="pzm">Her şey satıldı.</div>'}</div>
    <button class="pzbt r" data-pz="close">Tezgâhı kapat ve eşyaları geri al</button></div>`;}catch(e){}};}
// tezgâhlar: sunucu listesinden, sabit anahtarla (gidip gelmez)
{const pt=pzTick;pzTick=function(){if(!pzSrvOk()||PZ.open)return pt.apply(this,arguments);if(state!=='play'||!P)return;
  try{const r=typeof CR==='function'?CR():null;if(r&&PZ.reg!==r){PZ.reg=r;r.on('pz',pzMsg,()=>{});}}catch(e){}
  pzHud();const want=new Map();
  for(const s of PZS.list.values())want.set(s.uid===NET.uid?'me':s.uid,{x:s.x,y:s.y,a:s.a,t:s.ti||s.n||'Tezgâh'});
  for(const o of SOC.others.values())if(o.pz&&!(o.by&&PZS.list.has(o.by))){if(!o.pzA)o.pzA=[o.x/T+Math.cos(o.f||0)*1.3,o.y/T+Math.sin(o.f||0)*1.3,o.f||0];want.set(o.peer,{x:o.pzA[0],y:o.pzA[1],a:o.pzA[2],t:o.pz});}
  for(const [k,m] of PZ.meshes){const w=want.get(k);if(!w){if(!m.userData.gone)m.userData.gone=performance.now();if(performance.now()-m.userData.gone>4000){SC.remove(m);PZ.meshes.delete(k);}continue;}m.userData.gone=0;
    if(w.t!==m.userData.t){const old=m.userData.sign;if(old)m.remove(old);const sg=pzSign(w.t);sg.position.set(0,3.2,0);m.add(sg);m.userData.sign=sg;m.userData.t=w.t;}}
  for(const [k,w] of want)if(!PZ.meshes.has(k)){const G=pzStallMesh(['#b8302a','#2a6a9a','#6a3a8a','#2a7a5a'][(hash(k.length*7,k.charCodeAt(0)||1)*4)|0]);G.scale.setScalar(.85);G.position.set(w.x,hAt(w.x,w.y),w.y);G.rotation.y=-w.a+Math.PI;
    const s=pzSign(w.t);s.position.set(0,3.2,0);G.add(s);G.userData.t=w.t;G.userData.sign=s;SC.add(G);PZ.meshes.set(k,G);}};}
// tabela: ekranda sabit boy (uzaktan okunur, yakında büyümez), her şeyin üstünde
pzSign=function(txt){txt=String(txt||'Tezgâh').slice(0,24);const c=document.createElement('canvas');c.width=512;c.height=112;const g=c.getContext('2d');
  const gr=g.createLinearGradient(0,10,0,102);gr.addColorStop(0,'#2e2218f2');gr.addColorStop(1,'#120c08f2');g.fillStyle=gr;g.beginPath();g.roundRect(8,14,496,84,10);g.fill();
  g.lineWidth=3;g.strokeStyle='#d6a95e';g.stroke();g.lineWidth=1.5;g.strokeStyle='#00000099';g.beginPath();g.roundRect(14,20,484,72,7);g.stroke();
  g.fillStyle='#d6a95e';for(const x of [26,486]){g.beginPath();g.moveTo(x,56);g.lineTo(x+8,48);g.lineTo(x+16,56);g.lineTo(x+8,64);g.closePath();g.fill();}
  g.font='600 20px "Alegreya SC",serif';g.textAlign='center';g.textBaseline='middle';g.fillStyle='#c9a46a';g.fillText('PAZAR TEZGÂHI',256,38);
  let fs=36;g.font=`700 ${fs}px Cinzel,serif`;while(g.measureText(txt).width>420&&fs>20){fs-=2;g.font=`700 ${fs}px Cinzel,serif`;}
  g.shadowColor='#000';g.shadowBlur=6;g.fillStyle='#ffe3a0';g.fillText(txt,256,70);
  const t=new THREE.CanvasTexture(c);t.colorSpace=THREE.SRGBColorSpace;t.anisotropy=4;
  const s=new THREE.Sprite(new THREE.SpriteMaterial({map:t,depthWrite:false,depthTest:false,sizeAttenuation:false,transparent:true}));s.scale.set(.2,.044,1);s.renderOrder=40;return s;};
