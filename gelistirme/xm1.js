// ================= YILBAŞI (9.5.0): snow-covered world, falling snow, a lit tree and garlands in the village, winter UI, gift boxes =================
const XM={on:false,u:{value:1},t:{value:0},snow:null,bulbs:[],tw:0,tree:null};
XM.on=(()=>{if(/[?&]yilbasi=0/.test(location.search)||CFG.yilbasi===false)return false;if(/[?&]yilbasi=1/.test(location.search))return true;const d=new Date(),m=d.getMonth(),g=d.getDate();return m===11||(m===0&&g<=20);})();
// ---- snow cover: up-facing surfaces of static world materials turn white (shader patch, no extra textures)
function xmPatch(m){if(!m||m.userData.xm||!(m.isMeshLambertMaterial||m.isMeshStandardMaterial||m.isMeshPhongMaterial)||m.transparent&&m.opacity<.9||m.blending===THREE.AdditiveBlending)return;m.userData.xm=1;
  const ob=m.onBeforeCompile;m.onBeforeCompile=function(sh,r){if(ob)ob.call(this,sh,r);sh.uniforms.uXmS=XM.u;
    sh.vertexShader='varying vec3 xmWP;\n'+sh.vertexShader.replace('#include <project_vertex>','#include <project_vertex>\nvec4 xmP=vec4(transformed,1.);\n#ifdef USE_INSTANCING\nxmP=instanceMatrix*xmP;\n#endif\nxmWP=(modelMatrix*xmP).xyz;');
    sh.fragmentShader='uniform float uXmS;varying vec3 xmWP;\n'+sh.fragmentShader.replace('#include <normal_fragment_maps>','#include <normal_fragment_maps>\n{vec3 xn=normalize((vec4(normal,0.)*viewMatrix).xyz);float xh=fract(sin(dot(floor(xmWP.xz*7.),vec2(12.9898,78.233)))*43758.5453);'+
      'float xd=length(xmWP.xz-vec2(144.,144.));float xa=uXmS*mix(1.,.62,smoothstep(28.,70.,xd))*smoothstep(.42,.78,xn.y+(xh-.5)*.16);diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.9,.94,1.)*(.92+xh*.08),xa);}');};
  m.customProgramCacheKey=()=>'xm'+(m.type);m.needsUpdate=true;}
function xmPatchScene(){SC.traverse(o=>{if(!o.isMesh||o.isSkinnedMesh)return;if(o.userData.mob||o.userData.noSnow)return;const ms=Array.isArray(o.material)?o.material:[o.material];for(const m of ms)xmPatch(m);});}
// ---- falling snow around the camera (one draw call)
function xmSnow(){if(XM.snow)return;const N=CFG.quality==='dusuk'?700:1600,P0=new Float32Array(N*3),Rr=new Float32Array(N);for(let i=0;i<N;i++){P0[i*3]=R()*44;P0[i*3+1]=R()*22;P0[i*3+2]=R()*44;Rr[i]=R();}
  const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.BufferAttribute(P0,3));g.setAttribute('aR',new THREE.BufferAttribute(Rr,1));
  const m=new THREE.ShaderMaterial({uniforms:{uT:XM.t,uC:{value:new THREE.Vector3()},uA:{value:1}},transparent:true,depthWrite:false,
    vertexShader:'attribute float aR;uniform float uT;uniform vec3 uC;varying float vA;void main(){vec3 p=position;p.y=mod(p.y-uT*(1.1+aR*.9),22.);p.x+=sin(uT*.7+aR*20.)*.6+uT*.35;p.z+=cos(uT*.5+aR*13.)*.5;'+
      'p.xz=mod(p.xz-uC.xz+22.,44.)+uC.xz-22.;p.y+=uC.y-6.;vec4 mv=modelViewMatrix*vec4(p,1.);gl_PointSize=min(7.,(1.6+aR*2.4)*90./max(1.,-mv.z));vA=(.55+aR*.45)*smoothstep(3.,8.,-mv.z);gl_Position=projectionMatrix*mv;}',
    fragmentShader:'uniform float uA;varying float vA;void main(){vec2 d=gl_PointCoord-.5;float a=smoothstep(.5,.1,length(d))*vA*uA;if(a<.02)discard;gl_FragColor=vec4(vec3(.96,.98,1.),a);}'});
  XM.snow=new THREE.Points(g,m);XM.snow.frustumCulled=false;XM.snow.renderOrder=9;SC.add(XM.snow);}
