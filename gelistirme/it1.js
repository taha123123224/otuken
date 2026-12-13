// ================= ITEMS v3 (9.4.0): 3D-rendered item icons, rarity tiers, item power, compare, lock, quick-sell =================
// Icons: weapons are the game's own 3D weapon models; armour, jewellery, potions, books and scrolls are small PBR models built here;
// purses and chests come from Quaternius Fantasy Props MegaKit (CC0). Everything is rendered once into a 2D canvas and cached.
const ICO3={ok:null,r:null,sc:null,cam:null,env:null,mc:new Map(),tmp:[]};
function ico3Init(){if(ICO3.ok!==null)return ICO3.ok;
  try{const c=document.createElement('canvas');c.width=c.height=160;const r=new THREE.WebGLRenderer({canvas:c,alpha:true,antialias:true,preserveDrawingBuffer:true,powerPreference:'low-power'});
    r.setPixelRatio(1);r.setSize(160,160,false);r.outputColorSpace=THREE.SRGBColorSpace;r.setClearColor(0x000000,0);if(THREE.ACESFilmicToneMapping){r.toneMapping=THREE.ACESFilmicToneMapping;r.toneMappingExposure=1.15;}
    const sc=new THREE.Scene();sc.add(new THREE.HemisphereLight(0xfff2dc,0x2a3040,1.1));const k=new THREE.DirectionalLight(0xffffff,2.4);k.position.set(2.5,3.5,4);sc.add(k);
    const rim=new THREE.DirectionalLight(0x9cc8ff,1.8);rim.position.set(-3,1.5,-2.5);sc.add(rim);const f=new THREE.DirectionalLight(0xffe0b0,.6);f.position.set(-2,-1,3);sc.add(f);
    const es=new THREE.Scene();const em=new THREE.ShaderMaterial({side:THREE.BackSide,depthWrite:false,vertexShader:'varying vec3 vD;void main(){vD=normalize(position);gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.0);}',
      fragmentShader:'varying vec3 vD;void main(){float y=vD.y;vec3 c=mix(vec3(.12,.11,.12),vec3(.95,.9,.82),smoothstep(-.2,.15,y));c=mix(c,vec3(.5,.66,.95),smoothstep(.15,.85,y));c+=vec3(3.,2.8,2.5)*pow(max(0.,dot(vD,normalize(vec3(.45,.65,.6)))),36.);c+=vec3(1.2,1.3,1.6)*pow(max(0.,dot(vD,normalize(vec3(-.7,.25,-.5)))),10.);gl_FragColor=vec4(c,1.);}'});
    es.add(new THREE.Mesh(new THREE.SphereGeometry(10,32,16),em));const pm=new THREE.PMREMGenerator(r);const env=pm.fromScene(es,.02).texture;pm.dispose();
    const cam=new THREE.OrthographicCamera(-1,1,1,-1,.1,50);cam.position.set(0,0,10);cam.lookAt(0,0,0);
    Object.assign(ICO3,{ok:true,r,sc,cam,env,cv:c});c.addEventListener('webglcontextlost',()=>{ICO3.ok=false;});}catch(e){console.warn('ico3',e);ICO3.ok=false;}return ICO3.ok;}
const IM=(col,o)=>{const m=new THREE.MeshStandardMaterial(Object.assign({color:col,roughness:.32,metalness:.85,envMap:ICO3.env,envMapIntensity:1.25},o||{}));ICO3.tmp.push(m);return m;};
const IG=g=>{ICO3.tmp.push(g);return g;};
const IMesh=(g,m,p)=>{const o=new THREE.Mesh(IG(g),m);if(p)p.add(o);return o;};
// 2D outline (64px icon space, y down) -> bevelled extrusion centred on the origin
function icoShape(pts){const s=new THREE.Shape();const P=(x,y)=>[(x-32)/30,-(y-32)/30];let first=true;
  for(const p of pts){if(p[0]==='q'){const [a,b]=P(p[1],p[2]),[c,d]=P(p[3],p[4]);s.quadraticCurveTo(a,b,c,d);}else{const [a,b]=P(p[0],p[1]);if(first){s.moveTo(a,b);first=false;}else s.lineTo(a,b);}}s.closePath();return s;}
function icoExtrude(pts,depth,bev){return new THREE.ExtrudeGeometry(icoShape(pts),{depth,bevelEnabled:true,bevelThickness:bev||.06,bevelSize:bev||.05,bevelSegments:3,curveSegments:16}).translate(0,0,-depth/2);}
function icoLathe(prof,seg){return new THREE.LatheGeometry(prof.map(([x,y])=>new THREE.Vector2(x,y)),seg||28);}
function icoSwapMats(o){o.traverse(m=>{if(!m.isMesh||!m.material)return;const sw=x=>{if(!x||!x.envMap||x.envMap===ICO3.env)return x;let c=ICO3.mc.get(x.uuid);if(!c){c=x.clone();c.envMap=ICO3.env;ICO3.mc.set(x.uuid,c);}return c;};
  m.material=Array.isArray(m.material)?m.material.map(sw):sw(m.material);});}
function icoKit(name,tint,s){if(!KOY.ready||!KOY.node[name])return null;const pre=koyPrefab(name);const g=new THREE.Group();
  for(const k in pre){const src=pre[k].m;const m=new THREE.MeshStandardMaterial({map:src.map,color:tint&&!/Cloth|Furniture/.test(k)?tint:0xffffff,roughness:.55,metalness:tint&&/Metal/.test(k)?.75:.05,envMap:ICO3.env,envMapIntensity:1});ICO3.tmp.push(m);
    const o=new THREE.Mesh(pre[k].g,m);g.add(o);}if(s)g.scale.setScalar(s);return g;}
