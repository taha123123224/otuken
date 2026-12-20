// ================= NP1 v10.35: isim plakaları ve Market çerçeveleri =================
// 10.35.3: adın altında kademeli süslü ayraç (ince çizgiden kanatlı, kristalli armaya kadar).
// Plakanın çerçevesi Market'ten (Ötüken TL) alınır; alınan çerçeveler Karakter > Görünüm'den ya da Market'ten seçilir.
// Seçili çerçeve diğer oyunculara da görünür.
// T: kademe (0 sade çizgi … 7 en süslü). m: metal tonları, gem: ana taş, acc: kristal/küre rengi
const NP_FR={
  std:{n:'Klasik',tl:0,T:0,m:['#e8dcc4','#9a8a70','#4a3e30'],gem:null,acc:null,t:'#f4ead6',g:null,fx:null,d:'Herkeste olan sade ayraç.'},
  gumus:{n:'Gümüş Çerçeve',tl:19,T:1,m:['#ffffff','#b4c0ce','#4e5866'],gem:null,acc:'#dfe8f2',t:'#ffffff',g:'#d8e4f0',fx:'shine',d:'İnce cilalı gümüş ayraç, ortada V çentik ve üstünden geçen parıltı.'},
  yesim:{n:'Yeşim Çerçeve',tl:29,T:2,m:['#e0fff0','#5ad8a0','#0c4e32'],gem:'#3affa8',acc:'#7affc8',t:'#eafff5',g:'#5fe0a8',fx:'shine',d:'Çift hatlı yeşim ayraç, kıvrık uçlar ve ortada yeşim taşı.'},
  kurt:{n:'Bozkurt Çerçeve',tl:39,T:3,m:['#ffffff','#a8b4c0','#343a42'],gem:'#9fd0ff',acc:'#c8d8e8',t:'#ffffff',g:'#b8c8d8',fx:'shine',d:'Bozkurt gümüşü kalın ayraç, mızrak uçları ve buz mavisi taş.'},
  altin:{n:'Altın Çerçeve',tl:49,T:3,m:['#fff8d0','#f0b840','#6a3e06'],gem:'#ff3a2a',acc:'#ffd870',t:'#fff4cc',g:'#ffcc4a',fx:'shine',d:'Saf altın ayraç, ortada kızıl yakut, mızrak uçları.'},
  buz:{n:'Buz Çerçeve',tl:59,T:4,m:['#ffffff','#a8e4ff','#2a5e8a'],gem:'#7fe8ff',acc:'#bff4ff',t:'#eef9ff',g:'#9fe4ff',fx:'ice',d:'Buz kristali taşlar, yan kürecikler ve soğuk ışıltı.'},
  gece:{n:'Gece Çerçeve',tl:69,T:4,m:['#f0e4ff','#a070ff','#2e1266'],gem:'#d070ff',acc:'#b88cff',t:'#f2eaff',g:'#a07aff',fx:'stars',d:'Mor gece metali, menekşe küreler ve çevresinde yıldızlar.'},
  sakura:{n:'Sakura Çerçeve',tl:69,T:4,m:['#fff4f8','#ff98c0','#7a2442'],gem:'#ff5a9a',acc:'#ffc0d8',t:'#fff2f8',g:'#ff9ac4',fx:'petal',d:'Pembe kiraz metali, gül taşları ve süzülen yapraklar.'},
  ates:{n:'Ateş Çerçeve',tl:89,T:5,m:['#fff0b0','#ff8020','#6a1404'],gem:'#ffd040',acc:'#ff7a2a',t:'#fff2dc',g:'#ff6a1a',fx:'fire',d:'Yükselen kanatlı arma, kor kristaller ve kıvılcımlar.'},
  kraliyet:{n:'Kraliyet Çerçeve',tl:119,T:6,m:['#e8fff8','#50c8b0','#0a4a44'],gem:'#ff3a5a',acc:'#c070ff',t:'#f0fffa',g:'#5fe0c8',fx:'shine',d:'Turkuaz kraliyet metali, kanatlı arma, yakut ve mor kristaller.'},
  ejder:{n:'Ejderha Çerçeve',tl:149,T:6,m:['#ffe8a0','#e8901a','#5a1004'],gem:'#ff3010',acc:'#ff9a2a',t:'#ffeccc',g:'#ff4a1a',fx:'fire',d:'Ejder altını, alev kristalleri, uç küreleri ve kor kıvılcımlar.'},
  tanri:{n:'Tanrı Dağı Çerçeve',tl:199,T:7,m:['#fffbe8','#f0c860','#3a5a9a'],gem:'#40f0e0',acc:'#9ff8ff',t:'#ffffff',g:'#a8f0ff',fx:'rays',d:'En nadir: altın-gök metal, taç sivrisi, ışıyan kristal demeti.'}};
const NP_IDS=Object.keys(NP_FR).filter(k=>k!=='std');
// ---- Market ürünleri
try{MK_COL.cerceve='#ffd36a';if(!MK_CAT.some(c=>c[0]==='cerceve'))MK_CAT.splice(1,0,['cerceve','İsim Çerçeveleri']);
  for(const k of NP_IDS){const f=NP_FR[k];if(!MK.some(m=>m.id==='cf_'+k))MK.push({id:'cf_'+k,c:'cerceve',n:f.n,tl:f.tl,cf:k,d:f.d+' Adının etrafındaki plaka bu çerçeveyle görünür; diğer oyuncular da görür.',hot:k==='altin'||k==='tanri'?1:0});}}catch(e){}
