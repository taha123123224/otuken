// ================= BN1 v10.21: gerçek binek modelleri (Akhal-Teke at, Sibirya kaplanı, altın aslan) =================
// Kullanıcının yüklediği USDZ modeller Blender ile GLB'ye çevrildi (dokular 1024/2048 WebP, ağır örgüler sadeleştirildi,
// aslana iskelet kuruldu). Modellerde yalnızca bekleme animasyonu olduğundan yürüyüş ve dörtnal kemiklere işlenen
// yordamsal bir yürüyüşle yapılır: bacak zincirleri (kalça/omuz → diz → bilek) adım evresine göre öne-arkaya salınır,
// havadaki bacak bükülür; yürüyüşte dört vuruşlu (SA-SÖ-SğA-SğÖ), dörtnalda dörtnal sırası. Boyun başı adımla iner kalkar,
// kuyruk sallanır, durunca nefes alır. Modeller ilk kullanılacağında yüklenir (veri/m_*.glb); yüklenene kadar eski model görünür.
const BN={src:{},busy:{},v:0};
const BN_DEF={
  horse:{f:'m_at.glb',fwd:'z',back:1.46,legs:{FL:['n75','n76','n77','n78','n79'],FR:['n83','n84','n85','n86','n87'],HL:['n96','n97','n98','n99'],HR:['n101','n102','n103','n104']},neck:['n33','n34','n35','n36','n37','n38'],tail:['n20','n21','n22','n23','n24'],root:'n19'},
  kaplan:{f:'m_kaplan.glb',fwd:'z',back:.83,legs:{FL:['n120','n121','n122','n124'],FR:['n141','n142','n143','n145'],HL:['n34','n35','n36'],HR:['n52','n53','n54']},neck:['n77','n78','n79','n80'],tail:['n25','n26','n27','n28','n29','n30'],root:'n24'},
  aslan:{f:'m_aslan.glb',fwd:'-x',back:null,legs:{FL:['legFL_u','legFL_l','legFL_f'],FR:['legFR_u','legFR_l','legFR_f'],HL:['legBL_u','legBL_l','legBL_f'],HR:['legBR_u','legBR_l','legBR_f']},neck:['neck','head'],tail:['tail1','tail2'],root:'hips'}};
function bnLoad(k){const D=BN_DEF[k];if(!D||BN.src[k]||BN.busy[k]||typeof GLTFLoader==='undefined')return;BN.busy[k]=1;
  new GLTFLoader().load('veri/'+D.f+'?v='+(window.OTUKEN_SURUM||''),g=>{g.scene.traverse(o=>{if(o.isMesh){o.castShadow=true;o.receiveShadow=true;o.frustumCulled=false;const ms=Array.isArray(o.material)?o.material:[o.material];
      for(const m of ms){if(m.map)m.map.anisotropy=8;if(m.alphaTest===0&&m.transparent&&m.map){m.alphaTest=.45;m.transparent=false;}if('envMapIntensity' in m&&typeof ENVMAP!=='undefined'&&ENVMAP){m.envMap=ENVMAP;m.envMapIntensity=.45;}}}});
    BN.src[k]=g.scene;BN.v++;lastPres='';},undefined,e=>{console.warn('binek',k,e);BN.busy[k]=0;});}
function bnBuild(k){const D=BN_DEF[k],src=BN.src[k];if(!src)return null;const root=new THREE.Group(),body=grp(root),inner=SkeletonUtils.clone(src);body.add(inner);
  inner.rotation.y=D.fwd==='z'?Math.PI/2:D.fwd==='-z'?-Math.PI/2:D.fwd==='-x'?Math.PI:0;
  inner.updateMatrixWorld(true);const bx=new THREE.Box3().setFromObject(inner),sz=bx.getSize(new THREE.Vector3());const H0=sz.y;
  const bones={};inner.traverse(o=>{if(o.isBone)bones[o.name]=o;});
  const back0=D.back!=null?D.back:.62*H0;const s=1.36/back0;inner.scale.multiplyScalar(s);inner.updateMatrixWorld(true);const b2=new THREE.Box3().setFromObject(inner);
  // ayak noktalarının ortası eyerin altına gelsin
  const legC=new THREE.Vector3();let n=0;for(const L of Object.values(D.legs)){const b=bones[L[0]];if(b){const v=new THREE.Vector3();b.getWorldPosition(v);legC.add(v);n++;}}if(n)legC.divideScalar(n);
  inner.position.x-=legC.x;inner.position.z-=legC.z;inner.position.y-=b2.min.y;inner.updateMatrixWorld(true);
  const R={root,body,inner,bn:k,bones,legs:[],A:{v:0,ph:0},_coat:1,len:sz.x*s};
  // eksen: gövdenin yan ekseni (dünya z); her kemik için ebeveyn uzayında hesaplanır
  const lat=new THREE.Vector3(0,0,1),up=new THREE.Vector3(0,1,0),q=new THREE.Quaternion();
  const prep=(b,ax)=>{if(!b)return null;b.parent.getWorldQuaternion(q);const a=ax.clone().applyQuaternion(q.clone().invert()).normalize();return {b,q0:b.quaternion.clone(),ax:a};};
  const footW=(L)=>{const v=new THREE.Vector3();L[L.length-1].b.getWorldPosition(v);return v;};
  for(const [key,names] of Object.entries(D.legs)){const L=names.map(nm=>prep(bones[nm],lat)).filter(Boolean);if(L.length<3)continue;
    // yön işaretleri: üst kemiği + döndürünce ayak öne mi gidiyor, alt eklem + bükünce ayak geri mi gidiyor
    const f0=footW(L);const t=new THREE.Quaternion().setFromAxisAngle(L[0].ax,.3);L[0].b.quaternion.premultiply(t);inner.updateMatrixWorld(true);const f1=footW(L);L[0].b.quaternion.copy(L[0].q0);
    const sgn=(f1.x-f0.x)>=0?1:-1;const j=L[1];j.b.quaternion.premultiply(new THREE.Quaternion().setFromAxisAngle(j.ax,.4));inner.updateMatrixWorld(true);const f2=footW(L);j.b.quaternion.copy(j.q0);inner.updateMatrixWorld(true);
    const ks=(f2.x-f0.x)<=0?1:-1;R.legs.push({key,L,sgn,ks,front:key[0]==='F',left:key[1]==='L'});}
  R.neck=(D.neck||[]).map(nm=>prep(bones[nm],lat)).filter(Boolean);R.tail=(D.tail||[]).map(nm=>prep(bones[nm],up)).filter(Boolean);R.rootB=prep(bones[D.root],lat);
  // eyer
  {const sd=new THREE.Group();body.add(sd);sd.position.set(0,1.36,0);const red=mat('#7a1f1a'),gold=mat('#d2a84a',{metal:1}),lea=mat('#3b2416');
    const bl=new THREE.Mesh(new THREE.BoxGeometry(.7,.04,.8),red);bl.castShadow=true;sd.add(bl);const tr=new THREE.Mesh(new THREE.BoxGeometry(.72,.014,.82),gold);tr.position.y=-.014;sd.add(tr);
    const se=new THREE.Mesh(new THREE.CylinderGeometry(.2,.22,.1,14),lea);se.scale.set(1.2,1,.95);se.position.y=.06;se.castShadow=true;sd.add(se);R.saddle=sd;}
  return R;}
