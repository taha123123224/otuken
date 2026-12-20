// ================= BL113 v10.113.0: Mükemmel Savaş/İtem Dengesi + Modern Metin2 İkonları + 360° 3B Çanta & Market Vitrini =================
const BL113={
  balanced:false,
  pv:{ren:null,sc:null,cam:null,rig:null,root:null,yaw:0.35,drag:false,lx:0,raf:0,lastKey:'',host:null,animMode:'idle'}
};

// ---------------- 1. SİLAH, ZIRH & +0..+9 GÜÇ DENGESİ ALGORİTMASI ----------------
function bl113ApplyItemBalance(){
  if(BL113.balanced||typeof ITEMS==='undefined')return;
  BL113.balanced=true;
  for(const id in ITEMS){
    const d=ITEMS[id];if(!d)continue;
    const L=Math.max(1,d.lvl||1);
    // Tüm silahlar: belirgin, hissedilir ve seviye/kademeye göre artan gerçek saldırı gücü
    if(d.slot==='weapon'){
      const mult=d.sub==='big'||d.sub==='gaxe'||d.sub==='axe'?1.28:d.sub==='dagger'||d.sub==='gdag'?0.92:d.sub==='fan'?0.98:1.06;
      const uqMul=d.uq?1.32:1.0;
      const mn=Math.round((22+L*4.6)*mult*uqMul);
      const mx=Math.round((32+L*5.9)*mult*uqMul);
      if(Array.isArray(d.atk)){
        d.atk=[Math.max(d.atk[0],mn),Math.max(d.atk[1],mx)];
      }else if(d.base&&d.base.atk){
        d.base.atk=Math.max(d.base.atk,Math.round((mn+mx)/2));
      }
    }
    // Tüm zırh, kask, kalkan, çizmeler: güçlü savunma + zırhlara gerçek HP bonusu!
    if(d.slot==='armor'){
      const nd=Math.round((16+L*3.6)*(d.uq?1.25:1));
      if(typeof d.def==='number')d.def=Math.max(d.def,nd);
      d.base=Object.assign({},d.base||{});
      d.base.hp=Math.max(d.base.hp||0,Math.round(80+L*18));
    }else if(d.slot==='helmet'){
      const nd=Math.round((9+L*1.8)*(d.uq?1.25:1));
      if(typeof d.def==='number')d.def=Math.max(d.def,nd);
    }else if(d.slot==='shield'){
      const nd=Math.round((12+L*2.2)*(d.uq?1.25:1));
      if(typeof d.def==='number')d.def=Math.max(d.def,nd);
    }else if(d.slot==='shoes'){
      const nd=Math.round((7+L*1.2)*(d.uq?1.25:1));
      if(typeof d.def==='number')d.def=Math.max(d.def,nd);
    }
  }
}

// +0..+9 artı basma çarpanı (her +1 gerçek güç sıçraması verir: +9 = 2.35×!)
const BL113_PLUS=[1,1.14,1.28,1.44,1.62,1.84,2.06,2.24,2.45,2.70];
function bl113PlusMul(p){return BL113_PLUS[clamp(p|0,0,9)]||1;}