function npCardArt(cf,t){const c=npCardArt.c||(npCardArt.c=document.createElement('canvas'));c.width=480;c.height=270;const g=c.getContext('2d');const f=NP_FR[cf],A=f.g||'#e0b060',B=f.acc||f.m[1],T=f.T||0;
  // zemin: koyu, renge boyanmış degrade
  const bg=g.createLinearGradient(0,0,480,270);bg.addColorStop(0,'#07080c');bg.addColorStop(.5,npHex(f.m[2],.9));bg.addColorStop(1,'#040406');g.fillStyle='#050507';g.fillRect(0,0,480,270);g.globalAlpha=.55;g.fillStyle=bg;g.fillRect(0,0,480,270);g.globalAlpha=1;
  // süzülen aurora lekeleri
  g.save();g.globalCompositeOperation='lighter';for(let i=0;i<3;i++){const ax=240+Math.sin(t*.35+i*2.1)*150,ay=120+Math.cos(t*.28+i*1.7)*55,R=150+40*i;const rg=g.createRadialGradient(ax,ay,0,ax,ay,R);rg.addColorStop(0,npHex(i===1?B:A,.28-.05*i));rg.addColorStop(1,npHex(A,0));g.fillStyle=rg;g.fillRect(0,0,480,270);}
  // perspektif ızgara zemini
  g.strokeStyle=npHex(A,.18);g.lineWidth=1;const hz=196;for(let i=-10;i<=10;i++){g.beginPath();g.moveTo(240+i*14,hz);g.lineTo(240+i*70,270);g.stroke();}
  for(let j=0;j<6;j++){const yy=hz+Math.pow(j/6+((t*.25)%1)/6,1.8)*74;g.globalAlpha=.6*(1-j/6);g.beginPath();g.moveTo(0,yy);g.lineTo(480,yy);g.stroke();}g.globalAlpha=1;
  // çapraz ışık süpürmesi
  const sx=((t*.18)%1.6-.3)*700-100;const sg=g.createLinearGradient(sx-60,0,sx+60,0);sg.addColorStop(0,'rgba(255,255,255,0)');sg.addColorStop(.5,'rgba(255,255,255,.07)');sg.addColorStop(1,'rgba(255,255,255,0)');g.fillStyle=sg;g.save();g.transform(1,0,-.45,1,60,0);g.fillRect(sx-60,0,120,270);g.restore();
  // yükselen parçacıklar
  for(let i=0;i<26;i++){const pp=(t*(.05+npRnd(i)*.07)+npRnd(i+9))%1,px=npRnd(i+3)*480+Math.sin(t+i)*6,py=270-pp*270,r=.8+npRnd(i+5)*1.8;g.fillStyle=npHex(i%3?A:B,Math.sin(pp*Math.PI)*.75);g.beginPath();g.arc(px,py,r,0,6.283);g.fill();}
  // sahne: cam kaide ve ışık sütunu
  const col=g.createLinearGradient(0,40,0,200);col.addColorStop(0,npHex(A,0));col.addColorStop(1,npHex(A,.16+.04*Math.sin(t*2)));g.fillStyle=col;g.beginPath();g.moveTo(150,200);g.lineTo(200,40);g.lineTo(280,40);g.lineTo(330,200);g.closePath();g.fill();
  g.restore();
  const el=g.createRadialGradient(240,200,4,240,200,170);el.addColorStop(0,npHex(A,.55));el.addColorStop(1,npHex(A,0));g.save();g.scale(1,.14);g.fillStyle=el;g.beginPath();g.arc(240,200/.14,170,0,6.283);g.fill();g.restore();
  g.strokeStyle=npHex(A,.8);g.lineWidth=1.2;g.beginPath();g.ellipse(240,200,118,11,0,0,6.283);g.stroke();g.strokeStyle=npHex(B,.35);g.beginPath();g.ellipse(240,200,138+Math.sin(t*2)*3,14,0,0,6.283);g.stroke();
  // plaka
  g.save();g.translate(240,170);g.scale(2.35,2.35);npPlate(g,0,0,{lvl:75,name:'İsimlik',clan:'Bozkurtlar',fr:cf,t});g.restore();
  // kenar karartma + ince çerçeve
  const vg=g.createRadialGradient(240,135,120,240,135,300);vg.addColorStop(0,'rgba(0,0,0,0)');vg.addColorStop(1,'rgba(0,0,0,.6)');g.fillStyle=vg;g.fillRect(0,0,480,270);
  const bd=g.createLinearGradient(0,0,480,270);bd.addColorStop(0,npHex(A,.9));bd.addColorStop(.5,npHex(A,.15));bd.addColorStop(1,npHex(B,.9));g.strokeStyle=bd;g.lineWidth=2;g.strokeRect(1,1,478,268);
  // nadirlik rozeti ve kademe yıldızları
  const rr=f.tl>=149?['EFSANEVİ','#ff9a3a']:f.tl>=89?['DESTANSI','#c07aff']:f.tl>=39?['NADİR','#5fb8ff']:['ÖZEL','#8fe0a8'];
  g.font='800 13px "Alegreya Sans",sans-serif';g.textBaseline='middle';const tw=g.measureText(rr[0]).width+26;const rg2=g.createLinearGradient(14,0,14+tw,0);rg2.addColorStop(0,rr[1]);rg2.addColorStop(1,npHex(rr[1],.35));
  g.fillStyle=rg2;g.beginPath();g.moveTo(14,14);g.lineTo(14+tw,14);g.lineTo(14+tw-8,38);g.lineTo(14,38);g.closePath();g.fill();g.fillStyle='#0b0a08';g.fillText(rr[0],24,26.5);
  for(let i=0;i<7;i++){const on=i<T;g.fillStyle=on?rr[1]:'rgba(255,255,255,.14)';g.save();g.translate(458-i*13,26);g.rotate(Math.PI/4);g.fillRect(-3.5,-3.5,7,7);g.restore();}
  return c.toDataURL('image/png');}
{const mka=mkArt;mkArt=function(m){if(!m||!m.cf)return mka.apply(this,arguments);const key='cfart_'+m.cf;if(MKA.has(key))return MKA.get(key);const u=npCardArt(m.cf,1.2);MKA.set(key,u);return u;};}
// Market açıkken çerçeve kartları canlı (alev, yıldız, kanat, parıltı oynar)
setInterval(()=>{try{if(typeof PT==='undefined'||!PT.open)return;const imgs=document.querySelectorAll('img[data-mk^="cf_"]');if(!imgs.length)return;const t=performance.now()/1000;
  for(const im of imgs){const r=im.getBoundingClientRect();if(r.bottom<0||r.top>innerHeight)continue;im.src=npCardArt(im.dataset.mk.slice(3),t);}}catch(e){}},90);
{const pb=ptBuy;ptBuy=function(id){const m=MK.find(x=>x.id===id);if(!m||!m.cf||!P)return pb.apply(this,arguments);
  P.cfs=P.cfs||[];if(P.cfs.includes(m.cf)){P.cf=m.cf;lastPres='';ptToast(m.n+' seçildi');try{save();}catch(e){}ptRender();return;}
  if(ptTL()<m.tl){ptToast('Yetersiz Ötüken TL');return;}
  ptModal(`<h3>${m.n}</h3><p>${m.d}</p><p><b style="color:#ffe08a">${tlFmt(m.tl)} TL</b> harcanacak. Kalan: ${tlFmt(ptTL()-m.tl)} TL</p><div class="row"><button class="pbtn ghost" data-close>Vazgeç</button><button class="pbtn" id="ptOk">Satın al ve kullan</button></div>`);
  document.getElementById('ptOk').onclick=()=>{document.getElementById('ptModal').classList.remove('on');if(P.cfs.includes(m.cf))return;P.tl-=m.tl;P.tlLog=(P.tlLog||[]).concat([[Date.now(),-m.tl,m.id]]).slice(-50);
    P.cfs.push(m.cf);P.cf=m.cf;lastPres='';try{AU.play('coin');}catch(e){}ptToast(m.n+' alındı ve takıldı');try{save();}catch(e){}ptRender();try{ptBtns();}catch(e){}};};}
