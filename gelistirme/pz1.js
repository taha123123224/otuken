// ================= PZ1 v10.18: Büyük Pazar =================
// Yongan yakınında taş döşeli, kapı taklı büyük bir pazar meydanı: ortada çift çatılı köşk, çevrede tente örtülü tezgâhlar,
// tüccarlar (Bakkal, Silahçı, Kütüphaneci, Balıkçı) ve Pazar Kâhyası. Oyuncular meydanda kendi tezgâhlarını açar:
// çantalarından eşya seçip fiyat koyarlar; aynı kanaldaki oyuncular tezgâhı açıp satın alır (eşya ve Yang doğrudan el değiştirir).
// Satıcı çevrimiçi ve meydanda kalmalıdır; meydandan çıkınca tezgâh kapanır.
const PZR={x:0,y:0,r:34,ok:false};
const PZ={open:false,title:'',items:[],view:null,at:null,others:new Map(),reg:null,meshes:new Map(),me:null};
SHOPS.pz={n:'Pazar Kâhyası',items:()=>[]};
function pzSite(){const S=(MW/2)/440,r=PZR.r,cand=[];
  const bad=[];if(WL&&WL.rings)for(const g of WL.rings)bad.push([g.x,g.y,g.r+r+4]);if(typeof KS!=='undefined'&&KS.list)for(const k of KS.list)bad.push([k.x,k.y,r+10]);
  for(const g of GATES)bad.push([g.x/T,g.y/T,r+8]);for(const n of NPCS)bad.push([n.x/T,n.y/T,r+3]);
  for(let rr=Math.max(62,(WL.rings[0]?WL.rings[0].r:30)+r+20);rr<120*S+60;rr+=3)for(let a=0;a<360;a+=6){const cx=VCX+Math.cos(a*Math.PI/180)*rr,cy=VCY+Math.sin(a*Math.PI/180)*rr;
    if(bad.some(([x,y,d])=>Math.hypot(cx-x,cy-y)<d))continue;let ok=true,road=0;
    for(let y=Math.floor(cy-r-2);y<=cy+r+2&&ok;y++)for(let x=Math.floor(cx-r-2);x<=cx+r+2;x++){if(Math.hypot(x+.5-cx,y+.5-cy)>r+2)continue;if(x<5||y<5||x>=MW-5||y>=MH-5){ok=false;break;}const i=y*MW+x;
      const z=ZT[i];if(z===0||!OUTZ(z)||ground[i]===3||ground[i]===4||solid[i]===2||solid[i]===5||solid[i]===6||solid[i]===8||BRG[i]){ok=false;break;}if(ground[i]===1)road++;}
    if(ok){cand.push([cx,cy,rr-road*.05]);break;}}
  cand.sort((p,q)=>p[2]-q[2]);return cand[0]||null;}
