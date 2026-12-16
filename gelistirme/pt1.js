// ================= PT1 v10.14: Ötüken Portalı — web sitesi görünümü, sıralama, etkinlik takvimi, rehber, Ötüken TL ve Market =================
// P tuşu ya da üstteki "Portal" düğmesi açar. Sekmeler: Ana Sayfa · Sıralama · Etkinlikler · Rehber · Market · TL Yükle.
// Sıralama verisi oyunun sunucusundaki oyuncu listesinden (SOC.players: ad, sınıf, seviye, klan) ve klan listesinden gelir.
// Ötüken TL: oyunun nakit para birimi. Market eşyaları TL ile alınır. Gerçek para ile TL yükleme ödeme altyapısı (iyzico/PayTR vb.)
// bağlanınca açılacak; o zamana kadar TL yalnızca günlük girişte (5 TL) ve etkinliklerde kazanılır, ödeme alınmaz.
const PT={tab:'home',mtab:'one',open:false};
const TL_PKG=[[100,0,'100,00'],[250,10,'250,00'],[500,40,'500,00'],[1000,120,'1.000,00'],[2500,400,'2.500,00'],[5000,1000,'5.000,00']];
const MK=[
 {id:'pk_start',c:'paket',n:'Başlangıç Paketi',tl:49,tags:['Yeni Maceracı','Tam Set'],items:[['s_bless',3],['e_change',5],['p_red_l',50],['p_blue_m',50],['x_dg_atk',2]],d:'Yongan\'dan hızla yükselmek isteyen Alpler için: 3 Kutsama Kağıdı, 5 Nesne Efsunu, 100 iksir ve 2 Saldırı Eliksiri bir arada.',hot:1},
 {id:'pk_smith',c:'paket',n:'Demirci Paketi',tl:99,tags:['+9 Yolu','Kırılma Korumalı'],items:[['s_bless',10],['s_manual',10]],d:'Eşyalarını güvenle +9\'a taşımak için 10 Kutsama Kağıdı (kırılmayı önler) ve 10 Demirci El Kitabı (+%10 başarı şansı).',hot:1},
 {id:'pk_war',c:'paket',n:'Savaş Paketi',tl:79,tags:['Boss & Zindan','4\'lü Eliksir'],items:[['x_dg_atk',5],['x_dg_def',5],['x_dg_life',5],['x_crit',5]],d:'Zorlu zindan ve patron savaşları için tam güç seti: Saldırı +%15, Savunma +%25, Max. HP +%15 ve Kritik +%10 eliksirleri.',hot:0},
 {id:'pk_efsun',c:'paket',n:'Usta Efsuncu Paketi',tl:129,tags:['5 Çeşit Efsun','Ekonomik'],items:[['e_change',15],['e_add',8],['e_kutsama',3],['e_rare',2],['e_kilit',2]],d:'Sıfırdan kusursuz eşya dizmek için: 15 Nesne Efsunu, 8 Takviye, 3 Kutsama Küresi (5. yuva), 2 Ejderha Efsunu ve 2 Mühürlü Efsun.',hot:1},
 {id:'pk_efs_war',c:'paket',n:'Savaşçı & Avcı Efsun Seti',tl:149,tags:['PvP + PvM','Yüksek Değer'],items:[['e_savas',3],['e_avci',3],['e_yukselt',2],['e_kutsama',2]],d:'Hem düelloda hem Metin/Boss avında fark yarat: 3 Savaşçı, 3 Avcı & Metin, 2 Yükseltme Kağıdı ve 2 Kutsama Küresi.',hot:0},
 {id:'pk_efs_tengri',c:'paket',n:'Gök Tengri Efsun Sandığı',tl:229,tags:['Efsanevi','%80–%100'],items:[['e_gokturk',2],['e_yukselt',3],['e_kilit',3],['e_kutsama',3],['e_sil',2]],d:'Zirvedeki savaşçıların tercihi: 2 Gök Tengri Mührü, 3 Yükseltme, 3 Mühürlü Efsun, 3 Kutsama Küresi ve 2 Arındırma Kağıdı.'},
 // ---- Efsun Kağıtları (12 çeşit)
 {id:'m_echange',c:'efsun',n:'Nesne Efsunu ×10',tl:29,tags:['Tam Yenileme','Sürükle-Bırak'],items:[['e_change',10]],d:'Seçtiğin silah, zırh veya takının mevcut tüm efsunlarını rastgele yeniden dağıtır. Çantadan eşyanın üstüne sürükleyerek anında kullan.',hot:1},
 {id:'m_echange25',c:'efsun',n:'Nesne Efsunu ×25',tl:59,tags:['%20 Avantaj','Toplu Paket'],items:[['e_change',25]],d:'Mükemmel efsun kombinasyonunu arayanlar için avantajlı 25\'li paket. Eşyalarını istediğin gibi yeniden efsunla.'},
 {id:'m_eadd',c:'efsun',n:'Nesne Takviyesi ×5',tl:25,tags:['1–4. Efsun','Yeni Satır'],items:[['e_add',5]],d:'Eşyaya yepyeni bir efsun satırı ekler (4 efsuna kadar). Boş veya az efsunlu eşyaları doldurmanın en hızlı yolu.'},
 {id:'m_ekutsama',c:'efsun',n:'Kutsama Küresi ×3',tl:49,tags:['5. Efsun Yuvası','Güçlü Değer'],items:[['e_kutsama',3]],d:'Eşyaya güçlü aralıktan yeni bir efsun ekler. 5. efsun yuvasını açabilen tek kutsal küredir — 5/5 eşyaların anahtarı!',hot:1},
 {id:'m_erare',c:'efsun',n:'Ejderha Efsunu ×3',tl:59,tags:['%55–%100 Aralık','En Az 2 Efsun'],items:[['e_rare',3]],d:'Ejderha ateşiyle eşyanın tüm efsunlarını yeniden basar; gelen her efsun her zaman güçlü (%55–%100) değer aralığındadır.',hot:1},
 {id:'m_eyukselt',c:'efsun',n:'Efsun Yükseltme Kağıdı ×3',tl:69,tags:['Türleri Korur','+%24–%40 Artış'],items:[['e_yukselt',3]],d:'Eşyandaki efsun türlerini BOZMADAN her bir efsunun değerini maksimum sınıra doğru %24–%40 güçlendirir. Harika efsunları zirveye taşır.',hot:1},
 {id:'m_ekilit',c:'efsun',n:'Mühürlü Efsun Kağıdı ×3',tl:55,tags:['1. Efsunu Korur','Akıllı Yenileme'],items:[['e_kilit',3]],d:'Eşyanın en üstteki (1.) efsununu kadim mühürle kilitleyip korur, yalnızca diğer efsun satırlarını yeniden belirler.'},
 {id:'m_esavas',c:'efsun',n:'Savaşçı Efsun Kağıdı ×3',tl:59,tags:['PvP & Saldırı','Öncelikli'],items:[['e_savas',3]],d:'Güç, Çeviklik, Kritik Vuruş, Delici Vuruş, Saldırı Hızı ve Beceri Hasarı efsunlarına yüksek öncelik vererek güçlü aralıkta yeniler.'},
 {id:'m_eavci',c:'efsun',n:'Avcı & Metin Efsun Kağıdı ×3',tl:59,tags:['Kasılma & PvM','Öncelikli'],items:[['e_avci',3]],d:'Canavarlara Karşı Güç, Metin Hasarı, Patron Gücü, HP Emme ve EXP Bonusu efsunlarına öncelik vererek kasılma hızını katlar.'},
 {id:'m_ezirh',c:'efsun',n:'Kale & Savunma Efsun Kağıdı ×3',tl:59,tags:['Tank & Dayanıklılık','Öncelikli'],items:[['e_zirh',3]],d:'Max. HP, Canlılık, Savunma, Fiziksel Bloklama, Kaçınma ve HP Yenilenmesi efsunlarına öncelik vererek zırhını aşılmaz kılar.'},
 {id:'m_ebuyu',c:'efsun',n:'Bilge & Büyü Efsun Kağıdı ×3',tl:59,tags:['Sura & Şaman','Beceri Odaklı'],items:[['e_buyu',3]],d:'Zeka, Büyü Saldırısı, Beceri Hasarı, Max. SP ve Kritik efsunlarına öncelik vererek yetenek vuruşlarını zirveye çıkarır.'},
 {id:'m_egokturk',c:'efsun',n:'Gök Tengri Efsun Mührü',tl:99,tags:['Kusursuz %80–%100','En Az 4 Efsun'],items:[['e_gokturk',1]],d:'Ötüken\'in en nadir mührü: eşyaya en az 4 (veya mevcut sayısı kadar) efsunu kusursuz (%80–%100) değer aralığında yeniden basar!',hot:1},
 {id:'m_esil',c:'efsun',n:'Arındırma Kağıdı ×3',tl:29,tags:['En Zayıfı Siler','Yuva Açar'],items:[['e_sil',3]],d:'Eşyadaki en düşük oranlı (en zayıf) efsun satırını güvenle siler; yerine Kutsama Küresi veya Takviye ile yeni efsun eklemeni sağlar.'},
 // ---- Güçlendirme
 {id:'m_bless',c:'guc',n:'Kutsama Kağıdı ×5',tl:35,tags:['Kırılma Yok','-1 Seviye Koruma'],items:[['s_bless',5]],d:'Demircide +4..+9 yükseltme başarısız olursa eşyan kırılıp yok olmaz, yalnızca bir seviye düşer. Değerli eşyalar için şarttır.',hot:1},
 {id:'m_manual',c:'guc',n:'Demirci El Kitabı ×5',tl:39,tags:['+%10 Şans','Demirci'],items:[['s_manual',5]],d:'Demircide yükseltme başarı oranını +%10 artırır. Kutsama Kağıdı ile aynı anda kullanılarak +9 şansını katlar.'},
 {id:'m_bskill',c:'guc',n:'Beceri Kitabı ×3',tl:45,tags:['M1 → M10','%60 Başarı'],items:[['b_skill',3]],d:'17. seviyeden sonra M1 olan becerilerini M10\'a kadar geliştirir. Beceriler (K) penceresinden okunur.'},
 {id:'m_bsoul',c:'guc',n:'Ruh Taşı',tl:59,tags:['G1 → P','Büyük Ustalık'],items:[['b_soul',1]],d:'M10 ve Büyük Usta (G) seviyesindeki becerileri efsanevi Kusursuz (P) kademesine taşımak için kullanılır.'},
 {id:'m_forget',c:'guc',n:'Unutma Kitabı',tl:25,tags:['Statü Sıfırlama','Tam İade'],items:[['b_forget',1]],d:'Dağıttığın tüm statü puanlarını (Canlılık, Zeka, Güç, Çeviklik) eksiksiz geri verir; karakterini yeniden yapılandır.'},
 // ---- İksir & Eliksir
 {id:'m_pred',c:'iksir',n:'Büyük Kırmızı İksir ×100',tl:15,tags:['+1.200 HP','Q Tuşu'],items:[['p_red_l',100]],d:'Her yudumda anında 1.200 HP yeniler. Uzun kasılma ve zindan turlarında Q tuşuyla kesintisiz hayatta kal.'},
 {id:'m_pblue',c:'iksir',n:'Mavi İksir (O) ×100',tl:15,tags:['+300 SP','E Tuşu'],items:[['p_blue_m',100]],d:'Her kullanımda anında 300 SP yeniler. Yeteneklerini arka arkaya kesintisiz kullanmak için idealdir.'},
 {id:'m_xatk',c:'iksir',n:'Ejder Tanrısı Saldırısı ×5',tl:19,tags:['+%15 Saldırı','10 Dakika'],items:[['x_dg_atk',5]],d:'10 dakika boyunca hem fiziksel hem büyü saldırı gücünü %15 artırır. Patron ve Metin kırarken büyük fark yaratır.'},
 {id:'m_xdef',c:'iksir',n:'Ejder Tanrısı Savunması ×5',tl:19,tags:['+%25 Savunma','10 Dakika'],items:[['x_dg_def',5]],d:'10 dakika boyunca toplam savunmanı %25 yükseltir; kalabalık slotlarda ve zindanlarda hasarı ciddi biçimde azaltır.'},
 {id:'m_xlife',c:'iksir',n:'Ejder Tanrısı Yaşamı ×5',tl:19,tags:['+%15 Max. HP','10 Dakika'],items:[['x_dg_life',5]],d:'10 dakika boyunca maksimum can puanını %15 artırarak ani patron darbelerine karşı güvence sağlar.'},
 {id:'m_xcrit',c:'iksir',n:'Kritik Savaşı ×5',tl:19,tags:['+%10 Kritik','10 Dakika'],items:[['x_crit',5]],d:'10 dakika boyunca kritik vuruş (2× hasar) şansını +%10 artırır. Seri hasar için vazgeçilmez savaş eliksiri.'},
 // ---- Binek & Yoldaş
 {id:'m_horse',c:'binek',n:'At Mührü',tl:79,tags:['H Tuşu','Hızlı Seyahat'],items:[['x_horse',1]],d:'Kendi sadık savaş atına kavuş! H tuşuyla binip haritada çok daha hızlı ilerle; Binicilik Sv. 3\'te at üstünde saldırabilirsin.',hot:1},
 {id:'m_pet',c:'binek',n:'Yoldaş Mührü',tl:79,tags:['Otomatik Toplama','Ruh Tilkisi'],items:[['x_pet',1]],d:'Seni her adımda takip eden kutsal ruh tilkisi çağırır. Yere düşen Yang ve eşyaları senin yerine otomatik toplar.'},
 {id:'m_ride',c:'binek',n:'Binicilik Kitabı ×3',tl:29,tags:['At Seviyesi','At Üstü Savaş'],items:[['b_ride',3]],d:'Atının seviyesini yükseltir (en fazla 5). Her seviye hızını artırır; 3. seviyede at üstünden doğrudan savaş açılır.'},
 // ---- Kolaylık
 {id:'m_bag4',c:'kolay',n:'4. Çanta Sayfası',tl:99,bag:4,tags:['Kalıcı','+45 Yuva'],d:'Çantana karakterinde kalıcı olarak 45 yeni eşya yuvası (IV. Sayfa) ekler. Uzun avlarda çanta dolma derdine son!',hot:1},
 {id:'m_tele',c:'kolay',n:'Köye Dönüş Kağıdı ×10',tl:9,tags:['Anında Işınlan','Yongan Köyü'],items:[['s_tele',10]],d:'Haritanın neresinde olursan ol, okuduğun anda seni güvenle Yongan Köyü meydanına ışınlar.'},
 {id:'m_rod',c:'kolay',n:'Bambu Olta + Demir Kazma',tl:19,tags:['Balıkçılık','Madencilik'],items:[['tool_rod',1],['tool_pick',1]],d:'Kıyılarda nadir balık tutmak (F) ve bozkırdaki cevher damarlarını 3× hızla kazmak için eksiksiz meslek seti.'}];
