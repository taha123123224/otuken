// ================= IC2 v10.13: boyalı (painterly) eşya ve menü simgeleri =================
// Her tüketim/malzeme/kitap/kâğıt/efsun/taş/sandık simgesi el boyaması görünümünde, katmanlı gölgelendirme, kenar ışığı,
// koyu dış çizgi ve arkasında renkli bir hale ile çizilir (64 birimlik alanda, 96 px tuvale). Silah/zırh 3B simgelerinin
// arkasına da aynı hale eklenir. Alt menü düğmeleri aynı tarzda boyalı küçük resimler kullanır.
const IC2={};
function ic2Rng(s){let x=s|0||1;return()=>{x^=x<<13;x^=x>>>17;x^=x<<5;return ((x>>>0)%10000)/10000;};}
function ic2Hash(str){let h=2166136261;for(let i=0;i<str.length;i++){h^=str.charCodeAt(i);h=Math.imul(h,16777619);}return h>>>0;}
function ic2Halo(g,col,a=.55,x=32,y=34,r=31){const gr=g.createRadialGradient(x,y,2,x,y,r);gr.addColorStop(0,hexA(col,a));gr.addColorStop(.45,hexA(col,a*.45));gr.addColorStop(1,hexA(col,0));g.fillStyle=gr;g.fillRect(0,0,64,64);}
function ic2Lin(g,x0,y0,x1,y1,st){const gr=g.createLinearGradient(x0,y0,x1,y1);st.forEach(([p,c])=>gr.addColorStop(p,c));return gr;}
function ic2Rad(g,x,y,r0,r1,st,ox=0,oy=0){const gr=g.createRadialGradient(x+ox,y+oy,r0,x,y,r1);st.forEach(([p,c])=>gr.addColorStop(p,c));return gr;}
function ic2Ink(g,w=1.4){g.strokeStyle='rgba(18,10,4,.92)';g.lineWidth=w;g.stroke();}
function ic2Shine(g,x,y,rx,ry,rot,a=.7){g.save();g.translate(x,y);g.rotate(rot);const gr=g.createRadialGradient(0,0,0,0,0,rx);gr.addColorStop(0,`rgba(255,255,255,${a})`);gr.addColorStop(1,'rgba(255,255,255,0)');g.fillStyle=gr;g.scale(1,ry/rx);g.beginPath();g.arc(0,0,rx,0,TAU);g.fill();g.restore();}
function ic2Spark(g,x,y,r,col='#fff'){g.save();g.globalCompositeOperation='lighter';g.fillStyle=col;g.beginPath();g.moveTo(x,y-r);g.quadraticCurveTo(x,y,x+r,y);g.quadraticCurveTo(x,y,x,y+r);g.quadraticCurveTo(x,y,x-r,y);g.quadraticCurveTo(x,y,x,y-r);g.fill();g.restore();}
function ic2Shade(c,k){const C=new THREE.Color(c);if(k>0)C.lerp(new THREE.Color(1,1,1),k);else C.multiplyScalar(1+k);return '#'+C.getHexString();}
// ---------- nesneler ----------
function ic2Potion(g,liq,tall){const bx=32,by=tall?40:41,br=tall?13:16.5;g.save();
  // gövde + boyun
  const body=()=>{g.beginPath();if(tall){g.moveTo(bx-6,16);g.lineTo(bx-6,24);g.bezierCurveTo(bx-br-2,28,bx-br,36,bx-br,44);g.bezierCurveTo(bx-br,56,bx+br,56,bx+br,44);g.bezierCurveTo(bx+br,36,bx+br+2,28,bx+6,24);g.lineTo(bx+6,16);g.closePath();}
    else{g.moveTo(bx-5,15);g.lineTo(bx-5,24.5);g.arc(bx,by,br,-Math.PI/2-.33,-Math.PI/2+.33+TAU-0.0001,false);g.lineTo(bx+5,15);g.closePath();}};
  g.shadowColor=hexA(liq,.9);g.shadowBlur=10;body();g.fillStyle=ic2Rad(g,bx,by,2,br+4,[[0,'rgba(220,240,255,.35)'],[1,'rgba(120,160,200,.18)']]);g.fill();g.shadowBlur=0;
  // sıvı
  g.save();body();g.clip();const lv=tall?30:33;g.beginPath();g.moveTo(0,lv);for(let x=0;x<=64;x+=4)g.lineTo(x,lv+Math.sin(x*.35)*1.2);g.lineTo(64,64);g.lineTo(0,64);g.closePath();
  g.fillStyle=ic2Rad(g,bx-3,by+2,1,br+6,[[0,ic2Shade(liq,.55)],[.45,liq],[1,ic2Shade(liq,-.55)]]);g.fill();
  g.globalCompositeOperation='lighter';g.strokeStyle=hexA(ic2Shade(liq,.5),.28);g.lineWidth=1;g.beginPath();g.arc(bx+1,by+3,br*.45,.4,3.6);g.stroke();g.beginPath();g.arc(bx-2,by+1,br*.25,3.4,6.1);g.stroke();
  const r=ic2Rng(ic2Hash(liq));for(let i=0;i<7;i++){g.fillStyle=`rgba(255,255,255,${.25+r()*.4})`;g.beginPath();g.arc(bx-br*.6+r()*br*1.2,lv+3+r()*br,0.6+r()*1.2,0,TAU);g.fill();}
  g.globalCompositeOperation='source-over';g.fillStyle='rgba(255,255,255,.35)';g.fillRect(0,lv-1,64,1.6);g.restore();
  // cam kenarı ve parıltı
  body();ic2Ink(g,1.5);body();g.strokeStyle='rgba(230,245,255,.55)';g.lineWidth=.8;g.stroke();
  ic2Shine(g,bx-br*.5,by-br*.25,br*.42,br*.22,-.9,.85);g.fillStyle='rgba(255,255,255,.75)';g.beginPath();g.ellipse(bx+br*.55,by+br*.35,1.1,2.6,-.5,0,TAU);g.fill();
  // ağız ve mantar
  g.fillStyle=ic2Lin(g,bx-7,0,bx+7,0,[[0,'#8a8f9a'],[.5,'#e8eef6'],[1,'#7a7f8a']]);g.beginPath();g.roundRect(bx-7,14,14,4,2);g.fill();ic2Ink(g,1);
  g.fillStyle=ic2Lin(g,bx-6,0,bx+6,0,[[0,'#8a5a2a'],[.45,'#e6b070'],[1,'#7a4a20']]);g.beginPath();g.moveTo(bx-5.5,15);g.lineTo(bx-6.5,6);g.quadraticCurveTo(bx,4,bx+6.5,6);g.lineTo(bx+5.5,15);g.closePath();g.fill();ic2Ink(g,1.2);
  g.fillStyle='rgba(90,50,20,.6)';for(let i=0;i<4;i++){g.beginPath();g.arc(bx-3+i*2.2,8+(i%2)*3,.7,0,TAU);g.fill();}
  ic2Spark(g,bx+br*.6,by-br*.8,3.2,'#fff');g.restore();}