// ---- village: Christmas tree, snowman, presents, string lights between the square's lamps
function xmVillage(){if(XM.tree)return;const at=(x,y)=>[VCX+x,VCY+y];const G=new THREE.Group();const tx=VCX+5.3,tz=VCY+3.3,ty=hAt(tx,tz);G.position.set(tx,ty,tz);SC.add(G);XM.tree=G;
  const green=new THREE.MeshStandardMaterial({color:0x1e5a2c,roughness:.85}),trunk=new THREE.MeshStandardMaterial({color:0x4a2e1a,roughness:.9});
  const tr=new THREE.Mesh(new THREE.CylinderGeometry(.16,.22,.7,10),trunk);tr.position.y=.35;G.add(tr);
  const tiers=[[1.35,1.3,.75],[1.12,1.15,1.45],[.9,1.05,2.1],[.66,.95,2.72],[.42,.8,3.28]];
  green.userData.xm=1;for(const [r,h,y] of tiers){const c=new THREE.Mesh(new THREE.ConeGeometry(r,h,14,1),green);c.position.y=y;c.castShadow=true;G.add(c);const sn=new THREE.Mesh(new THREE.ConeGeometry(r*.55,h*.42,14,1),new THREE.MeshStandardMaterial({color:0xf2f6ff,roughness:.9}));sn.position.y=y+h*.3;sn.userData.noSnow=1;sn.material.userData.xm=1;G.add(sn);}
  const orn=[0xd8262a,0xe8b84a,0x2a6ad8,0xd8d8e8,0xb03ad8].map(c=>new THREE.MeshStandardMaterial({color:c,metalness:.7,roughness:.25,envMap:ENVMAP||null,emissive:c,emissiveIntensity:.15}));
  const sg=new THREE.SphereGeometry(.075,12,8),rr=mulberry(1227);
  for(let i=0;i<46;i++){const ti=tiers[i%5],a=rr()*TAU,f=.25+rr()*.6,y=ti[2]-ti[1]/2+ti[1]*f*.85,rad=ti[0]*(1-f*.85)+.02;const o=new THREE.Mesh(sg,orn[i%orn.length]);o.position.set(Math.cos(a)*rad,y,Math.sin(a)*rad);G.add(o);}
  // spiral of lights (three twinkle groups)
  const lm=[0xffd27a,0xff5a4a,0x7ad0ff].map(c=>{const m=new THREE.MeshBasicMaterial({color:c});return m;});const lg=new THREE.SphereGeometry(.035,6,4);XM.tm=lm;
  for(let i=0;i<120;i++){const t=i/120,y=.5+t*3.15,rad=1.32*(1-t*.86)+.04,a=t*TAU*5.5;const o=new THREE.Mesh(lg,lm[i%3]);o.position.set(Math.cos(a)*rad,y,Math.sin(a)*rad);G.add(o);}
  const st=new THREE.Shape();for(let k=0;k<10;k++){const a=Math.PI/2+k*Math.PI/5,r=k%2?.12:.3;k?st.lineTo(Math.cos(a)*r,Math.sin(a)*r):st.moveTo(Math.cos(a)*r,Math.sin(a)*r);}
  const star=new THREE.Mesh(new THREE.ExtrudeGeometry(st,{depth:.06,bevelEnabled:true,bevelSize:.02,bevelThickness:.02,bevelSegments:1}),new THREE.MeshStandardMaterial({color:0xffd56b,emissive:0xffb020,emissiveIntensity:1.2,metalness:.6,roughness:.3}));
  star.position.set(0,3.95,-.03);G.add(star);XM.star=star;if(typeof glowSprite==='function')glowSprite('#ffd56b',1.6,G,.75).position.set(0,3.95,0);
  LIGHTSRC.push({x:tx,y:ty+2.2,z:tz,c:0xffc070,i:1.5});
  // presents
  const pc=[[0xc8202a,0xf0c040],[0x2060c8,0xf0f0f0],[0x2a9a4a,0xd8262a],[0xe8e0d0,0xd8262a],[0x8a2ac8,0xf0c040]];
  [[.95,.5,.42],[-.9,.6,.36],[.2,1.05,.3],[-.35,-1.0,.4],[1.0,-.55,.3],[-1.15,-.2,.26]].forEach(([x,z,s],i)=>{const [a,b]=pc[i%pc.length];const g2=new THREE.Group();g2.position.set(x,s/2,z);g2.rotation.y=i*.7;G.add(g2);
    const bx=new THREE.Mesh(new THREE.BoxGeometry(s,s,s),new THREE.MeshStandardMaterial({color:a,roughness:.55}));bx.castShadow=true;g2.add(bx);const rm=new THREE.MeshStandardMaterial({color:b,roughness:.4,metalness:.3});
    for(const [w,d] of [[s*1.02,s*.16],[s*.16,s*1.02]]){const rb=new THREE.Mesh(new THREE.BoxGeometry(w,s*1.02,d),rm);g2.add(rb);}const bow=new THREE.Mesh(new THREE.TorusGeometry(s*.16,s*.05,6,12),rm);bow.position.y=s*.56;bow.rotation.x=Math.PI/2.4;g2.add(bow);});
  solid[Math.floor(tz)*MW+Math.floor(tx)]=7;solid[Math.floor(tz)*MW+Math.floor(tx)-1]=7;
  // snowman
  {const S=new THREE.Group();const sx=VCX-5.4,sz=VCY+.9;S.position.set(sx,hAt(sx,sz),sz);S.rotation.y=.9;SC.add(S);const wh=new THREE.MeshStandardMaterial({color:0xf2f6ff,roughness:.9}),bk=new THREE.MeshStandardMaterial({color:0x1a1a1e,roughness:.6});
    for(const [r,y] of [[.42,.38],[.31,.98],[.22,1.43]]){const b=new THREE.Mesh(new THREE.SphereGeometry(r,18,12),wh);b.position.y=y;b.castShadow=true;S.add(b);}
    for(const x of [-.08,.08]){const e=new THREE.Mesh(new THREE.SphereGeometry(.025,6,4),bk);e.position.set(x,1.5,.19);S.add(e);}for(let k=0;k<3;k++){const bt=new THREE.Mesh(new THREE.SphereGeometry(.03,6,4),bk);bt.position.set(0,.9+k*.12,.29);S.add(bt);}
    const n=new THREE.Mesh(new THREE.ConeGeometry(.04,.22,8),new THREE.MeshStandardMaterial({color:0xff7a1a}));n.rotation.x=Math.PI/2;n.position.set(0,1.43,.3);S.add(n);
    const h1=new THREE.Mesh(new THREE.CylinderGeometry(.2,.2,.03,16),bk);h1.position.y=1.6;S.add(h1);const h2=new THREE.Mesh(new THREE.CylinderGeometry(.13,.13,.24,16),bk);h2.position.y=1.73;S.add(h2);
    const sc=new THREE.Mesh(new THREE.TorusGeometry(.2,.05,8,20),new THREE.MeshStandardMaterial({color:0xc8202a,roughness:.8}));sc.rotation.x=Math.PI/2;sc.position.y=1.24;S.add(sc);
    const am=new THREE.MeshStandardMaterial({color:0x4a2e1a});for(const s of [-1,1]){const a=new THREE.Mesh(new THREE.CylinderGeometry(.015,.02,.6,5),am);a.position.set(s*.42,1.08,0);a.rotation.z=s*1.0;S.add(a);}
    solid[Math.floor(sz)*MW+Math.floor(sx)]=7;}
  // string lights between the lamps around the square
  if(typeof KOY_LAMP!=='undefined'){const pts=KOY_LAMP.filter(l=>l[0]%90).map(([a,r])=>koyLamp(a,r)).sort((p,q)=>Math.atan2(p[1],p[0])-Math.atan2(q[1],q[0]));const bulbs=[];const wire=[];
    for(let i=0;i<pts.length;i++){const p=pts[i],q=pts[(i+1)%pts.length];const ax=Math.floor(VCX+p[0])+.5,az=Math.floor(VCY+p[1])+.5,bx=Math.floor(VCX+q[0])+.5,bz=Math.floor(VCY+q[1])+.5;const N=28;
      for(let k=0;k<=N;k++){const t=k/N,x=ax+(bx-ax)*t,z=az+(bz-az)*t,y=hAt(x,z)+2.35-Math.sin(t*Math.PI)*.75;wire.push(new THREE.Vector3(x,y,z));if(k%2&&k<N)bulbs.push([x,y-.06,z]);}}
    const wl=new THREE.Line(new THREE.BufferGeometry().setFromPoints(wire),new THREE.LineBasicMaterial({color:0x1a1410}));SC.add(wl);
    const im=new THREE.InstancedMesh(new THREE.SphereGeometry(.06,8,6),new THREE.MeshBasicMaterial({color:0xffffff}),bulbs.length);const m4=new THREE.Matrix4();
    bulbs.forEach((b,i)=>{m4.makeTranslation(b[0],b[1],b[2]);im.setMatrixAt(i,m4);im.setColorAt(i,new THREE.Color(0xffd27a));});im.instanceMatrix.needsUpdate=true;SC.add(im);XM.bulbs={im,n:bulbs.length};}
  xmPatchScene();}
