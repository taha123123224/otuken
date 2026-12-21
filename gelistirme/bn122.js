// ================= BN122 v10.122.0: 22 GERÇEK 3B TRIUMPH2 BİNEK (8 STANDART YANG + 14 NADİR/EFSANEVİ MARKET) =================
// • Tüm eski binekler kaldırıldı; yerine Triumph2 kaynağından 22 gerçek 3B animasyonlu (idle+run) binek eklendi.
// • 8 Standart Binek Seyis (Ahır) NPC'sinden Yang ile satın alınabilir.
// • 14 Nadir / Efsanevi Modern Binek Ötüken Nesne Marketi › Binek & Yoldaş sekmesinden TL ile (+ 👁 3D Bak) alınabilir.
(function(){
'use strict';
if(window._BN122_INIT)return;
window._BN122_INIT=1;

const BN_LIST=[
  // --- 8 STANDART BİNEK (SEYİS'TEN YANG İLE — Triumph2 kaynak GLB gerçek ölçüleri & tek tek doğrulanmış saddle kalibrasyonu) ---
  {k:'horse_m',   pk:'bm_horse_m',   n:'Zırhlı Usta Savaş Atı',    shop:'yang', yang:150000, rar:'Standart', col:'#d8b878', sc:0.96, ox:0.00,  oy:-0.04, d:'Zırhlı savaş koşumlu hızlı binek atı. Seyis\'ten Yang ile alınır.'},
  {k:'horse_ev',  pk:'bm_horse_ev',  n:'Kraliyet Tören Atı',       shop:'yang', yang:250000, rar:'Standart', col:'#e8c888', sc:0.96, ox:0.00,  oy:-0.04, d:'Altın eyerli asil kraliyet atı. Seyis\'ten Yang ile alınır.'},
  {k:'boar2',     pk:'bm_boar2',     n:'Zırhlı Yaban Domuzu',      shop:'yang', yang:350000, rar:'Standart', col:'#c88858', sc:0.96, ox:-0.05, oy:0.03,  d:'Savaş zırhlı, güçlü ve dayanıklı bozkır yaban domuzu.'},
  {k:'bear',      pk:'bm_bear',      n:'Bozkır Savaş Ayısı',       shop:'yang', yang:450000, rar:'Standart', col:'#b88652', sc:0.96, ox:-0.04, oy:0.06,  d:'Heybetli dağ ayısı — zorlu arazilerin durdurulamaz bineği.'},
  {k:'camel',     pk:'bm_camel',     n:'Çöl Kervan Devesi',        shop:'yang', yang:550000, rar:'Standart', col:'#e0b870', sc:0.92, ox:0.00,  oy:-0.06, d:'Süslü eğerli çöl devesi — uzun seferlerin yorulmaz yolcusu.'},
  {k:'reindeer',  pk:'bm_reindeer',  n:'Kuzey Ren Geyiği',         shop:'yang', yang:650000, rar:'Standart', col:'#98d4f0', sc:0.96, ox:-0.03, oy:-0.02, d:'Kuzey bozkırlarının çevik ve hızlı ren geyiği.'},
  {k:'leopard',   pk:'bm_leopard',   n:'Altın Bozkır Leoparı',     shop:'yang', yang:800000, rar:'Standart', col:'#f0c058', sc:0.96, ox:-0.04, oy:0.04,  d:'Yıldırım hızında koşan vahşi altın leopar.'},
  {k:'panda',     pk:'bm_panda',     n:'Savaş Pandası',            shop:'yang', yang:950000, rar:'Standart', col:'#d8e6dc', sc:0.96, ox:-0.04, oy:0.04,  d:'Zırhlı ve sevimli ama güçlü savaş pandası.'},

  // --- 14 NADİR & EFSANEVİ MODERN BİNEK (MARKET'TEN TL İLE — Triumph2 kaynak GLB gerçek ölçüleri & tek tek doğrulanmış saddle kalibrasyonu) ---
  {k:'lion2',     pk:'bm_lion2',     n:'Zırhlı Savaş Aslanı',      shop:'tl', tl:180, rar:'Nadir',    col:'#e8b048', sc:0.96, ox:-0.05, oy:0.06,  d:'Altın savaş zırhlı, gür yeleli bozkır aslanı.'},
  {k:'lion_w',    pk:'bm_lion_w',    n:'Beyaz İmparator Aslanı',   shop:'tl', tl:220, rar:'Nadir',    col:'#e6f2ff', sc:0.96, ox:-0.04, oy:0.02,  d:'Nadir kar beyazı kürklü asil imparator aslanı.'},
  {k:'ftiger',    pk:'bm_ftiger',    n:'Ateş Kaplanı',             shop:'tl', tl:240, rar:'Nadir',    col:'#ff7838', sc:0.96, ox:-0.04, oy:-0.02, d:'Alev zırhlı vahşi savaş kaplanı.'},
  {k:'btiger',    pk:'bm_btiger',    n:'Gölge Zırhlı Kaplan',      shop:'tl', tl:260, rar:'Nadir',    col:'#98b8ff', sc:0.96, ox:-0.04, oy:-0.02, d:'Ağır kara-gümüş savaş zırhlı efsanevi kaplan.'},
  {k:'wolf21',    pk:'bm_wolf21',    n:'Kuzey Savaş Kurdu',        shop:'tl', tl:280, rar:'Efsanevi', col:'#78c8ff', sc:0.96, ox:-0.06, oy:-0.06, d:'Zırhlı dev kuzey kurdu — Bozkurt ruhunun modern bineği.'},
  {k:'horse_hw',  pk:'bm_horse_hw',  n:'Hayalet Cehennem Atı',     shop:'tl', tl:300, rar:'Efsanevi', col:'#c068ff', sc:0.96, ox:0.00,  oy:-0.04, d:'Karanlık alevlerle sarılı hayalet savaş atı.'},
  {k:'unicorn',   pk:'bm_unicorn',   n:'Efsanevi Tekboynuz',       shop:'tl', tl:340, rar:'Efsanevi', col:'#ff8868', sc:0.96, ox:0.00,  oy:-0.04, d:'Kızıl alev boynuzlu kutsal tekboynuz — hızlı ve asil.'},
  {k:'sphinx',    pk:'bm_sphinx',    n:'Altın Sfenks',             shop:'tl', tl:380, rar:'Efsanevi', col:'#ffd666', sc:0.88, ox:-0.10, oy:-0.08, fly:1, d:'Kadim altın zırhlı, kanat çırparak süzülen efsanevi Sfenks bineği.'},
  {k:'crow',      pk:'bm_crow',      n:'Dev Karanlık Kuzgun',      shop:'tl', tl:420, rar:'Efsanevi', col:'#9878ff', sc:0.92, ox:-0.03, oy:-0.02, fly:1, d:'Kanat çırparak süzülen dev buz-gölge kuzgunu.'},
  {k:'bat22',     pk:'bm_bat22',     n:'Gölge Yarasa',             shop:'tl', tl:440, rar:'Efsanevi', col:'#b858ff', sc:0.88, ox:-0.04, oy:-0.05, fly:1, d:'Gece göklerinin korkusuz dev gölge yarasası.'},
  {k:'froz_lion', pk:'bm_froz_lion', n:'Buzul Kristal Aslan',      shop:'tl', tl:490, rar:'Destansı', col:'#6ce6ff', sc:0.44, y0:0.16,  ox:-0.03, oy:-0.06, hot:1, d:'Saf buz kristalleriyle kaplı destansı Plechito savaş aslanı.'},
  {k:'yyp',       pk:'bm_yyp',       n:'Yin-Yang Hayalet Bineği',  shop:'tl', tl:540, rar:'Destansı', col:'#7ef5d8', sc:0.35, ox:0.00,  oy:-0.05, hot:1, d:'Denge ve gölge enerjisiyle parlayan modern destansı binek.'},
  {k:'wdragon',   pk:'bm_wdragon',   n:'Beyaz Buz Ejderhası',      shop:'tl', tl:620, rar:'Destansı', col:'#a8ecff', sc:0.78, ox:-0.18, oy:-0.14, fly:1, hot:1, d:'Kanatlarıyla göklere yükselen destansı Beyaz Buz Ejderhası!'},
  {k:'rdragon',   pk:'bm_rdragon',   n:'Kızıl Uçan Ejderha',       shop:'tl', tl:680, rar:'Destansı', col:'#ff5030', sc:0.78, ox:-0.18, oy:-0.14, fly:1, hot:1, d:'Ötüken\'in zirvesi: alev kanatlı destansı Kızıl Ejderha!'}
];

const BN_MAP={};
BN_LIST.forEach(m=>BN_MAP[m.k]=m);
const BN122={LIST:BN_LIST,MAP:BN_MAP,src:{},loading:new Map(),failed:new Set(),gen:0};
window.BN122=BN122;

const LEGACY_MAP={
  aslan:'lion2',kaplan:'ftiger',leopar:'leopard',bozkurt:'wolf21',ruhkurt:'froz_lion',
  cehennem:'horse_hw',kizil:'rdragon',geyik:'reindeer',boga:'boar2',tilki:'yyp',
  ayi:'bear',kurt:'wolf21',domuz:'boar2',horse:'horse_m'
};

// ---- 1. ESKİ BİNEKLERİ TEMİZLE & YENİ 22 TRIUMPH2 BİNEĞİNİ KAYDET ----
function bn122InitData(){
  if(typeof MOUNTS==='object'&&MOUNTS){
    for(const k of Object.keys(MOUNTS))delete MOUNTS[k];
    for(const m of BN_LIST){
      MOUNTS[m.k]={n:m.n,pk:m.pk,tl:m.tl||0,yang:m.yang||0,shop:m.shop,rar:m.rar,col:m.col,len:m.len,sy:m.sy,fly:!!m.fly,d:m.d};
    }
  }
  if(typeof ITEMS==='object'&&ITEMS){
    for(const m of BN_LIST){
      ITEMS['mt_'+m.k]={
        id:'mt_'+m.k,name:m.n+' Mührü',type:'mountx',mount:m.k,stack:1,
        price:m.yang||(m.tl*1500),tlPrice:m.tl||0,col:m.col,
        d:m.d+' Kullanınca '+m.n+' bineğin olur ve seçilir; H ile binip inersin.'
      };
    }
  }
  if(typeof MK!=='undefined'&&Array.isArray(MK)){
    // Eski tüm mk_* binek kartlarını Market'ten kaldır (yoldaş m_pet* korunur!)
    for(let i=MK.length-1;i>=0;i--){
      if(MK[i]&&MK[i].c==='binek'&&MK[i].id&&MK[i].id.startsWith('mk_'))MK.splice(i,1);
    }
    // 14 Nadir & Efsanevi Modern Bineği Market'e ekle
    let ins=MK.findIndex(x=>x&&x.c==='binek');
    if(ins<0)ins=MK.length;
    const cards=BN_LIST.filter(m=>m.shop==='tl').map(m=>({
      id:'mk_'+m.k, c:'binek', n:m.n, tl:m.tl, hot:!!m.hot,
      items:[['mt_'+m.k,1]],
      tags:[m.rar, m.fly?'Uçan Binek':'Kara Bineği'],
      d:m.d,
      bnMount:m.k
    }));
    MK.splice(ins,0,...cards);
  }
  if(typeof MK3_REP==='object'&&MK3_REP){
    MK3_REP.binek='mt_rdragon';
  }
}

// Eski kayıtlı binek anahtarlarını yeni Triumph2 bineklerine aktar
function bn122MigratePlayer(){
  if(typeof P==='undefined'||!P)return;
  if(P.mountK&&!BN_MAP[P.mountK]&&LEGACY_MAP[P.mountK])P.mountK=LEGACY_MAP[P.mountK];
  if(Array.isArray(P.mounts)){
    const next=[];
    for(const k of P.mounts){
      const nk=BN_MAP[k]?k:(LEGACY_MAP[k]||null);
      if(nk&&!next.includes(nk))next.push(nk);
    }
    P.mounts=next;
  }
}

// ---- 2. GERÇEK 3B TRIUMPH2 BİNEK YÜKLEYİCİ & İKON TAZELEME ----
let _bnRefT=0;
function bn122RefreshUI(){
  clearTimeout(_bnRefT);
  _bnRefT=setTimeout(()=>{
    try{
      if(typeof YDI!=='undefined'&&YDI&&YDI.c){
        for(const k of Array.from(YDI.c.keys())){if(/^mt_/.test(k))YDI.c.delete(k);}
      }
      if(typeof iconCache!=='undefined'){
        for(const k of Array.from(iconCache.keys())){if(/^mt_/.test(k))iconCache.delete(k);}
      }
      if(typeof ICONTEX!=='undefined'){
        for(const k of Array.from(ICONTEX.keys())){if(/^mt_/.test(k))ICONTEX.delete(k);}
      }
      if(typeof MKA!=='undefined'){
        for(const k of Array.from(MKA.keys())){if(/^mk_/.test(k))MKA.delete(k);}
      }
      const mg=document.getElementById('mkGrid');
      if(mg&&typeof PT!=='undefined'&&PT.open&&(PT.mtab==='binek'||PT.mtab==='tum')&&typeof mk3Cards==='function'){
        mg.innerHTML=mk3Cards(PT.mtab||'tum');
      }
      if(typeof curNpc!=='undefined'&&curNpc&&curNpc.id==='stable'&&typeof isOpen==='function'&&isOpen('npc')&&typeof renderNpc==='function'){
        renderNpc();
      }
      if(typeof isOpen==='function'&&isOpen('inv')&&typeof renderInv==='function')renderInv();
      // Oyuncu veya diğer oyuncular şu an yeni yüklenen bineğe biniyorsa canlı modeli hemen yenile
      if(typeof BN!=='undefined')BN.v=(BN.v||0)+1;
    }catch(_){}
  },180);
}

function bn122Load(pk){
  if(!pk||BN122.src[pk]||BN122.failed.has(pk))return Promise.resolve(BN122.src[pk]||null);
  if(BN122.loading.has(pk))return BN122.loading.get(pk);
  if(typeof obaGlb!=='function')return Promise.resolve(null);
  const p=obaGlb(pk).then(g=>{
    BN122.src[pk]=g;BN122.gen++;
    bn122RefreshUI();
    return g;
  }).catch(()=>{BN122.failed.add(pk);return null;}).finally(()=>BN122.loading.delete(pk));
  BN122.loading.set(pk,p);
  return p;
}

const _bnPreQ=new Set();
function bn122Preload(shopType){
  const list=BN_LIST.filter(m=>!shopType||m.shop===shopType).map(m=>m.pk);
  const todo=list.filter(pk=>!_bnPreQ.has(pk)&&!BN122.src[pk]&&!BN122.failed.has(pk));
  if(!todo.length)return;
  todo.forEach(pk=>_bnPreQ.add(pk));
  let i=0;
  const next=()=>{
    if(i>=todo.length)return;
    const b=todo.slice(i,i+4);i+=4;
    Promise.all(b.map(pk=>bn122Load(pk))).then(()=>{
      bn122RefreshUI();
      setTimeout(next,60);
    });
  };
  next();
}

// ---- 3. 3B BİNEK OLUŞTURMA & ORİJİNAL METİN2 'saddle' KEMİĞİ HİZALAMA (buildMount + animHorse) ----
function bn122BuildRig(k, forIcon){
  const m=BN_MAP[k]||BN_MAP[LEGACY_MAP[k]];
  if(!m)return null;
  const g=BN122.src[m.pk];
  if(!g){bn122Load(m.pk);return null;}
  const root=new THREE.Group();
  const sc=SkeletonUtils.clone(g.scene);
  root.add(sc);
  sc.rotation.y=Math.PI/2;
  sc.traverse(x=>{
    if(x.isMesh){
      x.castShadow=!forIcon;x.receiveShadow=!forIcon;x.frustumCulled=false;
      if(x.material){
        const ms=Array.isArray(x.material)?x.material:[x.material];
        ms.forEach(mt=>{if(mt)mt.side=THREE.DoubleSide;});
      }
    }
  });
  let mx=null,idleA=null,runA=null;
  if(g.animations&&g.animations.length){
    mx=new THREE.AnimationMixer(sc);
    const ic=g.animations.find(a=>a.name==='idle')||g.animations[0];
    const rc=g.animations.find(a=>a.name==='run')||ic;
    idleA=mx.clipAction(ic);idleA.play();idleA.setEffectiveWeight(1);
    if(rc&&rc!==ic){runA=mx.clipAction(rc);runA.play();runA.setEffectiveWeight(0);}
    mx.update(0.05);
  }
  sc.updateMatrixWorld(true);

  // 1) Kaynaktaki gerçek Metin2 ölçeğini uygula (sadece 2.3x-2.8x büyük Plechito modelleri kendi sc katsayısıyla normalize edilir)
  const seat=sc.getObjectByName('saddle')||sc.getObjectByName('Saddle')||sc.getObjectByName('Bip01 Spine1');
  const scale=m.sc||0.96;
  sc.scale.setScalar(scale);
  sc.updateMatrixWorld(true);

  // 2) Bineği yatayda TAM kalibre edilmiş eyer noktasının (saddle + ox,oz) altına (x=0, z=0) hizala; ayaklar y=0 zemine bassın!
  const sp=new THREE.Vector3();
  const ox=m.ox||0, oy=m.oy||0, oz=m.oz||0;
  if(seat){
    seat.getWorldPosition(sp);
    sc.position.set(-(sp.x+ox), m.y0||0, -(sp.z+oz));
    sc.updateMatrixWorld(true);
    seat.getWorldPosition(sp);
  }else{
    sp.set(0, 1.48, 0);
  }

  return {
    root, ani:true, mountK:k, saddle:seat||null,
    seat95:(sp.y+oy)-1.52,
    ride122:{sc,mx,idleA,runA,seat:seat||null,ox,oy,oz,p:new THREE.Vector3(),speed:0,baseY:sc.position.y,fly:!!m.fly,t:0}
  };
}

// Binicinin kalça (Hips/pelvis) kemiğini her karede 3 eksende (X,Y,Z) bineğin gerçek 'saddle' noktasına kilitle (sıfır kayma / sıfır havada kalma!)
const _bnVS=new THREE.Vector3(), _bnVH=new THREE.Vector3(), _bnVO=new THREE.Vector3();
function bn122SnapRider(R, H){
  if(!R||!R.root||!H||!H.root)return;
  const seat=H.saddle||(H.ride122&&H.ride122.seat)||(H.ride95&&H.ride95.seat);
  const hip=(R.hc&&R.hc.pel)||(R.bones&&R.bones.Hips);
  if(!seat||!hip){
    if(Number.isFinite(H.seat95))R.root.position.y+=H.seat95;
    return;
  }
  H.root.updateMatrixWorld(true);
  R.root.updateMatrixWorld(true);
  seat.getWorldPosition(_bnVS);
  if(H.ride122){
    _bnVO.set(H.ride122.ox||0, H.ride122.oy||0, H.ride122.oz||0).applyQuaternion(H.root.quaternion);
    _bnVS.add(_bnVO);
  }
  hip.getWorldPosition(_bnVH);
  const dx=_bnVS.x-_bnVH.x, dy=_bnVS.y-_bnVH.y, dz=_bnVS.z-_bnVH.z;
  if(Number.isFinite(dx)&&Number.isFinite(dy)&&Number.isFinite(dz)){
    R.root.position.x+=dx;
    R.root.position.y+=dy;
    R.root.position.z+=dz;
    R.root.updateMatrixWorld(true);
  }
}
window.bn122SnapRider=bn122SnapRider;

if(typeof buildMount==='function'){
  const _bm122=buildMount;
  buildMount=function(k){
    const nk=BN_MAP[k]?k:(LEGACY_MAP[k]||k);
    if(BN_MAP[nk]){
      const r=bn122BuildRig(nk,false);
      if(r)return r;
    }
    return _bm122.apply(this,arguments);
  };
}

// Market / Seyis / Envanter binek kart ikonları için SkinnedMesh'i gerçek metre boyutlu statik 3B modele çevir (asla 600m uzak kamerada kaybolmaz!)
function bn122BakeMountStatic(k){
  const rig=bn122BuildRig(k,true);
  if(!rig||!rig.root)return null;
  rig.root.updateMatrixWorld(true);
  const baked=new THREE.Group(), v=new THREE.Vector3();
  rig.root.traverse(m=>{
    if(!m.isMesh||!m.geometry||!m.geometry.attributes||!m.geometry.attributes.position)return;
    const geom=m.geometry.clone(), pos=geom.attributes.position;
    if(m.isSkinnedMesh&&m.skeleton){
      try{
        m.skeleton.update();
        for(let i=0;i<pos.count;i++){m.getVertexPosition(i,v);pos.setXYZ(i,v.x,v.y,v.z);}
        geom.deleteAttribute('skinIndex');geom.deleteAttribute('skinWeight');
      }catch(_){}
    }
    geom.applyMatrix4(m.matrixWorld);
    geom.computeBoundingBox();geom.computeBoundingSphere();
    const mkMat=mt=>{if(!mt)return mt;const cm=mt.clone();cm.side=THREE.DoubleSide;if(cm.metalness!=null)cm.metalness=Math.min(cm.metalness,0.35);if(cm.roughness!=null)cm.roughness=Math.max(cm.roughness,0.45);return cm;};
    const mat=Array.isArray(m.material)?m.material.map(mkMat):mkMat(m.material);
    const mesh=new THREE.Mesh(geom,mat);
    mesh.frustumCulled=false;
    baked.add(mesh);
  });
  return {root:baked};
}

if(typeof ydPortrait==='function'){
  const _ydp122=ydPortrait;
  ydPortrait=function(key,build){
    if(typeof key==='string'&&key.startsWith('mt_')){
      const mk=key.slice(3), nk=BN_MAP[mk]?mk:(LEGACY_MAP[mk]||mk);
      if(BN_MAP[nk]){
        if(!BN122.src[BN_MAP[nk].pk]){bn122Load(BN_MAP[nk].pk);return null;}
        return _ydp122(key,()=>bn122BakeMountStatic(nk));
      }
    }
    return _ydp122.apply(this,arguments);
  };
}

if(typeof animHorse==='function'){
  const _ah122=animHorse;
  animHorse=function(H,st){
    if(H&&H.ride122){
      const a=H.ride122, dt=Math.min(0.06,(typeof FRAMEDT!=='undefined'&&FRAMEDT)||0.016);
      H.root.rotation.y=-st.face;
      a.speed+=((st.moving?1:0)-a.speed)*Math.min(1,dt*6);
      if(a.idleA&&a.runA){
        a.idleA.setEffectiveWeight(1-a.speed);
        a.runA.setEffectiveWeight(a.speed);
      }
      if(a.mx)a.mx.update(dt*(a.speed>0.3?1.15:0.85));
      if(a.fly){
        a.t+=dt*3.0;
        a.sc.position.y=a.baseY+Math.sin(a.t)*0.10;
      }
      // Her karede gerçek 'saddle' kemiğinin yüksekliğini canlı oku — karakter eyerle birebir senkron oturur!
      if(a.seat){
        H.root.updateMatrixWorld(true);
        a.seat.getWorldPosition(a.p);
        H.root.worldToLocal(a.p);
        if(Number.isFinite(a.p.y))H.seat95=a.p.y-1.52-0.12;
      }
      return;
    }
    return _ah122.apply(this,arguments);
  };
}

// ---- 4. SEYİS (AHIR) NPC YANG İLE STANDART BİNEK DÜKKANI ----
function bn122BuyYang(k){
  const m=BN_MAP[k];if(!m||!P)return;
  if(m.shop!=='yang')return;
  P.mounts=P.mounts||[];
  if(P.mounts.includes(k)){
    P.horse=true;P.mountK=k;P.mounted=true;
    if(typeof toast==='function')toast('Binek Seçildi',`${m.n} aktif edildi!`);
    if(typeof save==='function')save();
    if(typeof renderNpc==='function'&&typeof isOpen==='function'&&isOpen('npc'))renderNpc();
    return;
  }
  if((P.gold||0)<m.yang){
    if(typeof toast==='function')toast('Yetersiz Yang',`${typeof fmt==='function'?fmt(m.yang):m.yang} Yang gerekli.`);
    try{AU.play('err');}catch(_){}
    return;
  }
  P.gold-=m.yang;
  P.horse=true;
  P.mounts.push(k);
  P.mountK=k;
  P.mounted=true;
  try{AU.play('coin');}catch(_){}
  if(typeof toast==='function')toast('Yeni Binek!',`${m.n} satın alındı ve kuşanıldı! (H ile bin/in)`);
  if(typeof save==='function')save();
  if(typeof renderNpc==='function'&&typeof isOpen==='function'&&isOpen('npc'))renderNpc();
  if(typeof renderHud==='function')renderHud();
}

if(typeof renderNpc==='function'){
  const _rn122=renderNpc;
  renderNpc=function(){
    const r=_rn122.apply(this,arguments);
    try{
      if(!curNpc||curNpc.id!=='stable'||!P)return r;
      bn122MigratePlayer();
      bn122Preload('yang');
      const b=document.getElementById('b-npc');if(!b)return r;
      const owned=P.mounts||[];
      const std=BN_LIST.filter(m=>m.shop==='yang');
      let h=`<div class="wk-shop-sec" style="margin-top:10px"><div class="wk-shop-h"><span>🐎 STANDART BİNEKLER (YANG)</span><small>Yang: ${typeof fmt==='function'?fmt(P.gold||0):(P.gold||0)}</small></div><div class="list">`;
      for(const m of std){
        const has=owned.includes(m.k), act=has&&P.mountK===m.k;
        const can=(P.gold||0)>=m.yang;
        const imgUrl=typeof iconUrl==='function'?iconUrl('mt_'+m.k,0):'';
        h+=`<div class="row"><img src="${imgUrl}" alt=""><span><div class="nm" style="color:${m.col}">${m.n}</div><div class="sub">${m.d}</div></span>
          <span class="btns" style="flex-wrap:nowrap;gap:4px">
            <button type="button" class="wk-3dbtn" data-bn3d="${m.k}">3D</button>
            <button type="button" class="btn ${has?'':'pri'}" data-bnyang="${m.k}" ${(!has&&!can)?'disabled':''}>${act?'Aktif':has?'Bin':((typeof fmt==='function'?fmt(m.yang):m.yang)+' Yang')}</button>
          </span></div>`;
      }
      h+='</div></div>';
      b.insertAdjacentHTML('beforeend',h);
    }catch(e){console.warn('bn122 stable',e);}
    return r;
  };
}

// ---- 5. MARKET KARTLARINA "👁 3D Bak" + ÖN-YÜKLEME ----
if(typeof mk3Cards==='function'){
  const _mc122=mk3Cards;
  mk3Cards=function(t){
    bn122MigratePlayer();
    if(t==='binek'||t==='tum')bn122Preload('tl');
    let html=_mc122.apply(this,arguments);
    try{
      html=html.replace(/(<button class="nm-btn" data-buy="mk_([^"]+)"[^>]*>[^<]*<\/button>)/g,(full,btn,k)=>{
        if(!BN_MAP[k])return full;
        return `<button type="button" class="wk-3dbtn" data-bn3d="${k}">👁 3D Bak</button>${btn}`;
      });
    }catch(_){}
    return html;
  };
}