// Oyuncu istatistikleri ve seviye farkı hasar algoritması
function bl113HookCombat(){
  // 1) Stat hesaplama: seviye + silah + zırh gücünü gerçekçi hissettir
  if(typeof calcStats==='function'&&!calcStats._bl113){
    const oldCS=calcStats;
    calcStats=function(){
      bl113ApplyItemBalance();
      oldCS.apply(this,arguments);
      if(!P||!S)return;
      const L=Math.max(1,P.lvl||1);
      // Silah ve zırh +0..+9 ekstra güç bonusu + seviye gücü
      const wp=P.eq&&P.eq.weapon,wd=wp&&ITEMS[wp.id];
      const ar=P.eq&&P.eq.armor,ad=ar&&ITEMS[ar.id];
      const wBonus=wp&&wd?Math.round((bl113PlusMul(wp.plus)-1)*(wd.atk?(wd.atk[0]+wd.atk[1])*.35:(wd.base&&wd.base.atk||40)*.55)):0;
      const aBonus=ar&&ad?Math.round((bl113PlusMul(ar.plus)-1)*(ad.def||20)*.65):0;
      const lvAtk=Math.round(L*4.5+Math.pow(L,1.25)*.8);
      const lvDef=Math.round(L*2.4+Math.pow(L,1.15)*.45);
      const lvHp=Math.round(L*32+(ad&&ad.base&&ad.base.hp?ad.base.hp*bl113PlusMul(ar.plus)*.5:0));
      S.atkMin=Math.round((S.atkMin||10)+lvAtk+wBonus);
      S.atkMax=Math.round((S.atkMax||15)+lvAtk*1.15+wBonus*1.2);
      S.matk=Math.round((S.matk||10)+lvAtk*1.1+wBonus);
      S.def=Math.round((S.def||5)+lvDef+aBonus);
      S.maxHp=Math.round((S.maxHp||100)+lvHp);
      if(P.hp>S.maxHp)P.hp=S.maxHp;
    };
    calcStats._bl113=1;
  }

  // 2) Seviye farkı hasar çarpanı: 100 Sv. oyuncu 20-30 Sv. canavara TEK ATAR, kendi seviyesinde akıcı keser!
  if(typeof calcHit==='function'&&!calcHit._bl113){
    const oldCH=calcHit;
    calcHit=function(m,raw,o={}){
      const res=oldCH.apply(this,arguments);
      if(!P||!m||!res)return res;
      const lvDiff=(P.lvl||1)-(m.lvl||1);
      let mul=1.22; // Temel akıcılık çarpanı (oyun asla işkence olmaz!)
      if(lvDiff>0){
        // Her yüksek seviye için güçlü üstünlük: lvDiff=10 -> ~2.3×, lvDiff=40 -> ~5.6×, lvDiff=70 -> ~9.5×!
        mul*=1+Math.min(10.5,lvDiff*0.09+Math.pow(lvDiff,1.35)*0.028);
      }else if(lvDiff<-8){
        // Çok yüksek seviyeli canavarda bile asla 1 vurup tıkanma, en az 0.55×
        mul*=Math.max(0.55,1+(lvDiff+8)*0.025);
      }
      // Anıt Kutsaması bonusu (+%8 saldırı)
      if(P.anitBuffUntil&&P.anitBuffUntil>Date.now())mul*=1.08;
      res.d=Math.max(1,Math.round(res.d*mul));
      return res;
    };
    calcHit._bl113=1;
  }
}

