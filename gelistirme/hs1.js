// ================= HESAP (10.5.0): Ötüken account, sign-in screen, cloud saves, new lobby =================
// Accounts live on the game server (Cloudflare Worker: /hesap/*). Username + password (PBKDF2 on the server), a 30-day
// session token, and a cloud copy of the four character slots so progress follows the player to any device.
// Guests can still play; their progress stays on this device and is adopted by the first account they create.
const HS={base:null,tok:null,ad:null,uid:null,guest:false,ok:false,lastPush:'',busy:false,online:null};
try{let w=window.OTUKEN_SUNUCU||'';try{const q=new URLSearchParams(location.search).get('sunucu');if(q)w=q;}catch(e){}if(/^wss?:\/\//.test(w))HS.base=w.replace(/^ws/,'http').replace(/\/$/,'');}catch(e){}
try{HS.tok=localStorage.getItem('otk_tok')||sessionStorage.getItem('otk_tok');HS.ad=localStorage.getItem('otk_ad')||sessionStorage.getItem('otk_ad');HS.guest=sessionStorage.getItem('otk_misafir')==='1';}catch(e){}
async function hsApi(path,o){o=o||{};const h={'content-type':'application/json'};if(HS.tok&&o.auth!==false)h.authorization='Bearer '+HS.tok;
  const r=await fetch(HS.base+'/hesap/'+path,{method:o.m||'GET',headers:h,body:o.b==null?undefined:(typeof o.b==='string'?o.b:JSON.stringify(o.b)),keepalive:!!o.keep,cache:'no-store'});
  let j=null;try{j=await r.json();}catch(e){}return j||{ok:false,code:'ag'};}
const HS_ERR={ad_gecersiz:'Kullanıcı adı 3–16 karakter olmalı; harf, rakam ve _ kullanabilirsin.',sifre_kisa:'Şifre en az 6 karakter olmalı.',ad_alinmis:'Bu kullanıcı adı alınmış.',
  yanlis:'Kullanıcı adı ya da şifre yanlış.',yasakli:'Bu hesap yönetici tarafından yasaklandı.',cok_deneme:'Çok fazla deneme yaptın. Birkaç dakika sonra tekrar dene.',ag:'Sunucuya ulaşılamadı. İnternet bağlantını kontrol et.',oturum:'Oturumun sona erdi, tekrar giriş yap.',bozuk:'Bir şeyler ters gitti, tekrar dene.'};
// ---- cloud saves ----
function hsBundle(){const o={v:1,slots:[],last:null};try{for(let i=0;i<SLOT_COUNT;i++)o.slots.push(store.getItem(slotKey(i)));o.last=store.getItem(LAST_KEY);}catch(e){}return o;}
function hsPlayed(s){try{const j=JSON.parse(s);return j&&j.p&&j.p.played||0;}catch(e){return -1;}}
async function hsSync(){if(!HS.ok||!HS.base||HS.busy)return;HS.busy=true;try{const r=await hsApi('kayitlar');if(!r.ok){if(r.code==='oturum')hsLogout(true);return;}
    let cloud=null;try{cloud=r.veri?JSON.parse(r.veri):null;}catch(e){}
    if(cloud&&cloud.slots){for(let i=0;i<SLOT_COUNT;i++){const c=cloud.slots[i],l=store.getItem(slotKey(i));if(c&&(!l||hsPlayed(c)>hsPlayed(l)))store.setItem(slotKey(i),c);}
      if(cloud.last!=null&&!store.getItem(LAST_KEY))store.setItem(LAST_KEY,cloud.last);}
    await hsPush(true);if(state==='menu')renderMenu();}finally{HS.busy=false;}}
async function hsPush(force,keep){if(!HS.ok||!HS.base)return;const b=JSON.stringify(hsBundle());if(!force&&b===HS.lastPush)return;
  const r=await hsApi('kayitlar',{m:'PUT',b,keep});if(r.ok){HS.lastPush=b;hsChip();}}
setInterval(()=>{if(HS.ok)hsPush(false).catch(()=>{});},30000);
addEventListener('visibilitychange',()=>{if(document.hidden&&HS.ok){try{if(P&&state==='play')save();}catch(e){}hsPush(false,true).catch(()=>{});}});
addEventListener('pagehide',()=>{if(HS.ok)hsPush(false,true).catch(()=>{});});
{const gm=goMenu;goMenu=function(){gm();if(HS.ok)hsPush(false).catch(()=>{});hsGate();};}
// ---- session ----
function hsAdopt(r,remember){HS.tok=r.token;HS.ad=r.ad;HS.uid=r.uid;HS.ok=true;HS.guest=false;
  const S=remember?localStorage:sessionStorage;try{localStorage.removeItem('otk_tok');sessionStorage.removeItem('otk_tok');S.setItem('otk_tok',r.token);S.setItem('otk_ad',r.ad);localStorage.setItem('otk_hatirla',remember?'1':'0');sessionStorage.removeItem('otk_misafir');}catch(e){}
  // the online identity (friends, clan, presence) follows the account
  try{const owner=localStorage.getItem('otk_owner');const k=String(r.ad).toLocaleLowerCase('tr');
    if(owner&&owner!==k){for(let i=0;i<SLOT_COUNT;i++)store.removeItem(slotKey(i));store.removeItem(LAST_KEY);}
    localStorage.setItem('otk_owner',k);
    if(r.uid&&r.key&&(NET.uid!==r.uid||NET.key!==r.key)){localStorage.setItem('otk_uid',r.uid);localStorage.setItem('otk_key',r.key);NET.uid=r.uid;NET.key=r.key;try{if(NET.ws)NET.ws.close();}catch(e){}}}catch(e){}
  hsChip();hsSync().catch(()=>{});}
async function hsLogout(expired){try{if(!expired&&HS.ok){if(P&&state==='play')save();await hsPush(false).catch(()=>{});await hsApi('cikis',{m:'POST'}).catch(()=>{});}}catch(e){}
  HS.ok=false;HS.tok=null;try{localStorage.removeItem('otk_tok');sessionStorage.removeItem('otk_tok');for(let i=0;i<SLOT_COUNT;i++)store.removeItem(slotKey(i));store.removeItem(LAST_KEY);}catch(e){}
  if(state==='play')goMenu();else{hsChip();hsGate();}if(expired)hsShow('giris',HS_ERR.oturum);}
// ---- the sign-in screen ----
function hsBuild(){if(document.getElementById('hsx'))return;const d=document.createElement('div');d.id='hsx';d.className='hsx';d.hidden=true;
  d.innerHTML=`<canvas class="hsx-fx" id="hsxFx"></canvas><div class="hsx-shade"></div>
  <section class="hsx-brand">
    <svg class="hsx-sigil" viewBox="0 0 120 120" aria-hidden="true"><defs><linearGradient id="hsg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffe2a0"/><stop offset="1" stop-color="#a87a2c"/></linearGradient></defs>
      <circle cx="60" cy="60" r="56" fill="none" stroke="url(#hsg)" stroke-width="1.5" opacity=".7"/><circle cx="60" cy="60" r="47" fill="none" stroke="url(#hsg)" stroke-width=".8" stroke-dasharray="2 5" opacity=".6"/>
      <path d="M60 18 L66 50 L98 60 L66 70 L60 102 L54 70 L22 60 L54 50 Z" fill="url(#hsg)" opacity=".92"/><circle cx="60" cy="60" r="7" fill="#0b0d14" stroke="url(#hsg)" stroke-width="2"/></svg>
    <div class="hsx-runes">𐰇𐱅𐰜𐰤 · 𐰋𐰆𐰔𐰴𐰆𐰺𐱃</div>
    <h1 class="hsx-logo">ÖTÜKEN</h1><div class="hsx-sub">Bozkurt'un Destanı</div>
    <ul class="hsx-feat"><li><b>4</b><span>sınıf, her birinin kendi dövüş tarzı</span></li><li><b>13</b><span>bölge, dört köy, metin taşları ve patronlar</span></li><li><b>∞</b><span>çevrim içi kanallar, klanlar ve arkadaşlar</span></li></ul>
  </section>
  <section class="hsx-card" role="dialog" aria-label="Hesap">
    <div class="hsx-tabs" role="tablist"><button type="button" data-t="giris" class="on">Giriş Yap</button><button type="button" data-t="kayit">Kayıt Ol</button><i class="hsx-ind"></i></div>
    <form id="hsxForm" novalidate autocomplete="on">
      <label class="hsx-f"><span>Kullanıcı adı</span><div class="hsx-in"><svg viewBox="0 0 24 24"><path d="M12 12a4.5 4.5 0 1 0 0-9 4.5 4.5 0 0 0 0 9Zm0 2c-4.4 0-8 2.2-8 5v2h16v-2c0-2.8-3.6-5-8-5Z"/></svg><input id="hsxAd" name="username" autocomplete="username" maxlength="16" spellcheck="false" placeholder="ör. Gökbörü"></div></label>
      <label class="hsx-f"><span>Şifre</span><div class="hsx-in"><svg viewBox="0 0 24 24"><path d="M17 9V7A5 5 0 0 0 7 7v2H5v12h14V9h-2ZM9 7a3 3 0 0 1 6 0v2H9V7Z"/></svg><input id="hsxPw" type="password" name="password" autocomplete="current-password" maxlength="72" placeholder="••••••"><button type="button" class="hsx-eye" aria-label="Şifreyi göster">👁</button></div><em class="hsx-caps" hidden>Büyük harf kilidi açık</em></label>
      <label class="hsx-f hsx-k"><span>Şifre (tekrar)</span><div class="hsx-in"><svg viewBox="0 0 24 24"><path d="M17 9V7A5 5 0 0 0 7 7v2H5v12h14V9h-2ZM9 7a3 3 0 0 1 6 0v2H9V7Z"/></svg><input id="hsxPw2" type="password" autocomplete="new-password" maxlength="72" placeholder="••••••"></div></label>
      <div class="hsx-meter hsx-k"><i></i><span></span></div>
      <label class="hsx-chk"><input type="checkbox" id="hsxRem" checked><span>Beni hatırla</span></label>
      <div class="hsx-err" id="hsxErr" role="alert"></div>
      <button class="hsx-go" id="hsxGo" type="submit"><span>Giriş Yap</span></button>
    </form>
    <div class="hsx-or"><span>ya da</span></div>
    <button class="hsx-guest" id="hsxGuest" type="button">Misafir olarak oyna</button>
    <p class="hsx-note">Hesapla karakterlerin buluta kaydedilir ve her cihazda seni bekler. Misafir ilerlemesi yalnızca bu cihazda kalır; sonradan hesap açarsan hesabına taşınır.</p>
  </section>
  <footer class="hsx-foot"><span class="hsx-srv" id="hsxSrv"><i></i>Sunucu kontrol ediliyor</span><span>Sürüm ${window.OTUKEN_SURUM||''}</span></footer>`;
  document.body.appendChild(d);
  let mode='giris';const $q=s=>d.querySelector(s),err=$q('#hsxErr'),go=$q('#hsxGo');
  const setMode=m=>{mode=m;d.classList.toggle('kayit',m==='kayit');d.querySelectorAll('.hsx-tabs button').forEach(b=>b.classList.toggle('on',b.dataset.t===m));go.querySelector('span').textContent=m==='kayit'?'Hesap Oluştur':'Giriş Yap';
    $q('#hsxPw').autocomplete=m==='kayit'?'new-password':'current-password';err.textContent='';};
  d.querySelectorAll('.hsx-tabs button').forEach(b=>b.onclick=()=>setMode(b.dataset.t));HS.setMode=setMode;
  $q('.hsx-eye').onclick=()=>{const i=$q('#hsxPw');i.type=i.type==='password'?'text':'password';$q('#hsxPw2').type=i.type;};
  const caps=e=>{$q('.hsx-caps').hidden=!(e.getModifierState&&e.getModifierState('CapsLock'));};$q('#hsxPw').addEventListener('keyup',caps);$q('#hsxPw').addEventListener('keydown',caps);
  $q('#hsxPw').addEventListener('input',()=>{const v=$q('#hsxPw').value;let s=0;if(v.length>=6)s++;if(v.length>=10)s++;if(/[A-ZÇĞİÖŞÜ]/.test(v)&&/[a-zçğıöşü]/.test(v))s++;if(/\d/.test(v))s++;if(/[^A-Za-z0-9ÇĞİÖŞÜçğıöşü]/.test(v))s++;
    const m=$q('.hsx-meter');m.style.setProperty('--s',Math.min(5,s)/5);m.querySelector('span').textContent=v?['Çok zayıf','Zayıf','Orta','İyi','Güçlü','Çok güçlü'][s]:'';m.dataset.s=s;});
  d.addEventListener('keydown',e=>e.stopPropagation());
  $q('#hsxForm').onsubmit=async e=>{e.preventDefault();if(go.disabled)return;err.textContent='';const ad=$q('#hsxAd').value.trim(),pw=$q('#hsxPw').value;
    if(!/^[A-Za-z0-9_ÇĞİÖŞÜçğıöşü]{3,16}$/.test(ad)){err.textContent=HS_ERR.ad_gecersiz;return;}if(pw.length<6){err.textContent=HS_ERR.sifre_kisa;return;}
    if(mode==='kayit'&&pw!==$q('#hsxPw2').value){err.textContent='Şifreler aynı değil.';return;}
    if(!HS.base){err.textContent=HS_ERR.ag;return;}
    go.disabled=true;d.classList.add('wait');try{const b={ad,sifre:pw};if(mode==='kayit'){b.uid=NET.uid;b.key=NET.key;}
      const r=await hsApi(mode==='kayit'?'kayit':'giris',{m:'POST',b,auth:false});
      if(!r.ok){err.textContent=(r.code==='yasakli'&&r.neden)?(`Hesabın yasaklandı: ${r.neden}${r.bitis>0?' (Bitiş: '+new Date(r.bitis).toLocaleString('tr-TR')+')':' (Kalıcı)'}`):(HS_ERR[r.code]||HS_ERR.bozuk);d.querySelector('.hsx-card').classList.remove('shake');void d.offsetWidth;d.querySelector('.hsx-card').classList.add('shake');return;}
      $q('#hsxPw').value='';$q('#hsxPw2').value='';hsAdopt(r,$q('#hsxRem').checked);try{toast(mode==='kayit'?'Hesabın oluşturuldu':'Hoş geldin, '+r.ad,mode==='kayit'?'Karakterlerin artık buluta kaydediliyor':'Karakterlerin eşitleniyor');}catch(_){}
      hsHide();}catch(x){err.textContent=HS_ERR.ag;}finally{go.disabled=false;d.classList.remove('wait');}};
  $q('#hsxGuest').onclick=()=>{HS.guest=true;try{sessionStorage.setItem('otk_misafir','1');}catch(e){}hsHide();};
  hsFx();}
function hsShow(m,msg){hsBuild();const d=document.getElementById('hsx');d.hidden=false;document.body.classList.add('hsx-on');$('#mainmenu').hidden=true;if(m&&HS.setMode)HS.setMode(m);if(msg)d.querySelector('#hsxErr').textContent=msg;
  setTimeout(()=>{try{if(!MB.on)d.querySelector('#hsxAd').focus();}catch(e){}},60);hsSrv();}
function hsHide(){const d=document.getElementById('hsx');if(d){d.classList.add('out');setTimeout(()=>{d.hidden=true;d.classList.remove('out');},420);}document.body.classList.remove('hsx-on');if(state==='menu'){$('#mainmenu').hidden=false;renderMenu();}hsChip();}
function hsGate(){if(state!=='menu')return;if(!HS.ok&&!HS.guest)hsShow();else hsChip();}
async function hsSrv(){const el=document.getElementById('hsxSrv');if(!el||!HS.base)return;try{const r=await fetch(HS.base+'/durum',{cache:'no-store'});const j=await r.json();HS.online=j.baglanti||0;el.className='hsx-srv on';el.innerHTML=`<i></i>Sunucu açık · ${HS.online} oyuncu bağlı`;}
  catch(e){el.className='hsx-srv off';el.innerHTML='<i></i>Sunucuya ulaşılamıyor · misafir olarak oynayabilirsin';}}
// drifting embers behind the sign-in card (2D canvas, ~60 particles; paused when hidden)
function hsFx(){const c=document.getElementById('hsxFx');if(!c)return;const g=c.getContext('2d');let W=0,H=0;const P=[];const rs=()=>{W=c.width=innerWidth;H=c.height=innerHeight;};rs();addEventListener('resize',rs);
  for(let i=0;i<60;i++)P.push({x:Math.random(),y:Math.random(),r:.6+Math.random()*1.8,v:.008+Math.random()*.02,s:Math.random()*6});
  const tick=t=>{requestAnimationFrame(tick);if(document.getElementById('hsx').hidden)return;g.clearRect(0,0,W,H);for(const p of P){p.y-=p.v/60;if(p.y<-.02){p.y=1.02;p.x=Math.random();}const x=(p.x+Math.sin(t/2400+p.s)*.012)*W,y=p.y*H,a=.25+.45*Math.sin(t/700+p.s*3)**2;
      g.fillStyle=`rgba(255,${170+((p.s*20)|0)%60},90,${a*.8})`;g.beginPath();g.arc(x,y,p.r,0,6.283);g.fill();}};requestAnimationFrame(tick);}
// ---- account chip in the lobby ----
function hsChip(){let c=document.getElementById('hsChip');if(!c){c=document.createElement('div');c.id='hsChip';c.className='hs-chip';document.body.appendChild(c);
    c.addEventListener('click',e=>{const a=e.target.closest('[data-hs]');if(!a)return;const k=a.dataset.hs;if(k==='out')hsLogout(false);else if(k==='in')hsShow('giris');else if(k==='new')hsShow('kayit');});}
  const vis=state==='menu'&&document.getElementById('hsx')?.hidden!==false;c.hidden=!vis;if(!vis)return;
  if(HS.ok){const synced=!!HS.lastPush;c.innerHTML=`<span class="hs-av">${esc((HS.ad||'?')[0].toLocaleUpperCase('tr'))}</span><span class="hs-nm"><b>${esc(HS.ad)}</b><small class="${synced?'ok':''}">${synced?'☁ Bulut kaydı güncel':'☁ Eşitleniyor…'}</small></span><button data-hs="out" class="hs-out">Çıkış</button>`;}
  else c.innerHTML=`<span class="hs-av g">M</span><span class="hs-nm"><b>Misafir</b><small>İlerleme bu cihazda</small></span><button data-hs="new" class="hs-out pri">Hesap Aç</button><button data-hs="in" class="hs-out">Giriş</button>`;}
setInterval(()=>{try{const d=document.getElementById('hsx');if(d&&!d.hidden&&state!=='menu'){d.hidden=true;document.body.classList.remove('hsx-on');}hsChip();}catch(e){}},400);
// resume a remembered session on start (offline: keep playing with the local copy)
(async()=>{if(!HS.tok||!HS.base)return;try{const r=await hsApi('ben');if(r.ok){HS.ok=true;HS.ad=r.ad;HS.uid=r.uid;hsChip();hsSync().catch(()=>{});if(state==='menu'){hsHide();}}
  else if(r.code==='oturum'){HS.tok=null;try{localStorage.removeItem('otk_tok');sessionStorage.removeItem('otk_tok');}catch(e){}if(state==='menu'&&!HS.guest)hsShow('giris',HS_ERR.oturum);}
  else{HS.ok=true;hsChip();}}catch(e){HS.ok=true;hsChip();}})();
if(HS.tok)HS.ok=true; // optimistic until the server answers, so the menu does not flash the sign-in screen
// ---- styles: sign-in screen + new lobby ----
{const st=document.createElement('style');st.textContent=`
.hsx{position:fixed;inset:0;z-index:60;display:grid;grid-template-columns:minmax(0,1.15fr) minmax(360px,440px);align-items:center;gap:clamp(24px,5vw,90px);padding:0 clamp(24px,7vw,120px);color:#ece4d4;font-family:'Alegreya Sans',system-ui,sans-serif;animation:hsxIn .6s ease both}
.hsx.out{animation:hsxOut .42s ease both}@keyframes hsxIn{from{opacity:0}to{opacity:1}}@keyframes hsxOut{to{opacity:0;transform:scale(1.01)}}
.hsx-fx{position:absolute;inset:0;pointer-events:none;z-index:0}
.hsx-shade{position:absolute;inset:0;z-index:0;pointer-events:none;background:radial-gradient(ellipse 70% 90% at 72% 50%,rgba(6,8,14,.25),rgba(6,8,14,.82) 70%),linear-gradient(90deg,rgba(5,6,10,.72),rgba(5,6,10,.15) 45%,rgba(5,6,10,.55))}
.hsx-brand,.hsx-card,.hsx-foot{position:relative;z-index:1}
.hsx-brand{align-self:center;max-width:620px}
.hsx-sigil{width:84px;height:84px;filter:drop-shadow(0 0 18px rgba(255,190,90,.35));animation:hsxSpin 60s linear infinite}@keyframes hsxSpin{to{transform:rotate(360deg)}}
.hsx-runes{font-family:'Noto Sans Old Turkic',serif;letter-spacing:.3em;color:#c9a75e;opacity:.75;margin:18px 0 6px;font-size:15px}
.hsx-logo{font-family:'Cinzel',serif;font-weight:700;font-size:clamp(56px,8.4vw,128px);line-height:1.18;padding-top:.06em;margin:0;letter-spacing:.06em;background:linear-gradient(180deg,#fff3d0 0%,#f0cd82 38%,#b07c2e 72%,#6e4a1a 100%);-webkit-background-clip:text;background-clip:text;color:transparent;filter:drop-shadow(0 6px 24px rgba(0,0,0,.65)) drop-shadow(0 0 30px rgba(255,180,80,.18))}
.hsx-sub{font-family:'Marcellus SC',serif;font-size:clamp(16px,1.6vw,22px);letter-spacing:.42em;text-transform:uppercase;color:#e3cf9e;margin:14px 0 34px;opacity:.92}
.hsx-feat{list-style:none;padding:0;margin:0;display:grid;gap:12px;max-width:470px}
.hsx-feat li{display:flex;align-items:center;gap:14px;font-size:16px;color:#d8cfbd}
.hsx-feat b{flex:none;width:44px;height:44px;border-radius:12px;display:grid;place-items:center;font-family:'Cinzel',serif;color:#ffd890;background:linear-gradient(160deg,rgba(255,210,130,.16),rgba(255,210,130,.03));border:1px solid rgba(232,192,110,.28);font-size:18px}
.hsx-card{background:linear-gradient(170deg,rgba(26,24,30,.86),rgba(12,12,18,.9));border:1px solid rgba(232,192,110,.26);border-radius:20px;padding:26px 28px 22px;backdrop-filter:blur(14px) saturate(1.2);-webkit-backdrop-filter:blur(14px) saturate(1.2);
  box-shadow:0 30px 80px rgba(0,0,0,.55),inset 0 1px 0 rgba(255,235,190,.08),0 0 0 1px rgba(0,0,0,.4)}
.hsx-card:before{content:'';position:absolute;left:24px;right:24px;top:-1px;height:1px;background:linear-gradient(90deg,transparent,#f3cf80,transparent)}
.hsx-card.shake{animation:hsxShake .38s}@keyframes hsxShake{20%,60%{transform:translateX(-7px)}40%,80%{transform:translateX(7px)}}
.hsx-tabs{position:relative;display:grid;grid-template-columns:1fr 1fr;background:rgba(0,0,0,.35);border-radius:12px;padding:4px;margin-bottom:20px;border:1px solid rgba(255,255,255,.05)}
.hsx-tabs button{position:relative;z-index:1;background:none;border:0;color:#b9ae98;font:600 15px 'Alegreya Sans',sans-serif;padding:10px;cursor:pointer;border-radius:9px;transition:color .2s}
.hsx-tabs button.on{color:#1a1206}
.hsx-ind{position:absolute;top:4px;bottom:4px;left:4px;width:calc(50% - 4px);border-radius:9px;background:linear-gradient(180deg,#f6d48c,#c99a45);box-shadow:0 4px 14px rgba(230,170,70,.35);transition:transform .32s cubic-bezier(.3,1.3,.5,1)}
.hsx.kayit .hsx-ind{transform:translateX(100%)}
.hsx-f{display:block;margin-bottom:14px}.hsx-f>span{display:block;font-size:13px;color:#c8bca3;margin:0 0 6px 2px;letter-spacing:.02em}
.hsx-in{position:relative;display:flex;align-items:center;background:rgba(0,0,0,.38);border:1px solid rgba(255,255,255,.09);border-radius:11px;transition:border-color .2s,box-shadow .2s}
.hsx-in:focus-within{border-color:rgba(240,200,120,.7);box-shadow:0 0 0 3px rgba(240,190,100,.14)}
.hsx-in svg{width:18px;height:18px;margin-left:12px;fill:#9c8f78;flex:none}
.hsx-in input{flex:1;min-width:0;background:none;border:0;outline:0;color:#f3ead8;font:16px 'Alegreya Sans',sans-serif;padding:12px 12px}
.hsx-in input::placeholder{color:#6f6758}
.hsx-eye{background:none;border:0;color:#9c8f78;cursor:pointer;padding:0 12px;font-size:15px;opacity:.8}
.hsx-caps{display:block;font-style:normal;font-size:12px;color:#f0b060;margin:5px 2px 0}
.hsx-k{display:none}.hsx.kayit .hsx-k{display:block}
.hsx-meter{height:22px;position:relative;margin:-4px 0 8px}.hsx-meter:before{content:'';position:absolute;left:0;right:0;top:4px;height:4px;border-radius:3px;background:rgba(255,255,255,.08)}
.hsx-meter i{position:absolute;left:0;top:4px;height:4px;border-radius:3px;width:calc(var(--s,0)*100%);background:linear-gradient(90deg,#d0453a,#e3a43c,#8bcf5a);background-size:420px 4px;transition:width .25s}
.hsx-meter span{position:absolute;right:0;top:10px;font-size:11px;color:#a89d86}
.hsx-chk{display:flex;align-items:center;gap:9px;font-size:14px;color:#c8bca3;margin:2px 0 10px;cursor:pointer;user-select:none}.hsx-chk input{accent-color:#e0b25a;width:16px;height:16px}
.hsx-err{min-height:20px;font-size:13.5px;color:#ff9a84;margin:0 2px 10px}
.hsx-go{position:relative;overflow:hidden;width:100%;border:0;border-radius:12px;padding:14px;cursor:pointer;font:700 16px 'Cinzel',serif;letter-spacing:.08em;color:#1b1307;
  background:linear-gradient(180deg,#ffe2a0,#e0b25a 55%,#b9873a);box-shadow:0 10px 26px rgba(224,170,80,.3),inset 0 1px 0 rgba(255,255,255,.6);transition:transform .15s,filter .2s}
.hsx-go:hover{filter:brightness(1.07);transform:translateY(-1px)}.hsx-go:active{transform:translateY(1px)}
.hsx-go:after{content:'';position:absolute;top:0;bottom:0;width:60px;left:-80px;background:linear-gradient(100deg,transparent,rgba(255,255,255,.55),transparent);transform:skewX(-20deg);animation:hsxShine 3.6s ease-in-out infinite}
@keyframes hsxShine{0%,60%{left:-80px}100%{left:120%}}
.hsx.wait .hsx-go span{opacity:.5}.hsx.wait .hsx-go:before{content:'';position:absolute;right:16px;top:50%;width:16px;height:16px;margin-top:-8px;border-radius:50%;border:2px solid #1b1307;border-right-color:transparent;animation:hsxSpin .7s linear infinite}
.hsx-or{display:flex;align-items:center;gap:12px;color:#7f7664;font-size:12.5px;margin:16px 0 12px;text-transform:uppercase;letter-spacing:.2em}.hsx-or:before,.hsx-or:after{content:'';flex:1;height:1px;background:rgba(255,255,255,.09)}
.hsx-guest{width:100%;background:rgba(255,255,255,.035);border:1px solid rgba(255,255,255,.1);color:#dcd2bd;border-radius:12px;padding:12px;font:600 15px 'Alegreya Sans',sans-serif;cursor:pointer;transition:background .2s,border-color .2s}
.hsx-guest:hover{background:rgba(255,255,255,.07);border-color:rgba(240,200,120,.4)}
.hsx-note{font-size:12.5px;line-height:1.5;color:#8f8672;margin:14px 2px 0}
.hsx-foot{position:absolute;left:0;right:0;bottom:16px;display:flex;justify-content:space-between;padding:0 clamp(24px,7vw,120px);font-size:12.5px;color:#8f8672}
.hsx-srv i{display:inline-block;width:8px;height:8px;border-radius:50%;background:#888;margin-right:8px;vertical-align:1px}.hsx-srv.on i{background:#6fd36b;box-shadow:0 0 10px #6fd36b}.hsx-srv.off i{background:#e0603a}
#mainmenu .lb-news{top:84px!important}
body.hsx-on #lbNews,body.hsx-on .lb-news{display:none!important}
@media(max-width:900px){.hsx{grid-template-columns:1fr;padding:24px;overflow:auto;align-content:start}.hsx-brand{text-align:center;margin-top:8vh}.hsx-feat{display:none}.hsx-sigil{width:60px;height:60px}.hsx-logo{font-size:58px}.hsx-card{max-width:440px;width:100%;margin:0 auto}.hsx-foot{position:static;margin-top:16px;flex-direction:column;gap:6px;text-align:center}}
/* account chip */
.hs-chip{position:fixed;top:18px;right:20px;z-index:40;display:flex;align-items:center;gap:10px;padding:7px 8px 7px 7px;border-radius:999px;background:rgba(14,14,20,.72);border:1px solid rgba(232,192,110,.25);backdrop-filter:blur(10px);-webkit-backdrop-filter:blur(10px);color:#ece4d4;font-family:'Alegreya Sans',sans-serif;box-shadow:0 10px 30px rgba(0,0,0,.4)}
.hs-av{width:34px;height:34px;border-radius:50%;display:grid;place-items:center;font:700 16px 'Cinzel',serif;color:#1a1206;background:linear-gradient(160deg,#ffe2a0,#c48f3e)}.hs-av.g{background:linear-gradient(160deg,#9aa3b4,#5d6678);color:#10131a}
.hs-nm{display:flex;flex-direction:column;line-height:1.15;padding-right:4px}.hs-nm b{font-size:14.5px}.hs-nm small{font-size:11.5px;color:#a89d86}.hs-nm small.ok{color:#8fd07a}
.hs-out{background:rgba(255,255,255,.06);border:1px solid rgba(255,255,255,.12);color:#ddd2bb;border-radius:999px;padding:6px 12px;font:600 13px 'Alegreya Sans',sans-serif;cursor:pointer}.hs-out:hover{border-color:rgba(240,200,120,.5)}
.hs-out.pri{background:linear-gradient(180deg,#f6d48c,#c99a45);color:#1a1206;border:0}
/* the lobby: a left command column over the living world */
#mainmenu{justify-content:flex-start!important;align-items:stretch!important;padding:0!important}
#mainmenu .mcard:before,#mainmenu .mcard:after,#mainmenu .mbtns .mbtn:before{display:none!important}
#mainmenu .mcard{position:relative!important;inset:auto!important;transform:none!important;width:min(420px,92vw)!important;min-height:100vh;height:100vh;overflow-y:auto;scrollbar-width:thin;outline:0!important;max-height:none!important;margin:0!important;border-radius:0!important;border:0!important;border-right:1px solid rgba(232,192,110,.22)!important;
  background:linear-gradient(180deg,rgba(10,10,16,.88),rgba(10,10,16,.72) 60%,rgba(10,10,16,.86))!important;padding:clamp(28px,5vh,56px) 34px 22px!important;display:flex;flex-direction:column;align-items:stretch!important;text-align:left!important;box-shadow:24px 0 60px rgba(0,0,0,.35)!important}
#mainmenu .mcard h1.logo{text-align:left!important;font-size:clamp(46px,7vh,72px)!important;margin:0 0 4px!important}
#mainmenu .mcard h1.logo .gokturk{display:block;font-size:13px!important;letter-spacing:.3em;opacity:.7;margin-bottom:8px}
#mainmenu .mcard h1.logo .sub{display:block;font-size:13px!important;letter-spacing:.36em;margin-top:8px}
#mainmenu .mcard .tag{font-size:14px!important;line-height:1.55;color:#b7ad97!important;margin:14px 0 22px!important;max-width:340px}
#mainmenu .mbtns{display:flex!important;flex-direction:column!important;gap:6px!important;width:100%!important}
#mainmenu .mbtns .mbtn{position:relative;display:flex!important;flex-direction:column;align-items:flex-start!important;text-align:left!important;width:100%!important;padding:10px 44px 10px 18px!important;border-radius:12px!important;
  background:rgba(255,255,255,.025)!important;border:1px solid rgba(255,255,255,.06)!important;transition:background .2s,border-color .2s,transform .2s!important}
#mainmenu .mbtns .mbtn:after{content:'›';position:absolute;left:auto!important;right:18px!important;top:50%;transform:translateY(-50%);font-size:22px;color:#c9a75e;opacity:.5;transition:transform .2s,opacity .2s}
#mainmenu .mbtns .mbtn:hover{background:rgba(232,192,110,.08)!important;border-color:rgba(232,192,110,.35)!important;transform:translateX(4px)}#mainmenu .mbtns .mbtn:hover:after{opacity:1;transform:translate(4px,-50%)}
#mainmenu .mbtns .mbtn span{font:600 17px 'Cinzel',serif!important;letter-spacing:.04em}#mainmenu .mbtns .mbtn small{font-size:12.5px!important;color:#a89d86!important;margin-top:2px}
#mainmenu .mbtns .mbtn.pri{background:linear-gradient(90deg,rgba(240,200,120,.22),rgba(240,200,120,.06))!important;border-color:rgba(240,200,120,.55)!important;box-shadow:inset 3px 0 0 #f0c878}
#mainmenu .mbtns .mbtn.pri span{color:#ffe1a0}
#mainmenu .mfoot{margin-top:auto!important;padding-top:16px;font-size:12px!important;color:#7f7664!important;text-align:left!important}
#mainmenu .audiohint{text-align:left!important}
@media(max-width:900px){#mainmenu .mcard{width:100vw!important;border-right:0!important}}
`;document.head.appendChild(st);}
{const rm=renderMenu;renderMenu=function(){rm();try{const f=document.querySelector('#mainmenu .mfoot');if(f)f.textContent=`Sürüm ${window.OTUKEN_SURUM||''} · ${HS.ok?'Karakterlerin hesabına kaydedilir':'Misafir: ilerleme bu cihazda'}`;}catch(e){}};}
