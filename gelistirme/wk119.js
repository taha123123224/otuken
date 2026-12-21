// ================= WK119 v10.119.0: EFSANEVİ TRIUMPH2 SİLAH / ZIRH / KOSTÜM + ELDE GÖRÜNME FİX + 3B MARKET & SİLAHÇI =================
// • Kızıl Ejder Teberi (u_fi_gaxe) ve tüm yüksek kademe silahların elde görünmeme (NaN / socket) hatası giderildi.
// • Triumph2 kaynak paketinden 28 gerçek 3B silah + 12 efsanevi zırh & kostüm (toplam 40 prestijli eşya) eklendi.
// • Ötüken Nesne Marketi'ne (TL) ve Silahçı/Zırhçı'ya (TL vitrini) "Efsanevi Silahlar", "Efsanevi Zırhlar" ve
//   "Özel Kostümler" kategorileri + canlı 360° 3B önizleme ("👁 3D Bak") + tüm özellik dökümü eklendi.
(function(){
'use strict';
if(window._WK119_INIT)return;
window._WK119_INIT=1;

// ---- 1. 48 Yeni Efsanevi / Nadir Triumph2 Eşyası (32 Farklı 3B Silah + 8 Gerçek 3B Zırh + 8 Gerçek 3B Kostüm) ----
const WK_WEAPONS=[
  // --- SAVAŞÇI & SURA TEK EL KILIÇLAR (10 farklı Triumph2 3B modeli) ---
  {id:'w119_ce_sw',   n:'Kristal Kartal Kılıcı',      cls:['war','sura'], sub:'sword', pk:'w_ce_sword',   lvl:35, tier:7, atk:[235,310], crit:9,  tl:160, rar:'Efsanevi', col:'#6ce6ff', d:'Buzul kristalinden dövülmüş, yüksek kritik vuruşlu efsanevi tek el kılıç.'},
  {id:'w119_dkc_sw',  n:'Karanlık Tarikat Kılıcı',    cls:['war','sura'], sub:'sword', pk:'w_dkc_sword',  lvl:45, tier:8, atk:[295,385], crit:11, tl:240, rar:'Efsanevi', col:'#c068ff', d:'Kadim tarikat rünleriyle mühürlenmiş, zırh delen karanlık kılıç.'},
  {id:'w119_ea_sw',   n:'Gök Zümrüt Kılıcı',          cls:['war','sura'], sub:'sword', pk:'w_ea_sword',   lvl:50, tier:8, atk:[325,420], crit:12, tl:290, rar:'Efsanevi', col:'#5cf096', d:'Ötüken zümrütleriyle işlenmiş hafif ve ölümcül savaş kılıcı.'},
  {id:'w119_yyp_sw',  n:'Yin-Yang Hayalet Kılıcı',    cls:['war','sura'], sub:'sword', pk:'w_yyp_sword',  lvl:55, tier:8, atk:[355,455], crit:13, tl:340, rar:'Destansı', col:'#7ef5d8', d:'Denge ve gölge gücünü birleştiren destansı hayalet kılıcı.'},
  {id:'w119_arc_sw',  n:'Arkan Rün Kılıcı',           cls:['war','sura'], sub:'sword', pk:'w_arc_sword',  lvl:60, tier:8, atk:[385,495], crit:14, tl:390, rar:'Destansı', col:'#80b8ff', d:'Saf arkan enerjisiyle parlayan kadim büyü-çelik kılıç.'},
  {id:'w119_ch25_sw', n:'Kuzey Ayazı Kılıcı',         cls:['war','sura'], sub:'sword', pk:'w_ch25_sword', lvl:62, tier:8, atk:[400,515], crit:14, tl:420, rar:'Destansı', col:'#a8ecff', d:'Ebedi buzullarda dövülmüş, düşmanı donduran ayaz kılıcı.'},
  {id:'w119_hw_sw',   n:'Kızıl Cehennem Kılıcı',      cls:['war','sura'], sub:'sword', pk:'w_hw_sword',   lvl:65, tier:8, atk:[420,540], crit:15, tl:460, rar:'Destansı', col:'#ff5a36', d:'Kızıl alevlerle yanan, her darbede yüksek hasar veren cehennem kılıcı.'},
  {id:'w119_hw25_sw', n:'Lanetli Kemik Kılıcı',       cls:['war','sura'], sub:'sword', pk:'w_hw25_sword', lvl:70, tier:8, atk:[455,585], crit:16, tl:530, rar:'Destansı', col:'#ff8844', d:'Karanlık lordların kadim kemik-çelik efsanevi kılıcı.'},
  {id:'w119_v26_sw',  n:'Kızıl Yakut Şövalye Kılıcı', cls:['war','sura'], sub:'sword', pk:'w_v26_sword',  lvl:72, tier:8, atk:[470,605], crit:17, tl:570, rar:'Destansı', col:'#ff6ea0', d:'Kraliyet yakutuyla işlenmiş zarif ve yıkıcı şövalye kılıcı.'},
  {id:'w119_rc_sw',   n:'İmparator Altın Kılıcı',     cls:['war','sura'], sub:'sword', pk:'w_rc_sword',   lvl:75, tier:8, atk:[490,630], crit:18, tl:620, rar:'Destansı', col:'#ffd966', d:'Hükümdarlara layık, oyunun en güçlü tek el efsanevi kılıcı.'},

  // --- SAVAŞÇI ÇİFT EL PALA / BALTALAR (7 farklı Triumph2 3B modeli) ---
  {id:'w119_ce_bg',   n:'Kristal Kartal Palası',      cls:['war'], sub:'big', pk:'w_ce_big',     lvl:35, tier:7, atk:[285,380], crit:8,  tl:175, rar:'Efsanevi', col:'#6ce6ff', d:'Geniş savurma alanına sahip dev kristal çift el pala.'},
  {id:'w119_dkc_bg',  n:'Karanlık Tarikat Palası',    cls:['war'], sub:'big', pk:'w_dkc_big',    lvl:45, tier:8, atk:[355,465], crit:10, tl:260, rar:'Efsanevi', col:'#c068ff', d:'Zırhları parçalayan ağır karanlık tarikat çift el kılıcı.'},
  {id:'w119_yyp_bg',  n:'Yin-Yang Ejder Palası',      cls:['war'], sub:'big', pk:'w_yyp_big',    lvl:55, tier:8, atk:[425,550], crit:12, tl:360, rar:'Destansı', col:'#7ef5d8', d:'İki elle savrulan, devasa hasarlı Yin-Yang ejder palası.'},
  {id:'w119_yyp_sc',  n:'Hayalet Ölüm Tırpanı',       cls:['war'], sub:'big', pk:'w_yyp_scythe', lvl:60, tier:8, atk:[465,605], crit:14, tl:420, rar:'Destansı', col:'#a088ff', d:'Efsanevi uzun saplı gölge tırpanı — toplu savaşların kralı.'},
  {id:'w119_arc_bg',  n:'Arkan Titan Büyük Kılıcı',   cls:['war'], sub:'big', pk:'w_arc_big',    lvl:65, tier:8, atk:[500,645], crit:15, tl:480, rar:'Destansı', col:'#80b8ff', d:'Devasa arkan rünlü çift el titan savaş kılıcı.'},
  {id:'w119_hw_bg',   n:'Kızıl Ejder Dev Palası',     cls:['war'], sub:'big', pk:'w_hw_big',     lvl:70, tier:8, atk:[530,685], crit:16, tl:540, rar:'Destansı', col:'#ff4e2a', d:'Kızıl Ejder ateşinde dövülmüş devasa yıkım palası.'},
  {id:'w119_rc_bg',   n:'Hakanın Efsanevi Palası',    cls:['war'], sub:'big', pk:'w_rc_big',     lvl:80, tier:8, atk:[610,780], crit:18, tl:650, rar:'Destansı', col:'#ffe070', d:'Savaşçı sınıfının zirvesi: durdurulamaz çift el imparator palası.'},

  // --- SURA BÜYÜLÜ KILIÇLAR (4 farklı Triumph2 3B modeli) ---
  {id:'w119_dkc_su',  n:'Tarikat Kara Büyü Kılıcı',   cls:['sura'], sub:'sword', pk:'w_dkc_sura', lvl:45, tier:8, atk:[280,365], matk:185, crit:11, tl:255, rar:'Efsanevi', col:'#c068ff', d:'Suralara özel karanlık büyü gücü yüksek efsanevi kılıç.'},
  {id:'w119_ea_su',   n:'Zümrüt Rün Baltası',         cls:['sura'], sub:'sword', pk:'w_ea_sura',  lvl:50, tier:8, atk:[320,415], matk:215, crit:12, tl:310, rar:'Efsanevi', col:'#5cf096', d:'Kadim rünlerle bezeli hızlı büyü-saldırı Sura silahı.'},
  {id:'w119_hw_su',   n:'Cehennem Ruhu Kılıcı',       cls:['sura'], sub:'sword', pk:'w_hw_sura',  lvl:60, tier:8, atk:[390,500], matk:260, crit:14, tl:430, rar:'Destansı', col:'#ff5a36', d:'Kızıl alev ve kara büyüyü birleştiren ölümcül Sura kılıcı.'},
  {id:'w119_arc_su',  n:'Arkan Büyü Lordu Kılıcı',    cls:['sura'], sub:'sword', pk:'w_arc_sura', lvl:70, tier:8, atk:[455,585], matk:320, crit:16, tl:550, rar:'Destansı', col:'#80b8ff', d:'Saf büyü enerjisiyle dövülmüş Sura ustalarının zirve kılıcı.'},

  // --- NİNJA HANÇERLER (8 farklı Triumph2 3B modeli) ---
  {id:'w119_ce_dg',   n:'Kristal Kartal Hançeri',     cls:['nin'], sub:'dagger', pk:'w_ce_dagger',   lvl:35, tier:7, atk:[215,285], crit:14, tl:160, rar:'Efsanevi', col:'#6ce6ff', d:'Yıldırım hızında vuran buz kristali Ninja hançeri.'},
  {id:'w119_dkc_dg',  n:'Karanlık Tarikat Hançeri',   cls:['nin'], sub:'dagger', pk:'w_dkc_dagger',  lvl:45, tier:8, atk:[275,360], crit:16, tl:245, rar:'Efsanevi', col:'#c068ff', d:'Gölgeden kritik vuran zehirli karanlık hançer.'},
  {id:'w119_yyp_dg',  n:'Yin-Yang Gölge Hançeri',     cls:['nin'], sub:'dagger', pk:'w_yyp_dagger',  lvl:55, tier:8, atk:[335,435], crit:18, tl:345, rar:'Destansı', col:'#7ef5d8', d:'Yüksek saldırı hızlı destansı Yin-Yang ikiz hançeri.'},
  {id:'w119_arc_dg',  n:'Arkan Kristal Hançeri',      cls:['nin'], sub:'dagger', pk:'w_arc_dagger',  lvl:60, tier:8, atk:[370,480], crit:19, tl:400, rar:'Destansı', col:'#80b8ff', d:'Büyülü arkan çeliğinden yapılma keskin suikast hançeri.'},
  {id:'w119_hw_dg',   n:'Kızıl Alev Hançeri',         cls:['nin'], sub:'dagger', pk:'w_hw_dagger',   lvl:65, tier:8, atk:[405,525], crit:20, tl:470, rar:'Destansı', col:'#ff5a36', d:'Alev izi bırakan yüksek kritikli suikastçı hançeri.'},
  {id:'w119_hw25_dg', n:'Gece Hayaleti Pençesi',      cls:['nin'], sub:'dagger', pk:'w_hw25_dagger', lvl:70, tier:8, atk:[440,570], crit:21, tl:540, rar:'Destansı', col:'#ff8844', d:'Karanlık gecelerde ölüm saçan kemik-pençe hançer.'},
  {id:'w119_v26_dg',  n:'Yakut Suikast Hançeri',      cls:['nin'], sub:'dagger', pk:'w_v26_dagger',  lvl:72, tier:8, atk:[455,590], crit:21, tl:575, rar:'Destansı', col:'#ff6ea0', d:'Kızıl yakut işlemeli, kusursuz dengeli hançer.'},
  {id:'w119_rc_dg',   n:'İmparator Gölge Hançeri',    cls:['nin'], sub:'dagger', pk:'w_rc_dagger',   lvl:75, tier:8, atk:[475,610], crit:22, tl:610, rar:'Destansı', col:'#ffd966', d:'Ninja sınıfının en ölümcül efsanevi imparator hançeri.'},

  // --- ŞAMAN YELPAZELER (8 farklı Triumph2 3B modeli) ---
  {id:'w119_ce_fn',   n:'Kristal Kartal Yelpazesi',   cls:['sham'], sub:'fan', pk:'w_ce_fan',   lvl:35, tier:7, atk:[205,275], matk:210, crit:10, tl:160, rar:'Efsanevi', col:'#6ce6ff', d:'Buzul rüzgârı çağıran yüksek büyü güçlü Şaman yelpazesi.'},
  {id:'w119_dkc_fn',  n:'Karanlık Tarikat Yelpazesi', cls:['sham'], sub:'fan', pk:'w_dkc_fan',  lvl:45, tier:8, atk:[265,345], matk:275, crit:12, tl:245, rar:'Efsanevi', col:'#c068ff', d:'Kadim büyüleri güçlendiren karanlık tarikat yelpazesi.'},
  {id:'w119_yyp_fn',  n:'Yin-Yang Ruh Yelpazesi',     cls:['sham'], sub:'fan', pk:'w_yyp_fan',  lvl:55, tier:8, atk:[325,420], matk:345, crit:14, tl:350, rar:'Destansı', col:'#7ef5d8', d:'Ruhani şimşek ve şifa gücünü katlayan destansı yelpaze.'},
  {id:'w119_arc_fn',  n:'Arkan Fırtına Yelpazesi',    cls:['sham'], sub:'fan', pk:'w_arc_fan',  lvl:60, tier:8, atk:[355,460], matk:385, crit:15, tl:410, rar:'Destansı', col:'#80b8ff', d:'Arkan rünleriyle bezeli yıldırım yelpazesi.'},
  {id:'w119_ch25_fn', n:'Kuzey Kar Yelpazesi',        cls:['sham'], sub:'fan', pk:'w_ch25_fan', lvl:62, tier:8, atk:[370,480], matk:400, crit:15, tl:435, rar:'Destansı', col:'#a8ecff', d:'Buz fırtınası koparan kristal tüylü Şaman yelpazesi.'},
  {id:'w119_hw_fn',   n:'Kızıl Ejder Yelpazesi',      cls:['sham'], sub:'fan', pk:'w_hw_fan',   lvl:65, tier:8, atk:[390,505], matk:420, crit:16, tl:480, rar:'Destansı', col:'#ff5a36', d:'Alev fırtınası koparan efsanevi Kızıl Ejder yelpazesi.'},
  {id:'w119_hw25_fn', n:'Karanlık Ruh Yelpazesi',     cls:['sham'], sub:'fan', pk:'w_hw25_fan', lvl:70, tier:8, atk:[425,545], matk:465, crit:17, tl:550, rar:'Destansı', col:'#ff8844', d:'Ölümsüz ruhların gücünü taşıyan nadir yelpaze.'},
  {id:'w119_rc_fn',   n:'Gök Tengri Yelpazesi',       cls:['sham'], sub:'fan', pk:'w_rc_fan',   lvl:75, tier:8, atk:[460,590], matk:510, crit:18, tl:620, rar:'Destansı', col:'#ffd966', d:'Şaman sınıfının zirvesi: Gök Tengri ışıklı destansı yelpaze.'}
];

const WK_ARMORS=[
  // --- EFSANEVİ ZIRHLAR (8 adet — HER BİRİ TRIUMPH2 KAYNAĞINDAN GERÇEK FARKLI 3B ZIRH MODELİ!) ---
  {id:'a119_boz',  n:'Kuzey Ayaz Muhafız Zırhı',   lvl:35, tier:7, def:165, hp:1800, tl:170, cat:'zirh',   rar:'Efsanevi', col:'#80d8ff', armKey:'snow',     d:'Kuzey dağlarının kürklü ayaz savaşçı zırhı — yüksek soğuk direnci.'},
  {id:'a119_ce',   n:'Gök Kanatlı Muhafız Zırhı',  lvl:40, tier:7, def:190, hp:2200, tl:210, cat:'zirh',   rar:'Efsanevi', col:'#6ce6ff', armKey:'easter23', d:'Altın ve gümüş işlemeli, hafif ve dayanıklı tören zırhı.'},
  {id:'a119_dkc',  n:'Kara Yılan Pullu Zırhı',     lvl:45, tier:8, def:215, hp:2600, tl:260, cat:'zirh',   rar:'Efsanevi', col:'#c068ff', armKey:'blksnake', d:'Kara yılan pullarıyla örülmüş, zehir ve büyü dirençli zırh.'},
  {id:'a119_ea',   n:'Şogun Samuray Zırhı',        lvl:50, tier:8, def:240, hp:3000, tl:310, cat:'zirh',   rar:'Efsanevi', col:'#ff9852', armKey:'samurai',  d:'Uzak Doğu şogunlarının çok katmanlı efsanevi samuray zırhı.'},
  {id:'a119_yyp',  n:'Karanlık Ruh Şövalye Zırhı', lvl:55, tier:8, def:265, hp:3500, tl:360, cat:'zirh',   rar:'Destansı', col:'#b87cff', armKey:'hallow22', d:'Dikenli gotik omuzluklu karanlık şövalye savaş zırhı.'},
  {id:'a119_buz',  n:'Gümüş Ejder Plaka Zırhı',    lvl:60, tier:8, def:295, hp:4100, tl:420, cat:'zirh',   rar:'Destansı', col:'#c8e6ff', armKey:'silver17', d:'Parlak gümüş çelikten dövülmüş ağır ejderha plaka zırhı.'},
  {id:'a119_hw',   n:'İmparator Pwahuang Zırhı',   lvl:65, tier:8, def:335, hp:4800, tl:510, cat:'zirh',   rar:'Destansı', col:'#ff5a36', armKey:'pwahuang', d:'Efsanevi Hwang İmparator zırhı — savaş meydanlarının hakimi.'},
  {id:'a119_rc',   n:'Hükümdar Kraliyet Zırhı',    lvl:75, tier:8, def:395, hp:6000, tl:640, cat:'zirh',   rar:'Destansı', col:'#ffd966', armKey:'lord',     d:'Oyunun zirvesi: altın işlemeli Hükümdar Lord plaka zırhı.'},

  // --- ÖZEL KOSTÜMLER (8 adet — HER BİRİ TRIUMPH2 KAYNAĞINDAN GERÇEK FARKLI 3B KOSTÜM MODELİ!) ---
  {id:'c119_han',  n:'Sultan Kağan Kaftanı',       lvl:1, tier:8, def:145, hp:2100, crit:8,  tl:220, cat:'kostum', rar:'Efsanevi', col:'#ffd26b', armKey:'ramadan20', d:'Görkemli nakışlı hükümdar kaftanı. 1. seviyeden itibaren kuşanılır!'},
  {id:'c119_kri',  n:'Asil Eskrim Şövalye Kostümü',lvl:1, tier:7, def:150, hp:2200, crit:9,  tl:240, cat:'kostum', rar:'Efsanevi', col:'#78c8ff', armKey:'fencing',   d:'Hızlı ve çevik düellocuların şık eskrimci savaş ceketi.'},
  {id:'c119_zum',  n:'Venedik Karnaval Kostümü',   lvl:1, tier:7, def:160, hp:2300, crit:10, tl:260, cat:'kostum', rar:'Efsanevi', col:'#56e896', armKey:'carnival',  d:'Süslü pelerinli ve gizemli karnaval ustası kostümü.'},
  {id:'c119_tar',  n:'Gölge İblis Kostümü',        lvl:1, tier:8, def:170, hp:2500, crit:10, tl:290, cat:'kostum', rar:'Efsanevi', col:'#b86bff', armKey:'hallow1',   d:'Karanlık gecelerden gelen ürkütücü iblis avcısı kostümü.'},
  {id:'c119_yyp',  n:'Kraliyet Frak Kostümü',      lvl:1, tier:8, def:185, hp:2800, crit:11, tl:350, cat:'kostum', rar:'Destansı', col:'#e8d8b0', armKey:'tailcoat',  d:'Saray soylularının altın düğmeli kraliyet frak kostümü.'},
  {id:'c119_gol',  n:'Gece Avcısı Kostümü',        lvl:1, tier:8, def:195, hp:3000, crit:13, tl:390, cat:'kostum', rar:'Destansı', col:'#9c7cff', armKey:'hallow2',   d:'Gölgelerde avlanan ustaların efsanevi gece avcısı zırhı.'},
  {id:'c119_kiz',  n:'Kızıl Kış Hükümdarı Kostümü',lvl:1, tier:8, def:215, hp:3400, crit:14, tl:450, cat:'kostum', rar:'Destansı', col:'#ff5838', armKey:'xmasred',   d:'Kızıl kadife ve beyaz kürklü kış hükümdarı savaş pelerini.'},
  {id:'c119_gok',  n:'Altın Hilal Han Kostümü',    lvl:1, tier:8, def:250, hp:4200, crit:15, tl:590, cat:'kostum', rar:'Destansı', col:'#ffe680', armKey:'ramadan23', d:'Ötüken\'in en nadir altın hilal kağanlık kostümü — devasa can ve kritik!'}
];

const WK_ALL=[...WK_WEAPONS,...WK_ARMORS];
const WK_MAP={};
WK_ALL.forEach(w=>WK_MAP[w.id]=w);
window.WK119={WEAPONS:WK_WEAPONS,ARMORS:WK_ARMORS,ALL:WK_ALL,MAP:WK_MAP};

// ---- 2. ITEMS Kaydı (gerçek 3B Triumph2 silah ve zırh/kostüm bağlantıları!) ----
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
      armKey:a.armKey
    };
  }
}

