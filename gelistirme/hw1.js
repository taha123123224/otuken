// ================= HW1 v10.35: donanım hızlandırma (ekran kartı) denetimi ve rehberi =================
// Oyun açılınca tarayıcının ekran kartını kullanıp kullanmadığı denetlenir. Kullanmıyorsa (yazılım çizimi: SwiftShader,
// llvmpipe, "Microsoft Basic Render") ya da WebGL kapalıysa, tarayıcıya göre adım adım tarif çıkar: ayar sayfasının adresi
// (kopyala düğmesiyle; tarayıcılar bu adreslere bağlantıyla gitmeye izin vermez), açılacak seçenek, yeniden başlatma,
// hâlâ olmazsa sürücü indirme bağlantıları. "Tekrar denetle" ile sonuç anında görülür. Açıksa küçük yeşil onay çıkar.
const HWK={el:null,res:null};
function hwCheck(){const r={ok:false,gl:false,sw:false,name:''};try{const c=document.createElement('canvas');let gl=c.getContext('webgl2',{failIfMajorPerformanceCaveat:true})||c.getContext('webgl',{failIfMajorPerformanceCaveat:true});
  let caveat=false;if(!gl){gl=c.getContext('webgl2')||c.getContext('webgl');caveat=!!gl;}if(!gl)return r;r.gl=true;
  const d=gl.getExtension('WEBGL_debug_renderer_info');r.name=String(d?gl.getParameter(d.UNMASKED_RENDERER_WEBGL):gl.getParameter(gl.RENDERER)||'');
  r.sw=caveat||/swiftshader|llvmpipe|software|basic render|mesa offscreen/i.test(r.name);r.ok=!r.sw;try{const l=gl.getExtension('WEBGL_lose_context');l&&l.loseContext();}catch(e){}}catch(e){}return r;}