const MK_CAT=[['one','Öne Çıkanlar'],['efsun','Efsun Kağıtları'],['paket','Paketler'],['guc','Güçlendirme'],['iksir','İksir & Eliksir'],['binek','Binek & Yoldaş'],['kolay','Kolaylık'],['tas','Taşlar & Kitaplar']];
function mkExtra(){if(PT.mx)return;PT.mx=1;try{for(const k in STONES){const st=STONES[k];MK.push({id:'m_'+k,c:'tas',n:st.n,tl:15,tags:[bonusTxt({k:st.k,v:st.v}),'Yuva Taşı'],items:[[k,1]],d:`Silah veya zırhtaki boş taş yuvasına takılır ve kalıcı olarak ${bonusTxt({k:st.k,v:st.v})} kazandırır.`});}
  for(const pv of PASSIVES)if(ITEMS[pv.book])MK.push({id:'m_'+pv.book,c:'tas',n:pv.bn,tl:35,tags:[`+${pv.per}${pv.u} / Sv.`,'Pasif Kitap'],items:[[pv.book,1]],d:`${pv.n} pasif yeteneğini 1 seviye yükseltir (en fazla Sv. 10). Her seviyede ${pv.d.toLowerCase()} +${pv.per}${pv.u} artar.`});}catch(e){}}
