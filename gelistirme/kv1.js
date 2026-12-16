// ================= KV1 v10.70: Ötüken Kılavuzu =================
// 1) Kılavuz penceresi: soldaki bölümlerden seçilir (Başlangıç, Hareket ve Kamera, Savaş ve Beceriler, Eşyalar ve Yükseltme,
//    Görevler, Dünya ve Bölgeler, Ticaret, Pazar ve Market, Grup ve Klan, Kısayollar). Alt menüdeki "?" düğmesinden,
//    ana menüdeki "Nasıl Oynanır"dan ve klavyede "/" ile açılır.
// 2) Başlangıç turu: yeni karakterle oyuna girince ekranın altında adım adım rehber çıkar; her adım ilgili hareket
//    yapılınca (yürü, kamerayı çevir, saldır, iksir iç, çanta/beceri/harita aç, NPC ile konuş) kendiliğinden geçer.
//    İlgili düğme parlayan halkayla gösterilir. "Turu atla" ile kapatılır, kılavuzdan yeniden başlatılabilir.
const KV={sec:'bas',tur:null};
const KV_K=(k)=>`<kbd class="kvk">${k}</kbd>`;
const KV_SEC=[
 ['bas','Başlangıç','<path d="M12 2.8l2.6 5.6 6.1.7-4.5 4.2 1.2 6-5.4-3-5.4 3 1.2-6-4.5-4.2 6.1-.7z"/>',
  `<h3>Ötüken'e hoş geldin</h3><p>Erlik Han'ın kara taşları bozkıra yağdı. Sen Bozkurt soyundan bir Alp'sin: köyleri koru, canavarları temizle, metin taşlarını kır ve güçlenerek Ötüken'in derinliklerine ilerle.</p>
   <div class="kvg"><div><b>1 · Sınıfını tanı</b><span>Savaşçı yakın dövüşte dayanıklı, Ninja hızlı ve kritik vuruşlu, Sura büyülü kılıç ustası, Şaman iyileştirici ve büyücü.</span></div>
   <div><b>2 · İlk görev</b><span>Köy Muhafızı ile konuş (${KV_K('F')}). Sağdaki görev listesi sıradaki adımı gösterir.</span></div>
   <div><b>3 · Statü puanları</b><span>Her seviyede 3 statü ve 1 beceri puanı kazanırsın. Karakter (${KV_K('C')}) ve Beceriler (${KV_K('K')}) pencerelerinden dağıt.</span></div>
   <div><b>4 · Kaydın güvende</b><span>İlerlemen hesabına ve buluta kaydedilir; çıkış yapıp istediğin cihazdan devam edebilirsin.</span></div></div>`],
 ['har','Hareket ve Kamera','<path d="M12 2.5l3 3.6h-2v4.4h4.4v-2l3.6 3-3.6 3v-2H13v4.4h2l-3 3.6-3-3.6h2V13H6.6v2L3 12l3.6-3v2H11V6.1H9z"/>',
  `<h3>Hareket</h3><p>Yere <b>sol tıkla</b> yürü; basılı tutarsan fareyi izlersin. ${KV_K('W')}${KV_K('A')}${KV_K('S')}${KV_K('D')} ya da ok tuşları da çalışır.</p>
   <h3>Kamera</h3><p><b>Sağ tuşla sürükle</b>: kamerayı döndür. <b>Tekerlek</b>: yakınlaş / uzaklaş. ${KV_K(',')} ${KV_K('.')} çevirir, ${KV_K('Home')} kamerayı sıfırlar.</p>
   <h3>Binek</h3><p>${KV_K('H')} ile bineğine bin ya da in. Binekte çok daha hızlı gidersin; Market'ten yeni binekler alınabilir.</p>`],
 ['sav','Savaş ve Beceriler','<path d="M4 20L15 9m0 0l2-5 3 3-5 2M6.5 14.5l3 3M3.5 20.5l2-2"/>',
  `<h3>Saldırı</h3><p>Bir yaratığa <b>tıkla</b>: karakterin yaklaşıp kendiliğinden vurur. ${KV_K('Boşluk')} en yakındakine saldırır.</p>
   <h3>Beceriler</h3><p>${KV_K('1')}–${KV_K('4')} becerileri kullanır. Her becerinin SP bedeli ve bekleme süresi vardır; yuvadaki sayaç bitince yuva parlar. Becerileri ${KV_K('K')} penceresinde güçlendir.</p>
   <h3>İksirler</h3><p>${KV_K('Q')} kırmızı (can), ${KV_K('E')} mavi (SP). ${KV_K('F1')}–${KV_K('F4')} hızlı yuvalarına çantadan iksir ya da güçlendirme sürükle.</p>
   <h3>Metin taşları ve patronlar</h3><p>Haritada parlayan <b>metin taşları</b> kırılınca etrafına yaratık çağırır ve değerli ganimet düşürür. Patronlar için grup kurmak iyi fikirdir.</p>
   <div class="kvnot">Canın %30'un altına inince can çubuğu kırmızı yanıp söner: hemen ${KV_K('Q')}.</div>`],
 ['esy','Eşyalar ve Yükseltme','<path d="M5 8.5h14l-1.3 11.7H6.3zM8.5 8.5V7a3.5 3.5 0 0 1 7 0v1.5"/>',
  `<h3>Çanta ve ekipman</h3><p>${KV_K('I')} çantayı açar. Eşyayı karakterin üzerine sürükle ya da sağ tıkla → <b>Kuşan</b>. Eşya kartında kuşandığınla karşılaştırma görünür. Yerdeki ganimeti ${KV_K('Z')} ile topla.</p>
   <h3>Nadirlik</h3><p>Sıradan → <span style="color:#7fc8ff">Nadir</span> → <span style="color:#c48cff">Destansı</span> → <span style="color:#ffb44a">Efsanevi</span>. Nadirlik yükseldikçe efsun satırı artar.</p>
   <h3>Demirci ve +yükseltme</h3><p>Köydeki <b>Demirci</b> eşyanı +1'den +9'a kadar yükseltir. +4'ten sonra malzeme ister, +6'dan sonra şans vardır; <b>Kutsama Kağıdı</b> eşyanın kırılmasını önler. Yükseltilmiş ekipman parlar.</p>
   <h3>Efsun</h3><p>Efsun kağıtları eşyaya rastgele güç satırları ekler.</p>`],
 ['gor','Görevler','<path d="M7 4h11v13a3 3 0 0 1-3 3H6a2 2 0 0 1-2-2v-1h3zM10 9h5M10 12.5h5"/>',
  `<h3>Görevler</h3><p>Başında <b>!</b> olan NPC'lerde görev vardır. ${KV_K('F')} ile konuş. Görev listesi ${KV_K('J')}; ekranın sağındaki iz sürücü sıradaki adımı gösterir.</p>
   <h3>Günlük ödüller ve etkinlikler</h3><p>Her gün girişte ödül alırsın. Üst şeritteki etkinlikler (Kurgan Avı, Göktürk Yürüyüşü...) belirli sürelerde tecrübe ve ganimeti artırır; takvim simgesinden sıradakileri gör.</p>`],
 ['dun','Dünya ve Bölgeler','<path d="M3.5 6.5L9 4.5l6 2 5.5-2v13l-5.5 2-6-2-5.5 2zM9 4.5v13M15 6.5v13"/>',
  `<h3>Harita</h3><p>${KV_K('M')} büyük haritayı açar: bölgeler, seviye aralıkları, patronlar, metinler ve zindanlar işaretlidir.</p>
   <h3>Bölgeler</h3><p>Yongan Köyü güvenli bölgedir. Çevresindeki halkalar giderek zorlaşır: <b>Bambu Ormanı</b> (Sv. 1–10), <b>Derin Orman</b> (10–22), <b>Kızıl Vadi</b> (25–38), <b>Buzul Dağları</b> (40+) ve dış halkadaki uzak diyarlar.</p>
   <h3>Işınlayıcı ve kanallar</h3><p>Köydeki <b>Işınlayıcı</b> seni açtığın bölgelere götürür. Oyuna girerken kanal seçersin (CH1–CH4); yalnızca aynı kanaldaki oyuncuları görürsün.</p>
   <h3>Bölümler: ayrı haritalar</h3><p>Ötüken beş ayrı, kocaman haritadan oluşur: <b>Yongan Vadisi</b> (Sv. 1–15), <b>Derin Orman</b> (15–25), <b>Kızıl Vadi</b> (25–40), <b>Buzul Dağları</b> (40–55) ve <b>Uzak Diyarlar</b> (55+). Her haritanın ortasında kasabası, kenarlarında geçilmez dağlar vardır; kasabadan uzaklaştıkça canavarlar zorlaşır.</p>
   <p>Haritalar arasında kasabadaki <b>Bölüm Kapısı</b>'ndan geçilir (${KV_K('F')}): yükleme ekranından sonra yeni haritada kapının önünde belirirsin. Yeni bir haritayı açmak için gereken seviyeye ulaş, bulunduğun haritada yeterince canavar yen ve metin taşı kır.</p>
   <div class="kvnot">Haritada (${KV_K('M')}) <b>Bölümler</b> düğmesiyle her bölüme göz at: bölgeleri, canlıları ve şartlardaki ilerlemen.</div>`],
 ['tic','Ticaret, Pazar ve Market','<path d="M4 9.5l1.6-4.5h12.8L20 9.5M4 9.5h16M4 9.5v10h16v-10M9 19.5v-5h6v5"/>',
  `<h3>Tüccarlar</h3><p>Bakkal ve tüccarlar iksir ve malzeme satar, ganimetini alır.</p>
   <h3>Pazar tezgâhı</h3><p>Kendi tezgâhını kur, eşyalarını fiyatla; tezgâh <b>24 saat</b> açık kalır, sen oyunda olmasan da satış sürer. Kazancını tezgâhtan topla.</p>
   <h3>Market</h3><p>Üstteki <b>Market</b>'ten Ötüken TL ile binek, paket, isim çerçevesi ve kolaylıklar alınır.</p>`],
 ['top','Grup ve Klan','<circle cx="8.5" cy="8" r="3"/><circle cx="16.5" cy="9" r="2.5"/><path d="M3 19.5c.4-3.6 2.6-5.6 5.5-5.6s5.1 2 5.5 5.6M14.5 14.2c3.3-.6 5.6 1.2 6 4.6"/>',
  `<h3>Topluluk</h3><p>${KV_K('O')} topluluk penceresi: çevrimiçi oyuncular, arkadaşlar, grup ve klan. Bir oyuncuya tıklayarak profiline bakabilir, grup daveti ya da düello teklifi gönderebilirsin.</p>
   <h3>Sohbet</h3><p>${KV_K('Enter')} sohbeti açar; Dünya, Klan ve Grup kanalları arasında seçim yapılır.</p>`],
 ['kis','Kısayollar','<rect x="3" y="6" width="18" height="12" rx="2"/><path d="M7 10h.01M11 10h.01M15 10h.01M7 14h10"/>',
  `<div class="kvtab">${[['Saldır','Boşluk'],['Beceriler','1 – 4'],['Kırmızı / mavi iksir','Q / E'],['Hızlı yuvalar','F1 – F4'],['Çanta','I'],['Karakter','C'],['Beceriler penceresi','K'],['Görevler','J'],['Harita','M'],['Binek','H'],['Topla','Z'],['NPC ile konuş','F'],['Topluluk','O'],['Sohbet','Enter'],['Kılavuz','/'],['Menü / kapat','Esc']].map(([a,b])=>`<div><span>${a}</span>${b.split(' / ').map(KV_K).join(' ')}</div>`).join('')}</div>`]];

