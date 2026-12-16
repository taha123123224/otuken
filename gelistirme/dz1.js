// ================= DZ1 v10.27: kapılar, köşkler ve zemin dokuları =================
// Kapı takları (şehir, köy ve pazar kapıları): kademeli taş kaideler, altın bilezikli lake kırmızı sütunlar, sütun başında
// ahşap konsollar (dougong), boyalı motif şeritli iki kiriş, ortada yazılı altın levha, kıvrık saçaklı sırlı kiremit çatı,
// mahya ve uç süsleri, asılı kâğıt fenerler. Köşk (pazar meydanındaki): basamaklı sekizgen taş kaide ve korkuluk, sekiz sütun,
// iki katlı kıvrık sekizgen çatı (gerçek eğri profil), saçak altı boyalı şerit, tepede altın tepelik, fenerler.
// Zemin: taş döşeme ve kaya katmanları Poly Haven'ın (CC0) gerçek taranmış dokuları — monastery_stone_floor ve rock_face_03.
try{ZM.avg[3]=[.426,.375,.332];ZM.avg[4]=[.441,.397,.356];}catch(e){}
const GT={tex:{},mat:{}};
function gtCanvas(k,w,h,draw){if(GT.tex[k])return GT.tex[k];const c=document.createElement('canvas');c.width=w;c.height=h;draw(c.getContext('2d'),w,h);const t=new THREE.CanvasTexture(c);t.colorSpace=THREE.SRGBColorSpace;t.wrapS=t.wrapT=THREE.RepeatWrapping;t.anisotropy=16;return GT.tex[k]=t;}
function gtTileTex(){return gtCanvas('tile',512,512,(g,w,h)=>{g.fillStyle='#162f32';g.fillRect(0,0,w,h);for(let y=0;y<8;y++)for(let x=0;x<8;x++){const ox=(y%2)*32,px=x*64+ox,py=y*64;
    const gr=g.createLinearGradient(0,py,0,py+64);gr.addColorStop(0,'#4b847d');gr.addColorStop(.45,'#2e5f5a');gr.addColorStop(.82,'#193838');gr.addColorStop(1,'#0d1f20');
    g.fillStyle=gr;g.beginPath();g.ellipse(px+32,py+36,28,30,0,0,Math.PI*2);g.fill();
    g.strokeStyle='rgba(195,245,235,.22)';g.lineWidth=2.5;g.beginPath();g.arc(px+32,py+34,24,Math.PI*1.12,Math.PI*1.88);g.stroke();
    g.fillStyle='rgba(255,255,255,.16)';g.fillRect(px+17,py+12,7,36);g.fillStyle='rgba(0,0,0,.28)';g.fillRect(px+4,py+56,56,6);}});}
function gtBandTex(){return gtCanvas('band',1024,128,(g,w,h)=>{g.fillStyle='#184562';g.fillRect(0,0,w,h);
    const gg=g.createLinearGradient(0,0,0,12);gg.addColorStop(0,'#f6d984');gg.addColorStop(1,'#b5822a');g.fillStyle=gg;g.fillRect(0,0,w,10);g.fillRect(0,h-10,w,10);
    g.fillStyle='#0d293c';g.fillRect(0,10,w,4);g.fillRect(0,h-14,w,4);
    for(let i=0;i<8;i++){const x=i*128+64;g.fillStyle='#2a7f72';g.beginPath();g.ellipse(x,64,52,36,0,0,Math.PI*2);g.fill();
      g.strokeStyle='#f2cf72';g.lineWidth=4;g.beginPath();g.ellipse(x,64,40,24,0,0,Math.PI*2);g.stroke();
      g.fillStyle='#c42c24';g.beginPath();g.arc(x,64,13,0,Math.PI*2);g.fill();
      g.strokeStyle='#f7df94';g.lineWidth=2.5;g.beginPath();g.arc(x,64,7,0,Math.PI*2);g.stroke();
      g.strokeStyle='#e8c46a';g.lineWidth=3.5;g.beginPath();g.moveTo(x-64,20);g.lineTo(x-52,64);g.lineTo(x-64,108);g.stroke();}});}