let ICO_TMP=false;
function ico3Obj(d,plus){const t=d.tier||0,col=TIER_COL[t]||'#c0c6cc',dk=TIER_DARK[t]||'#555';const root=new THREE.Group();const em=plus>=7?new THREE.Color(col).multiplyScalar((plus-6)*.18):new THREE.Color(0);
  const metal=IM(col,{emissive:em}),metalDk=IM(dk,{roughness:.45}),gold=IM(t>=4?'#f0c860':'#c9a24f',{roughness:.28}),leather=IM('#5a3a22',{metalness:0,roughness:.75}),dark=IM('#22160e',{metalness:0,roughness:.8});
  const spin=(o,y,x)=>{o.rotation.y=y;o.rotation.x=x||0;root.add(o);};
  switch(d.type){
    case 'weapon':{if(typeof buildWeapon3!=='function')return null;const w=buildWeapon3(d.sub,d.tier,plus,d.id);icoSwapMats(w);const a=new THREE.Group(),b=new THREE.Group();
      const isWp3=!!(w.userData&&w.userData.wp3&&!w.userData.tk);
      b.add(w);w.scale.multiplyScalar(1);b.scale.set(isWp3?1.2:1.55,1,isWp3?1.2:1.55);b.rotation.y=isWp3?.34:(Math.PI/2-.42);a.add(b);a.rotation.z=d.sub==='fan'?-.32:-Math.PI/4;root.add(a);return root;}
    case 'equip':{const s=d.slot,g=new THREE.Group();
      if(s==='armor'){// Metin2-style plate: shaped cuirass, layered pauldrons, gorget, tassets and a belt
        const L=(pts,seg)=>new THREE.LatheGeometry(pts.map(([r,y])=>new THREE.Vector2(r,y)),seg||32);
        const cu=IMesh(L([[.36,-.62],[.4,-.52],[.44,-.32],[.5,-.08],[.53,.14],[.5,.3],[.42,.42],[.26,.5]]),metal,g);cu.scale.z=.62;
        const rid=IMesh(new THREE.BoxGeometry(.06,.92,.06),t>=2?gold:metalDk,g);rid.position.set(0,-.08,.32);
        for(const x of [-1,1]){const pc=IMesh(new THREE.SphereGeometry(.2,20,12),metal,g);pc.position.set(x*.2,.14,.2);pc.scale.set(1,.8,.5);}
        for(const [y,r] of [[-.36,.45],[-.48,.42]]){const b=IMesh(new THREE.TorusGeometry(r,.022,8,40),metalDk,g);b.rotation.x=Math.PI/2;b.position.y=y;b.scale.y=.62;}
        const gor=IMesh(new THREE.CylinderGeometry(.24,.34,.16,24,1,true),metalDk,g);gor.position.y=.5;gor.scale.z=.75;
        for(const x of [-1,1])for(let k=0;k<3;k++){const p=IMesh(new THREE.SphereGeometry(.3*(1-k*.12),22,12,0,Math.PI*2,0,Math.PI/2),k?metalDk:metal,g);p.position.set(x*(.58+k*.03),.38-k*.11,0);p.rotation.z=-x*.55;p.scale.set(1.1,.75,1);
          if(!k&&t>=2){const tr=IMesh(new THREE.TorusGeometry(.3,.025,8,32),gold,g);tr.position.copy(p.position);tr.rotation.set(Math.PI/2,0,-x*.55);tr.scale.set(1.1,1,1);}
          if(!k&&t>=4){const sp=IMesh(new THREE.ConeGeometry(.06,.3,10),gold,g);sp.position.set(x*.66,.6,0);sp.rotation.z=-x*.6;}}
        const belt=IMesh(new THREE.CylinderGeometry(.39,.39,.1,32),leather,g);belt.position.y=-.6;belt.scale.z=.64;const bk=IMesh(new THREE.BoxGeometry(.16,.14,.06),gold,g);bk.position.set(0,-.6,.27);
        for(const x of [-.22,0,.22]){const ts=IMesh(new THREE.BoxGeometry(.2,.34,.04),metal,g);ts.position.set(x,-.82,.25-Math.abs(x)*.25);ts.rotation.set(-.12,x*.9,0);const te=IMesh(new THREE.BoxGeometry(.2,.035,.05),metalDk,g);te.position.set(x,-.98,.27-Math.abs(x)*.25);te.rotation.y=x*.9;}
        if(t>=3){const gm=IMesh(new THREE.OctahedronGeometry(.08,0),IM(GEMS[t%GEMS.length],{metalness:.1,roughness:.1,emissive:new THREE.Color(GEMS[t%GEMS.length]).multiplyScalar(.35)}),g);gm.position.set(0,.3,.34);}
        spin(g,-.42,.14);}
      else if(s==='helmet'){// great helm: dome with a crest, cheek guards, nasal and (higher tiers) horns or wings
        const dome=IMesh(new THREE.SphereGeometry(.6,32,18,0,Math.PI*2,0,Math.PI*.55),metal,g);dome.position.y=-.1;dome.scale.y=1.12;
        const rim=IMesh(new THREE.TorusGeometry(.6,.06,10,40),metalDk,g);rim.rotation.x=Math.PI/2;rim.position.y=-.2;
        const back=IMesh(new THREE.CylinderGeometry(.6,.66,.34,32,1,true,Math.PI*.35,Math.PI*1.3),metal,g);back.position.y=-.38;
        const nose=IMesh(new THREE.BoxGeometry(.11,.46,.08),t>=2?gold:metalDk,g);nose.position.set(0,-.34,.62);
        for(const x of [-1,1]){const ch=IMesh(new THREE.BoxGeometry(.32,.42,.06),metal,g);ch.position.set(x*.42,-.42,.44);ch.rotation.y=x*.72;const eb=IMesh(new THREE.BoxGeometry(.36,.05,.06),metalDk,g);eb.position.set(x*.22,-.12,.58);eb.rotation.y=x*.35;}
        const crest=IMesh(new THREE.TorusGeometry(.66,.05,8,40,Math.PI),t>=2?gold:metalDk,g);crest.rotation.y=Math.PI/2;crest.position.y=-.1;crest.scale.y=1.1;
        if(t>=2&&t<5){const pl=IMesh(new THREE.ConeGeometry(.13,.6,12),IM(t>=4?'#e0384a':'#c9a24f',{metalness:t>=4?.1:.8,roughness:.5}),g);pl.position.set(0,.74,-.12);pl.rotation.x=-.5;}
        if(t>=3)for(const x of [-1,1]){const h=IMesh(new THREE.TorusGeometry(.32,.06,10,24,Math.PI*.6),t>=5?gold:IM('#e8dcc0',{metalness:.05,roughness:.5}),g);h.position.set(x*.62,.12,0);h.rotation.set(0,0,x>0?-.2:Math.PI+.2);
          const tip=IMesh(new THREE.ConeGeometry(.06,.22,10),t>=5?gold:IM('#e8dcc0',{metalness:.05,roughness:.5}),g);tip.position.set(x*.74,.42,0);tip.rotation.z=-x*.4;}
        if(t>=5){const gm=IMesh(new THREE.OctahedronGeometry(.1,0),IM(GEMS[t%GEMS.length],{metalness:.1,roughness:.1,emissive:new THREE.Color(GEMS[t%GEMS.length]).multiplyScalar(.4)}),g);gm.position.set(0,.18,.62);}
        spin(g,-.5,.22);}
      else if(s==='shield'){const kite=[[32,7],[54,15],['q',55,44,32,58],['q',9,44,10,15]];IMesh(icoExtrude(kite,.16,.06),metal,g);const back=IMesh(icoExtrude(kite,.1,.04),metalDk,g);back.scale.set(1.09,1.07,1);back.position.z=-.08;
        const boss=IMesh(new THREE.SphereGeometry(.17,24,14),t>=2?gold:metalDk,g);boss.position.set(0,.13,.15);boss.scale.z=.7;
        const v=IMesh(new THREE.BoxGeometry(.07,1.2,.05),t>=2?gold:metalDk,g);v.position.set(0,-.05,.13);const h=IMesh(new THREE.BoxGeometry(1.05,.07,.05),t>=2?gold:metalDk,g);h.position.set(0,.13,.13);
        spin(g,-.42,.1);}
      else if(s==='shoes'){// armoured boot: shin greave, knee cop, sabaton plates and sole
        const sh=IMesh(new THREE.CylinderGeometry(.27,.22,.9,24),metal,g);sh.position.set(-.12,.25,0);sh.scale.z=.85;
        const kn=IMesh(new THREE.SphereGeometry(.22,20,12),t>=2?gold:metalDk,g);kn.position.set(-.08,.68,.12);kn.scale.set(1,.8,.6);
        const top=IMesh(new THREE.TorusGeometry(.27,.05,8,28),TIER_COL[Math.min(8,t+2)]?IM(TIER_COL[Math.min(8,t+2)]):gold,g);top.rotation.x=Math.PI/2;top.position.set(-.12,.68,0);top.scale.y=.85;
        const ft=IMesh(new THREE.SphereGeometry(.3,24,14),metal,g);ft.position.set(.22,-.3,0);ft.scale.set(1.6,.7,.85);
        for(let k=0;k<3;k++){const b=IMesh(new THREE.TorusGeometry(.26-k*.04,.02,8,24,Math.PI),metalDk,g);b.position.set(.12+k*.17,-.26,0);b.rotation.set(0,Math.PI/2,0);}
        const sole=IMesh(new THREE.BoxGeometry(1.05,.1,.48),dark,g);sole.position.set(.14,-.5,0);
        const st=IMesh(new THREE.BoxGeometry(.05,.8,.05),t>=2?gold:metalDk,g);st.position.set(-.12,.25,.24);
        spin(g,-.55,.16);}
      else{const m=IM(METAL[d.idx||0],{roughness:.22}),gc=GEMS[d.idx||0],gem=IM(gc,{metalness:.05,roughness:.06,emissive:new THREE.Color(gc).multiplyScalar(.3),envMapIntensity:1.6});
        if(s==='neck'){const ch=IMesh(new THREE.TorusGeometry(.6,.045,10,48,Math.PI*1.4),m,g);ch.rotation.z=-Math.PI*.2+Math.PI;ch.position.y=.18;
          for(let k=0;k<9;k++){const a=Math.PI*1.2+k*Math.PI*.6/8;const b=IMesh(new THREE.SphereGeometry(.05,10,8),m,g);b.position.set(Math.cos(a)*.6,.18+Math.sin(a)*.6,0);}
          const cap=IMesh(new THREE.ConeGeometry(.1,.14,10),m,g);cap.position.set(0,-.38,0);cap.rotation.x=Math.PI;const ge=IMesh(new THREE.OctahedronGeometry(.24,0),gem,g);ge.scale.set(.85,1.25,.6);ge.position.set(0,-.7,0);}
        else if(s==='ear'){const r=IMesh(new THREE.TorusGeometry(.3,.06,12,36),m,g);r.position.y=.4;const ge=IMesh(new THREE.SphereGeometry(.26,24,16),gem,g);ge.scale.set(.75,1.15,.75);ge.position.y=-.3;
          const cap=IMesh(new THREE.CylinderGeometry(.08,.12,.1,12),m,g);cap.position.y=.02;}
        else{const b=IMesh(new THREE.TorusGeometry(.56,.15,16,48),m,g);b.scale.set(1,.72,1);const ge=IMesh(new THREE.OctahedronGeometry(.17,0),gem,g);ge.position.set(0,.43,.12);ge.scale.set(1,1,.6);
          for(const x of [-1,1]){const s2=IMesh(new THREE.SphereGeometry(.06,10,8),gold,g);s2.position.set(x*.25,.38,.14);}}
        spin(g,-.35,.5);}
      return root;}
    case 'pot':case 'elixir':{if(d.ring){const g=new THREE.Group();const b=IMesh(new THREE.TorusGeometry(.5,.12,16,48),IM('#e8c465',{roughness:.2}),g);b.scale.set(1,.85,1);const ge=IMesh(new THREE.OctahedronGeometry(.24,0),IM(d.col,{metalness:.05,roughness:.06,emissive:new THREE.Color(d.col).multiplyScalar(.4),envMapIntensity:1.6}),g);ge.position.set(0,.56,.05);spin(g,-.3,.55);return root;}if(d.glove)return null;const c=d.type==='pot'?(d.color==='red'?'#ff3424':d.color==='both'?'#e8dcff':'#3a7cff'):d.col;const sz=d.type==='pot'?(d.id.endsWith('_s')?.82:d.id.endsWith('_m')?.92:1):1;
      const glass=IM('#e8f4ff',{metalness:0,roughness:.03,transparent:true,opacity:.2,envMapIntensity:1.3,depthWrite:false}),liq=IM(c,{metalness:0,roughness:.25,envMapIntensity:.5,emissive:new THREE.Color(c).multiplyScalar(.85)});
      const prof=d.type==='pot'?[[0,-.82],[.42,-.78],[.62,-.5],[.66,-.15],[.5,.18],[.2,.34],[.17,.62],[.22,.7],[.2,.74],[0,.74]]:[[0,-.85],[.4,-.85],[.44,-.7],[.44,.2],[.3,.38],[.17,.48],[.15,.72],[.2,.78],[0,.78]];
      const lv=d.type==='pot'?.18:.3,lp=prof.filter(p=>p[1]<lv).map(([x,y])=>[Math.max(0,x-.05),y+.03]);lp.push([0,lp[lp.length-1][1]]);
      const g=new THREE.Group();const L=IMesh(icoLathe(lp),liq,g);L.renderOrder=1;const G=IMesh(icoLathe(prof),glass,g);G.renderOrder=2;
      const cork=IMesh(new THREE.CylinderGeometry(.16,.13,.2,16),IM('#8a5a30',{metalness:0,roughness:.8}),g);cork.position.y=.84;
      if(d.type==='elixir'){const lab=IMesh(new THREE.CylinderGeometry(.455,.455,.16,28,1,true),IM('#e8d6a8',{metalness:0,roughness:.85,side:THREE.DoubleSide}),g);lab.position.y=-.55;const gm=IMesh(new THREE.OctahedronGeometry(.08,0),gold,g);gm.position.set(0,-.55,.47);}
      g.scale.setScalar(sz);spin(g,.4,.15);return root;}
    case 'stone':{const c=d.col,g=new THREE.Group();const gm=IMesh(new THREE.OctahedronGeometry(.62,0),IM(c,{metalness:.05,roughness:.08,flatShading:true,emissive:new THREE.Color(c).multiplyScalar(.28),envMapIntensity:1.8}),g);gm.scale.set(.85,1.3,.85);
      spin(g,.5,.2);return root;}
    case 'efsun':{const c=d.col||(d.id==='e_change'?'#2fd4a0':d.id==='e_rare'?'#ff5a3a':'#f0b030'),g=new THREE.Group();
      IMesh(new THREE.SphereGeometry(.42,28,18),IM(c,{metalness:0,roughness:.15,emissive:new THREE.Color(c).multiplyScalar(.9)}),g);
      const sh=IMesh(new THREE.SphereGeometry(.62,32,20),IM('#ffffff',{metalness:0,roughness:.02,transparent:true,opacity:.22,depthWrite:false,envMapIntensity:2.4}),g);sh.renderOrder=2;
      for(const [rx,ry] of [[1.2,.3],[.3,1.1]]){const r=IMesh(new THREE.TorusGeometry(.78,.03,8,48),gold,g);r.rotation.set(rx,ry,0);}
      root.add(g);return root;}
    case 'scroll':case 'tele':{if(d.id==='s_manual')return ico3Book('#6a3a1e','#c0c6cc',root,gold);const rib=d.type==='tele'?'#36c8ff':d.id==='s_bless'?'#2a62d6':'#c0302a',g=new THREE.Group();
      const pap=IM('#ecdcb2',{metalness:0,roughness:.85});const roll=IMesh(new THREE.CylinderGeometry(.24,.24,1.3,24),pap,g);roll.rotation.z=Math.PI/2;
      const sheet=IMesh(new THREE.PlaneGeometry(1.24,.7),IM('#e6d2a2',{metalness:0,roughness:.9,side:THREE.DoubleSide}),g);sheet.position.set(0,-.4,.2);sheet.rotation.x=-.35;
      for(const x of [-1,1]){const k=IMesh(new THREE.CylinderGeometry(.09,.09,.16,12),IM('#4a2c16',{metalness:0,roughness:.6}),g);k.rotation.z=Math.PI/2;k.position.x=x*.73;const kn=IMesh(new THREE.SphereGeometry(.1,12,8),gold,g);kn.position.x=x*.83;}
      const rb=IMesh(new THREE.TorusGeometry(.26,.05,8,24),IM(rib,{metalness:.1,roughness:.5,emissive:new THREE.Color(rib).multiplyScalar(d.type==='tele'?.6:.15)}),g);rb.rotation.y=Math.PI/2;
      const seal=IMesh(new THREE.CylinderGeometry(.12,.12,.06,16),IM('#b02a1e',{metalness:.1,roughness:.4}),g);seal.rotation.x=Math.PI/2;seal.position.set(0,-.05,.28);
      spin(g,-.25,.45);g.rotation.z=.35;return root;}
    case 'book':if(d.id==='b_soul'){const g=new THREE.Group();IMesh(new THREE.SphereGeometry(.5,28,18),IM('#5a8aff',{metalness:0,roughness:.1,emissive:new THREE.Color('#3a5aff').multiplyScalar(.7)}),g);
        const sh=IMesh(new THREE.SphereGeometry(.66,28,18),IM('#ffffff',{metalness:0,roughness:.02,transparent:true,opacity:.2,depthWrite:false}),g);sh.renderOrder=2;root.add(g);return root;}
      return ico3Book('#8a1e1a','#e3b95a',root,gold);
    case 'pbook':return ico3Book(d.col,'#ffffff',root,gold,true);
    case 'rbook':return ico3Book('#9a6a2a','#e3b95a',root,gold);
    case 'fbook':return ico3Book('#4a4a5a','#e3b95a',root,gold);
    case 'mat':{const g=new THREE.Group();const gemC={m_soul:'#b07aff',m_ice:'#9fe8ff',m_erlik:'#ff3a2a'}[d.id];
      if(gemC){for(const [x,y,sc,rz] of [[0,.05,1,0],[-.38,-.25,.62,.5],[.36,-.28,.55,-.45]]){const c=IMesh(new THREE.OctahedronGeometry(.42,0),IM(gemC,{metalness:.05,roughness:.06,flatShading:true,emissive:new THREE.Color(gemC).multiplyScalar(.35),envMapIntensity:1.8}),g);c.scale.set(.6*sc,1.4*sc,.6*sc);c.position.set(x,y,0);c.rotation.z=rz;}
        const base=IMesh(new THREE.DodecahedronGeometry(.42,0),IM('#4a4650',{metalness:.1,roughness:.85,flatShading:true}),g);base.scale.set(1.5,.45,1);base.position.y=-.55;spin(g,.4,.25);return root;}
      if(d.ore){const rk=IMesh(new THREE.DodecahedronGeometry(.6,0),IM('#5c5854',{metalness:.05,roughness:.9,flatShading:true}),g);rk.scale.set(1.1,.8,.9);
        for(let k=0;k<7;k++){const a=k*2.4,n=IMesh(new THREE.OctahedronGeometry(.15+(k%3)*.04,0),IM(d.ore,{metalness:.9,roughness:.25,flatShading:true,emissive:new THREE.Color(d.ore).multiplyScalar(.12)}),g);n.position.set(Math.cos(a)*.42,Math.sin(a*1.3)*.32,.38+Math.sin(a)*.12);n.rotation.set(a,a*.7,0);}
        spin(g,.5,.35);return root;}
      if(d.id==='m_claw'||d.id==='m_orc'){const bone=IM('#efe3c8',{metalness:0,roughness:.55});const n=d.id==='m_orc'?1:3;
        for(let k=0;k<n;k++){const c=IMesh(new THREE.ConeGeometry(n>1?.13:.22,n>1?.9:1.4,12),bone,g);c.position.set((k-(n-1)/2)*.32,0,0);c.rotation.z=(k-(n-1)/2)*.25+(n>1?0:.45);c.scale.z=.7;}
        if(n>1){const b=IMesh(new THREE.BoxGeometry(1.0,.22,.3),leather,g);b.position.y=-.5;}else{const b=IMesh(new THREE.CylinderGeometry(.24,.24,.2,14),IM('#8a3a2a',{metalness:0,roughness:.7}),g);b.position.set(.28,-.62,0);}
        spin(g,.3,.2);return root;}
      if(d.id==='m_bone'){const bn=IM('#ece4d0',{metalness:0,roughness:.6});const sh=IMesh(new THREE.CylinderGeometry(.11,.11,1.3,12),bn,g);sh.rotation.z=.8;
        for(const s of [-1,1])for(const o of [-1,1]){const b=IMesh(new THREE.SphereGeometry(.17,14,10),bn,g);b.position.set(s*.46+o*.1,s*.4-o*.1,0);}spin(g,.2,.3);return root;}
      if(d.id==='m_fur'||d.id==='m_mfur'||d.id==='m_silk'){const col=d.id==='m_fur'?'#7a7470':d.id==='m_mfur'?'#e0a83a':'#eeeaf6';const f=IMesh(new THREE.SphereGeometry(.7,24,14),IM(col,{metalness:d.id==='m_silk'?.3:0,roughness:d.id==='m_silk'?.3:.95}),g);f.scale.set(1.15,.38,.85);
        const t=IMesh(new THREE.TorusGeometry(.5,.07,8,30,Math.PI*1.3),IM(d.id==='m_silk'?'#c8b8ff':'#5a3a22',{metalness:0,roughness:.8}),g);t.rotation.x=Math.PI/2;t.position.y=.12;spin(g,.4,.55);return root;}
      return null;}
    case 'fish':{const c=d.id==='f_gold'?'#ffc030':d.id==='f_pike'?'#6a8a4a':d.id==='f_trout'?'#a8b8a0':'#9a8a5a',g=new THREE.Group();const body=IM(c,{metalness:d.id==='f_gold'?.85:.35,roughness:.3,emissive:d.id==='f_gold'?new THREE.Color('#5a3a00'):0});
      const b=IMesh(new THREE.SphereGeometry(.5,24,14),body,g);b.scale.set(1.5,.62,.32);const tl=IMesh(new THREE.ConeGeometry(.32,.5,4),body,g);tl.rotation.z=Math.PI/2;tl.position.x=-.85;tl.scale.z=.25;
      const fn=IMesh(new THREE.ConeGeometry(.16,.36,4),IM(shade(c,-.25),{metalness:.2,roughness:.5}),g);fn.position.set(0,.36,0);fn.scale.z=.2;
      const ey=IMesh(new THREE.SphereGeometry(.06,10,8),IM('#111111',{metalness:.6,roughness:.1}),g);ey.position.set(.52,.08,.13);spin(g,.15,.1);g.rotation.z=.25;return root;}
    case 'tool':{if(d.id==='tool_pick'){const p=icoKit('Pickaxe_Bronze');if(!p){ICO_TMP=true;return null;}spin(p,.6,.2);p.rotation.z=-.6;return root;}
      const g=new THREE.Group();const rod=IMesh(new THREE.CylinderGeometry(.03,.06,2.2,8),IM('#c8b060',{metalness:0,roughness:.6}),g);rod.rotation.z=-.75;
      for(let k=0;k<4;k++){const n=IMesh(new THREE.TorusGeometry(.065,.02,6,12),IM('#6a5a30',{metalness:0}),g);const t=-.8+k*.5;n.position.set(-t*Math.sin(.75)*.75,t*Math.cos(.75)*.75,0);n.rotation.y=Math.PI/2;}
      const rl=IMesh(new THREE.CylinderGeometry(.16,.16,.12,16),IM('#8d9095',{metalness:.85,roughness:.3}),g);rl.position.set(.5,-.5,.1);rl.rotation.x=Math.PI/2;
      const ln=IMesh(new THREE.CylinderGeometry(.006,.006,1.2,4),IM('#e8e8e8',{metalness:0}),g);ln.position.set(-.75,.3,0);const hk=IMesh(new THREE.TorusGeometry(.08,.015,6,12,Math.PI*1.4),gold,g);hk.position.set(-.75,-.33,0);
      root.add(g);return root;}
    case 'horse':case 'pet':{const g=new THREE.Group();const c=d.type==='pet'?'#9fe8ff':'#e3b95a';const sl=IMesh(new THREE.CylinderGeometry(.62,.62,.16,40),IM(c,{metalness:.85,roughness:.25,emissive:d.type==='pet'?new THREE.Color('#1a5a7a'):0}),g);sl.rotation.x=Math.PI/2;
      const rim=IMesh(new THREE.TorusGeometry(.62,.05,8,40),gold,g);
      if(d.type==='horse'){const hs=IMesh(new THREE.TorusGeometry(.3,.08,10,30,Math.PI*1.45),IM('#5a4030',{metalness:.6,roughness:.4}),g);hs.position.z=.12;hs.rotation.z=-Math.PI*.22+Math.PI;}
      else{const f=IMesh(new THREE.SphereGeometry(.24,16,12),IM('#ffffff',{metalness:0,roughness:.3,emissive:new THREE.Color('#5ac8ff').multiplyScalar(.6)}),g);f.position.z=.18;f.scale.set(1,1,.5);for(const s of [-1,1]){const e=IMesh(new THREE.ConeGeometry(.08,.22,4),f.material,g);e.position.set(s*.13,.26,.16);}}
      spin(g,-.35,.3);return root;}
    case 'gold':{const p=icoKit('Pouch_Large');if(!p){ICO_TMP=true;return null;}const c=icoKit('Coin_Pile','#ffcf50');const g=new THREE.Group();p.scale.setScalar(.9);g.add(p);if(c){c.position.set(.25,0,.35);c.scale.setScalar(1.4);g.add(c);}spin(g,-.5,.35);return root;}
    case 'box':if(d.id==='xm_gift'){const g=new THREE.Group();IMesh(new THREE.BoxGeometry(1,.8,1),IM('#c8202a',{metalness:.05,roughness:.5}),g).position.y=-.15;const lid=IMesh(new THREE.BoxGeometry(1.08,.2,1.08),IM('#d82830',{metalness:.05,roughness:.45}),g);lid.position.y=.33;
        const rb=IM('#f0c040',{roughness:.25});for(const [w,dd] of [[1.1,.18],[.18,1.1]]){const r=IMesh(new THREE.BoxGeometry(w,1.06,dd),rb,g);r.position.y=-.05;}
        for(const s2 of [-1,1]){const bw=IMesh(new THREE.TorusGeometry(.18,.06,8,16),rb,g);bw.position.set(s2*.17,.55,0);bw.rotation.set(0,Math.PI/2,s2*.5);bw.scale.set(1,1.3,1);}
        for(let k=0;k<6;k++){const f=IMesh(new THREE.OctahedronGeometry(.05,0),IM('#ffffff',{metalness:0,emissive:new THREE.Color('#bfe0ff')}),g);f.position.set(-.3+k*.12,(k%2?-.35:.05),.51);}spin(g,-.6,.35);return root;}
      {const k=icoKit('Chest_Wood',d.id==='box_tp'?'#ff8a6a':d.id==='box_sp'?'#c8a0ff':'#ffe08a');if(!k){ICO_TMP=true;return null;}spin(k,-.6,.42);return root;}
  }
  return null;}