// ---------------- 2. MODERN METİN2 İTEM İKON STİLİ & 3B MODEL İKON ZORLAMA ----------------
function bl113StyleCSS(){
  if(document.getElementById('bl113Css'))return;
  const st=document.createElement('style');st.id='bl113Css';
  st.textContent=`
/* Metin2Atlas Tarzı Modern Çanta + 360° 3B Karakter Vitrini */
#p-inv{
  width:min(500px,95vw)!important;max-width:500px!important;
}
#p-inv .bl113-top{
  display:grid;grid-template-columns:186px 1fr;gap:10px;margin-bottom:10px;align-items:stretch;width:100%;box-sizing:border-box;
}
#p-inv .eqgrid{width:100%!important;min-width:0!important;box-sizing:border-box!important}
#p-inv .bl113-stage{
  position:relative;height:236px;border-radius:8px;overflow:hidden;
  border:1px solid #8a6938;
  background:radial-gradient(ellipse at 50% 30%,#2a2016 0%,#120d09 68%,#090604 100%);
  box-shadow:inset 0 0 22px rgba(0,0,0,.85),0 4px 14px rgba(0,0,0,.6);
  cursor:grab;user-select:none;touch-action:none;
}
#p-inv .bl113-stage:active{cursor:grabbing}
#p-inv .bl113-stage canvas{width:100%!important;height:100%!important;display:block}
#p-inv .bl113-hint{
  position:absolute;left:6px;right:6px;bottom:5px;display:flex;justify-content:space-between;align-items:center;gap:4px;
  pointer-events:none;font:600 10.5px 'Alegreya Sans',sans-serif;color:#d8c196;text-shadow:0 1px 2px #000;
}
#p-inv .bl113-hint button{
  pointer-events:auto;cursor:pointer;padding:2px 7px;border-radius:4px;border:1px solid #8a6938;
  background:rgba(24,16,10,.86);color:#ffe4a0;font:700 10px 'Alegreya Sans',sans-serif;
}
#p-inv .bl113-hint button:hover{border-color:#ffd978;background:#3a2715}
#p-inv .bl113-statbar{
  display:flex;flex-wrap:wrap;gap:6px;padding:6px 8px;margin-bottom:8px;border-radius:6px;
  border:1px solid #5c462b;background:linear-gradient(90deg,#201710,#130d09);
  font:600 12px 'Alegreya Sans',sans-serif;color:#e5d2b0;
}
#p-inv .bl113-statbar b{color:#ffe08a}
/* Modern Metin2 İkon Yuvaları */
#p-inv .slot,#p-shop .slot{
  position:relative;overflow:hidden;
  background:radial-gradient(circle at 50% 34%,#3a2c1e 0%,#1a130c 68%,#0d0906 100%)!important;
  border:1px solid #6b5234!important;border-radius:6px!important;
  box-shadow:inset 0 1px 0 rgba(255,228,160,.16),inset 0 -3px 8px rgba(0,0,0,.75)!important;
}
#p-inv .slot:hover,#p-shop .slot:hover{
  border-color:#ffd978!important;
  box-shadow:inset 0 0 12px rgba(255,205,95,.32),0 0 8px rgba(255,198,85,.4)!important;
}
#p-inv .slot img,#p-shop .slot img{
  filter:drop-shadow(0 2px 4px rgba(0,0,0,.85)) contrast(1.08) saturate(1.12)!important;
}
#p-inv .slot .plus{
  background:linear-gradient(180deg,#523616,#241508);border:1px solid #cfa04c;border-radius:3px;
  padding:0 3px;font-size:10px!important;color:#ffe69a!important;
}
/* Market 3B Önizleme Köşesi */
#bl113MkStage{
  width:100%;height:190px;border-radius:10px;overflow:hidden;margin-bottom:10px;position:relative;
  border:1px solid #96723b;
  background:radial-gradient(ellipse at 50% 35%,#2b2015,#110c08 75%);
  cursor:grab;user-select:none;touch-action:none;
}
#bl113MkStage:active{cursor:grabbing}
#bl113MkStage canvas{width:100%!important;height:100%!important;display:block}
@media(max-width:600px){
  #p-inv .bl113-top{grid-template-columns:1fr}
  #p-inv .bl113-stage{height:185px}
}
`;
  document.head.appendChild(st);
}