// kart düğmesi: sahip olunan çerçeve için "Kullan"
{const mc=mk3Cards;mk3Cards=function(t){let h=mc.apply(this,arguments);try{if(P&&P.cfs)for(const k of P.cfs){h=h.replace(new RegExp(`(data-buy="cf_${k}"[^>]*?)disabled`),'$1').replace(new RegExp(`(data-buy="cf_${k}"[^>]*>)[^<]*`),'$1'+(P.cf===k?'Takılı':'Kullan'));}}catch(e){}return h;};}
// ---- ayraç (isim altındaki kademeli süs) — her çerçeve × genişlik için bir kez çizilip önbelleğe alınır
function npRnd(i){const x=Math.sin(i*127.1+311.7)*43758.5453;return x-Math.floor(x);}
function npHex(c,a){return c+Math.round(Math.max(0,Math.min(1,a))*255).toString(16).padStart(2,'0');}
function npMG(g,y0,y1,m){const gr=g.createLinearGradient(0,y0,0,y1);gr.addColorStop(0,m[0]);gr.addColorStop(.35,m[1]);gr.addColorStop(.55,m[0]);gr.addColorStop(.75,m[1]);gr.addColorStop(1,m[2]);return gr;}
function npGem(g,x,y,r,col,m){g.save();g.translate(x,y);g.beginPath();g.moveTo(0,-r-1.6);g.lineTo(r+1.6,0);g.lineTo(0,r+1.6);g.lineTo(-r-1.6,0);g.closePath();g.fillStyle=npMG(g,-r-2,r+2,m);g.fill();g.strokeStyle='rgba(0,0,0,.7)';g.lineWidth=.6;g.stroke();
  const gg=g.createLinearGradient(-r,-r,r,r);gg.addColorStop(0,'#ffffff');gg.addColorStop(.3,col);gg.addColorStop(1,'#000000');g.fillStyle=gg;g.beginPath();g.moveTo(0,-r);g.lineTo(r,0);g.lineTo(0,r);g.lineTo(-r,0);g.closePath();g.fill();
  g.fillStyle='rgba(255,255,255,.35)';g.beginPath();g.moveTo(0,-r);g.lineTo(r*.5,-r*.1);g.lineTo(0,0);g.lineTo(-r*.5,-r*.1);g.closePath();g.fill();g.fillStyle='#fff';g.fillRect(-r*.45,-r*.5,r*.35,r*.35);g.restore();}
function npOrb(g,x,y,r,col,m){g.save();g.beginPath();g.arc(x,y,r+1.3,0,6.283);g.fillStyle=npMG(g,y-r-2,y+r+2,m);g.fill();g.strokeStyle='rgba(0,0,0,.65)';g.lineWidth=.6;g.stroke();
  const o=g.createRadialGradient(x-r*.35,y-r*.4,r*.1,x,y,r);o.addColorStop(0,'#ffffff');o.addColorStop(.35,col);o.addColorStop(1,'#000000');g.fillStyle=o;g.beginPath();g.arc(x,y,r,0,6.283);g.fill();g.restore();}
