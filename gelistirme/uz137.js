// ================= UZ137 v10.137.0: UZAK GÖRÜŞ — nesneler birden belirmez, uzaktakiler net görünür =================
// Önce: ağaç, ev, köprü, çadır ve taşlar kaliteye göre 56–112 birimde kesiliyordu, dağlar ise çok daha uzaktan görünüyordu.
// Şimdi: sınır UZ.far (130–340). Maliyeti çizim çağrısı artırmadan karşılamak için, gölge düşürmeyen (kameradan ~16+ birim uzak)
// bütün örneklenmiş bölgeler tür başına TEK InstancedMesh'te toplanır (UZ.kinds). Toplu ağ yalnız görünen bölge kümesi
// değişince doldurulur. Yakın (gölgeli) bölgeler eskisi gibi kendi ağlarıyla çizilir.
// · Küçük eşyalar ekranda birkaç piksele düştüğü mesafede gizlenir (boy × 100, en az 48 birim).
// · Sis görüş sınırına bağlanır: yakın %68'i tertemiz, sınırda tam sis; yeni bölge sisin içinde açılır.
// · Canavar, NPC ve oyuncular UZ.ent biriminden itibaren görünür (önce 38); boss için 1,5 katı.
// Zindanlarda eski sınırlar geçerlidir; telefonda (MB.on) daha kısa kendi sınırları vardır (mb3b.js). CFG.uz137=false ile kapanır.
const UZ={far:{dusuk:130,orta:175,yuksek:235,ultra:285,sinematik:340},ent:{dusuk:40,orta:55,yuksek:75,ultra:90,sinematik:105},
  kinds:new Map(),seen:-1,dg:false,stat:{batch:0,reg:0,fill:0},bad:new WeakSet()};
const uzOn=()=>CFG.uz137!==false&&!UZ.dg&&!(typeof ST!=='undefined'&&ST.on);
const uzFar=()=>UZ.far[CFG.quality]||235;
{const ae=applyEnv;applyEnv=function(env,tx,tz){const r=ae.apply(this,arguments);UZ.dg=!!(env&&typeof DGENV!=='undefined'&&DGENV[env.z]);
  if(env&&!env.menu&&uzOn()){const F=uzFar();SC.fog.near=F*.68;SC.fog.far=F*1.03;const nf=Math.round(F+45);if(CAM3.far!==nf){CAM3.far=nf;CAM3.updateProjectionMatrix();}}
  return r;};}
function uzSize(im){const u=im.userData;if(u.uzS)return u.uzS;const g=im.geometry;if(!g.boundingBox)g.computeBoundingBox();const b=g.boundingBox,a=im.instanceMatrix?im.instanceMatrix.array:null;
  const sc=a?Math.hypot(a[0],a[1],a[2])||1:1;return u.uzS=Math.max(b.max.x-b.min.x,b.max.y-b.min.y,b.max.z-b.min.z)*sc;}
function uzReg(){// yeni eklenen bölgeleri türlerine ayır
  if(UZ.seen===PROPS.length)return;UZ.seen=PROPS.length;UZ.kinds.forEach(k=>{k.regs=k.regs.filter(im=>im.parent===SC);});
  for(const im of PROPS){if(im.userData.uzK||UZ.bad.has(im))continue;const m=im.material,g=im.geometry;
    let ok=im.isInstancedMesh&&im.parent===SC&&m&&!Array.isArray(m)&&g&&!(typeof PROTO!=='undefined'&&g===PROTO.tuft)&&!im.customDepthMaterial&&!im.morphTexture;
    if(ok){for(const k in g.attributes)if(g.attributes[k].isInstancedBufferAttribute)ok=false;im.updateMatrix();const e=im.matrix.elements;if(e[0]!==1||e[5]!==1||e[10]!==1||e[12]||e[13]||e[14])ok=false;
      if(Object.prototype.hasOwnProperty.call(im,'onBeforeRender')||im.count!==im.instanceMatrix.count)ok=false;}
    if(!ok){UZ.bad.add(im);continue;}
    const key=g.uuid+'|'+m.uuid+'|'+(im.instanceColor?1:0)+'|'+(im.receiveShadow?1:0)+'|'+im.renderOrder;let K=UZ.kinds.get(key);if(!K)UZ.kinds.set(key,K={regs:[],mesh:null,cap:0,sig:''});K.regs.push(im);im.userData.uzK=K;if(im.boundingSphere)uzCellAdd(im,K);}}
