// ================= NP1 v10.35: isim plakaları ve Market çerçeveleri =================
// Karakterlerin üstündeki ad yazısı modern bir plaka oldu: solda seviye rozeti, koyu cam zeminde ad, üstte klan satırı.
// Plakanın çerçevesi Market'ten (Ötüken TL) alınır; alınan çerçeveler Karakter > Görünüm'den ya da Market'ten seçilir.
// Seçili çerçeve diğer oyunculara da görünür.
const NP_FR={
  std:{n:'Klasik',tl:0,b:['#1c1712','#0c0a08'],e:'#8a7458',t:'#f2e8d4',g:null,d:'Herkeste olan sade çerçeve.'},
  gumus:{n:'Gümüş Çerçeve',tl:19,b:['#2a2e34','#121418'],e:'#c8d2de',t:'#ffffff',g:'#c8d2de',d:'Parlak gümüş kenar.'},
  yesim:{n:'Yeşim Çerçeve',tl:29,b:['#0f2a22','#06140f'],e:'#5fe0a8',t:'#e6fff4',g:'#5fe0a8',d:'Yeşim taşı yeşili, yumuşak ışıltı.'},
  buz:{n:'Buz Çerçeve',tl:39,b:['#10263a','#061220'],e:'#8fd8ff',t:'#eaf8ff',g:'#8fd8ff',sh:1,d:'Buz mavisi, kenarında dolaşan parıltı.'},
  altin:{n:'Altın Çerçeve',tl:49,b:['#3a2a10','#1a1206'],e:'#ffd36a',t:'#fff3c8',g:'#ffc040',sh:1,d:'Hakiki altın kenar ve parıltı.'},
  gece:{n:'Gece Çerçeve',tl:49,b:['#1a1430','#0a0716'],e:'#b590ff',t:'#f0e6ff',g:'#9a6aff',sh:1,d:'Mor gece göğü, yıldız parıltısı.'},
  kurt:{n:'Bozkurt Çerçeve',tl:59,b:['#2a2620','#110f0c'],e:'#d8d0c0',t:'#ffffff',g:'#a8b8c8',orn:'kurt',d:'Gri kurt yelesi süslü, asil çerçeve.'},
  sakura:{n:'Sakura Çerçeve',tl:59,b:['#3a1a26','#1a0a10'],e:'#ffa8c8',t:'#fff0f6',g:'#ff8ab8',sh:1,d:'Pembe çiçek tonları.'},
  ates:{n:'Ateş Çerçeve',tl:79,b:['#3a1408','#1a0602'],e:'#ff8a3a',t:'#fff0d8',g:'#ff5a1a',sh:2,d:'Kızgın kor, alev gibi titreyen ışık.'},
  kraliyet:{n:'Kraliyet Çerçeve',tl:99,b:['#2a0a12','#120408'],e:'#ffd36a',t:'#fff3c8',g:'#ff4a6a',sh:1,orn:'tac',d:'Kızıl kadife, altın kenar ve taç.'},
  ejder:{n:'Ejderha Çerçeve',tl:149,b:['#2a0806','#0e0202'],e:'#ffb040',t:'#ffe8c0',g:'#ff3a1a',sh:2,orn:'ejder',d:'Ejder pulları, alev ışıltısı ve kanat süsü.'},
  tanri:{n:'Tanrı Dağı Çerçeve',tl:199,b:['#0c1a2a','#04080e'],e:'#ffffff',t:'#ffffff',g:'#8fe8ff',sh:2,orn:'tac',d:'En nadir çerçeve: beyaz-gök ışık ve taç.'}};
