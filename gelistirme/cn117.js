// ================= CN117 v10.117.0: FİLM TADINDA CANLI 3B SAVAŞLI HİKAYE MODU (PROLOGUE) =================
// • Hikaye sinematiği oynarken TÜM oyun içi UI (Portal, Market, Etkinlik, Yeni Savaşçı Rehberi, Eğitim Turu, HUD)
//   %100 gizlenir; ekranda yalnızca sinema siyah şeritleri, net okunaklı altyazılar, sahne başlığı ve "Geç ›" kalır.
// • "Geç ›" (veya ESC) tıklandığında sinematik anında kapanır, tüm geçici 3B aktörler/efektler temizlenir ve oyun başlar.
// • 5 dinamik film sahnesi: Yongan Altın Çağı, Gökten Düşen Kara Metin Taşı, 4 Alp vs Erlik Canavarları canlı 3B savaş
//   koreografisi (kılıç savurma, büyü kıvılcımları, şok dalgaları), Kadim Kehanet ve Kahramanın Sahneye Çıkışı!
(function(){
'use strict';
if(window._CN117_INIT)return;
window._CN117_INIT=1;

const CN_CSS=`
/* Sinematik oynarken #gl, #world ve #intro dışındaki TÜM katmanları %100 gizle! */
html.cine-mode body > *:not(#game),
html.cine-mode body #game > *:not(#gl):not(#world):not(#intro),
html.cine-mode body #hud,
html.cine-mode body #kvTur,
html.cine-mode body #kvRing,
html.cine-mode body #tr103Guide,
html.cine-mode body #evbar,
html.cine-mode body #evBar,
html.cine-mode body .evbar,
html.cine-mode body #ptTop,
html.cine-mode body .pttop,
html.cine-mode body #ptBtn,
html.cine-mode body #mkBtn,
html.cine-mode body .pt-btn,
html.cine-mode body .mk-btn,
html.cine-mode body #hsChip,
html.cine-mode body #toast,
html.cine-mode body #tip{
  display:none!important;visibility:hidden!important;opacity:0!important;pointer-events:none!important;
}
body.cine-mode #intro{
  display:block!important;position:fixed!important;inset:0!important;z-index:99990!important;
  background:radial-gradient(ellipse at 50% 48%,transparent 48%,rgba(0,0,0,.62) 100%)!important;
  overflow:hidden!important;pointer-events:auto!important;
}
body.cine-mode #intro .lb{
  position:fixed!important;left:0!important;right:0!important;z-index:4!important;
  background:linear-gradient(180deg,#050403,#0c0906)!important;
  transition:height .65s cubic-bezier(.22,1,.36,1)!important;
}
body.cine-mode #intro.on .lb.top{
  top:0!important;height:10.5vh!important;border-bottom:1px solid rgba(212,170,98,.38)!important;
  box-shadow:0 8px 28px rgba(0,0,0,.85)!important;
}
body.cine-mode #intro.on .lb.bot{
  bottom:0!important;height:13.5vh!important;border-top:1px solid rgba(212,170,98,.38)!important;
  box-shadow:0 -10px 32px rgba(0,0,0,.9)!important;
}
#cnFx{
  position:fixed;inset:0;width:100%;height:100%;pointer-events:none;z-index:2;
}
body.cine-mode #introTitle{
  z-index:6!important;
  text-shadow:0 4px 24px #000,0 0 36px rgba(232,184,96,.5)!important;
}
#cnSceneTag{
  position:fixed;top:calc(10.5vh + 14px);left:50%;transform:translateX(-50%);z-index:6;
  padding:5px 18px;border:1px solid rgba(216,174,102,.48);
  background:linear-gradient(90deg,rgba(12,9,6,0),rgba(18,13,9,.82) 18%,rgba(18,13,9,.82) 82%,rgba(12,9,6,0));
  font:700 12px/1.2 'Cinzel','Alegreya SC',serif;letter-spacing:.26em;color:#f3d28a;
  text-shadow:0 2px 6px #000;opacity:0;transition:opacity .5s ease;pointer-events:none;white-space:nowrap;
}
#cnSceneTag.show{opacity:1}
body.cine-mode #introTxt{
  position:fixed!important;left:50%!important;bottom:calc(13.5vh + 18px)!important;
  transform:translateX(-50%)!important;z-index:6!important;
  width:min(820px,90vw)!important;max-width:90vw!important;
  padding:14px 26px!important;border-radius:4px!important;
  background:linear-gradient(90deg,rgba(8,6,5,0) 0%,rgba(10,7,5,.82) 14%,rgba(10,7,5,.86) 50%,rgba(10,7,5,.82) 86%,rgba(8,6,5,0) 100%)!important;
  border-top:1px solid rgba(216,174,102,.25)!important;border-bottom:1px solid rgba(216,174,102,.25)!important;
  font:600 clamp(16px,2.1vw,22px)/1.52 'Alegreya Sans','Cinzel',serif!important;
  color:#fbf2dc!important;text-align:center!important;
  text-shadow:0 2px 6px #000,0 0 18px rgba(0,0,0,.95)!important;
  letter-spacing:.02em!important;pointer-events:none!important;
}
#cnProg{
  position:fixed;left:50%;bottom:calc(6.5vh);transform:translateX(-50%);z-index:7;
  width:min(360px,54vw);height:4px;background:rgba(255,255,255,.12);
  border:1px solid rgba(212,170,98,.32);border-radius:3px;overflow:hidden;pointer-events:none;
}
#cnProg>i{
  display:block;height:100%;width:0%;
  background:linear-gradient(90deg,#9b702c,#f4d482,#fff0c0);
  box-shadow:0 0 10px rgba(244,212,130,.65);transition:width .25s linear;
}
#cnHint{
  position:fixed;left:28px;bottom:calc(5.2vh);z-index:7;
  font:500 12px 'Alegreya Sans',sans-serif;color:rgba(232,216,184,.72);
  letter-spacing:.04em;pointer-events:none;
}
body.cine-mode #introSkip{
  position:fixed!important;right:28px!important;bottom:calc(4.4vh)!important;z-index:9!important;
  padding:8px 22px!important;min-height:36px!important;border-radius:3px!important;
  border:1.5px solid #d4aa62!important;
  background:linear-gradient(180deg,#3d2b18,#1c130a)!important;
  color:#fff2cc!important;font:700 13.5px 'Cinzel','Alegreya SC',serif!important;letter-spacing:.12em!important;
  box-shadow:0 4px 16px rgba(0,0,0,.85),inset 0 1px 0 rgba(255,232,178,.28)!important;
  cursor:pointer!important;transition:filter .15s,transform .12s!important;
}
body.cine-mode #introSkip:hover{
  filter:brightness(1.22)!important;transform:translateY(-1px)!important;
  border-color:#ffe094!important;box-shadow:0 0 16px rgba(232,188,98,.45)!important;
}
`;

const st=document.createElement('style');
st.id='cn117css';
st.textContent=CN_CSS;
document.head.appendChild(st);

// ---- Sinematik Sahne Başlıkları ve Dinamik Kamera Çekimleri ----
const CN_TAGS=[
  'SAHNE I · ÖTÜKEN\'İN ALTIN ÇAĞI',
  'SAHNE II · KARA TAŞLARIN YAĞIŞI',
  'SAHNE III · BOZKURTLARIN SAVAŞI',
  'SAHNE IV · KADİM KEHANET',
  'SAHNE V · DESTAN BAŞLIYOR'
];

// Savaş alanı: Yongan Köyü kuzey düzlüğü (net açık alan, ağaçlar ve dağlar fonda)
const BX=typeof VCX!=='undefined'?VCX+14:0;
const BY=typeof VCY!=='undefined'?VCY-22:0;

// ---- Canlı 3B Sinematik Aktörler & Savaş Koreografisi ----
const CN3={grp:null,heroes:[],foes:[],metin:null,slashes:[],rings:[],raf:0,t:0,fxCv:null,fxCtx:null,embers:[]};

function cnClearActors(){
  if(CN3.raf){cancelAnimationFrame(CN3.raf);CN3.raf=0;}
  if(CN3.grp&&typeof SC!=='undefined'&&SC){
    try{SC.remove(CN3.grp);}catch(_){}
  }
  CN3.grp=null;CN3.heroes=[];CN3.foes=[];CN3.metin=null;CN3.slashes=[];CN3.rings=[];
}
function cnCleanup(){
  cnClearActors();
  document.documentElement.classList.remove('cine-mode');
  document.body.classList.remove('cine-mode');
  const tag=document.getElementById('cnSceneTag');if(tag)tag.classList.remove('show');
}

function cnEnsureOverlay(){
  const intro=document.getElementById('intro');
  if(!intro)return;
  if(!document.getElementById('cnFx')){
    const c=document.createElement('canvas');c.id='cnFx';intro.insertBefore(c,intro.firstChild);
    CN3.fxCv=c;CN3.fxCtx=c.getContext('2d');
    CN3.embers=[];
    for(let i=0;i<55;i++){
      CN3.embers.push({x:Math.random(),y:Math.random(),r:.9+Math.random()*2.2,vy:.012+Math.random()*.028,vx:(Math.random()-.5)*.008,ph:Math.random()*6.28});
    }
  }
  if(!document.getElementById('cnSceneTag')){
    const tg=document.createElement('div');tg.id='cnSceneTag';intro.appendChild(tg);
  }
  if(!document.getElementById('cnProg')){
    const pr=document.createElement('div');pr.id='cnProg';pr.innerHTML='<i></i>';intro.appendChild(pr);
  }
  if(!document.getElementById('cnHint')){
    const hn=document.createElement('div');hn.id='cnHint';hn.textContent='İlerlemek için tıkla · Geçmek için ESC';intro.appendChild(hn);
  }
}

function cnSpawnActors(){
  cnClearActors();
  if(typeof THREE==='undefined'||typeof SC==='undefined'||!SC)return;
  const grp=new THREE.Group();
  grp.name='cn117_cine_actors';
  SC.add(grp);
  CN3.grp=grp;

  const hAtSafe=(x,y)=>typeof hAt==='function'?hAt(x,y):0;

  // 1) Parlayan Kara Metin Taşı (Savaş alanının merkezinde — obsidyen kristal + ateş rün halkası + gök sütunu)
  const mg=new THREE.Group();
  const by0=hAtSafe(BX,BY);
  mg.position.set(BX,by0,BY);
  const rock=new THREE.Mesh(
    new THREE.DodecahedronGeometry(1.75,1),
    new THREE.MeshStandardMaterial({color:0x1b1116,emissive:0xc92a1e,emissiveIntensity:1.15,roughness:.45,metalness:.55})
  );
  rock.scale.set(1.0,1.45,0.92);rock.position.y=1.65;rock.castShadow=true;
  mg.add(rock);

  const ringM=new THREE.Mesh(
    new THREE.RingGeometry(2.2,3.4,36),
    new THREE.MeshBasicMaterial({color:0xff4a24,transparent:true,opacity:.65,side:THREE.DoubleSide,blending:THREE.AdditiveBlending,depthWrite:false})
  );
  ringM.rotation.x=-Math.PI/2;ringM.position.y=0.09;
  mg.add(ringM);

  const beam=new THREE.Mesh(
    new THREE.CylinderGeometry(0.42,1.65,24,18,1,true),
    new THREE.MeshBasicMaterial({color:0xff3b22,transparent:true,opacity:.26,side:THREE.DoubleSide,blending:THREE.AdditiveBlending,depthWrite:false})
  );
  beam.position.y=12;
  mg.add(beam);

  const mLight=new THREE.PointLight(0xff4a22,8,22,1.5);
  mLight.position.set(0,3.2,0);
  mg.add(mLight);
  grp.add(mg);
  CN3.metin={g:mg,rock,ring:ringM,beam,light:mLight,baseY:by0};

  // 2) 4 Efsanevi Bozkurt Alpi (Savaşçı, Ninja, Sura, Şaman) — savaş alanının etrafında aktif dövüşte!
  const heroDefs=[
    {cls:'war', ang:0.45, dist:4.6, col:0xffb84a, arm:'armor4', wid:'sword4'},
    {cls:'nin', ang:2.05, dist:4.8, col:0x52e5a8, arm:'armor4', wid:'dagger4'},
    {cls:'sura',ang:3.65, dist:4.7, col:0xc06bff, arm:'armor4', wid:'sword5'},
    {cls:'sham',ang:5.20, dist:5.1, col:0x5cc8ff, arm:'armor4', wid:'fan4'}
  ];
  if(typeof buildHuman==='function'){
    heroDefs.forEach((hd,idx)=>{
      try{
        const cl=(typeof CLS!=='undefined'&&CLS[hd.cls])||CLS.war;
        const ap={cls:hd.cls,body:cl.body,trim:cl.trim,skin:cl.skin,hair:cl.hair,hs:cl.hs,cape:cl.cape,scarf:cl.scarf,robe:cl.robe,pants:cl.pants,arm:hd.arm,wid:hd.wid,wsub:hd.cls==='nin'?'dagger':hd.cls==='sham'?'fan':'sword',wtier:5,pc:1,aura:hd.col};
        const R=buildHuman(ap);
        if(R&&R.root){
          const hx=BX+Math.cos(hd.ang)*hd.dist,hz=BY+Math.sin(hd.ang)*hd.dist;
          R.root.position.set(hx,hAtSafe(hx,hz),hz);
          grp.add(R.root);
          // Kılıç / büyü enerji izi (slash arc)
          const sl=new THREE.Mesh(
            new THREE.RingGeometry(1.1,2.05,20,1,0,Math.PI*1.15),
            new THREE.MeshBasicMaterial({color:hd.col,transparent:true,opacity:0,side:THREE.DoubleSide,blending:THREE.AdditiveBlending,depthWrite:false})
          );
          sl.rotation.x=-Math.PI/2+0.25;sl.position.set(hx,hAtSafe(hx,hz)+1.15,hz);
          grp.add(sl);
          CN3.heroes.push({R,ang:hd.ang,dist:hd.dist,col:hd.col,slash:sl,phase:idx*1.55,cls:hd.cls});
        }
      }catch(e){console.warn('cn117 hero',e);}
    });
  }

  // 3) 5 Karanlık Erlik Canavarı (Savaş alanında Alplere saldıran gölge kurtlar / orklar)
  for(let i=0;i<5;i++){
    const ang=i*(Math.PI*2/5)+0.35;
    const dist=2.8+(i%2)*1.0;
    const fx=BX+Math.cos(ang)*dist,fz=BY+Math.sin(ang)*dist;
    const fy=hAtSafe(fx,fz);
    let fg=null;
    if(typeof buildMob==='function'){
      try{
        const mType=i%2===0?'orc':'wolf';
        const mb=buildMob({k:mType,boss:i===0,col:i%2===0?'#3a5234':'#2a2634',s:i===0?1.35:1.12});
        if(mb&&mb.root)fg=mb.root;
      }catch(_){}
    }
    if(!fg){
      fg=new THREE.Group();
      const bd=new THREE.Mesh(new THREE.CapsuleGeometry(0.45,0.95,6,10),new THREE.MeshStandardMaterial({color:0x2a1822,emissive:0x6e1424,emissiveIntensity:.5,roughness:.6}));
      bd.position.y=0.95;bd.castShadow=true;fg.add(bd);
    }
    fg.position.set(fx,fy,fz);
    grp.add(fg);
    CN3.foes.push({g:fg,ang,dist,phase:i*1.25});
  }

  // 4) Şok dalgası halkaları + uçan büyü/ateş küreleri (savaş efekt havuzu)
  CN3.bolts=[];
  for(let i=0;i<4;i++){
    const rg=new THREE.Mesh(
      new THREE.RingGeometry(0.6,1.25,28),
      new THREE.MeshBasicMaterial({color:i%2?0xffb848:0xff3b22,transparent:true,opacity:0,side:THREE.DoubleSide,blending:THREE.AdditiveBlending,depthWrite:false})
    );
    rg.rotation.x=-Math.PI/2;rg.position.set(BX,by0+0.14,BY);
    grp.add(rg);
    CN3.rings.push({m:rg,t:i*0.45});
    const orb=new THREE.Mesh(
      new THREE.SphereGeometry(0.26,12,10),
      new THREE.MeshBasicMaterial({color:i%2?0x5cc8ff:0xffa030,transparent:true,opacity:0.9,blending:THREE.AdditiveBlending,depthWrite:false})
    );
    grp.add(orb);
    CN3.bolts.push({m:orb,ang:i*1.57,t:i*0.35});
  }
}

function cnTickAnim(){
  if(!CINE.on){cnCleanup();return;}
  if(!document.documentElement.classList.contains('cine-mode'))document.documentElement.classList.add('cine-mode');
  if(!document.body.classList.contains('cine-mode'))document.body.classList.add('cine-mode');
  CN3.raf=requestAnimationFrame(cnTickAnim);
  CN3.t+=0.016;
  const t=CN3.t;
  const hAtSafe=(x,y)=>typeof hAt==='function'?hAt(x,y):0;

  // 1) Metin Taşı nabız ve düşüş animasyonu
  if(CN3.metin){
    const m=CN3.metin;
    const drop=CINE.i===1?Math.max(0,1-(now-CINE.shotT)*1.6):0;
    m.g.position.y=m.baseY+drop*drop*28;
    m.rock.rotation.y=t*0.55;
    m.ring.rotation.z=-t*1.1;
    const pulse=1+Math.sin(t*4.5)*0.12;
    m.ring.scale.set(pulse,pulse,1);
    m.beam.material.opacity=0.22+Math.sin(t*6)*0.08;
    m.light.intensity=7+Math.sin(t*8)*2.5;
  }

  // 2) 4 Alp canlı 3B dövüş koreografisi!
  CN3.heroes.forEach((h,idx)=>{
    const ph=t*1.45+h.phase;
    const orbit=h.ang+Math.sin(ph*0.45)*0.32;
    const lunge=Math.max(0,Math.sin(ph*2.2))*1.15;
    const d=h.dist-lunge;
    const hx=BX+Math.cos(orbit)*d,hz=BY+Math.sin(orbit)*d;
    const hy=hAtSafe(hx,hz);
    h.R.root.position.set(hx,hy,hz);
    const face=Math.atan2(BY-hz,BX-hx);
    const swinging=Math.sin(ph*2.2)>0.35;
    const sw=swinging?((ph*2.2)%1):0;
    try{
      animHuman(h.R,{face,walk:t*5.5,moving:!swinging,swing:sw,combo:idx%3,cast:h.cls==='sham'&&swinging?0.6:0,seed:idx+1},0.016);
    }catch(_){}
    // Enerji kılıç/büyü izi parlaması
    if(h.slash){
      h.slash.position.set(hx,hy+1.15,hz);
      h.slash.rotation.z=face+t*7;
      h.slash.material.opacity=swinging?0.78:0;
      const sc=0.85+sw*0.65;
      h.slash.scale.set(sc,sc,1);
    }
  });

  // 3) Erlik canavarları atılım & sarsılma animasyonu
  CN3.foes.forEach((f,i)=>{
    const ph=t*1.9+f.phase;
    const orbit=f.ang-Math.sin(ph*0.5)*0.28;
    const d=f.dist+Math.sin(ph*1.8)*0.65;
    const fx=BX+Math.cos(orbit)*d,fz=BY+Math.sin(orbit)*d;
    f.g.position.set(fx,hAtSafe(fx,fz)+Math.abs(Math.sin(ph*2.5))*0.22,fz);
    f.g.rotation.y=Math.atan2(BX-fx,BY-fz)+Math.PI;
  });

  // 4) Şok dalgaları & uçan büyü küreleri
  CN3.rings.forEach(r=>{
    r.t=(r.t+0.018)%1.8;
    const p=r.t/1.8;
    const sc=0.8+p*6.4;
    r.m.scale.set(sc,sc,1);
    r.m.material.opacity=(1-p)*0.62;
  });
  if(CN3.bolts)CN3.bolts.forEach(b=>{
    b.t=(b.t+0.024)%1.0;
    const r=5.2*(1-b.t),ang=b.ang+b.t*1.1;
    const bx=BX+Math.cos(ang)*r,bz=BY+Math.sin(ang)*r;
    const by=hAtSafe(bx,bz)+1.2+Math.sin(b.t*Math.PI)*2.4;
    b.m.position.set(bx,by,bz);
    const sc=0.7+Math.sin(b.t*Math.PI)*0.9;
    b.m.scale.set(sc,sc,sc);
  });

  // 5) Sinema köz/kıvılcım parçacıkları + ilerleme çubuğu + sahne başlığı
  if(CN3.fxCv&&CN3.fxCtx){
    const w=CN3.fxCv.width=window.innerWidth,h=CN3.fxCv.height=window.innerHeight;
    const g=CN3.fxCtx;g.clearRect(0,0,w,h);
    const hot=CINE.i===1||CINE.i===2;
    for(const e of CN3.embers){
      e.y-=e.vy*(hot?1.6:0.85)*0.016*60;
      e.x+=e.vx+Math.sin(t*1.5+e.ph)*0.0005;
      if(e.y<-0.03){e.y=1.03;e.x=Math.random();}
      const al=0.25+0.45*Math.sin(t*3+e.ph)**2;
      g.fillStyle=hot?`rgba(255,${110+((e.ph*25)|0)%90},45,${al})`:`rgba(248,214,126,${al*.75})`;
      g.beginPath();g.arc(e.x*w,e.y*h,e.r*(hot?1.25:1),0,6.283);g.fill();
    }
  }
  const tag=document.getElementById('cnSceneTag');
  if(tag){
    if(CINE.i>=0&&CINE.i<CN_TAGS.length){
      if(tag.textContent!==CN_TAGS[CINE.i])tag.textContent=CN_TAGS[CINE.i];
      tag.classList.add('show');
    }else{
      tag.classList.remove('show');
    }
  }
  const prog=document.querySelector('#cnProg>i');
  if(prog&&typeof PROLOGUE!=='undefined'){
    const pct=CINE.i<0?8:Math.min(100,((CINE.i+0.65)/PROLOGUE.length)*100);
    prog.style.width=pct+'%';
  }
}

// ---- Kamera Çekimlerini 5 Canlı Sahneye Bağla ----
if(typeof cineCam==='function'){
  const _cc=cineCam;
  cineCam=function(){
    if(!CINE.on)return _cc.apply(this,arguments);
    const t=Math.max(0,now-CINE.shotT);
    const vcx=typeof VCX!=='undefined'?VCX:0,vcy=typeof VCY!=='undefined'?VCY:0;
    // Başlık kartı: Yongan Köyü Kadim Anıtı etrafında epik açılış
    if(CINE.i<0){
      return {tx:vcx,ty:vcy,yaw:-0.5+t*0.14,pitch:0.26,dist:Math.max(10,17-t*1.6)};
    }
    // Sahne 0: Ötüken'in altın çağı — Yongan Meydanı
    if(CINE.i===0){
      return {tx:vcx,ty:vcy+1.2,yaw:0.2+t*0.12,pitch:0.22,dist:Math.max(9.5,14.5-t*0.6)};
    }
    // Sahne 1: Kara taşların yağışı — Metin düşüşü (dramatik düşük açı)
    if(CINE.i===1){
      return {tx:BX,ty:BY,yaw:1.1+t*0.18,pitch:0.20,dist:Math.max(8.8,13.5-t*0.75)};
    }
    // Sahne 2: Bozkurtların Savaşı — 4 Alp vs Erlik canavarları dinamik yörünge!
    if(CINE.i===2){
      return {tx:BX,ty:BY,yaw:2.2+t*0.34,pitch:0.24,dist:9.2+Math.sin(t*0.9)*1.1};
    }
    // Sahne 3: Kadim Kehanet — Yongan Kadim Anıtı'na dönüş
    if(CINE.i===3){
      return {tx:vcx,ty:vcy,yaw:-0.4+t*0.11,pitch:0.21,dist:11.5-t*0.45};
    }
    // Sahne 4: "{name}, o Alp sensin" — Oyuncunun kendi kahramanına epik yakınlaşma!
    const px=(P&&!CINE.menu)?P.x*U:vcx,py=(P&&!CINE.menu)?P.y*U:vcy+2;
    return {tx:px,ty:py,yaw:0.35-t*0.12,pitch:0.20,dist:Math.max(5.8,9.8-t*0.75)};
  };
}

// ---- startPrologue & endPrologue Kancaları ----
if(typeof startPrologue==='function'){
  const _sp=startPrologue;
  startPrologue=function(menu){
    document.documentElement.classList.add('cine-mode');
    document.body.classList.add('cine-mode');
    cnEnsureOverlay();
    const r=_sp.apply(this,arguments);
    try{
      cnSpawnActors();
      if(!CN3.raf)CN3.raf=requestAnimationFrame(cnTickAnim);
    }catch(e){console.warn('cn117 start',e);}
    return r;
  };
}

if(typeof endPrologue==='function'){
  const _ep=endPrologue;
  endPrologue=function(){
    cnCleanup();
    return _ep.apply(this,arguments);
  };
}

// ESC tuşuyla anında hikaye modunu geç
document.addEventListener('keydown',e=>{
  if(e.key==='Escape'&&typeof CINE!=='undefined'&&CINE.on){
    e.preventDefault();e.stopPropagation();
    if(typeof endPrologue==='function')endPrologue();
  }
},true);
})();