function pzGen(){const s=pzSite();if(!s){console.warn('pazar: yer yok');return;}const [cx,cy]=s;PZR.x=cx;PZR.y=cy;PZR.ok=true;const r=PZR.r;
  for(let y=Math.floor(cy-r-1);y<=cy+r+1;y++)for(let x=Math.floor(cx-r-1);x<=cx+r+1;x++){const d=Math.hypot(x+.5-cx,y+.5-cy),i=y*MW+x;if(d>r+.6)continue;
    if(solid[i]===1||solid[i]===7)solid[i]=0;clearM[i]=1;if(d<r)ground[i]=2;}
  for(let k=decos.length-1;k>=0;k--){const d=decos[k];if(Math.hypot(d.tx+.5-cx,d.ty+.5-cy)<r+1)decos.splice(k,1);}decoB.clear();for(const d of decos){const k=Math.floor(d.tx/CH)+','+Math.floor(d.ty/CH);if(!decoB.has(k))decoB.set(k,[]);decoB.get(k).push(d);}
  for(const z in spawnPts){const L=spawnPts[z];for(let k=L.length-1;k>=0;k--){const p=L[k];if(Math.hypot(p.tx+.5-cx,p.ty+.5-cy)<r+10)L.splice(k,1);}}
  const blk=(x,y)=>{const i=Math.floor(y)*MW+Math.floor(x);solid[i]=7;};
  // köşk
  for(let dy=-2;dy<=2;dy++)for(let dx=-2;dx<=2;dx++)blk(cx+dx,cy+dy);
  PZR.pav=[];for(let k=0;k<4;k++){const a=k/4*TAU+Math.PI/4,x=cx+Math.cos(a)*14,y=cy+Math.sin(a)*14;PZR.pav.push({x,y});for(let dy=-1;dy<=1;dy++)for(let dx=-1;dx<=1;dx++)blk(x+dx,y+dy);}
  // tezgâhlar: 10 tane, merkeze bakar
  PZR.stalls=[];const roles=[['shop','Bakkal Börü'],['arms','Silahçı Temir'],['books','Kitapçı Bilge Ata'],['fish','Balıkçı Yula'],[null],[null],['shop','Baharatçı Ayaz'],[null],['arms','Zırhçı Kutlu'],[null]];
  const RINGS=[[9.5,8,.2],[20,16,.1],[28.5,24,.05]];let ri=0;
  for(const [R0,N,off] of RINGS)for(let k=0;k<N;k++){const a=k/N*TAU+off+.39,x=cx+Math.cos(a)*R0,y=cy+Math.sin(a)*R0;if(ground[Math.floor(y)*MW+Math.floor(x)]===1&&R0>12)continue;
    const role=R0<12?roles[k%roles.length]:[null];PZR.stalls.push({x,y,a,role:role[0]});blk(x,y);blk(x+Math.cos(a+Math.PI/2)*.9,y+Math.sin(a+Math.PI/2)*.9);blk(x-Math.cos(a+Math.PI/2)*.9,y-Math.sin(a+Math.PI/2)*.9);
    if(role[0]){const nx=x-Math.cos(a)*1.6,ny=y-Math.sin(a)*1.6;NPCS.push({id:role[0],name:role[1],x:nx*T,y:ny*T,body:['#7a2a1e','#2a4a6a','#4a3a6a','#3a5a6a','#6a4a1e'][ri++%5],trim:'#e0b060',skin:'#c99570',hair:'#2a1a10',hs:'short',pz:1});}}
  NPCS.push({id:'pz',name:'Pazar Kâhyası',x:(cx+.5)*T,y:(cy+4.2)*T,body:'#8a1f1a',trim:'#f0c860',skin:'#c99570',hair:'#d8d0c0',hs:'short',pz:1});
  // fener direkleri ve kapı takları
  PZR.wall=[];PZR.gates=[];{const RW=r+.4,N=Math.round(TAU*RW/.5);let gopen=[];for(let k=0;k<N;k++){const a=k/N*TAU,x=cx+Math.cos(a)*RW,y=cy+Math.sin(a)*RW,i=Math.floor(y)*MW+Math.floor(x);
    const card=[0,Math.PI/2,Math.PI,-Math.PI/2].some(c=>Math.abs(angDiff(a,c))<2.6/RW);let road=false;for(let dy=-1;dy<=1;dy++)for(let dx=-1;dx<=1;dx++)if(ground[i+dy*MW+dx]===1)road=true;
    if(card||road){gopen.push(a);continue;}if(gopen.length){const m=gopen[Math.floor(gopen.length/2)];PZR.gates.push(m);gopen=[];}PZR.wall.push([x,y,a]);blk(x,y);}
    if(gopen.length)PZR.gates.push(gopen[Math.floor(gopen.length/2)]);}}
{const gm=genMap;genMap=function(){gm();try{pzGen();}catch(e){console.warn('pazar gen',e);}};}

// ---- 3B meydan
function pzStallMesh(col,goods){const G=new THREE.Group(),wood=new THREE.MeshLambertMaterial({color:0x6a4a2c}),dark=new THREE.MeshLambertMaterial({color:0x3a281a});
  const ct=new THREE.Mesh(new THREE.BoxGeometry(.9,.9,2.4),wood);ct.position.y=.45;ct.castShadow=ct.receiveShadow=true;G.add(ct);const top=new THREE.Mesh(new THREE.BoxGeometry(1,.08,2.55),dark);top.position.y=.92;G.add(top);
  for(const [x,z] of [[-.5,-1.2],[-.5,1.2],[.6,-1.2],[.6,1.2]]){const p=new THREE.Mesh(new THREE.CylinderGeometry(.05,.06,2.4,6),dark);p.position.set(x,1.2,z);G.add(p);}
  const cv=document.createElement('canvas');cv.width=64;cv.height=8;const g=cv.getContext('2d');for(let i=0;i<8;i++){g.fillStyle=i%2?'#f4ead0':col;g.fillRect(i*8,0,8,8);}const tx=new THREE.CanvasTexture(cv);tx.magFilter=THREE.NearestFilter;
  const cl=new THREE.Mesh(new THREE.PlaneGeometry(1.6,2.8),new THREE.MeshLambertMaterial({map:tx,side:THREE.DoubleSide}));cl.rotation.x=-Math.PI/2;cl.rotation.y=-.32;cl.position.set(.05,2.3,0);cl.rotation.order='YXZ';cl.rotation.set(-Math.PI/2+.0,0,0);cl.rotateY(-.0);
  const roof=new THREE.Group();roof.position.set(.05,2.35,0);roof.rotation.z=.3;const cm=new THREE.Mesh(new THREE.PlaneGeometry(1.7,2.9),cl.material);cm.rotation.x=-Math.PI/2;roof.add(cm);G.add(roof);
  const val=new THREE.Mesh(new THREE.PlaneGeometry(.25,2.9),cl.material);val.position.set(-.8,2.05,0);val.rotation.y=Math.PI/2;G.add(val);
  const gc=goods||['#c8402a','#e8c063','#5a8a3a','#8a5a2e','#5ac8ff'];for(let k=0;k<7;k++){const c=gc[k%gc.length];const m=k%3===0?new THREE.Mesh(new THREE.SphereGeometry(.12,8,6),new THREE.MeshLambertMaterial({color:c})):new THREE.Mesh(new THREE.BoxGeometry(.22,.18,.22),new THREE.MeshLambertMaterial({color:c}));m.position.set(-.1+((k*37)%3)*.12,1.04,-1+k*.32);m.castShadow=true;G.add(m);}
  const ln=new THREE.Mesh(new THREE.CylinderGeometry(.11,.11,.3,10),new THREE.MeshBasicMaterial({color:0xc8401a}));ln.position.set(-.6,2.0,1.25);G.add(ln);
  return G;}
