// ================= DL1 v10.34: yükleme ekranında indirme göstergesi ve karakterler =================
// Oyunun indirdiği her dosya (model, doku, ses, betik) bayt bayt izlenir: yükleme ekranlarının sol altında o an inen dosya,
// ilerleme çubuğu, toplam indirilen MB, hız ve biten dosya sayısı görünür; oyuncu bir şeylerin indiğini görür.
// Yükleme ekranlarının iki yanında sitedeki sınıf görselleri durur.
const DL={act:new Map(),done:0,bytes:0,t0:performance.now(),last:'',el:null,id:0,hist:[],shown:false};
function dlName(u){try{const p=new URL(u,location.href).pathname.split('/').pop()||u;return decodeURIComponent(p).slice(0,34);}catch(e){return String(u).slice(0,34);}}
function dlWanted(u){return /\.(glb|gltf|webp|png|jpg|jpeg|js|mp3|ogg|wav|json|bin|woff2)(\?|$)/i.test(u)&&!/sunucu\.json|surum\.json/.test(u);}
{const of=window.fetch;window.fetch=async function(inp,init){const res=await of.apply(this,arguments);try{const u=typeof inp==='string'?inp:inp&&inp.url||'';
    if(!res.ok||!res.body||!dlWanted(u)||(init&&init.mode==='no-cors'))return res;
    const total=+res.headers.get('content-length')||0,id=++DL.id,it={n:dlName(u),got:0,total};DL.act.set(id,it);dlShow();
    const [a,b]=res.body.tee();(async()=>{const r=b.getReader();try{for(;;){const {done,value}=await r.read();if(done)break;it.got+=value.length;DL.bytes+=value.length;}}catch(e){}DL.act.delete(id);DL.done++;DL.last=it.n;dlShow();})();
    return new Response(a,{status:res.status,statusText:res.statusText,headers:res.headers});}catch(e){return res;}};}
// betik/resim gibi fetch dışı dosyalar: biten kaynaklar
try{new PerformanceObserver(l=>{for(const e of l.getEntries()){if(e.initiatorType==='fetch'||e.initiatorType==='xmlhttprequest'||!dlWanted(e.name))continue;DL.done++;DL.bytes+=e.transferSize||e.encodedBodySize||0;DL.last=dlName(e.name);}dlShow();}).observe({type:'resource',buffered:true});}catch(e){}
function dlLoadingOn(){const a=document.getElementById('loading'),b=document.getElementById('pfload');const vis=e=>e&&!e.hidden&&e.style.display!=='none'&&!e.classList.contains('off')&&getComputedStyle(e).display!=='none'&&getComputedStyle(e).visibility!=='hidden'&&+getComputedStyle(e).opacity>.05;return vis(a)||vis(b);}
function dlEnsure(){if(DL.el)return DL.el;const d=document.createElement('div');d.id='dlBox';d.setAttribute('role','status');d.setAttribute('aria-live','polite');
  d.innerHTML='<div class="dl-h"><i class="dl-sp"></i><b>İndiriliyor</b><span class="dl-n"></span></div><div class="dl-f"></div><div class="dl-bar"><i></i></div><div class="dl-s"></div>';document.body.appendChild(d);DL.el=d;return d;}
const dlMB=b=>(b/1048576).toFixed(b>104857600?0:1)+' MB';
function dlShow(){if(DL.q)return;DL.q=1;requestAnimationFrame(()=>{DL.q=0;try{const on=dlLoadingOn();const d=dlEnsure();d.classList.toggle('on',on);if(!on)return;
  const now=performance.now();DL.hist.push([now,DL.bytes]);while(DL.hist.length>2&&now-DL.hist[0][0]>2500)DL.hist.shift();const h0=DL.hist[0];const sp=now-h0[0]>300?(DL.bytes-h0[1])/((now-h0[0])/1000):0;
  let cur=null;for(const it of DL.act.values())if(!cur||it.total>cur.total)cur=it;
  d.querySelector('.dl-n').textContent=DL.act.size?`${DL.act.size} dosya`:'';
  d.querySelector('.dl-f').textContent=cur?cur.n+(cur.total?` · ${dlMB(cur.got)} / ${dlMB(cur.total)}`:` · ${dlMB(cur.got)}`):(DL.last?'Son: '+DL.last:'Hazırlanıyor…');
  const bar=d.querySelector('.dl-bar i');if(cur&&cur.total){bar.style.width=Math.min(100,cur.got/cur.total*100).toFixed(1)+'%';bar.parentNode.classList.remove('ind');}else{bar.style.width='35%';bar.parentNode.classList.add('ind');}
  d.querySelector('.dl-h b').textContent=DL.act.size?'İndiriliyor':'Hazırlanıyor';d.classList.toggle('idle',!DL.act.size);
  d.querySelector('.dl-s').textContent=`Toplam ${dlMB(DL.bytes)} · ${DL.done} dosya hazır`+(sp>1024?` · ${(sp/1048576).toFixed(1)} MB/sn`:'');}catch(e){}});}
