// ================= WP2 v10.19: yeni silah aileleri + boyalı silah simgeleri =================
// Yeni aileler: Pala (kıvrık Türk kılıcı, savaşçı/sura), Balta (savaşçı/sura), Teber (iki elli büyük balta, savaşçı),
// Büyük Hançer / Kama (ninja). Her birinin kendi 3B modeli var (kıvrık ağız, yalman, sakallı balta başı, çift ağızlı teber,
// hilal kama) ve seviye kademesine göre çelik tonu, kabza ve taş rengi değişir.
// Bütün silahların çanta simgeleri yeniden çizildi: çapraz duran, ışıltılı çelik, kademe renginde kabza taşı ve hale.
const W2_SETS={
  saber:{cls:['war','sura'],m:1.04,names:['Bozkır Palası','Yatağan','Kurt Palası','Gök Pala','Kızıl Yatağan','Tengri Palası','Kağan Palası'],lv:[3,10,18,28,38,50,62]},
  axe:{cls:['war','sura'],m:1.08,names:['Oduncu Baltası','Savaş Baltası','Kurt Baltası','Ay Baltası','Ejder Baltası','Tengri Baltası'],lv:[4,12,22,34,46,60]},
  gaxe:{cls:['war'],m:1.3,names:['Ağır Teber','Kasap Teberi','Dev Teber','Yıldırım Teberi','Volkan Teberi','Kıyamet Teberi'],lv:[8,16,26,38,50,64]},
  gdag:{cls:['nin'],m:.95,names:['Kara Kama','Bozkurt Hançeri','Gölge Kaması','Kan Hançeri','Ay Dişi Kama','Ölüm Pençesi'],lv:[6,14,24,36,48,62]}};
for(const sub in W2_SETS){const s=W2_SETS[sub];W_SETS[sub]=s;s.names.forEach((n,i)=>{const L=s.lv[i];defItem(sub+i,{name:n,type:'weapon',slot:'weapon',sub,cls:s.cls,lvl:L,tier:tierOfL(L),atk:[Math.round((10+L*2.6)*s.m),Math.round((15+L*3.3)*s.m)],price:priceFor(L)});});}
// zindan eşsizleri
defItem('u_fr_saber',{uq:1,dg:'frost',name:'Ayaz Palası',type:'weapon',slot:'weapon',sub:'saber',cls:['war','sura'],lvl:64,tier:7,atk:[214,262],price:priceFor(64)*3,fixed:[{k:'crit',v:8},{k:'mon',v:12}],d:'Buzul Mağarası\'nın derinliklerinde, donmuş bir kağanın elinde bulundu. Ağzında hiç erimeyen kırağı vardır.'});
defItem('u_fr_gdag',{uq:1,dg:'frost',name:'Kırağı Dişi',type:'weapon',slot:'weapon',sub:'gdag',cls:['nin'],lvl:64,tier:7,atk:[188,230],price:priceFor(64)*3,fixed:[{k:'crit',v:12},{k:'pen',v:6}],d:'Buz Azdahası\'nın kırılmış dişinden oyulmuş kama.'});
defItem('u_fi_gaxe',{uq:1,dg:'fire',name:'Kızıl Ejder Teberi',type:'weapon',slot:'weapon',sub:'gaxe',cls:['war'],lvl:72,tier:8,atk:[290,352],price:priceFor(72)*3,fixed:[{k:'boss',v:12},{k:'crit',v:6}],d:'Ateş Kalesi\'nin efendisinin teberi. Savruldukça közler saçar.'});
defItem('u_fi_axe',{uq:1,dg:'fire',name:'Kor Baltası',type:'weapon',slot:'weapon',sub:'axe',cls:['war','sura'],lvl:72,tier:8,atk:[262,318],price:priceFor(72)*3,fixed:[{k:'mon',v:14},{k:'pen',v:6}],d:'Lav ırmağında su verilmiş balta; kabzası hâlâ sıcaktır.'});
// ---- 3B modeller
function wp2Scale(g,k){for(const c of g.children){c.position.multiplyScalar(k);c.scale.multiplyScalar(k);}return g;}
function wp2Mats(tier,plus){const em=plus>=7?new THREE.Color(TIER_COL[tier]||'#fff').multiplyScalar((plus-6)*.14).getHex():0;
  return {steel:mat((typeof EQ_BLADE!=='undefined'&&EQ_BLADE[tier])||'#c6cad0',{metal:1,emissive:em}),edge:mat('#f2f5f8',{metal:1,emissive:em}),gold:mat(tier>=5?'#e8c063':'#b88a3a',{metal:1}),
    lea:mat('#4a2e1a'),wood:mat('#9a6a3a'),dk:mat('#1a1410',{metal:1}),gem:mat(TIER_COL[tier]||'#e0384a',{emissive:new THREE.Color(TIER_COL[tier]||'#e0384a').multiplyScalar(.35).getHex()})};}