function ico3Book(cov,emb,root,gold,glow){const g=new THREE.Group();const c=IM(cov,{metalness:.05,roughness:.55,emissive:glow?new THREE.Color(cov).multiplyScalar(.12):0});
  const f=IMesh(new THREE.BoxGeometry(.9,1.2,.06),c,g);f.position.z=.17;const b=IMesh(new THREE.BoxGeometry(.9,1.2,.06),c,g);b.position.z=-.17;const sp=IMesh(new THREE.BoxGeometry(.1,1.2,.4),c,g);sp.position.x=-.45;
  const pg=IMesh(new THREE.BoxGeometry(.84,1.12,.29),IM('#efe3c4',{metalness:0,roughness:.9}),g);pg.position.x=.02;
  for(const y of [-.42,.42]){const band=IMesh(new THREE.BoxGeometry(.12,.06,.42),gold,g);band.position.set(-.47,y,0);}
  for(const [x,y] of [[.4,.55],[.4,-.55]]){const cn=IMesh(new THREE.BoxGeometry(.12,.12,.07),gold,g);cn.position.set(x,y,.18);}
  const e=IMesh(glow?new THREE.OctahedronGeometry(.17,0):new THREE.TorusGeometry(.17,.04,8,24),IM(emb,{metalness:glow?.1:.85,roughness:.2,emissive:glow?new THREE.Color(cov).multiplyScalar(.8):0}),g);e.position.set(.02,.05,.22);
  g.rotation.y=-.55;g.rotation.x=.18;g.rotation.z=-.08;root.add(g);return root;}