setInterval(dlShow,400);
// yükleme ekranlarında sınıf görselleri
function dlChars(host){if(!host||host.querySelector(':scope>.dl-ch'))return;const c=document.createElement('div');c.className='dl-ch';c.setAttribute('aria-hidden','true');
  c.innerHTML='<div class="l"><img src="veri/ks_war.webp" alt=""><img src="veri/ks_nin.webp" alt=""></div><div class="r"><img src="veri/ks_sham.webp" alt=""><img src="veri/ks_sura.webp" alt=""></div>';const bg=host.querySelector(':scope>.bgimg')||host.querySelector(':scope>.ld-bg');if(bg&&bg.parentNode===host)bg.after(c);else host.prepend(c);}
setInterval(()=>{try{const a=document.getElementById('loading'),b=document.getElementById('pfload');if(a)dlChars(a);if(b)dlChars(b);}catch(e){}},500);
{const st=document.createElement('style');st.textContent=`
#dlBox{position:fixed;left:18px;bottom:18px;z-index:2147483000;width:min(340px,calc(100vw - 36px));padding:10px 12px 11px;border-radius:3px;pointer-events:none;opacity:0;transform:translateY(8px);transition:opacity .25s,transform .25s;
  font:13px/1.35 'Alegreya Sans',system-ui,sans-serif;color:#e9dcc2;background:linear-gradient(180deg,#1d1813f0,#100c09f2);border:1px solid #6e5436;box-shadow:0 0 0 1px #000,inset 0 0 0 1px #000,inset 0 0 0 2px #3a2c1e,0 12px 30px #000c}
#dlBox.on{opacity:1;transform:none}
#dlBox .dl-h{display:flex;align-items:center;gap:8px;font:700 12.5px 'Alegreya SC',serif;letter-spacing:.12em;color:#f0d9a8;text-transform:uppercase}
#dlBox .dl-h span{margin-left:auto;font:600 11.5px 'Alegreya Sans',sans-serif;letter-spacing:0;color:#b8a07a;text-transform:none}
#dlBox .dl-sp{width:12px;height:12px;border-radius:50%;border:2px solid #6a4a20;border-top-color:#ffd070;animation:dlsp .8s linear infinite}#dlBox.idle .dl-sp{animation-duration:1.6s}
@keyframes dlsp{to{transform:rotate(360deg)}}
#dlBox .dl-f{margin:6px 0 5px;color:#fff1d2;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;font-weight:600}
#dlBox .dl-bar{position:relative;height:7px;border-radius:2px;background:#070505;border:1px solid #000;box-shadow:0 0 0 1px #4a3a28;overflow:hidden}
#dlBox .dl-bar i{position:absolute;left:0;top:0;bottom:0;background:linear-gradient(180deg,#fff0a8,#e0a630 50%,#8a5a12);box-shadow:0 0 8px #ffc04a99;transition:width .25s}
#dlBox .dl-bar.ind i{animation:dlind 1.2s ease-in-out infinite}@keyframes dlind{0%{left:-35%}100%{left:100%}}
#dlBox .dl-s{margin-top:5px;font-size:11.5px;color:#a8977a}
.dl-ch{position:absolute;inset:0;pointer-events:none;z-index:0;overflow:hidden}
.dl-ch .l,.dl-ch .r{position:absolute;bottom:0;display:flex;align-items:flex-end}.dl-ch .l{left:max(0px,calc(50% - 760px))}.dl-ch .r{right:max(0px,calc(50% - 760px));flex-direction:row-reverse}
.dl-ch img{height:min(64vh,560px);width:auto;filter:drop-shadow(0 0 24px #000) drop-shadow(0 8px 30px #0009);animation:dlrise .9s cubic-bezier(.2,.8,.2,1) both}
.dl-ch img+img{height:min(54vh,470px);margin-left:-100px;filter:brightness(.7) drop-shadow(0 0 20px #000);position:relative;z-index:-1;animation-delay:.2s}.dl-ch .r img+img{margin-left:0;margin-right:-100px}
@keyframes dlrise{from{opacity:0;transform:translateY(26px)}to{opacity:1;transform:none}}
#pfload>.pfl-c,#loading>.ldbox,#loading>.lcard{z-index:2}
@media (max-width:1000px){.dl-ch img+img{display:none}.dl-ch img{height:42vh;opacity:.5}}
@media (max-width:640px){.dl-ch{display:none}}
`;document.head.appendChild(st);}