function npShard(g,x,y,len,w,col){g.save();g.translate(x,y);const a=g.createLinearGradient(-w,0,w,0);a.addColorStop(0,'#ffffff');a.addColorStop(.45,col);a.addColorStop(1,'#000000');
  g.beginPath();g.moveTo(-w,0);g.lineTo(0,-1);g.lineTo(w,0);g.lineTo(0,len);g.closePath();g.fillStyle=a;g.fill();g.strokeStyle='rgba(0,0,0,.55)';g.lineWidth=.5;g.stroke();
  g.fillStyle='rgba(255,255,255,.45)';g.beginPath();g.moveTo(-w*.6,.4);g.lineTo(0,-.4);g.lineTo(0,len*.8);g.closePath();g.fill();g.restore();}
const NPC=new Map();
function npBarArt(fr,W,sc){const key=fr+'|'+W+'|'+sc;let e=NPC.get(key);if(e)return e;const f=NP_FR[fr]||NP_FR.std,T=f.T,m=f.m,L=W/2,PW=W+70,PH=72,cx=PW/2,cy=36;
  const c=document.createElement('canvas');c.width=Math.ceil(PW*sc);c.height=Math.ceil(PH*sc);const g=c.getContext('2d');g.scale(sc,sc);g.translate(cx,cy);const pts=[];
  const ink='rgba(0,0,0,.75)';g.lineJoin='round';
  g.shadowColor='rgba(0,0,0,.7)';g.shadowBlur=3;g.shadowOffsetY=1;
  // ana hat (uçlara incelen)
  const th=[1.4,2.2,2.6,3.4,3.6,4,4.2,4.6][T],tip=T>=3?L-6:L;
  g.beginPath();g.moveTo(-tip,0);g.quadraticCurveTo(-L*.55,-th/2,0,-th/2);g.quadraticCurveTo(L*.55,-th/2,tip,0);g.quadraticCurveTo(L*.55,th/2,0,th/2);g.quadraticCurveTo(-L*.55,th/2,-tip,0);g.closePath();
  g.fillStyle=T===0?(()=>{const gr=g.createLinearGradient(-L,0,L,0);gr.addColorStop(0,npHex(m[1],0));gr.addColorStop(.25,m[1]);gr.addColorStop(.5,m[0]);gr.addColorStop(.75,m[1]);gr.addColorStop(1,npHex(m[1],0));return gr;})():npMG(g,-th/2,th/2,m);g.fill();
  if(T>=1){g.shadowColor='transparent';g.strokeStyle=ink;g.lineWidth=.5;g.stroke();g.shadowColor='rgba(0,0,0,.7)';}
  // çift hat
  if(T>=2){const L2=L*(T>=5?.8:.66);g.beginPath();g.moveTo(-L2,th/2+2.4);g.quadraticCurveTo(0,th/2+3.2,L2,th/2+2.4);g.lineWidth=1.1;g.strokeStyle=npMG(g,th/2+1,th/2+4,m);g.stroke();}
  if(T>=4){const L3=L*.42;g.beginPath();g.moveTo(-L3,-th/2-2.2);g.lineTo(L3,-th/2-2.2);g.lineWidth=.9;g.strokeStyle=npMG(g,-th/2-3,-th/2-1,m);g.stroke();}
  // uç kancaları / mızrak uçları
  if(T>=2)for(const s of [-1,1]){g.save();g.scale(s,1);
    if(T>=3){g.beginPath();g.moveTo(L-9,-th/2-1);g.lineTo(L+3,0);g.lineTo(L-9,th/2+1);g.lineTo(L-6,0);g.closePath();g.fillStyle=npMG(g,-4,4,m);g.fill();g.strokeStyle=ink;g.lineWidth=.5;g.stroke();}
    g.beginPath();g.moveTo(L*.82,th/2);g.bezierCurveTo(L*.86,th/2+5,L*.93,th/2+5,L*.92,th/2+1.5);g.lineWidth=1.2;g.strokeStyle=m[1];g.stroke();
    if(T>=4){g.beginPath();g.moveTo(L*.82,-th/2);g.bezierCurveTo(L*.86,-th/2-5,L*.93,-th/2-5,L*.92,-th/2-1.5);g.stroke();}
    g.restore();}
  // kanatlı arma (merkez)
  if(T>=5)for(const s of [-1,1]){g.save();g.scale(s,1);g.beginPath();g.moveTo(3,-th/2);g.bezierCurveTo(9,-4,16,-9,26,-12);g.bezierCurveTo(21,-8,18,-6,16,-4.5);g.bezierCurveTo(20,-5,24,-6,29,-5);g.bezierCurveTo(21,-2,13,-1,6,th/2);g.closePath();
    g.fillStyle=npMG(g,-12,2,m);g.fill();g.strokeStyle=ink;g.lineWidth=.5;g.stroke();g.strokeStyle='rgba(255,255,255,.4)';g.beginPath();g.moveTo(6,-th/2-.5);g.bezierCurveTo(11,-4,17,-8,24,-11);g.stroke();g.restore();}
  // merkez V çentik
  if(T>=1){const cw=[0,7,8,9,10,11,12,13][T];g.beginPath();g.moveTo(-cw,-th/2);g.lineTo(cw,-th/2);g.lineTo(cw*.35,th/2+1);g.lineTo(0,cw*.75+th/2);g.lineTo(-cw*.35,th/2+1);g.closePath();g.fillStyle=npMG(g,-th/2,cw*.75+th/2,m);g.fill();g.strokeStyle=ink;g.lineWidth=.5;g.stroke();}
  else{g.save();g.rotate(Math.PI/4);g.fillStyle=m[0];g.fillRect(-1.6,-1.6,3.2,3.2);g.restore();}
  // taç sivrisi
  if(T>=7){g.beginPath();g.moveTo(-5,-th/2);g.lineTo(-2.5,-10);g.lineTo(0,-19);g.lineTo(2.5,-10);g.lineTo(5,-th/2);g.closePath();g.fillStyle=npMG(g,-19,0,m);g.fill();g.strokeStyle=ink;g.lineWidth=.5;g.stroke();
    for(const s of [-1,1]){g.beginPath();g.moveTo(s*6,-th/2);g.lineTo(s*9,-11);g.lineTo(s*11,-th/2);g.closePath();g.fill();g.stroke();}}
  g.shadowColor='transparent';
  // kristal demetleri (altta)
  if(T>=5){const sh=T>=7?[[0,17,3.2],[-5,11,2.4],[5,11,2.4],[-9,7,1.8],[9,7,1.8]]:T>=6?[[0,14,2.8],[-5,9,2.1],[5,9,2.1]]:[[0,11,2.4],[-4.5,7,1.8],[4.5,7,1.8]];
    for(const [dx,len,w] of sh)npShard(g,dx,th/2+4+(T>=1?3:0),len,w,f.acc);
    if(T>=6)for(const s of [-1,1])for(const [dx,len,w] of [[0,8,1.9],[-3.5,5,1.4],[3.5,5,1.4]])npShard(g,s*L*.5+dx,th/2+3,len,w,f.acc);}
  // yan taşlar / küreler
  if(T>=4)for(const s of [-1,1]){const sx=s*L*.5;if(T>=6)npGem(g,sx,0,2.6,f.gem,m);else npOrb(g,sx,0,2.6,f.acc,m);pts.push([sx,0,7]);}
  if(T>=6)for(const s of [-1,1]){npOrb(g,s*(L+6),0,3.2,f.acc,m);pts.push([s*(L+6),0,8]);}
  if(T===7)for(const s of [-1,1]){npOrb(g,s*L*.74,-th/2-1,1.8,f.gem,m);}
  // merkez taş
  if(T>=2&&f.gem){const gr=[0,0,2.4,3,3.2,3.6,4,4.6][T],gy=T>=5?-1:th/2+1;npGem(g,0,gy,gr,f.gem,m);pts.push([0,gy,gr*3.2]);}
  if(T===7){npGem(g,0,-15,2,f.acc,m);pts.push([0,-15,6]);}
  e={c,PW,PH,cx,cy,pts,th};NPC.set(key,e);if(NPC.size>160)NPC.delete(NPC.keys().next().value);return e;}