function ic2Scroll(g,rune,ribbon='#b8282a'){g.save();g.translate(32,33);g.rotate(-.18);
  const W=34,H=30;g.shadowColor='rgba(0,0,0,.6)';g.shadowBlur=5;g.shadowOffsetY=2;
  g.beginPath();g.moveTo(-W/2,-H/2);g.bezierCurveTo(-W/4,-H/2-3,W/4,-H/2+3,W/2,-H/2);g.lineTo(W/2,H/2);g.bezierCurveTo(W/4,H/2+3,-W/4,H/2-3,-W/2,H/2);g.closePath();
  g.fillStyle=ic2Rad(g,0,0,2,W*.8,[[0,'#f6dfa6'],[.6,'#e0b874'],[1,'#a8763a']]);g.fill();g.shadowBlur=0;g.shadowOffsetY=0;ic2Ink(g,1.3);
  const r=ic2Rng(ic2Hash(rune+'s'));g.globalAlpha=.18;g.fillStyle='#6a3a10';for(let i=0;i<40;i++){g.fillRect(-W/2+r()*W,-H/2+r()*H,r()*3,.6);}g.globalAlpha=1;
  // rünler
  g.save();g.shadowColor=rune;g.shadowBlur=7;g.strokeStyle=ic2Shade(rune,-.15);g.lineWidth=1.7;g.lineCap='round';
  for(let row=0;row<4;row++){let x=-W/2+5;const y=-H/2+6+row*6;while(x<W/2-6){const w=2+r()*3.5;g.beginPath();g.moveTo(x,y+r()*1.5);g.quadraticCurveTo(x+w/2,y-2+r()*4,x+w,y+r()*1.5);g.stroke();x+=w+1.6+r()*1.5;}}g.restore();
  // rulolar
  for(const s of [-1,1]){const y=s*H/2;g.fillStyle=ic2Lin(g,0,y-3,0,y+3,[[0,'#f0d8a0'],[.5,'#c89a58'],[1,'#7a5226']]);g.beginPath();g.roundRect(-W/2-3,y-3.2,W+6,6.4,3);g.fill();ic2Ink(g,1.1);
    for(const e of [-1,1]){g.fillStyle=ic2Rad(g,e*(W/2+5),y,0,3.6,[[0,'#fff2b0'],[.5,'#e0a83a'],[1,'#7a4a10']],-1,-1);g.beginPath();g.arc(e*(W/2+5),y,3.4,0,TAU);g.fill();ic2Ink(g,1);}}
  g.fillStyle=ribbon;g.beginPath();g.moveTo(W/2-8,H/2);g.lineTo(W/2-6,H/2+10);g.lineTo(W/2-4,H/2+7);g.lineTo(W/2-2,H/2+10);g.lineTo(W/2,H/2);g.closePath();g.fill();ic2Ink(g,.9);
  g.restore();}
function ic2Book(g,cov,emb,glow){g.save();g.translate(32,33);
  const p=[[-15,-17],[13,-20],[17,15],[-11,18]];const path=(o=0)=>{g.beginPath();g.moveTo(p[0][0]-o,p[0][1]-o);for(let i=1;i<4;i++)g.lineTo(p[i][0]+(i===1||i===2?o:-o),p[i][1]+(i>1?o:-o));g.closePath();};
  // sayfa kalınlığı
  g.fillStyle=ic2Lin(g,0,-18,0,22,[[0,'#f4e8c8'],[1,'#c8b088']]);g.beginPath();g.moveTo(13,-20);g.lineTo(19,-15);g.lineTo(22,19);g.lineTo(-7,23);g.lineTo(-11,18);g.lineTo(17,15);g.closePath();g.fill();ic2Ink(g,1.1);
  g.strokeStyle='rgba(120,90,50,.45)';g.lineWidth=.6;for(let i=1;i<5;i++){g.beginPath();g.moveTo(17+i*1,15-i*.2);g.lineTo(14+i*1.2,-19+i*1);g.stroke();}
  // kapak
  g.shadowColor='rgba(0,0,0,.5)';g.shadowBlur=4;path();g.fillStyle=ic2Rad(g,0,0,2,26,[[0,ic2Shade(cov,.25)],[.7,cov],[1,ic2Shade(cov,-.5)]],-4,-6);g.fill();g.shadowBlur=0;ic2Ink(g,1.4);
  const r=ic2Rng(ic2Hash(cov));g.globalAlpha=.15;g.fillStyle='#000';for(let i=0;i<60;i++)g.fillRect(-13+r()*28,-17+r()*33,r()*2,r()*2);g.globalAlpha=1;
  g.strokeStyle=hexA('#e8c063',.55);g.lineWidth=1;g.beginPath();g.moveTo(-11,-13);g.lineTo(10,-15.5);g.lineTo(13.5,11.5);g.lineTo(-8,14);g.closePath();g.stroke();
  // altın köşeler
  for(const [x,y,a] of [[-15,-17,0],[13,-20,1.5],[17,15,3.1],[-11,18,4.6]]){g.save();g.translate(x,y);g.rotate(a);g.fillStyle=ic2Lin(g,-1,-1,6,6,[[0,'#fff0b0'],[.5,'#e0a83a'],[1,'#8a5a12']]);g.beginPath();g.moveTo(-1.5,-1.5);g.lineTo(8,-1.5);g.lineTo(-1.5,8);g.closePath();g.fill();ic2Ink(g,.9);g.restore();}
  // amblem
  g.save();g.translate(1,-1);if(glow){g.shadowColor=emb;g.shadowBlur=10;}g.fillStyle=ic2Rad(g,0,0,0,7,[[0,ic2Shade(emb,.6)],[.6,emb],[1,ic2Shade(emb,-.4)]],-1.5,-1.5);
  g.beginPath();g.moveTo(0,-7.5);g.lineTo(6,0);g.lineTo(0,7.5);g.lineTo(-6,0);g.closePath();g.fill();g.shadowBlur=0;ic2Ink(g,1);ic2Shine(g,-1.5,-2.5,2.6,1.5,-.6,.8);g.restore();
  // kilit
  g.fillStyle=ic2Lin(g,14,0,20,0,[[0,'#c8902a'],[1,'#7a4a12']]);g.beginPath();g.roundRect(13,-4,7,8,1.5);g.fill();ic2Ink(g,.9);g.fillStyle='#d8282a';g.beginPath();g.arc(16.5,0,1.6,0,TAU);g.fill();
  g.restore();}
function ic2Coin(g,core,rim='#d8a03a'){g.save();g.translate(32,33);g.rotate(-.2);
  g.fillStyle=ic2Shade(rim,-.5);g.beginPath();g.ellipse(1.5,3,20,17,0,0,TAU);g.fill();
  g.shadowColor=hexA(rim,.8);g.shadowBlur=8;g.fillStyle=ic2Rad(g,0,0,2,21,[[0,ic2Shade(rim,.5)],[.7,rim],[1,ic2Shade(rim,-.45)]],-5,-5);g.beginPath();g.ellipse(0,0,20,17,0,0,TAU);g.fill();g.shadowBlur=0;ic2Ink(g,1.4);
  g.strokeStyle=hexA(ic2Shade(rim,-.55),.8);g.lineWidth=1;for(let i=0;i<18;i++){const a=i/18*TAU;g.beginPath();g.moveTo(Math.cos(a)*16.5,Math.sin(a)*14);g.lineTo(Math.cos(a)*19,Math.sin(a)*16.2);g.stroke();}
  g.fillStyle=ic2Rad(g,0,0,1,13,[[0,ic2Shade(core,.4)],[1,ic2Shade(core,-.6)]]);g.beginPath();g.ellipse(0,0,13,11,0,0,TAU);g.fill();ic2Ink(g,1);
  g.save();g.globalCompositeOperation='lighter';g.shadowColor=core;g.shadowBlur=8;g.strokeStyle=ic2Shade(core,.55);g.lineWidth=2.2;g.lineCap='round';g.beginPath();
  for(let t=0;t<4.2*Math.PI;t+=.15){const rr=1+t*.85;const x=Math.cos(t)*rr*1.05,y=Math.sin(t)*rr*.9;t===0?g.moveTo(x,y):g.lineTo(x,y);}g.stroke();g.restore();
  ic2Shine(g,-8,-8,7,3.5,-.7,.7);g.restore();ic2Spark(g,47,17,3.4);}
