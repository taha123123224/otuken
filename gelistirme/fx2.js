// ================= SKILL FX v5 (10.52.0): %100 havuzlu + açılışta ön-derlenmiş sıfır-takılma efekt sistemi =================
// Savaş sırasında TEK BİR shader derlemesi, texture yüklemesi veya BufferGeometry/Material ayırması yapılmaz!
const FX2={tex:null,pt:null,ringG:null,cylG:null,n:0,warm:0,rPool:[],fPool:[],pPool:[],sPool:[]};
function fx2Tex(){if(FX2.tex)return FX2.tex;const c=document.createElement('canvas');c.width=c.height=64;const g=c.getContext('2d');const gr=g.createRadialGradient(32,32,0,32,32,32);gr.addColorStop(0,'rgba(255,255,255,1)');gr.addColorStop(.25,'rgba(255,255,255,.7)');gr.addColorStop(1,'rgba(255,255,255,0)');g.fillStyle=gr;g.fillRect(0,0,64,64);return FX2.tex=new THREE.CanvasTexture(c);}
function fx2PTex(){if(FX2.pt)return FX2.pt;const c=document.createElement('canvas');c.width=16;c.height=64;const g=c.getContext('2d');const gr=g.createLinearGradient(0,64,0,0);gr.addColorStop(0,'rgba(255,255,255,1)');gr.addColorStop(1,'rgba(255,255,255,0)');g.fillStyle=gr;g.fillRect(0,0,16,64);return FX2.pt=new THREE.CanvasTexture(c);}
function fx2Init(){if(!FX2.ringG)FX2.ringG=new THREE.RingGeometry(.86,1,32);if(!FX2.cylG)FX2.cylG=new THREE.CylinderGeometry(.35,.55,1,16,1,true);fx2Tex();fx2PTex();}
function fx2Add(o,relFn){if(FX2.n>22){if(relFn)relFn(o);return;}FX2.n++;o.rel=function(oo){if(!oo._fx2d){oo._fx2d=1;FX2.n=Math.max(0,FX2.n-1);}if(relFn)relFn(oo);};skAdd(o);}
function fx2Ring(x,y,r,col,max,h){fx2Init();let m=FX2.rPool.pop();
  if(!m){m=new THREE.Mesh(FX2.ringG,new THREE.MeshBasicMaterial({color:col,transparent:true,depthWrite:false,blending:THREE.AdditiveBlending,side:THREE.DoubleSide}));m.rotation.x=-Math.PI/2;m.renderOrder=7;}
  else{m.material.color.set(col);m.material.opacity=1;}
  fx2Add({mesh:m,t:0,max,upd(o,p){const e=1-Math.pow(1-p,3);m.position.set(x*U,hW(x,y)+(h||.08),y*U);const k=r*U*(.25+e*1.05);m.scale.set(k,k,1);m.material.opacity=(1-p)*.95;}},
    ()=>{m.visible=false;if(FX2.rPool.length<12)FX2.rPool.push(m);});}
function fx2Flash(x,y,col,s,h){fx2Init();let sp=FX2.fPool.pop();
  if(!sp){sp=new THREE.Sprite(new THREE.SpriteMaterial({map:FX2.tex,color:col,transparent:true,depthWrite:false,blending:THREE.AdditiveBlending}));sp.renderOrder=8;}
  else{sp.material.color.set(col);sp.material.opacity=1;}
  fx2Add({mesh:sp,t:0,max:.32,upd(o,p){sp.position.set(x*U,hW(x,y)+(h||1),y*U);const k=s*(.5+p*1.2);sp.scale.set(k,k,1);sp.material.opacity=(1-p)*(1-p);}},
    ()=>{sp.visible=false;if(FX2.fPool.length<12)FX2.fPool.push(sp);});}
function fx2Sparks(x,y,col,n,spd,h){fx2Init();n=Math.min(24,Math.round(n*Math.min(CFG.particles||1,1.1)));if(n<1||FX2.n>20)return;
  let pt=FX2.sPool.pop();
  if(!pt){const P0=new Float32Array(24*3),g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.BufferAttribute(P0,3));
    const m=new THREE.PointsMaterial({map:FX2.tex,color:col,size:.22,transparent:true,depthWrite:false,blending:THREE.AdditiveBlending,sizeAttenuation:true});
    pt=new THREE.Points(g,m);pt.frustumCulled=false;pt.renderOrder=8;pt.userData={P0,V:new Float32Array(24*3)};}
  else{pt.material.color.set(col);pt.material.opacity=1;}
  const {P0,V}=pt.userData;pt.geometry.setDrawRange(0,n);
  for(let i=0;i<n;i++){const a=R()*TAU,e=R()*.9+.2,s=spd*(.4+R()*.8);V[i*3]=Math.cos(a)*Math.cos(e)*s;V[i*3+1]=Math.sin(e)*s*1.3;V[i*3+2]=Math.sin(a)*Math.cos(e)*s;}
  const bx=x*U,bz=y*U,by=hW(x,y)+(h||.9);
  fx2Add({mesh:pt,t:0,max:.72,upd(o,p){const t=o.t,g2=4.5*t*t;for(let i=0;i<n;i++){P0[i*3]=bx+V[i*3]*t;P0[i*3+1]=by+V[i*3+1]*t-g2;P0[i*3+2]=bz+V[i*3+2]*t;}pt.geometry.attributes.position.needsUpdate=true;pt.material.opacity=1-p;pt.material.size=.24*(1-p*.5);}},
    ()=>{pt.visible=false;if(FX2.sPool.length<12)FX2.sPool.push(pt);});}