function npGlint(g,x,y,r,a){g.save();g.globalAlpha=a;g.translate(x,y);const gr=g.createRadialGradient(0,0,0,0,0,r);gr.addColorStop(0,'rgba(255,255,255,1)');gr.addColorStop(.25,'rgba(255,255,255,.55)');gr.addColorStop(1,'rgba(255,255,255,0)');g.fillStyle=gr;
  g.beginPath();g.moveTo(-r,0);g.lineTo(-r*.12,-r*.12);g.lineTo(0,-r*.7);g.lineTo(r*.12,-r*.12);g.lineTo(r,0);g.lineTo(r*.12,r*.12);g.lineTo(0,r*.7);g.lineTo(-r*.12,r*.12);g.closePath();g.fill();g.restore();}
// Modern, keskin vektörel Türk Bayrağı (17x11.5 px, yuvarlatılmış + ince altın çerçeve)
function npDrawTRFlag(g,x,y){
  const w=17,h=11.5,r=2.2,x0=x,y0=y-h/2;
  g.save();
  // Gölge & yuvarlatılmış al bayrak zemini
  g.shadowColor='rgba(0,0,0,.75)';g.shadowBlur=3;g.shadowOffsetY=1;
  g.beginPath();g.roundRect(x0,y0,w,h,r);
  const fg=g.createLinearGradient(x0,y0,x0,y0+h);fg.addColorStop(0,'#ef2330');fg.addColorStop(.55,'#d91220');fg.addColorStop(1,'#9e0914');
  g.fillStyle=fg;g.fill();
  g.shadowColor='transparent';
  // Üst cam parlama şeridi
  const gl=g.createLinearGradient(x0,y0,x0,y0+h*.55);gl.addColorStop(0,'rgba(255,255,255,.28)');gl.addColorStop(1,'rgba(255,255,255,0)');
  g.fillStyle=gl;g.beginPath();g.roundRect(x0+.5,y0+.5,w-1,h*.5,r);g.fill();
  // Beyaz hilal (ay)
  const cx=x0+w*.39,cy=y,R=h*.28;
  g.fillStyle='#ffffff';g.beginPath();g.arc(cx,cy,R,0,6.283);g.fill();
  g.fillStyle='#cf101d';g.beginPath();g.arc(cx+R*.34,cy,R*.78,0,6.283);g.fill();
  // 5 köşeli beyaz yıldız
  const sx=x0+w*.65,sy=y,sr=h*.145;
  g.fillStyle='#ffffff';g.beginPath();
  for(let i=0;i<10;i++){
    const rad=i%2?sr*.42:sr,a=-Math.PI/2+i*Math.PI/5-Math.PI/10;
    const px=sx+Math.cos(a)*rad,py=sy+Math.sin(a)*rad;
    if(i===0)g.moveTo(px,py);else g.lineTo(px,py);
  }
  g.closePath();g.fill();
  // İnce modern altın kontur
  g.strokeStyle='rgba(255,226,148,.85)';g.lineWidth=.85;
  g.beginPath();g.roundRect(x0,y0,w,h,r);g.stroke();
  g.restore();
}
// Kurucu hesap kontrolü (Ötüken / Otuken / ötüken)
function npIsFounder(name,acct){
  const norm=s=>String(s||'').trim().toLocaleLowerCase('tr').replace(/ö/g,'o').replace(/ü/g,'u').replace(/ı/g,'i').replace(/ş/g,'s').replace(/ğ/g,'g').replace(/ç/g,'c');
  return norm(name)==='otuken'||norm(acct)==='otuken';
}
// Modern Metin2 Kurucu GM amblemi (karakterin üstünde süzülen parlayan altın-kızıl GM rozeti)
function npDrawGM(g,x,y,t){
  const fy=y-20+Math.sin(t*2.6)*2.4;
  g.save();g.translate(x,fy);
  // Arkada parlayan altın-kor hale
  g.save();g.globalCompositeOperation='lighter';
  const rg=g.createRadialGradient(0,0,2,0,0,26);
  rg.addColorStop(0,`rgba(255,220,110,${.48+.14*Math.sin(t*3.2)})`);
  rg.addColorStop(.5,'rgba(255,110,40,.18)');rg.addColorStop(1,'rgba(255,80,20,0)');
  g.fillStyle=rg;g.beginPath();g.arc(0,0,26,0,6.283);g.fill();
  g.restore();
  // İki yanda stilize altın kanat çizgileri
  g.strokeStyle='#ffd978';g.lineWidth=1.4;
  for(const s of [-1,1]){
    g.beginPath();g.moveTo(s*17,-1);g.quadraticCurveTo(s*25,-7,s*30,-4);g.quadraticCurveTo(s*24,1,s*17,3);g.stroke();
    g.beginPath();g.moveTo(s*16,3);g.quadraticCurveTo(s*22,6,s*26,4);g.stroke();
  }
  // Koyu-altın elmas/kalkan çerçeve
  g.beginPath();g.roundRect(-20,-11,40,22,6);
  const bg=g.createLinearGradient(0,-11,0,11);bg.addColorStop(0,'#4a1410');bg.addColorStop(.5,'#230908');bg.addColorStop(1,'#140504');
  g.fillStyle=bg;g.fill();
  const bd=g.createLinearGradient(-20,-11,20,11);bd.addColorStop(0,'#fff2b2');bd.addColorStop(.5,'#e8a838');bd.addColorStop(1,'#ffdf80');
  g.strokeStyle=bd;g.lineWidth=1.6;g.stroke();
  // Üstte minik altın taç
  g.fillStyle='#ffe28a';g.beginPath();g.moveTo(-6,-11);g.lineTo(-4,-16);g.lineTo(0,-13);g.lineTo(4,-16);g.lineTo(6,-11);g.closePath();g.fill();
  // Parlayan "GM" yazısı
  g.font='900 13.5px Cinzel,Georgia,serif';g.textAlign='center';g.textBaseline='middle';
  g.lineWidth=2.6;g.strokeStyle='rgba(0,0,0,.9)';g.strokeText('GM',0,.6);
  const tg=g.createLinearGradient(0,-7,0,7);tg.addColorStop(0,'#ffffff');tg.addColorStop(.45,'#ffe07a');tg.addColorStop(1,'#e08922');
  g.fillStyle=tg;g.fillText('GM',0,.6);
  g.restore();
}

