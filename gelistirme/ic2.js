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
function ic2Efsun(g,id,col){const c=col||'#38d8b0';
  if(id==='e_change'){ic2Halo(g,'#38d8b0',.68);ic2Coin(g,'#38d8b0','#e5b548');
    g.save();g.translate(32,33);g.rotate(-.2);
    g.strokeStyle='rgba(255,255,255,.78)';g.lineWidth=1.5;g.beginPath();g.arc(0,0,15.5,0,TAU);g.stroke();
    g.restore();ic2Spark(g,17,47,2.6,'#9effe6');return;}
  if(id==='e_rare'){ic2Halo(g,'#ff5a3a',.72);ic2Coin(g,'#ff4a28','#f2c352');
    g.save();g.translate(32,33);
    g.fillStyle=ic2Lin(g,0,-10,0,9,[[0,'#fff8d6'],[.45,'#ffbe48'],[1,'#d82818']]);
    g.shadowColor='#ff4a18';g.shadowBlur=9;
    g.beginPath();g.moveTo(0,-10.5);g.bezierCurveTo(7,-4.5,7.5,4,0,9.5);g.bezierCurveTo(-7.5,4,-7,-4.5,0,-10.5);g.closePath();g.fill();
    g.fillStyle='#ffffff';g.beginPath();g.moveTo(0,-5.5);g.bezierCurveTo(3,-1.5,3,2.5,0,5);g.bezierCurveTo(-3,2.5,-3,-1.5,0,-5.5);g.closePath();g.fill();
    g.restore();ic2Spark(g,48,16,3.8,'#ffe29a');ic2Spark(g,16,48,2.5,'#ff9468');return;}
  if(id==='e_kutsama'){ic2Halo(g,'#48e5ff',.78);g.save();g.translate(32,33);
    // arka altın usturlap halkası
    g.strokeStyle=ic2Lin(g,-20,-12,20,12,[[0,'#fff5c0'],[.5,'#e0a83a'],[1,'#7a4a12']]);g.lineWidth=2.6;
    g.beginPath();g.ellipse(0,0,22,10.5,-.52,0,TAU);g.stroke();
    g.strokeStyle='rgba(255,232,160,.65)';g.lineWidth=1.2;g.beginPath();g.ellipse(0,0,22,10.5,.52,Math.PI,TAU);g.stroke();
    // parlayan kristal küre
    g.shadowColor='#48e5ff';g.shadowBlur=16;
    g.fillStyle=ic2Rad(g,-4,-5,1.5,16,[[0,'#ffffff'],[.28,'#b6fbff'],[.62,'#28b8e8'],[.88,'#105c96'],[1,'#061c36']]);
    g.beginPath();g.arc(0,0,15,0,TAU);g.fill();g.shadowBlur=0;ic2Ink(g,1.3);
    // iç ışık kıvrımı
    g.strokeStyle='rgba(255,255,255,.55)';g.lineWidth=1.1;g.beginPath();g.arc(0,0,11.5,-.9,.5);g.stroke();
    // ön usturlap halkası
    g.strokeStyle=ic2Lin(g,-20,4,20,-4,[[0,'#ffe89a'],[.5,'#fff7d6'],[1,'#b87c24']]);g.lineWidth=2.4;
    g.beginPath();g.ellipse(0,0,22,10.5,.52,0,Math.PI);g.stroke();
    // 8 köşeli kutsal yıldız
    g.fillStyle='#ffffff';g.shadowColor='#9ef6ff';g.shadowBlur=8;
    g.beginPath();for(let i=0;i<8;i++){const a=i*Math.PI/4,r=i%2?2.4:8.8;i?g.lineTo(Math.cos(a)*r,Math.sin(a)*r):g.moveTo(Math.cos(a)*r,Math.sin(a)*r);}g.closePath();g.fill();
    ic2Shine(g,-6,-6,4.5,2.2,-.7,.85);
    g.restore();ic2Spark(g,49,15,4.2,'#d6fbff');ic2Spark(g,15,49,2.8,'#fff4c0');return;}
  if(id==='e_gokturk'){ic2Halo(g,'#ffe478',.85);g.save();g.translate(32,33);
    // 16 ışınlı imparatorluk güneş tacı
    g.shadowColor='#ffd24a';g.shadowBlur=14;
    g.fillStyle=ic2Rad(g,-2,-2,4,24,[[0,'#fffce0'],[.45,'#f7c952'],[.8,'#b87c1c'],[1,'#5e3808']]);
    g.beginPath();for(let i=0;i<16;i++){const a=i*Math.PI/8,r=i%2?15.5:23.5;i?g.lineTo(Math.cos(a)*r,Math.sin(a)*r):g.moveTo(Math.cos(a)*r,Math.sin(a)*r);}g.closePath();g.fill();g.shadowBlur=0;ic2Ink(g,1.2);
    // çift altın çerçeve + obsidyen merkez
    g.fillStyle=ic2Rad(g,-3,-3,1,13,[[0,'#42301e'],[.7,'#1a110a'],[1,'#090604']]);g.beginPath();g.arc(0,0,13,0,TAU);g.fill();ic2Ink(g,1.1);
    g.strokeStyle='#ffe896';g.lineWidth=1.6;g.beginPath();g.arc(0,0,10.5,0,TAU);g.stroke();
    g.strokeStyle='rgba(255,224,120,.55)';g.lineWidth=.9;g.beginPath();g.arc(0,0,7.2,0,TAU);g.stroke();
    // Göktürk güneş kristali
    g.fillStyle=ic2Lin(g,-5,-8,5,8,[[0,'#ffffff'],[.45,'#ffe888'],[1,'#c88418']]);g.shadowColor='#ffe066';g.shadowBlur=8;
    g.beginPath();g.moveTo(0,-8.5);g.lineTo(5.2,0);g.lineTo(0,8.5);g.lineTo(-5.2,0);g.closePath();g.fill();
    g.fillStyle='#ffffff';g.beginPath();g.moveTo(0,-4.2);g.lineTo(2.4,0);g.lineTo(0,4.2);g.lineTo(-2.4,0);g.closePath();g.fill();
    g.restore();ic2Spark(g,50,14,4.5,'#fff8d6');ic2Spark(g,14,50,3.2,'#ffd86b');ic2Spark(g,50,48,2.4,'#fff');return;}
  // Özel kraliyet parşömen efsun kağıtları: renkli rün çerçevesi, kabartmalı mühür rozeti ve benzersiz amblem
  ic2Halo(g,c,.68);ic2Scroll(g,c,ic2Shade(c,-.12));
  g.save();g.translate(32,33);g.rotate(-.18);
  // iç parlak kenar süsü
  g.strokeStyle=hexA(ic2Shade(c,.35),.75);g.lineWidth=1.1;g.strokeRect(-13.5,-11.5,27,23);
  // 8 köşeli altın-obsidyen mühür rozeti
  g.shadowColor='rgba(0,0,0,.7)';g.shadowBlur=6;
  g.fillStyle=ic2Rad(g,-2,-2,1,11.5,[[0,'#2e2218'],[.65,'#150e0a'],[1,'#090604']]);
  g.beginPath();g.arc(0,0,10.8,0,TAU);g.fill();g.shadowBlur=0;
  g.strokeStyle=ic2Lin(g,-10,-10,10,10,[[0,'#fff2c0'],[.45,ic2Shade(c,.45)],[1,ic2Shade(c,-.35)]]);g.lineWidth=1.8;g.stroke();
  g.strokeStyle=hexA(ic2Shade(c,.6),.45);g.lineWidth=.8;g.beginPath();g.arc(0,0,8.4,0,TAU);g.stroke();
  // amblem
  g.strokeStyle=ic2Shade(c,.72);g.fillStyle=ic2Shade(c,.72);g.lineWidth=2.2;g.lineCap='round';g.lineJoin='round';
  g.shadowColor=c;g.shadowBlur=9;
  if(id==='e_add'){// kabartmalı altın +
    g.beginPath();g.moveTo(0,-6);g.lineTo(0,6);g.moveTo(-6,0);g.lineTo(6,0);g.stroke();
    g.fillStyle='#fff';g.beginPath();g.arc(0,0,1.6,0,TAU);g.fill();}
  else if(id==='e_yukselt'){// çift yükselme oku + kıvılcım
    g.beginPath();g.moveTo(-5.2,1);g.lineTo(0,-5);g.lineTo(5.2,1);g.moveTo(-5.2,5.8);g.lineTo(0,-.2);g.lineTo(5.2,5.8);g.stroke();}
  else if(id==='e_kilit'){// detaylı altın asma kilit
    g.beginPath();g.arc(0,-2.6,3.4,Math.PI,0);g.stroke();
    g.fillStyle=ic2Lin(g,-5,-2,5,6,[[0,'#fff2c8'],[.5,ic2Shade(c,.4)],[1,ic2Shade(c,-.3)]]);
    g.beginPath();g.roundRect(-4.8,-1.8,9.6,7.4,1.6);g.fill();g.fillStyle='#140a1e';g.beginPath();g.arc(0,1.4,1.4,0,TAU);g.fill();g.fillRect(-.6,1.8,1.2,2.4);}
  else if(id==='e_savas'){// çapraz savaşçı kılıçları + kabza
    g.beginPath();g.moveTo(-5.6,5.6);g.lineTo(5.6,-5.6);g.moveTo(5.6,5.6);g.lineTo(-5.6,-5.6);g.stroke();
    g.lineWidth=1.8;g.strokeStyle='#ffe496';g.beginPath();g.moveTo(-5,2.2);g.lineTo(-2.2,5);g.moveTo(5,2.2);g.lineTo(2.2,5);g.stroke();}
  else if(id==='e_avci'){// avcı nişangahı + merkez parlama
    g.lineWidth=1.7;g.beginPath();g.arc(0,0,5.2,0,TAU);g.moveTo(0,-7.4);g.lineTo(0,-3.2);g.moveTo(0,3.2);g.lineTo(0,7.4);g.moveTo(-7.4,0);g.lineTo(-3.2,0);g.moveTo(3.2,0);g.lineTo(7.4,0);g.stroke();
    g.fillStyle='#fff';g.beginPath();g.arc(0,0,1.5,0,TAU);g.fill();}
  else if(id==='e_zirh'){// kale kalkanı + orta kabartma
    g.beginPath();g.moveTo(0,-6.4);g.lineTo(5.8,-3.4);g.lineTo(4.8,2.6);g.lineTo(0,6.6);g.lineTo(-4.8,2.6);g.lineTo(-5.8,-3.4);g.closePath();g.stroke();
    g.lineWidth=1.2;g.beginPath();g.moveTo(0,-4.5);g.lineTo(0,4.8);g.moveTo(-3.5,-1);g.lineTo(3.5,-1);g.stroke();}
  else if(id==='e_buyu'){// 6 köşeli büyü mührü + merkez kristal
    g.lineWidth=1.45;g.beginPath();g.moveTo(0,-6.5);g.lineTo(5.6,3.2);g.lineTo(-5.6,3.2);g.closePath();g.moveTo(0,6.5);g.lineTo(5.6,-3.2);g.lineTo(-5.6,-3.2);g.closePath();g.stroke();
    g.fillStyle='#fff';g.beginPath();g.arc(0,0,1.6,0,TAU);g.fill();}
  else if(id==='e_sil'){// arındırma hilali & temizleme çarpısı
    g.lineWidth=1.9;g.beginPath();g.moveTo(-4.8,-4.8);g.lineTo(4.8,4.8);g.moveTo(4.8,-4.8);g.lineTo(-4.8,4.8);g.stroke();
    g.lineWidth=1.1;g.beginPath();g.arc(0,0,6.8,-.5,2.2);g.stroke();}
  g.restore();ic2Spark(g,47,16,3.6,'#fff');ic2Spark(g,16,46,2.2,ic2Shade(c,.5));}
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
  if(t==='efsun'){ic2Efsun(g,id,d.col);return true;}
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
// ---------- alt menü ve pencere başlığı simgeleri (128x128 oyma antik-altın / koyu fildişi Metin2 tarzı) ----------
function ic2Gold(g,x0,y0,x1,y1){return ic2Lin(g,x0,y0,x1,y1,[[0,'#fff5d0'],[.28,'#e5c176'],[.62,'#a87e3c'],[1,'#5e4018']]);}
function ic2Gold2(g,x0,y0,x1,y1){return ic2Lin(g,x0,y0,x1,y1,[[0,'#f7e2aa'],[.5,'#c69b52'],[1,'#6d4c1f']]);}
function ic2Engrave(g,lw){g.strokeStyle='#140c06';g.lineWidth=lw||1.5;g.stroke();}
const IC2_MENU={
  char:g=>{// Savaşçı / Spartalı-Göktürk miğferi (oyma antik altın)
    g.save();g.translate(32,34);
    // sorguç tacı
    g.fillStyle=ic2Gold(g,-6,-26,14,-10);
    g.beginPath();g.moveTo(-4,-20);g.bezierCurveTo(2,-31,18,-25,21,-10);g.bezierCurveTo(14,-16,6,-18,-1,-16);g.closePath();g.fill();ic2Engrave(g,1.3);
    // ana miğfer gövdesi
    g.fillStyle=ic2Gold(g,-15,-18,15,16);
    g.beginPath();g.moveTo(-15,6);g.bezierCurveTo(-17,-12,-8,-21,0,-21);g.bezierCurveTo(8,-21,17,-12,15,6);g.lineTo(13,15);g.lineTo(5,17);g.lineTo(4,2);g.lineTo(-4,2);g.lineTo(-5,17);g.lineTo(-13,15);g.closePath();g.fill();ic2Engrave(g,1.5);
    // T-vizör oyuğu
    g.fillStyle='#120b06';g.beginPath();g.moveTo(-10,-5);g.lineTo(10,-5);g.lineTo(9,0);g.lineTo(2.4,0);g.lineTo(2.4,13);g.lineTo(-2.4,13);g.lineTo(-2.4,0);g.lineTo(-9,0);g.closePath();g.fill();
    // alın şeridi & burun çıkıntısı
    g.strokeStyle='#fff4cc';g.lineWidth=1.1;g.beginPath();g.moveTo(-11,-8);g.quadraticCurveTo(0,-11,11,-8);g.stroke();
    g.restore();},
  inv:g=>{// Kabartmalı savaşçı sandığı / zırhlı çanta (oyma antik altın)
    g.save();g.translate(32,35);
    g.strokeStyle=ic2Gold(g,-14,-22,14,-8);g.lineWidth=3.2;g.beginPath();g.moveTo(-12,-9);g.bezierCurveTo(-14,-23,14,-23,12,-9);g.stroke();
    g.fillStyle=ic2Gold2(g,-18,-10,18,16);
    g.beginPath();g.roundRect(-18,-9,36,24,4);g.fill();ic2Engrave(g,1.5);
    // üst kapak
    g.fillStyle=ic2Gold(g,0,-13,0,5);
    g.beginPath();g.moveTo(-19,-9);g.quadraticCurveTo(0,-15,19,-9);g.lineTo(17,3);g.quadraticCurveTo(0,0,-17,3);g.closePath();g.fill();ic2Engrave(g,1.4);
    // yan kayışlar + orta kilit tokası
    g.fillStyle='#24150a';g.fillRect(-13,-8,3.2,22);g.fillRect(9.8,-8,3.2,22);
    g.fillStyle=ic2Gold(g,-4,-1,4,10);g.beginPath();g.roundRect(-4.8,-1,9.6,10,2);g.fill();ic2Engrave(g,1.2);
    g.fillStyle='#160d07';g.beginPath();g.arc(0,4,1.9,0,TAU);g.fill();
    g.restore();},
  skill:g=>{// Çapraz savaş kılıçları + büyülü elmas (oyma antik altın)
    g.save();g.translate(32,32);
    const sw=(s)=>{g.save();g.scale(s,1);g.rotate(.72);
      g.fillStyle=ic2Gold(g,-3,-23,3,22);
      g.beginPath();g.moveTo(0,-24);g.lineTo(3.4,-16);g.lineTo(2.4,9);g.lineTo(-2.4,9);g.lineTo(-3.4,-16);g.closePath();g.fill();ic2Engrave(g,1.2);
      g.beginPath();g.roundRect(-8.5,8.5,17,3.6,1.4);g.fill();ic2Engrave(g,1.1);
      g.beginPath();g.roundRect(-2.1,12,4.2,9,1.2);g.fill();ic2Engrave(g,1.1);
      g.beginPath();g.arc(0,22.2,2.6,0,TAU);g.fill();ic2Engrave(g,1);
      g.restore();};
    sw(-1);sw(1);
    g.fillStyle=ic2Gold(g,-5,-5,5,5);g.beginPath();g.moveTo(0,-6.5);g.lineTo(6.5,0);g.lineTo(0,6.5);g.lineTo(-6.5,0);g.closePath();g.fill();ic2Engrave(g,1.2);
    g.restore();},
  quest:g=>{// Mühürlü antik parşömen rulosu (oyma antik altın)
    g.save();g.translate(32,32);g.rotate(-.12);
    g.fillStyle=ic2Gold2(g,-14,-15,14,15);
    g.beginPath();g.roundRect(-13.5,-15,27,30,2.5);g.fill();ic2Engrave(g,1.5);
    for(const y of [-15.5,15.5]){g.fillStyle=ic2Gold(g,-18,y-3,18,y+3);g.beginPath();g.roundRect(-18.5,y-3.2,37,6.4,3);g.fill();ic2Engrave(g,1.3);}
    g.strokeStyle='#221308';g.lineWidth=1.9;for(const [y,w] of [[-6.5,15],[-1.5,12],[3.5,14]]){g.beginPath();g.moveTo(-8,y);g.lineTo(-8+w,y);g.stroke();}
    g.fillStyle=ic2Gold(g,3,3,11,11);g.beginPath();g.arc(7,7.5,4.8,0,TAU);g.fill();ic2Engrave(g,1.2);
    g.fillStyle='#7c1e14';g.beginPath();g.arc(7,7.5,2.5,0,TAU);g.fill();
    g.restore();},
  social:g=>{// Lonca / Topluluk silüeti (oyma antik altın — referanstaki ikiz figür)
    g.save();g.translate(32,34);
    const fig=(x,y,sc)=>{g.save();g.translate(x,y);g.scale(sc,sc);
      g.fillStyle=ic2Gold(g,-10,-16,10,16);
      g.beginPath();g.arc(0,-10.5,6.2,0,TAU);g.fill();ic2Engrave(g,1.4);
      g.beginPath();g.moveTo(-11.5,13);g.bezierCurveTo(-12,-1,-6.5,-3,0,-3);g.bezierCurveTo(6.5,-3,12,-1,11.5,13);g.closePath();g.fill();ic2Engrave(g,1.4);
      g.restore();};
    fig(9,1,.82);fig(-6,0,1.02);
    g.restore();},
  map:g=>{// Katlı pusulalı harita (oyma antik altın)
    g.save();g.translate(32,32);
    const P=[[-20,-13],[-7,-16],[7,-12],[20,-15],[20,14],[7,17],[-7,13],[-20,16]];
    g.beginPath();P.forEach(([x,y],i)=>i?g.lineTo(x,y):g.moveTo(x,y));g.closePath();
    g.fillStyle=ic2Gold2(g,-20,-16,20,17);g.fill();ic2Engrave(g,1.5);
    g.fillStyle='rgba(16,9,4,.32)';g.beginPath();g.moveTo(-7,-16);g.lineTo(7,-12);g.lineTo(7,17);g.lineTo(-7,13);g.closePath();g.fill();
    g.strokeStyle='#1d1108';g.lineWidth=1.5;g.setLineDash([2.2,2.2]);g.beginPath();g.moveTo(-14,7);g.bezierCurveTo(-5,-4,3,8,12,-6);g.stroke();g.setLineDash([]);
    g.strokeStyle='#1d1108';g.lineWidth=2.3;g.beginPath();g.moveTo(9,-9);g.lineTo(15,-3);g.moveTo(15,-9);g.lineTo(9,-3);g.stroke();
    g.restore();},
  mount:g=>{// Savaş atı nalı (oyma antik altın)
    g.save();g.translate(32,34);
    g.fillStyle=ic2Gold(g,-17,-16,17,16);
    g.beginPath();g.arc(0,-1,17.5,Math.PI*.78,Math.PI*2.22,false);g.lineTo(10,15.5);g.lineTo(9.5,4.5);g.arc(0,-1,9.5,Math.PI*2.12,Math.PI*.88,true);g.lineTo(-9.5,4.5);g.lineTo(-10,15.5);g.closePath();g.fill();ic2Engrave(g,1.5);
    g.fillStyle='#160d07';for(let i=0;i<6;i++){const a=Math.PI*.88+i/5*Math.PI*1.24;g.beginPath();g.arc(Math.cos(a)*13.6,-1+Math.sin(a)*13.6,1.4,0,TAU);g.fill();}
    g.restore();},
  chat:g=>{// Oyma altın sohbet balonu
    g.save();g.translate(32,32);
    g.beginPath();g.moveTo(-18,-11);g.quadraticCurveTo(-18,-16.5,-12,-16.5);g.lineTo(12,-16.5);g.quadraticCurveTo(18,-16.5,18,-11);g.lineTo(18,5);g.quadraticCurveTo(18,11,12,11);g.lineTo(-2,11);g.lineTo(-11,18.5);g.lineTo(-8.5,11);g.lineTo(-12,11);g.quadraticCurveTo(-18,11,-18,5);g.closePath();
    g.fillStyle=ic2Gold(g,-18,-16,18,16);g.fill();ic2Engrave(g,1.5);
    g.strokeStyle='#180e07';g.lineWidth=2.3;g.beginPath();g.moveTo(-10,-6.5);g.lineTo(10,-6.5);g.moveTo(-10,-1);g.lineTo(8,-1);g.moveTo(-10,4.5);g.lineTo(2,4.5);g.stroke();
    g.restore();},
  help:g=>{// Altın çerçeveli bilgi madalyonu (referanstaki 'i' / '?' halkası)
    g.save();g.translate(32,32);
    g.fillStyle=ic2Gold(g,-18,-18,18,18);g.beginPath();g.arc(0,0,18.5,0,TAU);g.fill();ic2Engrave(g,1.5);
    g.fillStyle='#160e08';g.beginPath();g.arc(0,0,13.5,0,TAU);g.fill();
    g.font='700 22px Cinzel,Georgia,serif';g.textAlign='center';g.textBaseline='middle';
    g.fillStyle='#f6e0a8';g.fillText('?',0,1.5);
    g.restore();},
  settings:g=>{// Oyma antik altın çark (referans alt sağ köşe çarkı)
    g.save();g.translate(32,32);
    g.beginPath();for(let i=0;i<16;i++){const a=i/16*TAU,r=i%2?14:19.8;g.lineTo(Math.cos(a-.11)*r,Math.sin(a-.11)*r);g.lineTo(Math.cos(a+.11)*r,Math.sin(a+.11)*r);}g.closePath();
    g.fillStyle=ic2Gold(g,-18,-18,18,18);g.fill();ic2Engrave(g,1.5);
    g.fillStyle='#140c06';g.beginPath();g.arc(0,0,8.2,0,TAU);g.fill();
    g.strokeStyle='#e5c176';g.lineWidth=1.8;g.beginPath();g.arc(0,0,5.2,0,TAU);g.stroke();
    g.restore();},
  smith:g=>{// Dövme altın örs & çekiç
    g.save();g.translate(32,34);
    g.fillStyle=ic2Gold(g,-18,-8,18,16);
    g.beginPath();g.moveTo(-19,-7);g.lineTo(15,-7);g.quadraticCurveTo(21,-7,17,-1);g.lineTo(9,2);g.lineTo(11,13);g.lineTo(15,16);g.lineTo(-14,16);g.lineTo(-10,13);g.lineTo(-8,2);g.lineTo(-17,-1);g.closePath();g.fill();ic2Engrave(g,1.5);
    g.strokeStyle='#fff4cc';g.lineWidth=1.1;g.beginPath();g.moveTo(-14,-5);g.lineTo(12,-5);g.stroke();g.restore();},
  shop:g=>{// Oyma altın sikke
    g.save();g.translate(32,32);
    g.fillStyle=ic2Gold(g,-18,-18,18,18);g.beginPath();g.arc(0,0,18,0,TAU);g.fill();ic2Engrave(g,1.5);
    g.strokeStyle='#241508';g.lineWidth=1.6;g.beginPath();g.arc(0,0,13.5,0,TAU);g.stroke();
    g.fillStyle='#180e07';g.beginPath();g.rect(-4.5,-4.5,9,9);g.fill();
    g.restore();}};