function wp2Grip(g,M,len){mesh(TP(.026,.03,10),M.lea,1,len,1,0,-.08-len/2+.13,0,g);for(let k=0;k<4;k++)mesh(TP(.031,.031,10),M.gold,1,.01,1,0,.03-k*len/4.5,0,g,false);}
function wp2Saber(tier,plus){const g=new THREE.Group(),tip=new THREE.Object3D(),base=new THREE.Object3D();g.add(tip,base);g.userData={tip,base};const M=wp2Mats(tier,plus);
  wp2Grip(g,M,.26);const pm=mesh(USPH,M.gold,.04,.03,.035,.02,-.235,0,g);pm.rotation.z=-.5;mesh(USPH,M.gem,.018,.018,.018,.04,-.245,0,g,false);
  mesh(UBOX,M.gold,.05,.04,.22,0,.08,0,g);for(const z of [-1,1])mesh(USPH,M.gold,.03,.03,.03,0,.08,z*.11,g,false);mesh(USPH,M.gem,.02,.02,.02,.026,.08,0,g,false);
  mesh2(wpExtrude('sab'+tier,[[-.042,.1],[-.04,.42],[-.02,.72],[.03,.95],[.11,1.08],[.1,.98],[.08,.86],[.085,.78],[.07,.6],[.05,.35],[.044,.1]],.02),M.steel,g);
  mesh2(wpExtrude('sabE',[[.044,.12],[.052,.36],[.072,.6],[.088,.78],[.084,.86],[.1,.98],[.105,1.05],[.09,.97],[.07,.86],[.072,.78],[.058,.6],[.04,.36],[.034,.12]],.024),M.edge,g);
  mesh2(wpExtrude('sabF',[[-.022,.16],[-.02,.6],[-.012,.64],[-.008,.16]],.026),M.dk,g);
  if(plus>=9)glowSprite(TIER_COL[tier]||'#fff',.8,g,.4).position.set(0,.6,.04);tip.position.set(0,1.06,-.08);base.position.set(0,.2,0);return g;}
function wp2Axe(tier,plus,big){const g=new THREE.Group(),tip=new THREE.Object3D(),base=new THREE.Object3D();g.add(tip,base);g.userData={tip,base};const M=wp2Mats(tier,plus);
  const H=big?1.5:1.05,top=big?1.08:.78;mesh(TP(.026,.032,8),M.wood,1,H,1,0,top-H/2,0,g);for(let k=0;k<(big?5:3);k++)mesh(TP(.034,.034,8),M.lea,1,.05,1,0,-.12+k*.07,0,g,false);
  mesh(TP(.04,.04,8),M.gold,1,.06,1,0,top-.22,0,g);mesh(UCONE,M.steel,.035,.12,.035,0,top+.05,0,g);
  const head=(sgn,k)=>{const s=sgn;const pts=[[0,top-.32],[.05*s,top-.3],[.17*s,top-.38],[.26*s,top-.32,.3*s,top-.16],[.31*s,top],[.27*s,top+.12,.2*s,top+.1],[.08*s,top-.02],[0,top-.04]];
    const m1=mesh2(wpExtrude('axh'+k+(big?'b':'')+s,pts.map(p=>p.length===4?[p[0]*(big?1.25:1),p[1],p[2]*(big?1.25:1),p[3]]:[p[0]*(big?1.25:1),p[1]]),.03),M.steel,g);
    const ed=[[.27*s,top-.3],[.3*s,top-.16],[.31*s,top],[.29*s,top+.1],[.275*s,top+.08],[.29*s,top],[.28*s,top-.16],[.255*s,top-.28]].map(p=>[p[0]*(big?1.25:1),p[1]]);mesh2(wpExtrude('axe'+k+(big?'b':'')+s,ed,.034),M.edge,g);};
  head(1,0);if(big)head(-1,1);else{const sp=mesh(UCONE,M.steel,.03,.14,.03,0,top-.16,.08,g);sp.rotation.x=Math.PI/2;}
  mesh(USPH,M.gem,.024,.024,.024,.035,top-.16,0,g,false);if(plus>=9)glowSprite(TIER_COL[tier]||'#fff',.8,g,.4).position.set(0,top-.1,-.15);
  tip.position.set(0,top+.05,-(big?.38:.3));base.position.set(0,top-.35,0);return g;}
