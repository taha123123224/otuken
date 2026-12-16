// ================= BN1 v10.21: gerçek binek modelleri (Akhal-Teke at, Sibirya kaplanı, altın aslan) =================
// Kullanıcının yüklediği USDZ modeller Blender ile GLB'ye çevrildi (dokular 1024/2048 WebP, ağır örgüler sadeleştirildi,
// aslana iskelet kuruldu). Modellerde yalnızca bekleme animasyonu olduğundan yürüyüş ve dörtnal kemiklere işlenen
// yordamsal bir yürüyüşle yapılır: bacak zincirleri (kalça/omuz → diz → bilek) adım evresine göre öne-arkaya salınır,
// havadaki bacak bükülür; yürüyüşte dört vuruşlu (SA-SÖ-SğA-SğÖ), dörtnalda dörtnal sırası. Boyun başı adımla iner kalkar,
// kuyruk sallanır, durunca nefes alır. Modeller ilk kullanılacağında yüklenir (veri/m_*.glb); yüklenene kadar eski model görünür.
const BN={src:{},busy:{},v:0};
const BN_DEF={
  horse:{f:'m_at.glb',fwd:'z',back:1.46,rB:.35,sdX:0,legs:{FL:['n75','n76','n77','n78','n79'],FR:['n83','n84','n85','n86','n87'],HL:['n96','n97','n98','n99'],HR:['n101','n102','n103','n104']},neck:['n33','n34','n35','n36','n37','n38'],tail:['n20','n21','n22','n23','n24'],root:'n19'},
  kaplan:{f:'m_kaplan.glb',fwd:'z',back:.83,rB:.30,sdX:-.02,legs:{FL:['n120','n121','n122','n124'],FR:['n141','n142','n143','n145'],HL:['n34','n35','n36'],HR:['n52','n53','n54']},neck:['n77','n78','n79','n80'],tail:['n25','n26','n27','n28','n29','n30'],root:'n24'},
  aslan:{f:'m_aslan.glb',fwd:'-x',back:.50,rB:.29,sdX:.04,legs:{FL:['legFL_u','legFL_l','legFL_f'],FR:['legFR_u','legFR_l','legFR_f'],HL:['legBL_u','legBL_l','legBL_f'],HR:['legBR_u','legBR_l','legBR_f']},neck:['neck','head'],tail:['tail1','tail2'],root:'hips'}};
function bnMakeSaddle(body,R,rB,sdX){
  const sd=new THREE.Group();body.add(sd);sd.position.set(sdX||0,1.36,0);
  const red=mat('#821e18'),gold=mat('#dfb250',{metal:1}),lea=mat('#3e2516'),lea2=mat('#24160c'),ir=mat('#949aa4',{metal:1});
  const rad=rB||.32;
  const drape=new THREE.Mesh(new THREE.CylinderGeometry(rad,rad,.72,24,1,true,Math.PI/2-1.22,2.44),red);
  drape.material.side=THREE.DoubleSide;drape.rotation.z=Math.PI/2;drape.position.y=-rad+.035;drape.castShadow=true;sd.add(drape);
  for(const z of [-1,1]){
    const hem=new THREE.Mesh(new THREE.BoxGeometry(.72,.035,.02),gold);hem.position.set(0,-rad+.035+Math.cos(1.22)*rad,z*Math.sin(1.22)*(rad+.006));hem.rotation.x=z*1.22;sd.add(hem);
    const st=new THREE.Mesh(new THREE.BoxGeometry(.035,.3,.012),lea2);st.position.set(.06,-.14,z*(rad+.02));sd.add(st);
    const sr=new THREE.Mesh(new THREE.TorusGeometry(.05,.012,6,12),ir);sr.position.set(.06,-.3,z*(rad+.055));sd.add(sr);if(R)R['stir'+(z<0?'L':'R')]=sr;}
  const se=new THREE.Mesh(new THREE.CylinderGeometry(.2,.23,.09,16),lea);se.scale.set(1.25,1,.92);se.position.y=.055;se.castShadow=true;sd.add(se);
  const cant=new THREE.Mesh(new THREE.TorusGeometry(.12,.035,8,14,Math.PI),lea);cant.position.set(-.2,.1,0);cant.rotation.y=Math.PI/2;sd.add(cant);
  const pom=new THREE.Mesh(new THREE.CylinderGeometry(.03,.045,.13,10),lea);pom.position.set(.22,.13,0);pom.rotation.z=-.3;sd.add(pom);
  const pk=new THREE.Mesh(new THREE.SphereGeometry(.035,10,8),gold);pk.position.set(.245,.2,0);sd.add(pk);
  const gir=new THREE.Mesh(new THREE.TorusGeometry(rad+.02,.022,6,24,Math.PI),lea2);gir.position.set(.1,-rad+.035,0);gir.rotation.set(0,Math.PI/2,Math.PI);sd.add(gir);
  if(R)R.saddle=sd;return sd;}