function ic2Gem(g,col){g.save();g.translate(32,34);g.shadowColor=col;g.shadowBlur=12;
  const P=[[0,-19],[14,-7],[10,14],[0,20],[-10,14],[-14,-7]];g.beginPath();P.forEach(([x,y],i)=>i?g.lineTo(x,y):g.moveTo(x,y));g.closePath();g.fillStyle=col;g.fill();g.shadowBlur=0;
  const fac=(pts,k)=>{g.beginPath();pts.forEach(([x,y],i)=>i?g.lineTo(x,y):g.moveTo(x,y));g.closePath();g.fillStyle=ic2Shade(col,k);g.fill();};
  fac([[0,-19],[14,-7],[0,-5]],.45);fac([[0,-19],[-14,-7],[0,-5]],.2);fac([[-14,-7],[0,-5],[-10,14]],-.15);fac([[14,-7],[0,-5],[10,14]],-.35);fac([[0,-5],[-10,14],[0,20]],-.05);fac([[0,-5],[10,14],[0,20]],-.5);
  g.beginPath();P.forEach(([x,y],i)=>i?g.lineTo(x,y):g.moveTo(x,y));g.closePath();ic2Ink(g,1.4);g.strokeStyle='rgba(255,255,255,.35)';g.lineWidth=.7;g.beginPath();g.moveTo(0,-19);g.lineTo(0,-5);g.lineTo(-10,14);g.moveTo(0,-5);g.lineTo(10,14);g.stroke();
  g.restore();ic2Spark(g,27,20,4);ic2Spark(g,40,44,2.4);}
function ic2Crystal(g,col){g.save();g.translate(32,40);g.shadowColor=col;g.shadowBlur=14;
  const shard=(x,h,w,a)=>{g.save();g.translate(x,0);g.rotate(a);g.beginPath();g.moveTo(-w,0);g.lineTo(-w*.9,-h*.75);g.lineTo(0,-h);g.lineTo(w*.9,-h*.75);g.lineTo(w,0);g.closePath();
    g.fillStyle=ic2Lin(g,-w,0,w,0,[[0,ic2Shade(col,.5)],[.5,col],[1,ic2Shade(col,-.45)]]);g.fill();ic2Ink(g,1.1);g.strokeStyle='rgba(255,255,255,.5)';g.lineWidth=.7;g.beginPath();g.moveTo(0,-h);g.lineTo(0,0);g.stroke();g.restore();};
  shard(-9,18,4.5,-.42);shard(9,20,5,.38);g.shadowBlur=16;shard(0,30,6.5,0);g.shadowBlur=0;
  g.fillStyle=ic2Lin(g,0,-2,0,8,[[0,'#6a625a'],[1,'#2a2622']]);g.beginPath();g.ellipse(0,2,16,5,0,0,TAU);g.fill();ic2Ink(g,1.1);g.restore();ic2Spark(g,32,13,3.6);}
function ic2Chest(g,wood='#8a5a2e',metal='#9aa0a8',glow){g.save();g.translate(32,36);
  const W=21,H=12;if(glow)ic2Halo(g,glow,.5,0,-6,26);
  // gövde
  g.fillStyle=ic2Lin(g,0,-2,0,H+6,[[0,ic2Shade(wood,.15)],[1,ic2Shade(wood,-.45)]]);g.beginPath();g.moveTo(-W,-2);g.lineTo(W,-2);g.lineTo(W-1,H+5);g.lineTo(-W+1,H+5);g.closePath();g.fill();ic2Ink(g,1.3);
  g.strokeStyle='rgba(40,20,8,.6)';g.lineWidth=.8;for(const y of [3,8,13]){g.beginPath();g.moveTo(-W+1,y);g.lineTo(W-1,y);g.stroke();}
  // kapak
  g.beginPath();g.moveTo(-W,-2);g.lineTo(-W,-9);g.bezierCurveTo(-W,-19,W,-19,W,-9);g.lineTo(W,-2);g.closePath();g.fillStyle=ic2Rad(g,-4,-12,2,26,[[0,ic2Shade(wood,.4)],[1,ic2Shade(wood,-.3)]]);g.fill();ic2Ink(g,1.3);
  g.strokeStyle='rgba(40,20,8,.55)';g.lineWidth=.8;for(const x of [-12,-4,4,12]){g.beginPath();g.moveTo(x,-2);g.quadraticCurveTo(x*1.05,-13,x*.9,-15);g.stroke();}
  // demir bantlar
  for(const x of [-W+3,W-6]){g.fillStyle=ic2Lin(g,x,0,x+3,0,[[0,ic2Shade(metal,.4)],[1,ic2Shade(metal,-.5)]]);g.beginPath();g.moveTo(x,-15.5);g.quadraticCurveTo(x+1.5,-17,x+3,-15.5);g.lineTo(x+3,H+5);g.lineTo(x,H+5);g.closePath();g.fill();ic2Ink(g,.9);
    g.fillStyle='#e8eef4';for(const y of [-10,0,8]){g.beginPath();g.arc(x+1.5,y,.8,0,TAU);g.fill();}}
  g.fillStyle=ic2Lin(g,0,-3,0,3,[[0,ic2Shade(metal,.35)],[1,ic2Shade(metal,-.5)]]);g.fillRect(-W,-4,W*2,3.5);g.beginPath();g.rect(-W,-4,W*2,3.5);ic2Ink(g,.9);
  // kilit
  g.fillStyle=ic2Lin(g,-4,-6,4,4,[[0,'#ffe8a0'],[.5,'#d89a2a'],[1,'#7a4a12']]);g.beginPath();g.roundRect(-4,-6,8,9,2);g.fill();ic2Ink(g,1);g.fillStyle='#1a1008';g.beginPath();g.arc(0,-2,1.3,0,TAU);g.fill();g.fillRect(-.5,-2,1,3);
  // altınlar
  for(const [x,y] of [[-W+2,H+8],[-W+6,H+9],[W-3,H+8]]){g.fillStyle=ic2Rad(g,x,y,0,3,[[0,'#fff2a0'],[1,'#b8801a']]);g.beginPath();g.ellipse(x,y,3,1.8,0,0,TAU);g.fill();ic2Ink(g,.7);}
  g.fillStyle='#3ad0a0';g.beginPath();g.moveTo(W+1,H+5);g.lineTo(W+3,H+8);g.lineTo(W+1,H+10);g.lineTo(W-1,H+8);g.closePath();g.fill();
  g.restore();}
function ic2Pouch(g){g.save();g.translate(32,38);g.fillStyle=ic2Rad(g,-4,-2,2,22,[[0,'#b08050'],[.6,'#7a5030'],[1,'#3a2010']]);
  g.beginPath();g.moveTo(-6,-14);g.bezierCurveTo(-22,-6,-22,18,0,18);g.bezierCurveTo(22,18,22,-6,6,-14);g.closePath();g.fill();ic2Ink(g,1.4);
  g.fillStyle='#8a5a30';g.beginPath();g.moveTo(-9,-20);g.lineTo(-4,-13);g.lineTo(4,-13);g.lineTo(9,-20);g.lineTo(3,-16);g.lineTo(0,-21);g.lineTo(-3,-16);g.closePath();g.fill();ic2Ink(g,1);
  g.strokeStyle='#d8b060';g.lineWidth=2;g.beginPath();g.moveTo(-7,-13);g.quadraticCurveTo(0,-10,7,-13);g.stroke();
  for(const [x,y] of [[-14,16],[-9,18],[12,17],[16,14],[8,19]]){g.fillStyle=ic2Rad(g,x,y,0,3.4,[[0,'#fff4a8'],[1,'#c08a18']]);g.beginPath();g.ellipse(x,y,3.4,2,0,0,TAU);g.fill();ic2Ink(g,.7);}
  g.restore();ic2Spark(g,44,22,3.4);}
