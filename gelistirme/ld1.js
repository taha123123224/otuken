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
// ---- 10.13: yükleme ekranı arka planı artık canlı, el boyaması bir bozkır sahnesi (tuval, katmanlı, hareketli):
// alacakaranlık gökyüzü, yıldızlar, ışınlarını salan güneş, ışıkla kenarları yanan bulutlar, karlı uzak dağlar, sis katmanları,
// otağlar (kapılarından sızan ateş ışığı, tüten dumanlar), tuğlar, kamp ateşi kıvılcımları, kayalığın üstünde uluyan bozkurt, sallanan otlar, kartallar.
const LDS={cv:null,raf:0,t:0,st:null};
function ldsMk(){const r=ic2Rng?ic2Rng(7331):()=>Math.random();const S={stars:[],clouds:[],mt:[],grass:[],emb:[],birds:[],yurts:[]};
  for(let i=0;i<160;i++)S.stars.push([r(),r()*.42,r()*1.3+.3,r()*6]);
  for(let i=0;i<9;i++)S.clouds.push([r()*1.4-.2,.16+r()*.26,.12+r()*.18,.025+r()*.03,r()]);
  const ridge=(n,np,seed)=>{const rr=ic2Rng(seed),pk=[];for(let k=0;k<np;k++)pk.push([rr(),.35+rr()*.65,.06+rr()*.12]);const P=[];
    for(let i=0;i<=n;i++){const x=i/n;let h=0;for(const [c,ph,w] of pk){const d=Math.abs(x-c)/w;if(d<1)h=Math.max(h,ph*Math.pow(1-d,1.15));}P.push(h+(rr()-.5)*.05*(.3+h));}return P;};
  S.mt=[ridge(180,9,11),ridge(200,12,23),ridge(220,14,37)];
  for(let i=0;i<260;i++)S.grass.push([r(),r(),.5+r()*.8,r()*6]);
  for(let i=0;i<46;i++)S.emb.push([r(),r(),r()]);
  for(let i=0;i<5;i++)S.birds.push([r(),.12+r()*.16,.5+r()*.6,r()*6]);
  for(const [x,s] of [[.07,.9],[.13,1.1],[.2,.8],[.26,.95],[.33,.7],[.6,.75],[.66,.9]])S.yurts.push([x,s]);return S;}