function wp2GDag(tier,plus){const g=new THREE.Group(),tip=new THREE.Object3D(),base=new THREE.Object3D();g.add(tip,base);g.userData={tip,base};const M=wp2Mats(tier,plus);
  wp2Grip(g,M,.2);mesh(USPH,M.gold,.035,.035,.035,0,-.2,0,g);mesh(USPH,M.gem,.02,.02,.02,.03,-.2,0,g,false);
  const gu=new THREE.Mesh(gk('gdgu',()=>new THREE.TorusGeometry(.07,.016,6,16,Math.PI)),M.gold);gu.rotation.set(Math.PI,Math.PI/2,0);gu.position.y=.07;gu.scale.set(1,.6,1);g.add(gu);
  mesh2(wpExtrude('gdb'+tier,[[-.04,.08],[-.045,.28],[-.03,.48],[.01,.66],[.07,.76],[.05,.62],[.055,.46],[.05,.26],[.04,.08]],.02),M.steel,g);
  mesh2(wpExtrude('gdbE',[[.04,.1],[.05,.28],[.058,.46],[.054,.62],[.072,.74],[.064,.76],[.04,.62],[.042,.46],[.036,.28],[.03,.1]],.024),M.edge,g);
  mesh2(wpExtrude('gdbF',[[-.016,.12],[-.012,.5],[0,.52],[.002,.12]],.026),M.gem,g);
  tip.position.set(0,.74,-.06);base.position.set(0,.16,0);return g;}
{const bw=buildWeapon3;buildWeapon3=function(sub,tier,plus){try{if(sub==='saber')return wp2Scale(wp2Saber(tier|0,plus||0),1.08);if(sub==='axe')return wp2Scale(wp2Axe(tier|0,plus||0,false),1.4);if(sub==='gaxe')return wp2Scale(wp2Axe(tier|0,plus||0,true),1.22);if(sub==='gdag')return wp2Scale(wp2GDag(tier|0,plus||0),1.2);}catch(e){console.warn('wp2',e);}return bw(sub,tier,plus);};}
// ---- boyalı simgeler (64 birim, çapraz)
function wp2Steel(g,x0,x1,tier){const b=(typeof EQ_BLADE!=='undefined'&&EQ_BLADE[tier])||'#c6cad0';return ic2Lin(g,x0,0,x1,0,[[0,ic2Shade(b,-.45)],[.42,ic2Shade(b,.35)],[.55,'#ffffff'],[.7,ic2Shade(b,.1)],[1,ic2Shade(b,-.5)]]);}
function wp2Hilt(g,y,w,tier,big){const gc=tier>=5?'#e8c063':'#b88a3a';g.fillStyle=ic2Lin(g,0,y-3,0,y+3,[[0,ic2Shade(gc,.4)],[.5,gc],[1,ic2Shade(gc,-.45)]]);g.beginPath();g.roundRect(32-w/2,y-2.6,w,5.2,2.6);g.fill();ic2Ink(g,1.2);
  g.fillStyle=TIER_COL[tier]||'#e0384a';g.beginPath();g.arc(32,y,2.4,0,TAU);g.fill();ic2Ink(g,.9);g.fillStyle='rgba(255,255,255,.75)';g.beginPath();g.arc(31.3,y-.8,.8,0,TAU);g.fill();
  const gl=big?14:11;g.fillStyle=ic2Lin(g,29,0,35,0,[[0,'#1e120a'],[.5,'#5a3a22'],[1,'#1e120a']]);g.beginPath();g.roundRect(29.6,y+2.6,4.8,gl,1.5);g.fill();ic2Ink(g,1);
  g.strokeStyle='rgba(200,160,90,.7)';g.lineWidth=.8;for(let k=0;k<gl/2.6;k++){g.beginPath();g.moveTo(29.8,y+4+k*2.6);g.lineTo(34.2,y+5.4+k*2.6);g.stroke();}
  g.fillStyle=ic2Lin(g,0,y+gl+2,0,y+gl+8,[[0,ic2Shade(gc,.4)],[1,ic2Shade(gc,-.4)]]);g.beginPath();g.arc(32,y+gl+5,3.3,0,TAU);g.fill();ic2Ink(g,1);}
