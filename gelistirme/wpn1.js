// ================= LEGENDARY SWORDS (10.1.0): Dolunay Kılıcı and Zehirli Kılıç =================
// Own procedural models in the Metin2 spirit: a broad crescent blade with a bordo-gold hilt, and a serrated poison blade with a
// glowing green edge. Both are 'sword'-class weapons (any code that is not big/dagger/fan treats them as swords).
function wpShape(pts){const s=new THREE.Shape();s.moveTo(pts[0][0],pts[0][1]);for(let i=1;i<pts.length;i++){const p=pts[i];if(p.length===4)s.quadraticCurveTo(p[0],p[1],p[2],p[3]);else s.lineTo(p[0],p[1]);}s.closePath();return s;}
function wpExtrude(key,pts,depth){return gk(key,()=>{const g=new THREE.ExtrudeGeometry(wpShape(pts),{depth,bevelEnabled:true,bevelThickness:depth*.35,bevelSize:.006,bevelSegments:1,curveSegments:10});g.translate(0,0,-depth/2);g.rotateY(Math.PI/2);g.computeVertexNormals();return g;});}
function buildMoonSword(plus){const g=new THREE.Group(),tip=new THREE.Object3D(),base=new THREE.Object3D();g.add(tip);g.add(base);g.userData={tip,base};
  const em=plus>=7?new THREE.Color('#d8e4ff').multiplyScalar((plus-6)*.18).getHex():0;
  const steel=mat('#d9dee4',{metal:1,emissive:em}),edge=mat('#f4f7fa',{metal:1,emissive:em}),bord=mat('#6a1420',{r:.5}),bord2=mat('#4a0c14'),gold=mat('#d8b35a',{metal:1}),gem=mat('#ff4050',{emissive:0x701018});
  // grip, rings and pommel
  mesh(TP(.027,.031,10),bord2,1,.25,1,0,-.085,0,g);for(let k=0;k<4;k++)mesh(TP(.033,.033,10),gold,1,.012,1,0,.02-k*.06,0,g,false);
  mesh(USPH,gold,.04,.034,.04,0,-.225,0,g);mesh(USPH,gem,.022,.022,.022,0,-.25,0,g,false);
  // crescent-moon guard (horns up) with a red gem
  const gu=new THREE.Mesh(gk('mgard',()=>new THREE.TorusGeometry(.1,.022,8,24,Math.PI)),gold);gu.rotation.set(Math.PI,Math.PI/2,0);gu.position.y=.12;gu.scale.set(1,.75,1);g.add(gu);
  mesh(UBOX,bord,.05,.05,.12,0,.06,0,g);mesh(USPH,gem,.026,.026,.026,.03,.065,0,g,false);
  // broad blade: straight back, bellied crescent edge sweeping to a hooked tip, cut by a small moon near the guard
  const B=wpExtrude('mblade',[[-.05,.07],[-.055,.55],[-.045,.86],[-.01,1.08],[.06,.98,.12,.82],[.15,.6,.11,.36],[.085,.18,.06,.07]],.022);
  const bm=new THREE.Mesh(B,steel);bm.castShadow=true;g.add(bm);
  const E=wpExtrude('medge',[[.06,.1],[.095,.2,.125,.38],[.155,.6,.12,.82],[.075,.97,.0,1.06],[.035,.95,.08,.8],[.115,.6,.098,.38],[.072,.2,.045,.1]],.026);mesh2(E,edge,g);
  const F=wpExtrude('mfull',[[-.03,.2],[-.034,.8],[-.02,.84],[-.016,.2]],.03);mesh2(F,bord,g);
  const mc=new THREE.Mesh(gk('mcut',()=>new THREE.TorusGeometry(.045,.012,6,16,Math.PI*1.4)),gold);mc.rotation.y=Math.PI/2;mc.position.set(0,.3,.04);mc.rotation.x=.6;g.add(mc);
  const mo=new THREE.Mesh(gk('mdisc',()=>new THREE.CircleGeometry(.04,16)),mat('#1a0a10',{side:THREE.DoubleSide}));mo.rotation.y=Math.PI/2;mo.position.set(0,.3,.04);g.add(mo);
  if(plus>=9)glowSprite('#cfe0ff',.9,g,.45).position.set(0,.55,.04);
  tip.position.set(0,1.06,-.005);base.position.set(0,.22,0);return g;}
