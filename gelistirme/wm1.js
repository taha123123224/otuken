// ================= WM1 v10.24: pencere yerleşimi =================
// Açılan oyun pencereleri ekranda düzgün sıralanır: ilk pencere ortaya, sonrakiler yan yana (sığmazsa basamaklı), hiçbiri
// alt çubuğun ya da ekranın altına taşmaz. Kullanıcı bir pencereyi sürüklerse o konum korunur. Beceriler penceresi
// genişletildi ve yatay kaydırma kaldırıldı (satırlar pencereye sığar).
const WM={order:[],moved:new Set()};
function wmPlace(){if(innerWidth<760)return;const vis=WM.order.filter(p=>!p.hidden&&p.offsetParent!==null);if(!vis.length)return;
  const top=116,bottom=innerHeight-128,gap=34;const ws=vis.map(p=>p.getBoundingClientRect().width||360);const tot=ws.reduce((a,b)=>a+b,0)+gap*(vis.length-1);
  let x=Math.max(10,(innerWidth-tot)/2);const fit=tot<=innerWidth-20;
  vis.forEach((p,i)=>{if(WM.moved.has(p))return;const h=Math.min(p.getBoundingClientRect().height||400,bottom-top);p.style.maxHeight=(bottom-top)+'px';
    let L,Tp;if(fit){L=x;x+=ws[i]+gap;Tp=Math.max(top,Math.min(top+20,bottom-h));}else{L=Math.min(innerWidth-ws[i]-10,40+i*46);Tp=Math.min(top+i*34,bottom-h);}
    p.style.left=Math.round(L)+'px';p.style.top=Math.round(Tp)+'px';p.style.right='auto';p.style.bottom='auto';p.style.transform='none';});}
{const obs=new MutationObserver(ms=>{let ch=false;for(const m of ms){const p=m.target;if(!p.classList||!p.classList.contains('panel'))continue;
    if(!p.hidden){WM.order=WM.order.filter(x=>x!==p);WM.order.push(p);WM.moved.delete(p);ch=true;}else{WM.order=WM.order.filter(x=>x!==p);ch=true;}}
  if(ch)requestAnimationFrame(()=>requestAnimationFrame(wmPlace));});
  const go=()=>{document.querySelectorAll('.panel').forEach(p=>obs.observe(p,{attributes:true,attributeFilter:['hidden']}));};go();setTimeout(go,4000);}
// sürüklenen pencere kullanıcıya ait
addEventListener('pointerdown',e=>{const h=e.target.closest&&e.target.closest('.panel>header');if(h&&!e.target.closest('button')){const p=h.parentElement;const t=setTimeout(()=>WM.moved.add(p),120);addEventListener('pointerup',()=>clearTimeout(t),{once:true});}},true);
addEventListener('resize',()=>{WM.moved.clear();wmPlace();});
{const st=document.createElement('style');st.textContent=`
#p-skill{width:min(430px,calc(100vw - 24px))!important}#p-skill .body,#b-skill{overflow-x:hidden!important}

.panel{max-height:calc(100vh - 230px)}`;document.head.appendChild(st);}