function xmTick(dt){if(!XM.on)return;XM.t.value+=dt;const z=P&&state==='play'?zoneW(P.x,P.y):0,cave=DGZ(z);const want=cave?0:1;XM.u.value+=(want-XM.u.value)*Math.min(1,dt*2);
  if(XM.snow){XM.snow.visible=!cave&&CFG.weather!==false;XM.snow.material.uniforms.uC.value.copy(CAM3.position);}
  if(XM.tm){const t=XM.t.value;XM.tm.forEach((m,i)=>{const k=.55+.45*Math.max(0,Math.sin(t*2.3+i*2.1));m.color.setHSL([.11,.01,.55][i],1,.35+.35*k);});}
  if(XM.star)XM.star.rotation.y+=dt*.8;
  if(XM.bulbs.im&&(XM.tw-=dt)<0){XM.tw=.18;const C=[0xff4a3a,0xffd27a,0x5ad0ff,0x6aff8a,0xff8ad8],c=new THREE.Color();const t=XM.t.value;
    for(let i=0;i<XM.bulbs.n;i++){const ph=Math.sin(t*3+i*1.7);c.setHex(C[(i+Math.floor(t*.5))%C.length]).multiplyScalar(ph>-.3?1:.25);XM.bulbs.im.setColorAt(i,c);}XM.bulbs.im.instanceColor.needsUpdate=true;}}
