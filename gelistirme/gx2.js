// ================= GX2 v10.70.2: doku süzme (yalnız bilgisayar) =================
// Her kalitede 16x eşyönsüz doku süzme. Keskinleştirme gücü ve üst sınırı DEĞİŞTİRİLMEZ (0,25 üstü CAS bölenini
// sıfıra/eksiye götürüp görüntüyü karıncalandırıyordu; 10.70.0'daki hata).
if(!(/iPhone|iPad|iPod|Android|Mobile|Tablet/i.test(navigator.userAgent)||(navigator.platform==='MacIntel'&&navigator.maxTouchPoints>1))){try{
  const T=GR1&&GR1.tiers;if(T){for(const k in T)T[k].aniso=16;}
}catch(e){console.warn('gx2',e);}}