// ---- 6. CANLI 360° 3B BİNEK ÖNİZLEME MODALI ----
const BPV={el:null,ren:null,sc:null,cam:null,root:null,rig:null,raf:0,yaw:0.55,drag:false,lx:0,key:null};

function bn122Close3D(){
  if(BPV.raf){cancelAnimationFrame(BPV.raf);BPV.raf=0;}
  if(BPV.el)BPV.el.classList.remove('on');
}

function bn122EnsureModal(){
  if(BPV.el)return;
  const el=document.createElement('div');
  el.id='bn3dM';
  el.style.cssText='position:fixed;inset:0;z-index:9650;display:none;place-items:center;background:rgba(4,3,2,.82);backdrop-filter:blur(4px);font-family:"Alegreya Sans",Tahoma,sans-serif';
  el.innerHTML=`<div class="box" style="width:min(820px,95vw);max-height:90vh;overflow:auto;display:grid;grid-template-columns:1.1fr 1fr;border:2px solid #c99d56;background:linear-gradient(180deg,#1e1610,#0f0b08);box-shadow:0 24px 70px #000e;border-radius:6px;color:#efe3ca">
    <div style="grid-column:1/-1;display:flex;align-items:center;justify-content:space-between;padding:11px 16px;background:linear-gradient(180deg,#302216,#19120c);border-bottom:1px solid #6b5336">
      <b style="font:700 18px 'Cinzel',serif;color:#ffe4a0">🐎 3B BİNEK ÖNİZLEME</b>
      <button type="button" data-bn3x="1" style="background:#291d14;border:1px solid #8a6a42;color:#f5e5c2;width:28px;height:28px;border-radius:4px;cursor:pointer;font:700 16px/1 sans-serif">×</button>
    </div>
    <div id="bn3dStg" style="position:relative;min-height:360px;background:radial-gradient(ellipse at 50% 45%,#3a2a1c 0%,#16100b 65%,#0a0705 100%);border-right:1px solid #4d3b27;cursor:grab;user-select:none;touch-action:none">
      <div style="position:absolute;left:50%;bottom:10px;transform:translateX(-50%);padding:4px 12px;background:rgba(12,9,6,.78);border:1px solid #6c5538;border-radius:999px;font-size:11.5px;color:#e6d4b0;pointer-events:none;white-space:nowrap">360° Döndürmek İçin Sürükle</div>
    </div>
    <div id="bn3dInf" style="padding:18px 20px;display:flex;flex-direction:column;gap:10px"></div>
  </div>`;
  document.body.appendChild(el);
  const st=document.createElement('style');
  st.textContent='#bn3dM.on{display:grid!important}#bn3dStg canvas{width:100%!important;height:100%!important;display:block}';
  document.head.appendChild(st);

  el.addEventListener('click',e=>{
    if(e.target===el||e.target.closest('[data-bn3x]')){bn122Close3D();return;}
    const by=e.target.closest('[data-bn3buy]');
    if(by){
      const k=by.dataset.bn3buy, m=BN_MAP[k];
      if(!m)return;
      if(m.shop==='yang'){bn122BuyYang(k);bn122Close3D();}
      else if(typeof mkBuy==='function'){mkBuy('mk_'+k,1);bn122Close3D();}
    }
  });
  BPV.el=el;

  const stg=document.getElementById('bn3dStg');
  const ren=new THREE.WebGLRenderer({antialias:true,alpha:true,powerPreference:'low-power'});
  ren.setPixelRatio(Math.min(2,window.devicePixelRatio||1));
  ren.outputColorSpace=THREE.SRGBColorSpace;
  ren.toneMapping=THREE.ACESFilmicToneMapping;
  ren.toneMappingExposure=1.25;
  stg.prepend(ren.domElement);
  const sc=new THREE.Scene();
  const cam=new THREE.PerspectiveCamera(32,1,0.1,40);
  cam.position.set(0,1.65,4.9);cam.lookAt(0,1.0,0);
  sc.add(new THREE.AmbientLight(0xffefd6,1.35));
  const kl=new THREE.DirectionalLight(0xfff4de,2.2);kl.position.set(3,5,4);sc.add(kl);
  const rl=new THREE.DirectionalLight(0x70d4ff,1.1);rl.position.set(-3,3,-3);sc.add(rl);
  const ped=new THREE.Mesh(new THREE.CylinderGeometry(1.55,1.72,0.22,32),new THREE.MeshStandardMaterial({color:0x322921,roughness:.7,metalness:.3}));
  ped.position.y=-0.11;sc.add(ped);
  const root=new THREE.Group();sc.add(root);
  BPV.ren=ren;BPV.sc=sc;BPV.cam=cam;BPV.root=root;

  const down=e=>{BPV.drag=true;BPV.lx=(e.touches?e.touches[0].clientX:e.clientX);};
  const move=e=>{if(!BPV.drag)return;const cx=e.touches?e.touches[0].clientX:e.clientX;BPV.yaw+=(cx-BPV.lx)*0.015;BPV.lx=cx;};
  const up=()=>{BPV.drag=false;};
  stg.addEventListener('mousedown',down);stg.addEventListener('touchstart',down,{passive:true});
  window.addEventListener('mousemove',move);window.addEventListener('touchmove',move,{passive:true});
  window.addEventListener('mouseup',up);window.addEventListener('touchend',up);
}