function hwBrowser(){const u=navigator.userAgent;if(/Edg\//.test(u))return 'edge';if(/OPR\/|Opera/.test(u))return 'opera';if(/Firefox\//.test(u))return 'firefox';if(/Chrome\//.test(u))return 'chrome';return 'diger';}
function hwSteps(b){const cp=a=>`<code>${a}</code><button class="hw-cp" data-cp="${a}">Kopyala</button>`;
  if(b==='firefox')return [`Adres çubuğuna yaz ve Enter'a bas: ${cp('about:preferences#general')}`,`Aşağıda <b>Performans</b> bölümünde <b>"Önerilen performans ayarlarını kullan"</b> kutusunun işaretini kaldır.`,`<b>"Kullanılabildiğinde donanım hızlandırmasını kullan"</b> kutusunu işaretle.`,`Firefox'u tamamen kapatıp yeniden aç.`];
  const ad=b==='edge'?'edge://settings/system':b==='opera'?'opera://settings/system':'chrome://settings/system',fl=b==='edge'?'edge://flags/#ignore-gpu-blocklist':b==='opera'?'opera://flags/#ignore-gpu-blocklist':'chrome://flags/#ignore-gpu-blocklist';
  const nm=b==='edge'?'Edge':b==='opera'?'Opera':'Chrome';
  return [`Adres çubuğuna yaz ve Enter'a bas: ${cp(ad)}`,`<b>"Kullanılabilir olduğunda grafik hızlandırmayı kullan"</b> seçeneğini <b>aç</b> (mavi).`,`Hemen yanında çıkan <b>"Yeniden başlat"</b> düğmesine bas. ${nm} kapanıp açılır; ÖTÜKEN'e geri dön.`,
    `Hâlâ bu uyarı çıkıyorsa: ${cp(fl)} sayfasında <b>"Override software rendering list"</b> seçeneğini <b>Enabled</b> yap ve yeniden başlat.`,
    `Yine olmazsa ekran kartı sürücünü güncelle: <a href="https://www.amd.com/tr/support/download/drivers.html" target="_blank" rel="noopener">AMD</a> · <a href="https://www.nvidia.com/tr-tr/drivers/" target="_blank" rel="noopener">NVIDIA</a> · <a href="https://www.intel.com.tr/content/www/tr/tr/support/detect.html" target="_blank" rel="noopener">Intel</a>`];}
function hwShow(force){const r=HWK.res=hwCheck();if(r.ok&&!force){hwOkBadge(r);return;}let el=HWK.el;
  if(!el){el=document.createElement('div');el.id='hwBox';el.setAttribute('role','dialog');el.setAttribute('aria-modal','true');el.setAttribute('aria-labelledby','hwT');document.body.appendChild(el);HWK.el=el;
    el.addEventListener('click',e=>{const t=e.target;if(t.dataset.cp){navigator.clipboard&&navigator.clipboard.writeText(t.dataset.cp).then(()=>{t.textContent='Kopyalandı ✓';setTimeout(()=>t.textContent='Kopyala',1600);}).catch(()=>{});}
      if(t.dataset.hw==='x'){el.hidden=true;try{sessionStorage.setItem('hwGec','1');}catch(x){}}if(t.dataset.hw==='re'){const r2=hwCheck();if(r2.ok){el.hidden=true;hwOkBadge(r2);}else{const s=el.querySelector('.hw-st');s.textContent='Hâlâ kapalı görünüyor. Tarayıcıyı tamamen kapatıp açtığından emin ol.';s.classList.add('bad');}}});}
  const b=hwBrowser();el.hidden=false;
  el.innerHTML=`<div class="hw-in"><div class="hw-h"><span class="hw-ic">!</span><div><h2 id="hwT">${r.gl?'Ekran kartın kullanılmıyor':'Tarayıcıda 3B grafik kapalı'}</h2><p>${r.gl?'Tarayıcın oyunu ekran kartı yerine işlemciyle çiziyor; ÖTÜKEN bu yüzden takılır, bulanık görünür. Aşağıdaki ayarı bir kez aç, oyun çok daha akıcı ve net olur.':'WebGL kapalı ya da desteklenmiyor. Aşağıdaki ayarı açman gerekiyor.'}</p></div></div>
    <ol class="hw-ol">${hwSteps(b).map(x=>`<li>${x}</li>`).join('')}</ol>
    <div class="hw-st">${r.name?'Şu an kullanılan: '+r.name.replace(/</g,''):''}</div>
    <div class="hw-b"><button class="btn" data-hw="x">Şimdilik geç</button><button class="btn pri" data-hw="re">Tekrar denetle</button></div></div>`;}
function hwOkBadge(r){if(sessionStorage.getItem&&(()=>{try{return sessionStorage.getItem('hwOk')}catch(e){return null}})())return;try{sessionStorage.setItem('hwOk','1');}catch(e){}
  const d=document.createElement('div');d.id='hwOk';d.innerHTML='<b>✓</b> Ekran kartı kullanılıyor';d.title=r.name||'';document.body.appendChild(d);setTimeout(()=>d.classList.add('on'),50);setTimeout(()=>{d.classList.remove('on');setTimeout(()=>d.remove(),600);},4200);}
// açılışta bir kez (oturum başına; "geç" denirse bu oturumda yeniden sorulmaz)
setTimeout(()=>{try{if((()=>{try{return sessionStorage.getItem('hwGec')}catch(e){return null}})())return;hwShow(false);}catch(e){}},1800);
{const st=document.createElement('style');st.textContent=`
#hwBox{position:fixed;inset:0;z-index:2147483100;display:grid;place-items:center;background:#000a;backdrop-filter:blur(3px);padding:16px}#hwBox[hidden]{display:none}
#hwBox .hw-in{width:min(620px,100%);max-height:calc(100vh - 32px);overflow:auto;padding:20px 22px 18px;border-radius:3px;color:#e9dcc2;font:15px/1.5 'Alegreya Sans',system-ui,sans-serif;
  background:linear-gradient(180deg,#1d1813,#100c09);border:1px solid #6e5436;box-shadow:0 0 0 1px #000,inset 0 0 0 1px #000,inset 0 0 0 2px #3a2c1e,0 20px 60px #000}
#hwBox .hw-h{display:flex;gap:14px;align-items:flex-start}#hwBox .hw-ic{flex:none;width:40px;height:40px;border-radius:50%;display:grid;place-items:center;font:800 22px 'Alegreya Sans';color:#2a1606;background:linear-gradient(180deg,#ffe2a0,#d8962a)}
#hwBox h2{margin:2px 0 4px;font:700 21px 'Alegreya SC',serif;color:#ffe2a8}#hwBox p{margin:0;color:#cbb994}
#hwBox .hw-ol{margin:14px 0 8px;padding-left:22px;display:flex;flex-direction:column;gap:9px}#hwBox li{padding-left:4px}#hwBox li::marker{color:#e0b060;font-weight:800}
#hwBox code{display:inline-block;padding:1px 7px;margin:0 4px 0 2px;border-radius:2px;background:#070505;border:1px solid #4a3826;color:#ffd88a;font:600 13.5px ui-monospace,Consolas,monospace}
#hwBox .hw-cp{padding:2px 9px;border-radius:2px;border:1px solid #6e5538;background:linear-gradient(180deg,#3a2c22,#1c1510);color:#f0dfb8;font:600 12px 'Alegreya Sans';cursor:pointer}
#hwBox a{color:#8fd0ff}#hwBox .hw-st{min-height:18px;font-size:12.5px;color:#8f8068}#hwBox .hw-st.bad{color:#ff9a7a}
#hwBox .hw-b{display:flex;justify-content:flex-end;gap:10px;margin-top:12px}#hwBox .hw-b .btn{padding:9px 16px;cursor:pointer}
#hwOk{position:fixed;left:50%;top:14px;transform:translate(-50%,-30px);opacity:0;z-index:2147483100;padding:7px 14px;border-radius:2px;background:#0f1d12ee;border:1px solid #4ac07a;color:#c8f5d8;font:600 13px 'Alegreya Sans',sans-serif;transition:all .4s;pointer-events:none}
#hwOk.on{transform:translate(-50%,0);opacity:1}#hwOk b{color:#5ee07a}`;document.head.appendChild(st);}