{const st=document.createElement('style');st.textContent=`
#kvW{position:fixed;inset:0;z-index:9000;display:none;place-items:center;background:#000a;backdrop-filter:blur(3px)}
#kvW.on{display:grid}
#kvW .kvb{width:min(980px,94vw);height:min(640px,88vh);display:grid;grid-template-columns:230px 1fr;grid-template-rows:auto 1fr;border-radius:12px;overflow:hidden;
  background:linear-gradient(180deg,#1d150e,#0c0906);border:1px solid #c99d58;box-shadow:0 0 0 1px #000,0 0 0 4px #2a1d10,0 30px 80px #000e;color:#eadcbc;font:500 14.5px/1.55 'Alegreya Sans',sans-serif}
#kvW header{grid-column:1/3;display:flex;align-items:center;gap:12px;padding:12px 16px;border-bottom:1px solid #5a4226;background:linear-gradient(180deg,#2a1e12,#150f09)}
#kvW header b{font:700 20px 'Cinzel',serif;letter-spacing:.08em;background:linear-gradient(180deg,#fff,#ffe1a0 50%,#c8923e);-webkit-background-clip:text;background-clip:text;-webkit-text-fill-color:transparent}
#kvW header small{color:#b9a47e;flex:1}
#kvW header button{border:1px solid #8a6a3a;background:#1a120b;color:#f2dca8;border-radius:8px;padding:6px 12px;font:700 12.5px 'Alegreya Sans';cursor:pointer}
#kvW header .x{font-size:20px;padding:2px 10px}
#kvW nav{padding:10px;border-right:1px solid #3d2c19;overflow:auto;background:linear-gradient(180deg,#120d08,#0b0806)}
#kvW nav button{display:flex;align-items:center;gap:10px;width:100%;padding:9px 10px;margin-bottom:4px;border-radius:8px;border:1px solid transparent;background:none;color:#d8c8a4;font:600 14px 'Alegreya Sans';cursor:pointer;text-align:left}
#kvW nav button svg{width:20px;height:20px;flex:none;fill:none;stroke:#d8aa5c;stroke-width:1.7;stroke-linecap:round;stroke-linejoin:round}
#kvW nav button:hover{background:#ffffff08;border-color:#5a4226}
#kvW nav button.on{background:linear-gradient(90deg,#5a2412,#2a1208);border-color:#d8aa5c;color:#fff1cc}
#kvW article{padding:18px 26px;overflow:auto}
#kvW article h3{margin:14px 0 4px;font:700 17px 'Cinzel',serif;color:#ffd98a;letter-spacing:.03em}
#kvW article h3:first-child{margin-top:0}
#kvW article p{margin:0 0 6px}
#kvW .kvk{display:inline-block;min-width:22px;padding:1px 7px;margin:0 1px;border-radius:5px;background:linear-gradient(180deg,#3a2c1e,#1a130c);border:1px solid #9a7444;box-shadow:0 2px 0 #000,inset 0 1px 0 #ffe8b02e;font:700 12px 'Alegreya Sans';color:#ffe9b8;text-align:center}
#kvW .kvg{display:grid;grid-template-columns:1fr 1fr;gap:10px;margin-top:12px}
#kvW .kvg div{padding:12px 14px;border-radius:10px;background:linear-gradient(180deg,#22180f,#140e09);border:1px solid #4d3920}
#kvW .kvg b{display:block;color:#ffd98a;font:700 15px 'Cinzel',serif;margin-bottom:3px}
#kvW .kvnot{margin-top:12px;padding:10px 14px;border-radius:9px;border:1px solid #2e6a54;background:#0f2a22aa;color:#bfeedd}
#kvW .kvtab{display:grid;grid-template-columns:1fr 1fr;gap:6px 22px}
#kvW .kvtab div{display:flex;justify-content:space-between;align-items:center;padding:6px 10px;border-radius:7px;background:#ffffff06;border:1px solid #3a2b19}
/* başlangıç turu */
#kvTur{position:fixed;left:50%;bottom:150px;transform:translateX(-50%);z-index:8000;width:min(520px,92vw);padding:14px 16px 12px;border-radius:12px;
  background:linear-gradient(180deg,#22170cf4,#0e0a06f6);border:1px solid #d8aa5c;box-shadow:0 0 0 1px #000,0 14px 40px #000d,0 0 30px #ffb45a22;color:#eadcbc;font:500 14.5px/1.5 'Alegreya Sans',sans-serif;animation:kvIn .35s ease-out}
@keyframes kvIn{from{opacity:0;transform:translate(-50%,14px)}}
#kvTur .kvh{display:flex;align-items:center;gap:10px;margin-bottom:4px}
#kvTur .kvn{width:28px;height:28px;flex:none;border-radius:50%;display:grid;place-items:center;font:700 13px 'Cinzel',serif;color:#1a0e04;background:radial-gradient(circle at 40% 30%,#fff2c4,#e0a840 60%,#8c5a16)}
#kvTur .kvh b{font:700 16px 'Cinzel',serif;color:#ffd98a;letter-spacing:.03em;flex:1}
#kvTur .kvd{display:flex;gap:5px;margin-top:10px;align-items:center}
#kvTur .kvd i{width:8px;height:8px;border-radius:50%;background:#4d3920}
#kvTur .kvd i.on{background:#ffd98a;box-shadow:0 0 6px #ffc65a}
#kvTur .kvd i.ok{background:#8fdc8a}
#kvTur .kvd span{flex:1}
#kvTur button{border:1px solid #8a6a3a;background:#1a120b;color:#f2dca8;border-radius:8px;padding:5px 12px;font:700 12.5px 'Alegreya Sans';cursor:pointer}
#kvTur button.pri{background:linear-gradient(180deg,#c0843a,#6a3e12);border-color:#ffd98a;color:#fff6dc}
#kvTur .kvok{color:#8fdc8a;font-weight:700}
#kvRing{position:fixed;z-index:7999;pointer-events:none;border-radius:12px;border:2px solid #ffd98a;box-shadow:0 0 0 4px #ffd98a33,0 0 24px #ffc65a;animation:kvRing 1.1s ease-in-out infinite;display:none}
@keyframes kvRing{50%{box-shadow:0 0 0 9px #ffd98a11,0 0 34px #ffc65a}}
`;document.head.appendChild(st);}