function bn122MakeRiderAp(){
  if(typeof appearP==='function'&&typeof P!=='undefined'&&P)return Object.assign({},appearP());
  const c0=(typeof CLS!=='undefined'&&CLS.war)||{body:'#4a3828',trim:'#c89e52',skin:'#d8a882',hair:'#241a12',hs:'short'};
  const ap={cls:'war',pc:1,body:c0.body,trim:c0.trim,skin:c0.skin,hair:c0.hair,hs:c0.hs,lk:'s=f',wsub:'sword',wtier:3};
  return typeof kitLook95==='function'?kitLook95(ap):ap;
}

function bn122LoadPreview(k){
  if(!BPV.root)return;
  while(BPV.root.children.length)BPV.root.remove(BPV.root.children[0]);
  BPV.rig=null;BPV.rider=null;
  const m=BN_MAP[k];if(!m)return;
  if(!BN122.src[m.pk]){
    bn122Load(m.pk).then(()=>{if(BPV.el&&BPV.el.classList.contains('on')&&BPV.key===k)bn122LoadPreview(k);});
    return;
  }
  const rig=bn122BuildRig(k,false);
  if(rig&&rig.root){
    BPV.root.add(rig.root);BPV.rig=rig;
    // Biniciyi de bineğin üstünde gerçek oturuş pozuyla göster!
    try{
      if(typeof buildHuman==='function'){
        const rd=buildHuman(bn122MakeRiderAp());
        if(rd&&rd.root){
          BPV.root.add(rd.root);
          BPV.rider=rd;
        }
      }
    }catch(_){}
    const isBig=(m.k==='wdragon'||m.k==='rdragon');
    const dist=isBig?6.8:(m.fly||m.k==='camel'||m.k==='sphinx'?6.0:5.2);
    BPV.cam.position.set(0,dist*0.38,dist);
    BPV.cam.lookAt(0,isBig?1.65:1.35,0);
  }
}