const tlFmt=n=>Number(n||0).toLocaleString('tr-TR');
function ptTL(){return P&&P.tl||0;}
function ptStyle(){if(document.getElementById('ptCss'))return;const st=document.createElement('style');st.id='ptCss';st.textContent=`
#ptBtns{position:fixed;top:10px;right:212px;z-index:21;display:flex;gap:6px}
#ptBtns button{display:flex;align-items:center;gap:6px;height:30px;padding:0 12px;border-radius:15px;border:1px solid #d8b26a66;cursor:pointer;
  background:linear-gradient(180deg,#2a2014,#120c08);color:#f0dcae;font:700 12px/1 system-ui,sans-serif;box-shadow:0 4px 12px #0009}
#ptBtns button.mk{background:linear-gradient(180deg,#d8a03a,#8a5a14);color:#1a1006;border-color:#ffe6a8}
#ptBtns button:hover{filter:brightness(1.15);transform:translateY(-1px)}
#ptBtns b{font:800 12px system-ui;color:#ffe08a}#ptBtns .mk b{color:#1a1006}
#portal{position:fixed;inset:0;z-index:9500;display:none;background:#0b0a0c;color:#e8dcc0;font:14px/1.5 system-ui,-apple-system,"Segoe UI",sans-serif;overflow:hidden}
#portal.on{display:flex;flex-direction:column}
#portal .pt-top{flex:none;display:flex;align-items:center;gap:22px;padding:0 28px;height:64px;background:linear-gradient(180deg,#17120c,#0e0b08);border-bottom:1px solid #d8b26a33;box-shadow:0 6px 24px #000a;position:relative;z-index:2}
#portal .pt-logo{font:700 24px Cinzel,serif;letter-spacing:.22em;background:linear-gradient(180deg,#fff2c8,#d8a448 60%,#8a5a1e);-webkit-background-clip:text;background-clip:text;color:transparent}
#portal nav{display:flex;gap:4px;flex:1}
#portal nav button{background:none;border:0;color:#cbb88c;font:600 14px system-ui;padding:8px 14px;border-radius:8px;cursor:pointer;letter-spacing:.02em}
#portal nav button:hover{color:#fff4d6;background:#ffffff0d}#portal nav button.on{color:#ffe08a;background:linear-gradient(180deg,#d8b26a22,#d8b26a08);box-shadow:inset 0 -2px 0 #e8c063}
#portal .pt-tl{display:flex;align-items:center;gap:8px;padding:6px 12px 6px 8px;border-radius:20px;background:#00000055;border:1px solid #d8b26a44;font-weight:700}
#portal .pt-tl i{width:22px;height:22px;border-radius:50%;background:radial-gradient(circle at 35% 30%,#fff4b8,#e0a83a 55%,#7a4a12);display:grid;place-items:center;font:800 10px system-ui;color:#3a2208;font-style:normal}
#portal .pt-x{width:36px;height:36px;border-radius:10px;border:1px solid #d8b26a44;background:#00000055;color:#e8dcc0;font-size:18px;cursor:pointer}
#portal .pt-body{flex:1;overflow:auto;scrollbar-width:thin;scrollbar-color:#6a5030 transparent}
#portal .pt-wrap{max-width:1180px;margin:0 auto;padding:28px 28px 60px}
#portal h2{font:700 26px Cinzel,serif;color:#f0dcae;margin:0 0 6px;letter-spacing:.04em}#portal h3{font:700 17px Cinzel,serif;color:#ead39a;margin:22px 0 10px}
#portal .pmuted{color:#9a8c70;font-size:13px}
#portal .hero{position:relative;height:340px;border-radius:18px;overflow:hidden;border:1px solid #d8b26a33;box-shadow:0 20px 50px #000c}
#portal .hero canvas{position:absolute;inset:0;width:100%;height:100%}
#portal .hero .in{position:absolute;left:40px;bottom:36px;right:40px;text-shadow:0 2px 12px #000}
#portal .hero h1{font:700 clamp(36px,5vw,58px) Cinzel,serif;letter-spacing:.2em;margin:0;background:linear-gradient(180deg,#fff2c8,#d8a448 60%,#8a5a1e);-webkit-background-clip:text;background-clip:text;color:transparent}
#portal .pgrid{display:grid;grid-template-columns:repeat(auto-fill,minmax(250px,1fr));gap:14px}
#portal .pcard{background:linear-gradient(180deg,#1a1510,#110d0a);border:1px solid #d8b26a26;border-radius:14px;padding:16px 18px;box-shadow:0 8px 20px #0008;position:relative}
#portal .pcard:hover{border-color:#d8b26a66}
#portal .pbtn,#ptModal .pbtn{display:inline-flex;align-items:center;gap:6px;border:0;border-radius:10px;padding:9px 16px;font:700 13px system-ui;cursor:pointer;background:linear-gradient(180deg,#e8c063,#a8741e);color:#1a1006;box-shadow:0 4px 12px #0008,inset 0 1px 0 #fff6}
#portal .pbtn.ghost,#ptModal .pbtn.ghost{background:#ffffff0d;color:#e8dcc0;border:1px solid #d8b26a44;box-shadow:none}
#portal .pbtn:disabled{opacity:.45;cursor:not-allowed}
#portal table{width:100%;border-collapse:collapse}#portal th{text-align:left;font:700 12px system-ui;color:#9a8c70;text-transform:uppercase;letter-spacing:.06em;padding:8px 10px;border-bottom:1px solid #d8b26a33}
#portal td{padding:10px;border-bottom:1px solid #ffffff0a}#portal tr.me td{background:#d8b26a14}
#portal .prk{width:32px;height:32px;border-radius:50%;display:grid;place-items:center;font:800 13px system-ui;background:#ffffff0d}
#portal .prk.r1{background:radial-gradient(circle at 35% 30%,#fff4b8,#e0a83a 55%,#7a4a12);color:#3a2208}#portal .prk.r2{background:radial-gradient(circle at 35% 30%,#fff,#b8c0c8 55%,#5a6068);color:#20242a}#portal .prk.r3{background:radial-gradient(circle at 35% 30%,#ffd8b0,#c07a3a 55%,#5a3010);color:#2a1406}
#portal .pseg{display:flex;gap:6px;flex-wrap:wrap;margin:6px 0 16px}#portal .pseg button{border:1px solid #d8b26a33;background:#ffffff08;color:#cbb88c;border-radius:20px;padding:6px 14px;font:600 13px system-ui;cursor:pointer}#portal .pseg button.on{background:#d8b26a22;color:#ffe08a;border-color:#d8b26a88}
#portal .pev{display:flex;gap:14px;align-items:center}#portal .pev .t{font:800 15px system-ui;color:#ffe08a;width:64px}#portal .pev .ic{width:40px;height:40px;border-radius:12px;display:grid;place-items:center;font-size:20px;background:#00000055;border:1px solid currentColor}
#portal .pev.now{border-color:#e8c063;box-shadow:0 0 0 1px #e8c06355,0 10px 24px #000a}
#portal .pmi{display:flex;flex-direction:column;gap:8px}#portal .pmi .pics{display:flex;gap:4px;flex-wrap:wrap}#portal .pmi .pics img{width:46px;height:46px;border-radius:10px;background:#00000055;border:1px solid #ffffff12}
#portal .pmi .pics span{position:relative}#portal .pmi .pics small{position:absolute;right:2px;bottom:0;font:800 10px system-ui;color:#fff;text-shadow:0 1px 2px #000}
#portal .pmi .ppr{display:flex;align-items:center;justify-content:space-between;margin-top:auto}#portal .pmi .ppr b{font:800 18px system-ui;color:#ffe08a}
#portal .phot{position:absolute;top:10px;right:10px;font:800 10px system-ui;letter-spacing:.08em;padding:3px 8px;border-radius:10px;background:linear-gradient(180deg,#ff6a4a,#b8281a);color:#fff}
#portal .ppkg{text-align:center;padding:22px 16px}#portal .ppkg .pcoin{width:64px;height:64px;margin:0 auto 10px;border-radius:50%;background:radial-gradient(circle at 35% 30%,#fff4b8,#e0a83a 55%,#7a4a12);box-shadow:0 0 30px #e0a83a66;display:grid;place-items:center;font:800 18px Cinzel,serif;color:#3a2208}
#portal .ppkg .v{font:800 26px system-ui;color:#ffe08a}#portal .ppkg .pbn{color:#8fe08a;font-weight:700;font-size:13px;min-height:20px}#portal .ppkg .p{font:700 16px system-ui;margin:8px 0 12px}
#portal .pnote{margin-top:18px;padding:14px 16px;border-radius:12px;background:#5ac8ff10;border:1px solid #5ac8ff33;color:#bfe6ff;font-size:13px}
#portal .pcls{display:grid;grid-template-columns:repeat(auto-fill,minmax(260px,1fr));gap:14px}#portal .pcls .pcard h4{margin:0 0 4px;font:700 18px Cinzel,serif}
#portal ul.psk{margin:8px 0 0;padding-left:18px;color:#cbb88c;font-size:13px}
#ptToast{position:fixed;left:50%;bottom:40px;transform:translateX(-50%);z-index:9600;padding:12px 20px;border-radius:12px;background:#1a1510f2;border:1px solid #e8c06388;color:#ffe08a;font:700 14px system-ui;box-shadow:0 10px 30px #000c;display:none}
#ptModal{position:fixed;inset:0;z-index:9700;display:none;place-items:center;background:#000a}#ptModal.on{display:grid}
#ptModal .box{width:min(460px,92vw);background:linear-gradient(180deg,#1c1610,#0f0c09);border:1px solid #d8b26a55;border-radius:16px;padding:22px 24px;color:#e8dcc0;font:14px/1.55 system-ui;box-shadow:0 30px 60px #000}
#ptModal h3{margin:0 0 8px;font:700 20px Cinzel,serif;color:#ffe08a}#ptModal .row{display:flex;gap:8px;justify-content:flex-end;margin-top:16px}
@media (max-width:760px){#portal nav{overflow:auto}#portal .pt-top{gap:10px;padding:0 10px}#portal .pt-logo{display:none}#ptBtns{right:10px;top:54px}}`;document.head.appendChild(st);}
function ptBtns(){ptStyle();let b=document.getElementById('ptBtns');if(!b){b=document.createElement('div');b.id='ptBtns';b.innerHTML='<button data-pt="home" title="Ötüken Portalı (P)">🏛 Portal</button><button class="mk" data-pt="market" title="Market">💎 Market <b id="ptBtnTL">0</b></button>';document.body.appendChild(b);
    b.onclick=e=>{const t=e.target.closest('[data-pt]');if(t)ptOpen(t.dataset.pt);};}
  const tl=document.getElementById('ptBtnTL');if(tl)tl.textContent=tlFmt(ptTL())+' TL';b.style.display=P&&state==='play'?'flex':'none';}