function pzBuild(){if(PZ.built||!SC||!PZR.ok)return;PZ.built=1;const cx=PZR.x,cy=PZR.y,r=PZR.r;
  const red=new THREE.MeshLambertMaterial({color:0x9a2a1e}),tile=new THREE.MeshLambertMaterial({color:0x2e3a40}),stone=new THREE.MeshLambertMaterial({color:0x9a9388}),gold=new THREE.MeshLambertMaterial({color:0xd8a84a,emissive:0x4a3008}),wood=new THREE.MeshLambertMaterial({color:0x5a3a22});
  // köşk: sekizgen taş kaide, 8 kırmızı direk, iki kat kiremit çatı, altın tepe
  const K=new THREE.Group();K.position.set(cx,hAt(cx,cy),cy);const base=new THREE.Mesh(new THREE.CylinderGeometry(2.6,2.8,.5,8),stone);base.position.y=.2;base.receiveShadow=base.castShadow=true;K.add(base);
  for(let k=0;k<8;k++){const a=k/8*TAU+Math.PI/8,c=new THREE.Mesh(new THREE.CylinderGeometry(.13,.15,3,8),red);c.position.set(Math.cos(a)*2.2,1.95,Math.sin(a)*2.2);c.castShadow=true;K.add(c);}
  const ring=new THREE.Mesh(new THREE.CylinderGeometry(2.45,2.45,.3,8,1,true),red);ring.position.y=3.35;K.add(ring);
  const r1=new THREE.Mesh(new THREE.ConeGeometry(3.5,1.3,8),tile);r1.position.y=4.1;r1.castShadow=true;K.add(r1);const mid=new THREE.Mesh(new THREE.CylinderGeometry(1.3,1.3,.8,8),red);mid.position.y=4.9;K.add(mid);
  const r2=new THREE.Mesh(new THREE.ConeGeometry(2.2,1.2,8),tile);r2.position.y=5.8;r2.castShadow=true;K.add(r2);const fin=new THREE.Mesh(new THREE.SphereGeometry(.22,10,8),gold);fin.position.y=6.55;K.add(fin);
  for(let k=0;k<8;k++){const a=k/8*TAU,t=new THREE.Mesh(new THREE.ConeGeometry(.1,.5,5),tile);t.position.set(Math.cos(a)*3.4,3.55,Math.sin(a)*3.4);t.rotation.z=-Math.cos(a)*.9;t.rotation.x=Math.sin(a)*.9;K.add(t);
    const l=new THREE.Mesh(new THREE.CylinderGeometry(.13,.13,.34,10),new THREE.MeshBasicMaterial({color:0xc83a1a}));l.position.set(Math.cos(a)*2.9,3.0,Math.sin(a)*2.9);K.add(l);}
  const pl=new THREE.Mesh(new THREE.BoxGeometry(.1,.9,1.6),gold);pl.position.set(2.5,3.35,0);K.add(pl);K.scale.setScalar(1.7);SC.add(K);
  for(const p of PZR.pav){const k2=K.clone();k2.scale.setScalar(.85);k2.position.set(p.x,hAt(p.x,p.y),p.y);SC.add(k2);}LIGHTSRC.push({x:cx,y:hAt(cx,cy)+3,z:cy,c:0xff8a3a,i:2,night:1});
  const COLS=['#b8302a','#2a6a9a','#6a3a8a','#2a7a5a','#c87a1a','#8a2a4a','#3a5a8a','#a8402a','#2a8a8a','#7a5a1a'];
  PZR.stalls.forEach((s,k)=>{const m=pzStallMesh(COLS[k]);m.position.set(s.x,hAt(s.x,s.y),s.y);m.rotation.y=-s.a+Math.PI;SC.add(m);if(k%3===0)LIGHTSRC.push({x:s.x,y:hAt(s.x,s.y)+2,z:s.y,c:0xff7a3a,i:1,night:1});});
  {const sm=wlStone('#a49b8b',cx,cy,0),sd=wlStone('#857d70',cx,cy,1),blk=new THREE.BoxGeometry(.56,2.6,.9);blk.translate(0,1.1,0);const mer=new THREE.BoxGeometry(.34,.5,.8);mer.translate(0,2.62,0);const cap=new THREE.BoxGeometry(.6,.14,1.1);cap.translate(0,2.38,0);
    const L=PZR.wall,B=new THREE.InstancedMesh(blk,sm,L.length),C=new THREE.InstancedMesh(cap,sd,L.length),Mm=new THREE.InstancedMesh(mer,sm,Math.ceil(L.length/2)+1),m4=new THREE.Matrix4(),q=new THREE.Quaternion(),e=new THREE.Euler(),p=new THREE.Vector3(),sc=new THREE.Vector3(1,1,1);let mi=0;
    L.forEach(([x,y,a],i)=>{q.setFromEuler(e.set(0,-a,0));p.set(x,hAt(x,y)-.3,y);m4.compose(p,q,sc);B.setMatrixAt(i,m4);C.setMatrixAt(i,m4);if(i%2===0)Mm.setMatrixAt(mi++,m4);});Mm.count=mi;for(const I of [B,C,Mm]){I.castShadow=I.receiveShadow=true;SC.add(I);}
    for(let k=0;k<8;k++){const a=k/8*TAU+Math.PI/8;if(PZR.gates.some(g=>Math.abs(angDiff(g,a))<.2))continue;const x=cx+Math.cos(a)*(r+.4),y=cy+Math.sin(a)*(r+.4),G=new THREE.Group();G.position.set(x,hAt(x,y)-.3,y);
      const t=new THREE.Mesh(new THREE.CylinderGeometry(1.2,1.4,4.2,16),sm);t.position.y=2.1;t.castShadow=true;G.add(t);const rf=new THREE.Mesh(new THREE.ConeGeometry(1.7,1.4,12),tile);rf.position.y=5;rf.castShadow=true;G.add(rf);
      for(let j=0;j<8;j++){const b=j/8*TAU,m=new THREE.Mesh(new THREE.BoxGeometry(.38,.45,.38),sm);m.position.set(Math.cos(b)*1.25,4.4,Math.sin(b)*1.25);G.add(m);}SC.add(G);}}
  const gates=PZR.gates.map(a=>({a0:a,a1:a}));
  for(const gt of gates){const a=(gt.a0+gt.a1)/2,x=cx+Math.cos(a)*(r+.4),y=cy+Math.sin(a)*(r+.4),W=5.2,H=5.2,G=new THREE.Group();G.position.set(x,hAt(x,y),y);G.rotation.y=-a;
    for(const sz of [-W/2,W/2]){const c=new THREE.Mesh(new THREE.CylinderGeometry(.22,.26,H,10),red);c.position.set(0,H/2,sz);c.castShadow=true;G.add(c);}
    const bm=new THREE.Mesh(new THREE.BoxGeometry(.36,.42,W+.9),red);bm.position.y=H-.35;G.add(bm);const p2=new THREE.Mesh(new THREE.BoxGeometry(.12,.7,2.2),gold);p2.position.set(.22,H-1,0);G.add(p2);
    const rf=new THREE.Mesh(new THREE.CylinderGeometry(.01,1.1,.9,4,1),tile);rf.scale.set(1.1,.9,(W+2.2)/1.5);rf.rotation.y=Math.PI/4;rf.position.y=H+.35;rf.castShadow=true;G.add(rf);SC.add(G);}
}
{const kb=koyBuild;koyBuild=function(lam){const was=KOY.built;kb(lam);if(!was)try{pzBuild();}catch(e){console.warn('pazar build',e);}};}