function kvAc(sec){let w=document.getElementById('kvW');if(!w){w=document.createElement('div');w.id='kvW';
    w.innerHTML=`<div class="kvb" role="dialog" aria-label="Ötüken Kılavuzu"><header><b>Ötüken Kılavuzu</b><small>Oyunu tanı: kontroller, savaş, eşyalar ve dünya</small><button data-kv="tur">Başlangıç turunu başlat</button><button class="x" data-kv="x" aria-label="Kapat">×</button></header><nav></nav><article></article></div>`;
    document.body.appendChild(w);
    w.addEventListener('click',e=>{if(e.target===w){kvKapat();return;}const b=e.target.closest('[data-kv],[data-kvs]');if(!b)return;
      if(b.dataset.kvs){KV.sec=b.dataset.kvs;kvCiz();return;}if(b.dataset.kv==='x')kvKapat();else if(b.dataset.kv==='tur'){kvKapat();kvTurBasla(true);}});}
  if(sec)KV.sec=sec;kvCiz();w.classList.add('on');}
function kvCiz(){const w=document.getElementById('kvW');if(!w)return;
  w.querySelector('nav').innerHTML=KV_SEC.map(([k,t,ic])=>`<button data-kvs="${k}" class="${k===KV.sec?'on':''}"><svg viewBox="0 0 24 24">${ic}</svg>${t}</button>`).join('');
  const s=KV_SEC.find(x=>x[0]===KV.sec)||KV_SEC[0];const a=w.querySelector('article');a.innerHTML=s[3];a.scrollTop=0;}
