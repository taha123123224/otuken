// ================= MK2 v10.18: market ürün görselleri =================
// Her ürün için tek bir sahne çizilir: kategori renginde ışık huzmeli fon, Türk motifli desen, parlayan kaide,
// ana eşya büyük ve keskin (boyalı simgeler vektörel olarak 3 kat çözünürlükte çizilir), yan eşyalar arkada, adet rozetleri.
const MKA=new Map();
const MK_COL={efsun:'#e08aff',paket:'#c48cff',guc:'#5ac8ff',iksir:'#ff5a5a',binek:'#ffb040',kolay:'#9fe08a',tas:'#8fd0ff'};
function mkArt(m){if(MKA.has(m.id))return MKA.get(m.id);const W=480,H=270,c=document.createElement('canvas');c.width=W;c.height=H;const g=c.getContext('2d'),it0=m.items&&m.items[0]&&ITEMS[m.items[0][0]],col=(m.c==='efsun'&&it0&&it0.col)||MK_COL[m.c]||'#e8c063';
  const bg=g.createLinearGradient(0,0,0,H);bg.addColorStop(0,'#1c150e');bg.addColorStop(1,'#0b0806');g.fillStyle=bg;g.fillRect(0,0,W,H);
  // ışık huzmeleri
  g.save();g.translate(W/2,H*.58);for(let k=0;k<14;k++){g.rotate(TAU/14);const gr=g.createLinearGradient(0,0,0,-H);gr.addColorStop(0,col+'40');gr.addColorStop(1,col+'00');g.fillStyle=gr;g.beginPath();g.moveTo(0,0);g.lineTo(-22,-H);g.lineTo(22,-H);g.closePath();g.fill();}g.restore();
  const rg=g.createRadialGradient(W/2,H*.55,10,W/2,H*.55,W*.55);rg.addColorStop(0,col+'66');rg.addColorStop(.45,col+'22');rg.addColorStop(1,'#00000000');g.fillStyle=rg;g.fillRect(0,0,W,H);
  // motif deseni
  g.strokeStyle=col+'18';g.lineWidth=1;for(let y=-10;y<H+20;y+=26)for(let x=(y/26%2)*20-20;x<W+20;x+=40){g.beginPath();g.moveTo(x,y-8);g.lineTo(x+8,y);g.lineTo(x,y+8);g.lineTo(x-8,y);g.closePath();g.stroke();}
  // kaide
  const py=H*.8;const pg=g.createRadialGradient(W/2,py,4,W/2,py,150);pg.addColorStop(0,col+'aa');pg.addColorStop(.35,col+'33');pg.addColorStop(1,'#0000');g.fillStyle=pg;g.beginPath();g.ellipse(W/2,py,160,26,0,0,TAU);g.fill();
  g.strokeStyle=col+'cc';g.lineWidth=2;g.beginPath();g.ellipse(W/2,py,110,16,0,0,TAU);g.stroke();g.strokeStyle='#ffffff30';g.lineWidth=1;g.beginPath();g.ellipse(W/2,py,130,20,0,0,TAU);g.stroke();
  const items=m.bag?[['box_gold',1]]:(m.items||[]).filter(([id])=>ITEMS[id]);
  const drawIt=(id,cx,cy,s,a)=>{const d=ITEMS[id];if(!d)return;g.save();g.globalAlpha=a;g.translate(cx-s/2,cy-s/2);g.scale(s/64,s/64);g.shadowColor='#000c';g.shadowBlur=18;g.shadowOffsetY=10;
    try{if(typeof ic2Draw==='function'&&CFG.icons2!==false){g.lineJoin='round';g.lineCap='round';if(!ic2Draw(g,d))g.drawImage(iconCanvas(id,0),0,0,64,64);}else g.drawImage(iconCanvas(id,0),0,0,64,64);}catch(e){try{g.drawImage(iconCanvas(id,0),0,0,64,64);}catch(x){}}g.restore();};
  const badge=(n,x,y)=>{if(!(n>1))return;const t='×'+n;g.font='800 22px "Alegreya Sans SC",system-ui,sans-serif';const w=g.measureText(t).width+18;g.fillStyle='#120b06e8';g.beginPath();g.roundRect(x-w/2,y-15,w,30,15);g.fill();g.strokeStyle=col;g.lineWidth=2;g.stroke();g.fillStyle='#fff3c4';g.textAlign='center';g.textBaseline='middle';g.fillText(t,x,y+1);};
  const side=items.slice(1,4);side.forEach(([id,n],k)=>{const sx=k===0?W/2-128:k===1?W/2+128:W/2;const sy=k===2?H*.34:H*.5;drawIt(id,sx,sy,k===2?92:112,.9);badge(n,sx+34,sy+40);});
  if(items[0]){drawIt(items[0][0],W/2,H*.47,176,1);badge(items[0][1],W/2+66,H*.47+64);}
  // ışıltılar
  const rr=mulberry(m.id.length*97+m.tl);for(let k=0;k<22;k++){const x=rr()*W,y=rr()*H*.85,s=1+rr()*2.4;g.fillStyle=k%3?'#fff8':col;g.beginPath();g.moveTo(x,y-s*2.2);g.lineTo(x+s*.5,y);g.lineTo(x,y+s*2.2);g.lineTo(x-s*.5,y);g.closePath();g.fill();g.beginPath();g.moveTo(x-s*2.2,y);g.lineTo(x,y+s*.5);g.lineTo(x+s*2.2,y);g.lineTo(x,y-s*.5);g.closePath();g.fill();}
  const vg=g.createRadialGradient(W/2,H/2,H*.4,W/2,H/2,W*.7);vg.addColorStop(0,'#0000');vg.addColorStop(1,'#000a');g.fillStyle=vg;g.fillRect(0,0,W,H);
  const u=c.toDataURL('image/webp',.9);MKA.set(m.id,u);return u;}
{const pm=ptMarket;ptMarket=function(){const html=pm();try{const t=PT.mtab||'one',L=t==='one'?MK.filter(m=>m.hot):MK.filter(m=>m.c===t);const parts=html.split('<div class="pics">');
    for(let i=1;i<parts.length&&i-1<L.length;i++){const e=parts[i].indexOf('</div>');if(e<0)continue;parts[i]=`<img class="mkart" src="${mkArt(L[i-1])}" alt="">`+parts[i].slice(e);}return parts.join('<div class="pics mkp">');}catch(e){console.warn('mk2',e);return html;}};}
{const st=document.createElement('style');st.textContent=`.pmi .top{height:auto!important;aspect-ratio:16/9;padding:0!important;background:#0b0806!important;overflow:hidden}.pmi .top .pics.mkp{display:block;width:100%;height:100%}
  .pmi .top .pics.mkp img.mkart,.pmi .mkart{width:100%!important;height:100%!important;filter:none!important;object-fit:cover;display:block;transition:transform .35s ease}.pmi:hover .mkart{transform:scale(1.06)}
  .pmi .top::after{content:"";position:absolute;inset:0;box-shadow:inset 0 -30px 30px -10px #120d09;pointer-events:none}.pmi .phot{z-index:2}`;document.head.appendChild(st);}