function gtPlaqueTex(txt){return gtCanvas('pl'+txt,512,192,(g,w,h)=>{const gr=g.createLinearGradient(0,0,0,h);gr.addColorStop(0,'#fae092');gr.addColorStop(.5,'#d49f3a');gr.addColorStop(1,'#8c5c12');g.fillStyle=gr;g.fillRect(0,0,w,h);
    const bg=g.createLinearGradient(0,16,0,h-16);bg.addColorStop(0,'#4c1e0c');bg.addColorStop(1,'#290f06');g.fillStyle=bg;g.fillRect(14,14,w-28,h-28);
    g.strokeStyle='#f0cc6e';g.lineWidth=5;g.strokeRect(24,24,w-48,h-48);
    for(const [rx,ry] of [[34,34],[w-34,34],[34,h-34],[w-34,h-34]]){g.fillStyle='#f8df90';g.beginPath();g.arc(rx,ry,5,0,Math.PI*2);g.fill();}
    g.shadowColor='rgba(0,0,0,.75)';g.shadowBlur=8;g.shadowOffsetY=3;g.fillStyle='#fce296';g.font='700 68px "Cinzel","Alegreya SC",Georgia,serif';g.textAlign='center';g.textBaseline='middle';g.fillText(txt,w/2,h/2+4);});}
const gtM=(k,f)=>GT.mat[k]||(GT.mat[k]=f());
function gtMats(){const ev=typeof ENVMAP!=='undefined'?ENVMAP:null;return {
  red:gtM('red',()=>new THREE.MeshStandardMaterial({color:0x9e1f18,roughness:.36,metalness:.08,envMap:ev,envMapIntensity:.45})),
  gold:gtM('gold',()=>new THREE.MeshStandardMaterial({color:0xe2b24c,roughness:.24,metalness:.92,envMap:ev,envMapIntensity:1.25})),
  stone:gtM('stone',()=>wlStone('#bcb3a4',0,0,0)),stoneD:gtM('stoneD',()=>wlStone('#91887b',0,0,1)),
  wood:gtM('wood',()=>new THREE.MeshStandardMaterial({color:0x5e3620,roughness:.66,metalness:.04,envMap:ev,envMapIntensity:.28})),
  tile:gtM('tile',()=>new THREE.MeshStandardMaterial({map:gtTileTex(),roughness:.32,metalness:.14,envMap:ev,envMapIntensity:.75,side:THREE.DoubleSide})),
  band:gtM('band',()=>new THREE.MeshStandardMaterial({map:gtBandTex(),roughness:.52,metalness:.12,envMap:ev,envMapIntensity:.38})),
  lamp:gtM('lamp',()=>new THREE.MeshStandardMaterial({color:0xf0482a,emissive:0xff5820,emissiveIntensity:1.6,roughness:.75})),
  ridge:gtM('ridge',()=>new THREE.MeshStandardMaterial({color:0x173534,roughness:.36,metalness:.16,envMap:ev,envMapIntensity:.55}))};}
function gtMesh(G,geo,m,x,y,z,rx=0,ry=0,rz=0){const o=new THREE.Mesh(geo,m);o.position.set(x,y,z);o.rotation.set(rx,ry,rz);o.castShadow=o.receiveShadow=true;G.add(o);return o;}
function gtLantern(G,M,x,y,z){gtMesh(G,new THREE.CylinderGeometry(.01,.01,.35,4),M.gold,x,y+.35,z);const l=gtMesh(G,new THREE.SphereGeometry(.2,14,10),M.lamp,x,y,z);l.scale.set(1,1.25,1);
  gtMesh(G,new THREE.CylinderGeometry(.12,.12,.06,10),M.gold,x,y+.24,z);gtMesh(G,new THREE.CylinderGeometry(.12,.12,.06,10),M.gold,x,y-.24,z);gtMesh(G,new THREE.ConeGeometry(.04,.3,6),M.red,x,y-.42,z,Math.PI);}
