// ================= WP3 v10.27: süslü kılıçlar =================
// Tek elli kılıç ve iki elli büyük kılıç yeniden tasarlandı: oluklu (kan oluğu) çelik namlu, iki yüzünde altın kakma Göktürk
// yazısı ve kenar parlaması, namlu kökünde işlemeli ricasso, lotus yapraklı altın balçak ve ortasında kızıl taş, deri sargılı
// kabza, altın yüksükler ve halkalı topuz. Seviye arttıkça çelik tonu, kakma rengi ve taş değişir; +7 üstünde namlu ışır.
// Envanter ve market simgeleri de bu 3D modelden çizilir.
const WP3={tex:{}};
function wp3BladeTex(tier,big){const k=tier+'|'+big;if(WP3.tex[k])return WP3.tex[k];const W=64,H=512,c=document.createElement('canvas');c.width=W;c.height=H;const g=c.getContext('2d');
  const steel=['#c9ced4','#d4d9de','#dfe3e6','#cfe8e0','#e8d2c8','#d6d0ec','#f0e6c8','#d8f0ff','#f0d0e8'][tier]||'#d0d4d8',inl=tier>=6?'#ffd970':tier>=3?'#e8c060':'#c9a24f';
  const gr=g.createLinearGradient(0,0,W,0);gr.addColorStop(0,'#7a8088');gr.addColorStop(.12,steel);gr.addColorStop(.45,'#ffffff');gr.addColorStop(.55,steel);gr.addColorStop(.88,steel);gr.addColorStop(1,'#6a7078');g.fillStyle=gr;g.fillRect(0,0,W,H);
  // dövme izi ve çizikler
  for(let i=0;i<900;i++){g.fillStyle=`rgba(${Math.random()<.5?'0,0,0':'255,255,255'},${Math.random()*.05})`;g.fillRect(Math.random()*W,Math.random()*H,Math.random()*8+1,1);}
  // kan oluğu
  const fy0=H*.08,fy1=H*.8;const fg=g.createLinearGradient(W*.42,0,W*.58,0);fg.addColorStop(0,'#2a2e34');fg.addColorStop(.5,'#565c64');fg.addColorStop(1,'#1e2228');g.fillStyle=fg;g.beginPath();g.roundRect(W*.43,fy0,W*.14,fy1-fy0,W*.07);g.fill();
  // altın kakma yazı (oluğun iki yanında)
  g.strokeStyle=inl;g.lineWidth=1.6;g.shadowColor=inl;g.shadowBlur=3;let sd=tier*7+(big?3:0);const rnd=()=>{sd=(sd*9301+49297)%233280;return sd/233280;};
  for(const x of [W*.24,W*.76])for(let i=0;i<14;i++){const y=H*.12+i*H*.034;g.beginPath();const k=Math.floor(rnd()*5);
    if(k===0){g.moveTo(x-4,y);g.lineTo(x,y+8);g.lineTo(x+4,y);}else if(k===1){g.moveTo(x,y);g.lineTo(x,y+9);g.moveTo(x-4,y+3);g.lineTo(x+4,y+6);}
    else if(k===2){g.moveTo(x-4,y+8);g.lineTo(x,y);g.lineTo(x+4,y+8);g.moveTo(x-2,y+5);g.lineTo(x+2,y+5);}else if(k===3){g.arc(x,y+4,3.5,0,Math.PI*1.5);}else{g.moveTo(x-4,y);g.lineTo(x+4,y+8);g.moveTo(x+4,y);g.lineTo(x-4,y+8);}g.stroke();}
  g.shadowBlur=0;// kök süsü
  g.fillStyle=inl;g.beginPath();g.moveTo(W*.15,H*.86);g.quadraticCurveTo(W*.5,H*.8,W*.85,H*.86);g.lineTo(W*.5,H*.97);g.closePath();g.globalAlpha=.85;g.fill();g.globalAlpha=1;
  const t=new THREE.CanvasTexture(c);t.colorSpace=THREE.SRGBColorSpace;t.anisotropy=8;return WP3.tex[k]=t;}
function wp3GripTex(){if(WP3.tex.grip)return WP3.tex.grip;const c=document.createElement('canvas');c.width=64;c.height=128;const g=c.getContext('2d');g.fillStyle='#5a2e18';g.fillRect(0,0,64,128);
  for(let i=-4;i<12;i++){g.strokeStyle='#2a140a';g.lineWidth=3;g.beginPath();g.moveTo(0,i*14);g.lineTo(64,i*14+18);g.stroke();g.strokeStyle='#8a4a28';g.lineWidth=1.2;g.beginPath();g.moveTo(0,i*14+5);g.lineTo(64,i*14+23);g.stroke();}
  const t=new THREE.CanvasTexture(c);t.colorSpace=THREE.SRGBColorSpace;t.wrapS=t.wrapT=THREE.RepeatWrapping;return WP3.tex.grip=t;}
