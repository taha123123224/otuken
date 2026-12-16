// ================= MK2 v10.18: market ürün görselleri =================
// Her ürün için tek bir sahne çizilir: kategori renginde ışık huzmeli fon, Türk motifli desen, parlayan kaide,
// ana eşya büyük ve keskin (boyalı simgeler vektörel olarak 3 kat çözünürlükte çizilir), yan eşyalar arkada, adet rozetleri.
const MKA=new Map();
const MK_COL={efsun:'#e08aff',paket:'#d8a6ff',guc:'#5ac8ff',iksir:'#ff5a5a',binek:'#ffb040',kolay:'#9fe08a',tas:'#8fd0ff'};
function mkArt(m){if(MKA.has(m.id))return MKA.get(m.id);const W=560,H=315,c=document.createElement('canvas');c.width=W;c.height=H;const g=c.getContext('2d'),it0=m.items&&m.items[0]&&ITEMS[m.items[0][0]],col=(m.c==='efsun'&&it0&&it0.col)||MK_COL[m.c]||'#e8c063';
  const bg=g.createLinearGradient(0,0,0,H);bg.addColorStop(0,'#21170f');bg.addColorStop(.55,'#110c08');bg.addColorStop(1,'#070504');g.fillStyle=bg;g.fillRect(0,0,W,H);
  // dramatik ışık huzmeleri
  g.save();g.translate(W/2,H*.56);for(let k=0;k<16;k++){g.rotate(TAU/16);const gr=g.createLinearGradient(0,0,0,-H);gr.addColorStop(0,col+'4a');gr.addColorStop(.55,col+'14');gr.addColorStop(1,col+'00');g.fillStyle=gr;g.beginPath();g.moveTo(0,0);g.lineTo(-24,-H);g.lineTo(24,-H);g.closePath();g.fill();}g.restore();
  // çift radyal aura + merkez parıltısı
  const rg=g.createRadialGradient(W/2,H*.5,12,W/2,H*.5,W*.54);rg.addColorStop(0,col+'77');rg.addColorStop(.38,col+'28');rg.addColorStop(1,'#00000000');g.fillStyle=rg;g.fillRect(0,0,W,H);
  // Göktürk baklava motif deseni
  g.strokeStyle=col+'1b';g.lineWidth=1;for(let y=-10;y<H+24;y+=28)for(let x=(y/28%2)*22-22;x<W+24;x+=44){g.beginPath();g.moveTo(x,y-9);g.lineTo(x+9,y);g.lineTo(x,y+9);g.lineTo(x-9,y);g.closePath();g.stroke();}
  // ince yaldızlı köşe süsleri
  g.strokeStyle=col+'55';g.lineWidth=1.5;for(const [sx,sy] of [[1,1],[-1,1],[1,-1],[-1,-1]]){g.save();g.translate(sx>0?14:W-14,sy>0?14:H-14);g.scale(sx,sy);g.beginPath();g.moveTo(0,22);g.lineTo(0,0);g.lineTo(22,0);g.moveTo(5,14);g.lineTo(5,5);g.lineTo(14,5);g.stroke();g.restore();}
  // kaide ve yer yansıması
  const py=H*.81;const pg=g.createRadialGradient(W/2,py,6,W/2,py,185);pg.addColorStop(0,col+'bb');pg.addColorStop(.35,col+'3a');pg.addColorStop(1,'#0000');g.fillStyle=pg;g.beginPath();g.ellipse(W/2,py,192,30,0,0,TAU);g.fill();
  g.fillStyle='rgba(8,5,3,.78)';g.beginPath();g.ellipse(W/2,py+3,128,17,0,0,TAU);g.fill();
  g.strokeStyle=col+'dd';g.lineWidth=2.2;g.beginPath();g.ellipse(W/2,py,128,17,0,0,TAU);g.stroke();
  g.strokeStyle='#fff4d244';g.lineWidth=1.1;g.beginPath();g.ellipse(W/2,py,152,22,0,0,TAU);g.stroke();
  const items=m.bag?[['box_gold',1]]:(m.items||[]).filter(([id])=>ITEMS[id]);
  const drawIt=(id,cx,cy,s,a,rim)=>{const d=ITEMS[id];if(!d)return;g.save();
    if(rim){const rm=g.createRadialGradient(cx,cy,s*.08,cx,cy,s*.58);rm.addColorStop(0,(d.col||col)+'66');rm.addColorStop(.55,(d.col||col)+'1a');rm.addColorStop(1,'#0000');g.fillStyle=rm;g.beginPath();g.arc(cx,cy,s*.58,0,TAU);g.fill();}
    g.globalAlpha=a;g.translate(cx-s/2,cy-s/2);g.scale(s/64,s/64);g.shadowColor='#000d';g.shadowBlur=20;g.shadowOffsetY=12;
    try{if(typeof ic2Draw==='function'&&CFG.icons2!==false){g.lineJoin='round';g.lineCap='round';if(!ic2Draw(g,d))g.drawImage(iconCanvas(id,0),0,0,64,64);}else g.drawImage(iconCanvas(id,0),0,0,64,64);}catch(e){try{g.drawImage(iconCanvas(id,0),0,0,64,64);}catch(x){}}g.restore();};
  const badge=(n,x,y)=>{if(!(n>1))return;const t='×'+n;g.font='800 24px "Alegreya Sans SC",system-ui,sans-serif';const w=g.measureText(t).width+20;
    const bgb=g.createLinearGradient(0,y-16,0,y+16);bgb.addColorStop(0,'#2a1c10f2');bgb.addColorStop(1,'#0c0704f5');g.fillStyle=bgb;
    g.beginPath();g.roundRect(x-w/2,y-16,w,32,16);g.fill();g.strokeStyle=col;g.lineWidth=2.2;g.stroke();
    g.fillStyle='#fff4cc';g.textAlign='center';g.textBaseline='middle';g.fillText(t,x,y+1);};
  const side=items.slice(1,4);side.forEach(([id,n],k)=>{const sx=k===0?W/2-154:k===1?W/2+154:W/2;const sy=k===2?H*.33:H*.5;drawIt(id,sx,sy,k===2?106:130,.92,false);badge(n,sx+40,sy+46);});
  if(items[0]){drawIt(items[0][0],W/2,H*.47,212,1,true);badge(items[0][1],W/2+78,H*.47+74);}
  // ışıltılar & altın tozları
  const rr=mulberry(m.id.length*97+m.tl);for(let k=0;k<30;k++){const x=rr()*W,y=rr()*H*.86,s=1.1+rr()*2.7;g.fillStyle=k%3?'#fff9':col;g.beginPath();g.moveTo(x,y-s*2.3);g.lineTo(x+s*.52,y);g.lineTo(x,y+s*2.3);g.lineTo(x-s*.52,y);g.closePath();g.fill();g.beginPath();g.moveTo(x-s*2.3,y);g.lineTo(x,y+s*.52);g.lineTo(x+s*2.3,y);g.lineTo(x,y-s*.52);g.closePath();g.fill();}
  const vg=g.createRadialGradient(W/2,H/2,H*.42,W/2,H/2,W*.72);vg.addColorStop(0,'#0000');vg.addColorStop(1,'#000b');g.fillStyle=vg;g.fillRect(0,0,W,H);
  const u=c.toDataURL('image/webp',.92);MKA.set(m.id,u);return u;}
{const pm=ptMarket;ptMarket=function(){const html=pm();try{const t=PT.mtab||'one',L=t==='one'?MK.filter(m=>m.hot):MK.filter(m=>m.c===t);const parts=html.split('<div class="pics">');
    for(let i=1;i<parts.length&&i-1<L.length;i++){const e=parts[i].indexOf('</div>');if(e<0)continue;parts[i]=`<img class="mkart" src="${mkArt(L[i-1])}" alt="">`+parts[i].slice(e);}return parts.join('<div class="pics mkp">');}catch(e){console.warn('mk2',e);return html;}};}
{const st=document.createElement('style');st.textContent=`.pmi .top{height:auto!important;aspect-ratio:16/9;padding:0!important;background:#0b0806!important;overflow:hidden}.pmi .top .pics.mkp{display:block;width:100%;height:100%}
  .pmi .top .pics.mkp img.mkart,.pmi .mkart{width:100%!important;height:100%!important;filter:none!important;object-fit:cover;display:block;transition:transform .35s ease}.pmi:hover .mkart{transform:scale(1.06)}
  .pmi .top::after{content:"";position:absolute;inset:0;box-shadow:inset 0 -30px 30px -10px #120d09;pointer-events:none}.pmi .phot{z-index:2}`;document.head.appendChild(st);}