function ptToast(t){let el=document.getElementById('ptToast');if(!el){el=document.createElement('div');el.id='ptToast';document.body.appendChild(el);}el.textContent=t;el.style.display='block';clearTimeout(el._t);el._t=setTimeout(()=>el.style.display='none',2600);}
function ptModal(h){let el=document.getElementById('ptModal');if(!el){el=document.createElement('div');el.id='ptModal';document.body.appendChild(el);el.onclick=e=>{if(e.target===el||e.target.closest('[data-close]'))el.classList.remove('on');};}
  el.innerHTML='<div class="box">'+h+'</div>';el.classList.add('on');return el;}
function ptOpen(tab){ptStyle();mkExtra();let el=document.getElementById('portal');if(!el){el=document.createElement('div');el.id='portal';document.body.appendChild(el);
    el.innerHTML=`<div class="pt-top"><div class="pt-logo">ÖTÜKEN</div><nav>${[['home','Ana Sayfa'],['rank','Sıralama'],['events','Etkinlikler'],['guide','Rehber'],['market','Market'],['tl','TL Yükle']].map(([k,n])=>`<button data-tab="${k}">${n}</button>`).join('')}</nav>
      <div class="pt-tl"><i>TL</i><span id="ptTL">0</span></div><button class="pt-x" data-close title="Kapat (Esc)">✕</button></div><div class="pt-body"><div class="pt-wrap" id="ptBody"></div></div>`;
    el.addEventListener('click',e=>{const t=e.target;if(t.closest('.pt-x'))return ptClose();const tb=t.closest('[data-tab]');if(tb){PT.tab=tb.dataset.tab;ptRender();return;}
      const mt=t.closest('[data-mtab]');if(mt){PT.mtab=mt.dataset.mtab;ptRender();return;}const rt=t.closest('[data-rtab]');if(rt){PT.rtab=rt.dataset.rtab;ptRender();return;}
      const by=t.closest('[data-buy]');if(by)return ptBuy(by.dataset.buy);const pk=t.closest('[data-pkg]');if(pk)return ptPay(+pk.dataset.pkg);const go=t.closest('[data-go]');if(go){PT.tab=go.dataset.go;ptRender();}});}
  PT.tab=tab||PT.tab||'home';PT.open=true;el.classList.add('on');try{if(state==='play'&&!paused&&typeof togglePause==='function'){}}catch(e){}ptRender();}