// ---- 2B. HER ZIRH & KOSTÜME TRIUMPH2 KAYNAĞINDAN CİNSİYETE (E/K) GÖRE GERÇEK FARKLI 3B MODEL ----
if(typeof kitArmor95==='function'){
  const _ka119=kitArmor95;
  kitArmor95=function(o){
    if(o&&o.arm&&WK_MAP[o.arm]&&WK_MAP[o.arm].armKey){
      const c=(o.cls||'war');
      const sex=(typeof hcParse==='function'&&o.lk)?hcParse(o.lk).sex:'m';
      const k=c+sex+'_'+WK_MAP[o.arm].armKey;
      if(typeof PACK98!=='undefined'&&PACK98[k])return k;
      const km=c+'m_'+WK_MAP[o.arm].armKey;
      if(typeof PACK98!=='undefined'&&PACK98[km])return km;
    }
    return _ka119.apply(this,arguments);
  };
}

// Triumph2 zırh/kostümlerinde eksik saç (ObaHair) veya yüz meshini karakterin kendi sınıf/cinsiyet başından otomatik bağla!
function wk119EnsureHeadHair(sc, baseKey, fallbackHead){
  if(!sc||typeof TK==='undefined'||!TK.src)return null;
  const baseSrc=TK.src[baseKey+'3']||TK.src[baseKey+'0']||TK.src[baseKey+'1']||TK.src[baseKey+'2'];
  if(!baseSrc||!baseSrc.scene)return sc.getObjectByName('ObaHair')||null;
  let hair=sc.getObjectByName('ObaHair');
  let hasFace=false;
  sc.traverse(x=>{if(x.isMesh&&/face/i.test(x.name||''))hasFace=true;});
  if(hair&&hasFace)return hair;
  const bind={};
  let headBone=fallbackHead||null;
  sc.traverse(n=>{
    if(n.isBone){
      bind[n.name]=n;
      if(!headBone&&/head$/i.test(n.name))headBone=n;
    }
  });
  let addedHair=hair;
  baseSrc.scene.traverse(n=>{
    if(!n.isSkinnedMesh)return;
    const nm=n.name||'';
    const isH=(nm==='ObaHair'||/hair/i.test(nm));
    const isF=(/face/i.test(nm)||(baseKey==='warm'&&nm==='Object05'));
    if((isH&&!addedHair)||(isF&&!hasFace)){
      const bones=n.skeleton.bones.map(b=>bind[b.name]||headBone||b);
      const mat=Array.isArray(n.material)?n.material.map(m=>m&&m.clone?m.clone():m):(n.material&&n.material.clone?n.material.clone():n.material);
      const x=new THREE.SkinnedMesh(n.geometry,mat);
      x.name=isH?'ObaHair':nm;
      x.bind(new THREE.Skeleton(bones,n.skeleton.boneInverses),n.bindMatrix);
      x.castShadow=true;x.receiveShadow=true;x.frustumCulled=false;
      sc.add(x);
      if(isH)addedHair=x;
      if(isF)hasFace=true;
    }
  });
  return addedHair;
}
window.wk119EnsureHeadHair=wk119EnsureHeadHair;