function uzMesh(K,need){if(K.mesh&&K.cap>=need)return K.mesh;const s=K.regs[0];let tot=0;for(const r of K.regs)tot+=r.count;
  if(K.mesh){SC.remove(K.mesh);K.mesh.dispose();}const m=new THREE.InstancedMesh(s.geometry,s.material,tot);K.cap=tot;
  m.instanceMatrix.setUsage(THREE.DynamicDrawUsage);if(s.instanceColor){m.instanceColor=new THREE.InstancedBufferAttribute(new Float32Array(tot*3),3);m.instanceColor.setUsage(THREE.DynamicDrawUsage);}
  m.castShadow=false;m.receiveShadow=s.receiveShadow;m.renderOrder=s.renderOrder;m.frustumCulled=false;m.matrixAutoUpdate=false;m.name='uz137';m.userData.uz=1;SC.add(m);return K.mesh=m;}
function uzHide(){UZB.cells.forEach(C=>{if(C.mesh)C.mesh.visible=false;});UZ.kinds.forEach(K=>{if(K.mesh)K.mesh.visible=false;});}
// Birleşik yapı ağları: aynı malzemeli, aynı bölgedeki ev/tezgâh parçaları uzaktan tek ağ olarak çizilir (kasabada ~190 çağrı → ~40).
// Ağ, tek kimlik örnekli InstancedMesh'tir; böylece malzemenin derlenmiş gölgelendiricisi aynen kullanılır (derleme takılması yok).
// Yalnız örnek sayısı az, standart malzemeli yapılar birleşir; ağaç ve otlar (rüzgâr örnek konumuna bağlı) birleşmez. Karede en çok 1 ağ kurulur.
const UZB={cells:new Map(),q:0,n:0};
function uzCellAdd(im,K){const m=im.material;if(!m.isMeshStandardMaterial||m.transparent||im.instanceColor||im.count>24)return;const g=im.geometry,at=Object.keys(g.attributes).sort(),t=(g.index?g.index.count:g.attributes.position.count)/3*im.count;
  if(t>40000||!g.attributes.normal||(g.morphAttributes&&g.morphAttributes.position))return;const a=im.instanceMatrix.array;
  const key=m.uuid+'|'+at.map(k=>k+g.attributes[k].itemSize).join()+'|'+Math.floor(a[12]/48)+','+Math.floor(a[14]/48)+'|'+(im.receiveShadow?1:0)+im.renderOrder;
  let C=UZB.cells.get(key);if(!C)UZB.cells.set(key,C={L:[],at,mesh:null,t:0,s:null,sz:0});if(C.mesh||C.t+t>90000)return;C.L.push(im);C.t+=t;C.sz=Math.max(C.sz,uzSize(im));im.userData.uzC=C;C.s=null;}
function uzCellSphere(C){const b=new THREE.Box3(),q=new THREE.Box3();b.makeEmpty();for(const im of C.L){im.boundingSphere.getBoundingBox(q);b.union(q);}return C.s=b.getBoundingSphere(new THREE.Sphere());}
function uzBake(C){let nv=0,ni=0;for(const im of C.L){const g=im.geometry,v=g.attributes.position.count;nv+=v*im.count;ni+=(g.index?g.index.count:v)*im.count;}
  const out={};for(const k of C.at)out[k]=new Float32Array(nv*C.L[0].geometry.attributes[k].itemSize);const I=new Uint32Array(ni);let vo=0,io=0;const M=new THREE.Matrix4(),N=new THREE.Matrix3(),v=new THREE.Vector3();
  for(const im of C.L){const g=im.geometry,A=g.attributes,n=A.position.count,ix=g.index;for(let j=0;j<im.count;j++){M.fromArray(im.instanceMatrix.array,j*16);N.getNormalMatrix(M);
    for(const k of C.at){const B=A[k],s=B.itemSize,O=out[k];
      if(k==='position'||k==='normal'||k==='tangent')for(let i=0;i<n;i++){v.set(B.getX(i),B.getY(i),B.getZ(i));if(k==='position')v.applyMatrix4(M);else v.applyMatrix3(N).normalize();const o=(vo+i)*s;O[o]=v.x;O[o+1]=v.y;O[o+2]=v.z;if(s>3)O[o+3]=B.getW(i);}
      else for(let i=0;i<n;i++){const o=(vo+i)*s;O[o]=B.getX(i);if(s>1)O[o+1]=B.getY(i);if(s>2)O[o+2]=B.getZ(i);if(s>3)O[o+3]=B.getW(i);}}
    if(ix){const c=ix.count;for(let i=0;i<c;i++)I[io+i]=ix.getX(i)+vo;io+=c;}else{for(let i=0;i<n;i++)I[io+i]=i+vo;io+=n;}vo+=n;}}
  const G=new THREE.BufferGeometry();for(const k of C.at)G.setAttribute(k,new THREE.BufferAttribute(out[k],C.L[0].geometry.attributes[k].itemSize));G.setIndex(new THREE.BufferAttribute(I,1));G.boundingSphere=C.s.clone();
  const r=C.L[0],m=new THREE.InstancedMesh(G,r.material,1);m.setMatrixAt(0,new THREE.Matrix4());m.boundingSphere=C.s.clone();m.castShadow=false;m.receiveShadow=r.receiveShadow;m.renderOrder=r.renderOrder;m.matrixAutoUpdate=false;m.visible=false;m.name='uz137b';SC.add(m);C.mesh=m;UZB.n++;}