function npPlate(g,x,y,o){const f=NP_FR[o.fr]||NP_FR.std,t=o.t||0,T=f.T;g.save();g.textBaseline='middle';g.textAlign='left';
  const NF='700 14px "Alegreya Sans",sans-serif',LF='800 10.5px "Alegreya Sans",sans-serif';
  g.font=NF;let nm=o.name;while(g.measureText(nm).width>160&&nm.length>2)nm=nm.slice(0,-1);const nw=g.measureText(nm).width;
  const lv='Lv.'+o.lvl;g.font=LF;const lw=g.measureText(lv).width+5;
  const fw=o.noFlag?0:21;const tw=fw+lw+nw;
  const W=Math.max(96,Math.min(240,Math.round((tw+44+T*4)/8)*8));
  const by=Math.round(y-7),sc=Math.min(4,Math.max(1,Math.ceil(Math.abs(g.getTransform().a)*1.5)));
  // arka parıltı / huzmeler
  if(f.fx==='rays'){g.save();g.globalCompositeOperation='lighter';g.translate(x,by-4);g.scale(1,.42);g.rotate(t*.12);const R=W*.55,rg=g.createRadialGradient(0,0,0,0,0,R);rg.addColorStop(0,'rgba(190,245,255,.30)');rg.addColorStop(1,'rgba(190,245,255,0)');g.fillStyle=rg;
    for(let i=0;i<14;i++){g.rotate(Math.PI/7);g.globalAlpha=.55+.45*Math.sin(t*2+i);g.beginPath();g.moveTo(0,0);g.lineTo(R,-5);g.lineTo(R,5);g.closePath();g.fill();}g.restore();}
  if(f.g&&T>=3){const pu=.14+.06*Math.sin(t*2.2)+T*.012;g.save();g.translate(x,by);g.scale(1,.22);const R=W*.6,gl=g.createRadialGradient(0,0,1,0,0,R);gl.addColorStop(0,npHex(f.g,pu));gl.addColorStop(1,npHex(f.g,0));g.fillStyle=gl;g.beginPath();g.arc(0,0,R,0,6.283);g.fill();g.restore();}
  // ayraç
  const e=npBarArt(o.fr in NP_FR?o.fr:'std',W,sc);g.drawImage(e.c,x-e.cx,by-e.cy,e.PW,e.PH);
  // canlı ışıltılar
  g.save();g.globalCompositeOperation='lighter';
  if(T>=1){const sp=T>=5?.42:.32,p=((t*sp)%1.5)/1.5;if(p<.85){const gx=x-W/2+p/.85*W;npGlint(g,gx,by-e.th/2+.3,4+T*.6,Math.sin(p/.85*Math.PI)*.9);}}
  if(f.gem||T>=4)for(let i=0;i<e.pts.length;i++){const [px,py,r]=e.pts[i],a=.35+.3*Math.sin(t*3+i*1.3);const gg=g.createRadialGradient(x+px,by+py,0,x+px,by+py,r);gg.addColorStop(0,npHex(i===e.pts.length-1&&f.gem?f.gem:(f.acc||f.gem||'#ffffff'),a));gg.addColorStop(1,npHex('#000000',0));g.fillStyle=gg;g.fillRect(x+px-r,by+py-r,r*2,r*2);
    if(T>=5&&((t*.7+i*.37)%2.2)<.25)npGlint(g,x+px,by+py,5,.8);}
  if(f.fx==='fire'){for(let i=0;i<9;i++){const pp=(t*.55+npRnd(i+7))%1,ex=x+(npRnd(i+3)-.5)*W*.95,ey=by-pp*20+4;g.fillStyle=`rgba(255,${140+Math.round(90*npRnd(i))},50,${(1-pp)*.9})`;g.fillRect(ex+Math.sin(t*3+i)*2,ey,1.7,1.7);}}
  if(f.fx==='ice'){for(let i=0;i<6;i++){const a=Math.max(0,Math.sin(t*2.6+i*2.1));if(a>.6)npGlint(g,x+(npRnd(i+21)-.5)*W,by+(npRnd(i+5)-.5)*12,3.5,(a-.6)*2);}}
  if(f.fx==='stars'){for(let i=0;i<10;i++){const a=.2+.8*Math.max(0,Math.sin(t*2.2+i*1.7));g.fillStyle=`rgba(230,215,255,${a})`;g.fillRect(x+(npRnd(i)-.5)*W*1.05,by-22+npRnd(i+40)*34,1.3,1.3);}}
  g.restore();
  if(f.fx==='petal'){for(let i=0;i<6;i++){const pp=(t*.22+npRnd(i+11))%1,px=x+(npRnd(i+2)-.5)*(W+16)+Math.sin(t*2+i)*4,py=by-26+pp*40;g.save();g.translate(px,py);g.rotate(t*2+i);g.globalAlpha=Math.sin(pp*Math.PI)*.85;g.fillStyle=i%2?'#ffc0d8':'#ff8ab8';g.beginPath();g.ellipse(0,0,2.4,1.3,0,0,6.283);g.fill();g.restore();}}
  // bayrak + ad + seviye
  const ny=by-(T>=7?24:T>=5?16:T>=2?11:9),tx=x-tw/2;
  if(fw)npDrawTRFlag(g,tx,ny);
  const lx=tx+fw;
  g.lineJoin='round';g.font=LF;g.lineWidth=3;g.strokeStyle='rgba(0,0,0,.85)';g.strokeText(lv,lx,ny+1);g.fillStyle=f.g||'#e8c47a';g.fillText(lv,lx,ny+1);
  g.font=NF;g.lineWidth=3.2;g.strokeText(nm,lx+lw,ny);const ng=g.createLinearGradient(0,ny-7,0,ny+7);const nc=o.nameCol||f.t;ng.addColorStop(0,'#ffffff');ng.addColorStop(.5,nc);ng.addColorStop(1,o.nameCol?nc:(T>=3?f.m[1]:nc));g.fillStyle=ng;g.fillText(nm,lx+lw,ny);
  if(f.g&&T>=2){g.globalCompositeOperation='lighter';g.globalAlpha=.16+.1*Math.sin(t*2.4);g.fillStyle=f.g;g.fillText(nm,lx+lw,ny);g.globalAlpha=1;g.globalCompositeOperation='source-over';}
  let top=ny-9;
  if(o.clan){g.font='700 10.5px "Alegreya SC",serif';g.textAlign='center';const cw=g.measureText(o.clan).width,ky=ny-14;g.lineWidth=2.6;g.strokeStyle='rgba(0,0,0,.85)';g.strokeText(o.clan,x,ky);g.fillStyle=o.clanCol||'#e0b060';g.fillText(o.clan,x,ky);
    g.strokeStyle=o.clanCol||'#e0b060';g.globalAlpha=.65;g.lineWidth=1;for(const s of [-1,1]){const a=x+s*(cw/2+4);g.beginPath();g.moveTo(a,ky);g.lineTo(a+s*12,ky);g.stroke();}g.globalAlpha=1;top=ky-8;}
  if(o.isGM){npDrawGM(g,x,top,t);top-=34;}
  g.restore();return {top};}