function ico3Render(o){const {r,sc,cam}=ICO3;sc.add(o);o.updateMatrixWorld(true);const box=new THREE.Box3(),tb=new THREE.Box3();
  o.traverse(m=>{if(m.isMesh&&m.geometry){if(!m.geometry.boundingBox)m.geometry.computeBoundingBox();tb.copy(m.geometry.boundingBox).applyMatrix4(m.matrixWorld);box.union(tb);}});
  const sz=box.getSize(new THREE.Vector3()),ct=box.getCenter(new THREE.Vector3());const k=1.72/Math.max(sz.x,sz.y,.01);o.scale.multiplyScalar(k);o.position.sub(ct.multiplyScalar(k));
  r.render(sc,cam);sc.remove(o);for(const x of ICO3.tmp.splice(0))x.dispose&&x.dispose();return ICO3.cv;}
const _drawIcon0=drawIcon;
drawIcon=function(g,d,plus){if(CFG.icons3d!==false&&ico3Init()){let o=null;try{o=ico3Obj(d,plus);}catch(e){console.warn('icon3d',d.id,e);o=null;for(const x of ICO3.tmp.splice(0))x.dispose&&x.dispose();}
    if(o){const col=d.type==='weapon'||d.type==='equip'?TIER_COL[d.tier||0]:d.col||'#ffd56b';
      if(plus>=7){const gr=g.createRadialGradient(32,34,2,32,34,30);gr.addColorStop(0,hexA(col,.55));gr.addColorStop(1,hexA(col,0));g.fillStyle=gr;g.fillRect(0,0,64,64);}
      const cv=ico3Render(o);g.save();g.shadowColor='rgba(0,0,0,.7)';g.shadowBlur=5;g.shadowOffsetY=2.5;g.drawImage(cv,1,1,62,62);g.restore();
      if(plus>=9){g.save();g.globalCompositeOperation='lighter';g.fillStyle=hexA(col,.18);g.beginPath();g.arc(32,32,26,0,TAU);g.fill();g.restore();}return;}}
  _drawIcon0(g,d,plus);};
