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
R1("const dpr=window.devicePixelRatio||1,cap=","const dpr=window.devicePixelRatio||1,cap=(typeof MB!=='undefined'&&MB.on)?MB.dprCap:")
# 10.68.1: iPhone'da bellek taşması → WebGL bağlamı kaybı → sonsuz yeniden yükleme döngüsü düzeltmesi.
# Mobilde bağlam kaybolursa kalite bir kademe düşürülüp kaydedilir; kısa sürede 3. kez olursa yeniden yüklemek yerine uyarı gösterilir.
R1("try{GL.addEventListener('webglcontextlost',e=>{e.preventDefault();try{if(state==='play')save();}catch(_){}setTimeout(()=>location.reload(),600);},false);}catch(e){}",
"try{GL.addEventListener('webglcontextlost',e=>{e.preventDefault();try{if(state==='play')save();}catch(_){}if(typeof MB!=='undefined'&&MB.on&&typeof mbLost==='function'&&mbLost())return;setTimeout(()=>location.reload(),600);},false);}catch(e){}")
# 10.68.2: telefonda arazi boya tuvali piksel/kare 2'ye inebilir (880 karelik haritada 2640 yerine 1760 px: ~35 MB daha az)
R1("PX=Math.max(3,Math.min(PX0,","PX=Math.max((typeof MB!=='undefined'&&MB.on&&!MB.tab)?2:3,Math.min(PX0,")
# 10.68.5: telefonda/tablette köy yapı takımının sadeleştirilmiş sürümü (69 bin → 31 bin üçgen; evler ~%55 daha hafif)
import re as _re
_m=_re.search(r'<script src="veri/koy\.js\?v=([^"]*)"></script>',s)
assert _m,('mobil','koy.js etiketi')
s=s.replace(_m.group(0),'<script>document.write(\'<script src="veri/\'+((/iPhone|iPad|iPod|Android|Mobile|Tablet/i.test(navigator.userAgent)||(navigator.platform===\'MacIntel\'&&navigator.maxTouchPoints>1))?\'koy_m\':\'koy\')+\'.js?v='+_m.group(1)+'"><\\/script>\')</script>',1)