const NPT={t:0};
function npDrawOther(o,p){NPT.t=performance.now()/1000;const gm=!!(o.gm||npIsFounder(o.n,o.a||o.acc));const r=npPlate(G,p[0],p[1],{lvl:o.l||1,name:o.n||'Oyuncu',clan:o.kn||null,clanCol:o.kc,fr:NP_FR[o.cf]?o.cf:'std',nameCol:gm?'#ffe38a':(SOC.friends.has(o.u)?'#9ff5c0':null),isGM:gm,t:NPT.t});
  if(CFG.bubbles&&o.sayT>0&&o.say)drawBubble(p[0],r.top-4,o.say);}
function npDrawMe(p){NPT.t=performance.now()/1000;let y=p[1];drawHpBar(p[0],y+5,54,P.hp/S.maxHp,'#32b862','player');
  const gm=!!(P.isGM||npIsFounder(P.name,(typeof HS!=='undefined'&&HS&&(HS.name||HS.user))||''));
  const r=npPlate(G,p[0],y,{lvl:P.lvl,name:P.name,clan:P.clan?P.clan.name:null,clanCol:P.clan&&P.clan.color,fr:NP_FR[P.cf]?P.cf:'std',nameCol:gm?'#ffe38a':null,isGM:gm,t:NPT.t});if(CFG.bubbles&&P.sayT>0&&P.say)drawBubble(p[0],r.top-4,P.say);}