function ic2Pelt(g,col){g.save();g.translate(32,34);const r=ic2Rng(ic2Hash(col));g.beginPath();
  const pts=[[-18,-10],[-10,-17],[-3,-12],[4,-18],[12,-12],[19,-14],[16,-2],[21,8],[12,12],[8,19],[0,13],[-8,19],[-12,10],[-21,10],[-16,0]];pts.forEach(([x,y],i)=>i?g.lineTo(x,y):g.moveTo(x,y));g.closePath();
  g.fillStyle=ic2Rad(g,-3,-3,2,24,[[0,ic2Shade(col,.35)],[.7,col],[1,ic2Shade(col,-.5)]]);g.fill();ic2Ink(g,1.3);
  g.strokeStyle=hexA(ic2Shade(col,.55),.6);g.lineWidth=.8;for(let i=0;i<70;i++){const x=-16+r()*32,y=-13+r()*28,a=.6+r()*.6;g.beginPath();g.moveTo(x,y);g.lineTo(x+Math.cos(a)*3,y+Math.sin(a)*3);g.stroke();}
  g.strokeStyle=hexA(ic2Shade(col,-.6),.5);for(let i=0;i<40;i++){const x=-16+r()*32,y=-13+r()*28;g.beginPath();g.moveTo(x,y);g.lineTo(x+2,y+2.5);g.stroke();}g.restore();}
function ic2Claw(g,col='#e8dcc0',n=3){g.save();g.translate(30,36);for(let i=0;i<n;i++){g.save();g.translate((i-(n-1)/2)*9,i===1?-3:0);g.rotate((i-(n-1)/2)*.22);
    g.beginPath();g.moveTo(-4,14);g.bezierCurveTo(-5,0,-2,-12,8,-18);g.bezierCurveTo(3,-8,3,4,4,14);g.closePath();g.fillStyle=ic2Lin(g,-4,0,6,0,[[0,ic2Shade(col,.3)],[.6,col],[1,ic2Shade(col,-.5)]]);g.fill();ic2Ink(g,1.2);
    g.strokeStyle='rgba(255,255,255,.6)';g.lineWidth=.8;g.beginPath();g.moveTo(-2.5,10);g.bezierCurveTo(-3,0,-1,-9,6,-15);g.stroke();g.restore();}
  g.fillStyle=ic2Rad(g,0,14,1,14,[[0,'#6a4a32'],[1,'#2a180c']]);g.beginPath();g.ellipse(0,15,15,5,0,0,TAU);g.fill();ic2Ink(g,1);g.restore();}
function ic2Bone(g){g.save();g.translate(32,32);g.rotate(-.75);const c=ic2Lin(g,0,-5,0,5,[[0,'#fff6e0'],[.5,'#e0d0a8'],[1,'#9a8058']]);g.fillStyle=c;
  g.beginPath();g.moveTo(-16,-3);g.lineTo(16,-3);g.arc(19,-4,4.5,Math.PI*.8,Math.PI*2.1,false);g.arc(19,4,4.5,-Math.PI*.1,Math.PI*1.2,false);g.lineTo(-16,3);g.arc(-19,4,4.5,Math.PI*.2,Math.PI*1.1+.3,false);g.arc(-19,-4,4.5,Math.PI*.9,Math.PI*1.8+.3,false);g.closePath();g.fill();ic2Ink(g,1.3);
  g.strokeStyle='rgba(255,255,255,.6)';g.lineWidth=.9;g.beginPath();g.moveTo(-14,-1.8);g.lineTo(14,-1.8);g.stroke();g.restore();}
function ic2Spool(g){g.save();g.translate(32,34);for(const s of [-1,1]){g.fillStyle=ic2Lin(g,0,s*14-2,0,s*14+2,[[0,'#c89a58'],[1,'#6a4220']]);g.beginPath();g.ellipse(0,s*14,15,4.5,0,0,TAU);g.fill();ic2Ink(g,1.1);}
  g.fillStyle=ic2Lin(g,-11,0,11,0,[[0,'#bcc4d8'],[.4,'#fafcff'],[1,'#8a92a8']]);g.fillRect(-11,-13,22,26);g.strokeStyle='rgba(120,130,160,.5)';g.lineWidth=.6;for(let y=-12;y<13;y+=1.6){g.beginPath();g.moveTo(-11,y);g.lineTo(11,y+.8);g.stroke();}
  g.beginPath();g.rect(-11,-13,22,26);ic2Ink(g,1.1);g.strokeStyle='rgba(250,252,255,.8)';g.lineWidth=1;g.beginPath();g.moveTo(11,6);g.bezierCurveTo(20,10,22,20,16,24);g.stroke();g.restore();ic2Spark(g,23,22,3);}
function ic2Ore(g,col){g.save();g.translate(32,36);g.fillStyle=ic2Rad(g,-4,-6,2,24,[[0,'#8a847c'],[.6,'#5a5550'],[1,'#26221e']]);
  g.beginPath();g.moveTo(-20,10);g.lineTo(-14,-10);g.lineTo(-2,-17);g.lineTo(14,-12);g.lineTo(21,2);g.lineTo(14,15);g.lineTo(-8,17);g.closePath();g.fill();ic2Ink(g,1.3);
  g.fillStyle='rgba(255,255,255,.12)';g.beginPath();g.moveTo(-14,-10);g.lineTo(-2,-17);g.lineTo(-4,-4);g.closePath();g.fill();
  g.shadowColor=col;g.shadowBlur=8;for(const [x,y,r] of [[-5,2,5.5],[8,-4,4.5],[4,9,3.6],[-12,8,3]]){g.fillStyle=ic2Lin(g,x-r,y-r,x+r,y+r,[[0,ic2Shade(col,.6)],[.5,col],[1,ic2Shade(col,-.4)]]);g.beginPath();g.moveTo(x,y-r);g.lineTo(x+r*.85,y);g.lineTo(x,y+r);g.lineTo(x-r*.85,y);g.closePath();g.fill();}
  g.shadowBlur=0;g.restore();ic2Spark(g,28,36,2.8);}
function ic2Seal(g,col,kind){g.save();g.translate(32,34);g.shadowColor='rgba(0,0,0,.5)';g.shadowBlur=4;g.beginPath();for(let i=0;i<14;i++){const a=i/14*TAU,r=17+(i%2?2.4:0);g.lineTo(Math.cos(a)*r,Math.sin(a)*r);}g.closePath();
  g.fillStyle=ic2Rad(g,0,0,2,20,[[0,ic2Shade(col,.35)],[.7,col],[1,ic2Shade(col,-.5)]],-4,-4);g.fill();g.shadowBlur=0;ic2Ink(g,1.3);
  g.strokeStyle=hexA(ic2Shade(col,-.55),.9);g.lineWidth=1.4;g.beginPath();g.arc(0,0,12.5,0,TAU);g.stroke();g.fillStyle=ic2Shade(col,-.45);g.strokeStyle=ic2Shade(col,.5);g.lineWidth=1.2;
  if(kind==='horse'){g.beginPath();g.moveTo(-6,9);g.lineTo(-4,0);g.quadraticCurveTo(-4,-7,2,-9);g.lineTo(4,-11);g.lineTo(5,-8);g.quadraticCurveTo(9,-6,8,-2);g.lineTo(5,-1);g.quadraticCurveTo(1,0,3,9);g.closePath();g.fill();g.stroke();}
  else{for(const [x,y,r] of [[0,3,4.5],[-5,-3,2.2],[-1.8,-6.5,2.2],[2,-6.5,2.2],[5.3,-3,2.2]]){g.beginPath();g.arc(x,y,r,0,TAU);g.fill();g.stroke();}}
  ic2Shine(g,-6,-8,6,3,-.7,.55);g.restore();}
