// ================= WK119 v10.119.0: EFSANEVİ TRIUMPH2 SİLAH / ZIRH / KOSTÜM + ELDE GÖRÜNME FİX + 3B MARKET & SİLAHÇI =================
// • Kızıl Ejder Teberi (u_fi_gaxe) ve tüm yüksek kademe silahların elde görünmeme (NaN / socket) hatası giderildi.
// • Triumph2 kaynak paketinden 28 gerçek 3B silah + 12 efsanevi zırh & kostüm (toplam 40 prestijli eşya) eklendi.
// • Ötüken Nesne Marketi'ne (TL) ve Silahçı/Zırhçı'ya (TL vitrini) "Efsanevi Silahlar", "Efsanevi Zırhlar" ve
//   "Özel Kostümler" kategorileri + canlı 360° 3B önizleme ("👁 3D Bak") + tüm özellik dökümü eklendi.
(function(){
'use strict';
if(window._WK119_INIT)return;
window._WK119_INIT=1;

// ---- 1. 40 Yeni Efsanevi / Nadir Triumph2 Eşyası (24 Silah + 8 Zırh + 8 Kostüm) ----
const WK_WEAPONS=[
  // --- SAVAŞÇI & SURA TEK EL KILIÇLAR ---
  {id:'w119_ce_sw',  n:'Kristal Kartal Kılıcı',     cls:['war','sura'], sub:'sword', pk:'w_ce_sword',   lvl:35, tier:7, atk:[235,310], crit:9,  tl:160, rar:'Efsanevi', col:'#6ce6ff', d:'Buzul kristalinden dövülmüş, yüksek kritik vuruşlu efsanevi tek el kılıç.'},
  {id:'w119_dkc_sw', n:'Karanlık Tarikat Kılıcı',   cls:['war','sura'], sub:'sword', pk:'w_dkc_sword',  lvl:45, tier:8, atk:[295,385], crit:11, tl:240, rar:'Efsanevi', col:'#c068ff', d:'Kadim tarikat rünleriyle mühürlenmiş, zırh delen karanlık kılıç.'},
  {id:'w119_yyp_sw', n:'Yin-Yang Hayalet Kılıcı',   cls:['war','sura'], sub:'sword', pk:'w_yyp_sword',  lvl:55, tier:8, atk:[355,455], crit:13, tl:340, rar:'Destansı', col:'#7ef5d8', d:'Denge ve gölge gücünü birleştiren destansı hayalet kılıcı.'},
  {id:'w119_hw_sw',  n:'Kızıl Cehennem Kılıcı',     cls:['war','sura'], sub:'sword', pk:'w_hw_sword',   lvl:65, tier:8, atk:[420,540], crit:15, tl:460, rar:'Destansı', col:'#ff5a36', d:'Kızıl alevlerle yanan, her darbede yüksek hasar veren cehennem kılıcı.'},
  {id:'w119_ea_sw',  n:'Gök Zümrüt Kılıcı',         cls:['war','sura'], sub:'sword', pk:'w_ea_sword',   lvl:50, tier:8, atk:[325,420], crit:12, tl:290, rar:'Efsanevi', col:'#5cf096', d:'Ötüken zümrütleriyle işlenmiş hafif ve ölümcül savaş kılıcı.'},
  {id:'w119_rc_sw',  n:'İmparator Altın Kılıcı',    cls:['war','sura'], sub:'sword', pk:'w_rc_sword',   lvl:75, tier:8, atk:[490,630], crit:18, tl:620, rar:'Destansı', col:'#ffd966', d:'Hükümdarlara layık, oyunun en güçlü tek el efsanevi kılıcı.'},

  // --- SAVAŞÇI ÇİFT EL PALA / BALTALAR ---
  {id:'w119_ce_bg',  n:'Kristal Kartal Palası',     cls:['war'], sub:'big', pk:'w_ce_big',    lvl:35, tier:7, atk:[285,380], crit:8,  tl:175, rar:'Efsanevi', col:'#6ce6ff', d:'Geniş savurma alanına sahip dev kristal çift el pala.'},
  {id:'w119_dkc_bg', n:'Karanlık Tarikat Palası',   cls:['war'], sub:'big', pk:'w_dkc_big',   lvl:45, tier:8, atk:[355,465], crit:10, tl:260, rar:'Efsanevi', col:'#c068ff', d:'Zırhları parçalayan ağır karanlık tarikat çift el kılıcı.'},
  {id:'w119_yyp_bg', n:'Yin-Yang Ejder Palası',     cls:['war'], sub:'big', pk:'w_yyp_big',   lvl:55, tier:8, atk:[425,550], crit:12, tl:360, rar:'Destansı', col:'#7ef5d8', d:'İki elle savrulan, devasa hasarlı Yin-Yang ejder palası.'},
  {id:'w119_yyp_sc', n:'Hayalet Ölüm Tırpanı',      cls:['war'], sub:'big', pk:'w_yyp_scythe',lvl:60, tier:8, atk:[465,605], crit:14, tl:420, rar:'Destansı', col:'#a088ff', d:'Efsanevi uzun saplı gölge tırpanı — toplu savaşların kralı.'},
  {id:'w119_hw_bg',  n:'Kızıl Ejder Dev Palası',    cls:['war'], sub:'big', pk:'w_hw_big',    lvl:70, tier:8, atk:[530,685], crit:16, tl:540, rar:'Destansı', col:'#ff4e2a', d:'Kızıl Ejder ateşinde dövülmüş devasa yıkım palası.'},
  {id:'w119_rc_bg',  n:'Hakanın Efsanevi Palası',   cls:['war'], sub:'big', pk:'w_rc_big',    lvl:80, tier:8, atk:[610,780], crit:18, tl:650, rar:'Destansı', col:'#ffe070', d:'Savaşçı sınıfının zirvesi: durdurulamaz çift el imparator palası.'},

  // --- SURA BÜYÜLÜ KILIÇLAR ---
  {id:'w119_dkc_su', n:'Tarikat Kara Büyü Kılıcı',  cls:['sura'], sub:'sword', pk:'w_dkc_sura', lvl:45, tier:8, atk:[280,365], matk:185, crit:11, tl:255, rar:'Efsanevi', col:'#c068ff', d:'Suralara özel karanlık büyü gücü yüksek efsanevi kılıç.'},
  {id:'w119_hw_su',  n:'Cehennem Ruhu Kılıcı',      cls:['sura'], sub:'sword', pk:'w_hw_sura',  lvl:60, tier:8, atk:[390,500], matk:260, crit:14, tl:430, rar:'Destansı', col:'#ff5a36', d:'Kızıl alev ve kara büyüyü birleştiren ölümcül Sura kılıcı.'},
  {id:'w119_ea_su',  n:'Zümrüt Rün Baltası',        cls:['sura'], sub:'sword', pk:'w_ea_sura',  lvl:50, tier:8, atk:[320,415], matk:215, crit:12, tl:310, rar:'Efsanevi', col:'#5cf096', d:'Kadim rünlerle bezeli hızlı büyü-saldırı Sura silahı.'},

  // --- NİNJA HANÇERLER ---
  {id:'w119_ce_dg',  n:'Kristal Kartal Hançeri',    cls:['nin'], sub:'dagger', pk:'w_ce_dagger',  lvl:35, tier:7, atk:[215,285], crit:14, tl:160, rar:'Efsanevi', col:'#6ce6ff', d:'Yıldırım hızında vuran buz kristali Ninja hançeri.'},
  {id:'w119_dkc_dg', n:'Karanlık Tarikat Hançeri',  cls:['nin'], sub:'dagger', pk:'w_dkc_dagger', lvl:45, tier:8, atk:[275,360], crit:16, tl:245, rar:'Efsanevi', col:'#c068ff', d:'Gölgeden kritik vuran zehirli karanlık hançer.'},
  {id:'w119_yyp_dg', n:'Yin-Yang Gölge Hançeri',    cls:['nin'], sub:'dagger', pk:'w_yyp_dagger', lvl:55, tier:8, atk:[335,435], crit:18, tl:345, rar:'Destansı', col:'#7ef5d8', d:'Yüksek saldırı hızlı destansı Yin-Yang ikiz hançeri.'},
  {id:'w119_hw_dg',  n:'Kızıl Alev Hançeri',        cls:['nin'], sub:'dagger', pk:'w_hw_dagger',  lvl:65, tier:8, atk:[405,525], crit:20, tl:470, rar:'Destansı', col:'#ff5a36', d:'Alev izi bırakan yüksek kritikli suikastçı hançeri.'},
  {id:'w119_rc_dg',  n:'İmparator Gölge Hançeri',   cls:['nin'], sub:'dagger', pk:'w_rc_dagger',  lvl:75, tier:8, atk:[475,610], crit:22, tl:610, rar:'Destansı', col:'#ffd966', d:'Ninja sınıfının en ölümcül efsanevi imparator hançeri.'},

  // --- ŞAMAN YELPAZELER ---
  {id:'w119_ce_fn',  n:'Kristal Kartal Yelpazesi',  cls:['sham'], sub:'fan', pk:'w_ce_fan',  lvl:35, tier:7, atk:[205,275], matk:210, crit:10, tl:160, rar:'Efsanevi', col:'#6ce6ff', d:'Buzul rüzgârı çağıran yüksek büyü güçlü Şaman yelpazesi.'},
  {id:'w119_dkc_fn', n:'Karanlık Tarikat Yelpazesi',cls:['sham'], sub:'fan', pk:'w_dkc_fan', lvl:45, tier:8, atk:[265,345], matk:275, crit:12, tl:245, rar:'Efsanevi', col:'#c068ff', d:'Kadim büyüleri güçlendiren karanlık tarikat yelpazesi.'},
  {id:'w119_yyp_fn', n:'Yin-Yang Ruh Yelpazesi',    cls:['sham'], sub:'fan', pk:'w_yyp_fan', lvl:55, tier:8, atk:[325,420], matk:345, crit:14, tl:350, rar:'Destansı', col:'#7ef5d8', d:'Ruhani şimşek ve şifa gücünü katlayan destansı yelpaze.'},
  {id:'w119_hw_fn',  n:'Kızıl Ejder Yelpazesi',     cls:['sham'], sub:'fan', pk:'w_hw_fan',  lvl:65, tier:8, atk:[390,505], matk:420, crit:16, tl:480, rar:'Destansı', col:'#ff5a36', d:'Alev fırtınası koparan efsanevi Kızıl Ejder yelpazesi.'},
  {id:'w119_rc_fn',  n:'Gök Tengri Yelpazesi',      cls:['sham'], sub:'fan', pk:'w_rc_fan',  lvl:75, tier:8, atk:[460,590], matk:510, crit:18, tl:620, rar:'Destansı', col:'#ffd966', d:'Şaman sınıfının zirvesi: Gök Tengri ışıklı destansı yelpaze.'}
];

const WK_ARMORS=[
  // --- EFSANEVİ ZIRHLAR (8 adet — her biri farklı 3B zırh modeli + benzersiz renk/metal/parıltı & özgün ikon!) ---
  {id:'a119_ce',   n:'Kristal Kartal Zırhı',       lvl:35, tier:7, def:165, hp:1800, tl:170, cat:'zirh',   rar:'Efsanevi', col:'#6ce6ff', armIdx:6, tint:'#62c8f0', em:'#1c6e99', met:.72, style:'crystal', d:'Buz kristalleriyle güçlendirilmiş efsanevi savaş zırhı.'},
  {id:'a119_dkc',  n:'Karanlık Tarikat Zırhı',     lvl:45, tier:8, def:215, hp:2600, tl:260, cat:'zirh',   rar:'Efsanevi', col:'#c068ff', armIdx:8, tint:'#5a2e7a', em:'#6824b8', met:.65, style:'cult',    d:'Kara büyü dirençli, ağır zırhlı tarikat plaka zırhı.'},
  {id:'a119_yyp',  n:'Yin-Yang Hayalet Zırhı',     lvl:55, tier:8, def:265, hp:3500, tl:360, cat:'zirh',   rar:'Destansı', col:'#7ef5d8', armIdx:5, tint:'#b8ece2', em:'#229684', met:.58, style:'yinyang', d:'Hafif ama çelikten sağlam destansı Yin-Yang zırhı.'},
  {id:'a119_hw',   n:'Kızıl Ejder İmparator Zırhı',lvl:65, tier:8, def:325, hp:4600, tl:490, cat:'zirh',   rar:'Destansı', col:'#ff5a36', armIdx:7, tint:'#a82618', em:'#c82e12', met:.78, style:'dragon',  d:'Ejderha pullarıyla dövülmüş, yüksek can ve savunma veren zırh.'},
  {id:'a119_ea',   n:'Gök Zümrüt Muhafız Zırhı',   lvl:50, tier:8, def:240, hp:3000, tl:310, cat:'zirh',   rar:'Efsanevi', col:'#5cf096', armIdx:4, tint:'#2c8a52', em:'#1c7a42', met:.68, style:'emerald', d:'Ötüken muhafızlarının giydiği zümrüt işlemeli savaş zırhı.'},
  {id:'a119_rc',   n:'Hakanın Altın Zırhı',        lvl:75, tier:8, def:395, hp:6000, tl:640, cat:'zirh',   rar:'Destansı', col:'#ffd966', armIdx:8, tint:'#dfb042', em:'#a87414', met:.88, style:'gold',    d:'Oyunun en güçlü efsanevi altın imparator zırhı.'},
  {id:'a119_buz',  n:'Buzul Ejderha Zırhı',        lvl:60, tier:8, def:295, hp:4100, tl:420, cat:'zirh',   rar:'Destansı', col:'#80d8ff', armIdx:7, tint:'#96c8e8', em:'#2c78b8', met:.75, style:'frost',   d:'Kuzey buzullarından gelen soğuk dirençli ejderha zırhı.'},
  {id:'a119_boz',  n:'Bozkurt Bey Zırhı',          lvl:40, tier:7, def:190, hp:2200, tl:210, cat:'zirh',   rar:'Efsanevi', col:'#e8b85a', armIdx:2, tint:'#8c6234', em:'#684014', met:.62, style:'wolf',    d:'Bozkurt beylerinin kadim zırhı — dengeli savunma ve can.'},

  // --- ÖZEL KOSTÜMLER (8 adet — her biri farklı 3B kostüm modeli + benzersiz tema rengi & özgün ikon!) ---
  {id:'c119_han',  n:'Bozkurt Han Kostümü',        lvl:1, tier:8, def:140, hp:2000, crit:8,  tl:220, cat:'kostum', rar:'Efsanevi', col:'#ffd26b', armIdx:1, tint:'#c89638', em:'#784c10', met:.76, style:'han',     d:'Altın omuz işlemeli hükümdar kostümü. 1. seviyeden itibaren kuşanılır!'},
  {id:'c119_tar',  n:'Karanlık Tarikat Kostümü',   lvl:1, tier:8, def:165, hp:2400, crit:10, tl:290, cat:'kostum', rar:'Efsanevi', col:'#b86bff', armIdx:5, tint:'#3e2258', em:'#7428c8', met:.55, style:'cult',    d:'Gizemli mor auralı tarikat savaş kostümü.'},
  {id:'c119_yyp',  n:'Yin-Yang Usta Kostümü',      lvl:1, tier:8, def:185, hp:2800, crit:11, tl:350, cat:'kostum', rar:'Destansı', col:'#62f0dc', armIdx:4, tint:'#dce8e6', em:'#1fa896', met:.50, style:'yinyang', d:'Siyah-beyaz denge desenli destansı dövüş ustası kostümü.'},
  {id:'c119_kiz',  n:'Kızıl Ejder Savaş Kostümü',  lvl:1, tier:8, def:215, hp:3400, crit:13, tl:450, cat:'kostum', rar:'Destansı', col:'#ff5838', armIdx:6, tint:'#9c2018', em:'#c42814', met:.74, style:'dragon',  d:'Kızıl alev detaylı, yüksek can ve kritik veren ejder kostümü.'},
  {id:'c119_kri',  n:'Kristal Kartal Kostümü',     lvl:1, tier:7, def:150, hp:2100, crit:9,  tl:240, cat:'kostum', rar:'Efsanevi', col:'#6ce6ff', armIdx:2, tint:'#48a8d8', em:'#1c6c9c', met:.70, style:'crystal', d:'Parlak buz kristali işlemeli asil savaşçı kostümü.'},
  {id:'c119_gok',  n:'Gök Tengri İmparator Kostümü',lvl:1,tier:8, def:250, hp:4200, crit:15, tl:590, cat:'kostum', rar:'Destansı', col:'#ffe680', armIdx:8, tint:'#f0c84a', em:'#b88618', met:.90, style:'gold',    d:'Ötüken\'in en nadir hükümdar kostümü — devasa can, savunma ve kritik!'},
  {id:'c119_zum',  n:'Zümrüt Avcı Kostümü',        lvl:1, tier:7, def:160, hp:2250, crit:10, tl:260, cat:'kostum', rar:'Efsanevi', col:'#56e896', armIdx:0, tint:'#287a4a', em:'#186c3a', met:.60, style:'emerald', d:'Orman avcılarının şık zümrüt yeşili zırh kostümü.'},
  {id:'c119_gol',  n:'Gölge Suikastçı Kostümü',    lvl:1, tier:8, def:195, hp:3000, crit:14, tl:390, cat:'kostum', rar:'Destansı', col:'#9c7cff', armIdx:7, tint:'#262238', em:'#5838b8', met:.66, style:'shadow',  d:'Karanlıkta parlayan efsanevi suikastçı kostümü.'}
];

const WK_ALL=[...WK_WEAPONS,...WK_ARMORS];
const WK_MAP={};
WK_ALL.forEach(w=>WK_MAP[w.id]=w);
window.WK119={WEAPONS:WK_WEAPONS,ARMORS:WK_ARMORS,ALL:WK_ALL,MAP:WK_MAP};

// ---- 2. ITEMS Kaydı (type: 'weapon' ile doğru silah ikonu + benzersiz 3B zırh/kostüm bağlantısı!) ----
if(typeof ITEMS!=='undefined'){
  for(const w of WK_WEAPONS){
    const fx=[{k:'crit',v:w.crit}];
    if(w.matk)fx.push({k:'matk',v:Math.round(w.matk*0.35)});
    ITEMS[w.id]={
      id:w.id,name:w.n,type:'weapon',slot:'weapon',sub:w.sub,cls:w.cls,
      lvl:w.lvl,tier:w.tier,uq:true,atk:w.atk,matk:w.matk||0,
      fixed:fx,price:w.tl*1500,tlPrice:w.tl,pk119:w.pk,rar119:w.rar,col:w.col,d:w.d
    };
  }
  for(const a of WK_ARMORS){
    const fx=[{k:'hp',v:a.hp}];
    if(a.crit)fx.push({k:'crit',v:a.crit});
    ITEMS[a.id]={
      id:a.id,name:a.n,type:'equip',slot:'armor',
      lvl:a.lvl,tier:a.tier,uq:true,def:a.def,
      fixed:fx,price:a.tl*1500,tlPrice:a.tl,cat119:a.cat,rar119:a.rar,col:a.col,d:a.d,
      armIdx:a.armIdx,tint119:a.tint,em119:a.em,met119:a.met,style119:a.style
    };
  }
}

// ---- 2B. HER ZIRH & KOSTÜME FARKLI 3B MODEL (armIdx 0..8) + BENZERSİZ PBR RENK / PARILTI ----
if(typeof kitArmor95==='function'){
  const _ka119=kitArmor95;
  kitArmor95=function(o){
    if(o&&o.arm&&WK_MAP[o.arm]&&WK_MAP[o.arm].armIdx!=null){
      const sex=(typeof hcParse==='function'&&o.lk)?hcParse(o.lk).sex:'m';
      return (o.cls||'war')+sex+WK_MAP[o.arm].armIdx;
    }
    return _ka119.apply(this,arguments);
  };
}

function wk119TintRig(root,armId){
  const m119=WK_MAP[armId];
  if(!root||!m119||!m119.tint)return;
  const tc=new THREE.Color(m119.tint),ec=new THREE.Color(m119.em||m119.tint);
  root.traverse(o=>{
    if(!o.isMesh||!o.material)return;
    const nm=(o.name||'').toLowerCase();
    // Yüz / saç / göz / kılıç meshlerine dokunma, sadece zırh/gövdeye uygula
    if(/head|face|hair|eye|weapon|sword|blade|dagger|fan/i.test(nm))return;
    const mats=Array.isArray(o.material)?o.material:[o.material];
    const cloned=mats.map(mat=>{
      if(!mat)return mat;
      const cm=mat.clone();
      if(cm.color)cm.color.lerp(tc,0.72);
      if(cm.emissive){cm.emissive.copy(ec);cm.emissiveIntensity=0.28;}
      if(cm.metalness!=null)cm.metalness=Math.max(cm.metalness,m119.met||0.65);
      if(cm.roughness!=null)cm.roughness=Math.min(cm.roughness,0.38);
      return cm;
    });
    o.material=Array.isArray(o.material)?cloned:cloned[0];
  });
}

if(typeof obaPrepare==='function'){
  const _op119=obaPrepare;
  obaPrepare=function(R,o){
    const r=_op119.apply(this,arguments);
    try{if(R&&R.root&&o&&o.arm&&WK_MAP[o.arm]&&WK_MAP[o.arm].tint)wk119TintRig(R.root,o.arm);}catch(_){}
    return r;
  };
}

if(typeof buildHuman==='function'){
  const _bh119=buildHuman;
  buildHuman=function(o){
    const R=_bh119.apply(this,arguments);
    try{if(R&&R.root&&o&&o.arm&&WK_MAP[o.arm]&&WK_MAP[o.arm].tint)wk119TintRig(R.root,o.arm);}catch(_){}
    return R;
  };
}

// ---- 2C. HER SİLAH, ZIRH & KOSTÜM İÇİN ÖZGÜN, FARKLI 2B İKON ÇİZİCİ ----
function wk119DrawCustomIcon(d,plus){
  const c=document.createElement('canvas');c.width=c.height=64;const g=c.getContext('2d');
  const col=d.col||'#ffe08a';
  const rg=g.createRadialGradient(32,32,4,32,32,30);
  rg.addColorStop(0,col+'55');rg.addColorStop(.6,col+'1a');rg.addColorStop(1,'rgba(10,8,6,0)');
  g.fillStyle=rg;g.fillRect(0,0,64,64);

  if(d.slot==='weapon'){
    g.save();g.translate(32,32);g.rotate(-Math.PI/4);
    const isBig=d.sub==='big',isDag=d.sub==='dagger',isFan=d.sub==='fan',isScy=d.id==='w119_yyp_sc';
    if(isFan){
      // Süslü Şaman Yelpazesi
      g.rotate(Math.PI/4);
      const gr=g.createRadialGradient(0,16,4,0,16,32);gr.addColorStop(0,'#1a120c');gr.addColorStop(.55,col);gr.addColorStop(1,'#ffffff');
      g.fillStyle=gr;g.beginPath();g.moveTo(0,18);g.arc(0,18,30,-2.45,-.69);g.closePath();g.fill();
      g.strokeStyle='#1c120a';g.lineWidth=1.8;g.stroke();
      g.strokeStyle='rgba(255,255,255,.55)';g.lineWidth=1;
      for(let k=1;k<6;k++){const a=-2.45+k*(1.76/6);g.beginPath();g.moveTo(0,18);g.lineTo(Math.cos(a)*29,18+Math.sin(a)*29);g.stroke();}
      g.fillStyle='#f2c864';g.beginPath();g.arc(0,18,4,0,Math.PI*2);g.fill();
    }else if(isScy){
      // Ölüm Tırpanı
      g.strokeStyle='#3c2a1c';g.lineWidth=3.6;g.beginPath();g.moveTo(-22,6);g.lineTo(22,-6);g.stroke();
      const gr=g.createLinearGradient(0,-20,24,14);gr.addColorStop(0,'#fff');gr.addColorStop(.45,col);gr.addColorStop(1,'#221436');
      g.fillStyle=gr;g.beginPath();g.moveTo(18,-6);g.quadraticCurveTo(26,-22,4,-24);g.quadraticCurveTo(16,-14,12,-2);g.closePath();g.fill();
      g.strokeStyle='#140c18';g.lineWidth=1.5;g.stroke();
    }else{
      // Kılıç / Dev Pala / Hançer
      const bw=isBig?7.2:isDag?4.2:5.2,bl=isBig?29:isDag?18:25,hl=isBig?13:isDag?9:11;
      // Kabza
      g.fillStyle='#3b2414';g.fillRect(-hl-5,-2,hl,4);
      g.fillStyle='#e8be5a';g.beginPath();g.arc(-hl-5,0,3.2,0,Math.PI*2);g.fill();
      // Balçak (koruma)
      g.fillStyle='#f0c868';g.beginPath();g.roundRect(-6,-bw*1.35,4.2,bw*2.7,2);g.fill();
      g.fillStyle=col;g.beginPath();g.arc(-3.9,0,2.4,0,Math.PI*2);g.fill();
      // Namlu (bıçak)
      const gr=g.createLinearGradient(0,-bw,0,bw);gr.addColorStop(0,'#ffffff');gr.addColorStop(.38,col);gr.addColorStop(1,'#1c1614');
      g.fillStyle=gr;g.beginPath();
      g.moveTo(-2,-bw*.72);
      if(isDag){g.quadraticCurveTo(bl*.5,-bw*1.1,bl,0);g.quadraticCurveTo(bl*.5,bw*.9,-2,bw*.65);}
      else if(isBig){g.lineTo(bl*.75,-bw*1.05);g.lineTo(bl,0);g.lineTo(bl*.75,bw*1.05);g.lineTo(-2,bw*.72);}
      else{g.lineTo(bl-5,-bw*.72);g.lineTo(bl,0);g.lineTo(bl-5,bw*.72);g.lineTo(-2,bw*.72);}
      g.closePath();g.fill();g.strokeStyle='rgba(10,6,4,.85)';g.lineWidth=1.4;g.stroke();
      // Enerji damarı
      g.strokeStyle='rgba(255,255,255,.78)';g.lineWidth=1.2;g.beginPath();g.moveTo(1,0);g.lineTo(bl-4,0);g.stroke();
    }
    g.restore();
  }else{
    // Her Zırh & Kostüm için FARKLI silüet (dragon / crystal / cult / yinyang / gold / emerald / frost / wolf / han / shadow)
    const st=d.style119||'gold',isCos=d.cat119==='kostum';
    const gr=g.createLinearGradient(16,10,48,56);
    gr.addColorStop(0,'#ffffff');gr.addColorStop(.28,col);gr.addColorStop(.78,d.tint119||col);gr.addColorStop(1,'#14100d');
    g.fillStyle=gr;g.strokeStyle='#120c08';g.lineWidth=1.8;
    // Gövde + omuzluklar (kostümde uzun pelerin/etek, zırhta geniş çelik omuzluk)
    g.beginPath();
    if(isCos){
      g.moveTo(22,10);g.lineTo(42,10);g.lineTo(54,20);g.lineTo(48,30);g.lineTo(46,54);g.lineTo(35,58);g.lineTo(32,48);g.lineTo(29,58);g.lineTo(18,54);g.lineTo(16,30);g.lineTo(10,20);
    }else{
      g.moveTo(21,11);g.lineTo(43,11);g.lineTo(56,18);g.lineTo(50,31);g.lineTo(44,29);g.lineTo(45,52);g.lineTo(32,57);g.lineTo(19,52);g.lineTo(20,29);g.lineTo(14,31);g.lineTo(8,18);
    }
    g.closePath();g.fill();g.stroke();
    // Stil-özel göğüs amblemi / kemer / kristal
    g.fillStyle='#f6d478';g.fillRect(20,38,24,4);
    g.fillStyle=st==='dragon'?'#ff3818':st==='crystal'||st==='frost'?'#aef6ff':st==='cult'||st==='shadow'?'#d894ff':st==='emerald'?'#8affb8':'#fff4b8';
    g.beginPath();
    if(st==='crystal'||st==='frost'){g.moveTo(32,18);g.lineTo(38,27);g.lineTo(32,36);g.lineTo(26,27);}
    else if(st==='dragon'){g.moveTo(24,20);g.lineTo(32,26);g.lineTo(40,20);g.lineTo(36,34);g.lineTo(32,30);g.lineTo(28,34);}
    else if(st==='yinyang'){g.arc(32,27,7,0,Math.PI*2);}
    else{g.moveTo(32,19);g.lineTo(39,25);g.lineTo(36,34);g.lineTo(28,34);g.lineTo(25,25);}
    g.closePath();g.fill();g.stroke();
  }
  c._url=c.toDataURL();
  return c;
}

if(typeof iconCanvas==='function'){
  const _ic119=iconCanvas;
  iconCanvas=function(id,plus=0){
    if(WK_MAP[id]&&ITEMS[id]){
      const k='wk119_'+id+'_'+(plus>=7?plus:0);
      if(typeof iconCache!=='undefined'&&iconCache.has(k))return iconCache.get(k);
      const c=wk119DrawCustomIcon(ITEMS[id],plus);
      if(typeof iconCache!=='undefined')iconCache.set(k,c);
      return c;
    }
    return _ic119.apply(this,arguments);
  };
}

// ---- 3. ELDE GÖRÜNME DÜZELTMESİ (Kızıl Ejder Teberi + Tüm Yeni Triumph2 Silahları) ----
if(typeof kitWeapon95==='function'){
  const _kw119=kitWeapon95;
  kitWeapon95=function(sub,tier,id){
    const sid=String(id||'');
    if(WK_MAP[sid]&&WK_MAP[sid].pk&&typeof PACK98!=='undefined'&&PACK98[WK_MAP[sid].pk]){
      return WK_MAP[sid].pk;
    }
    // Kızıl Ejder Teberi (u_fi_gaxe) ve diğer özel ateş/zindan silahlarına gerçek 3B Triumph2 modeli bağla!
    if(sid==='u_fi_gaxe'&&typeof PACK98!=='undefined'&&PACK98.w_hw_big)return 'w_hw_big';
    if(sid==='u_fi_sword'&&typeof PACK98!=='undefined'&&PACK98.w_hw_sword)return 'w_hw_sword';
    if(sid==='u_fi_dagger'&&typeof PACK98!=='undefined'&&PACK98.w_hw_dagger)return 'w_hw_dagger';
    if(sid==='u_fi_fan'&&typeof PACK98!=='undefined'&&PACK98.w_hw_fan)return 'w_hw_fan';
    return _kw119.apply(this,arguments);
  };
}

// Tüm silahların (wp2 / wp3 / PACK98) elde her zaman doğru oturmasını garanti et
if(typeof buildWeapon3==='function'){
  const _bw119=buildWeapon3;
  buildWeapon3=function(sub,tier,plus,id){
    try{
      const want=typeof kitWeapon95==='function'?kitWeapon95(sub,tier,id):null;
      if(want&&typeof TKW!=='undefined'&&!TKW.src[want]&&typeof kitLoad95==='function'){
        kitLoad95(want);
      }
      if(want&&typeof TKW!=='undefined'&&TKW.src[want]){
        const model=TKW.src[want];
        const g=model.clone(true),tip=new THREE.Object3D(),base=new THREE.Object3D();
        tip.position.y=Number.isFinite(model.userData.tipY)?model.userData.tipY:1.15;
        base.position.y=.11;g.add(tip,base);
        g.userData={tip,base,tk:1,wp3:1,gripY:0,gear94:want};
        const col=(WK_MAP[id]&&WK_MAP[id].col)||(typeof TIER_COL!=='undefined'&&TIER_COL[tier])||'#ffe7b5';
        if(plus>=4||WK_MAP[id]){
          const emScale=plus>=4?(plus-3)*0.08:0.14;
          g.traverse(x=>{if(x.isMesh&&x.material){x.material=x.material.clone();if(x.material.emissive)x.material.emissive.set(col).multiplyScalar(emScale);}});
        }
        if(plus>=9&&typeof glowSprite==='function')glowSprite(col,.85,g,.55).position.y=tip.position.y*.55;
        return g;
      }
    }catch(e){console.warn('wk119 bw',e);}
    const res=_bw119.apply(this,arguments);
    if(res&&res.userData&&!res.userData.gear94)res.userData.gear94='fallback';
    return res;
  };
}

// ---- 4. MARKET ENTEGRASYONU (TL ile Efsanevi Silahlar, Zırhlar & Kostümler) ----
function wk119InjectMarket(){
  if(typeof MK==='undefined'||!Array.isArray(MK)||window._WK119_MK)return;
  window._WK119_MK=1;
  if(typeof MK_COL==='object'){
    MK_COL.silah='#ff8a48';
    MK_COL.zirh='#5cc8ff';
    MK_COL.kostum='#ffd966';
  }
  if(typeof MK_CAT!=='undefined'&&Array.isArray(MK_CAT)){
    if(!MK_CAT.some(c=>c[0]==='silah'))MK_CAT.push(['silah','Efsanevi Silahlar'],['zirh','Efsanevi Zırhlar'],['kostum','Özel Kostümler']);
  }
  if(typeof MK3_GR!=='undefined'&&Array.isArray(MK3_GR)){
    if(!MK3_GR.some(g=>g[0]==='EKİPMAN & KOSTÜM')){
      MK3_GR.splice(1,0,['EKİPMAN & KOSTÜM',[['silah','Efsanevi Silahlar'],['zirh','Efsanevi Zırhlar'],['kostum','Özel Kostümler']]]);
    }
  }
  if(typeof MK3_REP==='object'){
    MK3_REP.silah='w119_hw_sw';
    MK3_REP.zirh='a119_hw';
    MK3_REP.kostum='c119_gok';
  }

  const clsName=arr=>!arr?'Tüm Sınıflar':arr.map(c=>({war:'Savaşçı',nin:'Ninja',sura:'Sura',sham:'Şaman'})[c]||c).join(' / ');
  for(const w of WK_WEAPONS){
    const statStr=`Saldırı ${w.atk[0]}–${w.atk[1]}`+(w.matk?` · Büyü +${w.matk}`:'')+` · Kritik +%${w.crit} · Sv.${w.lvl}`;
    MK.push({
      id:'mk119_'+w.id, c:'silah', n:w.n, tl:w.tl, hot:w.tl>=460,
      items:[[w.id,1]],
      tags:[w.rar,clsName(w.cls)],
      d:`${statStr}. ${w.d}`,
      wkItem:w.id
    });
  }
  for(const a of WK_ARMORS){
    const statStr=`Savunma +${a.def} · Max HP +${a.hp}`+(a.crit?` · Kritik +%${a.crit}`:'')+` · Sv.${a.lvl}`;
    MK.push({
      id:'mk119_'+a.id, c:a.cat, n:a.n, tl:a.tl, hot:a.tl>=450,
      items:[[a.id,1]],
      tags:[a.rar,'Tüm Sınıflar'],
      d:`${statStr}. ${a.d}`,
      wkItem:a.id
    });
  }
}

// ---- 5. CANLI 360° 3B ÖNİZLEME MODALI ("👁 3D Bak" — Market & Silahçı/Zırhçı) ----
const PV119={el:null,ren:null,sc:null,cam:null,root:null,rig:null,raf:0,yaw:0.3,drag:false,lx:0,itemId:null,tlPrice:0,buyId:null};

function wk119Close3D(){
  if(PV119.raf){cancelAnimationFrame(PV119.raf);PV119.raf=0;}
  if(PV119.el)PV119.el.classList.remove('on');
}

function wk119EnsureModal(){
  if(PV119.el)return;
  const st=document.createElement('style');
  st.id='wk119css';
  st.textContent=`
#wk3dM{position:fixed;inset:0;z-index:9600;display:none;place-items:center;background:rgba(4,3,2,.82);backdrop-filter:blur(4px);font-family:'Alegreya Sans',Tahoma,sans-serif}
#wk3dM.on{display:grid}
#wk3dM .box{width:min(820px,95vw);max-height:90vh;overflow:auto;display:grid;grid-template-columns:1.05fr 1fr;gap:0;border:2px solid #c99d56;background:linear-gradient(180deg,#1e1610,#0f0b08);box-shadow:0 24px 70px #000e,inset 0 0 28px #000a;border-radius:6px;color:#efe3ca}
@media(max-width:720px){#wk3dM .box{grid-template-columns:1fr}}
#wk3dM .hdr{grid-column:1/-1;display:flex;align-items:center;justify-content:space-between;padding:11px 16px;background:linear-gradient(180deg,#302216,#19120c);border-bottom:1px solid #6b5336}
#wk3dM .hdr b{font:700 18px 'Cinzel',serif;color:#ffe4a0;letter-spacing:.05em}
#wk3dM .hdr button{background:#291d14;border:1px solid #8a6a42;color:#f5e5c2;width:28px;height:28px;border-radius:4px;cursor:pointer;font:700 16px/1 sans-serif}
#wk3dM .hdr button:hover{background:#463120;color:#fff}
#wk3dM .stg{position:relative;min-height:380px;background:radial-gradient(ellipse at 50% 42%,#3a2a1c 0%,#16100b 65%,#0a0705 100%);border-right:1px solid #4d3b27;cursor:grab;user-select:none;touch-action:none}
#wk3dM .stg:active{cursor:grabbing}
#wk3dM .stg canvas{width:100%!important;height:100%!important;display:block}
#wk3dM .stg .hint{position:absolute;left:50%;bottom:10px;transform:translateX(-50%);padding:4px 12px;background:rgba(12,9,6,.78);border:1px solid #6c5538;border-radius:999px;font-size:11.5px;color:#e6d4b0;pointer-events:none;white-space:nowrap}
#wk3dM .inf{padding:18px 20px;display:flex;flex-direction:column;gap:10px}
#wk3dM .rar{display:inline-block;padding:2px 10px;border-radius:999px;font:700 11.5px 'Cinzel',serif;letter-spacing:.08em;border:1px solid currentColor;width:fit-content}
#wk3dM .ttl{font:700 22px 'Cinzel',serif;color:#fff2cc;margin:0;text-shadow:0 2px 6px #000}
#wk3dM .desc{font:13.5px/1.5 'Alegreya Sans',sans-serif;color:#c9b898;margin:0}
#wk3dM .stgrid{display:grid;grid-template-columns:1fr 1fr;gap:7px;margin-top:4px}
#wk3dM .stitem{background:#120d09;border:1px solid #493826;padding:7px 10px;border-radius:4px;display:flex;justify-content:space-between;align-items:center;font-size:13px}
#wk3dM .stitem span{color:#b5a282}#wk3dM .stitem b{color:#ffe08a}
#wk3dM .foot{margin-top:auto;padding-top:12px;border-top:1px solid #4a3825;display:flex;align-items:center;justify-content:space-between;gap:12px}
#wk3dM .pr{font:700 22px 'Cinzel',serif;color:#6ef2e6;text-shadow:0 0 10px rgba(80,230,220,.35)}
#wk3dM .buyb{padding:10px 20px;border:1.5px solid #ffd882;background:linear-gradient(180deg,#b87d2c,#6b4212);color:#fff8e0;font:700 14px 'Cinzel',serif;border-radius:4px;cursor:pointer;box-shadow:0 4px 16px #000a}
#wk3dM .buyb:hover{filter:brightness(1.16)}
#wk3dM .buyb:disabled{opacity:.45;filter:grayscale(1);cursor:not-allowed}
.wk-3dbtn{padding:4px 9px;border:1px solid #5ec8c0;background:linear-gradient(180deg,#1a484a,#0f2a2c);color:#d6fffb;border-radius:4px;font:700 11.5px 'Alegreya Sans',sans-serif;cursor:pointer;white-space:nowrap}
.wk-3dbtn:hover{filter:brightness(1.22);border-color:#96fff6}
.wk-shop-sec{margin-top:12px;padding-top:10px;border-top:1px solid #6b5234}
.wk-shop-h{font:700 13.5px 'Cinzel',serif;color:#ffe08a;margin:0 0 8px;display:flex;justify-content:space-between;align-items:center}
.wk-shop-h small{font:600 12px 'Alegreya Sans',sans-serif;color:#7eeae0}
`;
  document.head.appendChild(st);

  const el=document.createElement('div');
  el.id='wk3dM';
  el.innerHTML=`<div class="box">
    <div class="hdr"><b>✦ 3B EKİPMAN ÖNİZLEME</b><button type="button" data-wk3x="1">×</button></div>
    <div class="stg" id="wk3dStg"><div class="hint">360° Döndürmek İçin Sürükle</div></div>
    <div class="inf" id="wk3dInf"></div>
  </div>`;
  document.body.appendChild(el);
  el.addEventListener('click',e=>{
    if(e.target===el||e.target.closest('[data-wk3x]')){wk119Close3D();return;}
    const bb=e.target.closest('[data-wk3buy]');
    if(bb){wk119BuyTL(bb.dataset.wk3buy);return;}
  });
  PV119.el=el;

  const stg=document.getElementById('wk3dStg');
  const ren=new THREE.WebGLRenderer({antialias:true,alpha:true,powerPreference:'low-power'});
  ren.setPixelRatio(Math.min(2,window.devicePixelRatio||1));
  ren.outputColorSpace=THREE.SRGBColorSpace;
  ren.toneMapping=THREE.ACESFilmicToneMapping;
  ren.toneMappingExposure=1.25;
  stg.prepend(ren.domElement);
  const sc=new THREE.Scene();
  const cam=new THREE.PerspectiveCamera(30,1,0.1,30);
  cam.position.set(0,1.22,3.45);cam.lookAt(0,0.92,0);
  sc.add(new THREE.AmbientLight(0xffefd6,1.25));
  const kl=new THREE.DirectionalLight(0xfff4de,2.2);kl.position.set(2,4,4);sc.add(kl);
  const rl=new THREE.DirectionalLight(0x70d4ff,1.0);rl.position.set(-2.5,2.5,-3);sc.add(rl);
  const ped=new THREE.Mesh(new THREE.CylinderGeometry(0.85,0.98,0.22,28),new THREE.MeshStandardMaterial({color:0x322921,roughness:.7,metalness:.3}));
  ped.position.y=-0.11;sc.add(ped);
  const root=new THREE.Group();sc.add(root);
  PV119.ren=ren;PV119.sc=sc;PV119.cam=cam;PV119.root=root;

  const down=e=>{PV119.drag=true;PV119.lx=(e.touches?e.touches[0].clientX:e.clientX);};
  const move=e=>{if(!PV119.drag)return;const cx=e.touches?e.touches[0].clientX:e.clientX;PV119.yaw+=(cx-PV119.lx)*0.015;PV119.lx=cx;};
  const up=()=>{PV119.drag=false;};
  stg.addEventListener('mousedown',down);stg.addEventListener('touchstart',down,{passive:true});
  window.addEventListener('mousemove',move);window.addEventListener('touchmove',move,{passive:true});
  window.addEventListener('mouseup',up);window.addEventListener('touchend',up);
}

function wk119LoadRig(itemId){
  const d=ITEMS[itemId];if(!d||!PV119.root||typeof buildHuman!=='function')return;
  while(PV119.root.children.length)PV119.root.remove(PV119.root.children[0]);
  const cls=(d.cls&&d.cls.length&&(!P||!d.cls.includes(P.cls)))?d.cls[0]:((P&&P.cls)||'war');
  const P0=typeof P!=='undefined'?P:null;
  const fakeEq=Object.assign({},P0&&P0.eq||{});
  if(d.slot==='weapon')fakeEq.weapon={id:itemId,plus:9};
  else if(d.slot==='armor')fakeEq.armor={id:itemId,plus:9};
  try{
    const baseAp=(typeof appearP==='function'&&P0)?Object.assign({},appearP()):{cls,lk:''};
    baseAp.cls=cls;
    if(d.slot==='weapon'){
      baseAp.wid=itemId;baseAp.wsub=d.sub;baseAp.wtier=d.tier||8;baseAp.wplus=9;
      const pk=typeof kitWeapon95==='function'?kitWeapon95(d.sub,d.tier||8,itemId):null;
      if(pk&&typeof kitLoad95==='function'&&!TKW.src[pk]){
        kitLoad95(pk).then(()=>{if(PV119.el&&PV119.el.classList.contains('on')&&PV119.itemId===itemId)wk119LoadRig(itemId);});
      }
      baseAp.kit95=pk&&TKW.src[pk]?pk:null;
    }else if(d.slot==='armor'){
      baseAp.arm=itemId;baseAp.plate=d.tier||8;
      if(typeof kitArmor95==='function'&&typeof kitLoad95==='function'){
        const ak=kitArmor95(baseAp);
        if(ak&&typeof TK!=='undefined'&&!TK.src[ak]){
          kitLoad95(ak).then(()=>{if(PV119.el&&PV119.el.classList.contains('on')&&PV119.itemId===itemId)wk119LoadRig(itemId);});
        }
      }
      if(typeof kitLook95==='function')kitLook95(baseAp);
    }
    const R=buildHuman(baseAp);
    if(R&&R.root){
      R.root.traverse(o=>{if(o.isMesh&&o.material){const ms=Array.isArray(o.material)?o.material:[o.material];ms.forEach(m=>{if(m)m.side=THREE.DoubleSide;});}});
      PV119.root.add(R.root);
      PV119.rig=R;
    }
  }catch(e){console.warn('wk119 preview rig',e);}
}

function wk119Open3D(itemId){
  const d=ITEMS[itemId];if(!d)return;
  wk119EnsureModal();
  PV119.itemId=itemId;
  PV119.yaw=0.28;
  PV119.el.classList.add('on');

  const stg=document.getElementById('wk3dStg');
  const w=Math.max(260,stg.clientWidth||380),h=Math.max(320,stg.clientHeight||390);
  PV119.ren.setSize(w,h,false);PV119.cam.aspect=w/h;PV119.cam.updateProjectionMatrix();

  const wmeta=WK_MAP[itemId]||{};
  const tl=d.tlPrice||wmeta.tl||150;
  const myTl=typeof ptTL==='function'?ptTL():((P&&P.tl)||0);
  const clsTxt=!d.cls?'Tüm Sınıflar':d.cls.map(c=>({war:'Savaşçı',nin:'Ninja',sura:'Sura',sham:'Şaman'})[c]||c).join(' · ');
  const stats=[];
  stats.push(['Seviye',`Sv. ${d.lvl||1}`]);
  stats.push(['Sınıf',clsTxt]);
  if(d.atk)stats.push(['Saldırı',`${d.atk[0]} – ${d.atk[1]}`]);
  if(d.matk)stats.push(['Büyü Saldırısı',`+${d.matk}`]);
  if(d.def)stats.push(['Savunma',`+${d.def}`]);
  if(wmeta.hp)stats.push(['Max HP',`+${typeof fmt==='function'?fmt(wmeta.hp):wmeta.hp}`]);
  if(wmeta.crit)stats.push(['Kritik Vuruş',`+%${wmeta.crit}`]);
  stats.push(['Yükseltme','Demircide +9\'a kadar']);

  const col=d.col||wmeta.col||'#ffe08a';
  document.getElementById('wk3dInf').innerHTML=`
    <span class="rar" style="color:${col}">${wmeta.rar||'Efsanevi'}</span>
    <h3 class="ttl">${d.name}</h3>
    <p class="desc">${d.d||''}</p>
    <div class="stgrid">${stats.map(([k,v])=>`<div class="stitem"><span>${k}</span><b>${v}</b></div>`).join('')}</div>
    <div class="foot">
      <div><div style="font-size:11px;color:#b4a282">Bakiyen: ${typeof tlFmt==='function'?tlFmt(myTl):myTl} TL</div><div class="pr">${typeof tlFmt==='function'?tlFmt(tl):tl} TL</div></div>
      <button type="button" class="buyb" data-wk3buy="${itemId}" ${myTl<tl?'disabled':''}>${myTl<tl?'Yetersiz TL':'TL ile Satın Al'}</button>
    </div>`;

  wk119LoadRig(itemId);
  if(!PV119.raf){
    let prev=performance.now();
    const tick=()=>{
      if(!PV119.el||!PV119.el.classList.contains('on')){PV119.raf=0;return;}
      PV119.raf=requestAnimationFrame(tick);
      const nowT=performance.now(),dt=Math.min(0.05,(nowT-prev)/1000);prev=nowT;
      if(PV119.root)PV119.root.rotation.y=PV119.yaw;
      if(PV119.rig&&typeof animHuman==='function'){
        try{animHuman(PV119.rig,{moving:false,face:0,walk:0,dead:false,mount:false},dt);PV119.rig.root.rotation.y=-Math.PI/2;}catch(_){}
      }
      PV119.ren.render(PV119.sc,PV119.cam);
    };
    PV119.raf=requestAnimationFrame(tick);
  }
}
window.wk119Open3D=wk119Open3D;

// TL ile doğrudan satın alma (3B önizleme modalı & Silahçı/Zırhçı)
function wk119BuyTL(itemId){
  const d=ITEMS[itemId];if(!d||!P)return;
  const tl=d.tlPrice||(WK_MAP[itemId]&&WK_MAP[itemId].tl)||150;
  const myTl=typeof ptTL==='function'?ptTL():(P.tl||0);
  if(myTl<tl){if(typeof toast==='function')toast('Yetersiz Ötüken TL',`${tl} TL gerekli`);return;}
  if(typeof freeSlot==='function'&&freeSlot()<0){if(typeof toast==='function')toast('Çanta Dolu','Önce çantanda yer aç');return;}
  P.tl=(P.tl||0)-tl;
  P.tlLog=(P.tlLog||[]).concat([[Date.now(),-tl,'wk119_'+itemId]]).slice(-50);
  addItem(mkItem(itemId,{plus:0}));
  try{AU.play('coin');}catch(_){}
  if(typeof toast==='function')toast('Satın Alındı!',`${d.name} çantana eklendi`);
  if(typeof save==='function')save();
  if(typeof renderInv==='function'&&typeof isOpen==='function'&&isOpen('inv'))renderInv();
  if(typeof renderShop==='function'&&typeof isOpen==='function'&&isOpen('shop'))renderShop();
  if(typeof ptBtns==='function')ptBtns();
  wk119Close3D();
}

// ---- 6. Market Kartlarına "👁 3D Bak" Düğmesi Ekle (mk3Cards kancası) ----
if(typeof mk3Cards==='function'){
  const _mc119=mk3Cards;
  mk3Cards=function(t){
    let html=_mc119.apply(this,arguments);
    try{
      html=html.replace(/data-buy="(mk119_[^"]+)"/g,(m,mkId)=>{
        const itemId=mkId.slice(6);
        return `data-buy="${mkId}"`;
      });
      // Her mk119_ kartının satın al satırına "👁 3D Bak" düğmesi enjekte et
      html=html.replace(/(<button class="nm-btn" data-buy="mk119_([^"]+)"[^>]*>[^<]*<\/button>)/g,
        '<button type="button" class="wk-3dbtn" data-wk3open="$2">👁 3D Bak</button>$1');
    }catch(_){}
    return html;
  };
}

