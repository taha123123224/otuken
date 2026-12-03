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
    case 'weapon':{if(typeof buildWeapon3!=='function')return null;const w=buildWeapon3(d.sub,d.tier,plus);icoSwapMats(w);const a=new THREE.Group(),b=new THREE.Group();
      b.add(w);b.rotation.y=Math.PI/2-.42;a.add(b);a.rotation.z=d.sub==='fan'?-.35:-Math.PI/4;root.add(a);return root;}
    case 'equip':{const s=d.slot,g=new THREE.Group();
      if(s==='armor'){IMesh(icoExtrude([[22,11],[32,22],[42,11],[56,20],[50,33],[46,31],[46,55],[18,55],[18,31],[14,33],[8,20]],.34,.07),metal,g);
        for(const x of [-1,1]){const p=IMesh(new THREE.SphereGeometry(.22,20,12,0,Math.PI*2,0,Math.PI/2),metalDk,g);p.position.set(x*.6,.55,.08);p.rotation.z=-x*.5;p.scale.set(1.15,.8,1);}
        const belt=IMesh(new THREE.BoxGeometry(.98,.15,.46),leather,g);belt.position.set(0,-.4,0);const bk=IMesh(new THREE.BoxGeometry(.2,.2,.08),gold,g);bk.position.set(0,-.4,.25);
        for(const y of [.05,-.15]){const r=IMesh(new THREE.BoxGeometry(.9,.035,.03),metalDk,g);r.position.set(0,y,.23);}
        if(t>=3){const gm=IMesh(new THREE.OctahedronGeometry(.09,0),IM(GEMS[t%GEMS.length],{metalness:.1,roughness:.1,emissive:new THREE.Color(GEMS[t%GEMS.length]).multiplyScalar(.35)}),g);gm.position.set(0,.22,.25);}
        spin(g,-.38,.12);}
      else if(s==='helmet'){const dome=IMesh(new THREE.SphereGeometry(.62,32,18,0,Math.PI*2,0,Math.PI/2),metal,g);dome.position.y=-.12;
        const rim=IMesh(new THREE.TorusGeometry(.62,.06,10,40),metalDk,g);rim.rotation.x=Math.PI/2;rim.position.y=-.12;
        const nose=IMesh(new THREE.BoxGeometry(.1,.42,.07),metalDk,g);nose.position.set(0,-.3,.62);
        for(const x of [-1,1]){const ch=IMesh(new THREE.BoxGeometry(.3,.36,.06),metal,g);ch.position.set(x*.42,-.36,.42);ch.rotation.y=x*.75;}
        const rid=IMesh(new THREE.TorusGeometry(.62,.045,8,40,Math.PI),t>=2?gold:metalDk,g);rid.rotation.y=Math.PI/2;rid.position.y=-.12;
        if(t>=2){const pl=IMesh(new THREE.ConeGeometry(.13,.55,12),IM(t>=4?'#e0384a':'#c9a24f',{metalness:t>=4?.1:.8,roughness:.5}),g);pl.position.set(0,.66,-.08);pl.rotation.x=-.5;}
        spin(g,-.55,.28);}
      else if(s==='shield'){const kite=[[32,7],[54,15],['q',55,44,32,58],['q',9,44,10,15]];IMesh(icoExtrude(kite,.16,.06),metal,g);const back=IMesh(icoExtrude(kite,.1,.04),metalDk,g);back.scale.set(1.09,1.07,1);back.position.z=-.08;
        const boss=IMesh(new THREE.SphereGeometry(.17,24,14),t>=2?gold:metalDk,g);boss.position.set(0,.13,.15);boss.scale.z=.7;
        const v=IMesh(new THREE.BoxGeometry(.07,1.2,.05),t>=2?gold:metalDk,g);v.position.set(0,-.05,.13);const h=IMesh(new THREE.BoxGeometry(1.05,.07,.05),t>=2?gold:metalDk,g);h.position.set(0,.13,.13);
        spin(g,-.42,.1);}
      else if(s==='shoes'){const boot=[[20,9],[37,9],[37,37],[53,44],['q',57,54,50,56],[16,56],[18,37]];IMesh(icoExtrude(boot,.38,.08),metal,g);
        const sole=IMesh(new THREE.BoxGeometry(1.25,.11,.5),dark,g);sole.position.set(.05,-.82,0);const cuff=IMesh(new THREE.BoxGeometry(.64,.14,.56),TIER_COL[Math.min(8,t+2)]?IM(TIER_COL[Math.min(8,t+2)]):gold,g);cuff.position.set(-.13,.66,0);
        spin(g,-.62,.16);}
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
    case 'pot':case 'elixir':{if(d.ring||d.glove)return null;const c=d.type==='pot'?(d.color==='red'?'#ff3424':d.color==='both'?'#e8dcff':'#3a7cff'):d.col;const sz=d.type==='pot'?(d.id.endsWith('_s')?.82:d.id.endsWith('_m')?.92:1):1;
      const glass=IM('#e8f4ff',{metalness:0,roughness:.03,transparent:true,opacity:.2,envMapIntensity:1.3,depthWrite:false}),liq=IM(c,{metalness:0,roughness:.25,envMapIntensity:.5,emissive:new THREE.Color(c).multiplyScalar(.85)});
      const prof=d.type==='pot'?[[0,-.82],[.42,-.78],[.62,-.5],[.66,-.15],[.5,.18],[.2,.34],[.17,.62],[.22,.7],[.2,.74],[0,.74]]:[[0,-.85],[.4,-.85],[.44,-.7],[.44,.2],[.3,.38],[.17,.48],[.15,.72],[.2,.78],[0,.78]];
      const lv=d.type==='pot'?.18:.3,lp=prof.filter(p=>p[1]<lv).map(([x,y])=>[Math.max(0,x-.05),y+.03]);lp.push([0,lp[lp.length-1][1]]);
      const g=new THREE.Group();const L=IMesh(icoLathe(lp),liq,g);L.renderOrder=1;const G=IMesh(icoLathe(prof),glass,g);G.renderOrder=2;
      const cork=IMesh(new THREE.CylinderGeometry(.16,.13,.2,16),IM('#8a5a30',{metalness:0,roughness:.8}),g);cork.position.y=.84;
      if(d.type==='elixir'){const lab=IMesh(new THREE.CylinderGeometry(.455,.455,.16,28,1,true),IM('#e8d6a8',{metalness:0,roughness:.85,side:THREE.DoubleSide}),g);lab.position.y=-.55;const gm=IMesh(new THREE.OctahedronGeometry(.08,0),gold,g);gm.position.set(0,-.55,.47);}
      g.scale.setScalar(sz);spin(g,.4,.15);return root;}
    case 'stone':{const c=d.col,g=new THREE.Group();const gm=IMesh(new THREE.OctahedronGeometry(.62,0),IM(c,{metalness:.05,roughness:.08,flatShading:true,emissive:new THREE.Color(c).multiplyScalar(.28),envMapIntensity:1.8}),g);gm.scale.set(.85,1.3,.85);
      spin(g,.5,.2);return root;}
    case 'efsun':{const c=d.id==='e_change'?'#2fd4a0':d.id==='e_rare'?'#ff5a3a':'#f0b030',g=new THREE.Group();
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
    case 'gold':{const p=icoKit('Pouch_Large');if(!p){ICO_TMP=true;return null;}const c=icoKit('Coin_Pile','#ffcf50');const g=new THREE.Group();p.scale.setScalar(.9);g.add(p);if(c){c.position.set(.25,0,.35);c.scale.setScalar(1.4);g.add(c);}spin(g,-.5,.35);return root;}
    case 'box':{const k=icoKit('Chest_Wood',d.id==='box_tp'?'#ff8a6a':d.id==='box_sp'?'#c8a0ff':'#ffe08a');if(!k){ICO_TMP=true;return null;}spin(k,-.6,.42);return root;}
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
`;document.head.appendChild(st);}