// ---- oyuncu tezgâhları
const pzIn=()=>PZR.ok&&P&&Math.hypot(P.x/T-PZR.x,P.y/T-PZR.y)<PZR.r+.5;
const pzMe=()=>SOC.myPeer||(typeof NET!=='undefined'?NET.peer:null);
const pzSer=it=>({u:it.u,id:it.id,plus:it.plus|0,count:it.count|0,bonus:Array.isArray(it.bonus)?it.bonus.slice(0,8):[]});
function pzSend(d){const r=typeof CR==='function'?CR():null;if(!r)return Promise.reject();return r.emit('pz',d);}
function pzMsg(m){const d=m&&m.data;if(!d||m.isMe||!P)return;if(d.to&&d.to!==pzMe())return;
  if(d.t==='list'&&PZ.open){pzSend({t:'items',to:m.peer,ti:PZ.title,n:P.name,l:PZ.items.map(e=>{const it=P.inv.find(x=>x&&x.u===e.u);return it?Object.assign(pzSer(it),{price:e.price}):null;}).filter(Boolean)}).catch(()=>{});}
  else if(d.t==='items'&&PZ.view&&PZ.view.peer===m.peer){PZ.view.items=Array.isArray(d.l)?d.l.slice(0,24):[];PZ.view.title=String(d.ti||'').slice(0,32);PZ.view.n=cleanName(d.n,14)||'Satıcı';pzRender();}
  else if(d.t==='buy'&&PZ.open){const e=PZ.items.find(x=>x.u===d.u),k=P.inv.findIndex(x=>x&&x.u===d.u);
    if(!e||k<0||e.price!==d.price){pzSend({t:'no',to:m.peer,u:d.u}).catch(()=>{});return;}
    const it=P.inv[k];P.inv[k]=null;PZ.items=PZ.items.filter(x=>x!==e);P.gold+=e.price;AU.play('gold');log(`Tezgâhından ${ITEMS[it.id].name}${it.count>1?' ×'+it.count:''} satıldı: +${fmt(e.price)} Yang`,'gold');
    pzSend({t:'ok',to:m.peer,it:pzSer(it),price:e.price}).catch(()=>{});try{save();}catch(x){}if(!PZ.items.length)pzClose('Tezgâhındaki her şey satıldı!');pzRender();if(typeof renderInv==='function')renderInv();}
  else if(d.t==='ok'&&PZ.view&&PZ.view.peer===m.peer&&d.it&&ITEMS[d.it.id]){const price=Math.max(0,d.price|0);P.gold=Math.max(0,P.gold-price);const it=mkItem(d.it.id,{count:clamp(d.it.count|0,1,200)});it.plus=clamp(d.it.plus|0,0,9);it.bonus=Array.isArray(d.it.bonus)?d.it.bonus.slice(0,8):[];
    if(!addItem(it)){P.gold+=price;log('Çantanda yer yok.','bad');return;}AU.play('buy');log(`${ITEMS[it.id].name} satın aldın: −${fmt(price)} Yang`,'good');try{save();}catch(x){}pzSend({t:'list',to:m.peer}).catch(()=>{});if(typeof renderInv==='function')renderInv();}
  else if(d.t==='no'&&PZ.view&&PZ.view.peer===m.peer){log('Bu eşya artık satışta değil.','bad');pzSend({t:'list',to:m.peer}).catch(()=>{});}}
