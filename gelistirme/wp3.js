// ================= WP3 v10.55: özgün 3B süslü silah ailesi (her silah ayrı tasarım + 3B simge + tam el tutuşu) =================
// Tüm silah aileleri (kılıç, büyük kılıç, pala, balta, teber, hançer, kama, yelpaze) dövme çelik doku, kan oluğu,
// altın/turkuaz/kızıl Göktürk rün kakması, kademeye ve eşyaya özel namlu/balçak/topuz biçimi ile üretilir.
// Her silahın kabza merkezi tam y=0'dadır (gripY:0) → karakterin avucuna kaymadan tam oturur.
// Envanter ve market simgeleri de doğrudan her eşyanın kendi 3B modelinden (ico3Obj) çizilir.
const WP3={tex:{},mat:{}};
function wp3Hash(s){let h=2166136261;s=String(s||'0');for(let i=0;i<s.length;i++){h^=s.charCodeAt(i);h=Math.imul(h,16777619);}return h>>>0;}
function wp3Mat(k,fn){let m=WP3.mat[k];if(!m)WP3.mat[k]=m=fn();return m;}
function wp3Theme(tier,id){
  const s=String(id||'').toLowerCase(),h=wp3Hash(s||('t'+tier));
  if(/fr_|ice|buz/.test(s)||tier===7)return {steel:'#cde8f8',dark:'#3a566e',inlay:'#9ef4ff',gold:'#dcebf5',gem:0x5ce8ff,gemEm:0x105878,wood:'#3a4654',lea:'#263442',h};
  if(/fi_|tp_|volk|erlik/.test(s)||tier===8)return {steel:'#3d353c',dark:'#1b141a',inlay:'#ff9b38',gold:'#f0b848',gem:0xff3a1c,gemEm:0x781004,wood:'#321c14',lea:'#2a120e',h};
  if(/sp_|poi/.test(s))return {steel:'#465a4e',dark:'#1a2620',inlay:'#68ff8a',gold:'#c9b25a',gem:0x38e86c,gemEm:0x0a5a24,wood:'#2a3222',lea:'#1e2a18',h};
  const S=['#c8cdd4','#d4d9e0','#e0d5be','#c6dfd6','#6e6a74','#b8aee0','#f0e2be','#cde8f8','#4c4654'];
  const D=['#4a5058','#464d56','#5a4e36','#38524a','#28242c','#3a2e52','#5e4a22','#385468','#201a24'];
  const I=['#c69e4a','#d6ad52','#e8c264','#72e8be','#ff8858','#c890ff','#ffe070','#9ef0ff','#ff8ad8'];
  const G=['#a88644','#b89448','#cfa44e','#d9b056','#e0b85c','#d6b4f0','#f0ca62','#d8ecf8','#f0a8d0'];
  const GM=[0xc8242e,0x2a9a5a,0x3a72ff,0x34d8a8,0xff6428,0x9e4aff,0xffc428,0x5ee6ff,0xff48a8];
  const GE=[0x580a0e,0x0a3e1c,0x0c2260,0x0c5240,0x681c04,0x340c68,0x684804,0x105874,0x681040];
  const ti=Math.max(0,Math.min(8,tier|0));
  return {steel:S[ti],dark:D[ti],inlay:I[ti],gold:G[ti],gem:GM[(ti+(h&1))%GM.length],gemEm:GE[(ti+(h&1))%GE.length],
    wood:ti>=6?'#422618':ti>=3?'#5c3820':'#704828',lea:ti>=5?'#241612':'#4e2a16',h};
}
function wp3BladeTex(tier,kind,seed){
  const th=wp3Theme(tier,seed),v=th.h%4,k='b|'+tier+'|'+kind+'|'+v+'|'+th.steel+'|'+th.inlay;
  if(WP3.tex[k])return WP3.tex[k];
  const W=64,H=256,c=document.createElement('canvas');c.width=W;c.height=H;const g=c.getContext('2d');
  const gr=g.createLinearGradient(0,0,W,0);
  gr.addColorStop(0,th.dark);gr.addColorStop(.14,th.steel);gr.addColorStop(.46,'#ffffff');gr.addColorStop(.54,th.steel);gr.addColorStop(.86,th.steel);gr.addColorStop(1,th.dark);
  g.fillStyle=gr;g.fillRect(0,0,W,H);
  // dövme çelik damarı
  let sd=(th.h^0x5a5a)&0x7fffffff;const rnd=()=>{sd=(sd*16807)%2147483647;return (sd-1)/2147483646;};
  for(let i=0;i<420;i++){g.fillStyle=`rgba(${rnd()<.5?'0,0,0':'255,255,255'},${rnd()*.065})`;g.fillRect(rnd()*W,rnd()*H,rnd()*10+2,1);}
  // kan oluğu (silah türüne ve varyanta göre)
  if(kind!=='axe'){
    const fy0=H*.08,fy1=H*.82,fw=v===1?.09:.14;
    const fg=g.createLinearGradient(W*(.5-fw),0,W*(.5+fw),0);fg.addColorStop(0,'#1b1f25');fg.addColorStop(.5,'#5a626c');fg.addColorStop(1,'#14181e');
    g.fillStyle=fg;g.beginPath();g.roundRect(W*(.5-fw*.5),fy0,W*fw,fy1-fy0,W*.06);g.fill();
    if(v===1){g.fillStyle=th.inlay;g.globalAlpha=.55;g.fillRect(W*.48,fy0+8,W*.04,fy1-fy0-16);g.globalAlpha=1;}
  }else{
    // balta/teber kenar bilenmiş parlak şerit
    const eg=g.createLinearGradient(0,0,W,0);eg.addColorStop(0,'rgba(255,255,255,.55)');eg.addColorStop(.22,'rgba(255,255,255,0)');eg.addColorStop(.78,'rgba(255,255,255,0)');eg.addColorStop(1,'rgba(255,255,255,.55)');
    g.fillStyle=eg;g.fillRect(0,0,W,H);
  }
  // altın / rün Göktürk kakması
  g.strokeStyle=th.inlay;g.lineWidth=1.5;g.shadowColor=th.inlay;g.shadowBlur=3;
  const cols=kind==='axe'?[W*.32,W*.68]:[W*.24,W*.76];
  for(const x of cols)for(let i=0;i<10;i++){const y=H*.14+i*H*.055;g.beginPath();const kk=(Math.floor(rnd()*5)+v)%5;
    if(kk===0){g.moveTo(x-4,y);g.lineTo(x,y+7);g.lineTo(x+4,y);}
    else if(kk===1){g.moveTo(x,y);g.lineTo(x,y+8);g.moveTo(x-4,y+2);g.lineTo(x+4,y+5);}
    else if(kk===2){g.moveTo(x-4,y+7);g.lineTo(x,y);g.lineTo(x+4,y+7);g.moveTo(x-2,y+4);g.lineTo(x+2,y+4);}
    else if(kk===3){g.arc(x,y+3.5,3,0,Math.PI*1.5);}
    else{g.moveTo(x-3.5,y);g.lineTo(x+3.5,y+7);g.moveTo(x+3.5,y);g.lineTo(x-3.5,y+7);}
    g.stroke();}
  g.shadowBlur=0;
  // kök süsü
  g.fillStyle=th.inlay;g.globalAlpha=.82;g.beginPath();g.moveTo(W*.16,H*.86);g.quadraticCurveTo(W*.5,H*.80,W*.84,H*.86);g.lineTo(W*.5,H*.97);g.closePath();g.fill();g.globalAlpha=1;
  const t=new THREE.CanvasTexture(c);t.colorSpace=THREE.SRGBColorSpace;t.anisotropy=4;return WP3.tex[k]=t;
}
function wp3GripTex(col){
  const k='gr|'+col;if(WP3.tex[k])return WP3.tex[k];
  const c=document.createElement('canvas');c.width=64;c.height=128;const g=c.getContext('2d');
  g.fillStyle=col||'#4e2a16';g.fillRect(0,0,64,128);
  for(let i=-4;i<12;i++){g.strokeStyle='rgba(12,6,3,.65)';g.lineWidth=3;g.beginPath();g.moveTo(0,i*14);g.lineTo(64,i*14+18);g.stroke();
    g.strokeStyle='rgba(255,215,150,.22)';g.lineWidth=1.2;g.beginPath();g.moveTo(0,i*14+5);g.lineTo(64,i*14+23);g.stroke();}
  const t=new THREE.CanvasTexture(c);t.colorSpace=THREE.SRGBColorSpace;t.wrapS=t.wrapT=THREE.RepeatWrapping;return WP3.tex[k]=t;
}
function wp3WoodTex(col){
  const k='wd|'+col;if(WP3.tex[k])return WP3.tex[k];
  const c=document.createElement('canvas');c.width=64;c.height=128;const g=c.getContext('2d');
  g.fillStyle=col||'#643d22';g.fillRect(0,0,64,128);
  for(let i=0;i<24;i++){g.fillStyle=i%2?'rgba(0,0,0,.16)':'rgba(255,210,160,.08)';g.fillRect(i*3,0,2,128);}
  for(let y=0;y<128;y+=16){g.fillStyle='rgba(0,0,0,.09)';g.fillRect(0,y,64,1);}
  const t=new THREE.CanvasTexture(c);t.colorSpace=THREE.SRGBColorSpace;t.wrapS=t.wrapT=THREE.RepeatWrapping;return WP3.tex[k]=t;
}
function wp3FanTex(tier,id){
  const th=wp3Theme(tier,id),v=th.h%4,k='fan|'+tier+'|'+v+'|'+th.inlay;if(WP3.tex[k])return WP3.tex[k];
  const c=document.createElement('canvas');c.width=128;c.height=128;const g=c.getContext('2d');
  const bg=g.createRadialGradient(64,110,12,64,110,108);bg.addColorStop(0,th.dark);bg.addColorStop(.55,th.steel);bg.addColorStop(1,th.inlay);
  g.fillStyle=bg;g.fillRect(0,0,128,128);
  g.strokeStyle=th.gold;g.lineWidth=3;g.beginPath();g.arc(64,110,96,Math.PI,0);g.stroke();
  g.strokeStyle=th.inlay;g.lineWidth=2;for(let i=0;i<7;i++){const a=Math.PI+i*Math.PI/6;g.beginPath();g.moveTo(64,110);g.lineTo(64+Math.cos(a)*100,110+Math.sin(a)*100);g.stroke();}
  const t=new THREE.CanvasTexture(c);t.colorSpace=THREE.SRGBColorSpace;return WP3.tex[k]=t;
}
function wp3Mats(tier,plus,kind,id){
  const th=wp3Theme(tier,id),env=typeof ENVMAP!=='undefined'?ENVMAP:null,p7=(plus|0)>=7?((plus|0)-6):0;
  const btex=wp3BladeTex(tier,kind,id);
  const blade=wp3Mat('bl|'+tier+'|'+p7+'|'+kind+'|'+(th.h%4)+'|'+th.steel,()=>new THREE.MeshStandardMaterial({
    map:btex,metalness:.92,roughness:.2,envMap:env,envMapIntensity:1.4,
    emissive:p7?new THREE.Color(th.inlay).multiplyScalar(p7*.08):new THREE.Color(0),emissiveMap:p7?btex:null}));
  const gold=wp3Mat('gd|'+th.gold,()=>new THREE.MeshStandardMaterial({color:th.gold,metalness:.94,roughness:.26,envMap:env,envMapIntensity:1.3}));
  const darkM=wp3Mat('dk|'+th.dark,()=>new THREE.MeshStandardMaterial({color:th.dark,metalness:.88,roughness:.36,envMap:env,envMapIntensity:1.1}));
  const gem=wp3Mat('gm|'+th.gem,()=>new THREE.MeshStandardMaterial({color:th.gem,emissive:th.gemEm,metalness:.18,roughness:.06,envMap:env,envMapIntensity:1.6}));
  const grip=wp3Mat('gp|'+th.lea,()=>new THREE.MeshStandardMaterial({map:wp3GripTex(th.lea),roughness:.84,metalness:.06}));
  const wood=wp3Mat('wd|'+th.wood,()=>new THREE.MeshStandardMaterial({map:wp3WoodTex(th.wood),roughness:.76,metalness:.08}));
  return {blade,gold,darkM,gem,grip,wood,th};
}
function wp3ExtrudeXY(key,pts,th,bev){
  return gk(key,()=>{
    const sh=new THREE.Shape();sh.moveTo(pts[0][0],pts[0][1]);
    for(let i=1;i<pts.length;i++){const p=pts[i];if(p.length===4)sh.quadraticCurveTo(p[0],p[1],p[2],p[3]);else sh.lineTo(p[0],p[1]);}
    sh.closePath();
    const g=new THREE.ExtrudeGeometry(sh,{depth:th,bevelEnabled:true,bevelThickness:th*(bev||.85),bevelSize:Math.max(.004,th*.75),bevelSegments:2,curveSegments:10});
    g.translate(0,0,-th/2);g.computeBoundingBox();const bb=g.boundingBox,dx=Math.max(.01,bb.max.x-bb.min.x),dy=Math.max(.01,bb.max.y-bb.min.y);
    const p=g.attributes.position,uv=g.attributes.uv;for(let i=0;i<p.count;i++)uv.setXY(i,(p.getX(i)-bb.min.x)/dx,(p.getY(i)-bb.min.y)/dy);
    g.computeVertexNormals();return g;
  });
}
function wp3Guard(G,M,gy,w,gv){
  const hub=new THREE.Mesh(gk('wp3hb',()=>new THREE.SphereGeometry(.042,12,8)),M.gold);hub.scale.set(1.35,.95,.72);hub.position.y=gy;G.add(hub);
  const gm=new THREE.Mesh(gk('wp3gm',()=>new THREE.OctahedronGeometry(.02,1)),M.gem);gm.position.set(0,gy,.032);G.add(gm);const gm2=gm.clone();gm2.position.z=-.032;G.add(gm2);
  if(gv===0){// lotus yapraklı balçak
    for(const s of [1,-1]){for(let k=0;k<3;k++){const pet=new THREE.Mesh(gk('wp3p'+k,()=>new THREE.TorusGeometry(.048-k*.009,.0085,6,12,Math.PI*1.1)),M.gold);pet.position.set(s*(.048+k*.026),gy+k*.012,0);pet.rotation.z=s>0?-.6-k*.25:Math.PI+.6+k*.25;G.add(pet);}
      const sp=new THREE.Mesh(gk('wp3sp',()=>new THREE.ConeGeometry(.011,.055,6)),M.gold);sp.position.set(s*w*.92,gy+.04,0);sp.rotation.z=-s*.9;G.add(sp);}
  }else if(gv===1){// yukarı kıvrık hilal balçak
    const arc=new THREE.Mesh(gk('wp3cr',()=>new THREE.TorusGeometry(.11,.015,8,20,Math.PI)),M.gold);arc.rotation.z=Math.PI;arc.position.y=gy+.075;arc.scale.set(w/.12,.75,1);G.add(arc);
    for(const s of [1,-1]){const kn=new THREE.Mesh(gk('wp3kn',()=>new THREE.SphereGeometry(.022,10,8)),M.gold);kn.position.set(s*w*.92,gy+.075,0);G.add(kn);}
  }else if(gv===2){// kanatlı ejder balçak
    const wingG=wp3ExtrudeXY('wp3wg',[[0,-.01],[.05,-.02],[.14,.05],[.11,.02],[.12,.08],[.07,.03],[.04,.06],[0,.03]],.01,.5);
    for(const s of [1,-1]){const wg=new THREE.Mesh(wingG,s>0?M.gold:M.gold);wg.position.set(0,gy,0);wg.scale.set(s*(w/.13),1,1);G.add(wg);}
  }else if(gv===3){// düz Türk/Selçuklu çapraz balçak + uç topuzları
    const bar=new THREE.Mesh(gk('wp3br',()=>new THREE.CylinderGeometry(.014,.014,1,8)),M.gold);bar.rotation.z=Math.PI/2;bar.scale.set(1,w*2,1);bar.position.y=gy;G.add(bar);
    for(const s of [1,-1]){const end=new THREE.Mesh(gk('wp3en',()=>new THREE.OctahedronGeometry(.024,0)),M.gold);end.position.set(s*w,gy,0);G.add(end);
      const rg=new THREE.Mesh(gk('wp3sr',()=>new THREE.TorusGeometry(.03,.006,6,14)),M.darkM);rg.position.set(s*w*.45,gy+.028,0);G.add(rg);}
  }else{// güneş diski / halka balçak
    const dc=new THREE.Mesh(gk('wp3dc',()=>new THREE.CylinderGeometry(.075,.075,.02,16)),M.gold);dc.position.y=gy+.005;dc.scale.set(w/.085,1,.55);G.add(dc);
    const rr=new THREE.Mesh(gk('wp3dr',()=>new THREE.TorusGeometry(.08,.009,6,18)),M.darkM);rr.rotation.x=Math.PI/2;rr.position.y=gy+.005;rr.scale.set(w/.085,.55,1);G.add(rr);
  }
}
function wp3GripPommel(G,M,yTop,gl,pv){
  // Kabza tam y=0 civarında konumlanır (avuca tam oturur)
  const yBot=yTop-gl;
  const grip=new THREE.Mesh(gk('wp3gp_'+Math.round(gl*100),()=>new THREE.CylinderGeometry(.019,.022,gl,10)),M.grip);
  grip.position.y=(yTop+yBot)/2;G.add(grip);
  const ferG=gk('wp3fr',()=>new THREE.CylinderGeometry(.025,.025,.022,10));
  for(const y of [yTop-.01,yBot+.01]){const f=new THREE.Mesh(ferG,M.gold);f.position.y=y;G.add(f);}
  const py=yBot-.025;
  if(pv===0){const pm=new THREE.Mesh(gk('wp3p0',()=>new THREE.SphereGeometry(.028,10,8)),M.gold);pm.position.y=py;G.add(pm);
    const rg=new THREE.Mesh(gk('wp3p0r',()=>new THREE.TorusGeometry(.028,.0065,6,14)),M.gold);rg.position.y=py-.042;G.add(rg);}
  else if(pv===1){const pm=new THREE.Mesh(gk('wp3p1',()=>new THREE.OctahedronGeometry(.032,0)),M.gold);pm.position.y=py;G.add(pm);
    const gm=new THREE.Mesh(gk('wp3p1g',()=>new THREE.OctahedronGeometry(.016,0)),M.gem);gm.position.y=py-.025;G.add(gm);}
  else if(pv===2){const cr=new THREE.Mesh(gk('wp3p2',()=>new THREE.TorusGeometry(.028,.009,6,14,Math.PI*1.3)),M.gold);cr.rotation.z=-.65;cr.position.y=py-.01;G.add(cr);}
  else{const sp=new THREE.Mesh(gk('wp3p3',()=>new THREE.ConeGeometry(.026,.065,8)),M.gold);sp.rotation.x=Math.PI;sp.position.y=py-.015;G.add(sp);}
}
function wp3SwordModel(tier,plus,isBig,id){
  const G=new THREE.Group(),M=wp3Mats(tier,plus,'sword',id),h=M.th.h;
  const L=isBig?1.38:1.04,Wd=isBig?.074:.050,th=.012,gl=isBig?.34:.22,gy=isBig?.13:.09;
  const sv=h%(isBig?5:6),gv=(h>>3)%5,pv=(h>>6)%4;
  // Farklı namlu profilleri
  let pts;
  if(sv===0){// klasik çift ağızlı Göktürk kılıcı
    pts=[[-Wd,0],[-Wd*.92,L*.78],[-Wd*.72,L*.93,0,L],[Wd*.72,L*.93,Wd*.92,L*.78],[Wd,0]];
  }else if(sv===1){// dalgalı alev (flamberge) namlu
    pts=[[-Wd,0]];for(let k=1;k<=7;k++){const y=L*k/8,d=(k%2?1:-1)*Wd*.22;pts.push([-Wd*(1-k*.03)+d,y]);}
    pts.push([0,L]);for(let k=7;k>=1;k--){const y=L*k/8,d=(k%2?1:-1)*Wd*.22;pts.push([Wd*(1-k*.03)+d,y]);}pts.push([Wd,0]);
  }else if(sv===2){// geniş hilal / palamsı geniş ağız
    pts=[[-Wd*.85,0],[-Wd*.88,L*.65],[-Wd*.65,L*.90,Wd*.15,L],[Wd*1.35,L*.82,Wd*1.25,L*.52],[Wd*1.05,L*.22,Wd*.85,0]];
  }else if(sv===3){// tırtıklı ejder sırtlı ağır namlu
    pts=[[-Wd,0],[-Wd*.95,L*.3],[-Wd*1.28,L*.34],[-Wd*.92,L*.42],[-Wd*1.22,L*.66],[-Wd*.85,L*.74],[0,L],[Wd*.95,L*.80],[Wd*1.02,L*.24],[Wd,0]];
  }else if(sv===4){// oyuklu / çift kanatlı cellat-büyük kılıç
    pts=[[-Wd*1.12,0],[-Wd*.85,L*.16],[-Wd*1.18,L*.24],[-Wd*1.05,L*.78],[-Wd*.5,L*.94,0,L],[Wd*.5,L*.94,Wd*1.05,L*.78],[Wd*1.18,L*.24],[Wd*.85,L*.16],[Wd*1.12,0]];
  }else{// ince uzun imparator meçi + elmas uç
    pts=[[-Wd*.82,0],[-Wd*.74,L*.72],[-Wd*.92,L*.80],[0,L],[Wd*.92,L*.80],[Wd*.74,L*.72],[Wd*.82,0]];
  }
  const bm=new THREE.Mesh(wp3ExtrudeXY('w3s_'+(isBig?'B':'S')+sv,pts,th,.85),M.blade);bm.position.y=gy+.03;G.add(bm);
  const rc=new THREE.Mesh(gk('w3rc_'+(isBig?'B':'S'),()=>new THREE.CylinderGeometry(Wd*.75,Wd*.95,.048,6)),M.gold);rc.scale.z=.36;rc.position.y=gy+.035;G.add(rc);
  wp3Guard(G,M,gy,isBig?.175:.135,gv);
  wp3GripPommel(G,M,gy-.01,gl,pv);
  G.traverse(o=>{if(o.isMesh)o.castShadow=true;});
  const tip=new THREE.Object3D(),base=new THREE.Object3D();tip.position.y=gy+L+.02;base.position.y=gy+.12;G.add(tip,base);
  G.userData={tip,base,wp3:1,gripY:0};return G;
}
function wp3SaberModel(tier,plus,id){
  const G=new THREE.Group(),M=wp3Mats(tier,plus,'sword',id),h=M.th.h;
  const L=1.06,gy=.09,gl=.22,sv=h%4,gv=(h>>2)%4,pv=(h>>5)%4;
  let pts;
  if(sv===0){// Türk kılıcı (yalmanlı kıvrık namlu)
    pts=[[-.040,0],[-.042,.38],[-.018,.68],[.042,.92],[.135,L],[.105,.96],[.085,.82],[.095,.72],[.072,.52],[.046,.24],[.042,0]];
  }else if(sv===1){// Yatağan (ters kıvrımlı S-ağız)
    pts=[[-.036,0],[-.052,.32],[-.035,.68],[.025,.92],[.09,L],[.075,.88],[.042,.66],[.062,.36],[.040,0]];
  }else if(sv===2){// Geniş Bozkır Palası
    pts=[[-.044,0],[-.046,.42],[-.012,.76],[.06,.98],[.15,L],[.13,.86],[.12,.68],[.085,.42],[.052,.18],[.046,0]];
  }else{// Hilal Kurt Palası (çentikli sırt)
    pts=[[-.040,0],[-.044,.45],[-.068,.52],[-.032,.60],[.025,.88],[.12,L],[.11,.84],[.09,.62],[.065,.32],[.044,0]];
  }
  const bm=new THREE.Mesh(wp3ExtrudeXY('w3sb_'+sv,pts,.011,.8),M.blade);bm.position.y=gy+.02;G.add(bm);
  const rc=new THREE.Mesh(gk('w3sbrc',()=>new THREE.CylinderGeometry(.038,.044,.042,6)),M.gold);rc.scale.z=.38;rc.position.y=gy+.025;G.add(rc);
  wp3Guard(G,M,gy,.125,gv===0?1:gv);
  wp3GripPommel(G,M,gy-.01,gl,pv);
  G.traverse(o=>{if(o.isMesh)o.castShadow=true;});
  const tip=new THREE.Object3D(),base=new THREE.Object3D();tip.position.set(.10,gy+L,0);base.position.y=gy+.12;G.add(tip,base);
  G.userData={tip,base,wp3:1,gripY:0};return G;
}
function wp3AxeModel(tier,plus,isBig,id){
  // Tam avuca oturan (gripY:0) dövme çelik süslü Balta (1H) ve Teber (2H)!
  const G=new THREE.Group(),M=wp3Mats(tier,plus,'axe',id),h=M.th.h;
  const sv=h%(isBig?5:4),pv=(h>>4)%4;
  const yBot=isBig?-.36:-.22,yTop=isBig?1.12:.76,H=yTop-yBot;
  // Ahşap/çelik gövdeli sap + tam y=0 merkezli deri kavrama kabzası!
  const shaft=new THREE.Mesh(gk('w3sh_'+(isBig?'B':'S'),()=>new THREE.CylinderGeometry(.020,.024,H,10)),M.wood);
  shaft.position.y=(yBot+yTop)/2;G.add(shaft);
  const gl=isBig?.44:.26;
  const grip=new THREE.Mesh(gk('w3agp_'+(isBig?'B':'S'),()=>new THREE.CylinderGeometry(.025,.026,gl,10)),M.grip);
  grip.position.y=0;G.add(grip);
  const bandG=gk('w3abd',()=>new THREE.CylinderGeometry(.028,.028,.026,10));
  for(const by of [-gl*.5,gl*.5,yTop-.34,yTop-.04]){const b=new THREE.Mesh(bandG,M.gold);b.position.y=by;G.add(b);}
  // Alt topuz / karşı denge dikeni
  const butt=new THREE.Mesh(gk('w3abt',()=>new THREE.ConeGeometry(.026,.09,8)),M.gold);butt.rotation.x=Math.PI;butt.position.y=yBot-.04;G.add(butt);
  // Üst mızrak/süngü ucu
  const spH=isBig?.24:.15;
  const spear=new THREE.Mesh(gk('w3asp_'+(isBig?'B':'S'),()=>new THREE.ConeGeometry(.028,spH,4)),M.blade);spear.position.y=yTop+spH*.48;G.add(spear);
  // Balta / Teber başlığı (oymalı ve pahlı dövme çelik)
  const hy=isBig?.88:.60,sc=isBig?1.18:.92;
  const collar=new THREE.Mesh(gk('w3acl',()=>new THREE.BoxGeometry(.075,.14,.055)),M.gold);collar.position.y=hy;G.add(collar);
  const gm=new THREE.Mesh(gk('w3agm',()=>new THREE.OctahedronGeometry(.024,1)),M.gem);gm.position.set(0,hy,.034);G.add(gm);const gm2=gm.clone();gm2.position.z=-.034;G.add(gm2);
  const addHead=(sgn)=>{
    let pts;
    if(sv===0){// Klasik Türk hilal / sakallı teber-balta
      pts=[[0,-.07],[.07,-.06],[.17,-.17],[.27,-.14,.30,0],[.29,.12,.21,.18],[.10,.08],[0,.07]];
    }else if(sv===1){// Çift çıkıntılı ejder kanatlı balta
      pts=[[0,-.06],[.08,-.08],[.20,-.20],[.28,-.09],[.23,-.02],[.31,.06],[.26,.19],[.13,.13],[0,.07]];
    }else if(sv===2){// Geniş hilal ay-teber (kıvrık uçlu)
      pts=[[0,-.05],[.09,-.06],[.24,-.22],[.31,-.12,.32,0],[.31,.13,.24,.22],[.09,.06],[0,.05]];
    }else if(sv===3){// Ağır kasap / yarımay satır-teber
      pts=[[0,-.08],[.10,-.11],[.26,-.15],[.30,0],[.25,.16],[.12,.14],[0,.06]];
    }else{// Yıldırım / çatal uçlu imparator teberi
      pts=[[0,-.06],[.08,-.07],[.22,-.18],[.29,-.12],[.24,0],[.30,.12],[.21,.20],[.09,.08],[0,.06]];
    }
    const endPt=p=>p.length===4?[p[2],p[3]]:[p[0],p[1]];
    let scaled;
    if(sgn>0){scaled=pts.map(p=>p.length===4?[p[0]*sc,p[1]*sc,p[2]*sc,p[3]*sc]:[p[0]*sc,p[1]*sc]);}
    else{const eN=endPt(pts[pts.length-1]);scaled=[[-eN[0]*sc,eN[1]*sc]];
      for(let i=pts.length-1;i>=1;i--){const pr=endPt(pts[i-1]),cur=pts[i];
        if(cur.length===4)scaled.push([-cur[0]*sc,cur[1]*sc,-pr[0]*sc,pr[1]*sc]);else scaled.push([-pr[0]*sc,pr[1]*sc]);}}
    const hm=new THREE.Mesh(wp3ExtrudeXY('w3ax_'+(isBig?'B':'S')+sv+'_'+(sgn>0?'R':'L'),scaled,.015,.85),M.blade);
    hm.position.y=hy;G.add(hm);
    // Altın oymalı kenar bağı
    const trim=new THREE.Mesh(gk('w3atr',()=>new THREE.TorusGeometry(.036,.007,6,12)),M.gold);trim.position.set(sgn*.06*sc,hy,0);G.add(trim);
  };
  addHead(1);
  if(isBig){addHead(-1);}
  else{// Tek elli baltada arka zırh delici mahmuz
    const pk=new THREE.Mesh(gk('w3apk',()=>new THREE.ConeGeometry(.024,.16,6)),M.darkM);pk.rotation.z=Math.PI/2;pk.position.set(-.10*sc,hy+.02,0);G.add(pk);
    const pr=new THREE.Mesh(gk('w3apr',()=>new THREE.CylinderGeometry(.026,.026,.03,8)),M.gold);pr.rotation.z=Math.PI/2;pr.position.set(-.045*sc,hy+.02,0);G.add(pr);
  }
  G.traverse(o=>{if(o.isMesh)o.castShadow=true;});
  const tip=new THREE.Object3D(),base=new THREE.Object3D();tip.position.y=yTop+spH;base.position.y=hy-.20*sc;G.add(tip,base);
  G.userData={tip,base,wp3:1,gripY:0};return G;
}
function wp3DaggerModel(tier,plus,isBig,id){
  const G=new THREE.Group(),M=wp3Mats(tier,plus,'sword',id),h=M.th.h;
  const L=isBig?.66:.52,Wd=isBig?.044:.036,gy=.06,gl=.17,sv=h%4,gv=(h>>2)%4,pv=(h>>5)%4;
  let pts;
  if(sv===0)pts=[[-Wd,0],[-Wd*.9,L*.65],[0,L],[Wd*.9,L*.65],[Wd,0]];
  else if(sv===1)pts=[[-Wd*.8,0],[-Wd*.95,L*.35],[-Wd*.5,L*.75],[Wd*.55,L],[Wd*1.05,L*.62],[Wd*.85,L*.25],[Wd*.8,0]];
  else if(sv===2)pts=[[-Wd,0],[-Wd*.85,L*.5],[-Wd*1.15,L*.62],[0,L],[Wd*1.15,L*.62],[Wd*.85,L*.5],[Wd,0]];
  else pts=[[-Wd*.9,0],[-Wd*.7,L*.4],[-Wd*1.1,L*.55],[-Wd*.6,L*.75],[0,L],[Wd*.95,L*.70],[Wd*.9,0]];
  const bm=new THREE.Mesh(wp3ExtrudeXY('w3dg_'+(isBig?'G':'D')+sv,pts,.009,.8),M.blade);bm.position.y=gy+.015;G.add(bm);
  wp3Guard(G,M,gy,isBig?.095:.082,gv);
  wp3GripPommel(G,M,gy-.01,gl,pv);
  G.traverse(o=>{if(o.isMesh)o.castShadow=true;});
  const tip=new THREE.Object3D(),base=new THREE.Object3D();tip.position.y=gy+L+.02;base.position.y=gy+.08;G.add(tip,base);
  G.userData={tip,base,wp3:1,gripY:0};return G;
}
function wp3FanModel(tier,plus,id){
  const G=new THREE.Group(),M=wp3Mats(tier,plus,'sword',id);
  const fmat=wp3Mat('fn|'+tier+'|'+(M.th.h%4),()=>new THREE.MeshStandardMaterial({map:wp3FanTex(tier,id),side:THREE.DoubleSide,roughness:.45,metalness:.25,envMap:typeof ENVMAP!=='undefined'?ENVMAP:null}));
  const leaf=new THREE.Mesh(gk('w3fnl',()=>new THREE.RingGeometry(.10,.50,20,1,0,Math.PI)),fmat);leaf.position.y=.06;G.add(leaf);
  const rim=new THREE.Mesh(gk('w3fnr',()=>new THREE.RingGeometry(.47,.52,20,1,0,Math.PI)),M.gold);rim.position.set(0,.06,.004);G.add(rim);
  const ribG=gk('w3fnb',()=>new THREE.BoxGeometry(.014,.46,.012));
  for(let k=0;k<=8;k++){const a=k*Math.PI/8;const r=new THREE.Mesh(ribG,M.gold);r.position.set(Math.cos(a)*.24,.06+Math.sin(a)*.24,.003);r.rotation.z=a-Math.PI/2;G.add(r);}
  const piv=new THREE.Mesh(gk('w3fnp',()=>new THREE.SphereGeometry(.032,10,8)),M.gem);piv.position.set(0,.05,.01);G.add(piv);
  const hd=new THREE.Mesh(gk('w3fnh',()=>new THREE.CylinderGeometry(.018,.02,.15,8)),M.grip);hd.position.y=-.02;G.add(hd);
  G.traverse(o=>{if(o.isMesh)o.castShadow=true;});
  const tip=new THREE.Object3D(),base=new THREE.Object3D();tip.position.y=.56;base.position.y=.12;G.add(tip,base);
  G.userData={tip,base,wp3:1,gripY:0};return G;
}
const _WP3_MAP={
  sword:(t,p,id)=>wp3SwordModel(t,p,false,id),
  big:(t,p,id)=>wp3SwordModel(t,p,true,id),
  saber:(t,p,id)=>wp3SaberModel(t,p,id),
  axe:(t,p,id)=>wp3AxeModel(t,p,false,id),
  gaxe:(t,p,id)=>wp3AxeModel(t,p,true,id),
  dagger:(t,p,id)=>wp3DaggerModel(t,p,false,id),
  gdag:(t,p,id)=>wp3DaggerModel(t,p,true,id),
  fan:(t,p,id)=>wp3FanModel(t,p,id)
};
{const bw=buildWeapon3;buildWeapon3=function(sub,tier,plus,id){const fn=_WP3_MAP[sub];if(fn){try{return fn(tier|0,plus|0,id);}catch(e){console.warn('wp3',sub,e);}}return bw(sub,tier,plus,id);};}
// Tüm silah simgeleri boyalı 2B yerine kendi benzersiz 3B modelinden (ico3Obj) çizilir
{const d0=ic2Draw;ic2Draw=function(g,d){if(d&&d.type==='weapon'&&d.sub!=='rod')return false;return d0(g,d);};}