if(XM.on){
  {const bw=buildWorldProps;buildWorldProps=function(){const r=bw.apply(this,arguments);try{xmSnow();xmVillage();}catch(e){console.warn('xm',e);}return r;};}
  {const km=koyMat;koyMat=function(m){const r=km(m);xmPatch(r);return r;};}
  koyWhen(()=>setTimeout(()=>{try{xmPatchScene();}catch(e){}},50));
  {const us=updSkfx;updSkfx=function(dt){us(dt);try{xmTick(dt);}catch(e){}};}
  {const rl=rollLoot;rollLoot=function(m){const o=rl(m);if(!m.ore&&Math.random()<(m.boss?.6:m.metin?.3:m.elite?.07:.018))o.push({item:mkItem('xm_gift')});return o;};}

}
// gift boxes: the item always exists (saved gifts open after the event too); they only drop while it runs
  defItem('xm_gift',{name:'Yılbaşı Hediyesi',type:'box',dg:'xmas',d:'Kar tanesi desenli bir hediye kutusu. İçinden Yang, iksir, efsun, taş ve şansın varsa güçlü bir eşya çıkar.',price:500,stack:1});
  {const ob=openBox;openBox=function(k){if(k!=='xmas')return ob(k);const L=P.lvl,got=[];const gold=Math.round(rint(L*60,L*160)+300);P.gold+=gold;
    const add=it=>{if(addItem(it))got.push(it);};add(mkItem(L<14?'p_red_m':'p_red_l',{count:rint(3,6)}));
    const r=Math.random();if(r<.35)add(mkItem(Math.random()<.7?'e_change':'e_add'));else if(r<.6)add(mkItem('s_bless'));else if(r<.8)add(mkItem(pick(Object.keys(STONES))));else if(r<.93)add(genEquip(L+2,true));else add(mkItem(Math.random()<.5?'e_rare':'b_skill'));
    AU.play('upOk');burst(P.x,P.y-30,'#ff5a4a',24,200,.9,3.4);burst(P.x,P.y-30,'#ffffff',30,160,1.1,2.6);fx.push({k:'pillar',x:P.x,y:P.y,t:.9,max:.9,col:'#ffd56b'});
    toast('Yılbaşı Hediyesi',got.map(itName).join(' · '));log(`Hediyeden: ${fmt(gold)} Yang${got.length?', '+got.map(itName).join(', '):''}`,'gold');refreshUI();};}
  {const bp=boxPreview;boxPreview=function(k){return k==='xmas'?'<div class="ct" style="margin-top:4px">Yılbaşı etkinliği · 20 Ocak\'a kadar</div>':bp(k);};}
