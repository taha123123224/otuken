# Ötüken geliştirme dosyaları

Yayındaki `index.html`, 9.2.0 sürümünün (commit `d095b14`) üzerine bu klasördeki modüllerin eklenmesiyle üretilir.

- `ch1.js` — 9.3.0 karakter modelleri (Quaternius Universal Base Characters + Modular Character Outfits, CC0)
- `patches/` — 9.2.0 koduna küçük metin değişiklikleri
- `build.py <klasör>` — `base.html` (= `git show d095b14:index.html`) + `MODULES` + `patches` → `index.html`, `veri/hc.js`
- `mkdata.py` — `veri/hc.js` (model ve doku verisi) üretir
- `surum.py <klasör> <sürüm> "<not>"` — masaüstü güncelleyicinin `surum.json` dosyası
- `araclar/` — model ve doku hazırlama betikleri (gltf-transform, meshoptimizer, Pillow)
