// ================= DR1 v10.19: yeni ejderha modeli =================
// Eski kutu-küre ejder yerine tek parça, iskeletli (SkinnedMesh) bir gövde: kuyruk ucundan başa kadar kesintisiz kıvrımlı tüp,
// sırtta pullu doku ve kabartma, açık renkli karın plakaları; kemikler sayesinde kuyruk dalgalanır, boyun salınır.
// Kafa: uzun burun, açılan alt çene, diş sıraları, kaş çıkıntıları, parlayan gözler, kıvrık boynuzlar ve yanak dikenleri.
// Kanatlar: kol-ön kol-dört parmak kemiği ve aralarına gerilen damarlı zar (zar köşeleri her karede parmak uçlarından hesaplanır).
// Bacaklar uçarken karına toplanır; sırt boyunca dikenler. Saldırıda boyun geriye çekilip öne atılır, ağız parlar.
const DR={tex:new Map()};
function drScaleTex(c1){if(DR.tex.has(c1))return DR.tex.get(c1);const c=document.createElement('canvas');c.width=c.height=256;const g=c.getContext('2d');const base=new THREE.Color(c1);
  g.fillStyle='#808080';g.fillRect(0,0,256,256);const R=32;for(let row=-1;row<10;row++)for(let col=-1;col<10;col++){const x=col*R+(row%2?R/2:0),y=row*R*.72;
    const gr=g.createRadialGradient(x,y-R*.1,2,x,y,R*.62);gr.addColorStop(0,'#d8d8d8');gr.addColorStop(.7,'#9a9a9a');gr.addColorStop(1,'#2a2a2a');g.fillStyle=gr;g.beginPath();g.arc(x,y,R*.6,0,Math.PI);g.lineTo(x-R*.6,y-R*.2);g.closePath();g.fill();}
  const t=new THREE.CanvasTexture(c);t.wrapS=t.wrapT=THREE.RepeatWrapping;t.colorSpace=THREE.SRGBColorSpace;DR.tex.set(c1,t);return t;}
function drVeinTex(col){const k='v'+col;if(DR.tex.has(k))return DR.tex.get(k);const c=document.createElement('canvas');c.width=c.height=256;const g=c.getContext('2d');
  const gr=g.createLinearGradient(0,0,256,0);gr.addColorStop(0,'#ffffff');gr.addColorStop(1,'#c8c8c8');g.fillStyle=gr;g.fillRect(0,0,256,256);g.strokeStyle='rgba(60,30,30,.55)';g.lineCap='round';
  const r=mulberry(7);for(let k=0;k<14;k++){let x=0,y=128,a=(k/13-.5)*1.6;g.lineWidth=3;g.beginPath();g.moveTo(x,y);for(let s=0;s<12;s++){a+=(r()-.5)*.25;x+=Math.cos(a)*24;y+=Math.sin(a)*24;g.lineTo(x,y);g.lineWidth=Math.max(.6,3-s*.25);}g.stroke();}
  const t=new THREE.CanvasTexture(c);t.colorSpace=THREE.SRGBColorSpace;DR.tex.set(k,t);return t;}
// kıvrık koni (boynuz, diken, pençe)
function drHornGeo(r,len,bend,seg=8){const g=new THREE.ConeGeometry(r,len,seg,8);g.translate(0,len/2,0);const p=g.attributes.position;
  for(let i=0;i<p.count;i++){const x=p.getX(i),y=p.getY(i),z=p.getZ(i),u=y/len;p.setXYZ(i,x-u*u*bend*len*.35,y*(1-.12*bend*u),z);}g.computeVertexNormals();return g;}
