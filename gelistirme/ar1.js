// ================= AR1 v10.25: karakter gövdesi ve zırh çeşitliliği =================
// • Gövde dolgunluğu: görünür beden ve kıyafet, kemik ağırlıklarına göre (kol, gövde, bacak dolar; yüz ve eller değişmez)
//   bağ pozunda normal yönünde şişirilir. Savaşçı iri, sura ve şaman orta, ninja atletik; karakter oluşturmada "Beden" seçeneği.
// • Zırh renkleri: kuşanılan zırhın kendisine göre kıyafet dokusu yeniden boyanır (kumaş ana renk, deri ikincil, metal
//   seviye tonunda); her zırhın kendi renk düzeni olur.
// • Zırh parçaları: kuşanılan zırhın tasarım ailesine ve sınıfa göre omuzluk, göğüs plakası, kolluk, dizlik/baldırlık,
//   bel etekliği ve yaka; seviye arttıkça parçalar büyür, perçin ve altın kenar eklenir. Parçalar görünür iskelete bağlıdır.
// • Yüz boyası (savaş boyası / damga / ay işareti) ve beden seçimi karakter oluşturmada.
const AR={inflCls:{war:.03,nin:.012,sura:.022,sham:.018},bulk:[-.012,0,.016]};
const AR_BF=n=>/^(head|neck_02)/i.test(n)?0:/neck/i.test(n)?.35:/hand|thumb|index|middle|ring|pinky/i.test(n)?.15:/foot|ball/i.test(n)?.25:/clavicle|upperarm|lowerarm|spine|thigh|calf|pelvis/i.test(n)?1:.5;
function arLook(o){const a=String(o&&o.lk||'').split('.');return {bulk:a[4]==null||a[4]===''?1:clamp(a[4]|0,0,2),paint:clamp(a[5]|0,0,3)};}
hcLookStr=function(k){k=k||{};return (k.sex==='f'?'f':'m')+'.'+(k.hs|0)+'.'+(k.hc==null?-1:k.hc|0)+'.'+(k.tone|0)+'.'+(k.bulk==null?1:k.bulk|0)+'.'+(k.paint|0);};
// ---- dolgunluk
function arInflate(R,o){const H=R.hc;if(!H)return;const lx=arLook(o);const amt=(AR.inflCls[o.cls]||.015)+(AR.bulk[lx.bulk==null?1:lx.bulk]||0)+(H.sx==='f'?-.006:0);if(Math.abs(amt)<.001)return;
  {const bm=H.skinned.find(k=>/superhero|regular/i.test(k.name))||H.skinned[0];const g=bm.geometry;if(!g.boundingBox)g.computeBoundingBox();const b=g.boundingBox;H.arU=Math.max(b.max.y-b.min.y,b.max.z-b.min.z,b.max.x-b.min.x)/1.75;AR.u=H.arU;}
  for(const k of H.skinned){const mn=k.material&&k.material.name||'';if(/Hair|Eye/i.test(mn))continue;const g=k.geometry;if(!g.attributes.skinIndex)continue;
    if(!g.userData.arInfl){const si=g.attributes.skinIndex,sw=g.attributes.skinWeight,n=si.count,a=new Float32Array(n),bn=k.skeleton.bones.map(b=>AR_BF(b.name));
      for(let i=0;i<n;i++){a[i]=sw.getX(i)*(bn[si.getX(i)]||0)+sw.getY(i)*(bn[si.getY(i)]||0)+sw.getZ(i)*(bn[si.getZ(i)]||0)+sw.getW(i)*(bn[si.getW(i)]||0);}g.setAttribute('aInfl',new THREE.BufferAttribute(a,1));g.userData.arInfl=1;}
    if(!g.boundingBox)g.computeBoundingBox();const gh=Math.max(g.boundingBox.max.y-g.boundingBox.min.y,g.boundingBox.max.z-g.boundingBox.min.z);const bsc=new THREE.Vector3().setFromMatrixColumn(k.bindMatrix,0).length()*H.holder.getWorldScale(new THREE.Vector3()).x;const m=k.material;const lay=/Superhero|Regular/i.test(mn)?.6:1.12;m.userData.arAmt=amt*lay/Math.max(1e-6,bsc);const prev=m.onBeforeCompile;
    m.onBeforeCompile=(sh,r)=>{if(prev)prev(sh,r);sh.uniforms.uInfl={value:m.userData.arAmt};sh.vertexShader='attribute float aInfl;uniform float uInfl;\n'+sh.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\n{float nl=length(objectNormal);if(nl>1e-4&&aInfl>0.&&aInfl<1.01)transformed+=objectNormal/nl*aInfl*uInfl;}');};
    const pk=m.customProgramCacheKey?m.customProgramCacheKey.bind(m):()=>'';m.customProgramCacheKey=()=>pk()+'|infl';m.needsUpdate=true;}}
// ---- zırh renk düzeni
const AR_PAL=[['#7a2b26','#3a2418'],['#2c3e5a','#4a3420'],['#2e4a2e','#3e2c1a'],['#4a2a5a','#2a1e18'],['#6a5a2a','#3a2a18'],['#1e1e22','#5a2e1a'],['#8a6a3a','#2a2a30'],['#5a1e2e','#1e1a18'],['#2a5a5a','#3a2a1e'],['#d8d0c0','#5a3a22']];
function arHash(s){let h=0;for(const c of String(s))h=(h*31+c.charCodeAt(0))|0;return Math.abs(h);}
function arRecolor(R,o){const H=R.hc;if(!H||!o.arm)return;const d=ITEMS[o.arm];if(!d)return;const t=Math.min(8,d.tier|0),h=arHash(o.arm),P=AR_PAL[h%AR_PAL.length],met=new THREE.Color((EQ_MET[t]||EQ_MET[1]).b),gold=new THREE.Color((EQ_MET[t]||EQ_MET[1]).t);
  const c1=new THREE.Color(P[0]),c2=new THREE.Color(P[1]);
  for(const m of H.mats){if(!/Ranger|Peasant/.test(m.name||'')||m.userData.arPal)continue;m.userData.arPal=1;const prev=m.onBeforeCompile;
    m.onBeforeCompile=(sh,r)=>{if(prev)prev(sh,r);sh.uniforms.uC1={value:c1};sh.uniforms.uC2={value:c2};sh.uniforms.uMet={value:met};sh.uniforms.uGold={value:gold};
      sh.fragmentShader='uniform vec3 uC1,uC2,uMet,uGold;\n'+sh.fragmentShader.replace('#include <map_fragment>',`#include <map_fragment>
        {vec3 c=diffuseColor.rgb;float l=dot(c,vec3(.299,.587,.114));float mx=max(c.r,max(c.g,c.b)),mn=min(c.r,min(c.g,c.b));float sat=(mx-mn)/max(mx,.001);
         float mt=0.;
         #ifdef USE_METALNESSMAP
         mt=texture2D(metalnessMap,vMetalnessMapUv).b;
         #endif
         vec3 cloth=mix(uC2,uC1,smoothstep(.12,.42,l))*(.55+l*1.25);
         vec3 metal=mix(uMet*(.45+l*1.2),uGold*(.5+l),step(.55,sat)*step(.35,l));
         diffuseColor.rgb=mix(mix(c,cloth,.62*smoothstep(.05,.25,sat+.1)),metal,smoothstep(.3,.7,mt));}`);};
    const pk=m.customProgramCacheKey?m.customProgramCacheKey.bind(m):()=>'';m.customProgramCacheKey=()=>pk()+'|pal';m.needsUpdate=true;}}
// ---- zırh parçaları (görünür iskelete bağlı)
const AR_GEO={};const arG=(k,f)=>AR_GEO[k]||(AR_GEO[k]=f());
function arMat(col,o={}){return new THREE.MeshStandardMaterial({color:col,metalness:o.m!=null?o.m:.85,roughness:o.r!=null?o.r:.32,envMap:typeof ENVMAP!=='undefined'?ENVMAP:null,envMapIntensity:1.1,side:o.ds?THREE.DoubleSide:THREE.FrontSide});}
function arAttach(R,bone,obj,wpos,basis){// obj karakter uzayında (x dış yan, y yukarı, z ön) kuruldu; dünyaya taşı, kemiğe bağla
  const H=R.hc;R.root.updateMatrixWorld(true);const m4=new THREE.Matrix4().makeBasis(basis[0],basis[1],basis[2]);const q=new THREE.Quaternion().setFromRotationMatrix(m4);
  const bq=bone.getWorldQuaternion(new THREE.Quaternion()),bs=bone.getWorldScale(new THREE.Vector3()).x,rs=R.root.getWorldScale(new THREE.Vector3()).x;
  obj.quaternion.copy(bq.invert().multiply(q));obj.position.copy(bone.worldToLocal(wpos.clone()));obj.scale.multiplyScalar(rs/Math.max(1e-5,bs));bone.add(obj);obj.traverse(k=>{if(k.isMesh){k.castShadow=true;k.frustumCulled=false;}});(H.arParts=H.arParts||[]).push(obj);}
function arPieces(R,o){const H=R.hc;if(!H||!o.arm)return;const d=ITEMS[o.arm];if(!d)return;const B=H.bones;if(!B.upperarm_l||!B.upperarm_r)return;
  const t=Math.min(8,d.tier|0),fam=(d.idx!=null?d.idx:arHash(o.arm))%5,cls=o.cls,h=arHash(o.arm);const MT=EQ_MET[t]||EQ_MET[1];
  const steel=arMat(MT.b,{r:.3}),trim=arMat(MT.t,{r:.25}),lea=arMat(AR_PAL[h%AR_PAL.length][1],{m:0,r:.7}),cloth=arMat(AR_PAL[h%AR_PAL.length][0],{m:0,r:.85,ds:1}),dark=arMat('#2a2428',{m:.6,r:.4});
  const W=v=>v.getWorldPosition(new THREE.Vector3());R.root.updateMatrixWorld(true);
  const pL=W(B.upperarm_l),pR=W(B.upperarm_r),up=new THREE.Vector3(0,1,0);const latL=pL.clone().sub(pR).setY(0).normalize();const fwd=new THREE.Vector3().crossVectors(latL,up).normalize();
  const sc=pL.distanceTo(pR)/.36;// omuz genişliğine göre ölçek
  const big=(t>=6?1.0:t>=3?.92:.85)*sc;
  const S=(x,y,z)=>new THREE.Vector3(x,y,z);
  // omuzluklar
  for(const s of [1,-1]){const lat=latL.clone().multiplyScalar(s),bas=[lat,up,fwd.clone().multiplyScalar(1)];const p=s>0?pL:pR,bone=s>0?B.upperarm_l:B.upperarm_r;const G=new THREE.Group();G.scale.setScalar(big);
    const heavy=cls==='war'||(cls==='sura'&&fam>=2);const light=cls==='nin'||cls==='sham';
    if(light&&fam<3){// deri omuzluk
      const m=new THREE.Mesh(arG('pd_l',()=>new THREE.SphereGeometry(.085,16,10,0,Math.PI*2,0,Math.PI*.42)),lea);m.scale.set(1,.7,1.1);m.position.set(.02,.03,0);m.rotation.z=-.45;G.add(m);
      if(cls==='sham'){for(let i=0;i<6;i++){const f=new THREE.Mesh(arG('fur',()=>new THREE.ConeGeometry(.02,.07,5)),cloth);const a=-1+i*.4;f.position.set(.05+Math.cos(a)*.06,.0,Math.sin(a)*.07);f.rotation.z=-1.6;G.add(f);}}}
    else{const n=heavy?(fam>=2?3:2):2;for(let i=0;i<n;i++){const r=.1-i*.012;const m=new THREE.Mesh(arG('lame'+i,()=>new THREE.SphereGeometry(.1-i*.012,18,8,0,Math.PI*2,0,Math.PI*.36)),i===0?steel:steel);
        m.scale.set(1.05,.62,1.15);m.position.set(.03+i*.018,.05-i*.035,0);m.rotation.z=-.55-i*.18;G.add(m);
        const rim=new THREE.Mesh(arG('rim'+i,()=>new THREE.TorusGeometry(.1-i*.012,.0075,6,24)),trim);rim.scale.set(1.05,1.15,1);rim.rotation.x=Math.PI/2;rim.position.copy(m.position);rim.position.y-=(r*.62)*Math.cos(Math.PI*.36)-.004;rim.rotation.y=0;rim.rotateOnWorldAxis(S(0,0,1),-.55-i*.18);G.add(rim);}
      if(fam===3||(cls==='sura'&&fam>=1)){for(let i=0;i<3;i++){const sp=new THREE.Mesh(arG('spk',()=>new THREE.ConeGeometry(.016,.085,8)),cls==='sura'?dark:trim);sp.position.set(.04,.09,-.04+i*.04);sp.rotation.z=-.45;G.add(sp);}}
      if(fam===4&&t>=4){const wing=new THREE.Mesh(arG('wing',()=>{const sh=new THREE.Shape();sh.moveTo(0,0);sh.quadraticCurveTo(.06,.12,.02,.2);sh.quadraticCurveTo(-.02,.12,-.03,.02);return new THREE.ExtrudeGeometry(sh,{depth:.008,bevelEnabled:false});}),trim);wing.position.set(.02,.05,-.03);wing.rotation.z=-.3;G.add(wing);}
      if(t>=2)for(let i=0;i<5;i++){const rv=new THREE.Mesh(arG('rv',()=>new THREE.SphereGeometry(.007,6,4)),trim);const a=-1.2+i*.6;rv.position.set(.03+Math.cos(a)*.06,.02,Math.sin(a)*.08);G.add(rv);}}
    arAttach(R,bone,G,p.clone().add(lat.clone().multiplyScalar(.02*sc)).add(up.clone().multiplyScalar(.012*sc)),bas);}
  // kolluk ve baldırlık
  const limb=(b0,b1,rad,len,mat,ring)=>{if(!b0||!b1)return;const a=W(b0),b=W(b1);const dir=b.clone().sub(a);const L=dir.length();dir.normalize();const G=new THREE.Group();
    const cyl=new THREE.Mesh(new THREE.CylinderGeometry(rad*1.05,rad*.9,L*len,14,1,true),mat);cyl.material.side=THREE.DoubleSide;G.add(cyl);
    if(ring)for(const y of [-.5,.5]){const r=new THREE.Mesh(new THREE.TorusGeometry(rad*(y<0?1.02:.92),.006,6,20),trim);r.rotation.x=Math.PI/2;r.position.y=y*L*len;G.add(r);}
    const x=new THREE.Vector3().crossVectors(dir,fwd).normalize(),z=new THREE.Vector3().crossVectors(x,dir).normalize();arAttach(R,b0,G,a.clone().lerp(b,.55),[x,dir,z]);};
  const plate=cls==='war'||cls==='sura';
  if(!o._noFore){limb(B.lowerarm_l,B.hand_l,.048*sc,.62,plate?steel:lea,t>=2);limb(B.lowerarm_r,B.hand_r,.048*sc,.62,plate?steel:lea,t>=2);}
  if((plate||t>=4)&&!o._noCalf){limb(B.calf_l,B.foot_l,.062*sc,.55,plate?steel:lea,t>=3);limb(B.calf_r,B.foot_r,.062*sc,.55,plate?steel:lea,t>=3);}
  // göğüs plakası / yaka / kemer etekliği
  if(B.spine_03&&B.pelvis){const ch=W(B.spine_03),pv=W(B.pelvis);
    if(plate&&fam>=1){const G=new THREE.Group();const cp=new THREE.Mesh(arG('chest',()=>new THREE.SphereGeometry(.16,20,12,-Math.PI*.42,Math.PI*.84,Math.PI*.28,Math.PI*.42)),steel);cp.scale.set(1.05*sc,1.25*sc,.62*sc);G.add(cp);
      const em=new THREE.Mesh(arG('emb',()=>new THREE.CircleGeometry(.032,6)),trim);em.position.set(0,.0,.1*sc+.002);G.add(em);arAttach(R,B.spine_03,G,ch.clone().add(fwd.clone().multiplyScalar(.035*sc)).add(up.clone().multiplyScalar(-.03*sc)),[latL,up,fwd]);}
    if(fam>=2||cls==='sham'){const G=new THREE.Group();const N=cls==='sham'?10:8;for(let i=0;i<N;i++){const a=(i/(N-1)-.5)*Math.PI*1.25;const f=new THREE.Mesh(arG('fauld'+cls,()=>new THREE.BoxGeometry(.075,cls==='sham'?.26:.15,.012)),cls==='sham'?cloth:i%2?steel:lea);
        f.position.set(Math.sin(a)*.15*sc,-.06,Math.cos(a)*.12*sc);f.rotation.y=a;f.rotation.x=.12;G.add(f);}
      const belt=new THREE.Mesh(arG('belt',()=>new THREE.TorusGeometry(.15,.016,6,28)),lea);belt.rotation.x=Math.PI/2;belt.scale.set(sc,sc*.8,sc);G.add(belt);
      const bk=new THREE.Mesh(arG('buck',()=>new THREE.BoxGeometry(.05,.04,.012)),trim);bk.position.set(0,0,.125*sc);G.add(bk);arAttach(R,B.pelvis,G,pv.clone().add(up.clone().multiplyScalar(.06*sc)),[latL,up,fwd]);}
    if(t>=5&&(cls==='war'||cls==='sura')){const G=new THREE.Group();const gr=new THREE.Mesh(arG('gorg',()=>new THREE.TorusGeometry(.075,.022,8,24)),steel);gr.rotation.x=Math.PI/2;G.add(gr);arAttach(R,B.spine_03,G,ch.clone().add(up.clone().multiplyScalar(.13*sc)),[latL,up,fwd]);}}}
// ---- yüz boyası: başın üstüne ince çıkartma
function arPaint(R,o){const lx=arLook(o);if(!lx.paint||!R.hc||!R.hc.headG)return;const col=['','#8a1a14','#1a2a4a','#e8e0d0'][lx.paint]||'#8a1a14';const G=R.hc.headG;const m=new THREE.MeshBasicMaterial({color:col,transparent:true,opacity:.75,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-4});
  const add=(w,h,x,y,z,ry,rz)=>{const p=new THREE.Mesh(new THREE.PlaneGeometry(w,h),m);p.position.set(x,y,z);p.rotation.set(0,ry,rz);G.add(p);};
  if(lx.paint===1){for(const s of [-1,1])for(let i=0;i<2;i++)add(.04,.007,s*.045,.075-i*.014,.094,s*.45,s*.15);}
  else if(lx.paint===2){add(.11,.016,0,.098,.098,0,0);}else{const c=new THREE.Mesh(new THREE.RingGeometry(.012,.018,16,1,0,Math.PI),m);c.position.set(0,.14,.1);G.add(c);}}
{const bh=buildHero;buildHero=function(o){const R=bh(o);try{if(R&&R.hc&&R.hc.tk){}else if(R&&R.hc&&o&&(o.pc||o.cls)){for(const f of [arInflate,arRecolor,arPieces,arPaint])try{f(R,o);}catch(e){console.warn('zırh',f.name,e);AR.err=(AR.err||'')+f.name+':'+e.message+' ';}}else if(R&&R.hc&&o&&o.vill){arInflate(R,Object.assign({},o,{cls:o.helm?'war':'sham'}));}}catch(e){console.warn('zırh',e);}return R;};}
// oyuncunun görünümüne zırh kimliği ve beden/boya seçimleri
{const ap=appearP;appearP=function(){const o=ap.apply(this,arguments);try{o.arm=P.eq.armor?P.eq.armor.id:null;}catch(e){}return o;};}

// karakter oluşturma: beden ve yüz boyası
if(typeof CLK!=='undefined'){CLK.bulk=1;CLK.paint=0;}
{const rl=renderLook;renderLook=function(){rl();try{const el=document.getElementById('cLook');if(!el||el.hidden)return;
  const BN=['İnce','Normal','İri'],PN=['Yok','Kızıl savaş boyası','Mavi damga','Ak ay işareti'];
  el.insertAdjacentHTML('beforeend',`<div class="lr"><span class="lb">Yapı</span><div class="seg">${BN.map((n,i)=>`<button data-bulk="${i}" class="${CLK.bulk===i?'on':''}">${n}</button>`).join('')}</div></div>
    <div class="lr"><span class="lb">Yüz</span><div class="arw"><button data-paint="-1" aria-label="Önceki">‹</button><span>${PN[CLK.paint|0]}</span><button data-paint="1" aria-label="Sonraki">›</button></div></div>`);
  if(!el._ar){el._ar=1;el.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;const d=b.dataset;if(d.bulk!=null){CLK.bulk=+d.bulk;}else if(d.paint!=null){CLK.paint=((CLK.paint|0)+(+d.paint)+4)%4;}else return;e.stopPropagation();try{AU.play('click');}catch(_){}renderLook();},true);}}catch(e){console.warn(e);}};}