function ldsDraw(cv,t){const g=cv.getContext('2d'),W=cv.width,H=cv.height;const S=LDS.st||(LDS.st=ldsMk());const hz=H*.62,sx=W*.5,sy=H*.56;
  // gökyüzü
  let gr=g.createLinearGradient(0,0,0,hz);gr.addColorStop(0,'#0d0b1e');gr.addColorStop(.35,'#2c1c3c');gr.addColorStop(.62,'#7a3a42');gr.addColorStop(.85,'#d8763e');gr.addColorStop(1,'#ffc070');g.fillStyle=gr;g.fillRect(0,0,W,hz+2);
  for(const [x,y,s,p] of S.stars){g.globalAlpha=(1-y/.42)*(.45+.55*Math.sin(t*1.3+p*9)**2);g.fillStyle='#fff6e0';g.fillRect(x*W,y*H,s,s);}g.globalAlpha=1;
  // güneş ve ışınlar
  g.save();g.globalCompositeOperation='lighter';g.translate(sx,sy);g.rotate(t*.02);for(let i=0;i<14;i++){g.rotate(TAU/14);const a=.025+.02*Math.sin(t*.7+i*2.1);const lg=g.createLinearGradient(0,0,0,-H);lg.addColorStop(0,`rgba(255,200,120,${a*2})`);lg.addColorStop(1,'rgba(255,180,110,0)');g.fillStyle=lg;g.beginPath();g.moveTo(0,0);g.lineTo(-W*.05,-H);g.lineTo(W*.05,-H);g.closePath();g.fill();}g.restore();
  gr=g.createRadialGradient(sx,sy,0,sx,sy,H*.5);gr.addColorStop(0,'rgba(255,244,200,1)');gr.addColorStop(.06,'rgba(255,214,140,.95)');gr.addColorStop(.2,'rgba(255,150,80,.35)');gr.addColorStop(1,'rgba(255,120,60,0)');g.fillStyle=gr;g.fillRect(0,0,W,hz+2);
  // bulutlar
  for(const c of S.clouds){const cx=((c[0]+t*c[3]*.05)%1.4-.2)*W,cy=c[1]*H,cw=c[2]*W*2.2;g.save();g.translate(cx,cy);g.scale(1,.12);
    gr=g.createRadialGradient(0,cw*.25,cw*.05,0,0,cw*.55);gr.addColorStop(0,'rgba(255,180,120,.42)');gr.addColorStop(.5,'rgba(190,90,100,.22)');gr.addColorStop(1,'rgba(80,30,60,0)');g.fillStyle=gr;g.beginPath();g.arc(0,0,cw*.55,0,TAU);g.fill();g.restore();}
  // dağlar (uzaktan yakına)
  const range=(P,base,amp,c0,c1,snow)=>{const pt=i=>[i/(P.length-1)*W,base-P[i]*amp*H];g.beginPath();g.moveTo(0,H);for(let i=0;i<P.length;i++)g.lineTo(...pt(i));g.lineTo(W,H);g.closePath();
    gr=g.createLinearGradient(0,base-amp*H,0,base+H*.05);gr.addColorStop(0,c0);gr.addColorStop(1,c1);g.fillStyle=gr;g.fill();
    if(snow){g.save();g.clip();g.beginPath();g.moveTo(0,0);for(let i=0;i<P.length;i++){const [x,y]=pt(i);g.lineTo(x,base-amp*H*.62+Math.sin(i*1.7)*H*.008);}g.lineTo(W,0);g.closePath();g.clip();
      gr=g.createLinearGradient(sx-W*.4,0,sx+W*.4,0);gr.addColorStop(0,'rgba(255,214,200,.35)');gr.addColorStop(.5,'rgba(255,236,214,.6)');gr.addColorStop(1,'rgba(255,214,200,.3)');g.fillStyle=gr;g.fillRect(0,0,W,H);g.restore();}
    g.strokeStyle='rgba(255,170,110,.28)';g.lineWidth=1.2;g.beginPath();for(let i=0;i<P.length;i++){const [x,y]=pt(i);i?g.lineTo(x,y):g.moveTo(x,y);}g.stroke();
    gr=g.createLinearGradient(0,base-H*.05,0,base+H*.03);gr.addColorStop(0,'rgba(255,150,90,0)');gr.addColorStop(1,'rgba(240,130,80,.3)');g.fillStyle=gr;g.fillRect(0,base-H*.05,W,H*.08);};
  range(S.mt[0],hz,.26,'#7a4258','#9a5050',true);range(S.mt[1],hz+H*.045,.16,'#46263a','#5e3036',false);range(S.mt[2],hz+H*.1,.1,'#26141f','#321a20',false);
  // bozkır zemini
  gr=g.createLinearGradient(0,hz+H*.08,0,H);gr.addColorStop(0,'#2a1a1a');gr.addColorStop(1,'#0c0808');g.fillStyle=gr;g.fillRect(0,hz+H*.12,W,H);
  // otağlar
  for(const [x,s] of S.yurts){const X=x*W,Y=hz+H*.135,R=H*.05*s;g.fillStyle='#160c10';g.beginPath();g.moveTo(X-R,Y);g.lineTo(X-R,Y-R*.55);g.quadraticCurveTo(X,Y-R*1.55,X+R,Y-R*.55);g.lineTo(X+R,Y);g.closePath();g.fill();
    g.strokeStyle='rgba(255,170,100,.35)';g.lineWidth=1;g.beginPath();g.moveTo(X-R,Y-R*.55);g.quadraticCurveTo(X,Y-R*1.55,X+R,Y-R*.55);g.stroke();
    const fl=.75+.25*Math.sin(t*7+x*40);gr=g.createRadialGradient(X,Y-R*.2,0,X,Y-R*.2,R*1.4);gr.addColorStop(0,`rgba(255,160,60,${.55*fl})`);gr.addColorStop(1,'rgba(255,120,40,0)');g.fillStyle=gr;g.fillRect(X-R*1.5,Y-R*1.6,R*3,R*2);
    g.fillStyle=`rgba(255,190,90,${fl})`;g.fillRect(X-R*.16,Y-R*.48,R*.32,R*.48);
    for(let k=0;k<6;k++){const p=(t*.12+k/6+x*3)%1;g.fillStyle=`rgba(60,40,50,${.22*(1-p)})`;g.beginPath();g.arc(X+Math.sin(p*5+x*9)*R*.6+p*R*1.5,Y-R*1.4-p*H*.14,R*(.15+p*.5),0,TAU);g.fill();}}
  // tuğlar
  for(const x of [.165,.625]){const X=x*W,Y=hz+H*.14;g.strokeStyle='#120a0c';g.lineWidth=2;g.beginPath();g.moveTo(X,Y);g.lineTo(X,Y-H*.13);g.stroke();g.fillStyle='#120a0c';g.beginPath();g.moveTo(X,Y-H*.135);g.lineTo(X-3,Y-H*.125);g.lineTo(X+3,Y-H*.125);g.closePath();g.fill();
    for(let k=0;k<5;k++){const sw=Math.sin(t*1.6+k)*4;g.strokeStyle='#1c0e10';g.lineWidth=2.2;g.beginPath();g.moveTo(X,Y-H*.122);g.quadraticCurveTo(X+sw+(k-2)*2,Y-H*.09,X+sw*1.6+(k-2)*3,Y-H*.07);g.stroke();}}
  // kayalık ve bozkurt
  const kx=W*.84,ky=H*.84;g.fillStyle='#0a0607';g.beginPath();g.moveTo(kx-W*.2,H);g.lineTo(kx-W*.12,ky+H*.02);g.lineTo(kx-W*.05,ky-H*.01);g.lineTo(kx+W*.03,ky-H*.02);g.lineTo(kx+W*.1,ky+H*.015);g.lineTo(kx+W*.22,H);g.closePath();g.fill();
  g.strokeStyle='rgba(255,150,90,.35)';g.lineWidth=1.5;g.beginPath();g.moveTo(kx-W*.12,ky+H*.02);g.lineTo(kx-W*.05,ky-H*.01);g.lineTo(kx+W*.03,ky-H*.02);g.lineTo(kx+W*.1,ky+H*.015);g.stroke();
  {const u=H*.0016,x0=kx-W*.01,y0=ky-H*.02;g.save();g.translate(x0,y0);g.scale(u,u);g.fillStyle='#070405';g.beginPath();
    g.moveTo(-60,0);g.lineTo(-56,-34);g.quadraticCurveTo(-62,-46,-74,-40);g.quadraticCurveTo(-60,-56,-44,-50);g.lineTo(-10,-54);g.quadraticCurveTo(10,-58,22,-72);g.lineTo(30,-100);g.lineTo(34,-118);g.lineTo(40,-128);g.lineTo(42,-114);g.lineTo(52,-122);g.lineTo(50,-104);
    g.quadraticCurveTo(64,-98,70,-112);g.lineTo(74,-104);g.quadraticCurveTo(66,-90,52,-84);g.quadraticCurveTo(44,-70,42,-50);g.lineTo(46,0);g.lineTo(36,0);g.lineTo(32,-38);g.lineTo(24,0);g.lineTo(14,0);g.lineTo(14,-36);g.lineTo(-30,-34);g.lineTo(-36,0);g.lineTo(-46,0);g.lineTo(-44,-30);g.lineTo(-50,0);g.closePath();g.fill();
    g.strokeStyle='rgba(255,160,90,.5)';g.lineWidth=3;g.beginPath();g.moveTo(-44,-50);g.lineTo(-10,-54);g.quadraticCurveTo(10,-58,22,-72);g.lineTo(30,-100);g.lineTo(34,-118);g.lineTo(40,-128);g.stroke();g.restore();}
  // otlar
  for(const [x,y,s,p] of S.grass){const X=x*W,Y=H*(.9+y*.1),h=H*.035*s,sw=Math.sin(t*1.4+p+x*6)*h*.25;g.strokeStyle=`rgba(${20+y*20},${12+y*8},${12},.9)`;g.lineWidth=1.2;g.beginPath();g.moveTo(X,Y);g.quadraticCurveTo(X+sw*.4,Y-h*.6,X+sw,Y-h);g.stroke();}
  // kıvılcımlar
  g.save();g.globalCompositeOperation='lighter';for(const [x,y,s] of S.emb){const p=(y+t*.05*(.5+s))%1;const X=(x+Math.sin(t*.6+s*20)*.01)*W,Y=H*(1-p*.5);g.fillStyle=`rgba(255,${140+s*80},60,${(1-p)*.8})`;g.beginPath();g.arc(X,Y,1+s*1.4,0,TAU);g.fill();}g.restore();
  // kartallar
  for(const [x,y,s,p] of S.birds){const X=((x+t*.012*s)%1.2-.1)*W,Y=y*H+Math.sin(t*.5+p)*H*.01,w=8*s+4,f=Math.sin(t*3*s+p)*3;g.strokeStyle='#120a10';g.lineWidth=1.6;g.beginPath();g.moveTo(X-w,Y-f);g.quadraticCurveTo(X-w*.4,Y-w*.4,X,Y);g.quadraticCurveTo(X+w*.4,Y-w*.4,X+w,Y-f);g.stroke();}
  // sis + kenar karartma
  gr=g.createLinearGradient(0,hz,0,hz+H*.16);gr.addColorStop(0,'rgba(255,150,100,0)');gr.addColorStop(.5,'rgba(200,110,90,.18)');gr.addColorStop(1,'rgba(40,20,30,0)');g.fillStyle=gr;g.fillRect(0,hz,W,H*.16);
  gr=g.createRadialGradient(W/2,H*.55,H*.3,W/2,H*.55,H*1.05);gr.addColorStop(0,'rgba(0,0,0,0)');gr.addColorStop(1,'rgba(0,0,0,.7)');g.fillStyle=gr;g.fillRect(0,0,W,H);}