function uzCells(F,cx,cz){let made=false;UZB.cells.forEach(C=>{C.on=false;if(C.L.length<2){return;}const s=C.s||uzCellSphere(C),d=Math.hypot(s.center.x-cx,s.center.z-cz)-s.radius;
    if(d<=Math.min(F,Math.max(C.sz*100,48))){let near=false,vis=false;for(const im of C.L){if(im.parent!==SC)near=true;if(im.visible&&im.castShadow&&CFG.shadows)near=true;}
      if(!near){if(!FRUS.intersectsSphere(s)){C.on=true;}else if(C.mesh){C.on=vis=true;}else if(!made){made=true;uzBake(C);C.on=vis=true;}}
      if(C.mesh)C.mesh.visible=vis;}else if(C.mesh)C.mesh.visible=false;});}
const _uzS=new THREE.Sphere();
{const pc=propCull;propCull=function(){pc.apply(this,arguments);if(!uzOn()){uzHide();return;}
  const F=uzFar(),cx=CAM3.position.x,cz=CAM3.position.z;updFrustum();uzReg();
  // kendi başına gruplar (köprü, çadır, kule, balıkçı obası…)
  for(const e of PF.grps){const G=e.g;if(!G||!G.parent||G.visible)continue;const d=Math.hypot(G.position.x-cx,G.position.z-cz)-e.r;if(d<=Math.min(F,e.r*45))G.visible=true;}
  uzCells(F,cx,cz);let nb=0,nr=0;
  UZ.kinds.forEach(K=>{const L=[];let sig='',n=0;const lim=Math.min(F,Math.max(uzSize(K.regs[0]||_uzD)*100,48));
    for(const im of K.regs){const s=im.boundingSphere;if(!s)continue;if(im.userData.uzC&&im.userData.uzC.on){im.visible=false;continue;}const d=Math.hypot(s.center.x-cx,s.center.z-cz)-s.radius;
      if(d>lim){im.visible=false;continue;}
      if(im.visible&&im.castShadow&&CFG.shadows)continue; // yakın, gölgeli: kendi ağıyla
      im.visible=false;if(!FRUS.intersectsSphere(s))continue;L.push(im);n+=im.count;sig+=im.id+':'+im.instanceMatrix.version+',';}
    if(!L.length){if(K.mesh)K.mesh.visible=false;return;}
    if(L.length===1){L[0].visible=true;if(K.mesh)K.mesh.visible=false;nb++;nr++;return;}
    const M=uzMesh(K,n);M.visible=true;nb++;nr+=L.length;if(K.sig===sig)return;K.sig=sig;UZ.stat.fill++;
    let o=0;const A=M.instanceMatrix.array,C=M.instanceColor&&M.instanceColor.array;for(const im of L){A.set(im.instanceMatrix.array,o*16);if(C)C.set(im.instanceColor.array,o*3);o+=im.count;}
    M.count=n;M.instanceMatrix.updateRange.count=n*16;M.instanceMatrix.needsUpdate=true;if(C){M.instanceColor.updateRange.count=n*3;M.instanceColor.needsUpdate=true;}});
  UZ.stat.batch=nb;UZ.stat.reg=nr;};}
const _uzD={userData:{uzS:1}};
// canlılar: daha uzaktan görünür
{const iv=inView;inView=function(x,y,r=3){if(!uzOn())return iv(x,y,r);if(r<3)return iv(x,y,r);const E=(UZ.ent[CFG.quality]||75)*(r>=7?1.5:1);if(!near(x,y,E))return false;
  _fs.center.set(x*U,hW(x,y)+1,y*U);_fs.radius=r;return FRUS.intersectsSphere(_fs);};}