function ptClose(){const el=document.getElementById('portal');if(el)el.classList.remove('on');PT.open=false;if(PT.raf){cancelAnimationFrame(PT.raf);PT.raf=0;}}
window.ptClose=ptClose;
function ptRender(){const el=document.getElementById('portal');if(!el)return;el.querySelectorAll('nav [data-tab]').forEach(b=>b.classList.toggle('on',b.dataset.tab===PT.tab));
  const tl=document.getElementById('ptTL');if(tl)tl.textContent=tlFmt(ptTL());const B=document.getElementById('ptBody');
  B.innerHTML=({home:ptHome,rank:ptRank,events:ptEvents,guide:ptGuide,market:ptMarket,tl:ptTopup})[PT.tab]();
  if(PT.tab==='home'){const c=B.querySelector('.hero canvas');if(c&&typeof ldsDraw==='function'){const loop=()=>{if(!PT.open||PT.tab!=='home'||!c.isConnected){PT.raf=0;return;}c.width=c.clientWidth;c.height=c.clientHeight;LDS.t=(LDS.t||0)+.016;try{ldsDraw(c,LDS.t);}catch(e){}PT.raf=requestAnimationFrame(loop);};if(PT.raf)cancelAnimationFrame(PT.raf);PT.raf=requestAnimationFrame(loop);}}}