function fx2Pillar(x,y,col,h){fx2Init();const hh=h||3.2;let m=FX2.pPool.pop();
  if(!m){m=new THREE.Mesh(FX2.cylG,new THREE.MeshBasicMaterial({color:col,transparent:true,depthWrite:false,blending:THREE.AdditiveBlending,side:THREE.DoubleSide,map:FX2.pt}));m.renderOrder=7;}
  else{m.material.color.set(col);m.material.opacity=1;}
  fx2Add({mesh:m,t:0,max:.82,upd(o,p){m.position.set(x*U,hW(x,y)+hh/2,y*U);const k=.6+p*.8;m.scale.set(k,(1-p*.3)*hh,k);m.material.opacity=(1-p)*.8;m.rotation.y+=.05;}},
    ()=>{m.visible=false;if(FX2.pPool.length<8)FX2.pPool.push(m);});}
// Oyun dünyasına girildiği ilk karede tüm yetenek havuzlarını tam kapasiteyle hazırla ve SADECE ~10 efekt shader'ını hafif mini-sahnede (<5ms) ön-derle!
function fx2Prewarm(){if(FX2.warm||typeof R3==='undefined'||typeof SC==='undefined'||typeof CAM3==='undefined'||!inPlay())return;FX2.warm=1;
  try{fx2Init();if(typeof skTex==='function'){skTex('crack');skTex('rune');}
    if(typeof postOn==='function'&&postOn()&&typeof ppSize==='function')ppSize();
    if(typeof skWaveGeo==='function'){for(const a of [1.9*1.05,1.5*1.05,2.2*1.05,TAU*.92,2])skWaveGeo(a);}
    if(typeof waveRig==='function'){const wrs=[];for(let k=_WVMPOOL.length;k<8;k++){const rig=waveRig('#ffffff',2,false);rig.G.visible=false;wrs.push(rig);}for(const rig of wrs)_WVMPOOL.push(rig);}
    if(typeof skDecal==='function'){
      const dn=[];for(let k=_SKDP_N.length;k<4;k++){const d0=skDecal(skTex('crack'),'#1a120a',false);d0.visible=false;if(!d0.parent)SC.add(d0);dn.push(d0);}for(const d0 of dn)_SKDP_N.push(d0);
      const da=[];for(let k=_SKDP_A.length;k<6;k++){const d1=skDecal(skTex('rune'),'#ffd56b',true);d1.visible=false;if(!d1.parent)SC.add(d1);da.push(d1);}for(const d1 of da)_SKDP_A.push(d1);}
    while(FX2.rPool.length<8){const rm=new THREE.Mesh(FX2.ringG,new THREE.MeshBasicMaterial({color:'#ffffff',transparent:true,depthWrite:false,blending:THREE.AdditiveBlending,side:THREE.DoubleSide}));rm.rotation.x=-Math.PI/2;rm.renderOrder=7;rm.visible=false;SC.add(rm);FX2.rPool.push(rm);}
    while(FX2.fPool.length<8){const fm=new THREE.Sprite(new THREE.SpriteMaterial({map:FX2.tex,color:'#ffffff',transparent:true,depthWrite:false,blending:THREE.AdditiveBlending}));fm.renderOrder=8;fm.visible=false;SC.add(fm);FX2.fPool.push(fm);}
    while(FX2.pPool.length<4){const pm=new THREE.Mesh(FX2.cylG,new THREE.MeshBasicMaterial({color:'#ffffff',transparent:true,depthWrite:false,blending:THREE.AdditiveBlending,side:THREE.DoubleSide,map:FX2.pt}));pm.renderOrder=7;pm.visible=false;SC.add(pm);FX2.pPool.push(pm);}
    while(FX2.sPool.length<8){const P0=new Float32Array(24*3),g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.BufferAttribute(P0,3));
      const pt=new THREE.Points(g,new THREE.PointsMaterial({map:FX2.tex,color:'#ffffff',size:.22,transparent:true,depthWrite:false,blending:THREE.AdditiveBlending,sizeAttenuation:true}));
      pt.frustumCulled=false;pt.renderOrder=8;pt.visible=false;pt.userData={P0,V:new Float32Array(24*3)};SC.add(pt);FX2.sPool.push(pt);}
    if(typeof getFx==='function'&&typeof FXP!=='undefined'){
      const want={arc:10,rune:3,pil:3,spr:8,rib:4};
      for(const fk in want){const list=[];for(let k=0;k<want[fk];k++){const fo=getFx(fk);fo.visible=false;list.push(fo);}for(const fo of list)fo.userData.f=-1;}}
    if(typeof syncParticles==='function')syncParticles();
    if(typeof starTex==='function')starTex();
    // Sadece efekt materyallerini içeren 10 nesnelik hafif mini-sahneyi derle (tüm dünyayı ASLA yeniden derleme!)
    const pre=new THREE.Scene();pre.fog=SC.fog;
    const put=(g,m)=>{const o=new THREE.Mesh(g,m);o.frustumCulled=false;pre.add(o);};
    if(_WVMPOOL.length)put(_WVMPOOL[0].m.geometry,_WVMPOOL[0].wm);
    if(_SKDP_N.length)put(_SKDP_N[0].geometry,_SKDP_N[0].material);
    if(_SKDP_A.length)put(_SKDP_A[0].geometry,_SKDP_A[0].material);
    if(FX2.rPool.length)put(FX2.ringG,FX2.rPool[0].material);
    if(FX2.pPool.length)put(FX2.cylG,FX2.pPool[0].material);
    if(FX2.fPool.length){const s=new THREE.Sprite(FX2.fPool[0].material);s.frustumCulled=false;pre.add(s);}
    if(FX2.sPool.length){const p=new THREE.Points(FX2.sPool[0].geometry,FX2.sPool[0].material);p.frustumCulled=false;pre.add(p);}
    if(typeof FXP!=='undefined'){for(const fk of ['arc','rune','pil','rib'])if(FXP[fk]&&FXP[fk][0])put(FXP[fk][0].geometry,FXP[fk][0].material);if(FXP.spr&&FXP.spr[0]){const s=new THREE.Sprite(FXP.spr[0].material);s.frustumCulled=false;pre.add(s);}}
    if(typeof TRV!=='undefined'&&typeof TRF!=='undefined'){const tg=new THREE.BufferGeometry();tg.setAttribute('position',new THREE.BufferAttribute(new Float32Array(18),3));tg.setAttribute('alpha',new THREE.BufferAttribute(new Float32Array(6),1));
      const tm=new THREE.ShaderMaterial({uniforms:{uCol:{value:new THREE.Color('#ffffff')}},vertexShader:TRV,fragmentShader:TRF,transparent:true,depthWrite:false,blending:THREE.AdditiveBlending,side:THREE.DoubleSide});tm.customProgramCacheKey=()=>'fxtrail1';put(tg,tm);}
    if(typeof havaBladeMat==='function')put(FX2.cylG,havaBladeMat());
    if(typeof havaArcMat==='function')put(FX2.cylG,havaArcMat());
    if(typeof havaRingMat==='function')put(FX2.ringG,havaRingMat());
    if(typeof energyMat==='function')put(FX2.cylG,energyMat('#ff6e38'));
    if(typeof glwMat==='function')put(FX2.cylG,glwMat(5,false));
    if(typeof fx3Shell==='function')put(FX2.cylG,fx3Shell('#b8d8ff',.45,true));
    const prevRT=R3.getRenderTarget();
    const usePP=typeof postOn==='function'&&postOn()&&typeof PP!=='undefined'&&PP&&PP.ok&&PP.rt;
    R3.setRenderTarget(usePP?PP.rt:null);R3.compile(pre,CAM3);R3.setRenderTarget(prevRT);
  }catch(e){console.warn('fx2Prewarm',e);}}