function buildDragon(d){const S=d.size/16,K=S*.5,root=new THREE.Group(),body=grp(root),R={root,body,S,K,dragon2:1};const c1=new THREE.Color(d.col),c2=new THREE.Color(d.col2||'#e8e0c8');
  const eye=d.eye||(c1.b>c1.r?'#7ff4ff':'#ffb030');
  const hull=grp(body,0,0,0);hull.scale.setScalar(K);R.hull=hull;
  // ---- omurga ve gövde tüpü
  const ctl=[[-4.3,.2],[-3.4,.32],[-2.5,.48],[-1.6,.7],[-.8,.92],[0,1.02],[.7,1.06],[1.2,1.22],[1.6,1.58],[1.9,1.98],[2.2,2.2]].map(([x,y])=>new THREE.Vector3(x,y,0));
  const curve=new THREE.CatmullRomCurve3(ctl,false,'catmullrom',.5);
  const PR=[[0,.035],[.12,.1],[.3,.24],[.44,.42],[.55,.56],[.66,.5],[.74,.36],[.8,.26],[.9,.22],[1,.2]];const rad=t=>{for(let i=1;i<PR.length;i++)if(t<=PR[i][0]){const a=PR[i-1],b=PR[i],u=(t-a[0])/(b[0]-a[0]);return a[1]+(b[1]-a[1])*u*u*(3-2*u);}return .2;};
  const NR=84,NS=18,pos=[],nor=[],uv=[],col=[],si=[],sw=[],idx=[];const NB=18;const Z=new THREE.Vector3(0,0,1),tmp=new THREE.Vector3();
  for(let i=0;i<NR;i++){const t=i/(NR-1),p=curve.getPointAt(t),T=curve.getTangentAt(t),N=new THREE.Vector3().crossVectors(Z,T).normalize(),r=rad(t);
    const bf=t*(NB-1),b0=Math.min(NB-2,Math.floor(bf)),w=bf-b0;
    for(let j=0;j<=NS;j++){const th=j/NS*TAU,cs=Math.cos(th),sn=Math.sin(th);let rr=r*(1+.06*Math.pow(Math.max(0,cs),10));const ry=cs<0?.9:1.06;
      tmp.copy(N).multiplyScalar(cs*rr*ry).addScaledVector(Z,sn*rr*.92);pos.push(p.x+tmp.x,p.y+tmp.y,p.z+tmp.z);const nn=tmp.clone().normalize();nor.push(nn.x,nn.y,nn.z);uv.push(t*14,j/NS*2);
      const belly=Math.min(1,Math.max(0,(-cs-.25)/.5));const top=Math.pow(Math.max(0,cs),3)*.35;col.push(...[0,1,2].map(k=>{const a=[c1.r,c1.g,c1.b][k]*(1-top),b=[c2.r,c2.g,c2.b][k];return a+(b-a)*belly;}));
      si.push(b0,b0+1,0,0);sw.push(1-w,w,0,0);}}
  for(let i=0;i<NR-1;i++)for(let j=0;j<NS;j++){const a=i*(NS+1)+j,b=a+NS+1;idx.push(a,b,a+1,b,b+1,a+1);}
  const gg=new THREE.BufferGeometry();gg.setAttribute('position',new THREE.Float32BufferAttribute(pos,3));gg.setAttribute('normal',new THREE.Float32BufferAttribute(nor,3));gg.setAttribute('uv',new THREE.Float32BufferAttribute(uv,2));
  gg.setAttribute('color',new THREE.Float32BufferAttribute(col,3));gg.setAttribute('skinIndex',new THREE.Uint16BufferAttribute(si,4));gg.setAttribute('skinWeight',new THREE.Float32BufferAttribute(sw,4));gg.setIndex(idx);
  const st=drScaleTex(d.col);const bm=new THREE.MeshStandardMaterial({color:0xffffff,vertexColors:true,map:st,bumpMap:st,bumpScale:2.2,roughness:.55,metalness:.12,envMap:typeof ENVMAP!=='undefined'?ENVMAP:null,envMapIntensity:.6});
  // kemikler: kök kalçada, iki zincir (kuyruk geriye, boyun öne)
  const bones=[];const bp=[];for(let b=0;b<NB;b++){bp.push(curve.getPointAt(b/(NB-1)));bones.push(new THREE.Bone());}const RB=8;
  bones[RB].position.copy(bp[RB]);for(let b=RB+1;b<NB;b++){bones[b].position.subVectors(bp[b],bp[b-1]);bones[b-1].add(bones[b]);}for(let b=RB-1;b>=0;b--){bones[b].position.subVectors(bp[b],bp[b+1]);bones[b+1].add(bones[b]);}
  const sm=new THREE.SkinnedMesh(gg,bm);sm.add(bones[RB]);sm.bind(new THREE.Skeleton(bones));sm.castShadow=true;sm.receiveShadow=true;sm.frustumCulled=false;hull.add(sm);R.bones=bones;R.RB=RB;R.tor=bones[RB];
  const horn=new THREE.MeshStandardMaterial({color:new THREE.Color(d.horn||'#e8dcc0'),roughness:.45,metalness:.05}),dark=new THREE.MeshStandardMaterial({color:c1.clone().multiplyScalar(.45),roughness:.6});
  const spineM=new THREE.MeshStandardMaterial({color:c2.clone().lerp(c1,.35),roughness:.5});
  // sırt dikenleri
  for(let b=3;b<NB-1;b++){const t=b/(NB-1),r=rad(t),h=.12+r*.55;const sp=new THREE.Mesh(drHornGeo(h*.32,h,.9,6),spineM);sp.position.set(0,r*.98,0);sp.rotation.z=.55;sp.castShadow=true;bones[b].add(sp);}
  // ---- kafa
  const head=new THREE.Group();bones[NB-1].add(head);head.position.set(.08,.02,0);head.rotation.z=-.62;R.head=head;
  const skin=new THREE.MeshStandardMaterial({color:c1,map:st,bumpMap:st,bumpScale:1.6,roughness:.5,metalness:.1});const belly=new THREE.MeshStandardMaterial({color:c2,roughness:.6});
  mesh(USPH,skin,.32,.25,.27,.1,.04,0,head);
  {const sn=new THREE.Mesh(new THREE.CylinderGeometry(.12,.22,.78,10),skin);sn.rotation.z=-Math.PI/2;sn.position.set(.6,0,0);sn.scale.set(1,1,.82);sn.castShadow=true;head.add(sn);
    const tip=mesh(USPH,skin,.13,.1,.11,.98,.0,0,head);for(const z of [-1,1]){mesh(USPH,new THREE.MeshBasicMaterial({color:0x1a0a06}),.025,.02,.02,1.07,.04,z*.05,head,false);}}
  for(const z of [-1,1]){const br=mesh(UBOX,dark,.34,.07,.09,.3,.17,z*.15,head);br.rotation.y=z*.25;br.rotation.x=z*.2;
    const e=mesh(USPH,new THREE.MeshBasicMaterial({color:new THREE.Color(eye)}),.055,.04,.04,.32,.1,z*.2,head,false);const gs=glowSprite(eye,.35,head,.55);gs.position.set(.34,.1,z*.21);
    const h1=new THREE.Mesh(drHornGeo(.075,.95,1.4,7),horn);h1.position.set(-.08,.18,z*.14);h1.rotation.set(z*.35,0,1.55);h1.castShadow=true;head.add(h1);
    const h2=new THREE.Mesh(drHornGeo(.045,.5,1.0,6),horn);h2.position.set(-.05,.05,z*.22);h2.rotation.set(z*.7,0,1.75);head.add(h2);
    for(let k=0;k<3;k++){const c=new THREE.Mesh(drHornGeo(.035,.28-k*.05,.8,5),spineM);c.position.set(.05-k*.1,-.08,z*(.2+k*.03));c.rotation.set(z*1.1,0,1.9);head.add(c);}
    for(let k=0;k<6;k++){const tth=mesh(UCONE,horn,.018,.06,.018,.42+k*.09,-.1,z*(.15-k*.012),head,false);tth.rotation.x=Math.PI;}}
  const jaw=new THREE.Group();head.add(jaw);jaw.position.set(.05,-.1,0);R.jaw=jaw;{const lj=new THREE.Mesh(new THREE.CylinderGeometry(.08,.17,.78,10),belly);lj.rotation.z=-Math.PI/2;lj.position.set(.45,-.04,0);lj.scale.set(1,1,.8);lj.castShadow=true;jaw.add(lj);
    for(const z of [-1,1])for(let k=0;k<5;k++){mesh(UCONE,horn,.016,.05,.016,.4+k*.09,.04,z*(.11-k*.012),jaw,false);}}
  const mouth=glowSprite(eye,.9,head,0);mouth.position.set(.75,-.06,0);R.mouth=mouth;
  // ---- bacaklar (uçarken toplu)
  R.legs=[];for(const [bi,front] of [[11,1],[7,0]])for(const z of [-1,1]){const t=bi/(NB-1),r=rad(t),L=new THREE.Group();bones[bi].add(L);L.position.set(0,-r*.55,z*r*.75);
    const th=mesh(USPH,skin,.16,.42,.16,0,-.3,0,L);const kn=new THREE.Group();L.add(kn);kn.position.set(0,-.65,0);mesh(USPH,skin,.1,.36,.1,0,-.3,0,kn);
    const ft=new THREE.Group();kn.add(ft);ft.position.set(0,-.62,0);mesh(USPH,dark,.16,.06,.12,.08,0,0,ft);for(const cz of [-.07,0,.07]){const cl=new THREE.Mesh(drHornGeo(.03,.16,1.2,5),horn);cl.position.set(.2,-.02,cz);cl.rotation.z=-1.8;ft.add(cl);}
    L.rotation.z=front?.9:1.25;kn.rotation.z=front?-1.4:-1.6;R.legs.push({L,kn,ft,z,front});}
  // ---- kanatlar
  const wcol=c1.clone().lerp(c2,.22).multiplyScalar(.8);const memM=new THREE.MeshStandardMaterial({color:wcol,map:drVeinTex(d.col),side:THREE.DoubleSide,transparent:true,opacity:.94,roughness:.75,emissive:wcol.clone().multiplyScalar(.12)});
  const boneM=new THREE.MeshStandardMaterial({color:c1.clone().multiplyScalar(.8),roughness:.5});R.wings=[];
  for(const z of [1,-1]){const t=11/(NB-1),r=rad(t);const wr=new THREE.Group();bones[11].add(wr);wr.position.set(-.1,r*.8,z*r*.55);wr.scale.z=z;
    const a1=new THREE.Group();wr.add(a1);a1.rotation.y=-.25;mesh(TP(.06,.09,8),boneM,1,1.7,1,0,0,.85,a1).rotation.x=Math.PI/2;
    const a2=new THREE.Group();a1.add(a2);a2.position.set(0,0,1.7);a2.rotation.y=.6;mesh(TP(.04,.06,8),boneM,1,1.9,1,0,0,.95,a2).rotation.x=Math.PI/2;
    const wrist=new THREE.Group();a2.add(wrist);wrist.position.set(0,0,1.9);{const cl=new THREE.Mesh(drHornGeo(.04,.2,1.1,5),horn);cl.rotation.x=Math.PI/2;cl.rotation.z=.3;wrist.add(cl);}
    const fingers=[];[3.0,2.6,2.1,1.5].forEach((len,k)=>{const f=new THREE.Group();wrist.add(f);f.rotation.y=-(.45+k*.42);mesh(TP(.02,.035,6),boneM,1,len,1,0,0,len/2,f).rotation.x=Math.PI/2;const tip=new THREE.Object3D();tip.position.set(0,0,len);f.add(tip);fingers.push({f,tip});});
    const elbow=new THREE.Object3D();a2.add(elbow);const back=new THREE.Object3D();wr.add(back);back.position.set(-2.0,-.25,.05);
    const NP=12,mg=new THREE.BufferGeometry();mg.setAttribute('position',new THREE.Float32BufferAttribute(new Float32Array(NP*3),3));
    mg.setAttribute('uv',new THREE.Float32BufferAttribute([.02,.95, .02,.8, 0,.5, 1,.92, .8,.78, 1,.66, .8,.52, 1,.4, .78,.28, 1,.16, .7,.06, .35,0],2));
    const I=[];for(let k=3;k<NP-1;k++)I.push(2,k,k+1);I.push(2,NP-1,0,2,0,1);mg.setIndex(I);const mem=new THREE.Mesh(mg,memM);mem.castShadow=true;mem.frustumCulled=false;wr.add(mem);
    R.wings.push({wr,a1,a2,wrist,fingers,elbow,back,mem,z,g:wr});}
  // eski kodla uyum: aura
  const a=glowSprite(eye,S*2.4,root,.0);a.position.y=.1;a.scale.set(S*3,S*1.2,1);R.aura=a;R.hover=1.25*K;R.ph=Math.random()*6;return R;}