function evNowNext(n){const t=Date.now(),slot=Math.floor(t/EV_SLOT),out=[];for(let i=0;i<n;i++){const s=slot+i,st=s*EV_SLOT;if(i===0&&t-st>=EV_LEN)continue;out.push({e:evOf(s),st,now:i===0&&t-st<EV_LEN});}return out;}
function ptHome(){const ev=evNowNext(4);const hhmm=t=>new Date(t).toLocaleTimeString('tr-TR',{hour:'2-digit',minute:'2-digit'});
  return `<div class="hero"><canvas></canvas><div class="in"><h1>ÖTÜKEN</h1><div style="font:600 16px system-ui;letter-spacing:.3em;color:#f0dcae">BOZKIRIN DESTANI</div>
    <div style="margin-top:16px;display:flex;gap:10px"><button class="pbtn" data-close onclick="ptClose()">▶ Oyuna Dön</button><button class="pbtn ghost" data-go="market">💎 Market</button><button class="pbtn ghost" data-go="guide">📜 Rehber</button></div></div></div>
   <div class="pgrid" style="margin-top:18px">
    <div class="pcard"><h3 style="margin-top:0">Şu an</h3>${ev[0]&&ev[0].now?`<div class="pev"><div class="ic" style="color:${ev[0].e.col}">${ev[0].e.ic}</div><div><b style="color:${ev[0].e.col}">${ev[0].e.n}</b><div class="pmuted">${ev[0].e.d}</div></div></div>`:'<div class="pmuted">Şu an etkinlik yok.</div>'}
      <h3>Sıradaki</h3>${ev.filter(x=>!x.now).slice(0,3).map(x=>`<div class="pev" style="margin:6px 0"><div class="t">${hhmm(x.st)}</div><b style="color:${x.e.col}">${x.e.n}</b></div>`).join('')}<button class="pbtn ghost" data-go="events" style="margin-top:8px">Tüm takvim</button></div>
    <div class="pcard"><h3 style="margin-top:0">Yenilikler · ${window.OTUKEN_SURUM||''}</h3><ul class="psk" style="color:#e8dcc0">
      <li>Gerçekçi hacimsel güneş ışığı: huzmeler ağaçların gölgesinden süzülür</li><li>56 dünya etkinliği, her yarım saatte bir</li><li>Ötüken Portalı: sıralama, etkinlik takvimi, rehber</li><li>Market ve Ötüken TL</li><li>Yenilenen zindanlar: daha büyük, daha zorlu, patron sandığı</li><li>Daha zorlu seviye ve ganimet dengesi</li></ul></div>
    <div class="pcard"><h3 style="margin-top:0">Hesabın</h3>${P?`<div><b>${P.name}</b> · Sv. ${P.lvl} ${CLS[P.cls].n}</div><div class="pmuted">Yang: ${fmt(P.gold)} · Ötüken TL: ${tlFmt(ptTL())}</div>`:'<div class="pmuted">Giriş yapmadın.</div>'}
      <div style="margin-top:12px;display:flex;gap:8px"><button class="pbtn" data-go="tl">TL Yükle</button><button class="pbtn ghost" data-go="rank">Sıralamam</button></div></div></div>`;}
function ptRank(){const t=PT.rtab||'lvl';const pl=[...SOC.players.entries()].map(([id,v])=>({id,n:cleanName(v.n,14)||'?',c:v.c,l:v.l|0,k:v.k,cx:v.cx|0,seen:v.seen||0}));
  if(P&&SOC.uid&&!SOC.players.has(SOC.uid))pl.push({id:SOC.uid,n:P.name,c:P.cls,l:P.lvl,k:P.clan&&P.clan.id,cx:P.clanXp||0});
  let rows,head;const clsN=c=>CLS[c]?CLS[c].n:'—';
  if(t==='clan'){const cl=[...SOC.clans.entries()].map(([id,v])=>({id,n:cleanName(v.n||v.name,18)||'Klan',col:v.col||v.c||'#d9a548',xp:0,m:0,top:0}));const by=new Map(cl.map(c=>[c.id,c]));
    for(const p of pl)if(p.k&&by.has(p.k)){const c=by.get(p.k);c.xp+=p.cx;c.m++;c.top=Math.max(c.top,p.l);}cl.sort((a,b)=>b.xp-a.xp||b.m-a.m);
    head='<tr><th>#</th><th>Klan</th><th>Üye</th><th>En yüksek seviye</th><th>Klan tecrübesi</th></tr>';rows=cl.slice(0,100).map((c,i)=>`<tr class="${P&&P.clan&&P.clan.id===c.id?'me':''}"><td><div class="prk ${i<3?'r'+(i+1):''}">${i+1}</div></td><td><b style="color:${okColor(c.col)}">${c.n}</b></td><td>${c.m}</td><td>${c.top||'—'}</td><td>${fmt(c.xp)}</td></tr>`).join('');}
  else{let L=pl;if(t!=='lvl')L=pl.filter(p=>p.c===t);L.sort((a,b)=>b.l-a.l||b.cx-a.cx);
    head='<tr><th>#</th><th>Oyuncu</th><th>Sınıf</th><th>Seviye</th><th>Klan</th></tr>';rows=L.slice(0,100).map((p,i)=>{const cl=p.k&&SOC.clans.get(p.k);return `<tr class="${p.id===SOC.uid?'me':''}"><td><div class="prk ${i<3?'r'+(i+1):''}">${i+1}</div></td><td><b>${p.n}</b></td><td>${clsN(p.c)}</td><td><b style="color:#ffe08a">${p.l}</b></td><td>${cl?`<span style="color:${okColor(cl.col||cl.c)}">${cleanName(cl.n||cl.name,18)}</span>`:'<span class="pmuted">—</span>'}</td></tr>`;}).join('');}
  return `<h2>Sıralama</h2><div class="pmuted">Sunucudaki oyuncular · canlı güncellenir</div><div class="pseg">${[['lvl','Genel'],['war','Savaşçı'],['nin','Ninja'],['sura','Sura'],['sham','Şaman'],['clan','Klanlar']].map(([k,n])=>`<button data-rtab="${k}" class="${t===k?'on':''}">${n}</button>`).join('')}</div>
    <div class="pcard" style="padding:6px 8px"><table>${head}${rows||'<tr><td colspan="5" class="pmuted" style="padding:24px">Henüz veri yok — sunucuya bağlanınca liste dolar.</td></tr>'}</table></div>`;}
