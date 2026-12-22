// ================= BL113 v10.113.0: Mükemmel Savaş/İtem Dengesi + Nostaljik MMORPG HEYBE 360° 3B Tasarımı =================
const BL113={
  balanced:false,
  statsOpen:false,
  pv:{ren:null,sc:null,cam:null,rig:null,root:null,yaw:0,drag:false,lx:0,raf:0,lastKey:'',host:null,animMode:'idle'}
};

// ---------------- 1. SİLAH, ZIRH & +0..+9 GÜÇ DENGESİ ALGORİTMASI ----------------
function bl113ApplyItemBalance(){
  if(BL113.balanced||typeof ITEMS==='undefined')return;
  BL113.balanced=true;
  for(const id in ITEMS){
    const d=ITEMS[id];if(!d)continue;
    const L=Math.max(1,d.lvl||1);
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

const BL113_PLUS=[1,1.14,1.28,1.44,1.62,1.84,2.06,2.24,2.45,2.70];
function bl113PlusMul(p){return BL113_PLUS[clamp(p|0,0,9)]||1;}

function bl113HookCombat(){
  if(typeof calcStats==='function'&&!calcStats._bl113){
    const oldCS=calcStats;
    calcStats=function(){
      bl113ApplyItemBalance();
      oldCS.apply(this,arguments);
      if(!P||!S)return;
      const L=Math.max(1,P.lvl||1);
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

  if(typeof calcHit==='function'&&!calcHit._bl113){
    const oldCH=calcHit;
    calcHit=function(m,raw,o={}){
      const res=oldCH.apply(this,arguments);
      if(!P||!m||!res)return res;
      const lvDiff=(P.lvl||1)-(m.lvl||1);
      let mul=1.22;
      if(lvDiff>0){
        mul*=1+Math.min(10.5,lvDiff*0.09+Math.pow(lvDiff,1.35)*0.028);
      }else if(lvDiff<-8){
        mul*=Math.max(0.55,1+(lvDiff+8)*0.025);
      }
      if(P.anitBuffUntil&&P.anitBuffUntil>Date.now())mul*=1.08;
      res.d=Math.max(1,Math.round(res.d*mul));
      return res;
    };
    calcHit._bl113=1;
  }
}

// ---------------- 2. NOSTALJİK MMORPG HEYBE TASARIMI (REFERANS RENK TONU & OYMA ÇERÇEVE) ----------------
function bl113StyleCSS(){
  if(document.getElementById('bl113Css'))return;
  const st=document.createElement('style');st.id='bl113Css';
  st.textContent=`
/* Dış Pencere: Nostaljik Oyma Antik Bronz-Taş Bordür (Referans Tonu) */
html body #p-inv{
  width:348px!important;max-width:96vw!important;max-height:92vh!important;top:28px!important;
  background:linear-gradient(180deg,#231a13 0%,#18110c 46%,#110c09 100%)!important;
  border:5px solid #584836!important;border-radius:4px!important;
  box-shadow:
    inset 0 0 0 1px #9b8362,
    inset 0 0 0 3px #1c140e,
    0 0 0 1px #140e09,
    0 0 0 2px #8e7453,
    0 22px 58px rgba(0,0,0,.95)!important;
  overflow:visible!important;
}
/* 4 Köşe Nostaljik Oyma Filigre + Turkuaz Taş */
html body #p-inv .hb-gem{
  position:absolute;width:12px;height:12px;border-radius:50%;z-index:12;pointer-events:none;
  background:radial-gradient(circle at 35% 30%,#aef6f0,#3a9e9b 58%,#143d40 100%);
  border:2px solid #b89866;box-shadow:0 0 0 1px #241910,0 2px 5px #000;
}
html body #p-inv .hb-gem.tl{top:-8px;left:-8px}
html body #p-inv .hb-gem.tr{top:-8px;right:-8px}
html body #p-inv .hb-gem.bl{bottom:-8px;left:-8px}
html body #p-inv .hb-gem.br{bottom:-8px;right:-8px}

html body #p-inv>header{
  background:linear-gradient(180deg,#2d2219 0%,#1d150f 65%,#150f0b 100%)!important;
  border-bottom:2px solid #6e5940!important;
  padding:7px 12px!important;min-height:38px!important;
  justify-content:center!important;position:relative!important;
  box-shadow:inset 0 1px 0 rgba(235,205,155,.16)!important;
}
html body #p-inv>header span,html body #p-inv>header h3{
  font:700 18px Cinzel,Georgia,serif!important;letter-spacing:.14em!important;
  color:#efe0be!important;text-shadow:0 2px 4px #000!important;
  background:none!important;-webkit-text-fill-color:#efe0be!important;filter:none!important;
}
html body #p-inv .body,html body #p-inv #b-inv{
  padding:8px 10px 10px!important;overflow-y:auto!important;max-height:calc(92vh - 46px)!important;
}

/* ÜST 3B SAHNE: Sıcak Koyu Otağ Derinliği + Oymalı Taş Kürsü + Sol 4 / Sağ 4 Gerçek İkonlu Yuva */
.hb-hero{
  position:relative!important;height:288px!important;min-height:288px!important;border-radius:3px!important;overflow:hidden!important;margin-bottom:7px!important;
  border:2px solid #66523b!important;
  background:
    radial-gradient(ellipse at 50% 38%,rgba(104,72,44,.42) 0%,rgba(34,24,17,.90) 58%,rgba(16,11,8,1) 100%),
    repeating-linear-gradient(108deg,rgba(195,150,95,.04) 0 2px,transparent 2px 26px)!important;
  box-shadow:inset 0 0 0 1px #1d140e,inset 0 0 30px rgba(0,0,0,.92)!important;
}
.hb-stage{
  position:absolute;inset:0;cursor:grab;user-select:none;touch-action:none;z-index:1;
}
.hb-stage:active{cursor:grabbing}
.hb-stage canvas{width:100%!important;height:100%!important;display:block}
.hb-col{
  position:absolute;top:8px;bottom:8px;width:62px;z-index:4;
  display:flex;flex-direction:column;justify-content:space-between;align-items:center;
  pointer-events:none;
}
.hb-col.left{left:7px}
.hb-col.right{right:7px}
.hb-eq-wrap{
  display:flex;flex-direction:column;align-items:center;gap:2px;pointer-events:auto;
}
/* Nostaljik Çift Çerçeveli Ekipman Yuvası */
.hb-eq-wrap .slot{
  display:flex!important;align-items:center!important;justify-content:center!important;
  width:50px!important;height:50px!important;min-width:50px!important;min-height:50px!important;
  margin:0!important;padding:0!important;position:relative!important;box-sizing:border-box!important;
  background:radial-gradient(circle at 50% 35%,#30241a 0%,#1a130d 72%,#100b08 100%)!important;
  border:2px solid #8a7050!important;border-radius:2px!important;
  box-shadow:inset 0 0 0 2px #1a120c,inset 0 0 0 3px #5c4832,inset 0 2px 8px rgba(0,0,0,.9),0 2px 7px rgba(0,0,0,.92)!important;
  cursor:pointer!important;
}
.hb-eq-wrap .slot:hover{
  border-color:#e5c378!important;
  box-shadow:inset 0 0 0 2px #241910,inset 0 0 12px rgba(230,190,100,.35),0 0 8px rgba(230,190,100,.45)!important;
}
.hb-eq-wrap .slot .lab{display:none!important}
.hb-eq-sil{width:28px;height:28px;opacity:.42;pointer-events:none;filter:drop-shadow(0 1px 2px #000)}
.hb-eq-lbl{
  font:700 11px/1.05 'Alegreya Sans',sans-serif;color:#ead9b8;
  text-shadow:0 1px 3px #000,0 0 5px #000;
}

/* Açılır Özellikler Satırı */
.hb-acc-btn{
  width:100%;display:flex;align-items:center;justify-content:space-between;
  padding:5px 10px;margin-bottom:6px;border-radius:2px;cursor:pointer;
  border:1px solid #5e4b36;background:linear-gradient(180deg,#231a13,#150f0b);
  color:#ead7b3;font:700 12.5px 'Alegreya Sans',sans-serif;text-align:left;
}
.hb-acc-btn:hover{border-color:#c9a664;color:#fff0ca}
.hb-acc-body{
  display:grid;grid-template-columns:1fr 1fr;gap:4px 10px;
  padding:7px 10px;margin:-3px 0 7px;border:1px solid #52402d;border-top:0;border-radius:0 0 3px 3px;
  background:#130e0a;font:600 12px 'Alegreya Sans',sans-serif;color:#dcc7a2;
}
.hb-acc-body b{color:#ffe08a}

/* Tek Satır: 4 Çanta Sekmesi (I, II, III, IV) + Sırala */
html body #p-inv,
html.uik body #p-inv,
html.triumph body #p-inv{
  width:362px!important;max-width:96vw!important;min-width:340px!important;
}
.hb-bar{
  display:flex;align-items:center;justify-content:space-between;gap:5px;margin-bottom:6px;width:100%;
}
.hb-bar .hb-tabs{
  display:grid!important;grid-template-columns:repeat(4,1fr)!important;gap:4px!important;margin:0!important;flex:1!important;min-width:0!important;
}
.hb-bar .hb-tab{
  display:flex!important;align-items:center!important;justify-content:center!important;gap:3px!important;
  min-width:0!important;width:100%!important;height:26px!important;padding:0 4px!important;border-radius:2px!important;
  border:1.5px solid #634f39!important;background:linear-gradient(180deg,#261d15,#16100b)!important;
  color:#d2be9a!important;font:700 12px Cinzel,serif!important;cursor:pointer!important;
  white-space:nowrap!important;box-sizing:border-box!important;
}
.hb-bar .hb-tab small{font:700 10px 'Alegreya Sans',sans-serif!important;color:#a89578!important;display:inline!important}
.hb-bar .hb-tab:hover{border-color:#c8a460!important;color:#fff0cc!important}
.hb-bar .hb-tab.on{
  border-color:#4fb3aa!important;
  background:linear-gradient(180deg,#1c4a4c,#112e30)!important;
  color:#e8fffc!important;box-shadow:inset 0 0 8px rgba(80,200,190,.32)!important;
}
.hb-bar .hb-tab.on small{color:#a8f5ee!important}
.hb-bar .hb-tab.lock{opacity:.78;border-style:dashed!important}
.hb-bar .hb-tab.hasnew{border-color:#f0c45a!important;box-shadow:0 0 8px #f0c45a66!important}
html body #p-inv .bagtabs{display:none!important}
#tip{z-index:99999!important;pointer-events:none!important}
.hb-act-btn{
  padding:4px 9px;height:26px;border-radius:2px;cursor:pointer;flex:none;
  border:1.5px solid #6e573e;background:linear-gradient(180deg,#2a2017,#18120c);
  color:#ede0c2;font:700 11.5px 'Alegreya Sans',sans-serif;white-space:nowrap;
}
.hb-act-btn:hover{border-color:#d8b366;color:#fff2cc}

/* 5 Sütunlu Büyük Nostaljik Çift-Çerçeveli Çanta Izgarası */
html body #p-inv .invgrid{
  display:grid!important;grid-template-columns:repeat(5,1fr)!important;
  gap:4px!important;padding:4px!important;
  border:2px solid #594633!important;border-radius:2px!important;
  background:#110c09!important;
  max-height:310px!important;min-height:255px!important;overflow-y:auto!important;
  box-shadow:inset 0 2px 10px rgba(0,0,0,.9)!important;
}
html body #p-inv .invgrid .slot{
  width:100%!important;aspect-ratio:1/1!important;height:auto!important;
  background:radial-gradient(circle at 50% 34%,#2d2218 0%,#17110c 72%,#0f0b08 100%)!important;
  border:2px solid #7e6547!important;border-radius:2px!important;
  box-shadow:inset 0 0 0 2px #1a120c,inset 0 0 0 3px #4d3c2a,inset 0 2px 6px rgba(0,0,0,.88)!important;
}
html body #p-inv .invgrid .slot:hover,html body #p-inv .invgrid .slot.sel{
  border-color:#ecc674!important;
  box-shadow:inset 0 0 0 2px #241910,inset 0 0 10px rgba(235,195,105,.32),0 0 6px rgba(235,195,105,.4)!important;
}
html body #p-inv .slot img{
  width:84%!important;height:84%!important;object-fit:contain!important;pointer-events:none!important;
  filter:drop-shadow(0 2px 3px rgba(0,0,0,.92)) contrast(1.08) saturate(1.12)!important;
}
html body #p-inv .slot .plus{
  position:absolute!important;top:3px!important;left:4px!important;right:auto!important;bottom:auto!important;pointer-events:none!important;
  background:none!important;border:0!important;padding:0!important;
  font:800 11.5px/1 'Alegreya Sans',sans-serif!important;color:#ffe694!important;
  text-shadow:0 1px 3px #000,0 0 3px #000!important;
}
html body #p-inv .slot .cnt{
  position:absolute!important;bottom:3px!important;right:4px!important;pointer-events:none!important;
  font:800 11.5px/1 'Alegreya Sans',sans-serif!important;color:#ffffff!important;
  text-shadow:0 1px 3px #000,0 0 3px #000!important;
}
.hb-stars{
  position:absolute;left:4px;bottom:3px;font-size:10px;line-height:1;
  color:#56e8dc;text-shadow:0 0 4px #20c4b8,0 1px 2px #000;pointer-events:none;
}

/* Alt Para Şeridi & İpucu Kutusu */
.hb-cur{
  display:flex;align-items:center;justify-content:space-between;
  padding:8px 5px 6px;margin-top:5px;border-top:1px solid #594633;
  font:700 13.5px 'Alegreya Sans',sans-serif;color:#f4e5c8;
}
.hb-cur .bp{display:flex;align-items:center;gap:6px;color:#7eeae0}
.hb-cur .yg{display:flex;align-items:center;gap:6px;color:#f5e4be}
.hb-foot-tip{
  padding:8px 10px;border:1.5px solid #52402d;border-radius:2px;
  background:linear-gradient(180deg,#18120d,#100b08);
  font:500 12.5px/1.4 'Alegreya Sans',sans-serif;color:#cbb99a;min-height:42px;
}

/* Eski fazlalık tüm çanta üst/alt barlarını TAMAMEN gizle */
html body #p-inv .invtop,html body #p-inv .eqgrid,html body #p-inv .invbar,
html body #p-inv .invstats,html body #p-inv .inv-sort-row,html body #p-inv .invfoot,
html body #p-inv .inv-foot,html body #p-inv .ukYang,html body #p-inv .inv-selbar,
html body #p-inv [data-act="sort"]:not(.hb-act-btn),
html body #p-inv [data-act="mount"]:not(.hb-act-btn){display:none!important}

/* Market 3B Önizleme Köşesi */
#bl113MkStage{
  width:100%;height:195px;border-radius:6px;overflow:hidden;margin-bottom:10px;position:relative;
  border:2px solid #6e573e;
  background:radial-gradient(ellipse at 50% 35%,#2b2015,#110c08 75%);
  cursor:grab;user-select:none;touch-action:none;
}
#bl113MkStage:active{cursor:grabbing}
#bl113MkStage canvas{width:100%!important;height:100%!important;display:block}
`;
  document.head.appendChild(st);
}

// Oymalı Nostaljik Koyu Bazalt-Bronz Taş Kürsü Dokusu (açık mavi yok — tamamen antik taş & bronz oyma!)
function bl113PedestalTex(){
  const c=document.createElement('canvas');c.width=256;c.height=256;
  const g=c.getContext('2d'),cx=128,cy=128;
  const rg=g.createRadialGradient(cx,cy,8,cx,cy,126);
  rg.addColorStop(0,'#463c32');rg.addColorStop(.52,'#322a22');rg.addColorStop(.82,'#221c17');rg.addColorStop(1,'#14100d');
  g.fillStyle=rg;g.fillRect(0,0,256,256);
  g.strokeStyle='rgba(195,160,104,.55)';g.lineWidth=3.5;
  g.beginPath();g.arc(cx,cy,106,0,TAU);g.stroke();
  g.strokeStyle='rgba(150,118,74,.38)';g.lineWidth=1.8;
  g.beginPath();g.arc(cx,cy,90,0,TAU);g.stroke();
  g.strokeStyle='rgba(190,158,105,.25)';g.lineWidth=2;
  g.beginPath();g.arc(cx,cy,66,0,TAU);g.stroke();
  for(let i=0;i<16;i++){
    const a=i*TAU/16;
    g.strokeStyle=i%2?'rgba(210,175,115,.45)':'rgba(130,104,70,.28)';g.lineWidth=2.2;
    g.beginPath();g.moveTo(cx+Math.cos(a)*91,cy+Math.sin(a)*91);g.lineTo(cx+Math.cos(a)*105,cy+Math.sin(a)*105);g.stroke();
  }
  const tx=new THREE.CanvasTexture(c);tx.colorSpace=THREE.SRGBColorSpace;return tx;
}

// ---------------- 3. 360° SÜRÜKLENEBİLİR CANLI 3B KARAKTER VİTRİNİ ----------------
function bl113EnsurePreview(hostEl){
  if(!hostEl||typeof THREE==='undefined'||!P)return;
  const pv=BL113.pv;
  if(!pv.ren){
    const ren=new THREE.WebGLRenderer({antialias:true,alpha:true,powerPreference:'low-power'});
    ren.setPixelRatio(Math.min(2,window.devicePixelRatio||1));
    ren.outputColorSpace=THREE.SRGBColorSpace;
    ren.toneMapping=THREE.ACESFilmicToneMapping;
    ren.toneMappingExposure=1.24;
    const sc=new THREE.Scene();
    const cam=new THREE.PerspectiveCamera(31,326/288,0.1,30);
    cam.position.set(0,1.16,3.26);cam.lookAt(0,0.90,0);
    sc.add(new THREE.AmbientLight(0xffebd0,1.18));
    const key=new THREE.DirectionalLight(0xfff2d8,2.0);key.position.set(1.6,3.8,4.2);sc.add(key);
    const leftL=new THREE.DirectionalLight(0xffce94,0.95);leftL.position.set(-3.2,2.2,2.2);sc.add(leftL);
    const rim=new THREE.DirectionalLight(0x70c8c4,0.85);rim.position.set(-1.8,2.4,-3.2);sc.add(rim);
    const backL=new THREE.DirectionalLight(0xffb466,0.75);backL.position.set(2.0,1.8,-2.8);sc.add(backL);

    // Nostaljik Oymalı Koyu Bazalt Taş Kürsü (yan yüzü oymalı koyu taş, üst yüzü rünlü taş)
    const pTex=bl113PedestalTex();
    const sideMat=new THREE.MeshStandardMaterial({color:0x36302a,roughness:.76,metalness:.22});
    const topMat=new THREE.MeshStandardMaterial({map:pTex,roughness:.62,metalness:.26});
    const ped=new THREE.Mesh(new THREE.CylinderGeometry(0.76,0.88,0.28,32),[sideMat,topMat,sideMat]);
    ped.position.y=-0.14;sc.add(ped);
    const bronzeTrim=new THREE.Mesh(
      new THREE.TorusGeometry(0.77,0.025,8,32),
      new THREE.MeshStandardMaterial({color:0x8c7250,roughness:.42,metalness:.65})
    );
    bronzeTrim.rotation.x=Math.PI/2;bronzeTrim.position.y=-0.01;sc.add(bronzeTrim);

    const root=new THREE.Group();sc.add(root);
    pv.ren=ren;pv.sc=sc;pv.cam=cam;pv.root=root;
  }
  if(pv.host!==hostEl){
    pv.host=hostEl;
    const oldCv=hostEl.querySelector('canvas');if(oldCv&&oldCv!==pv.ren.domElement)oldCv.remove();
    hostEl.prepend(pv.ren.domElement);
    const w=Math.max(180,hostEl.clientWidth||326),h=Math.max(180,hostEl.clientHeight||288);
    pv.ren.setSize(w,h,false);
    pv.cam.aspect=w/h;pv.cam.updateProjectionMatrix();
    if(!hostEl._bl113Drag){
      hostEl._bl113Drag=1;
      const down=e=>{pv.drag=true;pv.lx=(e.touches?e.touches[0].clientX:e.clientX);};
      const move=e=>{
        if(!pv.drag)return;
        const cx=e.touches?e.touches[0].clientX:e.clientX;
        pv.yaw+=(cx-pv.lx)*0.015;pv.lx=cx;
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
  const ap=typeof appearP==='function'?appearP():{cls:P.cls,arm:P.eq&&P.eq.armor&&P.eq.armor.id,wid:P.eq&&P.eq.weapon&&P.eq.weapon.id,wsub:P.eq&&P.eq.weapon&&ITEMS[P.eq.weapon.id]&&ITEMS[P.eq.weapon.id].sub,wtier:P.eq&&P.eq.weapon&&ITEMS[P.eq.weapon.id]&&ITEMS[P.eq.weapon.id].tier};
  const key=[ap.cls,ap.arm||'',ap.wid||'',ap.helm||'',ap.tkf||'',ap.kit95||'',P.eq&&P.eq.armor&&P.eq.armor.plus||0,P.eq&&P.eq.weapon&&P.eq.weapon.plus||0,typeof TK!=='undefined'?TK.gen:0,typeof TKW!=='undefined'?TKW.n:0].join('|');
  if(pv.lastKey!==key||!pv.rig){
    pv.lastKey=key;
    while(pv.root.children.length)pv.root.remove(pv.root.children[0]);
    try{
      const R=buildHuman(Object.assign({},ap));
      if(R&&R.root){
        R.root.traverse(o=>{
          if(!o.isMesh)return;
          o.frustumCulled=false;
          const mats=Array.isArray(o.material)?o.material:[o.material];
          for(const m of mats)if(m){m.side=THREE.DoubleSide;}
        });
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
    if(pv.root)pv.root.rotation.y=pv.yaw;
    if(pv.rig&&typeof animHuman==='function'){
      try{
        animHuman(pv.rig,{moving:pv.animMode==='run',face:0,walk:now*0.006,dead:false,mount:false},dt);
        pv.rig.root.rotation.y=-Math.PI/2;
      }catch(e){}
    }
    if(pv.ren&&pv.sc&&pv.cam)pv.ren.render(pv.sc,pv.cam);
  };
  pv.raf=requestAnimationFrame(tick);
}

// Çanta (#p-inv) Güvenilir Hover Bilgi Kutusu (itemCard + kuşanılan eşya karşılaştırması)
function bl113ShowSlotTip(sl,inv){
  const tipEl=document.getElementById('tip');
  if(!tipEl||!P||typeof itemCard!=='function')return;
  if((typeof CTX!=='undefined'&&CTX&&!CTX.hidden)||(typeof DRG!=='undefined'&&DRG))return;
  const isInv=sl.dataset.inv!=null;
  const it=isInv?(P.inv&&P.inv[+sl.dataset.inv]):(P.eq&&P.eq[sl.dataset.eq]);
  if(!it||!ITEMS[it.id]){if(typeof hideTip==='function')hideTip();return;}
  const d0=ITEMS[it.id],eq=isInv&&d0&&d0.slot?(P.eq&&P.eq[d0.slot]):null;
  let html='',hasCmp=false;
  if(eq&&eq!==it){
    hasCmp=true;
    html=`<div class="tip-pair"><div class="tip-col">${itemCard(it)}</div><div class="tip-col tip-eq"><div class="tip-eqtag">ŞU AN KUŞANILAN</div>${itemCard(eq)}</div></div>`;
  }else{
    html=itemCard(it);
  }
  tipEl.className='tip'+(hasCmp?' has-cmp':'');
  tipEl.innerHTML=html;
  tipEl.hidden=false;
  tipEl.dataset.src='slot';
  const r=sl.getBoundingClientRect(),pr=inv.getBoundingClientRect();
  const tw=tipEl.offsetWidth||280,th=tipEl.offsetHeight||160;
  let x=pr.left-tw-14;
  if(x<10)x=pr.right+14;
  if(x+tw>innerWidth-10)x=Math.max(10,innerWidth-tw-10);
  const y=Math.max(10,Math.min(Math.max(10,innerHeight-th-10),r.top-14));
  tipEl.style.left=x+'px';
  tipEl.style.top=y+'px';
}
function bl113BindTooltip(inv){
  if(inv._bl113Tip)return;
  inv._bl113Tip=1;
  let lastSl=null;
  inv.addEventListener('pointermove',e=>{
    const sl=e.target&&e.target.closest&&e.target.closest('[data-inv],[data-eq]');
    if(!sl){
      if(lastSl){lastSl=null;if(typeof hideTip==='function')hideTip();}
      return;
    }
    if(sl!==lastSl||document.getElementById('tip')?.hidden){
      lastSl=sl;
      bl113ShowSlotTip(sl,inv);
    }
  });
  inv.addEventListener('pointerleave',()=>{lastSl=null;if(typeof hideTip==='function')hideTip();});
}

// Gerçek kuşanılmış eşya ikonu + +seviye + efsun yıldızı çizici!
function bl113RenderEqSlot(sk,it,silSvg){
  const el=document.createElement('button');
  el.type='button';
  el.className='slot'+(it?' has':'');
  el.dataset.eq=sk;
  if(it&&ITEMS[it.id]){
    const d=ITEMS[it.id];
    let src='';
    try{
      if(typeof iconUrl==='function')src=iconUrl(it.id,it.plus||0);
    }catch(e){}
    if(src){
      const img=document.createElement('img');img.src=src;img.alt=d.name||'';el.appendChild(img);
    }
    if(it.plus>0){
      const pl=document.createElement('span');pl.className='plus';pl.textContent='+'+it.plus;el.appendChild(pl);
    }
    if(Array.isArray(it.bonus)&&it.bonus.length){
      const st=document.createElement('span');st.className='hb-stars';st.textContent='✦'.repeat(Math.min(3,it.bonus.length));el.appendChild(st);
    }
    // Çift tıklayınca çıkar
    el.ondblclick=()=>{if(typeof unequip==='function')unequip(sk);};
  }else{
    el.innerHTML=`<svg class="hb-eq-sil" viewBox="0 0 24 24">${silSvg}</svg>`;
  }
  return el;
}

function bl113HookInv(){
  if(typeof renderInv!=='function'||renderInv._bl113)return;
  const oldRI=renderInv;
  renderInv=function(){
    const out=oldRI.apply(this,arguments);
    try{
      bl113StyleCSS();
      const inv=document.getElementById('p-inv');
      const body=inv&&(inv.querySelector('#b-inv')||inv.querySelector('.body'));
      const grid=inv&&inv.querySelector('.invgrid');
      const gridOrLock=grid||(inv&&inv.querySelector('.baglock'));
      if(!inv||!body||!gridOrLock||!P)return out;
      bl113BindTooltip(inv);

      if(!inv.querySelector('.hb-gem')){
        for(const pos of ['tl','tr','bl','br']){
          const gm=document.createElement('i');gm.className='hb-gem '+pos;inv.appendChild(gm);
        }
      }
      const hdr=inv.querySelector('header span, header h3');
      if(hdr)hdr.textContent='HEYBE';

      body.querySelectorAll('.hb-hero,.hb-acc-btn,.hb-acc-body,.hb-bar,.hb-cur,.hb-foot-tip').forEach(el=>el.remove());

      // 1) ÜST SAHNE: Ortada Oymalı Taş Kürsüde Ön Yüzü Dönük 3B Karakter + Sol 4 / Sağ 4 GERÇEK İKONLU Ekipman Yuvası!
      const hero=document.createElement('div');hero.className='hb-hero';
      const stage=document.createElement('div');stage.className='hb-stage';
      hero.appendChild(stage);

      const SIL={
        helmet:'<path fill="#b99c72" d="M12 2.5C7.3 2.5 3.8 6 3.8 11v6.2l3.2 2.2v-4.2h10v4.2l3.2-2.2V11c0-5-3.5-8.5-8.2-8.5zm0 2.2c2.9 0 5.2 2 5.9 4.8H6.1c.7-2.8 3-4.8 5.9-4.8z"/>',
        armor:'<path fill="#b99c72" d="M9 2.5L4.8 4.8 2 9.2l3.2 2.2 1.8-1.4V21.5h10V10l1.8 1.4L22 9.2l-2.8-4.4-4.2-2.3L12 5 9 2.5z"/>',
        neck:'<path fill="#b99c72" d="M12 3.5a7.2 7.2 0 0 0-7.2 7.2c0 3.3 2.3 6.2 5.4 7L12 21.5l1.8-3.8c3.1-.8 5.4-3.7 5.4-7A7.2 7.2 0 0 0 12 3.5zm0 2.2a5 5 0 0 1 5 5c0 2.8-2.2 5-5 5s-5-2.2-5-5a5 5 0 0 1 5-5z"/>',
        brace:'<path fill="#b99c72" d="M12 5C6.8 5 2.8 7.8 2.8 11.2v1.8c0 3.4 4 6.2 9.2 6.2s9.2-2.8 9.2-6.2v-1.8C21.2 7.8 17.2 5 12 5zm0 2.2c4 0 7 1.8 7 4s-3 4-7 4-7-1.8-7-4 3-4 7-4z"/>',
        shield:'<path fill="#b99c72" d="M12 2L3.8 5.2v6c0 5.4 3.5 10.2 8.2 11.3 4.7-1.1 8.2-5.9 8.2-11.3v-6L12 2zm0 2.5l5.8 2.2v4.5c0 4-2.5 7.6-5.8 8.7-3.3-1.1-5.8-4.7-5.8-8.7V6.7L12 4.5z"/>',
        weapon:'<path fill="#b99c72" d="M20 2.5L10.8 11.7l-2.6-2.6-1.6 1.6 2.1 2.1-5.2 5.2 1.8 1.8 5.2-5.2 2.1 2.1 1.6-1.6-2.6-2.6L21 3.3V2.5h-1z"/>',
        ear:'<path fill="#b99c72" d="M8 3.5a3.2 3.2 0 0 0-1.1 6.2V14a3.2 3.2 0 1 0 2.2 0V9.7A3.2 3.2 0 0 0 8 3.5zm8 0a3.2 3.2 0 0 0-1.1 6.2V14a3.2 3.2 0 1 0 2.2 0V9.7A3.2 3.2 0 0 0 16 3.5z"/>',
        shoes:'<path fill="#b99c72" d="M5 3.5v11.8c0 1.8 1.4 3.2 3.2 3.2H19.5v-3.2L14 13.8V3.5H5zm2.2 2.2h4.6v9.8l5.5 1.3H8.2c-.6 0-1-.4-1-1V5.7z"/>'
      };
      const leftSlots=[['helmet','Kask'],['armor','Zırh'],['neck','Kolye'],['brace','Bilezik']];
      const rightSlots=[['shield','Kalkan'],['weapon','Silah'],['ear','Küpe'],['shoes','Ayakkabı']];
      const makeCol=(list,cls)=>{
        const col=document.createElement('div');col.className='hb-col '+cls;
        for(const [sk,lbl] of list){
          const wrap=document.createElement('div');wrap.className='hb-eq-wrap';
          const orig=inv.querySelector(`.eqgrid [data-eq="${sk}"]`);
          const it=P.eq&&P.eq[sk];
          if(orig&&orig.querySelector('img')){
            orig.style.gridArea='';
            wrap.appendChild(orig);
          }else{
            wrap.appendChild(bl113RenderEqSlot(sk,it,SIL[sk]||''));
          }
          const lb=document.createElement('div');lb.className='hb-eq-lbl';lb.textContent=lbl;
          wrap.appendChild(lb);
          col.appendChild(wrap);
        }
        return col;
      };
      hero.appendChild(makeCol(leftSlots,'left'));
      hero.appendChild(makeCol(rightSlots,'right'));
      body.prepend(hero);

      // 2) Açılır "▸ Özellikler" Çubuğu
      const accBtn=document.createElement('button');accBtn.type='button';accBtn.className='hb-acc-btn';
      accBtn.innerHTML=`<span>${BL113.statsOpen?'▾':'▸'} Özellikler</span><span style="font-size:11px;color:#b89e78">Sv. ${P.lvl||1} ${CLS[P.cls]?CLS[P.cls].n:''}</span>`;
      accBtn.onclick=()=>{BL113.statsOpen=!BL113.statsOpen;renderInv();};
      hero.after(accBtn);

      let afterAcc=accBtn;
      if(BL113.statsOpen&&typeof S!=='undefined'&&S){
        const ab=document.createElement('div');ab.className='hb-acc-body';
        ab.innerHTML=`<div>⚔️ Saldırı: <b>${S.atkMin||0}–${S.atkMax||0}</b></div><div>🛡️ Savunma: <b>${S.def||0}</b></div><div>❤️ Can: <b>${fmt(S.maxHp||0)}</b></div><div>⚡ Kritik: <b>%${Math.round(S.crit||0)}</b></div>`;
        accBtn.after(ab);afterAcc=ab;
      }

      // 3) Tek Temiz Satır: 4 Çanta Sekmesi (I, II, III, IV) + Sırala
      const bar=document.createElement('div');bar.className='hb-bar';
      const tabsWrap=document.createElement('div');tabsWrap.className='hb-tabs';
      const curPg=typeof BAGPG!=='undefined'?BAGPG:0;
      const pages=P.bagPages||3;
      const pageSz=typeof INV_PAGE!=='undefined'?INV_PAGE:45;
      const rom=['I','II','III','IV'];
      for(let k=0;k<4;k++){
        const lock=k>=pages;
        const sl=P.inv?P.inv.slice(k*pageSz,k*pageSz+pageSz):[];
        const n=sl.filter(Boolean).length;
        const hn=sl.some(x=>x&&x._new);
        const btn=document.createElement('button');
        btn.type='button';
        btn.className='hb-tab'+(k===curPg?' on':'')+(lock?' lock':'')+(hn?' hasnew':'');
        btn.dataset.bagtab=String(k);
        btn.title=lock?('Kilitli · '+(typeof fmt==='function'&&typeof BAG4_PRICE!=='undefined'?fmt(BAG4_PRICE):'250.000')+' Yang ile açılır'):(n+' / '+pageSz+' dolu');
        btn.innerHTML=rom[k]+(lock?' 🔒':`<small>${n}</small>`);
        tabsWrap.appendChild(btn);
      }
      bar.appendChild(tabsWrap);
      const sortBtn=document.createElement('button');sortBtn.type='button';sortBtn.className='hb-act-btn';
      sortBtn.textContent='⇅ Sırala';
      sortBtn.onclick=()=>{
        if(typeof sortInv==='function'){sortInv();return;}
        if(P&&Array.isArray(P.inv)){
          const cap=typeof invCap==='function'?invCap():P.inv.length;
          const items=P.inv.slice(0,cap).filter(Boolean);
          for(let i=0;i<cap;i++)P.inv[i]=items[i]||null;
          renderInv();
        }
      };
      // Eski fazlalık .bagtabs / .invbar satırlarını tamamen kaldır (tek temiz 4'lü sekme çubuğu kalsın)
      body.querySelectorAll('.bagtabs,.invbar').forEach(el=>el.remove());
      bar.appendChild(sortBtn);
      afterAcc.after(bar);
      // bar ile gridOrLock arasında kalan eski fazlalık satırları (ÇANTA 2/135, Binekler vb.) gizle
      let sib=bar.nextElementSibling;
      while(sib&&sib!==gridOrLock){
        if(!sib.classList.contains('hb-acc-body'))sib.style.display='none';
        sib=sib.nextElementSibling;
      }

      // 4) Efsunlu çanta eşyalarına sol altta turkuaz ✦ yıldızları ekle
      if(grid)grid.querySelectorAll('.slot[data-inv]').forEach(sl=>{
        const idx=+sl.dataset.inv,it=P.inv&&P.inv[idx];
        if(it&&Array.isArray(it.bonus)&&it.bonus.length&&!sl.querySelector('.hb-stars')){
          const sp=document.createElement('span');sp.className='hb-stars';
          sp.textContent='✦'.repeat(Math.min(3,it.bonus.length));
          sl.appendChild(sp);
        }
      });

      // 5) Alt Para Şeridi (TL + Yang) & İpucu Kutusu
      const cur=document.createElement('div');cur.className='hb-cur';
      cur.innerHTML=`<span class="bp"><svg width="16" height="16" viewBox="0 0 24 24" fill="#46c8be"><circle cx="12" cy="12" r="10" fill="#173d40" stroke="#c8a258" stroke-width="2"/><path d="M12 5l4.5 7-4.5 7-4.5-7z" fill="#68f0e4"/></svg> ${fmt(P.tl||0)} TL</span><span class="yg"><svg width="16" height="16" viewBox="0 0 24 24"><circle cx="12" cy="12" r="9.5" fill="#e6e2d8" stroke="#7a7266" stroke-width="1.8"/><circle cx="10" cy="10" r="3" fill="#ffffff" opacity=".65"/></svg> ${fmt(P.gold||0)} Yang</span>`;
      gridOrLock.after(cur);

      const foot=document.createElement('div');foot.className='hb-foot-tip';
      const selIt=typeof getRef==='function'&&typeof sel!=='undefined'?getRef(sel):null;
      const selD=selIt&&ITEMS[selIt.id];
      if(selIt&&selD){
        const acts=[];
        if(sel.w==='inv'&&selD.slot)acts.push(`<button type="button" class="btn pri" data-act="equip">Kuşan</button>`);
        if(sel.w==='eq')acts.push(`<button type="button" class="btn" data-act="unequip">Çıkar</button>`);
        if(['pot','horse','mountx','pet','elixir','rbook','fbook','pbook','tele','box','gold','efsun'].includes(selD.type))acts.push(`<button type="button" class="btn pri" data-act="use">${selD.type==='mountx'||selD.type==='horse'?'Kullan & Bin':selD.type==='pbook'||selD.type==='rbook'||selD.type==='fbook'?'Oku':'Kullan'}</button>`);
        if(typeof isOpen==='function'&&isOpen('shop')&&sel.w==='inv')acts.push(`<button type="button" class="btn" data-act="sell">Sat (${fmt(sellPrice(selIt))})</button>`);
        if(sel.w==='inv')acts.push(`<button type="button" class="btn danger" data-act="${typeof dropConfirm!=='undefined'&&dropConfirm?'dropyes':'drop'}">${typeof dropConfirm!=='undefined'&&dropConfirm?'Emin misin?':'Yok et'}</button>`);
        foot.innerHTML=`<div style="display:flex;align-items:center;justify-content:space-between;gap:6px;flex-wrap:wrap"><b style="color:${typeof nameCol==='function'?nameCol(selIt):'#ffe49e'}">${typeof itName==='function'?itName(selIt):selD.name}</b><span style="display:flex;gap:4px;flex-wrap:wrap">${acts.join('')}</span></div>`;
      }else{
        foot.textContent='Bir eşyaya tıkla. Çift tık ya da sağ tık: kuşan / kullan.';
      }
      cur.after(foot);
      // Altında kalan eski duplike .card bloğunu gizle (bilgi kutusu fareyle yanda ve eylem düğmeleri hemen altta!)
      let tail=foot.nextElementSibling;
      while(tail){
        if(tail.classList&&tail.classList.contains('card'))tail.style.display='none';
        tail=tail.nextElementSibling;
      }

      if(!inv.hidden)bl113EnsurePreview(stage);
    }catch(e){console.warn('bl113Inv',e);}
    return out;
  };
  renderInv._bl113=1;
}

// Market (PT) açıkken de canlı 360° 3B Karakter Önizleme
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

bl113StyleCSS();
bl113ApplyItemBalance();
bl113HookCombat();
bl113HookInv();
bl113HookMarket();
