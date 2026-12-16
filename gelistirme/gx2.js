// ================= GX2 v10.70: netlik (yalnız bilgisayar) =================
// Son işlem aşamasındaki kontrast uyarlamalı keskinleştirme (CAS) güçlendirildi (üst sınır 0,14 → 0,34; ayarlar
// kaliteye göre 0,18–0,30) ve doku süzme her kalitede 16x eşyönsüz yapıldı: uzak zemin, çatı ve duvar dokuları,
// karakter zırhları daha net görünür. Parlak kenarlarda renk saçağı olmaz (keskinleştirme yalnız parlaklığa uygulanır).
if(!(/iPhone|iPad|iPod|Android|Mobile|Tablet/i.test(navigator.userAgent)||(navigator.platform==='MacIntel'&&navigator.maxTouchPoints>1))){try{
  const T=GR1&&GR1.tiers;if(T){const sh={dusuk:.18,orta:.22,yuksek:.26,ultra:.28,sinematik:.30};for(const k in T){if(sh[k]!=null)T[k].sharp=sh[k];T[k].aniso=16;}}
  if(typeof COMP!=='undefined'&&COMP.fragmentShader.indexOf('min(uSh,.14)')>=0){COMP.fragmentShader=COMP.fragmentShader.replace('min(uSh,.14)','min(uSh,.34)');COMP.needsUpdate=true;}
}catch(e){console.warn('gx2',e);}}