function pzOpen(){if(!pzIn()){log('Tezgâh yalnızca Büyük Pazar meydanında açılabilir.','bad');return;}if(!PZ.items.length){log('Önce tezgâha en az bir eşya koy.','bad');return;}
  PZ.open=true;PZ.title=(PZ.title||P.name+' Tezgâhı').slice(0,32);PZ.at=[P.x,P.y,P.face];P.auto=false;P.target=null;if(P.mounted)try{toggleMount();}catch(e){}lastPres='';log('Tezgâhın açıldı. Meydandan ayrılırsan kapanır.','good');AU.play('quest');pzRender();}
function pzClose(msg){if(!PZ.open)return;PZ.open=false;PZ.at=null;lastPres='';if(msg)log(msg,'sys');pzRender();}
function pzView(peer){const o=SOC.others.get(peer);if(!o)return;PZ.view={peer,n:o.n,title:o.pz,items:null};pzSend({t:'list',to:peer}).catch(()=>{PZ.view.items=[];});pzPanel(true);pzRender();}
function pzBuy(u){const v=PZ.view;if(!v||!v.items)return;const e=v.items.find(x=>x.u===u);if(!e)return;if(P.gold<e.price){log('Yeterli Yang yok.','bad');AU.play('err');return;}if(freeCount()<1){log('Çantanda yer yok.','bad');return;}
  pzSend({t:'buy',to:v.peer,u,price:e.price}).catch(()=>log('Satıcıya ulaşılamadı.','bad'));}
