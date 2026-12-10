// ================= TK1 v10.29: Tripo karakter gövdeleri =================
// Her sınıfın görünür gövdesi Tripo Studio'da üretilmiş, Mixamo iskeletiyle riglenmiş tek parça modeldir (veri/k_<sınıf>.glb).
// Gizli hero iskeleti tüm animasyonları (yürüme, koşma, kılıç, büyü, binicilik) oynatmaya devam eder; Tripo gövdesi her kare
// kemik kemik onu izler (ch1'deki Quaternius gövdesiyle aynı yöntem). Model yoksa ya da yüklenemezse eski gövde kullanılır.
// Hazır zırhlı oldukları için eski yordamsal zırh parçaları (ar1) ve eqv'nin çizme/kolluk/bacak parçaları bu gövdelere eklenmez;
// kask, pelerin, kalkan, kolye ve silahlar eklenir.
const TK={src:{},busy:{},fail:{},files:{war:'k_war.glb',nin:'k_nin.glb',sura:'k_sura.glb',sham:'k_sham.glb'}};
function tkLoad(c){if(TK.src[c]||TK.busy[c]||TK.fail[c]||!TK.files[c]||typeof GLTFLoader==='undefined')return;TK.busy[c]=1;
  new GLTFLoader().load('veri/'+TK.files[c]+'?v='+(window.OTUKEN_SURUM||''),g=>{TK.src[c]=g;TK.busy[c]=0;},undefined,e=>{TK.fail[c]=1;TK.busy[c]=0;console.warn('tripo gövdesi yüklenemedi',c,e);});}