// ---------------- 3. 360° SÜRÜKLENEBİLİR CANLI 3B KARAKTER ÖNİZLEME MOTORU ----------------
function bl113EnsurePreview(hostEl){
  if(!hostEl||typeof THREE==='undefined'||!P)return;
  const pv=BL113.pv;
  if(!pv.ren){
    const ren=new THREE.WebGLRenderer({antialias:true,alpha:true,powerPreference:'low-power'});
    ren.setPixelRatio(Math.min(2,window.devicePixelRatio||1));
    ren.outputColorSpace=THREE.SRGBColorSpace;
    ren.toneMapping=THREE.ACESFilmicToneMapping;
    ren.toneMappingExposure=1.18;
    const sc=new THREE.Scene();
    const cam=new THREE.PerspectiveCamera(34,192/236,0.1,30);
    cam.position.set(0,1.28,3.35);cam.lookAt(0,0.96,0);
    sc.add(new THREE.AmbientLight(0xffe9cc,1.05));
    const key=new THREE.DirectionalLight(0xfff2d6,1.85);key.position.set(2.5,4.2,3.2);sc.add(key);
    const rim=new THREE.DirectionalLight(0x78b8ff,0.85);rim.position.set(-2.6,2.4,-2.5);sc.add(rim);
    const fill=new THREE.DirectionalLight(0xffb866,0.55);fill.position.set(0,1.2,-2.2);sc.add(fill);
    // Metin2Atlas tarzı parlak altın zemin diski
    const disc=new THREE.Mesh(
      new THREE.RingGeometry(0.45,0.92,40),
      new THREE.MeshBasicMaterial({color:0xd8a84a,transparent:true,opacity:.32,side:THREE.DoubleSide})
    );
    disc.rotation.x=-Math.PI/2;disc.position.y=0.01;sc.add(disc);
    const ped=new THREE.Mesh(
      new THREE.CylinderGeometry(0.86,0.96,0.10,32),
      new THREE.MeshStandardMaterial({color:0x2b2117,roughness:.5,metalness:.35})
    );
    ped.position.y=-0.05;sc.add(ped);
    const root=new THREE.Group();sc.add(root);
    pv.ren=ren;pv.sc=sc;pv.cam=cam;pv.root=root;
  }
  if(pv.host!==hostEl){
    pv.host=hostEl;
    const oldCv=hostEl.querySelector('canvas');if(oldCv&&oldCv!==pv.ren.domElement)oldCv.remove();
    hostEl.prepend(pv.ren.domElement);
    const w=Math.max(160,hostEl.clientWidth||192),h=Math.max(160,hostEl.clientHeight||236);
    pv.ren.setSize(w,h,false);
    pv.cam.aspect=w/h;pv.cam.updateProjectionMatrix();
    if(!hostEl._bl113Drag){
      hostEl._bl113Drag=1;
      const down=e=>{pv.drag=true;pv.lx=(e.touches?e.touches[0].clientX:e.clientX);};
      const move=e=>{
        if(!pv.drag)return;
        const cx=e.touches?e.touches[0].clientX:e.clientX;
        pv.yaw+=(cx-pv.lx)*0.014;pv.lx=cx;
      };
      const up=()=>{pv.drag=false;};
      hostEl.addEventListener('mousedown',down);
      hostEl.addEventListener('touchstart',down,{passive:true});
      window.addEventListener('mousemove',move);
      window.addEventListener('touchmove',move,{passive:true});
      window.addEventListener('mouseup',up);
      window.addEventListener('touchend',up);
    }
  }
  // Karakter ekipmanı değiştiyse 3B önizleme modelini güncelle
  const ap=typeof appearP==='function'?appearP():{cls:P.cls,arm:P.eq&&P.eq.armor&&P.eq.armor.id,wid:P.eq&&P.eq.weapon&&P.eq.weapon.id,wsub:P.eq&&P.eq.weapon&&ITEMS[P.eq.weapon.id]&&ITEMS[P.eq.weapon.id].sub,wtier:P.eq&&P.eq.weapon&&ITEMS[P.eq.weapon.id]&&ITEMS[P.eq.weapon.id].tier};
  const key=[ap.cls,ap.arm||'',ap.wid||'',ap.tkf||'',ap.kit95||'',P.look&&P.look.sex||''].join('|');
  if(pv.lastKey!==key||!pv.rig){
    pv.lastKey=key;
    while(pv.root.children.length)pv.root.remove(pv.root.children[0]);
    try{
      const R=buildHuman(Object.assign({},ap));
      if(R&&R.root){
        R.root.position.set(0,0,0);
        R.root.rotation.set(0,0,0);
        pv.root.add(R.root);
        pv.rig=R;
      }
    }catch(e){console.warn('bl113Preview',e);}
  }
  bl113StartLoop();
}

function bl113StartLoop(){
  const pv=BL113.pv;
  if(pv.raf)return;
  let prev=performance.now();
  const tick=()=>{
    const invOpen=document.getElementById('p-inv')&&!document.getElementById('p-inv').hidden;
    const mkOpen=typeof PT!=='undefined'&&PT.open&&document.getElementById('bl113MkStage');
    if(!invOpen&&!mkOpen){pv.raf=0;return;}
    pv.raf=requestAnimationFrame(tick);
    const now=performance.now(),dt=Math.min(0.05,(now-prev)/1000);prev=now;
    if(!pv.drag)pv.yaw+=dt*0.28;
    if(pv.root)pv.root.rotation.y=pv.yaw;
    if(pv.rig&&typeof animHuman==='function'){
      try{
        animHuman(pv.rig,{moving:pv.animMode==='run',face:0,walk:now*0.006,dead:false,mount:false},dt);
        pv.rig.root.rotation.y=Math.PI/2;
      }catch(e){}
    }
    if(pv.ren&&pv.sc&&pv.cam)pv.ren.render(pv.sc,pv.cam);
  };
  pv.raf=requestAnimationFrame(tick);
}