function ic2Gift(g){g.save();g.translate(32,36);g.fillStyle=ic2Lin(g,-16,0,16,0,[[0,'#e0303a'],[1,'#8a1218']]);g.beginPath();g.rect(-15,-6,30,21);g.fill();ic2Ink(g,1.2);
  g.fillStyle=ic2Lin(g,0,-12,0,-5,[[0,'#ff5a5a'],[1,'#b81c24']]);g.beginPath();g.rect(-17,-12,34,7);g.fill();ic2Ink(g,1.2);
  g.fillStyle=ic2Lin(g,-3,0,3,0,[[0,'#ffe080'],[1,'#c08a18']]);g.fillRect(-3,-12,6,27);g.beginPath();g.rect(-3,-12,6,27);ic2Ink(g,.8);
  for(const s of [-1,1]){g.beginPath();g.moveTo(0,-12);g.bezierCurveTo(s*14,-24,s*16,-12,0,-12);g.fillStyle='#f0c040';g.fill();ic2Ink(g,1);}g.restore();ic2Spark(g,46,18,3.5);}
// ---------- dağıtıcı ----------
const IC2_STONE=id=>typeof STONES!=='undefined'&&STONES[id]?STONES[id].c:'#8fd0ff';
function ic2Draw(g,d){const id=d.id,t=d.type;
  if(t==='pot'){const red=d.color==='red';const big=/_l$/.test(id),mid=/_m$/.test(id);const liq=red?(big?'#e8102a':mid?'#ff2a3a':'#ff4a4a'):(mid?'#2a6aff':'#3a9aff');ic2Halo(g,liq,.5);ic2Potion(g,liq,big);return true;}
  if(t==='elixir'){const c=d.col||'#c48cff';ic2Halo(g,c,.55);ic2Potion(g,c,true);return true;}
  if(t==='scroll'){if(id==='s_manual'){ic2Halo(g,'#ff9a40',.45);ic2Book(g,'#5a3a22','#ffb040',false);return true;}ic2Halo(g,'#5ac8ff',.55);ic2Scroll(g,'#7ad8ff');return true;}
  if(t==='tele'){ic2Halo(g,'#7affd8',.5);ic2Scroll(g,'#6affc8','#2a6a8a');return true;}
  if(t==='book'){if(id==='b_soul'){ic2Halo(g,'#c070ff',.55);ic2Crystal(g,'#b060ff');return true;}ic2Halo(g,'#ff9a40',.5);ic2Book(g,'#6a3a1e','#ffb040',true);return true;}
  if(t==='pbook'){const c=d.col||'#c49cff';ic2Halo(g,c,.5);ic2Book(g,ic2Shade(c,-.55),c,true);return true;}
  if(t==='rbook'){ic2Halo(g,'#ffb060',.45);ic2Book(g,'#3a4a22','#e8c063',false);return true;}
  if(t==='fbook'){ic2Halo(g,'#8a9aaa',.45);ic2Book(g,'#2a2a34','#9fd8ff',true);return true;}
  if(t==='efsun'){const c=id==='e_rare'?'#ff5a3a':id==='e_add'?'#5ad07a':'#5ac8ff';ic2Halo(g,id==='e_rare'?'#ff7a3a':'#ffb040',.5);ic2Coin(g,c,id==='e_rare'?'#e8c063':'#d8a03a');return true;}
  if(t==='stone'){const c=IC2_STONE(id);ic2Halo(g,c,.55);ic2Gem(g,c);return true;}
  if(t==='box'){if(id==='xm_gift'){ic2Halo(g,'#ff6a5a',.45);ic2Gift(g);return true;}ic2Halo(g,id==='box_tp'?'#c070ff':id==='box_sp'?'#9fd8ff':'#ffb040',.5);ic2Chest(g,id==='box_tp'?'#4a2a3a':'#8a5a2e',id==='box_tp'?'#c8a0e0':'#9aa0a8');return true;}
  if(t==='gold'){ic2Halo(g,'#ffc040',.55);ic2Pouch(g);return true;}
  if(t==='horse'){ic2Halo(g,'#ffb060',.45);ic2Seal(g,'#c8402a','horse');return true;}
  if(t==='pet'){ic2Halo(g,'#8fe0ff',.45);ic2Seal(g,'#2a7ac8','paw');return true;}
  if(t==='mat'){if(d.ore){ic2Halo(g,d.ore,.45);ic2Ore(g,d.ore);return true;}
    const M={m_fur:()=>{ic2Halo(g,'#c08a50',.35);ic2Pelt(g,'#8a6a48');},m_mfur:()=>{ic2Halo(g,'#ffc040',.5);ic2Pelt(g,'#d8a03a');},m_claw:()=>{ic2Halo(g,'#d0a070',.35);ic2Claw(g);},
      m_orc:()=>{ic2Halo(g,'#a0d070',.35);ic2Claw(g,'#f0e8c8',2);},m_soul:()=>{ic2Halo(g,'#5ad8ff',.6);ic2Crystal(g,'#5ad8ff');},m_ice:()=>{ic2Halo(g,'#bfeaff',.55);ic2Crystal(g,'#a8e0ff');},
      m_erlik:()=>{ic2Halo(g,'#ff3a3a',.55);ic2Crystal(g,'#e0302a');},m_bone:()=>{ic2Halo(g,'#e8dcb0',.35);ic2Bone(g);},m_silk:()=>{ic2Halo(g,'#d8e8ff',.45);ic2Spool(g);}}[id];
    if(M){M();return true;}}
  return false;}
// eşya simgesi: boyalı tür varsa onu çiz; silah/zırh 3B simgesinin arkasına da hale
{const di=drawIcon;drawIcon=function(g,d,plus){if(CFG.icons2!==false){try{g.save();g.lineJoin='round';g.lineCap='round';const ok=ic2Draw(g,d);g.restore();if(ok)return;}catch(e){g.restore();console.warn('ic2',d&&d.id,e);}}
  if(d&&(d.type==='weapon'||d.type==='equip')){const col=typeof TIER_COL!=='undefined'?TIER_COL[d.tier||0]:'#ffb040';ic2Halo(g,col,.38);}
  else if(d&&(d.type==='tool'||d.type==='fish'))ic2Halo(g,'#ffc070',.35);
  return di(g,d,plus);};}