function tkPreload(){for(const c in TK.files)tkLoad(c);}
function tkUse(o){return !!(o&&o.pc&&!o.vill&&CFG.tripo!==false&&TK.src[o.cls]&&!/tkoff/.test(location.search));}
const _tkq=new THREE.Quaternion(),_tkv=new THREE.Vector3();
function tkAttach(R,o){const src=TK.src[o.cls];const sc=SkeletonUtils.clone(src.scene);const byM={},bones={},mats=[],skinned=[];
  sc.traverse(k=>{if(k.isBone)byM[k.name.replace(/^mixamorig[:_]?/i,'')]=k;});
  for(const [u,m] of HC_MAP)if(byM[m])bones[u]=byM[m];
  if(!bones.pelvis||!bones.Head||!bones.upperarm_l||!bones.upperarm_r)throw new Error('tripo iskeleti eksik');
  sc.traverse(k=>{if(!k.isMesh)return;const ms=Array.isArray(k.material)?k.material:[k.material];const nm=ms.map(m=>{const c=m.clone();c.envMap=typeof ENVMAP!=='undefined'?ENVMAP:null;c.envMapIntensity=.75;if(!c.emissive)c.emissive=new THREE.Color(0);mats.push(c);return c;});
    k.material=Array.isArray(k.material)?nm:nm[0];k.castShadow=true;k.receiveShadow=true;k.frustumCulled=false;if(k.isSkinnedMesh)skinned.push(k);});
  const holder=new THREE.Group();R.root.add(holder);holder.add(sc);
  R.root.updateMatrixWorld(true);const b=R.bones,rl=x=>R.root.worldToLocal(x.getWorldPosition(new THREE.Vector3()));
  const hR=rl(b.RightArm).sub(rl(b.LeftArm)),uR=rl(bones.upperarm_r).sub(rl(bones.upperarm_l));holder.rotation.y=Math.atan2(hR.x,hR.z)-Math.atan2(uR.x,uR.z);
  R.root.updateMatrixWorld(true);// boy: tepe kemiğine göre; Tripo modeli metre biriminde gelir
  const k=rl(b.Head).y/Math.max(.01,rl(bones.Head).y);holder.scale.setScalar(k);
  R.root.updateMatrixWorld(true);const ph=rl(b.Hips),pu=rl(bones.pelvis);holder.position.set(ph.x-pu.x,0,ph.z-pu.z);R.root.updateMatrixWorld(true);
  const hb=n=>n==='Hips'?b.Hips:(b[n]||R.inner.getObjectByName('mixamorig'+n));const hip0=b.Hips.position.clone();
  for(const [u,h] of HC_MAP){const ub=bones[u],hh=hb(h);if(!ub||!hh)continue;ub.getWorldPosition(_tkv);hh.parent.updateWorldMatrix(true,false);hh.position.copy(hh.parent.worldToLocal(_tkv));hh.updateMatrixWorld(true);}
  const dHip=b.Hips.position.clone().sub(hip0);
  const ck='tk'+o.cls;HC.clips=HC.clips||{};if(!HC.clips[ck])HC.clips[ck]={};R.mixer.stopAllAction();
  for(const nm of ['Idle','Walk','Run']){let c=HC.clips[ck][nm];if(!c){c=HERO.clips[nm].clone();for(const t of c.tracks)if(/Hips\.position$/.test(t.name))for(let i=0;i<t.values.length;i+=3){t.values[i]+=dHip.x;t.values[i+1]+=dHip.y;t.values[i+2]+=dHip.z;}HC.clips[ck][nm]=c;}
    const a=R.mixer.clipAction(c);a.play();a.setEffectiveWeight(nm==='Idle'?1:0);R.act[nm]=a;}
  if(R.CL){for(const s of ['hR','hL'])if(R[s]&&R[s].grip)R[s].grip.removeFromParent();for(const s of ['hR','hL'])if(R[s])for(const j of R[s].J)j.b.quaternion.copy(j.q0);
    R.root.updateMatrixWorld(true);R.hR=handRig(R,1);R.hL=handRig(R,-1);try{ualHeroRest(R);}catch(e){}}
  R.root.updateMatrixWorld(true);R.root.getWorldQuaternion(_tkq).invert();const pairs=[];let nb=0;
  for(const [u,h] of HC_MAP){const ub=bones[u],hh=hb(h);if(!ub||!hh)continue;const h0i=_tkq.clone().multiply(hh.getWorldQuaternion(new THREE.Quaternion())).invert(),u0=_tkq.clone().multiply(ub.getWorldQuaternion(new THREE.Quaternion()));pairs.push({u:ub,h:hh,h0i,u0});if(!/_0\d_[lr]$/.test(u))nb=pairs.length;}
  R.body.visible=false;if(R.head)R.head.visible=false;if(R._bf)for(const f of Object.values(R._bf))f.traverse(m=>{if(m.isMesh)m.visible=false;});
  R.hc={sc,holder,bones,pairs,mats,skinned,pel:bones.pelvis,sx:'m',nb,tk:1};
  hcHead(R,Object.assign({},o,{cls:'tk'}),{sx:'m'});
  try{if(typeof gxApply==='function')gxApply(R.root);}catch(e){}R.wsc=(R.wsc||1.2)*.72;}
{const ha=hcAttach;hcAttach=function(R,o){if(tkUse(o)){try{return tkAttach(R,o);}catch(e){console.warn('tripo gövdesi',e);TK.err=(TK.err||'')+e.message+' ';if(R.hc&&R.hc.holder)R.hc.holder.removeFromParent();R.hc=null;}}return ha(R,o);};}
// modeller hazır olunca karakterler yeniden kurulsun diye imzaya eklenir
{const ap=appearP;appearP=function(){const o=ap.apply(this,arguments);try{o.tk=TK.src[o.cls]?1:0;}catch(e){}return o;};}
{const ao=appearO;appearO=function(x){const o=ao(x);try{o.tk=TK.src[o.cls]?1:0;}catch(e){}return o;};}
{const hi=heroInit;heroInit=function(){const r=hi.apply(this,arguments);try{tkPreload();}catch(e){}return r;};}
// ---- Tripo silahları: kılıç, iki elli kılıç, hançer, yelpaze (veri/s_*.glb). Yönleri yüklenirken otomatik düzeltilir:
// en uzun eksen dikeye, kabza aşağı (balçak = en geniş kesit), tutuş noktası balçağın hemen altı.
const TKW={files:{sword:'s_kilic.glb',big:'s_buyuk.glb',dagger:'s_hancer.glb',fan:'s_yelpaze.glb'},len:{sword:1.25,big:1.75,dagger:.62},src:{},busy:{},fail:{},n:0};
function tkwLoad(s){if(TKW.src[s]||TKW.busy[s]||TKW.fail[s]||typeof GLTFLoader==='undefined')return;TKW.busy[s]=1;
  new GLTFLoader().load('veri/'+TKW.files[s]+'?v='+(window.OTUKEN_SURUM||''),g=>{try{TKW.src[s]=tkwPrep(s,g.scene);TKW.n++;}catch(e){TKW.fail[s]=1;console.warn('silah',s,e);}TKW.busy[s]=0;},undefined,e=>{TKW.fail[s]=1;TKW.busy[s]=0;});}