// Çanta (#p-inv) içine 360° 3B Karakter Vitrini + Güç Özeti yerleştir
function bl113HookInv(){
  if(typeof renderInv!=='function'||renderInv._bl113)return;
  const oldRI=renderInv;
  renderInv=function(){
    const out=oldRI.apply(this,arguments);
    try{
      bl113StyleCSS();
      const inv=document.getElementById('p-inv');
      const eq=inv&&inv.querySelector('.eqgrid');
      if(!inv||!eq||!P)return out;
      // Üst konteyner: solda 360° 3B sahne, sağda ekipman yuvaları
      let top=inv.querySelector('.bl113-top');
      if(!top){
        top=document.createElement('div');top.className='bl113-top';
        const stg=document.createElement('div');stg.className='bl113-stage';
        stg.innerHTML='<div class="bl113-hint"><span>⟳ Sürükle 360°</span><button type="button" id="bl113AnimBtn">Bekle / Koş</button></div>';
        eq.parentNode.insertBefore(top,eq);
        top.appendChild(stg);
        top.appendChild(eq);
        const btn=stg.querySelector('#bl113AnimBtn');
        if(btn)btn.onclick=ev=>{ev.stopPropagation();BL113.pv.animMode=BL113.pv.animMode==='run'?'idle':'run';};
      }
      // Hızlı güç özet çubuğu (Saldırı / Savunma / Can / Kritik)
      let sb=inv.querySelector('.bl113-statbar');
      if(!sb){sb=document.createElement('div');sb.className='bl113-statbar';top.parentNode.insertBefore(sb,top.nextSibling);}
      if(typeof S!=='undefined'&&S){
        sb.innerHTML=`<span>⚔️ Saldırı: <b>${S.atkMin||0}–${S.atkMax||0}</b></span><span>🛡️ Savunma: <b>${S.def||0}</b></span><span>❤️ Can: <b>${fmt(S.maxHp||0)}</b></span><span>⚡ Kritik: <b>%${Math.round(S.crit||0)}</b></span>`;
      }
      if(!inv.hidden){
        const stg=top.querySelector('.bl113-stage');
        if(stg)bl113EnsurePreview(stg);
      }
    }catch(e){console.warn('bl113Inv',e);}
    return out;
  };
  renderInv._bl113=1;
}

// Market (PT) açıkken de üst kısma canlı 360° 3B Karakter Önizleme ekle
function bl113HookMarket(){
  if(typeof ptRender!=='function'||ptRender._bl113)return;
  const oldPR=ptRender;
  ptRender=function(){
    const out=oldPR.apply(this,arguments);
    try{
      bl113StyleCSS();
      if(typeof PT==='undefined'||!PT.open||PT.tab!=='market'||!P)return out;
      const body=document.querySelector('#ptBody, .pt-body, #portal .body');
      if(!body||body.querySelector('#bl113MkStage'))return out;
      const stg=document.createElement('div');stg.id='bl113MkStage';
      stg.innerHTML='<div style="position:absolute;left:10px;top:8px;font:700 12px Cinzel,serif;color:#ffe296;text-shadow:0 1px 3px #000;pointer-events:none">✦ CANLI 3B KARAKTER VİTRİNİ (360° SÜRÜKLE)</div>';
      body.prepend(stg);
      bl113EnsurePreview(stg);
    }catch(e){}
    return out;
  };
  ptRender._bl113=1;
}

// ---------------- BAŞLATMA ----------------
bl113StyleCSS();
bl113ApplyItemBalance();
bl113HookCombat();
bl113HookInv();
bl113HookMarket();