const _drV=new THREE.Vector3(),_drM=new THREE.Matrix4();
function drMembrane(w){const P=w.mem.geometry.attributes.position;w.wr.updateWorldMatrix(true,true);_drM.copy(w.wr.matrixWorld).invert();
  const L=o=>{o.getWorldPosition(_drV);return _drV.applyMatrix4(_drM).clone();};const root=new THREE.Vector3(.15,0,0),el=L(w.a2),wr=L(w.wrist),tips=w.fingers.map(f=>L(f.tip)),bk=L(w.back);
  const sc=(a,b)=>a.clone().lerp(b,.5).lerp(wr,.16);const pts=[root,el,wr,tips[0],sc(tips[0],tips[1]),tips[1],sc(tips[1],tips[2]),tips[2],sc(tips[2],tips[3]),tips[3],sc(tips[3],bk),bk];
  pts.forEach((p,i)=>P.setXYZ(i,p.x,p.y,p.z));P.needsUpdate=true;w.mem.geometry.computeVertexNormals();}
function animDragon(R,st){if(!R.dragon2)return;R.root.rotation.y=-st.face;const t=now+R.ph,f=t*2.5,fl=Math.sin(f),K=R.K;
  const sw=st.swing>0?Math.sin((1-st.swing)*Math.PI):0,dd=st.dead||0;
  R.body.position.y=R.hover*(1-dd)+(-fl*.18*K)*(1-dd)-dd*.2*K;R.body.rotation.x=0;R.body.rotation.z=dd*.5+Math.sin(t*.7)*.04;
  const B=R.bones,RB=R.RB;for(let b=0;b<RB;b++){const k=RB-b;B[b].rotation.y=Math.sin(t*1.8-k*.55)*.07*(1-dd);B[b].rotation.z=Math.sin(t*1.3-k*.4)*.035+(dd?-.05:0);}
  for(let b=RB+1;b<B.length;b++){const k=b-RB;B[b].rotation.z=(Math.sin(t*1.1+k*.3)*.03)+(sw>0?(-sw*.12+(st.swing<.5?sw*.25:0)):0)*(k>4?1:.4);B[b].rotation.y=Math.sin(t*.8+k*.2)*.04;}
  R.jaw.rotation.z=-(sw*.55+Math.max(0,Math.sin(t*.9))*.05)*(1-dd);R.mouth.material.opacity=sw*.9;
  for(const w of R.wings){const fold=dd;w.a1.rotation.x=(-.15+fl*.7)*(1-fold)+fold*-.9;w.a2.rotation.x=(Math.sin(f-.7)*.35)*(1-fold)+fold*1.2;w.a2.rotation.y=.6-fold*.9;
    w.fingers.forEach((q,k)=>{q.f.rotation.x=Math.sin(f-1.1)*.12*(1+k*.2)*(1-fold);q.f.rotation.y=-(.45+k*.42)*(1-fold*.6);});drMembrane(w);}
  for(const l of R.legs){l.L.rotation.z=(l.front?.9:1.25)+Math.sin(t*1.5+l.z)*.06;l.kn.rotation.z=(l.front?-1.4:-1.6)+Math.sin(t*1.5+1+l.z)*.08;}
  const q=st.squash>0?st.squash:0;R.root.scale.set(1+.06*q,1-.05*q,1+.06*q);}
{const md=MD.icedragon;if(md){md.eye='#8ff6ff';md.horn='#eef8ff';}}
{const md=MD.altinejder;if(md){md.kind='dragon';delete md.mon;md.col='#c8902a';md.col2='#fff0b0';md.eye='#ffe060';md.horn='#fff4d0';}}