// ---- arayüz
function pzPanel(show){let el=document.getElementById('pzP');if(!el){el=document.createElement('div');el.id='pzP';el.hidden=true;document.body.appendChild(el);
    el.addEventListener('click',e=>{const t=e.target.closest('[data-pz]');if(!t)return;const a=t.dataset.pz;
      if(a==='x'){el.hidden=true;PZ.view=null;}else if(a==='open'){const ti=el.querySelector('#pzTi');if(ti)PZ.title=cleanName(ti.value,32)||ti.value.slice(0,32);pzOpen();}else if(a==='close')pzClose('Tezgâhını kapattın.');
      else if(a==='add'){const u=+t.dataset.u,it=P.inv.find(x=>x&&x.u===u);if(!it)return;const pr=el.querySelector('#pzPr'),v=Math.round(+String(pr&&pr.value||'').replace(/\D/g,''));if(!(v>0)){log('Geçerli bir fiyat yaz.','bad');return;}
        if(PZ.items.length>=12){log('Tezgâha en fazla 12 eşya koyabilirsin.','bad');return;}if(!PZ.items.some(x=>x.u===u))PZ.items.push({u,price:Math.min(v,2e9)});PZ.sel=null;lastPres='';pzRender();}
      else if(a==='sel'){PZ.sel=+t.dataset.u;pzRender();}else if(a==='rm'){PZ.items=PZ.items.filter(x=>x.u!==+t.dataset.u);if(!PZ.items.length)pzClose('Tezgâhın boşaldı.');pzRender();}
      else if(a==='buy')pzBuy(+t.dataset.u);else if(a==='view')pzView(t.dataset.peer);else if(a==='mine'){PZ.view=null;pzRender();}});
    const st=document.createElement('style');st.textContent=`#pzP{position:fixed;left:50%;top:50%;transform:translate(-50%,-50%);z-index:36;width:min(760px,94vw);max-height:86vh;display:flex;flex-direction:column;border-radius:16px;overflow:hidden;
      background:linear-gradient(180deg,#1d1610f6,#0d0a07f8);border:1px solid #d8b26a66;box-shadow:0 0 0 1px #000,0 0 0 5px #140e08,0 0 0 6px #d8b26a44,0 30px 80px #000c;color:#ecdcb8;font:500 14px 'Alegreya Sans',system-ui,sans-serif}
      #pzP[hidden]{display:none}#pzP .pzh{display:flex;align-items:center;gap:12px;padding:14px 18px;background:linear-gradient(90deg,#8a1f1a55,transparent 70%),url();border-bottom:1px solid #d8b26a33}
      #pzP .pzh b{font:700 20px 'Cinzel Decorative',Cinzel,serif;letter-spacing:.06em;background:linear-gradient(180deg,#fff3c4,#e8c063 55%,#9a6a22);-webkit-background-clip:text;background-clip:text;color:transparent}
      #pzP .pzh small{color:#cbb88c;letter-spacing:.1em;text-transform:uppercase;font-size:11px}#pzP .pzh .pzx{margin-left:auto;cursor:pointer;width:32px;height:32px;border-radius:9px;border:1px solid #d8b26a44;background:#0008;color:#f0dcae;font-size:15px}
      #pzP .pzb{padding:14px 18px;overflow:auto;display:flex;flex-direction:column;gap:14px;flex:1 1 auto;min-height:0}#pzP .pzb>div{display:block}#pzP h4{margin:0 0 8px;font:700 13px Cinzel,serif;letter-spacing:.12em;color:#e8c063}
      #pzP .pzg{display:grid;grid-template-columns:repeat(auto-fill,minmax(52px,1fr));gap:6px}#pzP .pzs{display:grid!important;position:relative;aspect-ratio:1;border-radius:10px;background:radial-gradient(circle at 50% 35%,#2a2218,#0c0a07);border:1px solid #d8b26a33;cursor:pointer;display:grid;place-items:center}
      #pzP .pzs img{width:84%;height:84%}#pzP .pzs small{position:absolute;right:3px;bottom:1px;font-size:10px;color:#fff;text-shadow:0 1px 2px #000}#pzP .pzs.on{border-color:#ffd56b;box-shadow:0 0 0 2px #ffd56b55,0 0 14px #ffd56b55}#pzP .pzs.in{opacity:.35}
      #pzP .pzr{display:flex;align-items:center;gap:10px;padding:8px 10px;border-radius:12px;background:#ffffff08;border:1px solid #d8b26a22}#pzP .pzr img{width:40px;height:40px}#pzP .pzr b{flex:1}#pzP .pzr .pr{color:#ffd56b;font-weight:700}
      #pzP input{background:#0008;border:1px solid #d8b26a55;color:#fff3c4;border-radius:9px;padding:8px 10px;font:600 14px inherit;min-width:0}
      #pzP .pzbt{cursor:pointer;border:0;border-radius:10px;padding:8px 14px;font:700 13px 'Alegreya Sans SC',sans-serif;letter-spacing:.06em;color:#1a0e04;background:linear-gradient(180deg,#ffe9a8,#e0a83a)}
      #pzP .pzbt.r{background:linear-gradient(180deg,#ff8a6a,#b8302a);color:#fff}#pzP .pzbt.g{background:#ffffff14;color:#ecdcb8;border:1px solid #d8b26a44}#pzP .pzm{color:#a8977a;font-size:13px}
      #pzHud{position:fixed;left:14px;top:44%;z-index:18;width:230px;border-radius:14px;padding:10px 12px;background:linear-gradient(180deg,#1a130ce8,#0b0806e8);border:1px solid #d8b26a55;color:#ecdcb8;font:600 13px 'Alegreya Sans',sans-serif;box-shadow:0 10px 30px #000a}
      #pzHud[hidden]{display:none}#pzHud b{display:block;font:700 15px 'Cinzel Decorative',Cinzel,serif;color:#ffd56b;letter-spacing:.06em}#pzHud .pzst{display:flex;justify-content:space-between;gap:6px;margin-top:6px;padding:6px 8px;border-radius:9px;background:#ffffff0c;cursor:pointer}
      #pzHud .pzst:hover{background:#ffd56b22}#pzHud .pzst i{font-style:normal;color:#ffd56b}#pzHud button{margin-top:8px;width:100%}`;document.head.appendChild(st);}
  if(show!=null)el.hidden=!show;return el;}
