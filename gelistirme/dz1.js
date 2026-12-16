// ================= DZ1 v10.27: kapılar, köşkler ve zemin dokuları =================
// Kapı takları (şehir, köy ve pazar kapıları): kademeli taş kaideler, altın bilezikli lake kırmızı sütunlar, sütun başında
// ahşap konsollar (dougong), boyalı motif şeritli iki kiriş, ortada yazılı altın levha, kıvrık saçaklı sırlı kiremit çatı,
// mahya ve uç süsleri, asılı kâğıt fenerler. Köşk (pazar meydanındaki): basamaklı sekizgen taş kaide ve korkuluk, sekiz sütun,
// iki katlı kıvrık sekizgen çatı (gerçek eğri profil), saçak altı boyalı şerit, tepede altın tepelik, fenerler.
// Zemin: taş döşeme ve kaya katmanları Poly Haven'ın (CC0) gerçek taranmış dokuları — monastery_stone_floor ve rock_face_03.
try{ZM.avg[3]=[.426,.375,.332];ZM.avg[4]=[.441,.397,.356];}catch(e){}
const GT={tex:{},mat:{}};
function gtCanvas(k,w,h,draw){if(GT.tex[k])return GT.tex[k];const c=document.createElement('canvas');c.width=w;c.height=h;draw(c.getContext('2d'),w,h);const t=new THREE.CanvasTexture(c);t.colorSpace=THREE.SRGBColorSpace;t.wrapS=t.wrapT=THREE.RepeatWrapping;t.anisotropy=8;return GT.tex[k]=t;}
function gtTileTex(){return gtCanvas('tile',256,256,(g,w,h)=>{g.fillStyle='#1d3a3c';g.fillRect(0,0,w,h);for(let y=0;y<8;y++)for(let x=0;x<8;x++){const ox=(y%2)*16;const gr=g.createLinearGradient(0,y*32,0,y*32+32);
    gr.addColorStop(0,'#3f6f6a');gr.addColorStop(.55,'#2a5450');gr.addColorStop(1,'#132a2a');g.fillStyle=gr;g.beginPath();g.ellipse(x*32+ox+16,y*32+18,14,15,0,0,Math.PI*2);g.fill();g.fillStyle='#ffffff22';g.fillRect(x*32+ox+8,y*32+6,4,18);}});}
function gtBandTex(){return gtCanvas('band',512,64,(g,w,h)=>{g.fillStyle='#1e4f6e';g.fillRect(0,0,w,h);g.fillStyle='#d8a84a';g.fillRect(0,0,w,5);g.fillRect(0,h-5,w,5);
    for(let i=0;i<8;i++){const x=i*64+32;g.fillStyle='#2f8a7a';g.beginPath();g.ellipse(x,32,26,18,0,0,Math.PI*2);g.fill();g.strokeStyle='#e8c46a';g.lineWidth=2.5;g.beginPath();g.ellipse(x,32,20,12,0,0,Math.PI*2);g.stroke();
      g.fillStyle='#c8302a';g.beginPath();g.arc(x,32,6,0,Math.PI*2);g.fill();g.strokeStyle='#e8c46a';g.beginPath();g.moveTo(x-32,10);g.lineTo(x-26,32);g.lineTo(x-32,54);g.stroke();}});}
function gtPlaqueTex(txt){return gtCanvas('pl'+txt,256,96,(g,w,h)=>{const gr=g.createLinearGradient(0,0,0,h);gr.addColorStop(0,'#f6d77e');gr.addColorStop(1,'#a8741e');g.fillStyle=gr;g.fillRect(0,0,w,h);g.fillStyle='#3a1a0a';g.fillRect(8,8,w-16,h-16);
    g.strokeStyle='#e8c46a';g.lineWidth=3;g.strokeRect(14,14,w-28,h-28);g.fillStyle='#f6d77e';g.font='700 34px "Alegreya SC",Georgia,serif';g.textAlign='center';g.textBaseline='middle';g.fillText(txt,w/2,h/2+2);});}
const gtM=(k,f)=>GT.mat[k]||(GT.mat[k]=f());
function gtMats(){return {red:gtM('red',()=>new THREE.MeshStandardMaterial({color:0x9a1f18,roughness:.42,metalness:.05})),gold:gtM('gold',()=>new THREE.MeshStandardMaterial({color:0xd9a845,roughness:.3,metalness:.9,envMap:typeof ENVMAP!=='undefined'?ENVMAP:null})),
  stone:gtM('stone',()=>wlStone('#b9b0a0',0,0,0)),stoneD:gtM('stoneD',()=>wlStone('#8f877a',0,0,1)),wood:gtM('wood',()=>new THREE.MeshStandardMaterial({color:0x5a3420,roughness:.7})),
  tile:gtM('tile',()=>new THREE.MeshStandardMaterial({map:gtTileTex(),roughness:.38,metalness:.1,side:THREE.DoubleSide})),band:gtM('band',()=>new THREE.MeshStandardMaterial({map:gtBandTex(),roughness:.6})),
  lamp:gtM('lamp',()=>new THREE.MeshStandardMaterial({color:0xe8402a,emissive:0xff5020,emissiveIntensity:1.4,roughness:.8})),ridge:gtM('ridge',()=>new THREE.MeshStandardMaterial({color:0x173332,roughness:.4}))};}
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
    gtMesh(G,new THREE.CylinderGeometry(.22,.25,H-.9,16),M.red,0,.95+(H-.9)/2,sz);for(const y of [1.1,H*.55,H-.3])gtMesh(G,new THREE.TorusGeometry(.245,.03,8,20),M.gold,0,y,sz,Math.PI/2);
    for(let k=0;k<3;k++)gtMesh(G,new THREE.BoxGeometry(.5+k*.22,.14,.5+k*.08),M.wood,0,H+.05+k*.14,sz);}
  gtMesh(G,new THREE.BoxGeometry(.46,.5,W+1.1),M.red,0,H-.35,0);const b1=gtMesh(G,new THREE.PlaneGeometry(W+1,.34),M.band,.235,H-.35,0,0,Math.PI/2);b1.material.map.repeat.set(W/2,1);
  const b2=gtMesh(G,new THREE.PlaneGeometry(W+1,.34),M.band,-.235,H-.35,0,0,-Math.PI/2);
  gtMesh(G,new THREE.BoxGeometry(.36,.32,W+.4),M.red,0,H-1.45,0);for(const s of [1,-1]){const pl=gtMesh(G,new THREE.PlaneGeometry(Math.min(2.6,W*.42),.92),new THREE.MeshStandardMaterial({map:gtPlaqueTex(txt),roughness:.35,metalness:.3}),s*.2,H-.9,0,0,s*Math.PI/2);}
  gtMesh(G,new THREE.BoxGeometry(.3,.9,Math.min(2.7,W*.44)),M.red,0,H-.9,0);
  const roof=gtMesh(G,gtRoofGeo(1.9,W+2.4,.95),M.tile,0,H+.48,0);gtMesh(G,new THREE.CylinderGeometry(.1,.1,W+1.6,8),M.ridge,0,H+1.42,0,Math.PI/2);
  for(const s of [1,-1]){const e=gtMesh(G,new THREE.ConeGeometry(.12,.55,6),M.gold,0,H+1.62,s*(W/2+.6),s*.6);gtMesh(G,new THREE.SphereGeometry(.1,8,6),M.gold,0,H+1.45,s*(W/2+.9));}
  gtMesh(G,new THREE.SphereGeometry(.16,12,8),M.gold,0,H+1.6,0);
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
