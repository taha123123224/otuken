// ================= IC4 v10.32: özgün 3B eşya simgeleri =================
// İksir, büyülü iksir, yuva taşı, cevher, kristal, post, pençe, diş, kemik, ipek, parşömen, efsun, kitap, sandık, kese,
// alet ve balık simgeleri Blender'da bu oyun için sıfırdan modellenip ışıklandırıldı (gelistirme/araclar/ikonlar.py).
// Tek atlas (veri/ikon4.webp) yüklenince eski çizimlerin yerini alır; yüklenemezse eski simgeler kalır.
const IC4={map:__MAP__,S:__S__,img:null,ok:false};
function ic4Col(d){if(d.col&&d.col[0]==='#')return d.col;const t={pot:d.color==='blue'?'#5a8aff':d.color==='both'?'#e8e0ff':'#ff5a4a',mat:'#ffc070',scroll:'#ffd56b',tele:'#5affb0',efsun:'#ffd56b',book:'#8ab0ff',pbook:'#8ab0ff',rbook:'#e0a050',fbook:'#c0c8d0',box:'#ffd56b',gold:'#ffd56b',tool:'#ffc070',fish:'#7fc8ff'};return t[d.type]||'#ffd56b';}
{const im=new Image();im.onload=()=>{IC4.img=im;IC4.ok=true;try{for(const k of [...iconCache.keys()]){if(IC4.map[k.split('|')[0]]){iconCache.delete(k);ICONTEX.delete(k);}}if(typeof refreshUI==='function'&&state==='play'&&P)refreshUI();}catch(e){}};
  im.onerror=()=>{IC4.fail=1;};im.src='veri/ikon4.webp?v='+(window.OTUKEN_SURUM||'');}
{const di=drawIcon;drawIcon=function(g,d,plus){if(d&&CFG.icons4!==false&&IC4.ok&&IC4.map[d.id]){const p=IC4.map[d.id],c=ic4Col(d);g.save();
    const rg=g.createRadialGradient(32,34,2,32,34,31);rg.addColorStop(0,c+'66');rg.addColorStop(.6,c+'1c');rg.addColorStop(1,c+'00');g.fillStyle=rg;g.fillRect(0,0,64,64);
    g.drawImage(IC4.img,p[0],p[1],IC4.S,IC4.S,1,1,62,62);g.restore();return;}
  return di(g,d,plus);};}