function kvKapat(){const w=document.getElementById('kvW');if(w)w.classList.remove('on');}
// "?" düğmesi, ana menüdeki "Nasıl Oynanır" ve "/" kılavuzu açar
document.addEventListener('click',e=>{const b=e.target.closest('[data-act="help"],[data-menu="help"]');if(!b)return;if(document.documentElement.classList.contains('mob')&&b.closest('#mbTop'))return;e.preventDefault();e.stopImmediatePropagation();kvAc();},true);
addEventListener('keydown',e=>{const w=document.getElementById('kvW');if(e.code==='Escape'&&w&&w.classList.contains('on')){e.preventDefault();e.stopImmediatePropagation();kvKapat();return;}
  if(e.code==='Slash'&&!(document.activeElement&&/INPUT|TEXTAREA/.test(document.activeElement.tagName))){e.preventDefault();e.stopImmediatePropagation();if(w&&w.classList.contains('on'))kvKapat();else kvAc();}},true);

// ---------- başlangıç turu ----------
const KV_TUR=[
 {t:'Yürü',d:`Yere sol tıkla ya da ${KV_K('W')}${KV_K('A')}${KV_K('S')}${KV_K('D')} ile birkaç adım yürü.`,ok:s=>P&&Math.hypot(P.x-s.x,P.y-s.y)>3*T},
 {t:'Kamerayı çevir',d:`<b>Sağ tuşu basılı tutup sürükle</b> ya da tekerlekle yakınlaş.`,ok:s=>Math.abs((CAMS.yawT||0)-s.yaw)>.25||Math.abs(CFG.zoom-s.zoom)>.08},
 {t:'Çantana bak',d:`${KV_K('I')} ile çantanı aç. Eşyaları buradan kuşanırsın.`,el:'[data-open="inv"]',ok:()=>kvAcik('p-inv')},
 {t:'Becerilerin',d:`${KV_K('K')} ile beceri penceresini aç; beceri puanlarını buradan dağıtırsın.`,el:'[data-open="skill"]',ok:()=>kvAcik('p-skill')},
 {t:'İlk saldırı',d:`Bir yaratığa tıkla ya da ${KV_K('Boşluk')}'a bas. Beceriler ${KV_K('1')}–${KV_K('4')} tuşlarında.`,el:'#hotbar',ok:s=>P&&(P.exp!==s.exp||P.lvl!==s.lvl)},
 {t:'İksir iç',d:`Can azalınca ${KV_K('Q')} kırmızı iksiri içer. Bir kez dene.`,el:'[data-hot="red"]',ok:s=>KV.q>s.q},
 {t:'Haritayı aç',d:`${KV_K('M')} ile büyük haritaya bak: bölgeler ve seviyeleri orada.`,el:'[data-act="map"]',ok:()=>typeof MP2!=='undefined'&&!!MP2.open},
 {t:'Görev al',d:`Başında <b>!</b> olan bir NPC'nin yanına git ve ${KV_K('F')} ile konuş.`,ok:()=>kvAcik('p-npc')},
 {t:'Hazırsın!',d:`Kılavuzu her zaman alt menüdeki <b>?</b> simgesinden ya da ${KV_K('/')} ile açabilirsin. İyi avlar, Alp!`,son:1}];
