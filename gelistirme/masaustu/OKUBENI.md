# Ötüken masaüstü uygulaması (2.0.0)

Electron 33 başlatıcısı. Oyun dosyaları `resources/app/oyun` içinde gelir; güncellemeler `%APPDATA%/Ötüken/oyun` klasörüne,
yalnızca sha256'sı değişen dosyalar indirilerek yapılır (`surum.json`). Oyun `oyun://app/` adresinden açılır.
Oyun içi "Şimdi güncelle" çubuğu `window.otukenMasaustu.denetle()/guncelle()` ile konuşur.
Ekran kartı süreci çökerse güvenli mod (`--guvenli`, yazılım çizimi) önerilir. F11 tam ekran.

Derleme (Linux): electron-v33 win32-x64 zip açılır, electron.exe -> Otuken.exe, `resources/app` = bu klasör + oyun dosyaları,
`node icon.mjs Otuken.exe ikon.ico` (resedit), `makensis kurulum.nsi` -> Otuken-Kurulum.exe (kullanıcı başına kurulum, yönetici izni istemez).