function ptEvents(){const t=Date.now(),slot=Math.floor(t/EV_SLOT);let h='';let day='';
  for(let i=0;i<48;i++){const s=slot+i,st=s*EV_SLOT,e=evOf(s),now=i===0&&t-st<EV_LEN;if(i===0&&!now&&t-st>=EV_LEN)continue;const d=new Date(st);const dk=d.toLocaleDateString('tr-TR',{weekday:'long',day:'numeric',month:'long'});
    if(dk!==day){day=dk;h+=`<h3>${dk}</h3>`;}h+=`<div class="pcard pev ${now?'now':''}" style="margin:8px 0"><div class="t">${d.toLocaleTimeString('tr-TR',{hour:'2-digit',minute:'2-digit'})}</div><div class="ic" style="color:${e.col}">${e.ic}</div><div style="flex:1"><b style="color:${e.col}">${e.n}</b>${now?' <span class="phot" style="position:static;margin-left:6px">ŞİMDİ</span>':''}<div class="pmuted">${e.d} · 12 dakika</div></div></div>`;}
  return `<h2>Etkinlik Takvimi</h2><div class="pmuted">${EV_LIST.length} farklı etkinlik · her yarım saatin ilk 12 dakikası · herkes için aynı anda</div>${h}`;}
function ptGuide(){const ks=[['W A S D / Tık','Yürü'],['1–4','Beceriler'],['Boşluk','Saldır'],['Shift','Yuvarlan'],['Q / E','İksirler'],['I','Çanta'],['C','Karakter'],['K','Beceriler'],['J','Görevler'],['M','Harita'],['H','Binek'],['P','Portal'],['Esc','Sistem / Ayarlar']];
  const dg=typeof DG!=='undefined'?Object.values(DG):[];
  return `<h2>Rehber</h2><div class="pmuted">Ötüken'e yeni mi geldin? Buradan başla.</div>
   <h3>İlk adımlar</h3><div class="pgrid">${[['1','Köy Muhafızı','Yongan\'daki muhafızdan ilk görevini al; görevler seni bölgeden bölgeye götürür.'],['2','Becerilerini aç','K penceresinde beceri puanlarını dağıt; her sınıfın dört becerisi ayrı bir oyun tarzıdır.'],['3','Metin taşları','Metinleri kır: dalga dalga canavar çıkar ama en iyi ganimet ve efsunlar onlardadır.'],['4','Demirci','Eşyanı +9\'a kadar yükselt; Kutsama Kağıdı kırılmayı önler, El Kitabı şansı artırır.'],['5','Etkinlikler','Her yarım saatte bir etkinlik var; Altın Saat ve Çifte Tecrübe\'yi kaçırma.'],['6','Zindanlar','Seviyen yetince kapılardan zindanlara gir; patronu yenene sandık düşer.']].map(([n,a,b])=>`<div class="pcard"><div class="prk r1" style="margin-bottom:8px">${n}</div><b>${a}</b><div class="pmuted">${b}</div></div>`).join('')}</div>
   <h3>Sınıflar</h3><div class="pcls">${Object.keys(CLS).map(c=>`<div class="pcard"><h4 style="color:${CLS[c].trim||'#ffe08a'}">${CLS[c].n}</h4><div class="pmuted">${CLS[c].d||''}</div><ul class="psk">${(SKILLS[c]||[]).map(s=>`<li><b style="color:#e8dcc0">${s.n}</b> — ${s.d}</li>`).join('')}</ul></div>`).join('')}</div>
   <h3>Zindanlar</h3><div class="pgrid">${dg.map(d=>`<div class="pcard"><b style="color:#ffb070">${d.n}</b><div class="pmuted">Önerilen seviye: ${d.lv}+ · Patron: ${MD[d.boss]?MD[d.boss].n:'—'}</div></div>`).join('')}</div>
   <h3>Kontroller</h3><div class="pcard"><table>${ks.map(([a,b])=>`<tr><td style="width:180px"><b style="color:#ffe08a">${a}</b></td><td>${b}</td></tr>`).join('')}</table></div>
   <h3>En iyi görüntü ayarları</h3><div class="pcard"><div>${typeof ldGpuTip==='function'?ldGpuTip():''}</div><ul class="psk"><li>Tarayıcıda <b>Donanım hızlandırma</b> açık olmalı (Ayarlar › Sistem).</li><li>Ayarlar › Grafik › <b>Otomatik</b> açıkken oyun akıcılığa göre kendini ayarlar.</li><li>Dizüstünde şarj kablosu takılıyken ve "Yüksek performans" güç modunda oyna.</li><li>Takılma olursa kaliteyi bir kademe düşür; Sinematik yalnızca güçlü ekran kartları için.</li><li>Kablolu internet (Ethernet) ping'i düşürür.</li></ul></div>`;}