iconCanvas=function(id,plus=0){const gl=plus>=7?plus:0,k=id+'|'+gl;let c=iconCache.get(k);
  if(!c){c=document.createElement('canvas');c.width=c.height=96;const g=c.getContext('2d');g.scale(1.5,1.5);ICO_TMP=false;drawIcon(g,ITEMS[id],gl);c._tmp=ICO_TMP;c._url=c.toDataURL();iconCache.set(k,c);}return c;};
koyWhen(()=>{let n=0;for(const [k,c] of iconCache)if(c._tmp){iconCache.delete(k);ICONTEX.delete(k.replace(/\|\d+$/,m=>m==='|0'?'|0':'|7'));n++;}if(n&&typeof refreshUI==='function'&&P)try{refreshUI();}catch(e){}});

// ---- rarity tiers
const RAR=[{n:'Sıradan',c:'#ebe1c8'},{n:'Kaliteli',c:'#7fe07a'},{n:'Nadir',c:'#5fb2ff'},{n:'Destansı',c:'#c08cff'},{n:'Efsanevi',c:'#ffa640'},{n:'Destan',c:'#ff6a55'}];
function itRar(it){const d=ITEMS[it.id];if(!d||!d.slot)return -1;if(d.story)return 5;if(d.uq)return 4;const s=it.bonus.length+(it.plus>=9?2:it.plus>=7?1:0);return s>=4?3:s>=2?2:s>=1?1:0;}
const _nameCol0=nameCol;nameCol=function(it){const r=itRar(it);return r>=0?RAR[r].c:_nameCol0(it);};
// ---- item power: one number to compare gear at a glance
function itAtk(it){const d=ITEMS[it.id];if(!d.atk)return 0;const m=1+it.plus*.11;return Math.round((d.atk[0]*m+d.atk[1]*m)/2+it.plus*2);}
function itDef(it){const d=ITEMS[it.id];return d.def?Math.round(d.def*(1+it.plus*.12)+it.plus*2):0;}
function itPow(it){const d=ITEMS[it.id];if(!d.slot)return 0;let p=itAtk(it)*3+itDef(it)*4+(d.lvl||1)*6+it.plus*18+it.bonus.length*45+(it.sock||[]).filter(Boolean).length*25;
  if(d.base)for(const k in d.base)p+=Math.min(160,d.base[k]*(k==='hp'?.15:4));if(d.uq)p+=90+(d.fixed||[]).length*40;return Math.round(p);}