function ic2MenuUrl(k){if(IC2['m'+k])return IC2['m'+k];const c=document.createElement('canvas');c.width=c.height=128;const g=c.getContext('2d');g.scale(2,2);g.lineJoin='round';g.lineCap='round';IC2_MENU[k](g);return IC2['m'+k]=c.toDataURL();}
function ic2Menu(){const map={pause:'settings',char:'char',inv:'inv',skill:'skill',quest:'quest',social:'social',map:'map',mount:'mount',chat:'chat',help:'help',settings:'settings',opts:'settings',cfg:'settings'};
  document.querySelectorAll('#menu button').forEach(b=>{if(b.dataset.ic2)return;const k=(b.dataset.open||b.dataset.act||'').toLowerCase();const key=map[k]||(/sohbet|chat/i.test(b.title)?'chat':/yard|help|\?/i.test(b.title)?'help':/ayar/i.test(b.title)?'settings':null);
    if(!key||!IC2_MENU[key])return;const sv=b.querySelector('svg');if(!sv)return;const im=document.createElement('img');im.src=ic2MenuUrl(key);im.className='ic2m';im.alt='';sv.replaceWith(im);b.dataset.ic2=key;
    const sp=b.querySelector('span'),kb=b.querySelector('kbd');if(sp&&kb&&kb.textContent&&!sp.dataset.k){sp.dataset.k=1;sp.textContent=sp.textContent+' · '+kb.textContent;}b.removeAttribute('title');b.removeAttribute('data-tip');});
  const pmap={'p-char':'char','p-inv':'inv','p-skill':'skill','p-quest':'quest','p-social':'social','p-smith':'smith','p-shop':'shop','p-npc':'quest','settings':'settings','helpM':'help','pause':'settings'};
  for(const [id,key] of Object.entries(pmap)){const el=document.getElementById(id);if(!el||!IC2_MENU[key])continue;const hd=el.querySelector(':scope>header,:scope>.mbox>header');if(!hd||hd.querySelector('.hd-ic'))continue;
    const im=document.createElement('img');im.src=ic2MenuUrl(key);im.className='hd-ic';im.alt='';hd.insertBefore(im,hd.firstChild);}
}
{const st=document.createElement('style');st.textContent=`#menu .ic2m{width:24px;height:24px;display:block;pointer-events:none;filter:drop-shadow(0 1px 2px #000e);transition:transform .14s,filter .14s}#menu button:hover .ic2m{transform:scale(1.1);filter:drop-shadow(0 0 8px #ffe298cc) brightness(1.15)}#menu button.on .ic2m{filter:drop-shadow(0 0 8px #ffcf6acc) brightness(1.15)}`;document.head.appendChild(st);}
setTimeout(function t(){try{ic2Menu();}catch(e){}if(document.querySelectorAll('#menu button:not([data-ic2])').length)setTimeout(t,1500);},500);