const NP_IDS=Object.keys(NP_FR).filter(k=>k!=='std');
// ---- Market ürünleri
try{MK_COL.cerceve='#ffd36a';if(!MK_CAT.some(c=>c[0]==='cerceve'))MK_CAT.splice(1,0,['cerceve','İsim Çerçeveleri']);
  for(const k of NP_IDS){const f=NP_FR[k];if(!MK.some(m=>m.id==='cf_'+k))MK.push({id:'cf_'+k,c:'cerceve',n:f.n,tl:f.tl,cf:k,d:f.d+' Adının etrafındaki plaka bu çerçeveyle görünür; diğer oyuncular da görür.',hot:k==='altin'||k==='ejder'?1:0});}}catch(e){}
{const mka=mkArt;mkArt=function(m){if(!m||!m.cf)return mka.apply(this,arguments);const key='cfart_'+m.cf;if(MKA.has(key))return MKA.get(key);
  const c=document.createElement('canvas');c.width=480;c.height=270;const g=c.getContext('2d');const f=NP_FR[m.cf];
  const bg=g.createRadialGradient(240,135,10,240,135,300);bg.addColorStop(0,f.g?f.g+'44':'#ffffff22');bg.addColorStop(1,'#0a0806');g.fillStyle=bg;g.fillRect(0,0,480,270);
  g.save();g.translate(240,140);g.scale(2.6,2.6);npPlate(g,0,0,{lvl:75,name:'Tahalayer',clan:'Bozkurtlar',fr:m.cf,t:1.2});g.restore();
  const u=c.toDataURL();MKA.set(key,u);return u;};}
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
function npPlate(g,x,y,o){const f=NP_FR[o.fr]||NP_FR.std,t=o.t||0;g.save();
  g.font='700 13px "Alegreya Sans",sans-serif';const nw=Math.min(170,g.measureText(o.name).width);const bw=22,pad=9,w=bw+nw+pad*2+4,h=21,x0=Math.round(x-w/2),y0=Math.round(y-h);
  // gölge + zemin
  g.shadowColor='rgba(0,0,0,.6)';g.shadowBlur=6;g.shadowOffsetY=1;const gr=g.createLinearGradient(0,y0,0,y0+h);gr.addColorStop(0,f.b[0]+'e8');gr.addColorStop(1,f.b[1]+'f0');g.fillStyle=gr;npRR(g,x0,y0,w,h,h/2);g.fill();g.shadowColor='transparent';
  // kenar
  g.lineWidth=1.3;g.strokeStyle=f.e;npRR(g,x0+.5,y0+.5,w-1,h-1,h/2);g.stroke();
  g.lineWidth=1;g.strokeStyle='rgba(255,255,255,.08)';npRR(g,x0+2,y0+2,w-4,h-4,h/2-2);g.stroke();
  // ışıltı: kenarda dolaşan parlak nokta
  if(f.sh){const per=2*(w+h),pos=((t*(f.sh>1?120:70))%per);let px,py;if(pos<w){px=x0+pos;py=y0;}else if(pos<w+h){px=x0+w;py=y0+pos-w;}else if(pos<2*w+h){px=x0+w-(pos-w-h);py=y0+h;}else{px=x0;py=y0+h-(pos-2*w-h);}
    const sg=g.createRadialGradient(px,py,0,px,py,f.sh>1?14:10);sg.addColorStop(0,'#ffffffcc');sg.addColorStop(.3,f.g+'aa');sg.addColorStop(1,f.g+'00');g.globalCompositeOperation='lighter';g.fillStyle=sg;g.fillRect(px-16,py-16,32,32);g.globalCompositeOperation='source-over';}
  if(f.sh>1){g.globalCompositeOperation='lighter';g.globalAlpha=.18+.1*Math.sin(t*6);g.strokeStyle=f.g;g.lineWidth=3;npRR(g,x0-1,y0-1,w+2,h+2,h/2+1);g.stroke();g.globalAlpha=1;g.globalCompositeOperation='source-over';}
  // süsler
  if(f.orn==='tac'||f.orn==='ejder'){g.fillStyle=f.e;const cx=x0+w/2;g.beginPath();g.moveTo(cx-9,y0+1);g.lineTo(cx-7,y0-6);g.lineTo(cx-3.5,y0-2.5);g.lineTo(cx,y0-8);g.lineTo(cx+3.5,y0-2.5);g.lineTo(cx+7,y0-6);g.lineTo(cx+9,y0+1);g.closePath();g.fill();g.strokeStyle='#000a';g.lineWidth=.8;g.stroke();}
  if(f.orn==='ejder'||f.orn==='kurt'){g.fillStyle=f.e;for(const s of [-1,1]){const ex=s<0?x0+2:x0+w-2;g.beginPath();g.moveTo(ex,y0+h*.3);g.quadraticCurveTo(ex+s*-0+s*10,y0-6,ex+s*14,y0-2);g.quadraticCurveTo(ex+s*8,y0+h*.2,ex+s*12,y0+h*.55);g.quadraticCurveTo(ex+s*4,y0+h*.5,ex,y0+h*.7);g.closePath();g.globalAlpha=.9;g.fill();g.globalAlpha=1;}}
  // seviye rozeti
  const cx=x0+bw/2+3,cy=y0+h/2;g.beginPath();for(let i=0;i<6;i++){const a=i*Math.PI/3+Math.PI/6;g.lineTo(cx+Math.cos(a)*11,cy+Math.sin(a)*11);}g.closePath();
  const bg2=g.createLinearGradient(0,cy-11,0,cy+11);bg2.addColorStop(0,f.e);bg2.addColorStop(1,f.b[1]);g.fillStyle=bg2;g.fill();g.lineWidth=1;g.strokeStyle='#000c';g.stroke();
  g.font='800 '+(o.lvl>=100?9:10.5)+'px "Alegreya Sans",sans-serif';g.textAlign='center';g.textBaseline='middle';g.lineWidth=2.5;g.strokeStyle='#000';g.strokeText(String(o.lvl),cx,cy+.5);g.fillStyle='#fff';g.fillText(String(o.lvl),cx,cy+.5);
  // ad
  g.font='700 13px "Alegreya Sans",sans-serif';g.textAlign='left';g.lineWidth=3;g.strokeStyle='rgba(0,0,0,.8)';const tx=x0+bw+pad-1;let nm=o.name;while(g.measureText(nm).width>nw&&nm.length>2)nm=nm.slice(0,-1);
  g.strokeText(nm,tx,cy+.5);g.fillStyle=o.nameCol||f.t;g.fillText(nm,tx,cy+.5);
  // klan
  if(o.clan){g.font='700 10.5px "Alegreya SC",serif';g.textAlign='center';const cw=g.measureText(o.clan).width;const ky=y0-(f.orn==='tac'||f.orn==='ejder'?15:8);
    g.fillStyle=o.clanCol||'#d9a548';g.lineWidth=2.5;g.strokeStyle='rgba(0,0,0,.85)';g.strokeText(o.clan,x0+w/2,ky);g.fillText(o.clan,x0+w/2,ky);
    for(const s of [-1,1]){const dx=x0+w/2+s*(cw/2+7);g.beginPath();g.moveTo(dx,ky-3);g.lineTo(dx+3,ky);g.lineTo(dx,ky+3);g.lineTo(dx-3,ky);g.closePath();g.fill();}}
  g.restore();return {top:y0-(o.clan?22:8)};}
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