const _itemCard0=itemCard;itemCard=function(it,extra=''){let h=_itemCard0(it,extra);const d=ITEMS[it.id],r=itRar(it);
  let top='';if(r>=0)top+=`<div class="rarline"><span class="rchip" style="--rc:${RAR[r].c}">${RAR[r].n}</span><span class="pow">Güç <b>${fmt(itPow(it))}</b></span>${it.lk?'<span class="lkc">🔒 Kilitli</span>':''}</div>`;
  else if(it.lk)top+=`<div class="rarline"><span class="lkc">🔒 Kilitli</span></div>`;
  if(d.slot&&P&&P.eq){const cur=P.eq[d.slot];if(cur&&cur!==it){const row=(n,a,b)=>{const df=a-b;return df?`<div>${n} <b class="${df>0?'up':'dn'}">${df>0?'+':''}${fmt(df)}</b></div>`:'';};
    const rows=row('Güç',itPow(it),itPow(cur))+(d.atk?row('Saldırı',itAtk(it),itAtk(cur)):'')+(d.def||ITEMS[cur.id].def?row('Savunma',itDef(it),itDef(cur)):'')+row('Efsun',it.bonus.length,cur.bonus.length);
    if(rows)top+=`<div class="cmp"><div class="cmph">Kuşanılı ile kıyas · ${esc(itName(cur))}</div>${rows}</div>`;}}
  if(top){const i=h.indexOf('</div>');if(i>0)h=h.slice(0,i+6)+top+h.slice(i+6);}return h;};
