// ================= BG1 v10.17: Higgsfield ile üretilmiş arka plan resimleri =================
// Giriş/ilk yükleme: bozkırda otağ obası (gün batımı) · dünya yükleme: kayalıkta uluyan bozkurt · portal: çitli bozkır şehri.
// Resimler yüklenene kadar el boyaması tuval sahnesi görünür; resim gelince yumuşakça üstüne geçer.
const BG_IMG={giris:'https://d8j0ntlcm91z4.cloudfront.net/user_3L8E0Y3D0JM0NqZpwgaH522GNTe/hf_20261209_143936_03a5bcfe-066a-4f22-9002-694d4ffec399.png',
  yukleme:'https://d8j0ntlcm91z4.cloudfront.net/user_3L8E0Y3D0JM0NqZpwgaH522GNTe/hf_20261209_143944_1c63b27e-9c24-489b-a3da-970e4abfba8a.png',
  portal:'https://d8j0ntlcm91z4.cloudfront.net/user_3L8E0Y3D0JM0NqZpwgaH522GNTe/hf_20261209_143950_969e8eb7-fa38-4284-bbb3-129fb6a3e685.png'};
const BG_OK={};function bgLoad(k,cb){if(BG_OK[k]===true){cb&&cb();return;}const im=new Image();im.onload=()=>{BG_OK[k]=true;document.body.classList.add('bg-'+k);cb&&cb();};im.onerror=()=>{BG_OK[k]=false;};im.src=BG_IMG[k];}
{const st=document.createElement('style');st.textContent=`
.bgimg{position:absolute;inset:0;background-size:cover;background-position:center;opacity:0;transition:opacity 1.2s ease;z-index:0;pointer-events:none}
.bgimg::after{content:"";position:absolute;inset:0;background:linear-gradient(0deg,#0b0806e6 0%,#0b080666 38%,transparent 65%),radial-gradient(120% 90% at 50% 40%,transparent 50%,#000a 100%)}
.bgimg.on{opacity:1}.bgimg.kb{animation:bgKb 40s ease-in-out infinite alternate}@keyframes bgKb{from{transform:scale(1.04)}to{transform:scale(1.12) translate(-1.5%,-1%)}}
#loading>.bgimg{position:absolute!important;inset:0;z-index:0!important}#pfload .bgimg{z-index:0}
.hsx .bgimg{z-index:0}.hsx .bgimg::after{background:linear-gradient(90deg,#0b0806cc 0%,#0b080655 45%,#0b0806cc 100%),linear-gradient(0deg,#0b0806 0%,transparent 40%)}
#portal .phero .bgimg{z-index:0}#portal .phero .bgimg::after{background:none}`;document.head.appendChild(st);}
function bgAttach(host,k,before){if(!host||host.querySelector(':scope>.bgimg.k-'+k))return;const d=document.createElement('div');d.className='bgimg kb k-'+k;d.style.backgroundImage=`url("${BG_IMG[k]}")`;
  if(before)host.insertBefore(d,before);else host.prepend(d);bgLoad(k,()=>d.classList.add('on'));}
// ilk yükleme ekranı (tuvalin üstüne)
(function t1(){const el=document.getElementById('loading');if(!el){setTimeout(t1,60);return;}const cv=el.querySelector('.ldcv');bgAttach(el,'giris',cv?cv.nextSibling:el.firstChild);})();
// dünya yükleme ekranı
{const pl=pfLoadCard;pfLoadCard=function(on,pct,txt){pl(on,pct,txt);try{const bg=LD.el&&LD.el.querySelector('.ld-bg');if(bg&&on)bgAttach(bg,'yukleme');}catch(e){}};}
// giriş/kayıt ekranı
setInterval(()=>{try{const h=document.querySelector('.hsx');if(h&&!h.hidden)bgAttach(h,'giris');}catch(e){}},700);
// portal kahraman alanı: resim yüklenince tuval yerine resim
{const r=ptRender;ptRender=function(){r();try{const ph=document.querySelector('#portal .phero');if(ph){bgAttach(ph,'portal',ph.querySelector('.in'));}}catch(e){}};}