function bnLoad(k){const D=BN_DEF[k];if(!D||BN.src[k]||BN.busy[k]||typeof GLTFLoader==='undefined')return;BN.busy[k]=1;
  new GLTFLoader().load('veri/'+D.f+'?v='+(window.OTUKEN_SURUM||''),g=>{g.scene.traverse(o=>{if(o.isMesh){o.castShadow=true;o.receiveShadow=true;o.frustumCulled=false;const ms=Array.isArray(o.material)?o.material:[o.material];
      for(const m of ms){if(m.map)m.map.anisotropy=16;if(m.alphaTest===0&&m.transparent&&m.map){m.alphaTest=.45;m.transparent=false;}if('envMapIntensity' in m&&typeof ENVMAP!=='undefined'&&ENVMAP){m.envMap=ENVMAP;m.envMapIntensity=.52;}}}});
    BN.src[k]=g.scene;BN.v++;lastPres='';if(typeof YDI!=='undefined'){YDI.c.clear();YDI.busy.clear();}if(typeof MKA!=='undefined')MKA.clear();if(typeof iconCache!=='undefined'){for(const [k2] of [...iconCache])if(/^(horse_cert|m_|x_pet)/.test(k2))iconCache.delete(k2);}try{const stEl=document.getElementById('mtStable');if(stEl&&!stEl.hidden&&typeof mtRenderStable==='function')mtRenderStable();}catch(e){}},undefined,e=>{console.warn('binek',k,e);BN.busy[k]=0;});}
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
    const ks=(f2.x-f0.x)<=0?1:-1;
    // her alt eklem için bükülme yönü: anatomik yöne göre (ön: dirsek öne, diz ve bilek geri; arka: stifle geri, sinir öne, bilek geri)
    const front=key[0]==='F',n=L.length,DIR=front?(n>=5?[0,1,-1,-1,-1]:[0,1,-1,-1]):(n>=4?[0,-1,1,-1]:[0,-1,1]);
    const fl=L.map((j,i)=>{if(!i)return 0;const x0=footW(L).x;j.b.quaternion.premultiply(new THREE.Quaternion().setFromAxisAngle(j.ax,.25));inner.updateMatrixWorld(true);const x1=footW(L).x;j.b.quaternion.copy(j.q0);inner.updateMatrixWorld(true);return ((x1-x0)>=0?1:-1)*(DIR[i]||-1);});
    R.legs.push({key,L,sgn,ks,fl,front:key[0]==='F',left:key[1]==='L'});}
  R.neck=(D.neck||[]).map(nm=>prep(bones[nm],lat)).filter(Boolean);R.tail=(D.tail||[]).map(nm=>prep(bones[nm],up)).filter(Boolean);
  // kuyruk aşağı sarksın: ilk kemiği yan eksende, ucu aşağı inecek yöne büker
  R.tailD=(D.tail||[]).map(nm=>prep(bones[nm],lat)).filter(Boolean);if(R.tailD.length){const tp=()=>{const v=new THREE.Vector3();R.tailD[R.tailD.length-1].b.getWorldPosition(v);return v.y;};const y0=tp();const t0=R.tailD[0];t0.b.quaternion.premultiply(new THREE.Quaternion().setFromAxisAngle(t0.ax,.3));inner.updateMatrixWorld(true);R.tailS=tp()<y0?1:-1;t0.b.quaternion.copy(t0.q0);inner.updateMatrixWorld(true);}R.rootB=prep(bones[D.root],lat);
  // eyer (tüm gerçek bineklerde omurgaya tam oturan Osmanlı eyeri)
  bnMakeSaddle(body,R,D.rB||(k==='horse'?.35:.30),D.sdX||0);
  return R;}