function mesh2(geo,m,g){const o=new THREE.Mesh(geo,m);o.castShadow=true;g.add(o);return o;}
function buildPoisonSword(plus){const g=new THREE.Group(),tip=new THREE.Object3D(),base=new THREE.Object3D();g.add(tip);g.add(base);g.userData={tip,base};
  const dark=mat('#2a3a30',{metal:1,emissive:plus>=7?0x0a3a12:0}),dk2=mat('#141c18',{metal:1}),vein=mat('#5aff6a',{emissive:0x2ac83a}),bone=mat('#d8ccb0'),lea=mat('#1c2a16');
  mesh(TP(.026,.03,10),lea,1,.26,1,0,-.09,0,g);for(let k=0;k<3;k++)mesh(TP(.032,.032,10),dk2,1,.014,1,0,.0-k*.07,0,g,false);
  mesh(USPH,bone,.042,.04,.04,0,-.235,0,g);for(const z of [-1,1])mesh(USPH,vein,.01,.01,.01,.03,-.23,z*.015,g,false);
  // fanged guard: two curved prongs swept toward the blade
  for(const z of [-1,1]){const p=mesh(UCONE,dk2,.03,.17,.03,0,.12,z*.1,g);p.rotation.x=-z*.9;}mesh(UBOX,dk2,.055,.055,.15,0,.06,0,g);mesh(USPH,vein,.024,.024,.024,.03,.06,0,g,false);
  // serrated blade: smooth back, saw-toothed cutting edge, needle tip
  const pts=[[-.045,.07],[-.05,.7],[-.032,.95],[0,1.1]];for(let k=8;k>=0;k--){const y=.12+k*.105;pts.push([.065,y+.07]);pts.push([.04,y]);}pts.push([.045,.07]);
  const bm=mesh2(wpExtrude('pblade',pts,.02),dark,g);
  mesh2(wpExtrude('pvein',[[-.012,.12],[-.016,.86],[0,.98],[.014,.86],[.01,.12]],.026),vein,g);
  for(let k=0;k<3;k++){const d=mesh(USPH,vein,.012,.02,.012,.0,.2+k*.25,.07,g,false);d.userData.drip=k;}
  {const gs=glowSprite('#5aff6a',.55,g,.28);gs.position.set(0,.55,0);gs.scale.set(.32,1.1,1);}
  tip.position.set(0,1.1,0);base.position.set(0,.22,0);return g;}
{const bw1=buildWeapon3;buildWeapon3=function(sub,tier,plus){if(sub==='moon')return buildMoonSword(plus||0);if(sub==='poison')return buildPoisonSword(plus||0);return bw1(sub,tier,plus);};}
// items
defItem('u_moon_sword',Object.assign({uq:1,price:priceFor(30)*3},{name:'Dolunay Kılıcı',type:'weapon',slot:'weapon',sub:'moon',cls:['war','sura'],lvl:30,tier:5,atk:[104,132],fixed:[{k:'crit',v:6},{k:'mon',v:10}],d:'Ay ışığında dövülmüş geniş hilal kılıç. Savaşçı ve suraların efsanesi.'}));
defItem('u_poison_sword',Object.assign({uq:1,price:priceFor(36)*3},{name:'Zehirli Kılıç',type:'weapon',slot:'weapon',sub:'poison',cls:['war','sura','nin'],lvl:36,tier:6,atk:[122,150],fixed:[{k:'pen',v:7},{k:'steal',v:3}],poison:1,d:'Tırtıklı ağzından zehir damlar. Vurduğu düşman zehirlenir.'}));
// drops: rare from level-matched monsters, likelier from elites, metin stones and bosses
{const rl1=rollLoot;rollLoot=function(m){const out=rl1(m);try{if(!m.ore){const L=m.lvl,el=m.elite,dm=1+(S.dropB||0);
  const ch=(l0,l1)=>L<l0||L>l1?0:(m.boss?.045:m.metin?.012:el?.0045:.0003)*dm;
  if(Math.random()<ch(27,48))out.push({item:genUnique('u_moon_sword')});if(Math.random()<ch(33,58))out.push({item:genUnique('u_poison_sword')});}}catch(e){}return out;};}
// poison: the Zehirli Kılıç leaves a damage-over-time on what it cuts
{const hm1=hurtMob;hurtMob=function(m,d,crit,pen,o){hm1(m,d,crit,pen,o);try{const w=P.eq&&P.eq.weapon;if(w&&ITEMS[w.id].poison&&!m.dead&&!m.metin&&m.dots&&!(o&&o.silent)&&Math.random()<.3&&!m.dots.some(x=>x.poi)){m.dots.push({t:3,acc:0,pow:Math.max(2,Math.round(d*.3)),poi:1});ftext(m.x,m.y-m.size*2,'ZEHİR','#5aff6a',11);}}catch(e){}};}