// ---- Görünüm sekmesinde çerçeve seçimi (Karakter penceresinin altına)
{const rc=renderChar;renderChar=function(){rc.apply(this,arguments);try{const b=document.getElementById('b-char');if(!b||!P)return;const own=['std'].concat(P.cfs||[]);
  const h=`<div class="c10-sec" style="margin-top:12px"><span>İsim Çerçevesi</span></div><div class="np-sel">${own.map(k=>`<button data-npcf="${k}" class="${(P.cf||'std')===k?'on':''}" style="--e:${NP_FR[k].g||NP_FR[k].m[1]}">${NP_FR[k].n.replace(' Çerçeve','')}</button>`).join('')}<button data-npmk="1" class="mk">+ Market'te ${NP_IDS.length-(P.cfs||[]).length} çerçeve daha</button></div>`;
  b.insertAdjacentHTML('beforeend',h);}catch(e){}};}
document.addEventListener('click',e=>{const t=e.target.closest&&e.target.closest('[data-npcf],[data-npmk]');if(!t||!P)return;
  if(t.dataset.npmk){try{ptOpen('market');PT.mtab='cerceve';ptRender();}catch(x){}return;}const k=t.dataset.npcf;if(k==='std'||(P.cfs||[]).includes(k)){P.cf=k==='std'?null:k;lastPres='';try{save();}catch(x){}renderChar();}});
// Presence paketine gm bilgisini ekle ki panelden GM verilen kişiyi diğer tüm oyuncular da görsün
if(typeof myPres==='function'){
  const oldMP112=myPres;
  myPres=function(){
    const o=oldMP112.apply(this,arguments);
    if(o&&P&&(P.isGM||npIsFounder(P.name,(typeof HS!=='undefined'&&HS&&(HS.name||HS.user))||'')))o.gm=1;
    return o;
  };
}
// Yeni karakter oluşturma / hesap açma sırasında "Ötüken" ismini yasakla (mevcut kurucu hesap hariç!)
document.addEventListener('click',e=>{
  const b=e.target&&e.target.closest&&e.target.closest('#goBtn,#hsRegBtn,[data-act="start"],button');
  if(!b)return;
  const txt=(b.textContent||'').toLowerCase();
  if(!(b.id==='goBtn'||b.id==='hsRegBtn'||txt.includes('maceraya')||txt.includes('kayıt ol')||txt.includes('hesap oluştur')))return;
  const curAcc=(typeof HS!=='undefined'&&HS&&(HS.name||HS.user))||'';
  if(npIsFounder('',curAcc))return; // Kurucu kendi hesabıyla giriş yaptıysa izin ver
  const inp=document.querySelector('#pName,#nameIn,#hsName,input[placeholder*="Ad"],input[placeholder*="Kullanıcı"]');
  const val=String((inp&&inp.value)||'').trim();
  const norm=val.toLocaleLowerCase('tr').replace(/ö/g,'o').replace(/ü/g,'u').replace(/ı/g,'i').replace(/ş/g,'s').replace(/ğ/g,'g').replace(/ç/g,'c');
  if(norm==='otuken'||norm.includes('otuken')){
    e.preventDefault();e.stopImmediatePropagation();
    const msg='⚠️ "Ötüken" ismi kurucu tarafından koruma altındadır, bu isimle kayıt olunamaz veya karakter açılamaz!';
    try{if(typeof toast==='function')toast('Yasaklı İsim',msg);else alert(msg);}catch(_){alert(msg);}
  }
},true);
{const st=document.createElement('style');st.textContent=`.np-sel{display:flex;flex-wrap:wrap;gap:6px}.np-sel button{padding:5px 10px;border-radius:12px;background:#0c0a08;border:1px solid var(--e);color:#efe2c4;font:600 12px 'Alegreya Sans',sans-serif;cursor:pointer}
.np-sel button.on{background:linear-gradient(180deg,#3a2a14,#1a1208);box-shadow:0 0 10px color-mix(in srgb,var(--e) 50%,transparent);color:#fff}.np-sel button.mk{border-style:dashed;border-color:#c99a52;color:#ffd88a}`;document.head.appendChild(st);}