// ---- 7. Silahçı / Zırhçı (#p-shop) İçine Efsanevi TL Vitrini + 3D Bak Ekle ----
if(typeof renderShop==='function'){
  const _rs119=renderShop;
  renderShop=function(){
    const r=_rs119.apply(this,arguments);
    try{
      if(!curNpc||curNpc.id!=='arms'||shopTab!=='buy'||!P)return r;
      const body=document.getElementById('b-shop');if(!body)return r;
      const myTl=typeof ptTL==='function'?ptTL():(P.tl||0);
      const list=WK_ALL.filter(x=>!x.cls||x.cls.includes(P.cls));
      let h=`<div class="wk-shop-sec"><div class="wk-shop-h"><span>✦ EFSANEVİ SİLAH, ZIRH & KOSTÜM (TL)</span><small>Bakiyen: ${typeof tlFmt==='function'?tlFmt(myTl):myTl} TL</small></div><div class="list">`;
      for(const x of list){
        const d=ITEMS[x.id];if(!d)continue;
        const sub=d.atk?`Saldırı ${d.atk[0]}–${d.atk[1]}${d.matk?' · Büyü +'+d.matk:''} · Kritik +%${x.crit}`:`Savunma +${d.def} · HP +${x.hp}${x.crit?' · Kritik +%'+x.crit:''}`;
        h+=`<div class="row"><img src="${iconUrl(x.id,0)}" alt=""><span><div class="nm" style="color:${x.col||'#ffe08a'}">${d.name}</div><div class="sub">${x.rar} · Sv.${d.lvl} · ${sub}</div></span>
          <span class="btns" style="flex-wrap:nowrap;gap:4px"><button type="button" class="wk-3dbtn" data-wk3open="${x.id}">3D</button><button type="button" class="btn pri" data-wk3buy="${x.id}" ${myTl>=x.tl?'':'disabled'}>${x.tl} TL</button></span></div>`;
      }
      h+='</div></div>';
      body.insertAdjacentHTML('beforeend',h);
    }catch(e){console.warn('wk119 shop',e);}
    return r;
  };
}

document.addEventListener('click',e=>{
  const op=e.target.closest&&e.target.closest('[data-wk3open]');
  if(op){e.stopPropagation();wk119Open3D(op.dataset.wk3open);return;}
  const by=e.target.closest&&e.target.closest('#b-shop [data-wk3buy]');
  if(by){e.stopPropagation();wk119BuyTL(by.dataset.wk3buy);return;}
},true);

wk119InjectMarket();
setTimeout(wk119InjectMarket,400);
})();
