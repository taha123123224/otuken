# Ötüken geliştirme dosyaları

Yayındaki `index.html`, 9.2.0 sürümünün (commit `d095b14`) üzerine bu klasördeki modüllerin eklenmesiyle üretilir.

- `ch1.js` — 9.3.0 karakter modelleri (Quaternius Universal Base Characters + Modular Character Outfits, CC0)
- `ch2.js` — 9.5.0 sınıf kıyafetleri (savaşçı plaka zırh, ninja sargı/maske, sura rünlü cübbe, şaman cüppe), kemiklere bağlı parçalar
- `xm1.js` — 9.5.0 yılbaşı: kar örtüsü (gölgelendirici yaması), kar yağışı, yılbaşı ağacı, kardan adam, ışık zincirleri, kışlık arayüz, Yılbaşı Hediyesi
- `fx2.js` — 9.5.0 beceri efektleri: şok halkaları, kıvılcımlar, ışık sütunları
- `sw2.js` — 9.5.1 her silah seviyesine ayrı kılıç biçimi
- `ui3.js` — 9.5.1 takılma düzeltmesi (gölgelendiriciler atılmıyor, oyun başında ön derleme), HP/SP/EXP çubuklu durum paneli, 3B sınıf portreleri, arayüz düzeni
- `mp1.js` — 9.6.0 büyük harita (352×352), yeni bölgeler (Ay Ormanı, Kızıl Kanyon, Kara Yayla), yeni yaratıklar (Quaternius Cute Monsters, CC0), bölge atmosferi; `patches/05-map.py` harita kodundaki ayarlar
- `ui4.js` — 9.7.0 doğal yürüme/koşma (UAL döngüleri), gerçek boy silahlar, yeni Demirci, Beceriler ve Efsun ekranları
- `pf1.js` — 9.8.0 performans: uzak ağaçlara hafif yedek model, kaliteye göre görüş mesafesi, karakter zırh/kıyafet parçalarının tek deri ağına birleştirilmesi, düşükte hafif canavarlar, yazılım çizimi uyarısı
- `lb1.js` — 9.9.0 lobi: yenilikler kartı, sunucu durumu, sinematik çerçeve, cam menü kartı
- `wd1.js` — 9.9.0 dünya düzeni: yollar boyunca ağaç ve fener dizileri, çitli tarlalar, ufukta dağ sıraları
- `mb1.js` — 10.0.0 canavarlar: gerçek ayı silüeti (Boz Ayı, Yeti), eklemli ve kıllı örümcek bacakları
- `wpn1.js` — 10.1.0 efsane kılıçlar: Dolunay Kılıcı (hilal ağız) ve Zehirli Kılıç (tırtıklı, zehirler), düşme kuralları
- `an1.js` — 10.1.0 sınıf hareketleri: sınıfa özel bekleme/koşu/saldırı setleri, at üstünde oturma, eyer takımı
- `bl1.js` — 10.1.0 sınıf pasifleri, ninja arkadan vuruş, güçlenen canavarlar, sıkılaşan ganimet; `patches/11-balance.txt` EXP eğrisi
- `vk1.js` — 10.2.0 yeni köyler: Ergene Köyü, Kayı Obası, Tengri Obası (meydan, evler, fenerler, tüccar, ışınlayıcı, muhafız, güvenli bölge)
- `gx1.js` — 10.2.0 zırh yüzeyleri: dövme metal / deri / kumaş normal ve pürüzlülük haritaları, darbe alınca irkilme animasyonu
- `pf2.js` + `patches/12-budget.txt` — 10.2.1 takılma düzeltmesi: karede en fazla 2 yeni model, gölgelendiriciler paralel derlenene kadar model gizli, girişte "Dünya hazırlanıyor" ısınması (tüm canavarlar, at, gölge gölgelendiricileri); `hitch.py` ölçüm betiği
- `mx1.js` + `veri/mx.js` + `mx2glb.py` — 10.3.0 Mixamo hareket katmanı: sınıflara özel vuruş/büyü/yay animasyonları, darbe alma, seviye atlama zafer pozu, sersemleme; saldırı kliplerinin yoğun bölümü otomatik bulunur
- `pf3.js` — 10.4.0 akıcılık: üst ayarlarda süper örnekleme kaldırıldı, MSAA 2x (Sinematik 4x), akıllı kalite yöneticisi (ortam gölgelemesi → gölge yenileme → parlama, gölgelendirici derletmeden), ikon ve portre arka planda; `pf2.js` pfCompile ile modeller ana karedeki sis/ışık/hedefle önceden derlenir; `hitch.py` kare kilitleyen derlemeleri nesne bazında listeler
- `hs1.js` — 10.5.0 Ötüken hesabı: yeni giriş/kayıt ekranı, misafir modu, bulut kayıt eşitleme (4 karakter yuvası), lobi yeniden tasarımı, hesap rozeti
- `lf1.js` — 10.5.0 canlı dünya: kuş sürüleri, baca dumanı, gece ateş böcekleri (her biri tek çizim çağrısı, GPU'da animasyon)
- `patches/13-backbuffer.txt` — görüntü işleme açıkken ekran tamponunda gereksiz 4x MSAA kapatılır
- `zm1.js` + `araclar/zemin.py` — 10.6.0 katmanlı arazi: 8 dikişsiz prosedürel doku (çayır, orman toprağı, toprak yol, taş döşeme, kaya, kum, kar, bozkır otu; renk + normal/yükseklik, `veri/z_*.webp`), karo türü ve bölgeye göre ağırlık haritası, yükseklik tabanlı geçiş, eğimde kaya, tekrar gizleme (yüksek+), normal haritası (orta+); kış örtüsü arazide yamalı kar katmanı, yollar ve meydan çiğnenmiş; ot kümeleri kar boyamasından çıkarıldı
- `ui5.js` — 10.6.0 arayüz: koçboynuzu köşeli bronz çerçeveler ve firuze kakmalar (SVG, bu dosyada çizilir), keçe dokulu zemin, pahlı yuvalar/düğmeler, mini harita halkası ve bölge levhası, alt şeritte motif bordür, pencerelerin başlık şeridi, giriş ekranı kartı
- Sunucu (`sunucu/src/index.js`): `/hesap/kayit|giris|cikis|ben|kayitlar` — PBKDF2 şifre, 30 günlük oturum, IP başına deneme sınırı, Durable Object deposunda 60 KB parçalı bulut kayıt
- `ux.js` + `ualx.py` — Universal Animation Library 2'den ek duruş döngüleri (CC0)
- `patches/10-grass.py` — 10.0.0 otlar: çayır öbekleri, yol kenarı temiz, kısa boy
- `vl1.js` — 9.4.0 büyük köy (Quaternius Medieval Village MegaKit + Fantasy Props MegaKit, CC0): evler parçalardan kurulur, malzeme başına birleştirilip örneklenir
- `it1.js` — 9.4.0 eşya sistemi: 3B eşya simgeleri, nadirlik, güç puanı, kıyas, kilit, sıradanları sat; Cinzel yazı tipi
- `patches/` — 9.2.0 koduna küçük metin değişiklikleri (03-koy: köy yarıçapı, yollar, ev yerleşimi)
- `build.py <klasör>` — `base.html` (= `git show d095b14:index.html`) + `MODULES` + `patches` → `index.html`, `veri/hc.js`
- `mkdata.py` — `veri/hc.js` (model ve doku verisi) üretir
- `surum.py <klasör> <sürüm> "<not>"` — masaüstü güncelleyicinin `surum.json` dosyası
- `araclar/pack.mjs` + `list.json` — köy/eşya parçalarını tek GLB'de toplar (`veri/koy.js`)
- `araclar/` — model ve doku hazırlama betikleri (gltf-transform, meshoptimizer, Pillow)