const _slotHtml0=slotHtml;slotHtml=function(it,attr,lab,cls=''){let h=_slotHtml0(it,attr,lab,cls);if(it){const r=itRar(it);if(r>=1)h=h.replace('<button class="slot','<button class="slot rq'+r);if(it.lk)h=h.replace(/<\/button>$/,'<span class="lk">🔒</span></button>');}return h;};
// ---- lock + quick-sell
const _itemActions0=itemActions;itemActions=function(ref){const A=_itemActions0(ref);const it=getRef(ref);if(!it)return A;
  A.splice(Math.min(1,A.length),0,[it.lk?'Kilidi aç':'Kilitle','lock']);if(it.lk)return A.map(a=>['sell','ground','destroy'].includes(a[1])?[a[0],'','off']:a);return A;};
const _invAction0=invAction;invAction=function(a){const it=getRef(sel);
  if(a==='lock'&&it){it.lk=!it.lk;if(!it.lk)delete it.lk;AU.play('click');log(`${itName(it)} ${it.lk?'kilitlendi. Satılamaz ve yok edilemez.':'kilidi açıldı.'}`,'sys');save();refreshUI();return;}
  if(a==='sellcommon'){let n=0,g=0;for(let i=0;i<invCap();i++){const x=P.inv[i];if(!x||x.lk)continue;const d=ITEMS[x.id];if(!d.slot||d.uq||itRar(x)!==0||x.plus>0)continue;g+=sellPrice(x);n++;P.inv[i]=null;}
    if(!n){log('Satılacak sıradan eşya yok (kilitli, artılı ve efsunlu eşyalar satılmaz).','sys');return;}sel=null;P.gold+=g;AU.play('coin');log(`${n} sıradan eşya satıldı: ${fmt(g)} Yang`,'gold');refreshUI();return;}
  if(it&&it.lk&&['sell','drop','dropyes'].includes(a)){AU.play('err');log('Bu eşya kilitli. Önce kilidini aç.','bad');dropConfirm=false;if(isOpen('inv'))renderInv();return;}
  return _invAction0(a);};