function kvAcik(id){const e=document.getElementById(id);return !!(e&&!e.hidden);}
addEventListener('keydown',e=>{if(e.code==='KeyQ')KV.q=(KV.q||0)+1;},true);
document.addEventListener('pointerdown',e=>{if(e.target.closest&&e.target.closest('[data-hot="red"]'))KV.q=(KV.q||0)+1;},true);
function kvTurAnahtar(){try{return 'kvTur:'+(P&&P.name||'?');}catch(e){return 'kvTur:?';}}
function kvTurBasla(zorla){if(typeof state==='undefined'||state!=='play'||!P)return;try{if(!zorla&&localStorage.getItem(kvTurAnahtar()))return;}catch(e){}
  KV.tur={i:0,s:kvDurum(),bitti:0};kvTurCiz();}
function kvDurum(){return {x:P.x,y:P.y,yaw:CAMS.yawT||0,zoom:CFG.zoom,exp:P.exp,lvl:P.lvl,q:KV.q||0};}
function kvTurCiz(){let el=document.getElementById('kvTur');const T0=KV.tur;if(!T0){if(el)el.remove();kvHalka(null);return;}
  if(!el){el=document.createElement('div');el.id='kvTur';document.body.appendChild(el);
    el.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;if(b.dataset.k==='atla'){kvTurBit();}else if(b.dataset.k==='ileri'){kvTurIleri();}else if(b.dataset.k==='kil'){kvAc();}});}
  const s=KV_TUR[T0.i];el.innerHTML=`<div class="kvh"><span class="kvn">${T0.i+1}</span><b>${s.t}</b>${T0.bitti?'<span class="kvok">✓ Tamam</span>':''}</div><div>${s.d}</div>
    <div class="kvd">${KV_TUR.map((x,i)=>`<i class="${i<T0.i?'ok':i===T0.i?'on':''}"></i>`).join('')}<span></span>
    ${s.son?'<button data-k="kil">Kılavuzu aç</button><button class="pri" data-k="atla">Bitir</button>':`<button data-k="atla">Turu atla</button><button class="pri" data-k="ileri">${T0.bitti?'Sonraki':'Geç'}</button>`}</div>`;
  kvHalka(s.el||null);}
