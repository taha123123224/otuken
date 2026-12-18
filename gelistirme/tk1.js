// ================= TK1 v10.29: Tripo karakter gövdeleri =================
// Her sınıfın görünür gövdesi Tripo Studio'da üretilmiş, Mixamo iskeletiyle riglenmiş tek parça modeldir (veri/k_<sınıf>.glb).
// Gizli hero iskeleti tüm animasyonları (yürüme, koşma, kılıç, büyü, binicilik) oynatmaya devam eder; Tripo gövdesi her kare
// kemik kemik onu izler (ch1'deki Quaternius gövdesiyle aynı yöntem). Model yoksa ya da yüklenemezse eski gövde kullanılır.
// Hazır zırhlı oldukları için eski yordamsal zırh parçaları (ar1) ve eqv'nin çizme/kolluk/bacak parçaları bu gövdelere eklenmez;
// kask, pelerin, kalkan, kolye ve silahlar eklenir.
// 10.30: her sınıfa 10 zırh gövdesi (1 = acemi, 10 = efsanevi). 5. sıra 10.29'un HD gövdesi (k_<sınıf>), diğerleri z_<sınıf>_<n>.
const TK={src:{},busy:{},fail:{},cls:['war','nin','sura','sham'],n:10,gen:0};
function tkFile(c,i){return i===5?'k_'+c:'z_'+c+'_'+i;}
function tkIdx(arm){const d=arm&&ITEMS[arm];if(!d)return 1;if(d.cls&&(d.tier|0)>=7)return 10;return Math.max(1,Math.min(10,1+Math.floor(((d.lvl|0)-1)/7)));}
function tkLoad(f){if(TK.src[f]||TK.busy[f]||TK.fail[f]||typeof GLTFLoader==='undefined')return;TK.busy[f]=1;
  new GLTFLoader().load('veri/'+f+'.glb?v='+(window.OTUKEN_SURUM||''),g=>{TK.src[f]=g;TK.busy[f]=0;TK.gen++;tkIconsReset('armor');},undefined,e=>{TK.fail[f]=1;TK.busy[f]=0;console.warn('tripo gövdesi yüklenemedi',f,e);});}
function tkPreload(){for(const c of TK.cls)tkLoad(tkFile(c,5));try{if(P&&P.cls)tkLoad(tkFile(P.cls,tkNear(P.cls,tkIdx(P.eq&&P.eq.armor&&P.eq.armor.id))));}catch(e){}}
// istenen zırh gövdesi yüklüyse o, değilse yüklenmiş en yakın gövde (yüklenince karakter kendiliğinden yenilenir)
// elimizdeki gövdeler (kalanlar Tripo kredisi tamamlanınca eklenecek)
TK.have={war:[1,2,3,4,5,6,7,8,9,10],nin:[1,2,3,4,5,6,7],sura:[5],sham:[5]};
function tkNear(c,want){const h=TK.have[c]||[5];let b=h[0];for(const i of h)if(Math.abs(i-want)<Math.abs(b-want))b=i;return b;}
function tkPick(o){if(!o||!o.cls||TK.cls.indexOf(o.cls)<0)return null;const want=tkNear(o.cls,tkIdx(o.arm));const f=tkFile(o.cls,want);if(TK.src[f])return f;tkLoad(f);
  for(let d=1;d<10;d++)for(const i of [want-d,want+d])if(i>=1&&i<=10&&TK.src[tkFile(o.cls,i)])return tkFile(o.cls,i);return null;}
function tkUse(o){return !!(o&&o.pc&&!o.vill&&CFG.tripo!==false&&o.tkf&&TK.src[o.tkf]&&!/tkoff/.test(location.search));}
function tkIconsReset(kind){try{let n=0;for(const k of [...iconCache.keys()]){const id=k.split('|')[0],d=ITEMS[id];if(!d)continue;if(kind==='armor'?(d.slot==='armor'):(d.type==='weapon'&&d.sub===kind)){iconCache.delete(k);if(typeof ICONTEX!=='undefined')ICONTEX.delete(k);n++;}}
  if(n&&typeof refreshUI==='function'&&typeof P!=='undefined'&&P){clearTimeout(TK.rt);TK.rt=setTimeout(()=>{try{refreshUI();}catch(e){}},400);}}catch(e){}}
