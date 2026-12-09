// ================= LD1 v10.11: yükleme ekranı =================
// Karakter oluşturulduktan / oyuna girildikten sonra her şey (canavar modelleri, at, gölgelendiriciler, gölge haritası) yüklenene
// kadar tam ekran, opak bir yükleme ekranı gösterilir: bozkır gün batımı, Ötüken amblemi, aşama listesi, ipuçları ve en iyi ayar önerisi.
const LD={tip:0,tt:null,el:null};
const LD_TIPS=[
  'Becerilerini K penceresinden güçlendir; her sınıfın dört becerisi ayrı bir oyun tarzı sunar.',
  'Metin taşlarını kırmak dalga dalga canavar çağırır ama en iyi ganimet onlardadır.',
  'Obalarda tüccar, ışınlayıcı ve muhafız bulunur; obanın içi güvenlidir.',
  'Efsunlu eşyalar Demirci\'de yükseltilir. +7 ve üstü eşyalar parlar.',
  'Kamp ateşlerinin başında dinlenmek iyi gelir; geceleri köyler ateşlerle aydınlanır.',
  'Çanta dolunca envanter penceresinde aşağı kaydır; tüm sayfalar orada.',
  'Kar artık nadiren yağar — bir kar yağışına denk gelirsen etrafa bak!',
  'Zindan kapıları haritada işaretlidir; seviyen yetmeden girme.'];
function ldGpuTip(){try{const gl=R3.getContext(),d=gl.getExtension('WEBGL_debug_renderer_info'),r=String(d?gl.getParameter(d.UNMASKED_RENDERER_WEBGL):'').toLowerCase();
  if(/swiftshader|llvmpipe|software|basic render/.test(r))return 'Ekran kartın kullanılmıyor: tarayıcı ayarlarında "Donanım hızlandırma"yı aç ve tarayıcıyı yeniden başlat. Oyun çok daha akıcı olur.';
  if(/intel|uhd|iris|mali|adreno|apple m1|powervr/.test(r))return 'Önerilen ayar: Orta kalite. Akıcılık için Ayarlar › Grafik › "Otomatik" açık kalsın.';
  if(/rtx|rx 6[7-9]|rx 7|radeon pro|arc a7/.test(r))return 'Ekran kartın güçlü: Ayarlar › Grafik › Sinematik kaliteyi deneyebilirsin.';
  return 'Önerilen ayar: Yüksek kalite. Takılma olursa Ayarlar › Grafik › Orta seç; Otomatik açıkken oyun kendini ayarlar.';}catch(e){return '';}}