function tkwPrep(sub,scene){scene.updateMatrixWorld(true);const P=[];const v=new THREE.Vector3();
  scene.traverse(m=>{if(!m.isMesh)return;const pa=m.geometry.attributes.position;const st=Math.max(1,Math.floor(pa.count/4000));for(let i=0;i<pa.count;i+=st){v.fromBufferAttribute(pa,i).applyMatrix4(m.matrixWorld);P.push(v.clone());}m.castShadow=true;});
  const inner=new THREE.Group();inner.add(scene);const outer=new THREE.Group();outer.add(inner);
  const c=new THREE.Vector3();for(const p of P)c.add(p);c.multiplyScalar(1/P.length);
  if(sub==='fan'){const b=new THREE.Box3().setFromPoints(P),sz=b.getSize(new THREE.Vector3());const s=.95/Math.max(sz.z,sz.x,.01);inner.scale.setScalar(s);inner.position.set(-c.x*s,-b.min.y*s-.06,-c.z*s);return outer;}
  // ana eksen (kuvvet yinelemesi)
  const C=[0,0,0,0,0,0,0,0,0];for(const p of P){const d=[p.x-c.x,p.y-c.y,p.z-c.z];for(let i=0;i<3;i++)for(let j=0;j<3;j++)C[i*3+j]+=d[i]*d[j];}
  let a=new THREE.Vector3(.3,1,.2).normalize();for(let k=0;k<40;k++){a=new THREE.Vector3(C[0]*a.x+C[1]*a.y+C[2]*a.z,C[3]*a.x+C[4]*a.y+C[5]*a.z,C[6]*a.x+C[7]*a.y+C[8]*a.z).normalize();}
  let t0=1e9,t1=-1e9;const T=P.map(p=>{const t=p.clone().sub(c).dot(a);t0=Math.min(t0,t);t1=Math.max(t1,t);return t;});
  const N=24,wd=new Array(N).fill(0);P.forEach((p,i)=>{const t=T[i];const k=Math.min(N-1,Math.floor((t-t0)/(t1-t0+1e-9)*N));const r=p.clone().sub(c).sub(a.clone().multiplyScalar(t)).length();if(r>wd[k])wd[k]=r;});
  let gk=0;for(let k=0;k<N;k++)if(wd[k]>wd[gk])gk=k;let flip=gk>=N/2;if(flip){a.negate();gk=N-1-gk;}
  const L=t1-t0,tGuard=(flip?-t1:t0)+ (gk+.5)/N*L;// eksen boyunca balçak konumu (kabza ucundan)
  const q=new THREE.Quaternion().setFromUnitVectors(a,new THREE.Vector3(0,1,0));const base=(flip?-t1:t0);// kabza ucu
  const tGrip=base+(tGuard-base)*.5;const s=(TKW.len[sub]||1.2)/L;
  inner.quaternion.copy(q);inner.scale.setScalar(s);const off=c.clone().add(a.clone().multiplyScalar(tGrip)).applyQuaternion(q).multiplyScalar(s);inner.position.copy(off.negate());
  outer.userData.tipY=(base+L-tGrip)*s;outer.userData.baseY=(tGuard-tGrip)*s;return outer;}
function tkwBuild(sub,tier,plus){const S=TKW.src[sub];if(!S)return null;const g=SkeletonUtils?S.clone(true):S.clone(true);const col=TIER_COL[tier]||'#c0c6cc';
  if((plus|0)>=7){const em=new THREE.Color(col).multiplyScalar(((plus|0)-6)*.12);g.traverse(m=>{if(m.isMesh){m.material=m.material.clone();m.material.emissive=em;}});}
  const tip=new THREE.Object3D(),base=new THREE.Object3D();tip.position.y=S.userData.tipY||(sub==='fan'?.53:1);base.position.y=S.userData.baseY||.12;g.add(tip);g.add(base);g.userData={tip,base,wp3:1,tk:1};
  if((plus|0)>=9&&typeof glowSprite==='function')glowSprite(col,.9,g,.5).position.set(0,(tip.position.y)*.5,0);return g;}
{const bw=buildWeapon3;buildWeapon3=function(sub,tier,plus){if(TKW.files[sub]&&CFG.tripo!==false){const g=tkwBuild(sub,tier,plus);if(g)return g;tkwLoad(sub);}return bw(sub,tier,plus);};}
{const ap=appearP;appearP=function(){const o=ap.apply(this,arguments);try{o.tkw=TKW.n;}catch(e){}return o;};}
{const ao=appearO;appearO=function(x){const o=ao(x);try{o.tkw=TKW.n;}catch(e){}return o;};}
{const hi=heroInit;heroInit=function(){const r=hi.apply(this,arguments);try{for(const s in TKW.files)tkwLoad(s);}catch(e){}return r;};}