try{if(typeof iconCache!=='undefined')iconCache.clear();}catch(e){}
// ---------- alt menü ve pencere başlığı simgeleri (128x128 yüksek detaylı MMORPG döküm bronz/altın) ----------
const IC2_MENU={
  char:g=>{ic2Halo(g,'#ffba52',.52);g.save();g.translate(32,36);
    // Göktürk/Savaşçı çelik-altın miğfer + kızıl sorguç
    g.fillStyle=ic2Lin(g,0,-28,16,-14,[[0,'#ff6a4a'],[.45,'#c8221e'],[1,'#5a0a08']]);
    g.beginPath();g.moveTo(-2,-22);g.bezierCurveTo(6,-33,20,-26,23,-11);g.bezierCurveTo(16,-17,8,-20,0,-18);g.closePath();g.fill();ic2Ink(g,1.1);
    g.strokeStyle='#ffb49a';g.lineWidth=.9;g.beginPath();g.moveTo(2,-24);g.quadraticCurveTo(12,-25,18,-16);g.stroke();
    // ana çelik kubbe
    g.fillStyle=ic2Rad(g,-6,-10,2,26,[[0,'#f6f9ff'],[.35,'#b8c2ce'],[.75,'#5e6874'],[1,'#22272e']]);
    g.beginPath();g.moveTo(-16,9);g.bezierCurveTo(-18,-13,-9,-22,0,-22);g.bezierCurveTo(9,-22,18,-13,16,9);g.lineTo(10,15);g.lineTo(8,2);g.lineTo(-8,2);g.lineTo(-10,15);g.closePath();g.fill();ic2Ink(g,1.4);
    // göz yarığı gölgesi
    g.fillStyle='#120d0a';g.beginPath();g.roundRect(-10,-3,20,5.5,2);g.fill();
    // altın kaş çemberi ve burunluk (nasal guard)
    g.fillStyle=ic2Lin(g,-16,-5,16,-5,[[0,'#8c5a18'],[.25,'#f4cf7a'],[.5,'#fff1bc'],[.75,'#d49b38'],[1,'#6a3e10']]);
    g.beginPath();g.roundRect(-16.5,-6.5,33,4,1.5);g.fill();ic2Ink(g,.9);
    g.beginPath();g.moveTo(-2.6,-22.5);g.lineTo(2.6,-22.5);g.lineTo(2,8.5);g.lineTo(0,11);g.lineTo(-2,8.5);g.closePath();g.fill();ic2Ink(g,.9);
    // yakut merkez taşı + perçinler
    g.fillStyle=ic2Rad(g,-.5,-5,0,3,[[0,'#ffb8a8'],[.5,'#d82418'],[1,'#4a0604']]);g.beginPath();g.arc(0,-4.5,2.1,0,TAU);g.fill();
    g.fillStyle='#ffe8a8';for(const x of [-12,-7,7,12]){g.beginPath();g.arc(x,-4.5,.9,0,TAU);g.fill();}
    ic2Shine(g,-8,-13,5.5,2.4,-.7,.75);g.restore();},
  inv:g=>{ic2Halo(g,'#ffa848',.5);g.save();g.translate(32,36);
    // deri omuz askısı
    g.strokeStyle='#3d2312';g.lineWidth=4.2;g.beginPath();g.moveTo(-17,-8);g.bezierCurveTo(-24,-26,24,-26,17,-8);g.stroke();
    g.strokeStyle='#9a6a3c';g.lineWidth=2;g.beginPath();g.moveTo(-17,-8);g.bezierCurveTo(-24,-26,24,-26,17,-8);g.stroke();
    // gövde (kabartmalı koyu deri heybe)
    g.fillStyle=ic2Rad(g,-5,-2,2,26,[[0,'#a26c3e'],[.55,'#6a3f20'],[1,'#2c170a']]);
    g.beginPath();g.roundRect(-19,-10,38,27,5.5);g.fill();ic2Ink(g,1.4);
    // köşe pirinç koruyucular
    g.fillStyle=ic2Lin(g,-19,8,-11,17,[[0,'#ffe49c'],[.5,'#c88e32'],[1,'#6a4010']]);
    g.beginPath();g.moveTo(-19,8);g.lineTo(-11,17);g.lineTo(-14,17);g.quadraticCurveTo(-19,17,-19,12);g.closePath();g.fill();
    g.beginPath();g.moveTo(19,8);g.lineTo(11,17);g.lineTo(14,17);g.quadraticCurveTo(19,17,19,12);g.closePath();g.fill();
    // üst kapak
    g.fillStyle=ic2Lin(g,0,-16,0,5,[[0,'#b57a46'],[.5,'#784824'],[1,'#3e220e']]);
    g.beginPath();g.moveTo(-20,-10);g.quadraticCurveTo(0,-19,20,-10);g.lineTo(18.5,4.5);g.quadraticCurveTo(0,1,-18.5,4.5);g.closePath();g.fill();ic2Ink(g,1.3);
    // altın dikiş hattı
    g.strokeStyle='#e8be78';g.lineWidth=.9;g.setLineDash([1.8,1.8]);g.beginPath();g.moveTo(-16.5,2);g.quadraticCurveTo(0,-1.5,16.5,2);g.stroke();g.setLineDash([]);
    // orta deri kayış + oyma altın toka
    g.fillStyle='#4a2a14';g.beginPath();g.roundRect(-3.8,-8,7.6,17,1.5);g.fill();ic2Ink(g,.9);
    g.fillStyle=ic2Lin(g,-5,1,5,9,[[0,'#fff3c0'],[.45,'#dfa236'],[1,'#7a4c10']]);
    g.beginPath();g.roundRect(-5.2,1.5,10.4,8,2);g.fill();ic2Ink(g,1.1);
    g.fillStyle='#2a1608';g.beginPath();g.roundRect(-2.4,3.6,4.8,3.6,1);g.fill();
    g.fillStyle='#ffe89c';g.fillRect(-.8,3.2,1.6,4.4);ic2Shine(g,-9,-10,5,2,-.3,.55);g.restore();},
  skill:g=>{ic2Halo(g,'#4ad8ff',.58);g.save();g.translate(32,33);
    // gölge + kalın parşömen sayfalar
    g.fillStyle='#e8d8b0';g.beginPath();g.roundRect(-14,-16,31,34,3);g.fill();ic2Ink(g,1.1);
    g.strokeStyle='#a88e60';g.lineWidth=.7;for(let y=-11;y<=13;y+=3.5){g.beginPath();g.moveTo(13,y);g.lineTo(16.5,y);g.stroke();}
    // lacivert-altın büyü kitabı kapağı
    g.fillStyle=ic2Rad(g,-6,-8,2,28,[[0,'#3a66b8'],[.55,'#1d366e'],[1,'#0c1632']]);
    g.beginPath();g.roundRect(-18,-18,32,36,3.5);g.fill();ic2Ink(g,1.4);
    // cilt sırtı & altın şeritler
    g.fillStyle=ic2Lin(g,-18,0,-11,0,[[0,'#0e1b3a'],[.5,'#2a4a8a'],[1,'#0c1632']]);g.fillRect(-17,-17,6,34);
    g.fillStyle=ic2Lin(g,-18,0,-10,0,[[0,'#b87c24'],[.5,'#ffe69c'],[1,'#8a5614']]);
    for(const y of [-11,0,11])g.fillRect(-18,y-1.4,7.5,2.8);
    // altın köşe kaplamaları
    g.fillStyle=ic2Lin(g,6,-18,14,-10,[[0,'#fff0b4'],[1,'#b87c22']]);
    g.beginPath();g.moveTo(6,-18);g.lineTo(14,-18);g.lineTo(14,-10);g.closePath();g.fill();
    g.beginPath();g.moveTo(6,18);g.lineTo(14,18);g.lineTo(14,10);g.closePath();g.fill();
    // parlayan turkuaz rün elması
    g.strokeStyle='#f2cb72';g.lineWidth=1.3;g.beginPath();g.arc(-1,0,9.5,0,TAU);g.stroke();
    g.fillStyle=ic2Rad(g,-1,-2,1,9,[[0,'#ffffff'],[.35,'#7ef8ff'],[.75,'#18a4d8'],[1,'#08385a']]);
    g.beginPath();g.moveTo(-1,-8.5);g.lineTo(5.5,0);g.lineTo(-1,8.5);g.lineTo(-7.5,0);g.closePath();g.fill();ic2Ink(g,.9);
    // büyülü kıvılcımlar
    g.fillStyle='#c8ffff';for(const [x,y,r] of [[11,-12,1.6],[15,-4,1.1],[-9,-12,1.2]]){g.beginPath();g.arc(x,y,r,0,TAU);g.fill();}
    g.restore();},
  quest:g=>{ic2Halo(g,'#ffbf52',.5);g.save();g.translate(32,33);g.rotate(-.12);
    // altın uçlu ahşap rulo çubukları
    const rod=(y)=>{g.fillStyle=ic2Lin(g,-20,y,20,y,[[0,'#6a3c12'],[.2,'#f2ca74'],[.5,'#fff2c2'],[.8,'#c88e30'],[1,'#5a300e']]);
      g.beginPath();g.roundRect(-19,y-3,38,6,3);g.fill();ic2Ink(g,1.1);};
    // parşömen gövdesi
    g.fillStyle=ic2Lin(g,-14,-14,14,14,[[0,'#fff2cc'],[.55,'#e8cc8e'],[1,'#a88246']]);
    g.beginPath();g.roundRect(-14.5,-15,29,30,2.5);g.fill();ic2Ink(g,1.3);
    rod(-15.5);rod(15.5);
    // el yazısı satırları
    g.strokeStyle='#6e4a22';g.lineWidth=1.4;for(const [y,w] of [[-7,17],[-2.5,14],[2,16]]){g.beginPath();g.moveTo(-9,y);g.lineTo(-9+w,y);g.stroke();}
    // kızıl balmumu mühür + altın kurdele
    g.fillStyle='#d89a32';g.beginPath();g.moveTo(6,8);g.lineTo(12,16);g.lineTo(8,16);g.lineTo(4,10);g.closePath();g.fill();
    g.fillStyle=ic2Rad(g,5.5,6.5,1,7,[[0,'#ff8a72'],[.5,'#c82218'],[1,'#520806']]);
    g.beginPath();g.arc(6.5,7.5,5.8,0,TAU);g.fill();ic2Ink(g,1);
    g.strokeStyle='#ffd47a';g.lineWidth=.9;g.beginPath();g.arc(6.5,7.5,3.2,0,TAU);g.stroke();
    g.restore();},
  social:g=>{ic2Halo(g,'#84d2ff',.48);g.save();g.translate(32,34);
    const shield=(x,y,rot,c1,c2,c3)=>{g.save();g.translate(x,y);g.rotate(rot);
      g.beginPath();g.moveTo(-11.5,-14.5);g.lineTo(11.5,-14.5);g.lineTo(11.5,-1);g.quadraticCurveTo(11.5,12,0,18);g.quadraticCurveTo(-11.5,12,-11.5,-1);g.closePath();
      g.fillStyle=ic2Rad(g,-3,-6,1,20,[[0,c1],[.55,c2],[1,c3]]);g.fill();ic2Ink(g,1.3);
      g.strokeStyle='#f2cb72';g.lineWidth=1.9;g.beginPath();g.moveTo(-9.2,-12.2);g.lineTo(9.2,-12.2);g.lineTo(9.2,-1);g.quadraticCurveTo(9.2,9.8,0,15.2);g.quadraticCurveTo(-9.2,9.8,-9.2,-1);g.closePath();g.stroke();
      // iç altın arma (dört köşeli yıldız)
      g.fillStyle='#ffe8a2';g.beginPath();g.moveTo(0,-7);g.lineTo(2,-1.5);g.lineTo(6.5,0);g.lineTo(2,1.5);g.lineTo(0,7);g.lineTo(-2,1.5);g.lineTo(-6.5,0);g.lineTo(-2,-1.5);g.closePath();g.fill();
      g.restore();};
    shield(-7.5,1,-.14,'#68a4f2','#2854a4','#102248');
    shield(7,-1,.12,'#f26a5a','#b42820','#4a0c08');
    g.restore();},
  map:g=>{ic2Halo(g,'#ffc872',.46);g.save();g.translate(32,33);
    const P=[[-21,-13],[-7,-16.5],[7,-12.5],[21,-16],[21,14.5],[7,18],[-7,14],[-21,17.5]];
    g.beginPath();P.forEach(([x,y],i)=>i?g.lineTo(x,y):g.moveTo(x,y));g.closePath();
    g.fillStyle=ic2Rad(g,-2,-4,2,28,[[0,'#fff0c2'],[.6,'#d8b26e'],[1,'#8a6230']]);g.fill();ic2Ink(g,1.4);
    // katlama gölgeleri
    g.fillStyle='rgba(30,16,4,.16)';g.beginPath();g.moveTo(-7,-16.5);g.lineTo(7,-12.5);g.lineTo(7,18);g.lineTo(-7,14);g.closePath();g.fill();
    // dağ silüeti & nehir
    g.fillStyle='#5c7a4e';g.beginPath();g.moveTo(-17,-2);g.lineTo(-12,-10);g.lineTo(-8,-2);g.closePath();g.fill();
    g.strokeStyle='#3c7ea8';g.lineWidth=1.8;g.beginPath();g.moveTo(-16,11);g.bezierCurveTo(-6,4,2,12,10,4);g.stroke();
    // altın kesikli rota
    g.strokeStyle='#7a4416';g.lineWidth=1.2;g.setLineDash([2.2,2]);g.beginPath();g.moveTo(-14,8);g.bezierCurveTo(-5,-4,3,8,12,-6);g.stroke();g.setLineDash([]);
    // kızıl X hedefi
    g.strokeStyle='#d62820';g.lineWidth=2.4;g.beginPath();g.moveTo(9.5,-9.5);g.lineTo(15.5,-3.5);g.moveTo(15.5,-9.5);g.lineTo(9.5,-3.5);g.stroke();
    // küçük pusula yıldızı
    g.fillStyle='#ffe89c';g.beginPath();g.arc(-13,7,2.1,0,TAU);g.fill();
    g.restore();},
  mount:g=>{ic2Halo(g,'#ffba62',.5);g.save();g.translate(32,34);
    // dövme çelik-altın savaş atı nalı + üst yakut nişan
    g.fillStyle=ic2Lin(g,-18,-14,18,14,[[0,'#7a8490'],[.3,'#f4f8ff'],[.6,'#b6c0cc'],[1,'#424852']]);
    g.beginPath();g.arc(0,-1,18,Math.PI*.78,Math.PI*2.22,false);g.lineTo(10.5,16);g.lineTo(10,5);g.arc(0,-1,10,Math.PI*2.12,Math.PI*.88,true);g.lineTo(-10,5);g.lineTo(-10.5,16);g.closePath();g.fill();ic2Ink(g,1.4);
    // altın iç şerit
    g.strokeStyle='#f2c86c';g.lineWidth=1.6;g.beginPath();g.arc(0,-1,14,Math.PI*.84,Math.PI*2.16,false);g.stroke();
    // nal çivi delikleri
    g.fillStyle='#1d1712';for(let i=0;i<6;i++){const a=Math.PI*.88+i/5*Math.PI*1.24;g.beginPath();g.arc(Math.cos(a)*14,-1+Math.sin(a)*14,1.3,0,TAU);g.fill();}
    // tepe altın rozet
    g.fillStyle=ic2Rad(g,0,-15,0,4,[[0,'#fff4c2'],[.6,'#d89a30'],[1,'#6a3c0c']]);g.beginPath();g.arc(0,-15,3.4,0,TAU);g.fill();ic2Ink(g,.8);
    ic2Shine(g,-8,-12,5.5,2.2,-.6,.7);g.restore();},
  chat:g=>{ic2Halo(g,'#8ce0ff',.46);g.save();g.translate(32,32);
    // bronz çerçeveli sıcak parşömen sohbet madalyonu
    g.beginPath();g.moveTo(-18,-11);g.quadraticCurveTo(-18,-17,-12,-17);g.lineTo(12,-17);g.quadraticCurveTo(18,-17,18,-11);g.lineTo(18,5.5);g.quadraticCurveTo(18,11.5,12,11.5);g.lineTo(-2,11.5);g.lineTo(-11,19);g.lineTo(-8.5,11.5);g.lineTo(-12,11.5);g.quadraticCurveTo(-18,11.5,-18,5.5);g.closePath();
    g.fillStyle=ic2Rad(g,-4,-7,2,26,[[0,'#fff0c2'],[.55,'#d8b068'],[1,'#7d5424']]);g.fill();ic2Ink(g,1.4);
    g.strokeStyle='#ffe8a8';g.lineWidth=.9;g.stroke();
    // metin satırları
    g.strokeStyle='#5a3614';g.lineWidth=2.1;g.beginPath();g.moveTo(-10,-7);g.lineTo(10,-7);g.moveTo(-10,-1.5);g.lineTo(8,-1.5);g.moveTo(-10,4);g.lineTo(3,4);g.stroke();
    g.restore();},
  help:g=>{ic2Halo(g,'#6eb4ff',.52);g.save();g.translate(32,32);
    // altın çerçeveli safir rehber madalyonu
    g.fillStyle=ic2Lin(g,-18,-18,18,18,[[0,'#fff2be'],[.4,'#d89e3a'],[.75,'#8a5618'],[1,'#4a2a08']]);
    g.beginPath();g.arc(0,0,19,0,TAU);g.fill();ic2Ink(g,1.4);
    g.fillStyle=ic2Rad(g,-4,-5,2,16,[[0,'#74beff'],[.5,'#265ec0'],[1,'#0c1e4a']]);
    g.beginPath();g.arc(0,0,14.8,0,TAU);g.fill();ic2Ink(g,1);
    g.font='700 21px Cinzel,Georgia,serif';g.textAlign='center';g.textBaseline='middle';
    g.fillStyle='#fff6d4';g.shadowColor='#000';g.shadowBlur=4;g.fillText('?',0,1.5);
    ic2Shine(g,-6,-8,5,2.2,-.6,.55);g.restore();},
  settings:g=>{ic2Halo(g,'#ffc052',.48);g.save();g.translate(32,33);
    // çift halkalı altın usturlap dişlisi + yakut merkez
    g.beginPath();for(let i=0;i<16;i++){const a=i/16*TAU,r=i%2?14.5:19.8;g.lineTo(Math.cos(a-.1)*r,Math.sin(a-.1)*r);g.lineTo(Math.cos(a+.1)*r,Math.sin(a+.1)*r);}g.closePath();
    g.fillStyle=ic2Rad(g,-5,-5,2,23,[[0,'#fff5c4'],[.45,'#dfb04c'],[.8,'#8a581c'],[1,'#44280a']]);g.fill();ic2Ink(g,1.4);
    g.strokeStyle='#2a1608';g.lineWidth=1.5;g.beginPath();g.arc(0,0,10.5,0,TAU);g.stroke();
    g.fillStyle=ic2Rad(g,-1,-1,1,7,[[0,'#3a2818'],[1,'#0e0804']]);g.beginPath();g.arc(0,0,7.2,0,TAU);g.fill();ic2Ink(g,1);
    g.fillStyle=ic2Rad(g,-1.5,-1.5,0,4.5,[[0,'#ffae9a'],[.5,'#c82418'],[1,'#4a0804']]);g.beginPath();g.arc(0,0,4.2,0,TAU);g.fill();
    ic2Shine(g,-7,-8,5.5,2.5,-.7,.6);g.restore();},
  smith:g=>{ic2Halo(g,'#ff8a38',.55);g.save();g.translate(32,34);
    // demirci örsü + köz ışıltısı
    g.fillStyle=ic2Rad(g,-4,-4,2,22,[[0,'#b6c0cc'],[.55,'#5e6670'],[1,'#22262c']]);
    g.beginPath();g.moveTo(-19,-7);g.lineTo(15,-7);g.quadraticCurveTo(21,-7,17,-1);g.lineTo(9,2);g.lineTo(11,13);g.lineTo(15,16);g.lineTo(-14,16);g.lineTo(-10,13);g.lineTo(-8,2);g.lineTo(-17,-1);g.closePath();g.fill();ic2Ink(g,1.4);
    g.fillStyle='#ffb84a';g.beginPath();g.arc(0,-12,3,0,TAU);g.fill();
    g.strokeStyle='#ffe29a';g.lineWidth=1.2;g.beginPath();g.moveTo(-14,-5.5);g.lineTo(12,-5.5);g.stroke();g.restore();},
  shop:g=>{ic2Halo(g,'#ffd85a',.52);g.save();g.translate(32,33);
    // altın sikke yığını
    for(const [x,y,r] of [[-7,6,11],[7,5,11],[0,-5,12]]){
      g.fillStyle=ic2Rad(g,x-3,y-4,1,r*1.2,[[0,'#fff8cc'],[.45,'#ebb63e'],[1,'#7a4a0c']]);
      g.beginPath();g.arc(x,y,r,0,TAU);g.fill();ic2Ink(g,1.2);
      g.strokeStyle='#9c6418';g.lineWidth=1.1;g.beginPath();g.rect(x-3,y-3,6,6);g.stroke();
    }g.restore();}};
