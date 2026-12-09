// ================= MP2 v10.18: yeni dünya haritası (M) =================
// Gerçek bir harita: arazi yüksekliğinden gölgelendirilmiş kabartma (dağlar, vadiler), göller ve nehirler, yollar, orman dokusu,
// köy/oba/kervansaray simgeleri, bölge adları; parşömen tonu. Fare tekerleğiyle yakınlaş, sürükleyerek kaydır.
// Varsayılan olarak yalnızca önemli yerler; canavar, Metin, oyuncu katmanları sağ üstteki düğmelerle açılır.
const MP2={base:null,z:2.2,cx:0,cy:0,lay:{boss:true,metin:false,mob:false,ply:true,gate:true},drag:null,open:false,raf:0};
const MP2_Z={1:['Bambu Ormanı','Sv. 1–10','#cfe8a8'],2:['Derin Orman','Sv. 10–22','#a8d8b0'],3:['Kızıl Vadi','Sv. 25–38','#ffb0a0'],4:['Buzul Dağları','Sv. 40+','#e8f6ff'],9:['Kurgan Bozkırı','Sv. 45–60','#ffe0a0'],10:['Sis Bataklığı','Sv. 48–62','#b8d8a8'],11:['Ay Ormanı','Sv. 60–75','#bfe0ff'],12:['Kızıl Kanyon','Sv. 64–79','#ffb890'],13:['Kara Yayla','Sv. 70–83','#d8c0ff']};
function mp2Base(){if(MP2.base)return MP2.base;const N=1024,c=document.createElement('canvas');c.width=c.height=N;const g=c.getContext('2d'),im=g.createImageData(N,N),D=im.data,HWn=MW+1;
  const ZC={0:[196,178,140],1:[138,170,92],2:[84,128,76],3:[164,92,70],4:[226,234,240],5:[90,84,70],6:[70,64,80],7:[126,116,104],8:[80,60,60],9:[196,170,110],10:[96,120,90],11:[70,110,120],12:[180,110,70],13:[110,96,120]};
  for(let py=0;py<N;py++)for(let px=0;px<N;px++){const tx=Math.min(MW-1,px*MW/N|0),ty=Math.min(MH-1,py*MH/N|0),i=ty*MW+tx,z=ZT[i],gr=ground[i],so=solid[i];
    let col=ZC[z]||[120,120,100];if(gr===3)col=[58,104,150];else if(gr===4)col=[190,220,236];else if(gr===1)col=[178,148,104];else if(gr===2)col=[170,160,146];
    if(so===1)col=[col[0]*.62,col[1]*.72,col[2]*.6];else if(so===2)col=[120,82,54];else if(so===8)col=[100,92,84];
    const h=HG[ty*HWn+tx]||0,hx=(HG[ty*HWn+Math.min(MW,tx+1)]||0)-(HG[ty*HWn+Math.max(0,tx-1)]||0),hy=(HG[Math.min(MH,ty+1)*HWn+tx]||0)-(HG[Math.max(0,ty-1)*HWn+tx]||0);
    let sh=1+(-hx*.55-hy*.55)*.9+h*.02;sh=Math.max(.45,Math.min(1.45,sh));const n=(Math.sin(px*12.9898+py*78.233)*43758.5453)%1*.06;
    const o=(py*N+px)*4;for(let k=0;k<3;k++){let v=col[k]*sh*(1+n);v=v*.7+[200,186,150][k]*.3;D[o+k]=Math.max(0,Math.min(255,v));}D[o+3]=255;}
  g.putImageData(im,0,0);
  // kenar karartma ve parşömen lekesi
  const gr=g.createRadialGradient(N/2,N/2,N*.3,N/2,N/2,N*.72);gr.addColorStop(0,'rgba(0,0,0,0)');gr.addColorStop(1,'rgba(40,24,10,.55)');g.fillStyle=gr;g.fillRect(0,0,N,N);
  return MP2.base=c;}