function bn122Open3D(k){
  const m=BN_MAP[k];if(!m)return;
  bn122EnsureModal();
  BPV.key=k;BPV.yaw=0.65;
  BPV.el.classList.add('on');
  const stg=document.getElementById('bn3dStg');
  const w=Math.max(260,stg.clientWidth||400),h=Math.max(320,stg.clientHeight||370);
  BPV.ren.setSize(w,h,false);BPV.cam.aspect=w/h;BPV.cam.updateProjectionMatrix();

  const has=P&&P.mounts&&P.mounts.includes(k);
  const myYang=(P&&P.gold)||0, myTl=typeof ptTL==='function'?ptTL():((P&&P.tl)||0);
  const can=has||(m.shop==='yang'?myYang>=m.yang:myTl>=m.tl);
  const priceTxt=m.shop==='yang'?`${typeof fmt==='function'?fmt(m.yang):m.yang} Yang`:`${typeof tlFmt==='function'?tlFmt(m.tl):m.tl} TL`;
  const balTxt=m.shop==='yang'?`Yang: ${typeof fmt==='function'?fmt(myYang):myYang}`:`Bakiyen: ${typeof tlFmt==='function'?tlFmt(myTl):myTl} TL`;
  const btnTxt=has?'Sahipsin · Bin':(can?(m.shop==='yang'?'Yang ile Satın Al':'TL ile Satın Al'):(m.shop==='yang'?'Yetersiz Yang':'Yetersiz TL'));

  document.getElementById('bn3dInf').innerHTML=`
    <span style="display:inline-block;padding:2px 10px;border-radius:999px;font:700 11.5px 'Cinzel',serif;letter-spacing:.08em;border:1px solid ${m.col};color:${m.col};width:fit-content">${m.rar} · ${m.fly?'Uçan Binek':'Kara Bineği'}</span>
    <h3 style="font:700 22px 'Cinzel',serif;color:#fff2cc;margin:0">${m.n}</h3>
    <p style="font:13.5px/1.5 'Alegreya Sans',sans-serif;color:#c9b898;margin:0">${m.d}</p>
    <div style="display:grid;grid-template-columns:1fr 1fr;gap:7px;margin-top:4px">
      <div style="background:#120d09;border:1px solid #493826;padding:7px 10px;border-radius:4px;display:flex;justify-content:space-between;font-size:13px"><span style="color:#b5a282">Hareket Hızı</span><b style="color:#ffe08a">+%${m.shop==='tl'?(m.fly?75:60):45}</b></div>
      <div style="background:#120d09;border:1px solid #493826;padding:7px 10px;border-radius:4px;display:flex;justify-content:space-between;font-size:13px"><span style="color:#b5a282">Kullanım</span><b style="color:#ffe08a">H Tuşu (Kalıcı)</b></div>
      <div style="background:#120d09;border:1px solid #493826;padding:7px 10px;border-radius:4px;display:flex;justify-content:space-between;font-size:13px"><span style="color:#b5a282">Çok Oyunculu</span><b style="color:#ffe08a">Herkese Görünür</b></div>
      <div style="background:#120d09;border:1px solid #493826;padding:7px 10px;border-radius:4px;display:flex;justify-content:space-between;font-size:13px"><span style="color:#b5a282">Satış Yeri</span><b style="color:#ffe08a">${m.shop==='yang'?'Seyis (Yang)':'Market (TL)'}</b></div>
    </div>
    <div style="margin-top:auto;padding-top:12px;border-top:1px solid #4a3825;display:flex;align-items:center;justify-content:space-between;gap:12px">
      <div><div style="font-size:11px;color:#b4a282">${balTxt}</div><div style="font:700 22px 'Cinzel',serif;color:${m.shop==='yang'?'#ffd86b':'#6ef2e6'}">${priceTxt}</div></div>
      <button type="button" data-bn3buy="${k}" ${can?'':'disabled'} style="padding:10px 18px;border:1.5px solid #ffd882;background:linear-gradient(180deg,#b87d2c,#6b4212);color:#fff8e0;font:700 13.5px 'Cinzel',serif;border-radius:4px;cursor:pointer;${can?'':'opacity:.45;filter:grayscale(1);cursor:not-allowed'}">${btnTxt}</button>
    </div>`;

  bn122LoadPreview(k);
  if(!BPV.raf){
    let prev=performance.now();
    const tick=()=>{
      if(!BPV.el||!BPV.el.classList.contains('on')){BPV.raf=0;return;}
      BPV.raf=requestAnimationFrame(tick);
      const nt=performance.now(), dt=Math.min(0.05,(nt-prev)/1000);prev=nt;
      if(!BPV.drag)BPV.yaw+=dt*0.32;
      if(BPV.root)BPV.root.rotation.y=BPV.yaw;
      if(BPV.rig&&BPV.rig.ride122){
        const a=BPV.rig.ride122;
        if(a.mx)a.mx.update(dt);
        if(a.fly){a.t+=dt*3;a.sc.position.y=a.baseY+Math.sin(a.t)*0.08;}
      }
      if(BPV.rider&&typeof animHuman==='function'){
        try{
          BPV.rider.root.position.set(0,0,0);
          animHuman(BPV.rider,{face:0,walk:0,moving:false,mount:true,mountR:BPV.rig,dead:0},dt);
          if(BPV.rig)bn122SnapRider(BPV.rider,BPV.rig);
        }catch(_){}
      }
      BPV.ren.render(BPV.sc,BPV.cam);
    };
    BPV.raf=requestAnimationFrame(tick);
  }
}
window.bn122Open3D=bn122Open3D;