function wp3Sword(tier,plus,big){const G=new THREE.Group();const L=big?1.45:1.08,Wd=big?.078:.052,th=.012,bk=big?'b':'s';
  const gold=new THREE.MeshStandardMaterial({color:tier>=6?0xf0c860:tier>=3?0xd9a845:0xb8904e,metalness:.95,roughness:.28,envMap:typeof ENVMAP!=='undefined'?ENVMAP:null});
  const em=plus>=7?new THREE.Color(TIER_COL[tier]||"#ffffff").multiplyScalar((plus-6)*.07):new THREE.Color(0);
  const blade=new THREE.MeshStandardMaterial({map:wp3BladeTex(tier,!!big),metalness:.92,roughness:.2,envMap:typeof ENVMAP!=='undefined'?ENVMAP:null,envMapIntensity:1.4,emissive:em,emissiveMap:plus>=7?wp3BladeTex(tier,!!big):null});
  // namlu: kalınlıkta ortası şişkin (eşkenar dörtgen kesit), ucu sivri
  {const geo=gk('wp3bl_'+bk,()=>{const sh=new THREE.Shape();sh.moveTo(-Wd,0);sh.lineTo(-Wd*.92,L*.78);sh.quadraticCurveTo(-Wd*.75,L*.93,0,L);sh.quadraticCurveTo(Wd*.75,L*.93,Wd*.92,L*.78);sh.lineTo(Wd,0);sh.closePath();
    const g2=new THREE.ExtrudeGeometry(sh,{depth:th,bevelEnabled:true,bevelThickness:th*.9,bevelSize:Wd*.32,bevelSegments:2,curveSegments:10});g2.translate(0,0,-th/2);
    const p=g2.attributes.position,uv=g2.attributes.uv;for(let i=0;i<p.count;i++)uv.setXY(i,(p.getX(i)+Wd)/(2*Wd),p.getY(i)/L);return g2;});const m=new THREE.Mesh(geo,blade);m.position.y=.05;m.castShadow=true;G.add(m);}
  // ricasso halkası
  const rc=new THREE.Mesh(gk('wp3rc_'+bk,()=>new THREE.CylinderGeometry(Wd*.75,Wd*.95,.05,6)),gold);rc.scale.z=.35;rc.position.y=.055;G.add(rc);
  // lotus balçak: orta göbek + iki yana kıvrık yapraklar + taş
  const hub=new THREE.Mesh(gk('wp3hub',()=>new THREE.SphereGeometry(.045,14,10)),gold);hub.scale.set(1.4,1,.75);hub.position.y=.02;G.add(hub);
  const gem=new THREE.Mesh(gk('wp3gem',()=>new THREE.OctahedronGeometry(.022,1)),new THREE.MeshStandardMaterial({color:[0xc8202a,0x2a9a5a,0x3a6aff,0x9a3aff,0xffb020][tier%5],emissive:[0x5a0a0a,0x0a3a1a,0x0a1a5a,0x2a0a5a,0x5a3a00][tier%5],metalness:.2,roughness:.05}));gem.position.set(0,.02,.034);G.add(gem);const gem2=gem.clone();gem2.position.z=-.034;G.add(gem2);
  for(const s of [1,-1]){for(let k=0;k<3;k++){const pet=new THREE.Mesh(gk('wp3pet_'+k,()=>new THREE.TorusGeometry(.05-k*.01,.009,6,14,Math.PI*1.1)),gold);pet.position.set(s*(.05+k*.028),.02+k*.012,0);pet.rotation.z=s>0?-.6-k*.25:Math.PI+.6+k*.25;G.add(pet);}
    const tip2=new THREE.Mesh(gk('wp3tip',()=>new THREE.ConeGeometry(.012,.06,6)),gold);tip2.position.set(s*.14,.06,0);tip2.rotation.z=-s*.9;G.add(tip2);}
  // kabza: deri sargı ve yüksükler
  const gl=big?.36:.22;const grip=new THREE.Mesh(gk('wp3gr_'+bk,()=>new THREE.CylinderGeometry(.019,.022,gl,12)),new THREE.MeshStandardMaterial({map:wp3GripTex(),roughness:.85}));grip.position.y=-gl/2;G.add(grip);
  const ferG=gk('wp3fer',()=>new THREE.CylinderGeometry(.026,.026,.022,12));for(const y of [-.005,-gl]){const f=new THREE.Mesh(ferG,gold);f.position.y=y;G.add(f);}
  // topuz ve halka
  const pm=new THREE.Mesh(gk('wp3pm',()=>new THREE.SphereGeometry(.028,12,10)),gold);pm.position.y=-gl-.03;G.add(pm);const rg=new THREE.Mesh(gk('wp3rg',()=>new THREE.TorusGeometry(.03,.007,8,18)),gold);rg.position.y=-gl-.075;G.add(rg);
  G.traverse(o=>{if(o.isMesh)o.castShadow=true;});const tip=new THREE.Object3D(),base=new THREE.Object3D();tip.position.y=L+.05;base.position.y=.18;G.add(tip,base);G.userData.tip=tip;G.userData.base=base;G.userData.wp3=1;return G;}
const _WP3_SUBS={sword:1,big:1};
{const bw=buildWeapon3;buildWeapon3=function(sub,tier,plus){if(_WP3_SUBS[sub]){try{return wp3Sword(tier|0,plus|0,sub==='big');}catch(e){console.warn('wp3',e);}}return bw(sub,tier,plus);};}
// simge: kılıçlar boyalı simge yerine bu 3D modelden çizilir (gaxe kendi teber simgesini/modelini korur)
{const d0=ic2Draw;ic2Draw=function(g,d){if(d&&d.type==='weapon'&&_WP3_SUBS[d.sub])return false;return d0(g,d);};}