// yürüyüş (dört vuruş) ve dörtnal (dönel, asılı evreli) için faz farkları, basma oranı
const BN_WALK={HL:0,FL:.25,HR:.5,FR:.75},BN_RUN={HL:0,HR:.1,FL:.36,FR:.46};const _bnq=new THREE.Quaternion(),_bnv=new THREE.Vector3();
const bnSm=t=>t*t*(3-2*t);
// bir bacağın faz p'deki açıları: [üst salınım, eklem bükümleri...]; basışta bacak düz ve geriye süpürür, salınımda katlanıp öne gelir
function bnLeg(l,p,duty,amp,run,mv){let sw,flex;if(p<duty){const t=p/duty;sw=amp*(1-2*t);flex=Math.sin(t*Math.PI)*.08*(1+run);}
  else{const t=(p-duty)/(1-duty);sw=amp*(-1+2*bnSm(t));flex=Math.sin(Math.pow(t,.8)*Math.PI);}
  const n=l.L.length,out=[l.sgn*sw*mv];
  // ön bacak: dirsek az, diz (carpus) çok, bilek orta; arka: diz az, sinir (hock) çok, bilek orta
  const W=l.front?(n>=5?[0,.35,1.3,.85,.45]:[0,.5,1.2,.7]):(n>=4?[0,.55,1.0,.6]:[0,.6,1.0]),K=(.8+.5*run)*mv;
  for(let i=1;i<n;i++)out.push(l.fl[i]*flex*(W[i]||.5)*K);
  // arka bacağın üst kemiği salınım sonunda öne uzanır
  return out;}