function ptMarket(){const t=PT.mtab||'one';const L=t==='one'?MK.filter(m=>m.hot):MK.filter(m=>m.c===t);
  const ic=(id,n)=>ITEMS[id]?`<span title="${ITEMS[id].name}"><img src="${iconUrl(id,0)}" alt=""><small>${n>1?'×'+n:''}</small></span>`:'';
  return `<h2>Market</h2><div class="pmuted">Ötüken TL ile al. Satın alınanlar anında çantana gelir.</div>
    <div class="pseg">${MK_CAT.map(([k,n])=>`<button data-mtab="${k}" class="${t===k?'on':''}">${n}</button>`).join('')}</div>
    <div class="pgrid">${L.map(m=>`<div class="pcard pmi">${m.hot&&t!=='one'?'<span class="phot">POPÜLER</span>':''}<div class="pics">${m.bag?`<span><img src="${iconUrl('box_gold',0)}" alt=""></span>`:(m.items||[]).map(([id,n])=>ic(id,n)).join('')}</div><b>${m.n}</b><div class="pmuted">${m.d}</div>
      <div class="ppr"><b>${tlFmt(m.tl)} TL</b><button class="pbtn" data-buy="${m.id}" ${ptTL()<m.tl||(m.bag&&P&&P.bagPages>=m.bag)?'disabled':''}>${m.bag&&P&&P.bagPages>=m.bag?'Sahipsin':'Satın al'}</button></div></div>`).join('')}</div>
    <div class="pnote">Bakiyen yetmiyor mu? <a href="#" data-go="tl" style="color:#ffe08a">TL yükle</a> — ayrıca her gün ilk girişte 5 TL hediye.</div>`;}
function ptTopup(){return `<h2>Ötüken TL Yükle</h2><div class="pmuted">Ötüken TL ile Market'ten güçlendirme, eliksir, binek ve kolaylık eşyaları alabilirsin.</div>
   <div class="pgrid" style="margin-top:16px">${TL_PKG.map(([v,b,p],i)=>`<div class="pcard ppkg">${i===3?'<span class="phot">EN ÇOK SATAN</span>':''}<div class="pcoin">TL</div><div class="v">${tlFmt(v)} TL</div><div class="pbn">${b?'+'+tlFmt(b)+' TL hediye':''}</div><div class="p">${p} ₺</div><button class="pbtn" data-pkg="${i}">Yükle</button></div>`).join('')}</div>
   <div class="pnote">🔒 Ödemeler güvenli ödeme kuruluşu üzerinden alınacak (kredi/banka kartı, mobil ödeme). Kart bilgilerin oyuna hiçbir zaman girilmez ve saklanmaz.<br>Ödeme altyapısı şu an kurulum aşamasında; bağlanana kadar ödeme alınmaz.</div>`;}
function ptPay(i){const [v,b,p]=TL_PKG[i];ptModal(`<h3>${tlFmt(v+b)} TL · ${p} ₺</h3><p>Ödeme altyapısı henüz bağlanmadı; şu an gerçek ödeme alınmıyor ve bakiye yüklenmiyor.</p><p class="pmuted">Ödeme kuruluşu (ör. iyzico, PayTR) bağlandığında bu düğme güvenli ödeme sayfasını açacak ve TL hesabına sunucu tarafından yüklenecek.</p><div class="row"><button class="pbtn" data-close>Tamam</button></div>`);}
function ptBuy(id){const m=MK.find(x=>x.id===id);if(!m||!P)return;if(ptTL()<m.tl){ptToast('Yetersiz Ötüken TL');return;}
  ptModal(`<h3>${m.n}</h3><p>${m.d}</p><p><b style="color:#ffe08a">${tlFmt(m.tl)} TL</b> harcanacak. Kalan: ${tlFmt(ptTL()-m.tl)} TL</p><div class="row"><button class="pbtn ghost" data-close>Vazgeç</button><button class="pbtn" id="ptOk">Satın al</button></div>`);
  document.getElementById('ptOk').onclick=()=>{document.getElementById('ptModal').classList.remove('on');
    if(m.bag){if(P.bagPages>=m.bag)return;P.bagPages=m.bag;}else{const need=(m.items||[]).reduce((a,[i2,n])=>a+(ITEMS[i2].stack?1:n),0);const free=P.inv.slice(0,typeof invCap==='function'?invCap():P.inv.length).filter(x=>!x).length;if(free<need){ptToast('Çantanda yer yok');return;}
      for(const [i2,n] of m.items){if(ITEMS[i2].stack)addItem(mkItem(i2,{count:n}));else for(let q=0;q<n;q++)addItem(mkItem(i2));}}
    P.tl-=m.tl;P.tlLog=(P.tlLog||[]).concat([[Date.now(),-m.tl,m.id]]).slice(-50);try{AU.play('coin');}catch(e){}ptToast(m.n+' çantana eklendi');try{save();}catch(e){}try{if(typeof renderInv==='function')renderInv();}catch(e){}ptRender();ptBtns();};}
// günlük TL hediyesi
setInterval(()=>{try{ptBtns();if(!P||state!=='play')return;const k=new Date().toDateString();if(P.tlDay!==k){P.tlDay=k;P.tl=(P.tl||0)+5;ptToast('Günlük hediye: +5 Ötüken TL');try{save();}catch(e){}}}catch(e){}},2000);
addEventListener('keydown',e=>{if(e.target&&/INPUT|TEXTAREA/.test(e.target.tagName))return;if(e.code==='KeyP'&&P&&state==='play'){e.preventDefault();e.stopPropagation();PT.open?ptClose():ptOpen('home');}else if(e.code==='Escape'&&PT.open){e.stopPropagation();e.preventDefault();const md=document.getElementById('ptModal');if(md&&md.classList.contains('on'))md.classList.remove('on');else ptClose();}},true);