// ---- winter UI: snow caps, garland over the action bar, snowfall on the menus, event ribbon
function xmUI(){if(!XM.on||document.getElementById('xmSnowC'))return;document.body.classList.add('xmas');
  const cap='<i class="xm-cap" aria-hidden="true"></i>';for(const s of ['#hud .plate','#hud .mini','#dock','#create [data-cls]'])document.querySelectorAll(s).forEach(e=>{if(!e.querySelector(':scope>.xm-cap'))e.insertAdjacentHTML('afterbegin',cap);});
  document.querySelectorAll('#hud .panel>header').forEach(e=>{if(!e.querySelector('.xm-cap'))e.insertAdjacentHTML('afterbegin',cap);});
  const d=document.getElementById('dock');if(d&&!d.querySelector('.xm-gar')){let h='<div class="xm-gar" aria-hidden="true"><svg viewBox="0 0 1000 40" preserveAspectRatio="none"><path d="M0 6 Q125 34 250 8 T500 8 T750 8 T1000 6" fill="none" stroke="#1d3a22" stroke-width="5"/><path d="M0 6 Q125 34 250 8 T500 8 T750 8 T1000 6" fill="none" stroke="#2f6a36" stroke-width="2" stroke-dasharray="3 5"/></svg>';
    const C=['#ff4a3a','#ffd27a','#5ad0ff','#6aff8a','#ff8ad8'];for(let i=0;i<32;i++){const t=(i+.5)/32,x=t*100,seg=(t*4)%1,y=6+Math.sin(seg*Math.PI)*(i<8?22:20)*.9;h+=`<b style="left:${x}%;top:${y}px;--c:${C[i%5]};animation-delay:${(i*.37)%2.4}s"></b>`;}d.insertAdjacentHTML('afterbegin',h+'</div>');}
  const c=document.createElement('canvas');c.id='xmSnowC';c.setAttribute('aria-hidden','true');document.getElementById('game').appendChild(c);
  const fl=[];for(let i=0;i<140;i++)fl.push({x:Math.random(),y:Math.random(),r:.6+Math.random()*2.4,s:.02+Math.random()*.05,w:Math.random()*6});
  let last=performance.now();const tick=t=>{const dt=Math.min(.05,(t-last)/1000);last=t;const on=state!=='play';c.style.display=on?'block':'none';
    if(on){const w=c.clientWidth,h=c.clientHeight,dpr=Math.min(2,devicePixelRatio||1);if(c.width!==Math.round(w*dpr)){c.width=Math.round(w*dpr);c.height=Math.round(h*dpr);}const g=c.getContext('2d');g.setTransform(dpr,0,0,dpr,0,0);g.clearRect(0,0,w,h);
      g.fillStyle='#fff';for(const f of fl){f.y+=f.s*dt*(1+f.r*.3);f.x+=Math.sin(t/1000+f.w)*.0006;if(f.y>1.02){f.y=-.02;f.x=Math.random();}g.globalAlpha=.35+f.r*.2;g.beginPath();g.arc(f.x*w,f.y*h,f.r,0,TAU);g.fill();}g.globalAlpha=1;}
    requestAnimationFrame(tick);};requestAnimationFrame(tick);
  const mm=document.querySelector('#mainmenu .logo, #mainmenu h1');if(mm&&!document.querySelector('.xm-rib'))mm.insertAdjacentHTML('afterend','<div class="xm-rib"><span>❄</span> Yılbaşı Etkinliği · Mutlu Yıllar 2027 <span>❄</span><small>Canavarlardan Yılbaşı Hediyesi düşer · köy meydanında yılbaşı ağacı</small></div>');}
{const st=document.createElement('style');st.textContent=`
body.xmas{--frost:#cfe8ff}
.xm-cap{position:absolute;left:-5px;right:-5px;top:-9px;height:16px;pointer-events:none;z-index:4;background:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 120 16'%3E%3Cpath d='M0 9 C8 2 16 3 22 7 C28 1 40 1 46 6 C52 2 60 3 66 8 C74 1 86 2 92 6 C98 2 108 2 114 7 L120 9 L120 16 L0 16Z' fill='%23f4f8ff'/%3E%3Cpath d='M0 13 C20 10 40 15 60 12 C80 10 100 15 120 12 L120 16 L0 16Z' fill='%23cfe0f4'/%3E%3C/svg%3E") repeat-x;background-size:120px 16px;filter:drop-shadow(0 2px 2px #0006);border-radius:8px 8px 0 0}
.xm-cap::after{content:"";position:absolute;left:14%;top:12px;width:4px;height:9px;border-radius:0 0 3px 3px;background:linear-gradient(#f4f8ff,#cfe0f4);box-shadow:120px 0 0 -1px #e6f0fb,260px 2px 0 0 #e6f0fb,430px -1px 0 0 #e6f0fb}
#hud .panel>header{position:relative}
.xm-gar{position:absolute;left:3%;right:3%;top:-30px;height:40px;pointer-events:none;z-index:3}
.xm-gar svg{position:absolute;inset:0;width:100%;height:40px}
.xm-gar b{position:absolute;width:9px;height:12px;margin-left:-4px;border-radius:50% 50% 45% 45%;background:radial-gradient(circle at 40% 35%,#fff,var(--c) 45%,#0008 100%);box-shadow:0 0 10px 2px var(--c);animation:xmtw 2.4s ease-in-out infinite}
.xm-gar b::before{content:"";position:absolute;left:2px;top:-4px;width:5px;height:4px;border-radius:2px;background:#4a4a3a}
@keyframes xmtw{0%,100%{opacity:1;filter:brightness(1.15)}50%{opacity:.35;filter:brightness(.6);box-shadow:0 0 3px 0 var(--c)}}
#xmSnowC{position:absolute;inset:0;width:100%;height:100%;pointer-events:none;z-index:6}
.xm-rib{margin:6px 0 14px;padding:7px 14px;border-radius:10px;border:1px solid #e8c46a88;background:linear-gradient(90deg,#7a121a,#b01e28 50%,#7a121a);color:#fff3d6;font:700 13px var(--body);letter-spacing:.08em;box-shadow:0 4px 14px #0008,inset 0 1px 0 #ffffff33;max-width:420px}
.xm-rib span{color:#dff0ff}.xm-rib small{display:block;font:500 11px var(--body);letter-spacing:.02em;color:#ffd9c0;margin-top:2px}
body.xmas .globe::after{content:"❄";position:absolute;left:50%;top:-6px;transform:translateX(-50%);font-size:18px;color:#eaf4ff;text-shadow:0 0 8px #9fd0ff,0 1px 2px #000;pointer-events:none;z-index:5}
body.xmas #hud .panel{box-shadow:0 18px 50px #000c,0 0 0 1px #cfe8ff22,inset 0 0 40px #9fd0ff0d}
body.xmas #create [data-cls]{position:relative;overflow:visible}
body.xmas #create [data-cls].on,body.xmas #create [data-cls][aria-pressed=true]{box-shadow:0 0 0 1px #cfe8ff66,0 0 22px #9fd0ff44,inset 0 0 18px #9fd0ff22}
body.xmas .xpbar i{background:linear-gradient(90deg,#c81e2a,#ff6a4a 40%,#ffd56b)!important}
`;document.head.appendChild(st);}
if(XM.on){const t0=setInterval(()=>{if(document.getElementById('mainmenu')){clearInterval(t0);try{xmUI();}catch(e){console.warn('xmui',e);}}},200);}