function bnAnim(R,st){const A=R.A,dt=Math.min(.05,typeof FRAMEDT!=='undefined'&&FRAMEDT>0?FRAMEDT:.016);R.root.rotation.y=-st.face;
  R.root.getWorldPosition(_bnv);if(A.px!=null){const v=Math.hypot(_bnv.x-A.px,_bnv.z-A.pz)/dt;A.v+=(Math.min(v,16)-A.v)*Math.min(1,dt*5);}A.px=_bnv.x;A.pz=_bnv.z;
  const v=st.moving===false&&A.v<.3?0:A.v;A.run=(A.run||0)+((v>4.2?1:0)-(A.run||0))*Math.min(1,dt*4);const run=A.run,mv=clamp(v/1.2,0,1);
  // adım uzunluğu ile hız eşleşir: kayma yok
  const stride=1.55+run*1.9;A.ph=(A.ph+dt*(v>.05?Math.max(.6,v/stride):0))%1;
  const duty=.62-run*.24,amp=(.3+.26*run);
  for(const l of R.legs){const off=BN_WALK[l.key]*(1-run)+BN_RUN[l.key]*run,p=(A.ph+off+1)%1;const ang=bnLeg(l,p,duty,amp,run,mv);
    l.L.forEach((j,i)=>{const a=ang[i]||0;j.b.quaternion.copy(j.q0);if(a)j.b.quaternion.premultiply(_bnq.setFromAxisAngle(j.ax,a));});}
  // gövde: yürürken hafif iki vuruşlu inip kalkma; dörtnalda asılı evrede yükselir, gövde öne-arkaya yatar
  const g=A.ph*TAU,walkBob=(.025*Math.abs(Math.sin(g*2)))*(1-run)*mv,galBob=(.09*Math.max(0,Math.sin(g-1.2))-.02)*run*mv,br=Math.sin(now*1.6)*.012*(1-mv);
  R.body.position.y=walkBob+galBob+br;R.body.rotation.z=Math.sin(g+.6)*.06*run*mv;
  if(R.rootB){R.rootB.b.quaternion.copy(R.rootB.q0).premultiply(_bnq.setFromAxisAngle(R.rootB.ax,Math.sin(g+.4)*.05*run*mv));}
  const nod=Math.sin(g*(run>.5?1:2)+2.2)*(.05+.08*run)*mv+Math.sin(now*.9)*.02*(1-mv);
  R.neck.forEach((j,i)=>{j.b.quaternion.copy(j.q0).premultiply(_bnq.setFromAxisAngle(j.ax,nod/Math.max(1,R.neck.length/2)));});
  R.tail.forEach((j,i)=>{j.b.quaternion.copy(j.q0);const d=R.tailD&&R.tailD[i];if(d)j.b.quaternion.premultiply(_bnq.setFromAxisAngle(d.ax,R.tailS*((i?.18:.75)*(1-run*.45*mv))));j.b.quaternion.premultiply(_bnq.setFromAxisAngle(j.ax,Math.sin(now*2.2-i*.6)*.06*(1+mv)));});}
// at: varsayılan binek artık Akhal-Teke
{const bh=buildHorse;buildHorse=function(){bnLoad('horse');const R=BN.src.horse?bnBuild('horse'):null;return R||bh.apply(this,arguments);};}
{const am=animHorse;animHorse=function(R,st){if(R&&R.bn)return bnAnim(R,st);return am.apply(this,arguments);};}
// kaplan ve aslan: gerçek modeller
if(typeof MOUNTS!=='undefined'){MOUNTS.kaplan.glb='kaplan';MOUNTS.aslan.glb='aslan';
  const bm=buildMount;buildMount=function(k){const D=MOUNTS[k];if(D&&D.glb){bnLoad(D.glb);const R=BN.src[D.glb]?bnBuild(D.glb):null;if(R)return R;}return bm.apply(this,arguments);};}
// at artık markette satılmaz
{const i=MK.findIndex(m=>m.id==='m_horse');if(i>=0)MK.splice(i,1);}
// Sahip olunan veya aktif gerçek 3B binekleri açılışta ön-yükle (aslan/kaplan seçildiğinde anında gerçek model gelsin)
function bnPreloadOwned(){try{bnLoad('horse');if(typeof P!=='undefined'&&P){if(P.mountK&&MOUNTS[P.mountK]&&MOUNTS[P.mountK].glb)bnLoad(MOUNTS[P.mountK].glb);
  for(const k of (P.mounts||[]))if(MOUNTS[k]&&MOUNTS[k].glb)bnLoad(MOUNTS[k].glb);
  for(const it of (P.inv||[]))if(it&&ITEMS[it.id]&&ITEMS[it.id].type==='mountx'){const mk=ITEMS[it.id].mount;if(MOUNTS[mk]&&MOUNTS[mk].glb)bnLoad(MOUNTS[mk].glb);}}}catch(e){}}
setTimeout(bnPreloadOwned,2500);
setInterval(()=>{try{if(typeof P!=='undefined'&&P&&state==='play'&&P.mountK&&MOUNTS[P.mountK]&&MOUNTS[P.mountK].glb&&!BN.src[MOUNTS[P.mountK].glb])bnLoad(MOUNTS[P.mountK].glb);}catch(e){}},3500);