// Ayrıntı elemesi: gruplardaki (oba, köprü, çadır…) küçük parçalar ekranda ~9 pikselin altına düşünce çizilmez. visible yerine
// katman (layers) kullanılır; başka modüllerin görünürlük ayarlarına karışmaz. Liste 2 saniyede bir yenilenir, 1/12'si her karede işlenir.
const UZD={L:[],t:0,i:0,hid:0};const _uzV=new THREE.Vector3();
function uzScan(){const L=[];const pr=typeof LIVE!=='undefined'?LIVE:null,skip=new Set();if(pr)for(const v of pr.values())if(v&&v.R)skip.add(v.R.root);
  for(const c of SC.children){if(!(c.isGroup||c.type==='Object3D')||skip.has(c)||!c.visible)continue;let sk=false;const M=[];c.traverse(o=>{if(o.isSkinnedMesh)sk=true;else if(o.isMesh&&!o.isInstancedMesh&&o.geometry&&o.geometry.attributes.position)M.push(o);});
    if(sk){continue;}for(const o of M){const g=o.geometry;if(!g.boundingSphere)g.computeBoundingSphere();if(g.boundingSphere&&isFinite(g.boundingSphere.radius))L.push(o);}}
  const yeni=new Set(L);for(const o of UZD.L)if(o.userData.uzD&&!yeni.has(o)){o.userData.uzD=0;o.layers.enable(0);} // listeden çıkan parça gizli kalmasın
  UZD.L=L;}
function uzDetail(){const on=uzOn(),L=UZD.L;if(!on){if(UZD.hid){for(const o of L)if(o.userData.uzD){o.userData.uzD=0;o.layers.enable(0);}UZD.hid=0;}return;}
  if(now-UZD.t>2||now<UZD.t){UZD.t=now;uzScan();return;}
  const n=Math.ceil(L.length/12);for(let k=0;k<n&&L.length;k++){const o=L[UZD.i=(UZD.i+1)%L.length],s=o.geometry.boundingSphere,e=o.matrixWorld;
    _uzV.copy(s.center).applyMatrix4(e);const sc=Math.max(Math.hypot(e.elements[0],e.elements[1],e.elements[2]),Math.hypot(e.elements[4],e.elements[5],e.elements[6]),Math.hypot(e.elements[8],e.elements[9],e.elements[10])),d=_uzV.distanceTo(CAM3.position);
    const h=o.userData.uzD,lim=Math.max(45,s.radius*sc*2*130)*(h?.94:1);if(!h&&d>lim){o.userData.uzD=1;o.layers.disable(0);UZD.hid=1;}else if(h&&d<=lim){o.userData.uzD=0;o.layers.enable(0);}}}
{const pc=propCull;propCull=function(){pc.apply(this,arguments);try{uzDetail();}catch(e){}};}
// Ayarlar › Grafik: görüş mesafesi (Kısa ×0,6 · Normal · Çok uzak ×1,3)
const UZ_K={kisa:.6,normal:1,uzak:1.3};
{if(MB.on){Object.assign(UZ.far,MB.tab?{dusuk:80,orta:115,yuksek:150,ultra:180,sinematik:210}:{dusuk:62,orta:90,yuksek:120,ultra:150,sinematik:170});Object.assign(UZ.ent,MB.tab?{dusuk:32,orta:42,yuksek:52,ultra:60,sinematik:66}:{dusuk:26,orta:34,yuksek:44,ultra:52,sinematik:58});}
const f0=Object.assign({},UZ.far);for(const k in f0)Object.defineProperty(UZ.far,k,{get:()=>Math.round(f0[k]*(UZ_K[CFG.uzK]||1))});}
{const rs=renderSettings;renderSettings=function(){const r=rs.apply(this,arguments);try{const b=document.getElementById('setBody'),g=b&&b.querySelector('.gf136Row');
  if(g&&!b.querySelector('.uz137Row')){const d=document.createElement('div');d.className='uz137Row';d.style.cssText=g.style.cssText;
    d.innerHTML='<span>Görüş mesafesi</span><span style="display:flex;gap:6px">'+[['kisa','Kısa'],['normal','Normal'],['uzak','Çok uzak']].map(([k,t])=>`<button class="btn" data-uzk="${k}">${t}</button>`).join('')+'</span>';
    const up=()=>d.querySelectorAll('[data-uzk]').forEach(x=>{const on=(CFG.uzK||'normal')===x.dataset.uzk;x.style.cssText=on?'background:linear-gradient(#17786f,#0d4a45)!important;border-color:#5fe0cf!important':'';x.setAttribute('aria-pressed',on);});up();
    d.onclick=e=>{const k=e.target.closest('[data-uzk]');if(!k)return;CFG.uzK=k.dataset.uzk;try{saveCfg();}catch(e){}up();};g.after(d);}}catch(e){}return r;};}