function wp2Icon(g,d,plus){const tier=d.tier|0,sub=d.sub,tc=TIER_COL[tier]||'#fff';ic2Halo(g,tc,plus>=7?.6:.32);g.save();g.translate(32,32);g.rotate(Math.PI/4);g.translate(-32,-32);
  const blade=(path,x0,x1)=>{g.fillStyle=wp2Steel(g,x0,x1,tier);g.beginPath();path();g.closePath();g.fill();ic2Ink(g,1.3);};
  if(sub==='fan'){g.restore();g.save();const pc=tc;g.translate(32,52);for(let k=0;k<=8;k++){const a=-2.45+k*(1.75/8);g.strokeStyle='#3a2414';g.lineWidth=2;g.beginPath();g.moveTo(0,0);g.lineTo(Math.cos(a)*38,Math.sin(a)*38);g.stroke();}
    g.fillStyle=ic2Lin(g,-30,-30,30,-10,[[0,ic2Shade(pc,-.3)],[.5,ic2Shade(pc,.45)],[1,ic2Shade(pc,-.2)]]);g.beginPath();g.arc(0,0,38,-2.45,-.7);g.arc(0,0,14,-.7,-2.45,true);g.closePath();g.fill();ic2Ink(g,1.3);
    g.strokeStyle='rgba(40,20,10,.35)';g.lineWidth=.8;for(let k=1;k<8;k++){const a=-2.45+k*(1.75/8);g.beginPath();g.moveTo(Math.cos(a)*14,Math.sin(a)*14);g.lineTo(Math.cos(a)*38,Math.sin(a)*38);g.stroke();}
    g.strokeStyle='rgba(255,255,255,.55)';g.lineWidth=1.4;g.beginPath();g.arc(0,0,31,-2.3,-.85);g.stroke();g.fillStyle='#e8c063';g.beginPath();g.arc(0,0,3.4,0,TAU);g.fill();ic2Ink(g,1);g.restore();return;}
  if(sub==='axe'||sub==='gaxe'){const big=sub==='gaxe';g.fillStyle=ic2Lin(g,29,0,35,0,[[0,'#2a1a0e'],[.5,'#8a5a32'],[1,'#2a1a0e']]);g.beginPath();g.roundRect(29.8,big?4:12,4.4,big?56:48,2);g.fill();ic2Ink(g,1.1);
    g.strokeStyle='rgba(210,170,100,.7)';g.lineWidth=.8;for(let k=0;k<4;k++){g.beginPath();g.moveTo(30,48+k*2.6);g.lineTo(34,49.4+k*2.6);g.stroke();}
    const hd=s=>blade(()=>{g.moveTo(32,big?10:16);g.lineTo(32+s*6,big?9:15);g.quadraticCurveTo(32+s*20,big?2:8,32+s*(big?23:20),big?6:12);g.quadraticCurveTo(32+s*(big?27:24),big?17:22,32+s*(big?23:20),big?29:32);g.quadraticCurveTo(32+s*18,big?24:28,32+s*6,big?23:27);g.lineTo(32,big?24:28);},32-s*2,32+s*24);
    hd(-1);if(big)hd(1);else{g.fillStyle=wp2Steel(g,32,42,tier);g.beginPath();g.moveTo(34,18);g.lineTo(43,21);g.lineTo(34,24);g.closePath();g.fill();ic2Ink(g,1);}
    g.strokeStyle='rgba(255,255,255,.85)';g.lineWidth=1.3;g.beginPath();g.moveTo(32-(big?22:19),big?8:14);g.quadraticCurveTo(32-(big?25.5:22.5),big?17:22,32-(big?22:19),big?27:30);g.stroke();
    g.fillStyle=tc;g.beginPath();g.arc(32,big?16:21,2.2,0,TAU);g.fill();ic2Ink(g,.8);g.restore();return;}
  if(sub==='saber'){blade(()=>{g.moveTo(29.5,40);g.lineTo(29.6,22);g.quadraticCurveTo(30,10,36,3);g.lineTo(37.5,7);g.quadraticCurveTo(36.4,10,36.8,13);g.quadraticCurveTo(35,24,34.6,40);},29,38);
    g.strokeStyle='rgba(255,255,255,.85)';g.lineWidth=1;g.beginPath();g.moveTo(34,38);g.quadraticCurveTo(34.4,24,36,12);g.stroke();g.strokeStyle='rgba(30,20,10,.45)';g.beginPath();g.moveTo(31,38);g.quadraticCurveTo(31,22,34,9);g.stroke();wp2Hilt(g,41,16,tier);g.restore();return;}
  if(sub==='gdag'){blade(()=>{g.moveTo(28.5,38);g.quadraticCurveTo(27,24,31,14);g.quadraticCurveTo(35,8,40,6);g.quadraticCurveTo(37,13,36.5,20);g.quadraticCurveTo(36,30,35.5,38);},28,40);
    g.fillStyle=tc;g.beginPath();g.moveTo(31.2,36);g.quadraticCurveTo(30.5,24,33,16);g.lineTo(33.6,17);g.quadraticCurveTo(32.2,26,32.8,36);g.closePath();g.fill();wp2Hilt(g,40,18,tier);g.restore();return;}
  if(sub==='dagger'){blade(()=>{g.moveTo(29.6,40);g.lineTo(29.8,22);g.quadraticCurveTo(31,14,33,10);g.quadraticCurveTo(35.5,16,34.4,22);g.lineTo(34.4,40);},29,35);
    g.strokeStyle='rgba(255,255,255,.8)';g.lineWidth=.9;g.beginPath();g.moveTo(33.6,38);g.lineTo(33.4,20);g.stroke();wp2Hilt(g,41,13,tier);g.restore();return;}
  const big=sub==='big',moon=sub==='moon',poi=sub==='poison';
  if(moon){blade(()=>{g.moveTo(28,40);g.lineTo(27.5,16);g.quadraticCurveTo(29,6,33,3);g.quadraticCurveTo(41,12,39,28);g.quadraticCurveTo(37,36,36,40);},27,40);g.fillStyle='#1a0a10';g.beginPath();g.arc(31,30,2.6,0,TAU);g.fill();}
  else if(poi){blade(()=>{g.moveTo(29.4,40);g.lineTo(29.4,12);g.lineTo(32,3);g.lineTo(34.6,12);for(let k=0;k<7;k++){g.lineTo(36.6,15+k*3.6);g.lineTo(34.6,17+k*3.6);}g.lineTo(34.6,40);},29,37);g.strokeStyle='#5aff6a';g.lineWidth=1.4;g.beginPath();g.moveTo(32,38);g.lineTo(32,10);g.stroke();}
  else{const w=big?5.4:3.2,top=big?4:6;blade(()=>{g.moveTo(32-w,40);g.lineTo(32-w,top+7);g.lineTo(32,top);g.lineTo(32+w,top+7);g.lineTo(32+w,40);},32-w,32+w);
    g.strokeStyle='rgba(30,20,10,.5)';g.lineWidth=big?1.6:1.1;g.beginPath();g.moveTo(32,38);g.lineTo(32,top+8);g.stroke();g.strokeStyle='rgba(255,255,255,.85)';g.lineWidth=.9;g.beginPath();g.moveTo(32+w-1,38);g.lineTo(32+w-1,top+7);g.stroke();}
  wp2Hilt(g,41,big?22:moon?20:16,tier,big);g.restore();
  if(plus>=7){g.save();g.globalCompositeOperation='lighter';const gr=g.createRadialGradient(40,20,1,40,20,26);gr.addColorStop(0,hexA(tc,.5));gr.addColorStop(1,hexA(tc,0));g.fillStyle=gr;g.fillRect(0,0,64,64);g.restore();}}
{const d0=ic2Draw;ic2Draw=function(g,d){if(d&&d.type==='weapon'&&CFG.wicons!==false){try{wp2Icon(g,d,d._plus||0);return true;}catch(e){console.warn('wp2 ic',e);}}return d0(g,d);};}
{const di=drawIcon;drawIcon=function(g,d,plus){if(d&&d.type==='weapon'){d._plus=plus||0;}return di(g,d,plus);};}