function ldEnsure(){if(LD.el)return LD.el;const el=document.createElement('div');el.id='pfload';
  el.innerHTML=`<div class="ld-bg"><i class="ld-sun"></i><i class="ld-m1"></i><i class="ld-m2"></i><i class="ld-m3"></i><i class="ld-emb"></i></div>
   <div class="pfl-c"><div class="ld-logo">ÖTÜKEN</div><div class="pfl-t">Dünya hazırlanıyor</div>
   <div class="ld-steps"><span data-s="0">Arazi</span><span data-s="1">Canavarlar</span><span data-s="2">Gölgelendiriciler</span><span data-s="3">Hazır</span></div>
   <div class="pfl-b"><i></i></div><div class="pfl-s"></div><div class="ld-tip"></div><div class="ld-gpu"></div></div>`;
  document.body.appendChild(el);const st=document.createElement('style');st.textContent=`
#pfload{position:fixed;inset:0;z-index:9000;display:flex;align-items:flex-end;justify-content:center;background:#0b0a0d;transition:opacity .6s;overflow:hidden}
#pfload.off{opacity:0;pointer-events:none}
#pfload .ld-bg{position:absolute;inset:0;background:linear-gradient(180deg,#1b1630 0%,#4a2a3a 38%,#b8603a 62%,#e9a35a 70%,#2a1a14 71%,#120d0c 100%)}
#pfload .ld-sun{position:absolute;left:50%;top:52%;width:34vmin;height:34vmin;margin:-17vmin 0 0 -17vmin;border-radius:50%;background:radial-gradient(circle,#fff1c4 0%,#ffc56a 28%,#ff8a3a55 52%,transparent 70%);animation:ldSun 6s ease-in-out infinite}
#pfload .ld-m1,#pfload .ld-m2,#pfload .ld-m3{position:absolute;left:-5%;right:-5%;bottom:0}
#pfload .ld-m1{height:40%;background:#3a2230;clip-path:polygon(0 60%,8% 40%,16% 52%,26% 28%,34% 46%,44% 34%,52% 50%,62% 30%,72% 48%,82% 36%,92% 52%,100% 42%,100% 100%,0 100%);opacity:.85}
#pfload .ld-m2{height:33%;background:#22141c;clip-path:polygon(0 70%,10% 50%,22% 64%,32% 44%,46% 62%,58% 46%,70% 66%,84% 48%,100% 62%,100% 100%,0 100%)}
#pfload .ld-m3{height:22%;background:#0e090b;clip-path:polygon(0 50%,14% 44%,22% 52%,30% 30%,31% 30%,32% 52%,48% 46%,66% 54%,70% 34%,71% 34%,72% 54%,86% 48%,100% 56%,100% 100%,0 100%)}
#pfload .ld-emb{position:absolute;left:50%;top:18%;width:120px;height:120px;margin-left:-60px;opacity:.16;background:radial-gradient(circle,#e8c063 0 7%,transparent 8% 30%,#e8c063 31% 33%,transparent 34% 46%,#e8c063 47% 50%,transparent 51%);border-radius:50%;animation:ldRot 40s linear infinite}
@keyframes ldTip{from{opacity:0;transform:translateY(6px)}}@keyframes ldSun{50%{transform:scale(1.06);filter:brightness(1.1)}}@keyframes ldRot{to{transform:rotate(360deg)}}
#pfload .pfl-c{position:relative;width:min(560px,86vw);margin-bottom:7vh;text-align:center;font-family:Cinzel,serif;color:#f0dfb4;text-shadow:0 2px 10px #000}
#pfload .ld-logo{font-size:clamp(34px,6vw,60px);letter-spacing:.32em;margin-bottom:4px;background:linear-gradient(180deg,#fff2c8,#d8a448 60%,#8a5a1e);-webkit-background-clip:text;background-clip:text;color:transparent;filter:drop-shadow(0 3px 6px #000)}
#pfload .pfl-t{font-size:16px;letter-spacing:.24em;text-transform:uppercase;opacity:.85;margin-bottom:14px}
#pfload .ld-steps{display:flex;justify-content:space-between;margin:0 6px 8px;font:600 11px/1 system-ui,sans-serif;letter-spacing:.06em;color:#8a7c64}
#pfload .ld-steps span.on{color:#f0d088}#pfload .ld-steps span.ok{color:#8fd68a}#pfload .ld-steps span.ok:before{content:'✓ '}
#pfload .pfl-b{height:8px;border-radius:6px;background:#00000066;overflow:hidden;border:1px solid #c9a24f66;box-shadow:0 0 0 1px #0008,inset 0 1px 3px #000}
#pfload .pfl-b i{display:block;height:100%;width:0;background:linear-gradient(90deg,#7a5420,#e8c063,#fff0b8);box-shadow:0 0 12px #e8c06388;transition:width .25s}
#pfload .pfl-s{margin-top:9px;font:12px/1.4 system-ui,sans-serif;color:#d8c8a8}
#pfload .ld-tip{margin-top:16px;min-height:38px;font:italic 14px/1.45 Georgia,serif;color:#ead9b4;}
#pfload .ld-gpu{margin-top:10px;font:12px/1.4 system-ui,sans-serif;color:#9fd8ff}`;document.head.appendChild(st);
  return LD.el=el;}
pfLoadCard=function(on,pct,txt){const el=ldEnsure();el.classList.toggle('off',!on);
  if(on){el.style.display='flex';if(!LD.tt){const tp=el.querySelector('.ld-tip');const nx=()=>{tp.textContent='İpucu: '+LD_TIPS[LD.tip++%LD_TIPS.length];tp.style.animation='none';void tp.offsetWidth;tp.style.animation='ldTip .6s ease';};nx();LD.tt=setInterval(nx,5200);
      el.querySelector('.ld-gpu').textContent=ldGpuTip();}}
  if(pct!=null){el.querySelector('.pfl-b i').style.width=Math.round(pct*100)+'%';const st=pct>=1?3:pct>=.6?2:pct>.02?1:0;el.querySelectorAll('.ld-steps span').forEach((s,k)=>{s.classList.toggle('ok',k<st||pct>=1);s.classList.toggle('on',k===st&&pct<1);});}
  if(txt)el.querySelector('.pfl-s').textContent=txt;
  if(!on){if(LD.tt){clearInterval(LD.tt);LD.tt=null;}setTimeout(()=>{if(el.classList.contains('off'))el.style.display='none';},700);}};