document.addEventListener('click',e=>{
  const d3=e.target.closest&&e.target.closest('[data-bn3d]');
  if(d3){e.stopPropagation();bn122Open3D(d3.dataset.bn3d);return;}
  const by=e.target.closest&&e.target.closest('[data-bnyang]');
  if(by){e.stopPropagation();bn122BuyYang(by.dataset.bnyang);return;}
},true);

bn122InitData();
setTimeout(()=>{bn122InitData();bn122MigratePlayer();},450);

// Triumph2 binek üstü (horseWait / horseRun) & çift el duruş (bigWait) animasyonlarını OBA.motion'a yükle!
(function bn122LoadMotion123(){
  fetch('veri/oba/motion123.json?v=10123').then(r=>r.ok?r.json():null).then(m123=>{
    if(!m123||!m123.clips||!m123.bones)return;
    const apply=()=>{
      if(typeof OBA==='undefined'||!OBA.motion||!OBA.motion.warm||typeof b64buf!=='function'){setTimeout(apply,350);return;}
      for(const [k123,set123] of Object.entries(m123.clips)){
        if(!OBA.motion[k123])OBA.motion[k123]={};
        for(const [nm123,[du123,s123]] of Object.entries(set123||{})){
          const v123=new Int16Array(b64buf(s123)),st123=1+4*m123.bones.length;
          OBA.motion[k123][nm123]={duration:du123,values:v123,stride:st123,n:v123.length/st123};
        }
      }
      if(OBA.motion.ninf&&OBA.motion.ninm)Object.assign(OBA.motion.ninm,{horseWait:OBA.motion.ninf.horseWait,horseRun:OBA.motion.ninf.horseRun});
      if(OBA.motion.suram&&OBA.motion.suraf)Object.assign(OBA.motion.suraf,{horseWait:OBA.motion.suram.horseWait,horseRun:OBA.motion.suram.horseRun});
      if(OBA.motion.shamf&&OBA.motion.shamm)Object.assign(OBA.motion.shamm,{horseWait:OBA.motion.shamf.horseWait,horseRun:OBA.motion.shamf.horseRun});
      BN122.motionReady=true;
    };
    apply();
  }).catch(()=>{});
})();