function pzRender(){const el=pzPanel();if(el.hidden)return;const ic=id=>iconUrl(id,0);
  if(PZ.view){const v=PZ.view;el.innerHTML=`<div class="pzh"><div><small>Oyuncu Tezgâhı · ${v.n}</small><br><b>${(v.title||'Tezgâh').replace(/</g,'')}</b></div><button class="pzx" data-pz="x">✕</button></div><div class="pzb">
      ${v.items==null?'<div class="pzm">Tezgâh yükleniyor…</div>':v.items.length?v.items.map(e=>{const d=ITEMS[e.id];if(!d)return'';const col=typeof nameCol==='function'?nameCol(e):'#fff';return `<div class="pzr" data-tip="${d.d||''}"><img src="${ic(e.id)}"><b style="color:${col}">${d.name}${e.plus?' +'+e.plus:''}${e.count>1?' ×'+e.count:''}</b><span class="pr">${fmt(e.price)} Yang</span><button class="pzbt" data-pz="buy" data-u="${e.u}" ${P.gold<e.price?'disabled':''}>Satın al</button></div>`;}).join(''):'<div class="pzm">Tezgâh boş.</div>'}
      <div class="pzm">Yang'ın: <b style="color:#ffd56b">${fmt(P.gold)}</b> · Satın aldığın eşya satıcı onaylayınca çantana gelir.</div><button class="pzbt g" data-pz="mine">← Kendi tezgâhım</button></div>`;return;}
  const used=new Set(PZ.items.map(x=>x.u));const inv=P.inv.filter(Boolean);const sel=PZ.sel!=null?P.inv.find(x=>x&&x.u===PZ.sel):null;
  el.innerHTML=`<div class="pzh"><div><small>Büyük Pazar</small><br><b>Tezgâhım</b></div><button class="pzx" data-pz="x">✕</button></div><div class="pzb">
    <div><h4>TEZGÂH ADI</h4><div style="display:flex;gap:8px"><input id="pzTi" maxlength="32" value="${(PZ.title||P.name+' Tezgâhı').replace(/"/g,'')}" style="flex:1" ${PZ.open?'disabled':''}>
      ${PZ.open?'<button class="pzbt r" data-pz="close">Tezgâhı kapat</button>':'<button class="pzbt" data-pz="open">Tezgâhı aç</button>'}</div>
      <div class="pzm" style="margin-top:6px">${PZ.open?'🟢 Tezgâhın açık — aynı kanaldaki oyuncular görebilir. Meydandan çıkarsan kapanır.':pzIn()?'Meydandasın. Eşyalarını seç, fiyat koy ve tezgâhını aç.':'Tezgâh açmak için Büyük Pazar meydanına git (haritada turuncu simge).'}</div></div>
    <div><h4>SATIŞTAKİLER (${PZ.items.length}/12)</h4>${PZ.items.length?PZ.items.map(e=>{const it=P.inv.find(x=>x&&x.u===e.u);if(!it)return'';const d=ITEMS[it.id];return `<div class="pzr"><img src="${ic(it.id)}"><b>${d.name}${it.plus?' +'+it.plus:''}${it.count>1?' ×'+it.count:''}</b><span class="pr">${fmt(e.price)} Yang</span><button class="pzbt g" data-pz="rm" data-u="${e.u}">Kaldır</button></div>`;}).join(''):'<div class="pzm">Henüz eşya koymadın.</div>'}</div>
    <div><h4>ÇANTAN</h4>${sel?`<div class="pzr" style="margin-bottom:8px"><img src="${ic(sel.id)}"><b>${ITEMS[sel.id].name}${sel.plus?' +'+sel.plus:''}${sel.count>1?' ×'+sel.count:''}</b><input id="pzPr" placeholder="Fiyat (Yang)" inputmode="numeric" style="width:150px" value="${Math.round(ITEMS[sel.id].price*(sel.count||1)*(1+(sel.plus||0)*.6))}"><button class="pzbt" data-pz="add" data-u="${sel.u}">Tezgâha koy</button></div>`:'<div class="pzm" style="margin-bottom:8px">Satmak istediğin eşyaya tıkla.</div>'}
      <div class="pzg">${inv.map(it=>`<div class="pzs ${used.has(it.u)?'in':''} ${PZ.sel===it.u?'on':''}" data-pz="sel" data-u="${it.u}" data-tip="${ITEMS[it.id].name}"><img src="${ic(it.id)}"><small>${it.count>1?it.count:it.plus?'+'+it.plus:''}</small></div>`).join('')}</div></div></div>`;}