const _tkq=new THREE.Quaternion(),_tkv=new THREE.Vector3();
function tkAttach(R,o){const src=TK.src[o.tkf];const sc=SkeletonUtils.clone(src.scene);const byM={},bones={},mats=[],skinned=[];
  sc.traverse(k=>{if(k.isBone)byM[k.name.replace(/^mixamorig[:_]?/i,'')]=k;});
  for(const [u,m] of HC_MAP)if(byM[m])bones[u]=byM[m];
  if(!bones.pelvis||!bones.Head||!bones.upperarm_l||!bones.upperarm_r)throw new Error('tripo iskeleti eksik');
  sc.traverse(k=>{if(!k.isMesh)return;const ms=Array.isArray(k.material)?k.material:[k.material];const nm=ms.map(m=>{const c=m.clone();c.envMap=typeof ENVMAP!=='undefined'?ENVMAP:null;if(c.map&&c.map.anisotropy===1){c.map.anisotropy=Math.min(8,R3.capabilities.getMaxAnisotropy());c.map.needsUpdate=true}c.envMapIntensity=.75;if(!c.emissive)c.emissive=new THREE.Color(0);mats.push(c);return c;});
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
  // Tripo gövdeleri geniş A-pozuyla (uyluk/kaval 7-11° dışa ayrık) gelir; u0 dinlenme açısı düzeltilerek bacaklar doğal dik hizaya getirilir
  const legCorr={};
  try{
    const xAx=new THREE.Vector3(1,0,0);
    for(const s of ['l','r']){
      const th=bones['thigh_'+s],ca=bones['calf_'+s],ft=bones['foot_'+s];
      if(!th||!ca||!ft)continue;
      const pT=rl(th),pC=rl(ca),pF=rl(ft);
      const aT=Math.atan2(pC.z-pT.z,Math.max(.05,pT.y-pC.y));
      const aS=Math.atan2(pF.z-pC.z,Math.max(.05,pC.y-pF.y));
      // Sadece gerçekten dışa ayrık (A-poz) bacakları düzelt; dik gelen modelleri (örn. z_nin_2) bozma
      const cT=clamp(aT*.90,-.24,.24),cS=clamp(aS*.90,-.24,.24);
      if(Math.abs(cT)>.015)legCorr['thigh_'+s]=new THREE.Quaternion().setFromAxisAngle(xAx,cT);
      if(Math.abs(cS)>.015)legCorr['calf_'+s]=new THREE.Quaternion().setFromAxisAngle(xAx,cS);
    }
  }catch(e){}
  for(const [u,h] of HC_MAP){const ub=bones[u],hh=hb(h);if(!ub||!hh)continue;const h0i=_tkq.clone().multiply(hh.getWorldQuaternion(new THREE.Quaternion())).invert();
    let u0=_tkq.clone().multiply(ub.getWorldQuaternion(new THREE.Quaternion()));if(legCorr[u]&&!/[fm][012]$/.test(o.tkf))u0.premultiply(legCorr[u]);
    pairs.push({u:ub,h:hh,h0i,u0});if(!/_0\d_[lr]$/.test(u))nb=pairs.length;}
  R.body.visible=false;if(R.head)R.head.visible=false;if(R._bf)for(const f of Object.values(R._bf))f.traverse(m=>{if(m.isMesh)m.visible=false;});
  R.hc={sc,holder,bones,pairs,mats,skinned,pel:bones.pelvis,sx:'m',nb,tk:1};
  if(/^(war|sura|sham|nin)[fm][012]$/.test(o.tkf))obaPrepare(R,o);else hcHead(R,Object.assign({},o,{cls:'tk'}),{sx:'m'});
  try{if(typeof gxApply==='function')gxApply(R.root);}catch(e){}R.wsc=(R.wsc||1.2)*.72;}
{const ha=hcAttach;hcAttach=function(R,o){if(tkUse(o)){try{return tkAttach(R,o);}catch(e){console.warn('tripo gövdesi',e);TK.err=(TK.err||'')+e.message+' ';if(R.hc&&R.hc.holder)R.hc.holder.removeFromParent();R.hc=null;}}return ha(R,o);};}
// modeller hazır olunca karakterler yeniden kurulsun diye imzaya eklenir
{const ap=appearP;appearP=function(){const o=ap.apply(this,arguments);try{o.tkf=tkPick(o);}catch(e){}return o;};}
{const ao=appearO;appearO=function(x){const o=ao(x);try{o.tkf=tkPick(o);}catch(e){}return o;};}
{const hi=heroInit;heroInit=function(){const r=hi.apply(this,arguments);try{tkPreload();}catch(e){}return r;};}
// ---- Tripo silahları: kılıç, iki elli kılıç, hançer, yelpaze (veri/s_*.glb). Yönleri yüklenirken otomatik düzeltilir:
// en uzun eksen dikeye, kabza aşağı (balçak = en geniş kesit), tutuş noktası balçağın hemen altı.
const TKW={list:{},len:{sword:1.25,big:1.75,dagger:.62},src:{},busy:{},fail:{},n:0};
TKW.list={sword:['s_kilic'],big:['s_buyuk'],dagger:['s_hancer'],fan:['s_yelpaze']};// seviye başına ayrı silah modelleri kredi gelince eklenecek
// silah seviyesine göre model (0..8 seviye → listedeki sıra); aynı alt türde her seviye ayrı tasarım
function tkwFile(sub,tier){const L=TKW.list[sub];if(!L)return null;return L[Math.max(0,Math.min(L.length-1,Math.round((tier|0)/8*(L.length-1))))];}
function tkwLoad(f,sub){if(!f||TKW.src[f]||TKW.busy[f]||TKW.fail[f]||typeof GLTFLoader==='undefined')return;TKW.busy[f]=1;
  new GLTFLoader().load('veri/'+f+'.glb?v='+(window.OTUKEN_SURUM||''),g=>{try{TKW.src[f]=tkwPrep(sub,g.scene);TKW.n++;tkIconsReset(sub);}catch(e){TKW.fail[f]=1;console.warn('silah',f,e);}TKW.busy[f]=0;},undefined,e=>{TKW.fail[f]=1;TKW.busy[f]=0;});}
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
const _TKW_IDS={sword0:1,big0:1,dagger0:1,fan0:1};
function tkwBuild(sub,tier,plus){const f=tkwFile(sub,tier);const S=TKW.src[f];if(!S)tkwLoad(f,sub);if(!S)return null;const g=SkeletonUtils?S.clone(true):S.clone(true);const col=TIER_COL[tier]||'#c0c6cc';
  if((plus|0)>=7){const em=new THREE.Color(col).multiplyScalar(((plus|0)-6)*.12);g.traverse(m=>{if(m.isMesh){m.material=m.material.clone();m.material.emissive=em;}});}
  const tip=new THREE.Object3D(),base=new THREE.Object3D();tip.position.y=S.userData.tipY||(sub==='fan'?.53:1);base.position.y=S.userData.baseY||.12;g.add(tip);g.add(base);g.userData={tip,base,wp3:1,tk:1,gripY:0};
  if((plus|0)>=9&&typeof glowSprite==='function')glowSprite(col,.9,g,.5).position.set(0,(tip.position.y)*.5,0);return g;}
{const bw=buildWeapon3;buildWeapon3=function(sub,tier,plus,id){const useTk=TKW.list[sub]&&CFG.tripo!==false&&(id?_TKW_IDS[id]:(tier|0)===0);if(useTk){const g=tkwBuild(sub,tier,plus);if(g)return g;}return bw(sub,tier,plus,id);};}
{const ap=appearP;appearP=function(){const o=ap.apply(this,arguments);try{o.tkw=TKW.n;}catch(e){}return o;};}
{const ao=appearO;appearO=function(x){const o=ao(x);try{o.tkw=TKW.n;}catch(e){}return o;};}
{const hi=heroInit;heroInit=function(){const r=hi.apply(this,arguments);try{const w=P&&P.eq&&P.eq.weapon&&ITEMS[P.eq.weapon.id];if(w)tkwLoad(tkwFile(w.sub,w.tier),w.sub);for(const sub in TKW.list)for(const f of TKW.list[sub])tkwLoad(f,sub);}catch(e){}return r;};}
// simgeler: silahlar kendi 3D modelinden (başlangıç 4 silahı Tripo GLB, diğerleri özgün WP3 3D); zırh simgesi Tripo gövdesinden
{const d0=ic2Draw;ic2Draw=function(g,d){if(d&&d.type==='weapon'&&d.sub!=='rod')return false;return d0(g,d);};}
{const io=ico3Obj;ico3Obj=function(d,plus){try{if(d&&d.type==='equip'&&d.slot==='armor'&&CFG.tripo!==false){const c=(typeof P!=='undefined'&&P&&P.cls)||'war';const f=tkFile(c,tkNear(c,tkIdx(d.id)));const src=TK.src[f];
    if(src){const sc=SkeletonUtils.clone(src.scene);const root=new THREE.Group(),g=new THREE.Group();g.add(sc);sc.updateMatrixWorld(true);
      let L=null,Rr=null;sc.traverse(b=>{if(b.isBone){if(/LeftArm$/.test(b.name))L=b;if(/RightArm$/.test(b.name))Rr=b;}});
      if(L&&Rr){const a=L.getWorldPosition(new THREE.Vector3()),b=Rr.getWorldPosition(new THREE.Vector3());const h=b.sub(a);g.rotation.y=Math.PI-Math.atan2(-h.z,h.x);}
      g.rotation.y+=-.45;root.add(g);return root;}
    tkLoad(f);}}catch(e){console.warn('zırh simgesi',e);}return io(d,plus);};}

// Tripo ve WP3 silahlarının merkezi kabzanın ortasıdır (gripY:0): eski modeller için yapılan tutuş kaydırması uygulanmaz
{const bh=buildHuman;buildHuman=function(o){const R=bh.apply(this,arguments);try{if(R&&R.wpn&&R.wpn.userData&&(R.wpn.userData.tk||R.wpn.userData.gripY!=null)){R.wgy=R.wpn.userData.gripY||0;R._tkw=1;}}catch(e){}return R;};}

// Tripo gövdesinde silah, gizli iskeletin eline değil GÖRÜNEN elin avucuna oturtulur (her karede): bilek→orta parmak
// kökü çizgisinin %60'ı, avuç içine doğru biraz derinde. Yön gizli elden gelir (aynı döndürmeler kopyalanır).
const _tks=[new THREE.Vector3(),new THREE.Vector3(),new THREE.Vector3(),new THREE.Vector3(),new THREE.Vector3(),new THREE.Vector3(),new THREE.Vector3()];
function tkSeat(R){const B=R.hc.bones;for(const [wk,s,sg] of [['wpn','r',1],['wpnL','l',-1]]){const w=R[wk];if(!w)continue;
  const h=B['hand_'+s],m=B['middle_01_'+s],ix=B['index_01_'+s],pk=B['pinky_01_'+s];if(!h||!m)continue;m.updateWorldMatrix(true,false);if(ix)ix.updateWorldMatrix(false,false);if(pk)pk.updateWorldMatrix(false,false);
  const hp=h.getWorldPosition(_tks[0]),mp=m.getWorldPosition(_tks[1]);const f=_tks[2].copy(mp).sub(hp);const L=f.length();if(L<1e-4)continue;f.multiplyScalar(1/L);
  const gp=_tks[3].copy(hp).lerp(mp,.6);
  if(ix&&pk){const g=_tks[4].copy(ix.getWorldPosition(_tks[5])).sub(pk.getWorldPosition(_tks[6]));g.addScaledVector(f,-g.dot(f)).normalize();const back=g.cross(_tks[5].copy(f).negate());if(sg<0)back.negate();gp.addScaledVector(back,-.24*L);}
  R.root.worldToLocal(gp);const sc=w.scale.x||1;const off=_tks[6].set(0,(R.wgy||0)*sc,0).applyQuaternion(w.quaternion);w.position.copy(gp).sub(off);}}
{const hp=hcPose;hcPose=function(R){const r=hp.apply(this,arguments);try{if(R&&R.hc&&R.hc.tk)tkSeat(R);}catch(e){if(!TK.seatErr){TK.seatErr=1;console.warn('tkSeat',e);}}return r;};}