// ?bn22=1 (1..11) veya ?bn22=2 (12..22): 22 bineğin tamamını binicili 90° yan profilden tek ekranda doğrulama ızgarası
if(/[?&]bn22=([12])/.test(location.search)){
  const pg=RegExp.$1==='2'?2:1;
  const runSheet=async()=>{
    if(!BN122.motionReady||typeof HERO==='undefined'||!HERO.src||typeof TK==='undefined'||!TK.src||(!TK.src.warf3&&!TK.src.warm3)||typeof buildHuman!=='function'){
      setTimeout(runSheet,300);return;
    }
    const sub=BN_LIST.slice(pg===1?0:11, pg===1?11:22);
    await Promise.all(sub.map(m=>bn122Load(m.pk)));
    const wrap=document.createElement('div');
    wrap.id='bn22Sheet';
    wrap.style.cssText='position:fixed;inset:0;z-index:99999;background:#0d0a07;display:grid;grid-template-columns:repeat(4,1fr);grid-template-rows:repeat(3,1fr);gap:6px;padding:8px;font-family:sans-serif';
    document.body.appendChild(wrap);
    const ren=new THREE.WebGLRenderer({antialias:true,alpha:false});
    ren.setSize(320,230,false);
    ren.outputColorSpace=THREE.SRGBColorSpace;
    ren.toneMapping=THREE.ACESFilmicToneMapping;
    ren.toneMappingExposure=1.25;
    for(let i=0;i<sub.length;i++){
      const m=sub[i], sc=new THREE.Scene();
      sc.background=new THREE.Color(0x1b140e);
      sc.add(new THREE.AmbientLight(0xffefd6,1.45));
      const dl=new THREE.DirectionalLight(0xfff4de,2.3);dl.position.set(2,5,6);sc.add(dl);
      const fl=new THREE.Mesh(new THREE.PlaneGeometry(8,4),new THREE.MeshBasicMaterial({color:0x2b2118,side:THREE.DoubleSide}));
      fl.rotation.x=-Math.PI/2;sc.add(fl);
      const line=new THREE.Mesh(new THREE.BoxGeometry(6,0.025,0.05),new THREE.MeshBasicMaterial({color:0x8a6a40}));
      line.position.set(0,0.012,0);sc.add(line);
      const H=bn122BuildRig(m.k,false);
      const R=buildHuman(bn122MakeRiderAp());
      if(H&&H.root)sc.add(H.root);
      if(R&&R.root){
        sc.add(R.root);
        for(let f=0;f<4;f++){
          if(H)animHorse(H,{face:0,walk:0,moving:false});
          R.root.position.set(0,0,0);
          animHuman(R,{face:0,walk:0,moving:false,mount:true,mountR:H,dead:0},0.05);
          if(H)bn122SnapRider(R,H);
        }
      }
      const cam=new THREE.PerspectiveCamera(30,320/230,0.1,40);
      const isBig=(m.k==='wdragon'||m.k==='rdragon'||m.k==='camel'||m.k==='sphinx'||m.k==='crow'||m.k==='bat22');
      const d=isBig?6.4:5.1;
      cam.position.set(0, isBig?1.75:1.35, d);
      cam.lookAt(0, isBig?1.65:1.25, 0);
      ren.render(sc,cam);
      const cell=document.createElement('div');
      cell.style.cssText='position:relative;border:1px solid #6b5336;border-radius:4px;overflow:hidden;background:#1b140e';
      const img=document.createElement('img');
      img.src=ren.domElement.toDataURL('image/png');
      img.style.cssText='width:100%;height:100%;object-fit:contain;display:block';
      const lbl=document.createElement('div');
      lbl.textContent=`#${(pg===1?1:12)+i} ${m.k} — ${m.n}`;
      lbl.style.cssText='position:absolute;left:4px;top:3px;padding:2px 6px;background:rgba(0,0,0,.78);color:#ffe29a;font:700 11px sans-serif;border-radius:3px';
      cell.append(img,lbl);wrap.appendChild(cell);
    }
    ren.dispose();
    wrap.dataset.ready='1';
  };
  setTimeout(runSheet,600);
}
})();
