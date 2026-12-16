// ================= LOBBY v2 (9.9.0): launcher-style main menu with news, server status and a cinematic frame =================
function lbNews(){const mm=document.getElementById('mainmenu');if(!mm||mm.querySelector('.lb-news'))return;
  const V=typeof OTUKEN_SURUM!=='undefined'?OTUKEN_SURUM:'';
  mm.insertAdjacentHTML('beforeend',`<aside class="lb-news" aria-label="Yenilikler"><header><span>Yenilikler</span><em>${V}</em></header>
    <article class="hot"><b>Yeni görünüm</b><p>Yeni lobi, gökyüzü ve uzak dağlar, düzenli yollar ve tarlalar, yenilenen karakter penceresi.</p></article>
    <article><b>Performans</b><p>Uzak ağaçlar hafif modele geçiyor, karakter zırhları tek parça çiziliyor. F8 ile performans göstergesi.</p></article>
    <article><b>Üç yeni bölge</b><p>Ay Ormanı, Kızıl Kanyon, Kara Yayla · Tepegöz, Altın Ejder, Kara Su İyesi.</p></article>
    <article><b>Yılbaşı etkinliği</b><p>Karlı köy, yılbaşı ağacı ve canavarlardan düşen Yılbaşı Hediyesi · 20 Ocak'a kadar.</p></article>
    <footer><i class="dot"></i><span id="lbSrv">Sunucu kontrol ediliyor…</span></footer></aside><div class="lb-vig" aria-hidden="true"></div>`);
  const f=mm.querySelector('.mfoot');if(f)f.textContent=`Sürüm ${V} · İlerlemen bu cihaza ve hesabına kaydedilir`;
  setTimeout(async()=>{const el=document.getElementById('lbSrv');if(!el)return;try{
      if(typeof NET!=='undefined'&&NET.ping>0){el.textContent=`Sunucu çevrimiçi · ${NET.ping} ms`;el.parentNode.classList.add('on');return;}
      const s=await fetch('sunucu.json?'+Date.now()).then(r=>r.json());const u=(s.ws||s.url||'').replace(/^ws/,'http');if(!u)throw 0;
      const base=u.replace(/\/ws.*$/,'');await fetch(base+'/ping',{mode:'no-cors',cache:'no-store'});
      await new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(r)));
      const t0=performance.now();await fetch(base+'/ping?t='+Date.now(),{mode:'no-cors',cache:'no-store'});
      const ms=typeof NET!=='undefined'&&NET.ping>0?NET.ping:Math.max(1,Math.round(performance.now()-t0));
      el.textContent=`Sunucu çevrimiçi · ${ms} ms`;el.parentNode.classList.add('on');}
    catch(e){el.textContent='Çevrimdışı oyun hazır';}},1800);}
{const t=setInterval(()=>{if(document.getElementById('mainmenu')&&typeof OTUKEN_SURUM!=='undefined'){clearInterval(t);try{lbNews();}catch(e){}}},300);}
{const st=document.createElement('style');st.textContent=`
#mainmenu .mcard{position:relative;z-index:2;padding:18px 24px 12px!important;width:min(470px,100%)!important;gap:10px!important;max-height:calc(100vh - 32px);overflow:auto;scrollbar-width:none;border-radius:22px;background:linear-gradient(180deg,#0d0b09d9,#080706e6)!important;backdrop-filter:blur(6px);
  border:1px solid #d8b26a44;box-shadow:0 30px 80px #000d,inset 0 1px 0 #ffe7a81f}
#mainmenu .mcard::before{content:"";position:absolute;left:0;top:24px;bottom:24px;width:2px;background:linear-gradient(#0000,#e8c46a,#0000)}
#mainmenu .mcard h1.logo{font-size:clamp(56px,10vh,88px)!important;margin:0!important}#mainmenu .mcard .tag{font-size:14px!important;margin:2px 0!important}#mainmenu .mbtns{gap:6px!important}#mainmenu .mbtns .mbtn,#mainmenu .mbtns button{padding-top:9px!important;padding-bottom:9px!important}
#mainmenu .mbtns button,#mainmenu .mbtns .btn{transition:transform .15s,box-shadow .15s,background .15s}
#mainmenu .mbtns button:hover{transform:translateX(4px);box-shadow:0 0 0 1px #e8c46a,0 8px 24px #000a,inset 0 0 30px #e8c46a1f}
.lb-news{position:absolute;right:28px;top:28px;width:min(330px,30vw);border-radius:18px;padding:14px 16px;background:linear-gradient(180deg,#0d0b09d9,#080706e6);backdrop-filter:blur(6px);
  border:1px solid #d8b26a44;box-shadow:0 30px 80px #000c;z-index:5}
.lb-news header{display:flex;justify-content:space-between;align-items:baseline;font:700 15px var(--display);letter-spacing:.14em;text-transform:uppercase;color:#f0cf8c;margin-bottom:8px}
.lb-news header em{font:800 11px var(--body);font-style:normal;color:#1a0e04;background:linear-gradient(180deg,#ffe9a8,#c9963e);border-radius:999px;padding:1px 9px;letter-spacing:.04em}
.lb-news article{padding:8px 10px;border-radius:12px;margin-bottom:6px;background:#ffffff08;border:1px solid #ffffff0d}.lb-news article.hot{background:linear-gradient(90deg,#e8c46a22,#ffffff06);border-color:#e8c46a55}
.lb-news b{font:700 13px var(--display);color:#fff1d0}.lb-news p{margin:3px 0 0;font-size:12px;line-height:1.45;color:#cdbf9c}
.lb-news footer{display:flex;align-items:center;gap:7px;margin-top:8px;font:700 11.5px var(--body);color:#9a8f78}.lb-news .dot{width:8px;height:8px;border-radius:50%;background:#7a7468}
.lb-news footer.on .dot{background:#6fdc8c;box-shadow:0 0 10px #6fdc8c}.lb-news footer.on{color:#bfe8c8}
.lb-vig{position:absolute;inset:0;pointer-events:none;z-index:0;background:radial-gradient(ellipse at 60% 45%,transparent 45%,#000a 100%),linear-gradient(180deg,#0006,transparent 18%,transparent 78%,#000b)}
@media (max-width:900px){.lb-news{display:none}}
`;document.head.appendChild(st);}