function mp2UI(){let el=document.getElementById('mp2');if(el)return el;el=document.createElement('div');el.id='mp2';el.hidden=true;
  el.innerHTML=`<div class="mp2-f"><canvas id="mp2cv"></canvas><div class="mp2-h"><b>ÖTÜKEN DİYARI</b><span id="mp2z"></span></div>
    <div class="mp2-l">${[['ply','Oyuncular'],['boss','Patronlar'],['metin','Metinler'],['mob','Canavar kampları'],['gate','Zindanlar']].map(([k,n])=>`<button data-l="${k}">${n}</button>`).join('')}</div>
    <div class="mp2-c"><button data-z="1">＋</button><button data-z="-1">－</button><button data-z="0" title="Konumuma dön">◎</button></div><button class="mp2-x" title="Kapat (M)">✕</button>
    <div class="mp2-k">Tekerlek: yakınlaş · Sürükle: kaydır · M: kapat</div></div>`;document.body.appendChild(el);
  const st=document.createElement('style');st.textContent=`#mp2{position:fixed;inset:0;z-index:40;display:grid;place-items:center;background:radial-gradient(circle,#000a,#000d)}#mp2[hidden]{display:none}
  #mp2 .mp2-f{position:relative;width:min(92vw,1100px);height:min(86vh,820px);border-radius:16px;overflow:hidden;border:1px solid #d8b26a77;box-shadow:0 0 0 1px #000,0 0 0 6px #1a120a,0 0 0 7px #d8b26a55,0 30px 80px #000}
  #mp2 canvas{width:100%;height:100%;display:block;cursor:grab}#mp2 canvas:active{cursor:grabbing}
  #mp2 .mp2-h{position:absolute;left:18px;top:14px;color:#fff0c8;text-shadow:0 2px 6px #000}#mp2 .mp2-h b{display:block;font:700 22px 'Cinzel Decorative','Cinzel',serif;letter-spacing:.12em}#mp2 .mp2-h span{font:600 14px 'Alegreya Sans SC',sans-serif;letter-spacing:.1em;color:#ffe08a}
  #mp2 .mp2-l{position:absolute;right:60px;top:14px;display:flex;gap:6px;flex-wrap:wrap;justify-content:flex-end;max-width:60%}#mp2 .mp2-l button,#mp2 .mp2-c button{border:1px solid #d8b26a55;background:#120c08d8;color:#cbb88c;border-radius:16px;padding:5px 11px;font:700 12px 'Alegreya Sans SC',sans-serif;cursor:pointer}
  #mp2 .mp2-l button.on{background:#d8b26a33;color:#ffe08a;border-color:#e8c063}
  #mp2 .mp2-c{position:absolute;right:14px;bottom:44px;display:flex;flex-direction:column;gap:6px}#mp2 .mp2-c button{width:36px;height:36px;padding:0;font-size:18px;border-radius:10px}
  #mp2 .mp2-x{position:absolute;right:14px;top:12px;width:34px;height:34px;border-radius:10px;border:1px solid #d8b26a55;background:#120c08d8;color:#f0dcae;font-size:16px;cursor:pointer}
  #mp2 .mp2-k{position:absolute;left:0;right:0;bottom:10px;text-align:center;font:600 12px 'Alegreya Sans',sans-serif;color:#d8c49acc;text-shadow:0 1px 3px #000}`;document.head.appendChild(st);
  const cv=el.querySelector('canvas');
  el.addEventListener('click',e=>{const t=e.target;if(t.classList.contains('mp2-x'))return mp2Close();if(t.dataset.l){MP2.lay[t.dataset.l]=!MP2.lay[t.dataset.l];mp2Btns();}
    if(t.dataset.z!=null){const z=+t.dataset.z;if(z===0){MP2.cx=P.x/T;MP2.cy=P.y/T;MP2.z=2.2;}else MP2.z=clamp(MP2.z*(z>0?1.35:1/1.35),1,8);}if(e.target===el)mp2Close();});
  cv.addEventListener('wheel',e=>{e.preventDefault();const r=cv.getBoundingClientRect(),k=mp2K(cv),mx=MP2.cx+(e.clientX-r.left-r.width/2)/k,my=MP2.cy+(e.clientY-r.top-r.height/2)/k;
    const nz=clamp(MP2.z*(e.deltaY<0?1.18:1/1.18),1,8);MP2.z=nz;const k2=mp2K(cv);MP2.cx=mx-(e.clientX-r.left-r.width/2)/k2;MP2.cy=my-(e.clientY-r.top-r.height/2)/k2;},{passive:false});
  cv.addEventListener('pointerdown',e=>{MP2.drag={x:e.clientX,y:e.clientY,cx:MP2.cx,cy:MP2.cy};cv.setPointerCapture(e.pointerId);});
  cv.addEventListener('pointermove',e=>{if(!MP2.drag)return;const k=mp2K(cv);MP2.cx=MP2.drag.cx-(e.clientX-MP2.drag.x)/k;MP2.cy=MP2.drag.cy-(e.clientY-MP2.drag.y)/k;});
  cv.addEventListener('pointerup',()=>{MP2.drag=null;});return el;}
