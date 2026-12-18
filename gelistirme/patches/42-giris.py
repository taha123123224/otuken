# ilk boyamadan itibaren tek yükleme ekranı: logo yok, menü resmi + alt kart
def R1(a,b):
    global s
    assert a in s,a[:60]
    s=s.replace(a,b,1)
R1('<meta name="claude:viewport-fit-sides" content="cover">','''<meta name="claude:viewport-fit-sides" content="cover">
<link rel="preload" as="image" href="veri/giris_bg.webp">
<style id="gy0">
html body #loading,html body #loading.screen{background:#0b0806 url(veri/giris_bg.webp) center/cover no-repeat!important;justify-content:flex-end!important;padding:0 0 7vh!important;overflow:hidden}
#loading::before{content:"";position:absolute;inset:0;z-index:0;pointer-events:none;background:linear-gradient(0deg,#0b0806f0 0%,#0b080699 28%,transparent 58%),radial-gradient(120% 90% at 50% 40%,transparent 55%,#000a 100%)}
#loading .tamga,#loading .logo,#loading>.bgimg,#loading>.ldcv{display:none!important}
#loading .gyKart{position:relative;z-index:2;width:min(620px,90vw);box-sizing:border-box;padding:16px 20px 12px;border-radius:14px;background:linear-gradient(180deg,rgba(28,20,14,.78),rgba(12,9,6,.88));backdrop-filter:blur(8px);
  box-shadow:0 0 0 1px rgba(216,170,92,.42),0 20px 50px #000c;display:flex;flex-direction:column;align-items:stretch;gap:0;text-align:left}
#loading .gyKart .loadtxt{order:0;margin:0 0 9px!important;text-align:left;font:700 13px 'Alegreya SC',Georgia,serif!important;letter-spacing:.18em!important;text-transform:uppercase;color:#f0d9a8!important;text-shadow:0 1px 3px #000}
#loading .gyKart .loadbar{order:1;width:100%!important;max-width:none!important;margin:0!important;height:8px!important;border-radius:5px!important;background:rgba(0,0,0,.6)!important;border:0!important;box-shadow:inset 0 0 0 1px rgba(216,170,92,.3)!important;overflow:hidden}
#loading .gyKart .loadbar i{border-radius:5px;background:linear-gradient(90deg,#8a5a12,#e0a630,#fff0a8)!important;box-shadow:0 0 10px #ffc04a88!important}
#loading .gyKart .loadtip{order:3;margin:9px 0 0!important;max-width:none!important;text-align:left;font:italic 13px/1.45 Georgia,serif!important;color:#cdbb98!important;text-shadow:none}
#loading .gyKart .loadtip:empty{display:none}
</style>''')
R1('''    <div class="loadbar"><i id="loadFill"></i></div>
    <div class="loadtxt" id="loadTxt">Hazırlanıyor</div>
    <p class="loadtip" id="loadTip"></p>''','''    <div class="gyKart">
    <div class="loadbar"><i id="loadFill"></i></div>
    <div class="loadtxt" id="loadTxt">Hazırlanıyor</div>
    <p class="loadtip" id="loadTip"></p>
    </div>''')