// kıvrık saçaklı beşik çatı: kesit profili x-y düzleminde, z boyunca uzatılır; uçları yukarı kalkık
function gtRoofGeo(depth,width,rise){const sh=new THREE.Shape();const d=depth/2;sh.moveTo(-d-.25,.18);sh.quadraticCurveTo(-d*.55,-.02,0,rise);sh.quadraticCurveTo(d*.55,-.02,d+.25,.18);sh.lineTo(d+.2,.05);sh.quadraticCurveTo(d*.5,-.16,0,rise-.22);sh.quadraticCurveTo(-d*.5,-.16,-d-.2,.05);sh.closePath();
  const g=new THREE.ExtrudeGeometry(sh,{depth:width,bevelEnabled:false,curveSegments:14});g.translate(0,0,-width/2);const p=g.attributes.position;
  for(let i=0;i<p.count;i++){const z=p.getZ(i),t=Math.abs(z)/(width/2);p.setY(i,p.getY(i)+Math.pow(t,4)*.38);}g.computeVertexNormals();
  const uv=g.attributes.uv;for(let i=0;i<uv.count;i++){uv.setXY(i,p.getZ(i)*.6,(p.getX(i)+p.getY(i))*.6);}return g;}
function gtPaifang(W,H,o={}){const G=new THREE.Group(),M=gtMats();const txt=o.txt||'ÖTÜKEN';
  for(const sz of [-W/2,W/2]){gtMesh(G,new THREE.BoxGeometry(1.1,.35,1.1),M.stoneD,0,.17,sz);gtMesh(G,new THREE.BoxGeometry(.85,.4,.85),M.stone,0,.55,sz);gtMesh(G,new THREE.CylinderGeometry(.36,.4,.25,14),M.stone,0,.85,sz);
    gtMesh(G,new THREE.CylinderGeometry(.22,.25,H-.85,16),M.red,0,.92+(H-.85)/2,sz);for(const y of [1.1,H*.55,H-.32])gtMesh(G,new THREE.TorusGeometry(.245,.03,8,20),M.gold,0,y,sz,Math.PI/2);
    for(let k=0;k<3;k++)gtMesh(G,new THREE.BoxGeometry(.52+k*.22,.13,.54+k*.08),M.wood,0,H-.06+k*.12,sz);}
  gtMesh(G,new THREE.BoxGeometry(.46,.5,W+1.1),M.red,0,H-.35,0);const b1=gtMesh(G,new THREE.PlaneGeometry(W+1,.34),M.band,.235,H-.35,0,0,Math.PI/2);b1.material.map.repeat.set(W/2,1);
  const b2=gtMesh(G,new THREE.PlaneGeometry(W+1,.34),M.band,-.235,H-.35,0,0,-Math.PI/2);
  // Çatı altı kesintisiz ahşap konsol ve mahya taşıyıcı kirişi (çatı ile kapı kirişi arasında boşluk bırakmaz)
  gtMesh(G,new THREE.BoxGeometry(.64,.34,W+1.5),M.wood,0,H+.06,0);
  gtMesh(G,new THREE.BoxGeometry(.96,.20,W+1.8),M.red,0,H+.26,0);
  gtMesh(G,new THREE.BoxGeometry(.36,.32,W+.4),M.red,0,H-1.45,0);for(const s of [1,-1]){const pl=gtMesh(G,new THREE.PlaneGeometry(Math.min(2.6,W*.42),.92),new THREE.MeshStandardMaterial({map:gtPlaqueTex(txt),roughness:.35,metalness:.3}),s*.2,H-.9,0,0,s*Math.PI/2);}
  gtMesh(G,new THREE.BoxGeometry(.3,.9,Math.min(2.7,W*.44)),M.red,0,H-.9,0);
  const roof=gtMesh(G,gtRoofGeo(1.9,W+2.4,.95),M.tile,0,H+.28,0);gtMesh(G,new THREE.CylinderGeometry(.1,.1,W+1.6,8),M.ridge,0,H+1.22,0,Math.PI/2);
  for(const s of [1,-1]){const e=gtMesh(G,new THREE.ConeGeometry(.12,.55,6),M.gold,0,H+1.42,s*(W/2+.6),s*.6);gtMesh(G,new THREE.SphereGeometry(.1,8,6),M.gold,0,H+1.25,s*(W/2+.9));}
  gtMesh(G,new THREE.SphereGeometry(.16,12,8),M.gold,0,H+1.40,0);
  for(const sz of [-W/2+.75,W/2-.75])for(const sx of [.32,-.32])gtLantern(G,M,sx,H-2.05,sz);
  return G;}