function kvTurIleri(){const T0=KV.tur;if(!T0)return;T0.i++;T0.bitti=0;T0.s=kvDurum();if(T0.i>=KV_TUR.length){kvTurBit();return;}kvTurCiz();}
function kvTurBit(){try{localStorage.setItem(kvTurAnahtar(),'1');}catch(e){}KV.tur=null;kvTurCiz();}
function kvHalka(sel){let r=document.getElementById('kvRing');if(!sel){if(r)r.style.display='none';KV.halka=null;return;}if(!r){r=document.createElement('div');r.id='kvRing';document.body.appendChild(r);}KV.halka=sel;kvHalkaYer();}
function kvHalkaYer(){const r=document.getElementById('kvRing');if(!r||!KV.halka)return;const e=document.querySelector(KV.halka);if(!e||!e.offsetParent){r.style.display='none';return;}
  const b=e.getBoundingClientRect();r.style.display='block';r.style.left=(b.left-5)+'px';r.style.top=(b.top-5)+'px';r.style.width=(b.width+10)+'px';r.style.height=(b.height+10)+'px';}
setInterval(()=>{try{if(typeof state==='undefined'||state!=='play'||!P){if(KV.tur){const el=document.getElementById('kvTur');if(el)el.style.display='none';kvHalka(null);}return;}
  const el=document.getElementById('kvTur');if(el)el.style.display='';
  if(!KV.tur){// yeni karakter: oyuna girişten 4 sn sonra tur kendiliğinden başlar
    if(!KV.bekle){KV.bekle=performance.now();}if(performance.now()-KV.bekle>4000&&P.lvl<=3&&!KV.denendi){KV.denendi=1;kvTurBasla(false);}return;}
  const T0=KV.tur,s=KV_TUR[T0.i];if(KV.halka)kvHalkaYer();
  if(!T0.bitti&&s.ok&&s.ok(T0.s)){T0.bitti=1;kvTurCiz();try{AU.play('quest');}catch(e){}setTimeout(()=>{if(KV.tur===T0&&T0.bitti)kvTurIleri();},1400);}}catch(e){}},300);
