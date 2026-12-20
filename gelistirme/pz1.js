// ================= PZ1 v10.18: Büyük Pazar =================
// Yongan yakınında taş döşeli, kapı taklı büyük bir pazar meydanı: ortada çift çatılı köşk, çevrede tente örtülü tezgâhlar,
// tüccarlar (Bakkal, Silahçı, Kütüphaneci, Balıkçı) ve Pazar Kâhyası. Oyuncular meydanda kendi tezgâhlarını açar:
// çantalarından eşya seçip fiyat koyarlar; aynı kanaldaki oyuncular tezgâhı açıp satın alır (eşya ve Yang doğrudan el değiştirir).
// Satıcı çevrimiçi ve meydanda kalmalıdır; meydandan çıkınca tezgâh kapanır.
const PZR={x:0,y:0,r:42,ok:false};
const PZ={open:false,title:'',items:[],view:null,at:null,others:new Map(),reg:null,meshes:new Map(),me:null};
SHOPS.pz={n:'Pazar Kâhyası',items:()=>[]};
function pzSite(){const S=(MW/2)/440,r=PZR.r,cand=[];
  const bad=[];if(WL&&WL.rings)for(const g of WL.rings)bad.push([g.x,g.y,g.r+r+4]);if(typeof KS!=='undefined'&&KS.list)for(const k of KS.list)bad.push([k.x,k.y,r+10]);
  for(const g of GATES)bad.push([g.x/T,g.y/T,r+8]);for(const n of NPCS)bad.push([n.x/T,n.y/T,r+3]);
  if(typeof BOSS_AT!=='undefined')for(const k in BOSS_AT)bad.push([BOSS_AT[k][0],BOSS_AT[k][1],r+16]);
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
  PZR.pav=[];for(let k=0;k<4;k++){const a=k/4*TAU+Math.PI/4,x=cx+Math.cos(a)*22.5,y=cy+Math.sin(a)*22.5;PZR.pav.push({x,y});for(let dy=-1;dy<=1;dy++)for(let dx=-1;dx<=1;dx++)blk(x+dx,y+dy);}
  // tezgâhlar: 2 ferah, simetrik halka (4 ana kapı caddesi %100 açık!)
  PZR.stalls=[];const roles=[['shop','Bakkal Börü'],['arms','Silahçı Temir'],['books','Kitapçı Bilge Ata'],['fish','Balıkçı Yula'],['shop','Baharatçı Ayaz'],['arms','Zırhçı Kutlu'],[null],[null]];
  const RINGS=[[13.5,8,0],[30.5,12,0]];let ri=0;
  for(const [R0,N,off] of RINGS)for(let k=0;k<N;k++){const a=k/N*TAU+off+.39,x=cx+Math.cos(a)*R0,y=cy+Math.sin(a)*R0;
    // 4 ana kapı eksenini (0, 90, 180, 270 derece) asla kapatma
    if([0,Math.PI/2,Math.PI,-Math.PI/2].some(ga=>Math.abs(angDiff(a,ga))<.24))continue;
    if(ground[Math.floor(y)*MW+Math.floor(x)]===1&&R0>15)continue;
    const role=R0<16?roles[k%roles.length]:[null];PZR.stalls.push({x,y,a,role:role[0]});blk(x,y);blk(x+Math.cos(a+Math.PI/2)*.9,y+Math.sin(a+Math.PI/2)*.9);blk(x-Math.cos(a+Math.PI/2)*.9,y-Math.sin(a+Math.PI/2)*.9);
    if(role[0]){const nx=x-Math.cos(a)*1.7,ny=y-Math.sin(a)*1.7;NPCS.push({id:role[0],name:role[1],x:nx*T,y:ny*T,body:['#7a2a1e','#2a4a6a','#4a3a6a','#3a5a6a','#6a4a1e'][ri++%5],trim:'#e0b060',skin:'#c99570',hair:'#2a1a10',hs:'short',pz:1});}}
  NPCS.push({id:'pz',name:'Pazar Kâhyası',x:(cx+.5)*T,y:(cy+4.2)*T,body:'#8a1f1a',trim:'#f0c860',skin:'#c99570',hair:'#d8d0c0',hs:'short',pz:1});
  // 4 ana yön kapısı (düzgün, çakışmasız) ve aralarındaki kesintisiz taş sur halkası
  PZR.gates=[0,Math.PI/2,Math.PI,-Math.PI/2];
  PZR.wall=[];PZR.towers=[];
  {const RW=r+.6,gateHalf=3.25/RW,bastOff=3.65/RW;
    // kapı yaklaşımlarına taş döşeme uzantısı (kapı altları kesintisiz taş)
    for(const g of PZR.gates){
      for(let s=r-1;s<=r+3.4;s+=.6)for(let w=-2.8;w<=2.8;w+=.6){
        const px=Math.floor(cx+Math.cos(g)*s-Math.sin(g)*w),py=Math.floor(cy+Math.sin(g)*s+Math.cos(g)*w);
        if(px>=2&&py>=2&&px<MW-2&&py<MH-2){const ii=py*MW+px;ground[ii]=2;if(solid[ii]===1||solid[ii]===4||solid[ii]===7)solid[ii]=0;}}
      for(const sgn of [-1,1])PZR.towers.push({a:g+sgn*bastOff,gate:1});}
    for(let k=0;k<4;k++)PZR.towers.push({a:k*Math.PI/2+Math.PI/4,gate:0});
    // 4 çeyrek sur yayı: kapı kulelerinin dışından diğer kapı kulesine kadar düzgün aralıklı kesintisiz taş bloklar
    const stepAng=1.06/RW;
    for(let q=0;q<4;q++){
      const a0=q*Math.PI/2+gateHalf+.18/RW,a1=(q+1)*Math.PI/2-gateHalf-.18/RW;
      const cnt=Math.max(4,Math.round((a1-a0)/stepAng));
      for(let k=0;k<=cnt;k++){
        const a=a0+(a1-a0)*(k/cnt),x=cx+Math.cos(a)*RW,y=cy+Math.sin(a)*RW;
        PZR.wall.push([x,y,a]);blk(x,y);
        // köşegen sızıntıyı kapat
        const tx=Math.floor(x),ty=Math.floor(y),ox=Math.cos(a)>0?-1:1,oy=Math.sin(a)>0?-1:1;
        for(const [ax,ay] of [[tx+ox,ty],[tx,ty+oy]]){const ii=ay*MW+ax;if(solid[ii]===0&&ground[ii]!==1&&ground[ii]!==3&&Math.hypot(ax+.5-x,ay+.5-y)<.88)solid[ii]=7;}}}
    for(const tw of PZR.towers){const x=cx+Math.cos(tw.a)*RW,y=cy+Math.sin(tw.a)*RW;for(let dy=-1;dy<=1;dy++)for(let dx=-1;dx<=1;dx++)if(Math.hypot(dx,dy)<=1.15)blk(x+dx,y+dy);}}}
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
let _PZWM=null;
function pzWallMats(){if(_PZWM)return _PZWM;
  const S=512,c=document.createElement('canvas'),n=document.createElement('canvas');c.width=c.height=n.width=n.height=S;
  const g=c.getContext('2d'),ng=n.getContext('2d'),rr=mulberry(1453);
  // 1) Selçuklu / İpek Yolu Almaşık (Ablaq) Krem Traverten + Kızıl Tuğla Kuşaklı HD Pazar Sur Dokusu
  g.fillStyle='#3b2d22';g.fillRect(0,0,S,S);ng.fillStyle='#5c5cff';ng.fillRect(0,0,S,S);
  const rows=12,rh=S/rows;
  for(let r=0;r<rows;r++){
    const brick=(r===2||r===5||r===8||r===9); // kızıl pişmiş tuğla şerit kuşakları
    const frieze=(r===1);                     // üstte oymalı geometrik Selçuklu bordür kuşağı
    let x=-(r%2)*(brick?16:34);
    while(x<S){
      const bw=frieze?32:(brick?(28+rr()*14):(62+rr()*38)),y=r*rh;
      if(frieze){
        g.fillStyle='#c9b086';g.fillRect(x+1,y+2,bw-2,rh-4);
        g.fillStyle='#6b492c';g.beginPath();g.moveTo(x+bw/2,y+5);g.lineTo(x+bw-5,y+rh/2);g.lineTo(x+bw/2,y+rh-5);g.lineTo(x+5,y+rh/2);g.closePath();g.fill();
        g.fillStyle='#e8c468';g.beginPath();g.moveTo(x+bw/2,y+11);g.lineTo(x+bw-11,y+rh/2);g.lineTo(x+bw/2,y+rh-11);g.lineTo(x+11,y+rh/2);g.closePath();g.fill();
        ng.fillStyle='#8080ff';ng.fillRect(x+2,y+2,bw-4,rh-4);ng.fillStyle='#a898ff';ng.fillRect(x+8,y+8,bw-16,rh-16);
      }else if(brick){
        const rv=146+rr()*34|0,gv=72+rr()*22|0,bv=50+rr()*16|0;
        g.fillStyle=`rgb(${rv},${gv},${bv})`;g.fillRect(x+2,y+2,bw-4,rh-4);
        const gr=g.createLinearGradient(x,y,x,y+rh);gr.addColorStop(0,'rgba(255,220,185,.18)');gr.addColorStop(1,'rgba(25,10,5,.26)');
        g.fillStyle=gr;g.fillRect(x+2,y+2,bw-4,rh-4);
        ng.fillStyle='#8080ff';ng.fillRect(x+3,y+3,bw-6,rh-6);
        ng.fillStyle='#80b8ff';ng.fillRect(x+2,y+2,bw-4,2);ng.fillStyle='#8048ff';ng.fillRect(x+2,y+rh-4,bw-4,2);
      }else{
        const v=192+rr()*32|0,w=16+rr()*12|0;
        g.fillStyle=`rgb(${Math.min(242,v+w)},${Math.min(226,v+w*.4|0)},${v-24})`;g.fillRect(x+2,y+2,bw-4,rh-4);
        const gr=g.createLinearGradient(x,y,x,y+rh);gr.addColorStop(0,'rgba(255,250,235,.22)');gr.addColorStop(.55,'rgba(0,0,0,0)');gr.addColorStop(1,'rgba(42,30,18,.22)');
        g.fillStyle=gr;g.fillRect(x+2,y+2,bw-4,rh-4);
        for(let k=0;k<6;k++){g.fillStyle=`rgba(${rr()<.5?72:250},${rr()<.5?56:240},${rr()<.5?38:215},.11)`;g.fillRect(x+4+rr()*(bw-10),y+4+rr()*(rh-8),5+rr()*14,2+rr()*4);}
        ng.fillStyle='#8080ff';ng.fillRect(x+4,y+4,bw-8,rh-8);
        ng.fillStyle='#80bfff';ng.fillRect(x+3,y+2,bw-6,3);ng.fillStyle='#8040ff';ng.fillRect(x+3,y+rh-5,bw-6,3);
        ng.fillStyle='#b880ff';ng.fillRect(x+2,y+3,3,rh-6);ng.fillStyle='#4880ff';ng.fillRect(x+bw-5,y+3,3,rh-6);
      }
      x+=bw;
    }
  }
  // Alt etek hafif sıcak toprak gölgesi + üst altın kontur çizgisi
  const bg=g.createLinearGradient(0,S*.82,0,S);bg.addColorStop(0,'rgba(46,32,20,0)');bg.addColorStop(1,'rgba(42,28,18,.38)');g.fillStyle=bg;g.fillRect(0,S*.82,S,S*.18);
  g.fillStyle='#cfa34d';g.fillRect(0,rh-2,S,3);g.fillRect(0,rh*2-1,S,3);
  const wMap=new THREE.CanvasTexture(c);wMap.colorSpace=THREE.SRGBColorSpace;wMap.wrapS=wMap.wrapT=THREE.RepeatWrapping;wMap.repeat.set(1.2,1);wMap.anisotropy=16;
  const wNrm=new THREE.CanvasTexture(n);wNrm.wrapS=wNrm.wrapT=THREE.RepeatWrapping;wNrm.repeat.set(1.2,1);wNrm.anisotropy=16;
  // 2) Koyu Bazalt Kesme Taş Kaide ve Sütun Dokusu
  const pc=document.createElement('canvas');pc.width=pc.height=256;const pg=pc.getContext('2d');
  pg.fillStyle='#2a2420';pg.fillRect(0,0,256,256);
  for(let r=0;r<4;r++)for(let k=0;k<4;k++){const ox=(r%2)*32,bx=(k*64+ox)%256,by=r*64,v=74+rr()*26|0;
    pg.fillStyle=`rgb(${v+8},${v+3},${v-4})`;pg.fillRect(bx+3,by+3,58,58);
    pg.strokeStyle='rgba(255,235,200,.14)';pg.strokeRect(bx+4,by+4,56,56);}
  const pMap=new THREE.CanvasTexture(pc);pMap.colorSpace=THREE.SRGBColorSpace;pMap.wrapS=pMap.wrapT=THREE.RepeatWrapping;pMap.repeat.set(1.5,1);pMap.anisotropy=16;
  // 3) Sırlı Kızıl-Bordo İmparatorluk Kiremit Çatı Dokusu + Normal Haritası
  const rc=document.createElement('canvas'),rn=document.createElement('canvas');rc.width=rc.height=rn.width=rn.height=S;
  const rg=rc.getContext('2d'),rng2=rn.getContext('2d');
  rg.fillStyle='#3b100c';rg.fillRect(0,0,S,S);rng2.fillStyle='#8080ff';rng2.fillRect(0,0,S,S);
  const tw=32,th=32;
  for(let y=0;y<S;y+=th)for(let x=0;x<S;x+=tw){const ox=((y/th)&1)?tw/2:0,xx=(x+ox)%S;
    const gr=rg.createLinearGradient(xx,y,xx+tw,y);gr.addColorStop(0,'#4e1410');gr.addColorStop(.42,'#a83226');gr.addColorStop(.65,'#86231a');gr.addColorStop(1,'#3a0e0a');
    rg.fillStyle=gr;rg.beginPath();rg.moveTo(xx+1,y+th);rg.lineTo(xx+1,y+5);rg.quadraticCurveTo(xx+tw/2,y-2,xx+tw-1,y+5);rg.lineTo(xx+tw-1,y+th);rg.fill();
    rg.fillStyle='rgba(0,0,0,.44)';rg.fillRect(xx,y+th-5,tw,5);rg.fillStyle='rgba(255,215,175,.18)';rg.fillRect(xx+8,y+4,12,3);
    rng2.fillStyle='#9c88ff';rng2.fillRect(xx+2,y+3,tw/2-2,th-6);rng2.fillStyle='#6488ff';rng2.fillRect(xx+tw/2,y+3,tw/2-2,th-6);rng2.fillStyle='#8048ff';rng2.fillRect(xx,y+th-5,tw,5);}
  const rMap=new THREE.CanvasTexture(rc);rMap.colorSpace=THREE.SRGBColorSpace;rMap.wrapS=rMap.wrapT=THREE.RepeatWrapping;rMap.repeat.set(3,2);rMap.anisotropy=16;
  const rNrm=new THREE.CanvasTexture(rn);rNrm.wrapS=rNrm.wrapT=THREE.RepeatWrapping;rNrm.repeat.set(3,2);rNrm.anisotropy=16;
  const env=typeof ENVMAP!=='undefined'?ENVMAP:null;
  const pWall=new THREE.MeshStandardMaterial({map:wMap,normalMap:wNrm,normalScale:new THREE.Vector2(1.05,1.05),color:0xf6ead6,roughness:.76,metalness:.05,envMap:env,envMapIntensity:.62});
  const pPlinth=new THREE.MeshStandardMaterial({map:pMap,color:0x9c8e7c,roughness:.84,metalness:.06,envMap:env,envMapIntensity:.48});
  const pRoof=new THREE.MeshStandardMaterial({map:rMap,normalMap:rNrm,normalScale:new THREE.Vector2(1.0,1.0),color:0xf0d6cc,roughness:.44,metalness:.18,envMap:env,envMapIntensity:1.0});
  const pWood=new THREE.MeshStandardMaterial({color:0x4a2c18,roughness:.78,metalness:.06,envMap:env,envMapIntensity:.4});
  const pRed=new THREE.MeshStandardMaterial({color:0x8e2018,roughness:.54,metalness:.10,envMap:env,envMapIntensity:.62});
  const pGold=new THREE.MeshStandardMaterial({color:0xe8be5a,emissive:0x4a2e08,emissiveIntensity:.42,metalness:.85,roughness:.22,envMap:env,envMapIntensity:1.35});
  const pGlow=new THREE.MeshStandardMaterial({color:0xffdca0,emissive:0xffa038,emissiveIntensity:1.15,roughness:.35});
  return _PZWM={pWall,pPlinth,pRoof,pWood,pRed,pGold,pGlow};}