function ldsStart(el){const bg=el.querySelector('.ld-bg');if(!bg)return;if(!LDS.cv){bg.innerHTML='';const c=document.createElement('canvas');c.style.cssText='position:absolute;inset:0;width:100%;height:100%';bg.appendChild(c);LDS.cv=c;}
  const c=LDS.cv,dpr=Math.min(1.5,window.devicePixelRatio||1);c.width=Math.round(innerWidth*dpr);c.height=Math.round(innerHeight*dpr);cancelAnimationFrame(LDS.raf);let last=performance.now();
  const loop=n=>{if(el.classList.contains('off')||el.style.display==='none'){LDS.raf=0;return;}LDS.t+=Math.min(.05,(n-last)/1000);last=n;try{ldsDraw(c,LDS.t);}catch(e){}LDS.raf=requestAnimationFrame(loop);};LDS.raf=requestAnimationFrame(loop);}
{const pl=pfLoadCard;pfLoadCard=function(on,pct,txt){pl(on,pct,txt);try{if(on&&!LDS.raf)ldsStart(LD.el);}catch(e){}};}
{const st=document.createElement('style');st.textContent='#pfload .ld-bg{background:#0b0a0d!important}#pfload .pfl-c{margin-bottom:4vh!important}#pfload .ld-logo{font-size:clamp(40px,7vw,76px)!important}';document.head.appendChild(st);}
// ---- 10.15: siteye ilk girişteki yükleme ekranı da aynı canlı bozkır sahnesini kullanır; logo, çubuk ve ipuçları sahnenin önünde
{const st=document.createElement('style');st.textContent=`#loading{background:#0b0a0d!important;overflow:hidden}#loading>*:not(.ldcv){position:relative;z-index:1}
#loading .ldcv{position:absolute;inset:0;width:100%;height:100%;z-index:0}
#loading .logo{font-family:'Cinzel Decorative','Cinzel',serif!important;font-size:clamp(46px,8vw,96px)!important;letter-spacing:.2em!important;background:linear-gradient(180deg,#fff2c8,#d8a448 60%,#8a5a1e);-webkit-background-clip:text;background-clip:text;color:transparent!important;filter:drop-shadow(0 4px 10px #000)}
#loading .loadbar{width:min(520px,80vw)!important;height:9px!important;border-radius:6px!important;background:#00000088!important;border:1px solid #c9a24f77!important;overflow:hidden;box-shadow:0 0 0 1px #0008}
#loading .loadbar i{background:linear-gradient(90deg,#7a5420,#e8c063,#fff0b8)!important;box-shadow:0 0 12px #e8c06388}
#loading .loadtxt{font-family:'Alegreya Sans SC',sans-serif!important;letter-spacing:.2em;color:#f0dcae!important;text-shadow:0 2px 6px #000}
#loading .loadtip{font:italic 15px/1.45 Georgia,serif!important;color:#ead9b4!important;text-shadow:0 2px 6px #000;max-width:620px}
#loading .tamga{display:none!important}#loading{justify-content:flex-end!important;padding-bottom:9vh}`;document.head.appendChild(st);}
(function ldBoot(){const el=document.getElementById('loading');if(!el){setTimeout(ldBoot,50);return;}if(el.querySelector('.ldcv'))return;const c=document.createElement('canvas');c.className='ldcv';el.prepend(c);let last=performance.now(),t=0;
  const loop=n=>{if(el.hidden||getComputedStyle(el).display==='none')return;const dpr=Math.min(1.5,window.devicePixelRatio||1),w=Math.round(innerWidth*dpr),h=Math.round(innerHeight*dpr);if(c.width!==w||c.height!==h){c.width=w;c.height=h;}
    t+=Math.min(.05,(n-last)/1000);last=n;try{if(typeof ldsDraw==='function'&&typeof ic2Rng==='function')ldsDraw(c,t);}catch(e){}requestAnimationFrame(loop);};requestAnimationFrame(loop);})();
