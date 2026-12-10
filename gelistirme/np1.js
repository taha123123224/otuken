// ================= NP1 v10.35: isim plakaları ve Market çerçeveleri =================
// Karakterlerin üstündeki ad yazısı modern bir plaka oldu: solda seviye rozeti, koyu cam zeminde ad, üstte klan satırı.
// Plakanın çerçevesi Market'ten (Ötüken TL) alınır; alınan çerçeveler Karakter > Görünüm'den ya da Market'ten seçilir.
// Seçili çerçeve diğer oyunculara da görünür.
const NP_FR={
  std:{n:'Klasik',tl:0,m:['#b8a07a','#7a6448','#3a2e20'],b:['#16120e','#0a0806'],t:'#f4ead6',g:null,fx:null,d:'Herkeste olan sade çerçeve.'},
  gumus:{n:'Gümüş Çerçeve',tl:19,m:['#ffffff','#b8c4d2','#5a6472'],b:['#1e232a','#0b0d10'],t:'#ffffff',g:'#d8e4f0',fx:'shine',d:'Cilalı gümüş kenar, üstünden geçen parıltı.'},
  yesim:{n:'Yeşim Çerçeve',tl:29,m:['#c8ffe8','#4ad49a','#0e5a3a'],b:['#0c241c','#04100b'],t:'#eafff5',g:'#5fe0a8',fx:'leaf',d:'Yeşim taşı kenar, iki ucunda yaprak süsü.'},
  buz:{n:'Buz Çerçeve',tl:39,m:['#ffffff','#9adfff','#2a6a9a'],b:['#0c2234','#040e18'],t:'#eef9ff',g:'#9fe4ff',fx:'ice',d:'Buz kristali uçlar, soğuk ışıltı.'},
  altin:{n:'Altın Çerçeve',tl:49,m:['#fff6c8','#f0b840','#7a4a0a'],b:['#2a1e0a','#120c04'],t:'#fff4cc',g:'#ffcc4a',fx:'shine',gem:'#ff4a3a',d:'Saf altın kenar, kızıl yakut ve parıltı.'},
  gece:{n:'Gece Çerçeve',tl:49,m:['#eadcff','#9a6aff','#3a1a7a'],b:['#140e2a','#06040f'],t:'#f2eaff',g:'#a07aff',fx:'stars',d:'Mor gece göğü, içinde yanıp sönen yıldızlar.'},
  kurt:{n:'Bozkurt Çerçeve',tl:59,m:['#ffffff','#a8b4c0','#3a4048'],b:['#1a1c1f','#08090a'],t:'#ffffff',g:'#b8c8d8',fx:'wolf',d:'Kurt kulağı uçlar, gümüş-gri asil kenar.'},
  sakura:{n:'Sakura Çerçeve',tl:59,m:['#fff0f6','#ff8ab8','#8a2a4a'],b:['#2a0e1a','#10040a'],t:'#fff2f8',g:'#ff9ac4',fx:'petal',d:'Pembe kiraz çiçeği, çevresinde süzülen yapraklar.'},
  ates:{n:'Ateş Çerçeve',tl:79,m:['#fff0b0','#ff7a1a','#7a1a04'],b:['#2a0c04','#0e0300'],t:'#fff2dc',g:'#ff6a1a',fx:'fire',d:'Kenarından yükselen canlı alevler.'},
  kraliyet:{n:'Kraliyet Çerçeve',tl:99,m:['#fff6c8','#e8b040','#6a3a08'],b:['#2a0610','#100206'],t:'#fff0d0',g:'#ff3a5a',fx:'shine',crown:1,gem:'#ff2a4a',d:'Kızıl kadife, altın kenar, yakutlu taç.'},
  ejder:{n:'Ejderha Çerçeve',tl:149,m:['#ffe8a0','#ff8a1a','#6a1404'],b:['#240604','#0a0100'],t:'#ffeccc',g:'#ff4a1a',fx:'fire',wing:'#c8300c',gem:'#ffb020',d:'Ejder kanatları, kor alevleri ve altın pullar.'},
  tanri:{n:'Tanrı Dağı Çerçeve',tl:199,m:['#ffffff','#bfefff','#3a8ab8'],b:['#0a1a2a','#02060c'],t:'#ffffff',g:'#a8f0ff',fx:'rays',wing:'#e8f8ff',crown:1,gem:'#8ff0ff',d:'En nadir çerçeve: gök ışığı, beyaz kanatlar ve taç.'}};