function gtKosk(){const G=new THREE.Group(),M=gtMats();
  // basamaklı sekizgen kaide ve korkuluk
  gtMesh(G,new THREE.CylinderGeometry(3.3,3.5,.3,8),M.stoneD,0,.15,0,0,Math.PI/8);gtMesh(G,new THREE.CylinderGeometry(2.95,3.1,.3,8),M.stone,0,.45,0,0,Math.PI/8);
  for(let k=0;k<8;k++){const a=k/8*Math.PI*2+Math.PI/8,a2=a+Math.PI/4;if(k===0)continue;const x1=Math.cos(a)*2.75,z1=Math.sin(a)*2.75,x2=Math.cos(a2)*2.75,z2=Math.sin(a2)*2.75,mx=(x1+x2)/2,mz=(z1+z2)/2,L=Math.hypot(x2-x1,z2-z1);
    gtMesh(G,new THREE.BoxGeometry(L,.1,.12),M.stone,mx,1.05,mz,0,-Math.atan2(z2-z1,x2-x1));for(let j=1;j<4;j++){const t=j/4;gtMesh(G,new THREE.CylinderGeometry(.05,.05,.45,6),M.stone,x1+(x2-x1)*t,.82,z1+(z2-z1)*t);}}
  // sütunlar
  for(let k=0;k<8;k++){const a=k/8*Math.PI*2+Math.PI/8,x=Math.cos(a)*2.55,z=Math.sin(a)*2.55;gtMesh(G,new THREE.CylinderGeometry(.24,.27,.2,12),M.stone,x,.7,z);gtMesh(G,new THREE.CylinderGeometry(.15,.17,3,14),M.red,x,2.2,z);
    for(const y of [.95,3.5])gtMesh(G,new THREE.TorusGeometry(.165,.025,6,18),M.gold,x,y,z,Math.PI/2);gtLantern(G,M,Math.cos(a)*2.9,2.95,Math.sin(a)*2.9);}
  // saçak altı boyalı şerit
  const band=new THREE.Mesh(new THREE.CylinderGeometry(2.7,2.7,.38,8,1,true),M.band);band.position.y=3.72;band.rotation.y=Math.PI/8;band.material.map.repeat.set(6,1);G.add(band);
  gtMesh(G,new THREE.CylinderGeometry(2.78,2.78,.12,8),M.red,0,3.95,0,0,Math.PI/8);
  // iki katlı kıvrık sekizgen çatı
  const roofL=(r0,h)=>{const pts=[];for(let i=0;i<=16;i++){const t=i/16;const r=r0*(1-t)+.2*t;const y=h*Math.pow(t,.55)-(1-t)*(1-t)*.0+(t<.12?-(.12-t)*1.6:0);pts.push(new THREE.Vector2(r,y));}pts.reverse();return new THREE.LatheGeometry(pts,8);};
  const r1=gtMesh(G,roofL(3.9,1.4),M.tile,0,4.05,0,0,Math.PI/8);const ring=gtMesh(G,new THREE.CylinderGeometry(1.25,1.25,.75,8),M.red,0,5.2,0,0,Math.PI/8);
  const b2=new THREE.Mesh(new THREE.CylinderGeometry(1.27,1.27,.24,8,1,true),M.band);b2.position.y=5.42;b2.rotation.y=Math.PI/8;G.add(b2);
  gtMesh(G,roofL(2.3,1.15),M.tile,0,5.6,0,0,Math.PI/8);
  for(let k=0;k<8;k++){const a=k/8*Math.PI*2+Math.PI/8;for(const [r,y] of [[3.85,4.25],[2.25,5.78]]){const t=gtMesh(G,new THREE.ConeGeometry(.09,.45,6),M.gold,Math.cos(a)*r,y,Math.sin(a)*r);t.lookAt(Math.cos(a)*r*3,y+2.2,Math.sin(a)*r*3);t.rotateX(Math.PI/2);}}
  gtMesh(G,new THREE.SphereGeometry(.22,12,10),M.gold,0,6.9,0);gtMesh(G,new THREE.ConeGeometry(.09,.6,8),M.gold,0,7.3,0);gtMesh(G,new THREE.TorusGeometry(.16,.03,6,16),M.gold,0,6.65,0,Math.PI/2);
  return G;}