function pzHud(){let el=document.getElementById('pzHud');const inside=state==='play'&&pzIn();if(!el){if(!inside)return;el=document.createElement('div');el.id='pzHud';document.body.appendChild(el);pzPanel();
    el.addEventListener('click',e=>{const t=e.target.closest('[data-pz]');if(!t)return;if(t.dataset.pz==='view')pzView(t.dataset.peer);else{PZ.view=null;pzPanel(true);pzRender();}});}
  el.hidden=!inside;if(!inside)return;const st=[...SOC.others.values()].filter(o=>o.pz&&Math.hypot(o.x/T-PZR.x,o.y/T-PZR.y)<PZR.r+2);
  const key=st.map(o=>o.peer+o.pz).join('|')+PZ.open;if(el.dataset.k===key)return;el.dataset.k=key;
  el.innerHTML=`<b>BÜYÜK PAZAR</b><div class="pzm" style="font-size:12px;color:#a8977a">${st.length?st.length+' açık tezgâh':'Şu an açık oyuncu tezgâhı yok'}</div>
    ${st.slice(0,8).map(o=>`<div class="pzst" data-pz="view" data-peer="${o.peer}"><span>${String(o.pz).replace(/</g,'')}</span><i>${o.n}</i></div>`).join('')}<button class="pzbt" data-pz="mine" style="cursor:pointer;border:0;border-radius:10px;padding:8px;font:700 13px 'Alegreya Sans SC',sans-serif;color:#1a0e04;background:linear-gradient(180deg,#ffe9a8,#e0a83a)">${PZ.open?'Tezgâhım (açık)':'Tezgâh aç'}</button>`;}
// tezgâh tabelası + tente (3B), oyunculara ve bana
function pzSign(txt){const c=document.createElement('canvas');c.width=256;c.height=64;const g=c.getContext('2d');g.fillStyle='#1a0e06e0';g.beginPath();g.roundRect(4,8,248,48,12);g.fill();g.strokeStyle='#e8c063';g.lineWidth=3;g.stroke();
  g.font='700 24px Cinzel,serif';g.textAlign='center';g.textBaseline='middle';g.fillStyle='#ffe08a';g.fillText(txt.slice(0,20),128,33);const t=new THREE.CanvasTexture(c);const s=new THREE.Sprite(new THREE.SpriteMaterial({map:t,depthWrite:false}));s.scale.set(2.6,.65,1);return s;}
function pzTick(){if(state!=='play'||!P)return;try{const r=typeof CR==='function'?CR():null;if(r&&PZ.reg!==r){PZ.reg=r;r.on('pz',pzMsg,()=>{});}}catch(e){}
  if(PZ.open&&(!pzIn()||P.dead))pzClose(P.dead?'Tezgâhın kapandı.':'Pazar meydanından çıktığın için tezgâhın kapandı.');
  pzHud();const want=new Map();if(PZ.open&&PZ.at)want.set('me',{x:PZ.at[0]/T+Math.cos(PZ.at[2])*1.3,y:PZ.at[1]/T+Math.sin(PZ.at[2])*1.3,a:PZ.at[2],t:PZ.title});
  for(const o of SOC.others.values())if(o.pz){if(!o.pzA)o.pzA=[o.x/T+Math.cos(o.f||0)*1.3,o.y/T+Math.sin(o.f||0)*1.3,o.f||0];want.set(o.peer,{x:o.pzA[0],y:o.pzA[1],a:o.pzA[2],t:o.pz});}else o.pzA=null;
  for(const [k,m] of PZ.meshes)if(!want.has(k)||want.get(k).t!==m.userData.t){SC.remove(m);PZ.meshes.delete(k);}
  for(const [k,w] of want)if(!PZ.meshes.has(k)){const G=pzStallMesh(['#b8302a','#2a6a9a','#6a3a8a','#2a7a5a'][(hash(k.length*7,k.charCodeAt(0)||1)*4)|0]);G.scale.setScalar(.85);G.position.set(w.x,hAt(w.x,w.y),w.y);G.rotation.y=-w.a+Math.PI;
    const s=pzSign(w.t);s.position.set(0,3.2,0);G.add(s);G.userData.t=w.t;SC.add(G);PZ.meshes.set(k,G);}}
setInterval(()=>{try{pzTick();}catch(e){}},400);
{const o=openNpc;openNpc=function(n){if(n&&n.id==='pz'){curNpc=n;P.target=null;P.auto=false;PZ.view=null;pzPanel(true);pzRender();return;}return o(n);};}
{const ri=typeof renderInv==='function'?renderInv:null;if(ri)renderInv=function(){const r=ri.apply(this,arguments);try{const el=document.getElementById('pzP');if(el&&!el.hidden&&!PZ.view)pzRender();}catch(e){}return r;};}