const NP_IDS=Object.keys(NP_FR).filter(k=>k!=='std');
// ---- Market ürünleri
try{MK_COL.cerceve='#ffd36a';if(!MK_CAT.some(c=>c[0]==='cerceve'))MK_CAT.splice(1,0,['cerceve','İsim Çerçeveleri']);
  for(const k of NP_IDS){const f=NP_FR[k];if(!MK.some(m=>m.id==='cf_'+k))MK.push({id:'cf_'+k,c:'cerceve',n:f.n,tl:f.tl,cf:k,d:f.d+' Adının etrafındaki plaka bu çerçeveyle görünür; diğer oyuncular da görür.',hot:k==='altin'||k==='ejder'?1:0});}}catch(e){}
function npCardArt(cf,t){const c=npCardArt.c||(npCardArt.c=document.createElement('canvas'));c.width=480;c.height=270;const g=c.getContext('2d');const f=NP_FR[cf];
  const bg=g.createRadialGradient(240,150,10,240,150,320);bg.addColorStop(0,(f.g||'#e0b060')+'55');bg.addColorStop(.45,f.b[0]);bg.addColorStop(1,'#050403');g.fillStyle=bg;g.fillRect(0,0,480,270);
  g.save();g.globalCompositeOperation='lighter';g.translate(240,150);for(let i=0;i<12;i++){g.rotate(Math.PI/6);g.fillStyle=`rgba(255,255,255,${.025+.02*Math.sin(t*1.5+i)})`;g.beginPath();g.moveTo(0,0);g.lineTo(380,-22);g.lineTo(380,22);g.closePath();g.fill();}g.restore();
  const fl=g.createLinearGradient(0,190,0,270);fl.addColorStop(0,'rgba(0,0,0,0)');fl.addColorStop(1,'rgba(0,0,0,.7)');g.fillStyle=fl;g.fillRect(0,190,480,80);
  g.save();g.globalAlpha=.55;const el=g.createRadialGradient(240,212,4,240,212,150);el.addColorStop(0,(f.g||'#e0b060')+'aa');el.addColorStop(1,'#0000');g.fillStyle=el;g.beginPath();g.ellipse(240,212,150,18,0,0,6.283);g.fill();g.restore();
  g.save();g.translate(240,170);g.scale(2.35,2.35);npPlate(g,0,0,{lvl:75,name:'Tahalayer',clan:'Bozkurtlar',fr:cf,t});g.restore();
  const rr=f.tl>=149?['EFSANEVİ','#ff8a3a']:f.tl>=79?['DESTANSI','#c07aff']:f.tl>=39?['NADİR','#5fb8ff']:['ÖZEL','#8fe0a8'];
  g.font='700 15px "Alegreya SC",serif';const tw=g.measureText(rr[0]).width+22;g.fillStyle='rgba(0,0,0,.55)';g.beginPath();g.roundRect(14,14,tw,26,3);g.fill();g.strokeStyle=rr[1];g.lineWidth=1.2;g.stroke();g.fillStyle=rr[1];g.textBaseline='middle';g.fillText(rr[0],25,28);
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
// ---- plaka çizimi
function npRR(g,x,y,w,h,r){g.beginPath();g.roundRect(x,y,w,h,r);}
function npMetal(g,y0,h,m){const gr=g.createLinearGradient(0,y0,0,y0+h);gr.addColorStop(0,m[0]);gr.addColorStop(.45,m[1]);gr.addColorStop(1,m[2]);return gr;}
function npBanner(g,x0,y0,w,h,k){const c=h/2;g.beginPath();g.moveTo(x0+k,y0);g.lineTo(x0+w-k,y0);g.lineTo(x0+w,y0+c);g.lineTo(x0+w-k,y0+h);g.lineTo(x0+k,y0+h);g.lineTo(x0,y0+c);g.closePath();}
function npRnd(i){const x=Math.sin(i*127.1+311.7)*43758.5453;return x-Math.floor(x);}
function npPlate(g,x,y,o){const f=NP_FR[o.fr]||NP_FR.std,t=o.t||0;g.save();g.textBaseline='middle';
  g.font='600 13.5px "Alegreya Sans",sans-serif';const nw=Math.min(168,g.measureText(o.name).width);const h=22,k=9,lw=26,w=Math.round(lw+nw+k+14),x0=Math.round(x-w/2+6),y0=Math.round(y-h),cy=y0+h/2;
  // arka plan ışıması / huzmeler / kanatlar (gövdenin arkasında)
  if(f.fx==='rays'){g.save();g.globalCompositeOperation='lighter';g.translate(x0+w/2,cy);g.scale(1,.55);g.rotate(t*.15);const L=w*.55;const rg=g.createRadialGradient(0,0,0,0,0,L);rg.addColorStop(0,'rgba(200,245,255,.35)');rg.addColorStop(1,'rgba(200,245,255,0)');g.fillStyle=rg;for(let i=0;i<12;i++){g.rotate(Math.PI/6);g.globalAlpha=.6+.4*Math.sin(t*2+i);g.beginPath();g.moveTo(0,0);g.lineTo(L,-4);g.lineTo(L,4);g.closePath();g.fill();}g.globalAlpha=1;g.restore();}
  if(f.wing){for(const s of [-1,1]){const ex=s<0?x0+4:x0+w-4,fl=Math.sin(t*2.4)*1.6;g.save();g.translate(ex,cy);g.scale(s,1);
      const wg=g.createLinearGradient(0,-16,22,8);wg.addColorStop(0,f.wing);wg.addColorStop(1,f.m[2]);g.fillStyle=wg;g.strokeStyle=f.m[0];g.lineWidth=.8;
      g.beginPath();g.moveTo(-2,-4);g.quadraticCurveTo(10,-20-fl,30,-16-fl);g.quadraticCurveTo(24,-10,27,-6);g.quadraticCurveTo(19,-6,22,0);g.quadraticCurveTo(13,-1,15,5);g.quadraticCurveTo(6,3,-2,6);g.closePath();g.fill();g.stroke();
      g.strokeStyle='rgba(0,0,0,.35)';g.beginPath();g.moveTo(0,-2);g.lineTo(26,-14-fl);g.moveTo(0,0);g.lineTo(20,-4);g.moveTo(0,2);g.lineTo(13,3);g.stroke();g.restore();}}
  if(f.g){const pu=.24+.1*Math.sin(t*2.2);g.save();g.translate(x0+w/2,cy);g.scale(1,.4);const R=w*.62,gl=g.createRadialGradient(0,0,2,0,0,R);gl.addColorStop(0,f.g+Math.round(pu*255).toString(16).padStart(2,'0'));gl.addColorStop(1,f.g+'00');g.fillStyle=gl;g.beginPath();g.arc(0,0,R,0,6.283);g.fill();g.restore();}
  // gövde
  g.shadowColor='rgba(0,0,0,.65)';g.shadowBlur=8;g.shadowOffsetY=2;npBanner(g,x0-2,y0-2,w+4,h+4,k+1);g.fillStyle=npMetal(g,y0-2,h+4,f.m);g.fill();g.shadowColor='transparent';
  npBanner(g,x0,y0,w,h,k);const bg=g.createLinearGradient(0,y0,0,y0+h);bg.addColorStop(0,f.b[0]);bg.addColorStop(1,f.b[1]);g.fillStyle=bg;g.fill();
  g.save();npBanner(g,x0,y0,w,h,k);g.clip();
  const hl=g.createLinearGradient(0,y0,0,y0+h*.55);hl.addColorStop(0,'rgba(255,255,255,.16)');hl.addColorStop(1,'rgba(255,255,255,0)');g.fillStyle=hl;g.fillRect(x0,y0,w,h*.55);
  if(f.fx==='stars')for(let i=0;i<14;i++){const sx=x0+npRnd(i)*w,sy=y0+npRnd(i+40)*h,a=.35+.65*Math.max(0,Math.sin(t*3+i*1.7));g.fillStyle=`rgba(255,255,255,${a})`;g.fillRect(sx,sy,1.2,1.2);}
  if(f.fx==='shine'||f.fx==='ice'){const p=((t*.55)%1.6-.3)*(w+40)+x0-20;const sg=g.createLinearGradient(p-18,0,p+18,0);sg.addColorStop(0,'rgba(255,255,255,0)');sg.addColorStop(.5,'rgba(255,255,255,.32)');sg.addColorStop(1,'rgba(255,255,255,0)');g.fillStyle=sg;g.save();g.transform(1,0,-.5,1,cy*.5,0);g.fillRect(p-18,y0,36,h);g.restore();}
  g.restore();
  g.lineWidth=1;g.strokeStyle='rgba(255,255,255,.12)';npBanner(g,x0+2.5,y0+2.5,w-5,h-5,k-1);g.stroke();
  // efektler
  if(f.fx==='fire'){g.save();g.globalCompositeOperation='lighter';for(let i=0;i<16;i++){const fx=x0+k+((i+.5)/16)*(w-2*k),ph=t*5+i*1.9,fh=5+4*Math.abs(Math.sin(ph))+3*npRnd(i);
      const fg=g.createLinearGradient(0,y0-fh,0,y0+1);fg.addColorStop(0,'rgba(255,200,80,0)');fg.addColorStop(.6,'rgba(255,120,30,.55)');fg.addColorStop(1,'rgba(255,230,140,.8)');g.fillStyle=fg;
      g.beginPath();g.moveTo(fx-3,y0+1);g.quadraticCurveTo(fx-1+Math.sin(ph)*1.5,y0-fh*.6,fx+Math.sin(ph*1.3)*1.5,y0-fh);g.quadraticCurveTo(fx+1,y0-fh*.5,fx+3,y0+1);g.closePath();g.fill();}
    for(let i=0;i<5;i++){const pp=(t*.6+npRnd(i+7))%1,ex=x0+npRnd(i+3)*w,ey=y0-pp*18;g.fillStyle=`rgba(255,${150+Math.round(80*npRnd(i))},60,${1-pp})`;g.fillRect(ex,ey,1.6,1.6);}g.restore();}
  if(f.fx==='petal'){for(let i=0;i<6;i++){const pp=(t*.25+npRnd(i+11))%1,px=x0-6+npRnd(i+2)*(w+12)+Math.sin(t*2+i)*4,py=y0-14+pp*(h+28);g.save();g.translate(px,py);g.rotate(t*2+i);g.globalAlpha=Math.sin(pp*Math.PI)*.9;g.fillStyle=i%2?'#ffc0d8':'#ff8ab8';g.beginPath();g.ellipse(0,0,2.6,1.4,0,0,6.283);g.fill();g.restore();}}
  if(f.fx==='ice'){g.fillStyle=npMetal(g,y0-9,h+18,f.m);for(const s of [-1,1]){const ex=s<0?x0:x0+w;for(const [dy,len,sp] of [[-5,9,3],[0,12,3.5],[5,8,3]]){g.beginPath();g.moveTo(ex,cy+dy-sp/2);g.lineTo(ex+s*len,cy+dy);g.lineTo(ex,cy+dy+sp/2);g.closePath();g.fill();}}}
  if(f.fx==='leaf'){for(const s of [-1,1]){const ex=s<0?x0-1:x0+w+1;g.save();g.translate(ex,cy);g.scale(s,1);g.fillStyle=npMetal(g,-8,16,f.m);for(const r of [-.6,0,.6]){g.save();g.rotate(r+Math.sin(t*1.5)*.05);g.beginPath();g.ellipse(-8,0,8,3,0,0,6.283);g.fill();g.restore();}g.restore();}}
  if(f.fx==='wolf'){g.fillStyle=npMetal(g,y0-10,12,f.m);for(const s of [-1,1]){const ex=x0+w/2+s*(w/2-k-4);g.beginPath();g.moveTo(ex-5,y0+1);g.lineTo(ex+s*2,y0-9);g.lineTo(ex+5,y0+1);g.closePath();g.fill();g.strokeStyle='rgba(0,0,0,.5)';g.lineWidth=.8;g.stroke();}}
  if(f.crown){const cx=x0+w/2,cyy=y0-1;g.fillStyle=npMetal(g,cyy-11,12,f.m);g.strokeStyle='rgba(0,0,0,.6)';g.lineWidth=.8;g.beginPath();g.moveTo(cx-11,cyy);g.lineTo(cx-12,cyy-8);g.lineTo(cx-6,cyy-4);g.lineTo(cx,cyy-11);g.lineTo(cx+6,cyy-4);g.lineTo(cx+12,cyy-8);g.lineTo(cx+11,cyy);g.closePath();g.fill();g.stroke();
    for(const dx of [-12,0,12]){g.fillStyle=dx?'#fff6c8':f.gem||'#ff3a4a';g.beginPath();g.arc(cx+dx,cyy-(dx?8.5:11.5),1.6,0,6.283);g.fill();}}
  else if(f.gem){const gx=x0+w/2,gy=y0;g.save();g.translate(gx,gy);g.rotate(Math.PI/4);g.fillStyle=npMetal(g,-5,10,f.m);g.fillRect(-4.5,-4.5,9,9);const gg=g.createRadialGradient(-1,-1,0,0,0,4);gg.addColorStop(0,'#fff');gg.addColorStop(.35,f.gem);gg.addColorStop(1,'#000');g.fillStyle=gg;g.fillRect(-3,-3,6,6);g.restore();}
  // seviye rozeti (baklava)
  const bx=x0+lw/2+1,by=cy;g.save();g.translate(bx,by);g.rotate(Math.PI/4);g.shadowColor='rgba(0,0,0,.6)';g.shadowBlur=4;g.fillStyle=npMetal(g,-11,22,f.m);g.fillRect(-10,-10,20,20);g.shadowColor='transparent';
  const lb=g.createLinearGradient(-8,-8,8,8);lb.addColorStop(0,f.b[0]);lb.addColorStop(1,'#000');g.fillStyle=lb;g.fillRect(-8,-8,16,16);g.strokeStyle='rgba(255,255,255,.15)';g.lineWidth=.8;g.strokeRect(-6.5,-6.5,13,13);g.restore();
  g.font='800 '+(o.lvl>=100?9.5:11)+'px "Alegreya Sans",sans-serif';g.textAlign='center';g.fillStyle=f.g||'#ffe2a0';g.shadowColor='#000';g.shadowBlur=3;g.fillText(String(o.lvl),bx,by+.5);g.shadowBlur=0;
  // ad
  g.font='600 13.5px "Alegreya Sans",sans-serif';g.textAlign='left';let nm=o.name;while(g.measureText(nm).width>nw&&nm.length>2)nm=nm.slice(0,-1);const tx=x0+lw+3;
  g.shadowColor='rgba(0,0,0,.95)';g.shadowBlur=3;g.shadowOffsetY=1;g.fillStyle=o.nameCol||f.t;g.fillText(nm,tx,cy+.5);g.shadowColor='transparent';
  if(f.g){g.globalCompositeOperation='lighter';g.globalAlpha=.25+.12*Math.sin(t*2.4);g.fillStyle=f.g;g.fillText(nm,tx,cy+.5);g.globalAlpha=1;g.globalCompositeOperation='source-over';}
  // klan
  let top=y0-(f.crown?14:f.fx==='wolf'||f.fx==='fire'?11:4);
  if(o.clan){g.font='700 10.5px "Alegreya SC",serif';g.textAlign='center';const cw=g.measureText(o.clan).width,ky=top-6;g.fillStyle=o.clanCol||'#e0b060';g.shadowColor='#000';g.shadowBlur=3;g.fillText(o.clan,x0+w/2,ky);g.shadowBlur=0;
    g.strokeStyle=o.clanCol||'#e0b060';g.globalAlpha=.7;g.lineWidth=1;for(const s of [-1,1]){const a=x0+w/2+s*(cw/2+4);g.beginPath();g.moveTo(a,ky);g.lineTo(a+s*14,ky);g.stroke();}g.globalAlpha=1;top=ky-8;}
  g.restore();return {top};}
const NPT={t:0};
function npDrawOther(o,p){NPT.t=performance.now()/1000;const r=npPlate(G,p[0],p[1],{lvl:o.l||1,name:o.n||'Oyuncu',clan:o.kn||null,clanCol:o.kc,fr:NP_FR[o.cf]?o.cf:'std',nameCol:SOC.friends.has(o.u)?'#9ff5c0':null,t:NPT.t});
  if(CFG.bubbles&&o.sayT>0&&o.say)drawBubble(p[0],r.top-4,o.say);}
function npDrawMe(p){NPT.t=performance.now()/1000;let y=p[1];if(P.hp<S.maxHp*.999)drawHpBar(p[0],y+5,44,P.hp/S.maxHp,'#5ad07a');
  const r=npPlate(G,p[0],y,{lvl:P.lvl,name:P.name,clan:P.clan?P.clan.name:null,clanCol:P.clan&&P.clan.color,fr:NP_FR[P.cf]?P.cf:'std',t:NPT.t});if(CFG.bubbles&&P.sayT>0&&P.say)drawBubble(p[0],r.top-4,P.say);}
// ---- Görünüm sekmesinde çerçeve seçimi (Karakter penceresinin altına)
{const rc=renderChar;renderChar=function(){rc.apply(this,arguments);try{const b=document.getElementById('b-char');if(!b||!P)return;const own=['std'].concat(P.cfs||[]);
  const h=`<div class="c10-sec" style="margin-top:12px"><span>İsim Çerçevesi</span></div><div class="np-sel">${own.map(k=>`<button data-npcf="${k}" class="${(P.cf||'std')===k?'on':''}" style="--e:${NP_FR[k].e}">${NP_FR[k].n.replace(' Çerçeve','')}</button>`).join('')}<button data-npmk="1" class="mk">+ Market'te ${NP_IDS.length-(P.cfs||[]).length} çerçeve daha</button></div>`;
  b.insertAdjacentHTML('beforeend',h);}catch(e){}};}
document.addEventListener('click',e=>{const t=e.target.closest&&e.target.closest('[data-npcf],[data-npmk]');if(!t||!P)return;
  if(t.dataset.npmk){try{ptOpen('market');PT.mtab='cerceve';ptRender();}catch(x){}return;}const k=t.dataset.npcf;if(k==='std'||(P.cfs||[]).includes(k)){P.cf=k==='std'?null:k;lastPres='';try{save();}catch(x){}renderChar();}});
{const st=document.createElement('style');st.textContent=`.np-sel{display:flex;flex-wrap:wrap;gap:6px}.np-sel button{padding:5px 10px;border-radius:12px;background:#0c0a08;border:1px solid var(--e);color:#efe2c4;font:600 12px 'Alegreya Sans',sans-serif;cursor:pointer}
.np-sel button.on{background:linear-gradient(180deg,#3a2a14,#1a1208);box-shadow:0 0 10px color-mix(in srgb,var(--e) 50%,transparent);color:#fff}.np-sel button.mk{border-style:dashed;border-color:#c99a52;color:#ffd88a}`;document.head.appendChild(st);}