function mp2Btns(){document.querySelectorAll('#mp2 [data-l]').forEach(b=>b.classList.toggle('on',!!MP2.lay[b.dataset.l]));}
function mp2K(cv){return Math.min(cv.width,cv.height)/MW*MP2.z/(window.devicePixelRatio>1?1:1);}
function mp2Open(){const el=mp2UI();el.hidden=false;MP2.open=true;MP2.cx=P.x/T;MP2.cy=P.y/T;mp2Btns();try{AU.play('open');}catch(e){}const loop=()=>{if(!MP2.open)return;try{mp2Draw();}catch(e){}MP2.raf=requestAnimationFrame(loop);};loop();}
function mp2Close(){const el=document.getElementById('mp2');if(el)el.hidden=true;MP2.open=false;cancelAnimationFrame(MP2.raf);}
function mp2Draw(){const cv=document.getElementById('mp2cv');const r=cv.getBoundingClientRect();if(cv.width!==Math.round(r.width)||cv.height!==Math.round(r.height)){cv.width=Math.round(r.width);cv.height=Math.round(r.height);}
  const g=cv.getContext('2d'),W2=cv.width,H2=cv.height,k=mp2K(cv);const B=mp2Base();const sx=x=>(x-MP2.cx)*k+W2/2,sy=y=>(y-MP2.cy)*k+H2/2;
  const hx=W2/2/k,hy=H2/2/k;MP2.cx=MW*k<=W2?MW/2:clamp(MP2.cx,hx,MW-hx);MP2.cy=MH*k<=H2?MH/2:clamp(MP2.cy,hy,MH-hy);
  g.fillStyle='#1a120a';g.fillRect(0,0,W2,H2);g.imageSmoothingEnabled=true;g.drawImage(B,sx(0),sy(0),MW*k,MH*k);
  const lab=(t,x,y,col,sz,font)=>{g.font=font||`700 ${sz}px Cinzel,serif`;g.textAlign='center';g.textBaseline='middle';g.lineWidth=Math.max(3,sz/4);g.strokeStyle='rgba(20,12,4,.85)';g.lineJoin='round';g.strokeText(t,x,y);g.fillStyle=col;g.fillText(t,x,y);};
  // bölge adları
  const ZP={1:[-Math.PI/2,65],2:[-Math.PI/2,120],3:[-Math.PI/2,170],4:[-Math.PI/2,228],9:[-.83,330],10:[.23,330],11:[1.47,330],12:[Math.PI,330],13:[-2.0,330]};
  for(const z in ZP){const [a,rr]=ZP[z],x=VCX+Math.cos(a)*rr,y=VCY+Math.sin(a)*rr,n=MP2_Z[z];if(!n)continue;const fs=clamp(10+k*4,12,26);lab(n[0].toUpperCase(),sx(x),sy(y),n[2],fs,`700 ${fs}px "Cinzel Decorative",Cinzel,serif`);lab(n[1],sx(x),sy(y)+fs*.95,'#f0e2c0',fs*.6,`600 ${fs*.6}px "Alegreya Sans SC",sans-serif`);}
  // yerleşimler
  const town=(x,y,n,col,big,below)=>{const X=sx(x),Y=sy(y),s=big?11:7;g.save();g.translate(X,Y);g.fillStyle='#120a04';g.beginPath();g.arc(0,0,s+3,0,TAU);g.fill();g.fillStyle=col;g.beginPath();g.moveTo(0,-s);g.lineTo(s,0);g.lineTo(0,s);g.lineTo(-s,0);g.closePath();g.fill();g.restore();
    if(k>(big?0:n==='Kervansaray'?2.2:1.2))lab(n,X,below?Y+s+12:Y-s-10,'#fff0c8',big?16:12,`700 ${big?16:12}px Cinzel,serif`);};
  town(VCX,VCY,'Yongan',`#ffd56a`,true);if(typeof VK!=='undefined')for(const v of VK)town(v.x,v.y,v.n,v.col||'#ffb070',false);if(typeof KS!=='undefined')for(const v of KS.list)town(v.x,v.y,'Kervansaray','#e8c063',false);
  if(typeof PZR!=='undefined')town(PZR.x,PZR.y,'Büyük Pazar','#ff9a4a',true,true);if(typeof FSH!=='undefined')for(const f of FSH.spots)if(k>1.8){g.fillStyle='#8fd0ff';g.font='13px serif';g.textAlign='center';g.fillText('🎣',sx(f.x),sy(f.y));}
  if(MP2.lay.gate){for(const gt of GATES){if(gt.kind!=='in')continue;const X=sx(gt.x/T),Y=sy(gt.y/T);g.fillStyle='#120a04';g.beginPath();g.arc(X,Y,8,0,TAU);g.fill();g.fillStyle='#ff8a3a';g.beginPath();g.arc(X,Y,5,0,TAU);g.fill();if(k>1.3)lab(DG[gt.dg].n+' · Sv. '+DG[gt.dg].lv+'+',X,Y+15,'#ffc890',12,'700 12px Cinzel,serif');}}
  for(const m of mobs){if(m.dead)continue;const X=sx(m.x/T),Y=sy(m.y/T);if(X<-20||Y<-20||X>W2+20||Y>H2+20)continue;
    if(m.boss&&MP2.lay.boss){g.fillStyle='#120a04';g.beginPath();g.arc(X,Y,8,0,TAU);g.fill();g.fillStyle='#ff4a3a';g.beginPath();g.arc(X,Y,5.5,0,TAU);g.fill();if(k>1.6)lab(m.d.n,X,Y-14,'#ffb0a0',11,'700 11px Cinzel,serif');}
    else if(m.metin&&MP2.lay.metin){g.fillStyle=METIN_COL[m.zone]||'#c48cff';g.beginPath();g.moveTo(X,Y-4);g.lineTo(X+3,Y);g.lineTo(X,Y+4);g.lineTo(X-3,Y);g.closePath();g.fill();}
    else if(MP2.lay.mob&&!m.metin&&!m.boss){g.fillStyle='rgba(255,90,70,.7)';g.fillRect(X-1.2,Y-1.2,2.4,2.4);}}
  if(typeof EV2!=='undefined'){for(const c of EV2.chests)if(!c.done){const X=sx(c.x),Y=sy(c.y);lab('✦',X,Y,'#ffd56b',18,'700 18px serif');}
    if(EV2.met){lab('☄',sx(EV2.met.x),sy(EV2.met.y),'#9fd8ff',20,'700 20px serif');}if(EV2.wb&&!EV2.wb.dead){const X=sx(EV2.wb.x/T),Y=sy(EV2.wb.y/T);g.fillStyle='#ff3a2a';g.beginPath();g.arc(X,Y,8,0,TAU);g.fill();lab('🐉',X,Y-16,'#ffb0a0',16,'700 16px serif');}}
  if(MP2.lay.ply&&typeof SOC!=='undefined')for(const o of SOC.others.values())if(o.show){const X=sx(o.x/T),Y=sy(o.y/T);g.fillStyle='#120a04';g.beginPath();g.arc(X,Y,5,0,TAU);g.fill();g.fillStyle=SOC.friends.has(o.u)?'#8ff0b0':'#5ab0ff';g.beginPath();g.arc(X,Y,3.4,0,TAU);g.fill();}
  // ben
  {const X=sx(P.x/T),Y=sy(P.y/T),pl=(now*1.5)%1;g.strokeStyle=`rgba(255,240,180,${1-pl})`;g.lineWidth=2;g.beginPath();g.arc(X,Y,8+pl*22,0,TAU);g.stroke();
    g.save();g.translate(X,Y);g.rotate(P.face);g.fillStyle='#fff6d8';g.strokeStyle='#1a0e04';g.lineWidth=2.5;g.beginPath();g.moveTo(13,0);g.lineTo(-8,-8);g.lineTo(-4,0);g.lineTo(-8,8);g.closePath();g.stroke();g.fill();g.restore();}
  const z=ZT[clamp(Math.floor(P.y/T),0,MH-1)*MW+clamp(Math.floor(P.x/T),0,MW-1)];const zn=document.getElementById('mp2z');if(zn)zn.textContent=(z===0?'Yongan Köyü':(MP2_Z[z]?MP2_Z[z][0]:''))+' · '+Math.round(P.x/T)+', '+Math.round(P.y/T);}
toggleMap=function(){if(MP2.open)mp2Close();else if(P&&state==='play')mp2Open();};
addEventListener('keydown',e=>{if(e.code==='Escape'&&MP2.open){mp2Close();e.stopPropagation();}},true);
