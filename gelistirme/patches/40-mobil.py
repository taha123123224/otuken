def R1(a,b):
    global s
    assert a in s,('mobil',a[:60]);s=s.replace(a,b,1)
# 10.36.0: mobil (Android/iPhone) — ana ekrana ekleme, yatay ekran, kalite
R1('<meta name="viewport" content="width=device-width,initial-scale=1">','''<meta name="viewport" content="width=device-width,initial-scale=1,maximum-scale=1,user-scalable=no,viewport-fit=cover">
<link rel="manifest" href="manifest.webmanifest">
<meta name="theme-color" content="#0b0806">
<meta name="mobile-web-app-capable" content="yes">
<meta name="apple-mobile-web-app-capable" content="yes">
<meta name="apple-mobile-web-app-status-bar-style" content="black-translucent">
<meta name="apple-mobile-web-app-title" content="ÖTÜKEN">
<link rel="apple-touch-icon" href="pwa/apple-touch-icon.png">
<link rel="icon" type="image/png" href="pwa/favicon.png">''')
# ilk açılışta mobilde orta ayar (güçlü telefonlarda da ısınmayı/pil tüketimini önler), çözünürlük mobilde netlik için daha yüksek tavanla
R1("if(has)return;const q=['dusuk','orta','orta','yuksek','yuksek'][HWI.tier];","if(has)return;const q=(typeof MB!=='undefined'&&MB.on)?'orta':['dusuk','orta','orta','yuksek','yuksek'][HWI.tier];")
R1("const dpr=window.devicePixelRatio||1,cap=","const dpr=window.devicePixelRatio||1,cap=(typeof MB!=='undefined'&&MB.on)?(CFG.quality==='dusuk'?1.25:CFG.quality==='orta'?1.6:2):")