function ic2MenuUrl(k){if(IC2['m'+k])return IC2['m'+k];const c=document.createElement('canvas');c.width=c.height=128;const g=c.getContext('2d');g.scale(2,2);g.lineJoin='round';g.lineCap='round';IC2_MENU[k](g);return IC2['m'+k]=c.toDataURL();}
function ic2Menu(){const map={pause:'settings',char:'char',inv:'inv',skill:'skill',quest:'quest',social:'social',map:'map',mount:'mount',chat:'chat',help:'help',settings:'settings',opts:'settings',cfg:'settings'};
  document.querySelectorAll('#menu button').forEach(b=>{if(b.dataset.ic2)return;const k=(b.dataset.open||b.dataset.act||'').toLowerCase();const key=map[k]||(/sohbet|chat/i.test(b.title)?'chat':/yard|help|\?/i.test(b.title)?'help':/ayar/i.test(b.title)?'settings':null);
    if(!key||!IC2_MENU[key])return;const sv=b.querySelector('svg');if(!sv)return;const im=document.createElement('img');im.src=ic2MenuUrl(key);im.className='ic2m';im.alt='';sv.replaceWith(im);b.dataset.ic2=key;
    const sp=b.querySelector('span'),kb=b.querySelector('kbd');if(sp&&kb&&kb.textContent&&!sp.dataset.k){sp.dataset.k=1;sp.textContent=sp.textContent+' · '+kb.textContent;}b.removeAttribute('title');b.removeAttribute('data-tip');});
  // pencere başlıklarına da aynı yüksek kaliteli döküm simgeyi ekle
  const pmap={'p-char':'char','p-inv':'inv','p-skill':'skill','p-quest':'quest','p-social':'social','p-smith':'smith','p-shop':'shop','p-npc':'quest','settings':'settings','helpM':'help','pause':'settings'};
  for(const [id,key] of Object.entries(pmap)){const el=document.getElementById(id);if(!el||!IC2_MENU[key])continue;const hd=el.querySelector(':scope>header,:scope>.mbox>header');if(!hd||hd.querySelector('.hd-ic'))continue;
    const im=document.createElement('img');im.src=ic2MenuUrl(key);im.className='hd-ic';im.alt='';hd.insertBefore(im,hd.firstChild);}
}
{const st=document.createElement('style');st.textContent=`#menu .ic2m{width:27px;height:27px;display:block;pointer-events:none;filter:drop-shadow(0 2px 3px #000c);transition:transform .14s,filter .14s}#menu button:hover .ic2m{transform:scale(1.08);filter:drop-shadow(0 0 8px #ffd478bb) brightness(1.14)}#menu button.on .ic2m{filter:drop-shadow(0 0 8px #ffe498cc) brightness(1.12)}`;document.head.appendChild(st);}
setTimeout(function t(){try{ic2Menu();}catch(e){}if(document.querySelectorAll('#menu button:not([data-ic2])').length)setTimeout(t,1500);},500);
