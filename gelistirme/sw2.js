// ================= WEAPONS v3 (9.6.0): every weapon tier has its own blade shape, not just a new colour =================
// tier 1 ringed pommel · 2 crescent hook · 3 serrated spine · 4 flamberge waves · 5 gem-inlaid winged guard
// 6 dragon-wing guard + spines · 7 sun-disc guard · 8 ice-shard edges
{const bw0=buildWeapon3;buildWeapon3=function(sub,tier,plus){const g=bw0(sub,tier,plus);if(sub==='fan'){try{swFan(g,tier);}catch(e){}return g;}
  try{const L=sub==='big'?1.18:sub==='dagger'?.52:1.0,w=sub==='big'?.2:sub==='dagger'?.085:.092,hl=sub==='big'?.34:sub==='dagger'?.16:.25,by=.07;const col=TIER_COL[tier]||'#c0c6cc';
    const bl=mat(col,{metal:1}),dk=mat(shade(col,-.35),{metal:1}),gd=mat(tier>=4?'#e8c063':'#c9a24f',{metal:1});const ed=sub==='dagger'?1:1;void ed;
    const at=(f)=>by+L*f;
    if(tier>=1){const r=new THREE.Mesh(gk('swring',()=>new THREE.TorusGeometry(1,.28,8,18)),gd);r.scale.setScalar(.03);r.position.set(0,.02-hl-.035,0);r.rotation.y=Math.PI/2;g.add(r);}
    if(tier===2){const h=new THREE.Mesh(gk('swhook',()=>new THREE.TorusGeometry(1,.16,6,16,Math.PI*.9)),bl);h.scale.setScalar(w*.9);h.position.set(0,at(.72),-w*.55);h.rotation.y=Math.PI/2;h.rotation.x=.4;g.add(h);
      const m=new THREE.Mesh(gk('swmoon',()=>new THREE.TorusGeometry(1,.22,6,16,Math.PI*1.3)),gd);m.scale.setScalar(w*.55);m.position.set(0,.09,0);m.rotation.y=Math.PI/2;m.rotation.x=-Math.PI*.15;g.add(m);}
    if(tier===3)for(let k=0;k<6;k++){const c=mesh(UCONE,bl,.012,w*.5,.03,0,at(.18+k*.11),-w*.58,g,false);c.rotation.x=-Math.PI/2-.55;}
    if(tier===4)for(const s of [-1,1])for(let k=0;k<5;k++){const e=mesh(USPH,bl,.011,L*.055,w*.16,0,at(.15+k*.14),s*w*.5,g,false);e.rotation.x=s*.25;}
    if(tier===5){for(let k=0;k<3;k++){const c=new THREE.Mesh(gk('oct',()=>new THREE.OctahedronGeometry(1,0)),mat('#2fe0a0',{emissive:0x0a5a3a}));c.scale.set(.018,.03,.018);c.position.set(.02,at(.22+k*.18),0);g.add(c);}
      for(const s of [-1,1]){const wg=mesh(UCONE,gd,.03,.2,.03,0,.12,s*w*1.4,g);wg.rotation.x=s*(-.6);}}
    if(tier===6){for(const s of [-1,1]){const sh=new THREE.Shape();sh.moveTo(0,0);sh.quadraticCurveTo(.12,.02,.2,.14);sh.lineTo(.15,.1);sh.lineTo(.13,.16);sh.lineTo(.09,.09);sh.lineTo(.06,.13);sh.quadraticCurveTo(.03,.05,0,.04);
        const wing=new THREE.Mesh(gk('swwing',()=>new THREE.ExtrudeGeometry(sh,{depth:.012,bevelEnabled:false})),mat('#8a1a14',{metal:1}));wing.position.set(-.006,.05,s*w*.6);wing.rotation.y=s>0?-Math.PI/2:Math.PI/2;g.add(wing);}
      for(let k=0;k<5;k++){const c=mesh(UCONE,dk,.014,.06,.014,0,at(.12+k*.12),-w*.6,g,false);c.rotation.x=-Math.PI/2-.8;}
      const gm=mesh(USPH,mat('#ff3a2a',{emissive:0x7a0a04}),.03,.03,.03,.035,.06,0,g,false);void gm;}
    if(tier===7){const d=new THREE.Mesh(gk('swsun',()=>new THREE.TorusGeometry(1,.12,8,28)),mat('#ffd56b',{metal:1,emissive:0x5a3a08}));d.scale.setScalar(w*1.15);d.position.set(0,.09,0);d.rotation.y=Math.PI/2;g.add(d);
      for(let k=0;k<10;k++){const a=k*TAU/10;const r=mesh(UCONE,gd,.012,.07,.012,0,.09+Math.sin(a)*w*1.55,Math.cos(a)*w*1.55,g,false);r.rotation.x=-a+Math.PI/2;}}
    if(tier>=8){const ice=mat('#bff4ff',{emissive:0x2a7a9a,transparent:true,opacity:.85});for(const s of [-1,1])for(let k=0;k<4;k++){const c=new THREE.Mesh(gk('oct',()=>new THREE.OctahedronGeometry(1,0)),ice);c.scale.set(.012,.07+k*.01,.03);c.position.set(0,at(.2+k*.17),s*w*.62);c.rotation.x=s*.5;g.add(c);}}
  }catch(e){console.warn('sw2',e);}return g;};}
function swFan(g,tier){if(tier<2)return;const gd=mat(tier>=4?'#e8c063':'#c9a24f',{metal:1});
  const tas=mesh(USPH,mat(tier>=6?'#7fe6ff':'#e0384a',{emissive:tier>=6?0x205070:0x601010}),.03,.03,.03,0,-.12,0,g,false);void tas;
  const cord=mesh(UCYL,mat('#c0302a'),.006,.14,.006,0,-.18,0,g,false);void cord;
  if(tier>=4)for(let k=0;k<5;k++){const a=k*Math.PI/4;const o=mesh(USPH,gd,.016,.016,.016,.01,.05+Math.sin(a)*.47,-Math.cos(a)*.47,g,false);void o;}
  if(tier>=7){const r=new THREE.Mesh(gk('fanH',()=>new THREE.TorusGeometry(.5,.012,6,24,Math.PI)),mat('#ffd56b',{metal:1,emissive:0x5a3a08}));r.rotation.y=Math.PI/2;r.rotation.z=0;r.position.set(.012,.05,0);g.add(r);}}