const _dropToGround0=dropToGround;dropToGround=function(ref){const it=getRef(ref);if(it&&it.lk){AU.play('err');log('Bu eşya kilitli. Önce kilidini aç.','bad');return;}return _dropToGround0(ref);};
document.addEventListener('click',e=>{const b=e.target.closest('[data-sell]');if(!b||!P)return;const it=P.inv[+b.dataset.sell];if(it&&it.lk){e.stopImmediatePropagation();e.preventDefault();AU.play('err');log('Bu eşya kilitli. Önce kilidini aç.','bad');}},true);
const _renderInv0=renderInv;renderInv=function(){_renderInv0();if(!isOpen('shop'))return;const b=document.querySelector('#b-inv [data-act="sort"]');if(b&&!document.querySelector('#b-inv [data-act="sellcommon"]'))b.insertAdjacentHTML('afterend','<button class="btn" data-act="sellcommon" title="Kilitsiz, artısız, efsunsuz eşyaları satar">Sıradanları sat</button>');};
// ---- look: modern display font, rarity-tinted slots, card chips
{const st=document.createElement('style');st.textContent=`
:root{--display:'Cinzel','Marcellus SC','Palatino Linotype',Palatino,Georgia,serif}
.pname,.tname,.zone,.chcard h2,.dch-n{font-weight:700;letter-spacing:.04em}
.slot.rar{background:radial-gradient(circle at 50% 78%,color-mix(in srgb,var(--rc) 30%,#101418),#080a0c 72%) padding-box,linear-gradient(160deg,var(--rc),#2a1a0a 50%,var(--rc)) border-box}
.slot.rq3,.slot.rq4,.slot.rq5{animation:rqpulse 2.6s ease-in-out infinite}
@keyframes rqpulse{50%{box-shadow:inset 0 0 0 1px #000c,inset 0 -12px 16px -6px var(--rc),0 0 14px 0 var(--rc),0 2px 5px #000b}}
.slot img{image-rendering:auto;filter:drop-shadow(0 1px 1px #000a)}
.slot .lk{position:absolute;right:2px;top:1px;font-size:9px;z-index:3;filter:drop-shadow(0 1px 1px #000)}
.rarline{display:flex;align-items:center;gap:8px;margin:3px 0 6px;flex-wrap:wrap}
.rchip{display:inline-block;padding:1px 9px;border-radius:999px;border:1px solid var(--rc);color:var(--rc);font:800 10px var(--body);letter-spacing:.16em;text-transform:uppercase;background:color-mix(in srgb,var(--rc) 14%,#0009);box-shadow:0 0 10px -3px var(--rc)}
.rarline .pow{font:600 12px var(--body);color:#cdbf9c}.rarline .pow b{color:#fff1d0;font-variant-numeric:tabular-nums}.rarline .lkc{font:700 11px var(--body);color:#f0cf8c}
.cmp{margin:4px 0 6px;padding:5px 8px;border-radius:8px;background:#0006;border:1px solid #ffffff14;font-size:12px;line-height:1.5}
.cmp .cmph{font:700 10px var(--body);letter-spacing:.1em;text-transform:uppercase;color:#9a8f78;margin-bottom:2px}.cmp b.up{color:#7fe07a}.cmp b.dn{color:#ff7a6a}

#p-inv{background:linear-gradient(180deg,#141a22f2,#0b0e12f5 40%,#0a0c0ff7)!important;border-color:#d8b26a66!important}
#p-inv .eqgrid{position:relative;border-radius:14px;background:radial-gradient(ellipse at 50% 45%,#2a3a4a55,transparent 70%),linear-gradient(180deg,#0e131aee,#07090ccc);border:1px solid #cfe8ff1f;box-shadow:inset 0 0 30px #000a}
#p-inv .eqgrid::before{content:"";position:absolute;inset:14% 30%;background:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 60 100'%3E%3Cpath d='M30 4a9 9 0 1 1 0 18a9 9 0 1 1 0-18M16 26h28l8 30h-8l-4-18v58h-9V64h-2v32h-9V38l-4 18H8z' fill='%23cfe8ff' opacity='.06'/%3E%3C/svg%3E") center/contain no-repeat;pointer-events:none}
#p-inv .invgrid{gap:5px;padding:8px;border-radius:12px;background:linear-gradient(180deg,#0c1016,#07090c);border:1px solid #ffffff12;box-shadow:inset 0 2px 14px #000c}
#p-inv .invgrid .slot{border-radius:10px}
#p-inv .invgrid .slot:not(:has(img)){background:radial-gradient(circle at 50% 35%,#18202a,#090c10 75%) padding-box,linear-gradient(160deg,#5a4a30,#1a140c 50%,#4a3a22) border-box;opacity:.85}
#p-inv .bagtab{border-radius:999px!important}
#p-inv .bagtab.on{background:linear-gradient(180deg,#e8c46a,#9a6a24)!important;color:#1a0f04!important;box-shadow:0 0 14px #e8c46a55}
#p-inv .invstats{border-radius:14px;background:linear-gradient(180deg,#121820,#0a0d11);border:1px solid #ffffff10}
#p-inv .isr b{font-variant-numeric:tabular-nums;color:#fff1d0}
`;document.head.appendChild(st);}