function pzBuild(){if(PZ.built||!SC||!PZR.ok)return;PZ.built=1;const cx=PZR.x,cy=PZR.y,r=PZR.r;
  const PM=pzWallMats();
  // köşk: sekizgen taş kaide, 8 kırmızı direk, iki kat kiremit çatı, altın tepe
  const K=gtKosk();K.position.set(cx,hAt(cx,cy),cy);K.scale.setScalar(1.7);SC.add(K);if(typeof pfRegGroup==='function')pfRegGroup(K,12);
  for(const p of PZR.pav){const k2=gtKosk();k2.scale.setScalar(.85);k2.position.set(p.x,hAt(p.x,p.y),p.y);SC.add(k2);if(typeof pfRegGroup==='function')pfRegGroup(k2,8);}LIGHTSRC.push({x:cx,y:hAt(cx,cy)+3,z:cy,c:0xff8a3a,i:2,night:1});
  const COLS=['#b8302a','#2a6a9a','#6a3a8a','#2a7a5a','#c87a1a','#8a2a4a','#3a5a8a','#a8402a','#2a8a8a','#7a5a1a'];
  PZR.stalls.forEach((s,k)=>{const m=pzStallMesh(COLS[k]);m.position.set(s.x,hAt(s.x,s.y),s.y);m.rotation.y=-s.a+Math.PI;SC.add(m);if(typeof pfRegGroup==='function')pfRegGroup(m,5);if(k%3===0)LIGHTSRC.push({x:s.x,y:hAt(s.x,s.y)+2,z:s.y,c:0xff7a3a,i:1,night:1});});
  // ---- Büyük Pazar İmparatorluk Kervansaray Surları (almaşık traverten-tuğla gövde, payanda sütunlar, kızıl kiremitli sundurma çatı, altın mahya & fenerler)
  {const RW=r+.6;
    const baseG=new THREE.BoxGeometry(1.12,.76,1.18);baseG.translate(0,.22,0);
    const blkG=new THREE.BoxGeometry(.76,2.85,1.14);blkG.translate(0,1.95,0);
    const cornG=new THREE.BoxGeometry(1.06,.18,1.18);cornG.translate(0,3.44,0);
    // İki yana eğimli kızıl kiremitli duvar üstü çatı + altın mahya kirişi
    const eaveLG=new THREE.BoxGeometry(.78,.14,1.18);eaveLG.rotateZ(.42);eaveLG.translate(-.32,3.66,0);
    const eaveRG=new THREE.BoxGeometry(.78,.14,1.18);eaveRG.rotateZ(-.42);eaveRG.translate(.32,3.66,0);
    const ridgeG=new THREE.BoxGeometry(.16,.16,1.18);ridgeG.translate(0,3.84,0);
    // Her 3 blokta bir çıkıntılı taş payanda sütunu + üstünde altın küre alemi
    const pilG=new THREE.BoxGeometry(1.04,3.15,.34);pilG.translate(0,1.88,0);
    const finG=new THREE.SphereGeometry(.14,10,8);finG.translate(0,4.06,0);
    const lanG=new THREE.CylinderGeometry(.11,.10,.30,8);lanG.translate(-.68,2.92,0);
    const L=PZR.wall,nP=Math.ceil(L.length/3)+1,nL=Math.ceil(L.length/6)+1;
    const Bs=new THREE.InstancedMesh(baseG,PM.pPlinth,L.length);
    const Bk=new THREE.InstancedMesh(blkG,PM.pWall,L.length);
    const Cn=new THREE.InstancedMesh(cornG,PM.pWood,L.length);
    const El=new THREE.InstancedMesh(eaveLG,PM.pRoof,L.length);
    const Er=new THREE.InstancedMesh(eaveRG,PM.pRoof,L.length);
    const Rg=new THREE.InstancedMesh(ridgeG,PM.pGold,L.length);
    const Pl=new THREE.InstancedMesh(pilG,PM.pPlinth,nP);
    const Fn=new THREE.InstancedMesh(finG,PM.pGold,nP);
    const Ln=new THREE.InstancedMesh(lanG,PM.pGlow,nL);
    const m4=new THREE.Matrix4(),q=new THREE.Quaternion(),e=new THREE.Euler(),p=new THREE.Vector3(),sc=new THREE.Vector3(1,1,1);
    let pi=0,li=0;
    const hCenter=hAt(cx,cy);
    L.forEach(([x,y,a],i)=>{
      q.setFromEuler(e.set(0,-a,0));const hy=hAt(x,y)*.65+hCenter*.35;p.set(x,hy-.35,y);m4.compose(p,q,sc);
      Bs.setMatrixAt(i,m4);Bk.setMatrixAt(i,m4);Cn.setMatrixAt(i,m4);El.setMatrixAt(i,m4);Er.setMatrixAt(i,m4);Rg.setMatrixAt(i,m4);
      if(i%3===0&&pi<nP){Pl.setMatrixAt(pi,m4);Fn.setMatrixAt(pi,m4);pi++;}
      if(i%6===3&&li<nL){Ln.setMatrixAt(li++,m4);}
    });
    Pl.count=Fn.count=pi;Ln.count=li;
    for(const I of [Bs,Bk,Cn,El,Er,Rg,Pl,Fn,Ln]){I.castShadow=I!==Ln;I.receiveShadow=true;I.computeBoundingSphere();if(typeof PROPS!=='undefined')PROPS.push(I);SC.add(I);}
    // 8 sekizgen kapı köşk burcu + 4 köşe çifte çatılı kervansaray kulesi
    for(const tw of (PZR.towers||[])){const a=tw.a,x=cx+Math.cos(a)*RW,y=cy+Math.sin(a)*RW,G=new THREE.Group(),hy=hAt(x,y)*.7+hCenter*.3;
      G.position.set(x,hy-.35,y);
      const R1=tw.gate?1.24:1.48,R2=tw.gate?1.42:1.68,H1=tw.gate?3.9:4.5;
      // Sekizgen bazalt kaide + almaşık taş gövde + ahşap balkon kornişi
      const b0=new THREE.Mesh(new THREE.CylinderGeometry(R2+.12,R2+.22,.78,8),PM.pPlinth);b0.position.y=.39;b0.castShadow=b0.receiveShadow=true;G.add(b0);
      const t=new THREE.Mesh(new THREE.CylinderGeometry(R1,R2,H1,8),PM.pWall);t.position.y=H1/2+.32;t.castShadow=t.receiveShadow=true;G.add(t);
      const mid=new THREE.Mesh(new THREE.CylinderGeometry(R1+.16,R1+.18,.18,8),PM.pGold);mid.position.y=H1*.54;G.add(mid);
      const tc=new THREE.Mesh(new THREE.CylinderGeometry(R2+.22,R1+.08,.28,8),PM.pWood);tc.position.y=H1+.38;tc.castShadow=true;G.add(tc);
      // Üst kızıl sütunlu fener köşkü + parlayan çekirdek + çifte kızıl kiremitli kervansaray çatısı
      for(let j=0;j<8;j++){const b=j/8*TAU,col=new THREE.Mesh(new THREE.CylinderGeometry(.075,.085,1.25,8),PM.pRed);
        col.position.set(Math.cos(b)*(R1-.04),H1+1.08,Math.sin(b)*(R1-.04));col.castShadow=true;G.add(col);}
      const lcore=new THREE.Mesh(new THREE.CylinderGeometry(R1*.36,R1*.36,.82,8),PM.pGlow);lcore.position.y=H1+1.05;G.add(lcore);
      const rf1=new THREE.Mesh(new THREE.ConeGeometry(R2+.62,.76,8),PM.pRoof);rf1.position.y=H1+1.82;rf1.castShadow=true;G.add(rf1);
      const trim1=new THREE.Mesh(new THREE.TorusGeometry(R2+.46,.05,6,8),PM.pGold);trim1.rotation.x=Math.PI/2;trim1.position.y=H1+1.46;G.add(trim1);
      const rf2=new THREE.Mesh(new THREE.ConeGeometry(R1+.22,1.28,8),PM.pRoof);rf2.position.y=H1+2.68;rf2.castShadow=true;G.add(rf2);
      const fg=new THREE.Mesh(new THREE.SphereGeometry(.15,10,8),PM.pGold);fg.position.y=H1+3.36;G.add(fg);
      const sp=new THREE.Mesh(new THREE.ConeGeometry(.07,.42,8),PM.pGold);sp.position.y=H1+3.64;G.add(sp);
      SC.add(G);if(typeof pfRegGroup==='function')pfRegGroup(G,6);
      if(!tw.gate)LIGHTSRC.push({x,y:hy+H1+1.1,z:y,c:0xffa042,i:1.35,night:1});}}
  // 4 ana yön PAZAR kapı takı (çift sekizgen köşk burçlarının tam ortasında, çakışmasız)
  for(const a of PZR.gates){const RW=r+.6,x=cx+Math.cos(a)*RW,y=cy+Math.sin(a)*RW;const G=gtPaifang(5.6,5.4,{txt:'PAZAR'});G.position.set(x,hAt(x,y)-.08,y);G.rotation.y=-a;SC.add(G);if(typeof pfRegGroup==='function')pfRegGroup(G,10);}
  // Büyük Pazar iç meydan sokak fenerleri
  if(typeof koyAddLampPosts==='function'&&typeof KOY!=='undefined'&&KOY.ready){
    const lp=[],lWall=[];
    for(let k=0;k<8;k++){const a=k/8*TAU+Math.PI/8,lx=cx+Math.cos(a)*16.5,lz=cy+Math.sin(a)*16.5,y0=hAt(lx,lz),ang=Math.atan2(cx-lx,cy-lz);
      lp.push({x:lx,z:lz,y0,r:ang});lWall.push({x:lx,z:lz,y:y0+2.05,r:ang,s:1});LIGHTSRC.push({x:lx,y:y0+2.5,z:lz,c:0xffa050,i:1.3,night:1});}
    koyAddLampPosts(lp);
    if(KOY.node&&KOY.node.Lantern_Wall)for(const m of koyInst(koyPrefab('Lantern_Wall'),lWall,{cast:true}))SC.add(m);}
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
