// ================= SN136 v10.136.0: SİNEMATİK HİKÂYE GİRİŞİ — BAŞTAN TASARIM =================
// Yedi boyalı sahne (Pollinations/FLUX ile üretildi, veri/sn/*.webp), her biri yavaş kamera hareketi (Ken Burns), sahneye özel
// parçacıklar (altın toz, kıvılcım, düşen kara taşlar ve şimşek, kızıl kor, kar ve sis, ateş kıvılcımı), film greni, sinema
// şeritleri, bölüm etiketi, kelime kelime beliren altyazı ve açılış/kapanış başlığı. Oyunda (yeni karakter) son sahne
// karakterin dünyadaki gerçek görüntüsüne açılarak biter. Tıkla/Boşluk: sonraki sahne · ESC ya da "Geç ›": atla.
// 3B dünya bu sırada çizilmeye devam etmez (oyun duraklatılmıştır); her şey DOM + tek küçük tuval, FPS'e yükü yoktur.
(function(){
'use strict';
if(window._SN136)return;window._SN136=1;
const V=(typeof SURUM_V!=='undefined'?SURUM_V:'136');
const SCN=[
 {img:'s1',tag:'I · Kutsal Orman',fx:'dust',kb:[1.12,-2,1,1.0,2,-1],t:"Gök Tengri'nin altında, Ötüken'in kutsal ormanı bin yıl boyunca huzur içinde uyudu."},
 {img:'s2',tag:'II · Bozkırın Çocukları',fx:'embers',kb:[1.0,0,0,1.12,-3,-1],t:"Obalar ateşlerini yaktı, kurtlar ormanı korudu; Yongan'ın kapıları her yolcuya açıktı."},
 {img:'s3',tag:'III · Kara Gece',fx:'meteor',kb:[1.04,0,2,1.16,0,-2],t:"Ta ki bir gece gök yarılıp kara taşlar yağana dek.",snd:'thunder'},
 {img:'s4',tag:'IV · Erlik Han',fx:'hell',kb:[1.18,0,-3,1.02,0,1],t:"Yer altının efendisi Erlik Han, bin yıllık kapılarını aralamıştı.",snd:'thunder'},
 {img:'s5',tag:'V · Lanet',fx:'frost',kb:[1.0,2,0,1.12,-2,1],t:"Metin taşları düştükleri yeri zehirledi. Kurtlar azdı, ölüler uyandı, buzlar ormanı yutmaya başladı."},
 {img:'s6',tag:'VI · Kehanet',fx:'fire',kb:[1.14,0,-1,1.02,0,0],t:"Yongan'ın yaşlıları eski kehaneti hatırladı: “Bozkurt'un soyundan bir Alp gelecek, Ötüken'i yeniden arındıracak.”"},
 {img:'s7',tag:'VII · Alp',fx:'dawn',kb:[1.0,0,1,1.14,0,-2],t:"{name}, o Alp sensin. Kılıcını kuşan; destan şimdi başlıyor.",snd:'start'}];
const CSS=`
html.cine-mode body>div#snFilm,html body>div#snFilm{display:block!important;visibility:visible!important;pointer-events:auto!important;opacity:0!important}
html body>div#snFilm.on{opacity:1!important}html body>div#snFilm.out{opacity:0!important}
html.sn-on #intro,html.sn-on #introSkip{display:none!important}
#snFilm{position:fixed;inset:0;z-index:2147483000;background:#000;overflow:hidden;opacity:0;transition:opacity 1.2s ease;cursor:pointer;user-select:none;-webkit-user-select:none;font-family:'Alegreya Sans',Georgia,serif}
#snFilm.on{opacity:1}#snFilm.out{opacity:0;transition:opacity 1.9s ease}
#snFilm .snCam{position:absolute;inset:0}
#snFilm .snImg{position:absolute;inset:-4%;background:#000 center/cover no-repeat;opacity:0;transition:opacity 1.6s ease;will-change:transform,opacity;filter:saturate(1.06) contrast(1.05)}
#snFilm .snImg.vis{opacity:1}
#snFilm canvas{position:absolute;inset:0;width:100%;height:100%;pointer-events:none}
#snFilm .snVig{position:absolute;inset:0;pointer-events:none;background:radial-gradient(130% 100% at 50% 45%,transparent 50%,rgba(0,0,0,.75) 100%),linear-gradient(0deg,rgba(0,0,0,.72) 0%,transparent 32%)}
#snFilm .snGrain{position:absolute;inset:-50%;pointer-events:none;opacity:.07;mix-blend-mode:overlay;animation:snGr .5s steps(5) infinite}
@keyframes snGr{0%{transform:translate(0,0)}20%{transform:translate(-3%,2%)}40%{transform:translate(2%,-3%)}60%{transform:translate(-2%,-1%)}80%{transform:translate(3%,2%)}}
#snFilm .snFlash{position:absolute;inset:0;background:#dfe8ff;opacity:0;pointer-events:none;mix-blend-mode:screen}
#snFilm .lb{position:absolute;left:0;right:0;height:0;background:#000;z-index:5;transition:height 1.4s cubic-bezier(.6,0,.2,1)}
#snFilm .lb.t{top:0}#snFilm .lb.b{bottom:0}#snFilm.on .lb{height:10.5vh}
#snFilm .snTag{position:absolute;left:5vw;top:calc(10.5vh + 22px);z-index:6;font:600 13px 'Alegreya Sans SC','Alegreya Sans',serif;letter-spacing:.32em;text-transform:uppercase;color:#e9cf96;
  opacity:0;transform:translateX(-14px);transition:opacity 1s,transform 1s;text-shadow:0 1px 8px #000}
#snFilm .snTag::before{content:"";display:inline-block;width:34px;height:1px;background:linear-gradient(90deg,transparent,#e9cf96);vertical-align:middle;margin-right:12px}
#snFilm .snTag.on{opacity:1;transform:none}
#snFilm .snSub{position:absolute;left:50%;bottom:calc(10.5vh + 4.2vh);transform:translateX(-50%);width:min(980px,86vw);z-index:6;text-align:center;
  font:italic 400 clamp(18px,2.15vw,30px)/1.5 Georgia,'Alegreya',serif;color:#f6ead0;text-shadow:0 2px 14px rgba(0,0,0,.95),0 0 2px #000}
#snFilm .snSub span{display:inline-block;opacity:0;filter:blur(6px);transform:translateY(8px);transition:opacity .7s ease,filter .7s ease,transform .7s ease;white-space:pre}
#snFilm .snSub span.on{opacity:1;filter:none;transform:none}
#snFilm .snSub.gone span{opacity:0;filter:blur(4px);transition:opacity .6s,filter .6s}
#snFilm .snSub b{font-style:normal;font-weight:700;color:#ffd98a}
#snFilm .snTitle{position:absolute;inset:0;z-index:7;display:flex;flex-direction:column;align-items:center;justify-content:center;pointer-events:none;opacity:0;transition:opacity 1.6s ease}
#snFilm .snTitle.on{opacity:1}
#snFilm .snTitle .g{font:400 clamp(16px,1.6vw,22px) serif;letter-spacing:.6em;color:#7fd0c4;text-shadow:0 0 12px rgba(80,200,190,.6);margin-bottom:10px}
#snFilm .snTitle .n{font:700 clamp(54px,9vw,138px)/1 'Cinzel Decorative','Cinzel',Georgia,serif;letter-spacing:.14em;
  background:linear-gradient(180deg,#fff6dc 0%,#f1d08a 45%,#b47a2c 100%);-webkit-background-clip:text;background-clip:text;color:transparent;filter:drop-shadow(0 6px 22px rgba(0,0,0,.9))}
#snFilm .snTitle .s{margin-top:14px;font:600 clamp(12px,1.2vw,17px) 'Alegreya Sans SC',serif;letter-spacing:.55em;color:#e9cf96;text-shadow:0 2px 10px #000}
#snFilm .snTitle .ln{width:min(420px,50vw);height:1px;margin-top:18px;background:linear-gradient(90deg,transparent,#e9cf96,transparent);transform:scaleX(0);transition:transform 2.2s ease .4s}
#snFilm .snTitle.on .ln{transform:scaleX(1)}
#snFilm .snSkip{position:absolute;right:4vw;top:calc(10.5vh + 16px);z-index:8;padding:8px 18px;border-radius:999px;border:1px solid rgba(233,207,150,.45);background:rgba(10,7,4,.45);
  color:#f0dfb8;font:600 13px 'Alegreya Sans',sans-serif;letter-spacing:.12em;cursor:pointer;backdrop-filter:blur(4px);opacity:.75;transition:opacity .2s,background .2s}
#snFilm .snSkip:hover{opacity:1;background:rgba(60,40,18,.6)}
#snFilm .snHint{position:absolute;right:4vw;bottom:calc(10.5vh + 14px);z-index:6;font:500 11.5px 'Alegreya Sans',sans-serif;letter-spacing:.14em;color:rgba(240,223,184,.55)}
#snFilm .snProg{position:absolute;left:0;bottom:0;height:2px;z-index:9;background:linear-gradient(90deg,#8a5a12,#f1d08a);width:0;transition:width .4s linear;box-shadow:0 0 8px #f1d08a88}
`;
const SN={on:false,el:null,i:-1,t0:0,next:0,raf:0,menu:false,cv:null,cx:null,P:[],fx:'',flash:0,shake:0,imgs:{},end:false,last:0,cur:0};
function snPre(){for(const s of SCN){if(SN.imgs[s.img])continue;const im=new Image();im.decoding='async';im.src='veri/sn/'+s.img+'.webp?v='+V;SN.imgs[s.img]=im;}}
function snGrainUrl(){const c=document.createElement('canvas');c.width=c.height=160;const g=c.getContext('2d'),d=g.createImageData(160,160);
 for(let i=0;i<d.data.length;i+=4){const v=Math.random()*255|0;d.data[i]=d.data[i+1]=d.data[i+2]=v;d.data[i+3]=255;}g.putImageData(d,0,0);return c.toDataURL();}
function snBuild(){
 if(!document.getElementById('sn136css')){const st=document.createElement('style');st.id='sn136css';st.textContent=CSS;document.head.appendChild(st);}
 const el=document.createElement('div');el.id='snFilm';
 el.innerHTML=`<div class="snCam"><div class="snImg"></div><div class="snImg"></div></div><canvas></canvas><div class="snVig"></div><div class="snGrain"></div><div class="snFlash"></div>
  <i class="lb t"></i><i class="lb b"></i><div class="snTag"></div><div class="snSub"></div>
  <div class="snTitle"><div class="g">𐰇𐱅𐰜𐰤</div><div class="n">ÖTÜKEN</div><div class="s">Bozkurt'un Destanı</div><div class="ln"></div></div>
  <button class="snSkip" type="button">Geç ›</button><div class="snHint">Tıkla: sonraki sahne · ESC: geç</div><div class="snProg"></div>`;
 el.querySelector('.snGrain').style.background=`url(${snGrainUrl()})`;
 document.body.appendChild(el);SN.el=el;SN.cv=el.querySelector('canvas');SN.cx=SN.cv.getContext('2d');
 el.querySelector('.snSkip').addEventListener('click',e=>{e.stopPropagation();snFinish(true);});
 el.addEventListener('click',()=>{if(SN.i>=0&&!SN.end)snGo(SN.i+1);});
 return el;}
function snSize(){const c=SN.cv,w=Math.round(innerWidth*Math.min(1.5,devicePixelRatio||1)),h=Math.round(innerHeight*Math.min(1.5,devicePixelRatio||1));if(c.width!==w||c.height!==h){c.width=w;c.height=h;}}
function snPlay(n,o){try{if(typeof AU!=='undefined'&&AU.play)AU.play(n,o);}catch(e){}}
function snName(){try{return (typeof P!=='undefined'&&P&&P.name&&!SN.menu)?P.name:'Alp';}catch(e){return 'Alp';}}
function snDur(s){return Math.max(7.2,s.t.length*.078)+1.2+(s===SCN[0]?3.3:0);}
function snGo(i){
 if(i>=SCN.length){snFinish(false);return;}
 SN.i=i;const s=SCN[i],el=SN.el,imgs=el.querySelectorAll('.snImg'),a=imgs[SN.cur],b=imgs[1-SN.cur];SN.cur=1-SN.cur;
 const k=s.kb,dur=snDur(s);
 b.style.transition='none';b.style.backgroundImage=`url("veri/sn/${s.img}.webp?v=${V}")`;b.style.transform=`scale(${k[0]}) translate(${k[1]}%,${k[2]}%)`;void b.offsetWidth;
 b.style.transition=`opacity 1.6s ease, transform ${dur+2}s cubic-bezier(.33,0,.4,1)`;b.classList.add('vis');b.style.transform=`scale(${k[3]}) translate(${k[4]}%,${k[5]}%)`;
 a.classList.remove('vis');
 const tag=el.querySelector('.snTag');tag.classList.remove('on');SN.tagAt=performance.now()+700;
 const sub=el.querySelector('.snSub');sub.classList.add('gone');
 SN.subI=i;SN.subAt=performance.now()+(i===0?4300:1000);SN.subBuilt=false;
 SN.fx=s.fx;SN.P.length=0;SN.next=performance.now()+dur*1000;
 if(s.snd)setTimeout(()=>{if(SN.i===i)snPlay(s.snd,{v:.7});},s.snd==='start'?2600:900);else snPlay('whoosh',{v:.35});
 if(s.fx==='meteor'){SN.flash=1;SN.shake=1;}
 el.querySelector('.snProg').style.width=((i+1)/SCN.length*100)+'%';
 const ti=el.querySelector('.snTitle');if(i===0){SN.tOn=performance.now()+250;SN.tOff=SN.tOn+4400;}else{SN.tOn=0;ti.classList.remove('on');}}
// ---- parçacıklar ----
const R=Math.random;
function snSpawn(W,H,dt){const f=SN.fx,P=SN.P,n=P.length;
 if(f==='dust'||f==='dawn'){if(n<90&&R()<dt*40)P.push({x:R()*W,y:R()*H,vx:(R()-.3)*14,vy:-4-R()*10,r:.8+R()*2.4,l:0,L:5+R()*6,c:f==='dawn'?'255,226,160':'255,236,190',a:.55});}
 else if(f==='embers'||f==='fire'){if(n<(f==='fire'?150:110)&&R()<dt*(f==='fire'?70:45)){const fx=f==='fire'?W*(.36+R()*.28):R()*W;P.push({x:fx,y:H*(f==='fire'?.82:1.02),vx:(R()-.5)*30,vy:-(30+R()*70),r:.9+R()*2.2,l:0,L:2.5+R()*3.5,c:R()<.5?'255,170,70':'255,120,40',a:.95,w:R()*6});}}
 else if(f==='hell'){if(n<170&&R()<dt*90)P.push({x:R()*W,y:H*1.02,vx:(R()-.5)*40,vy:-(60+R()*140),r:1+R()*2.6,l:0,L:1.8+R()*2.6,c:R()<.6?'255,80,30':'255,150,60',a:1,w:R()*6});}
 else if(f==='frost'){if(n<220&&R()<dt*80)P.push({x:R()*W*1.2-W*.1,y:-10,vx:10+R()*30,vy:30+R()*60,r:.8+R()*2.4,l:0,L:8,c:R()<.12?'255,90,70':'235,242,255',a:.8,w:R()*6});}
 else if(f==='meteor'){if(n<14&&R()<dt*2.2){const sx=W*(.15+R()*.9),sp=380+R()*420;P.push({x:sx,y:-40,vx:-sp*.55,vy:sp,r:2.5+R()*3.5,l:0,L:3,c:'255,170,80',a:1,m:1});
   if(R()<.35){SN.flash=Math.max(SN.flash,.55);SN.shake=Math.max(SN.shake,.6);}}
   if(n<120&&R()<dt*30)P.push({x:R()*W,y:H*1.02,vx:(R()-.5)*20,vy:-(20+R()*50),r:.8+R()*1.8,l:0,L:3,c:'255,130,50',a:.8,w:R()*6});}}
function snTick(){if(!SN.on)return;SN.raf=requestAnimationFrame(snTick);
 const t=performance.now(),dt=Math.min(.05,(t-(SN.last||t))/1000);SN.last=t;snSize();const c=SN.cv,g=SN.cx,W=c.width,H=c.height,k=W/1600;
 g.clearRect(0,0,W,H);if(SN.i>=0)snSpawn(W,H,dt);
 g.globalCompositeOperation='lighter';
 for(let j=SN.P.length-1;j>=0;j--){const p=SN.P[j];p.l+=dt;if(p.l>p.L||p.y<-60||p.y>H+60||p.x<-80||p.x>W+80){SN.P.splice(j,1);continue;}
  if(p.w!==undefined){p.w+=dt*2;p.x+=Math.sin(p.w)*dt*18*k;}p.x+=p.vx*dt*k;p.y+=p.vy*dt*k;
  const life=p.l/p.L,al=p.a*Math.min(1,p.l*3)*(1-life*life);
  if(p.m){const len=60*k,nx=p.vx/Math.hypot(p.vx,p.vy),ny=p.vy/Math.hypot(p.vx,p.vy);
    const gr=g.createLinearGradient(p.x,p.y,p.x-nx*len*4,p.y-ny*len*4);gr.addColorStop(0,`rgba(255,240,200,${al})`);gr.addColorStop(.15,`rgba(${p.c},${al*.8})`);gr.addColorStop(1,'rgba(120,30,0,0)');
    g.strokeStyle=gr;g.lineWidth=p.r*2.2*k;g.lineCap='round';g.beginPath();g.moveTo(p.x,p.y);g.lineTo(p.x-nx*len*4,p.y-ny*len*4);g.stroke();
    g.fillStyle=`rgba(255,235,190,${al})`;g.beginPath();g.arc(p.x,p.y,p.r*1.6*k,0,6.283);g.fill();continue;}
  const r=p.r*k*1.4;const rg=g.createRadialGradient(p.x,p.y,0,p.x,p.y,r*3);rg.addColorStop(0,`rgba(${p.c},${al})`);rg.addColorStop(1,`rgba(${p.c},0)`);g.fillStyle=rg;g.beginPath();g.arc(p.x,p.y,r*3,0,6.283);g.fill();}
 g.globalCompositeOperation='source-over';
 // şimşek ve sarsıntı
 const fl=SN.el.querySelector('.snFlash');if(SN.flash>0){SN.flash=Math.max(0,SN.flash-dt*2.6);fl.style.opacity=(SN.flash*(.6+.4*Math.random())).toFixed(3);}else fl.style.opacity=0;
 const cam=SN.el.querySelector('.snCam');if(SN.shake>0){SN.shake=Math.max(0,SN.shake-dt*1.8);const s=SN.shake*7;cam.style.transform=`translate(${(Math.random()-.5)*s}px,${(Math.random()-.5)*s}px)`;}else cam.style.transform='';
 if(SN.fx==='hell'&&Math.random()<dt*.6){SN.flash=Math.max(SN.flash,.18);}
 if(SN.tagAt&&t>=SN.tagAt){SN.tagAt=0;const tg=SN.el.querySelector('.snTag');tg.textContent=SCN[SN.i].tag;tg.classList.add('on');}
 if(SN.tOn&&!SN.end){const ti=SN.el.querySelector('.snTitle');if(t>=SN.tOff){ti.classList.remove('on');SN.tOn=0;}else if(t>=SN.tOn&&!ti.classList.contains('on'))ti.classList.add('on');}
 if(SN.subAt&&t>=SN.subAt&&SN.subI===SN.i){const sub=SN.el.querySelector('.snSub');
   if(!SN.subBuilt){SN.subBuilt=true;sub.classList.remove('gone');const nm=snName(),txt=SCN[SN.i].t.replace('{name}','\u0000');sub.innerHTML='';
     txt.split(' ').forEach((w,j,ws)=>{const sp=document.createElement('span');if(w.includes('\u0000')){sp.innerHTML=w.replace('\u0000','<b></b>');sp.querySelector('b').textContent=nm;}else sp.textContent=w;
       sub.appendChild(sp);if(j<ws.length-1)sub.appendChild(document.createTextNode(' '));});}
   const sps=sub.children;let all=true;for(let j=0;j<sps.length;j++){if(t>=SN.subAt+120+j*95){if(!sps[j].classList.contains('on'))sps[j].classList.add('on');}else all=false;}if(all)SN.subAt=0;}
 if(!SN.end&&SN.i>=0&&t>=SN.next)snGo(SN.i+1);}
function snStart(menu){document.documentElement.classList.add('sn-on');snPre();if(SN.el)SN.el.remove();snBuild();SN.on=true;SN.end=false;SN.menu=!!menu;SN.i=-1;SN.cur=0;SN.P.length=0;SN.last=0;
 const el=SN.el;requestAnimationFrame(()=>el.classList.add('on'));snPlay('whoosh',{v:.5});SN.raf=requestAnimationFrame(snTick);
 const first=SN.imgs[SCN[0].img];let go=false;const begin=()=>{if(go||!SN.on)return;go=true;snGo(0);};
 if(first.complete)setTimeout(begin,900);else{first.onload=()=>setTimeout(begin,500);setTimeout(begin,3500);}}
function snFinish(skip){if(!SN.on||SN.end)return;SN.end=true;const el=SN.el;
 const done=()=>{snStop();try{_endP();}catch(e){}};
 if(skip){el.classList.add('out');el.style.transition='opacity .7s';setTimeout(done,700);return;}
 // son: başlık, sonra dünyaya açılış
 const ti=el.querySelector('.snTitle');el.querySelector('.snSub').classList.add('gone');el.querySelector('.snTag').classList.remove('on');ti.querySelector('.s').textContent=SN.menu?"Bozkurt'un Destanı":'Destan başlıyor';ti.classList.add('on');
 setTimeout(()=>{ti.classList.remove('on');el.classList.add('out');},3600);setTimeout(done,3600+1950);}
function snStop(){document.documentElement.classList.remove('sn-on');SN.on=false;cancelAnimationFrame(SN.raf);if(SN.el){const e=SN.el;SN.el=null;e.remove();}}
// ---- oyuna bağla ----
let _endP=null;
function snHook(){if(typeof startPrologue!=='function'||typeof endPrologue!=='function'||typeof CINE==='undefined')return false;
 const ep=endPrologue;_endP=function(){return ep.apply(this,arguments);};
 startPrologue=function(menu){try{
   CINE.on=true;CINE.menu=!!menu;CINE.t0=now;CINE.i=PROLOGUE.length-1;CINE.next=Infinity;CINE.shotT=now;paused=!menu;
   const hud=document.getElementById('hud');if(hud)hud.hidden=true;if(menu){const mm=document.getElementById('mainmenu');if(mm)mm.hidden=true;}
   document.documentElement.classList.add('cine-mode');document.body.classList.add('cine-mode');
   snStart(menu);}catch(e){console.warn('sn136',e);}};
 cineTick=function(){};
 endPrologue=function(){if(SN.on&&!SN.end){SN.end=true;snStop();}else if(SN.on)snStop();return ep.apply(this,arguments);};
 return true;}
if(!snHook())setTimeout(snHook,0);
addEventListener('keydown',e=>{if(!SN.on||SN.end)return;if(e.code==='Space'||e.code==='Enter'||e.code==='ArrowRight'){e.preventDefault();e.stopPropagation();snGo(SN.i+1);}},true);
window.SN136=SN;
})();
// Film oynarken arkadaki 3B dünyayı çizme (ekran zaten kapalı): zayıf bilgisayarlarda film akıcı kalır, GPU dinlenir.
if(typeof renderFinal==='function'){const _rf=renderFinal;renderFinal=function(){if(window.SN136&&SN136.on&&!SN136.end&&SN136.i>=0)return;return _rf.apply(this,arguments);};}