const BN_WALK={FL:.25,FR:.75,HL:0,HR:.5},BN_RUN={FL:.45,FR:.57,HL:0,HR:.12};const _bnq=new THREE.Quaternion(),_bnv=new THREE.Vector3();
function bnAnim(R,st){const A=R.A,dt=Math.min(.05,typeof FRAMEDT!=='undefined'&&FRAMEDT>0?FRAMEDT:.016);R.root.rotation.y=-st.face;
  R.root.getWorldPosition(_bnv);if(A.px!=null){const v=Math.hypot(_bnv.x-A.px,_bnv.z-A.pz)/dt;A.v+=(Math.min(v,14)-A.v)*Math.min(1,dt*6);}A.px=_bnv.x;A.pz=_bnv.z;
  const v=st.moving===false&&A.v<.3?0:A.v,run=clamp((v-3.2)/2.5,0,1),mv=clamp(v/1.4,0,1);A.ph=(A.ph+dt*(v>.05?(.55+v*.17)*(1-run*.25):0))%1;
  for(const l of R.legs){const off=BN_WALK[l.key]*(1-run)+BN_RUN[l.key]*run,p=(A.ph+off)%1,c=Math.cos(p*TAU),s2=Math.sin(p*TAU);
    const amp=(.32+.28*run)*mv,lift=Math.max(0,s2)*mv;
    const ang=[l.sgn*amp*c,-l.ks*lift*(l.front?.9:.7),l.ks*lift*(l.front?.5:.8),-l.ks*lift*.3];
    l.L.forEach((j,i)=>{const a=ang[i]||0;j.b.quaternion.copy(j.q0);if(a)j.b.quaternion.premultiply(_bnq.setFromAxisAngle(j.ax,a));});}
  const bob=Math.abs(Math.sin(A.ph*TAU*2))*(.04+.1*run)*mv,br=Math.sin(now*1.6)*.012*(1-mv);R.body.position.y=bob*1.2+br;
  if(R.rootB){R.rootB.b.quaternion.copy(R.rootB.q0).premultiply(_bnq.setFromAxisAngle(R.rootB.ax,Math.sin(A.ph*TAU*2)*.05*run));}
  R.neck.forEach((j,i)=>{j.b.quaternion.copy(j.q0).premultiply(_bnq.setFromAxisAngle(j.ax,(Math.sin(A.ph*TAU*2+.8)*(.04+.06*run)*mv+Math.sin(now*.9)*.02*(1-mv))/Math.max(1,R.neck.length/3)));});
  R.tail.forEach((j,i)=>{j.b.quaternion.copy(j.q0).premultiply(_bnq.setFromAxisAngle(j.ax,Math.sin(now*2.2-i*.6)*.08*(1+mv)));});}
// at: varsayılan binek artık Akhal-Teke
{const bh=buildHorse;buildHorse=function(){bnLoad('horse');const R=BN.src.horse?bnBuild('horse'):null;return R||bh.apply(this,arguments);};}
{const am=animHorse;animHorse=function(R,st){if(R&&R.bn)return bnAnim(R,st);return am.apply(this,arguments);};}
// kaplan ve aslan: gerçek modeller
if(typeof MOUNTS!=='undefined'){MOUNTS.kaplan.glb='kaplan';MOUNTS.aslan.glb='aslan';
  const bm=buildMount;buildMount=function(k){const D=MOUNTS[k];if(D&&D.glb){bnLoad(D.glb);const R=BN.src[D.glb]?bnBuild(D.glb):null;if(R)return R;}return bm.apply(this,arguments);};}
// at artık markette satılmaz
{const i=MK.findIndex(m=>m.id==='m_horse');if(i>=0)MK.splice(i,1);}
setTimeout(()=>{try{bnLoad('horse');}catch(e){}},4000);