// Market / Envanter 3B zırh & kostüm ikonları için SkinnedMesh'i kafa+saç dahil eksiksiz statik 3B modele çevirir (asla boş küre / kırpılma olmaz!)
function wk119BakeArmorIcon(src, baseKey){
  const sc=SkeletonUtils.clone(src.scene);
  try{wk119EnsureHeadHair(sc, baseKey);}catch(_){}
  sc.updateMatrixWorld(true);
  const baked=new THREE.Group(), v=new THREE.Vector3();
  let L=null, Rr=null;
  sc.traverse(b=>{if(b.isBone){if(/LeftArm$/i.test(b.name))L=b;if(/RightArm$/i.test(b.name))Rr=b;}});
  sc.traverse(m=>{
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
  const root=new THREE.Group(), g=new THREE.Group();
  g.add(baked);
  if(L&&Rr){
    const a=L.getWorldPosition(new THREE.Vector3()), b=Rr.getWorldPosition(new THREE.Vector3());
    const h=b.sub(a);
    g.rotation.y=Math.PI-Math.atan2(-h.z,h.x)-0.38;
  }else{
    g.rotation.y=-0.38;
  }
  root.add(g);
  return root;
}
window.wk119BakeArmorIcon=wk119BakeArmorIcon;

// ---- 2C. GERÇEK 3B TRIUMPH2 MODEL İKONLARI (ico3Obj + otomatik 3B yükleme & tazeleme) ----
let _wk119RefT=0;
function wk119RefreshIcons(){
  clearTimeout(_wk119RefT);
  _wk119RefT=setTimeout(()=>{
    try{
      if(typeof iconCache!=='undefined'){
        for(const k of Array.from(iconCache.keys())){
          if(/^(w119_|a119_|c119_)/.test(k))iconCache.delete(k);
        }
      }
      if(typeof ICONTEX!=='undefined'){
        for(const k of Array.from(ICONTEX.keys())){
          if(/^(w119_|a119_|c119_)/.test(k))ICONTEX.delete(k);
        }
      }
      if(typeof MKA!=='undefined'){
        for(const k of Array.from(MKA.keys())){
          if(/^mk119_/.test(k))MKA.delete(k);
        }
      }
      if(typeof renderShop==='function'&&typeof isOpen==='function'&&isOpen('shop'))renderShop();
      if(typeof renderInv==='function'&&typeof isOpen==='function'&&isOpen('inv'))renderInv();
      const mg=document.getElementById('mkGrid');
      if(mg&&typeof PT!=='undefined'&&PT.open&&typeof mk3Cards==='function')mg.innerHTML=mk3Cards(PT.mtab||'tum');
    }catch(_){}
  },180);
}
window.wk119RefreshIcons=wk119RefreshIcons;

const _wk119Queued=new Set();
function wk119PreloadAssets(prioTab){
  if(typeof kitLoad95!=='function'||typeof PACK98==='undefined')return;
  const cls=(typeof P!=='undefined'&&P&&P.cls)||'war';
  const sex=(typeof P!=='undefined'&&P&&P.look&&typeof hcParse==='function'&&typeof hcLookStr==='function')?hcParse(hcLookStr(P.look)).sex:'m';
  const armKeys=WK_ARMORS.map(a=>cls+sex+'_'+a.armKey).filter(k=>PACK98[k]);
  const wpnKeys=[];
  for(const w of WK_WEAPONS)if(w.pk&&PACK98[w.pk]&&!wpnKeys.includes(w.pk))wpnKeys.push(w.pk);
  const ordered=prioTab==='silah'?[...wpnKeys,...armKeys]:[...armKeys,...wpnKeys];
  const todo=ordered.filter(k=>!_wk119Queued.has(k)&&!(typeof TK!=='undefined'&&TK.src[k])&&!(typeof TKW!=='undefined'&&TKW.src[k]));
  if(!todo.length)return;
  todo.forEach(k=>_wk119Queued.add(k));
  let idx=0;
  const next=()=>{
    if(idx>=todo.length)return;
    const batch=todo.slice(idx,idx+4);idx+=4;
    Promise.all(batch.map(k=>Promise.resolve(kitLoad95(k)).catch(()=>{}))).then(()=>{
      wk119RefreshIcons();
      setTimeout(next,60);
    });
  };
  next();
}

// Gerçek 3B ikon oluşturucu: her silah ve her zırh/kostüm kendi gerçek Triumph2 3B GLB'sini yükler ve fotoğraflar!
if(typeof ico3Obj==='function'){
  const _io119=ico3Obj;
  ico3Obj=function(d,plus){
    const obj=_io119.apply(this,arguments);
    try{
      if(d&&WK_MAP[d.id]){
        if(d.slot==='weapon'&&WK_MAP[d.id].pk&&typeof TKW!=='undefined'&&!TKW.src[WK_MAP[d.id].pk]&&typeof kitLoad95==='function'){
          kitLoad95(WK_MAP[d.id].pk).then(()=>wk119RefreshIcons());
        }
        if(d.slot==='armor'&&typeof kitArmor95==='function'&&typeof kitLoad95==='function'){
          const c=(typeof P!=='undefined'&&P&&P.cls)||'war';
          const ak=kitArmor95({cls:c,arm:d.id,lk:typeof hcLookStr==='function'&&P?hcLookStr(P.look||{}):''});
          if(ak&&typeof TK!=='undefined'&&!TK.src[ak])kitLoad95(ak).then(()=>wk119RefreshIcons());
        }
      }
    }catch(_){}
    return obj;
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
    if(t==='silah'||t==='zirh'||t==='kostum'||t==='tum')wk119PreloadAssets(t);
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
      wk119PreloadAssets();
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