if(typeof applyCfg==='function'){const _ac0=applyCfg;applyCfg=function(k){const r=_ac0.apply(this,arguments);if(k==='quality'||k==='bloom'||k==='ssao'||k==='rtgi')FX2.warm=0;return r;};}
{const sh0=skHook;skHook=function(){if(!FX2.warm&&inPlay())fx2Prewarm();const fresh=[];for(const e of fx)if(!e._sk)fresh.push(e);sh0();if(CFG.quality==='dusuk'||!inPlay()||!P)return;
  for(const e of fresh){if(hyp(e.x-P.x,e.y-P.y)>200)continue;const col=e.col||'#ffffff';
    if((e.k==='crescent'||e.k==='slash')&&e.r){const ix=e.x+Math.cos(e.a||0)*e.r*.55,iy=e.y+20+Math.sin(e.a||0)*e.r*.55;fx2Sparks(ix,iy,col,14,4.5,1);fx2Flash(ix,iy,col,1.8,1);}
    else if(e.k==='whirl'&&e.r){fx2Ring(e.x,e.y+20,e.r*1.1,col,.55,.15);fx2Sparks(e.x,e.y+20,col,18,5.5,.8);}
    else if(e.k==='shock'&&e.r){fx2Ring(e.x,e.y,e.r*1.15,col,.6);fx2Flash(e.x,e.y,col,3.0,.5);fx2Sparks(e.x,e.y,col,20,6,.3);}
    else if(e.k==='runes'||e.k==='pillar'){fx2Pillar(e.x,e.y,col,3.4);fx2Ring(e.x,e.y,(e.r||60)*1.1,col,.8);fx2Sparks(e.x,e.y,col,16,3.5,.4);}}};}
