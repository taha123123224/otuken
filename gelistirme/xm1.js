// ================= YILBAŞI (9.5.0): snow-covered world, falling snow, a lit tree and garlands in the village, winter UI, gift boxes =================
const XM={on:false,u:{value:1},t:{value:0},snow:null,bulbs:[],tw:0,tree:null};
XM.on=(()=>{if(/[?&]yilbasi=0/.test(location.search)||CFG.yilbasi===false)return false;if(/[?&]yilbasi=1/.test(location.search))return true;const d=new Date(),m=d.getMonth(),g=d.getDate();return m===11||(m===0&&g<=20);})();
// ---- snow cover: up-facing surfaces of static world materials turn white (shader patch, no extra textures)
function xmPatch(m){if(!m||m.userData.xm||!(m.isMeshLambertMaterial||m.isMeshStandardMaterial||m.isMeshPhongMaterial)||m.transparent&&m.opacity<.9||m.blending===THREE.AdditiveBlending)return;m.userData.xm=1;
  const ob=m.onBeforeCompile;m.onBeforeCompile=function(sh,r){if(ob)ob.call(this,sh,r);sh.uniforms.uXmS=XM.u;
    sh.vertexShader='varying vec3 xmWP;\n'+sh.vertexShader.replace('#include <project_vertex>','#include <project_vertex>\nvec4 xmP=vec4(transformed,1.);\n#ifdef USE_INSTANCING\nxmP=instanceMatrix*xmP;\n#endif\nxmWP=(modelMatrix*xmP).xyz;');
    sh.fragmentShader='uniform float uXmS;varying vec3 xmWP;\n'+sh.fragmentShader.replace('#include <normal_fragment_maps>','#include <normal_fragment_maps>\n{vec3 xn=normalize((vec4(normal,0.)*viewMatrix).xyz);float xh=fract(sin(dot(floor(xmWP.xz*7.),vec2(12.9898,78.233)))*43758.5453);'+
      'float xd=length(xmWP.xz-vec2('+VCX+'.,'+VCY+'.));float xa=uXmS*mix(1.,.62,smoothstep(28.,70.,xd))*(1.-smoothstep(92.,106.,xd))*smoothstep(.42,.78,xn.y+(xh-.5)*.16);diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.9,.94,1.)*(.92+xh*.08),xa);}');};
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
// ---- village: lush sculpted evergreen Christmas tree, snowman, presents, string lights between the square's lamps
function xmVillage(){if(XM.tree)return;const at=(x,y)=>[VCX+x,VCY+y];const G=new THREE.Group();const tx=VCX+5.6,tz=VCY+4.2,ty=hAt(tx,tz);G.position.set(tx,ty,tz);SC.add(G);XM.tree=G;
  const trunk=new THREE.MeshStandardMaterial({color:0x4a301c,roughness:.88}),baseWood=new THREE.MeshStandardMaterial({color:0x5a3a20,roughness:.75});
  const baseGold=new THREE.MeshStandardMaterial({color:0xd8a848,metalness:.75,roughness:.28,envMap:ENVMAP||null});
  // octagonal carved wooden stand + brass ring + trunk
  const stand=new THREE.Mesh(new THREE.CylinderGeometry(.56,.64,.26,8),baseWood);stand.position.y=.13;stand.castShadow=stand.receiveShadow=true;G.add(stand);
  const sring=new THREE.Mesh(new THREE.TorusGeometry(.57,.025,8,24),baseGold);sring.rotation.x=Math.PI/2;sring.position.y=.25;G.add(sring);
  const tr=new THREE.Mesh(new THREE.CylinderGeometry(.13,.22,1.1,10),trunk);tr.position.y=.55;tr.castShadow=true;G.add(tr);
  // 7 sculpted drooping scalloped evergreen spruce tiers with natural pine tones & subtle frosted tips
  const tiers=[[1.52,1.18,.86],[1.32,1.12,1.42],[1.12,1.05,1.95],[.92,.96,2.44],[.72,.88,2.90],[.52,.78,3.32],[.32,.66,3.68]];
  const pineCols=[0x1b4226,0x214d2c,0x265732];
  tiers.forEach(([r,h,y],ti)=>{
    const geo=new THREE.ConeGeometry(r,h,24,4).toNonIndexed();const p=geo.attributes.position,col=new Float32Array(p.count*3);
    const bc=new THREE.Color(pineCols[ti%3]),tipC=new THREE.Color(0x3a6e42),snowC=new THREE.Color(0xe6eef6),tmp=new THREE.Color();
    for(let i=0;i<p.count;i++){let x=p.getX(i),yy=p.getY(i),z=p.getZ(i);const a=Math.atan2(z,x),ht=(yy+h/2)/h;
      const bough=Math.sin(a*9+ti*1.4)*.15+Math.sin(a*18-ti*.9)*.05;
      const droop=(1-ht)*(1-ht);const radScale=1+bough*(.35+.65*(1-ht));
      x*=radScale;z*=radScale;yy-=droop*(.14+Math.max(0,bough)*.22);
      p.setXYZ(i,x,yy,z);
      tmp.copy(bc).lerp(tipC,ht*.55+Math.max(0,bough)*.4);
      if(ht<.28&&bough>.04)tmp.lerp(snowC,.45*(.28-ht)/.28);
      col[i*3]=tmp.r;col[i*3+1]=tmp.g;col[i*3+2]=tmp.b;}
    geo.setAttribute('color',new THREE.BufferAttribute(col,3));geo.computeVertexNormals();
    const pm=new THREE.MeshStandardMaterial({vertexColors:true,roughness:.84,metalness:.02,envMap:ENVMAP||null,envMapIntensity:.4});pm.userData.xm=1;pm.userData.noSnow=1;
    const c=new THREE.Mesh(geo,pm);c.position.y=y;c.castShadow=c.receiveShadow=true;G.add(c);});
  // golden tinsel garlands draping around the tree
  const garMat=new THREE.MeshStandardMaterial({color:0xe8be5a,emissive:0x5a3e10,emissiveIntensity:.35,metalness:.8,roughness:.25,envMap:ENVMAP||null});
  for(let g=0;g<4;g++){const pts=[];const t0=g/4,t1=(g+1)/4;
    for(let k=0;k<=32;k++){const u=k/32,t=t0+(t1-t0)*u,y=.62+t*3.15,rad=(1.46*(1-t*.84)+.04),a=t*TAU*4.2,sag=Math.sin(u*Math.PI*6)*.07;
      pts.push(new THREE.Vector3(Math.cos(a)*rad,y-sag,Math.sin(a)*rad));}
    const gm=new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts),36,.024,6,false),garMat);G.add(gm);}
  // glossy metallic glass ornaments (crimson, champagne gold, sapphire, pearl)
  const orn=[0xb81d24,0xe6be5c,0x2255a8,0xece6dc,0x8c2848].map(c=>new THREE.MeshStandardMaterial({color:c,metalness:.85,roughness:.16,envMap:ENVMAP||null,envMapIntensity:1.3,emissive:c,emissiveIntensity:.12}));
  const sg=new THREE.SphereGeometry(.068,14,10),rr=mulberry(1227);
  for(let i=0;i<56;i++){const ti=tiers[i%6],a=rr()*TAU,f=.18+rr()*.55,y=ti[2]-ti[1]/2+ti[1]*f*.82,rad=ti[0]*(1-f*.82)+.03;const o=new THREE.Mesh(sg,orn[i%orn.length]);o.position.set(Math.cos(a)*rad,y,Math.sin(a)*rad);G.add(o);}
  // warm fairy lights spiral (3 twinkle groups)
  const lm=[0xffdc8a,0xffaa55,0xfff2d0].map(c=>new THREE.MeshBasicMaterial({color:c}));const lg=new THREE.SphereGeometry(.03,6,4);XM.tm=lm;
  for(let i=0;i<140;i++){const t=i/140,y=.55+t*3.3,rad=1.45*(1-t*.85)+.05,a=t*TAU*6.2;const o=new THREE.Mesh(lg,lm[i%3]);o.position.set(Math.cos(a)*rad,y,Math.sin(a)*rad);G.add(o);}
  // sculpted 8-point golden star topper
  const st=new THREE.Shape();for(let k=0;k<16;k++){const a=Math.PI/2+k*Math.PI/8,r=k%2?.11:(k%4===0?.34:.24);k?st.lineTo(Math.cos(a)*r,Math.sin(a)*r):st.moveTo(Math.cos(a)*r,Math.sin(a)*r);}
  const star=new THREE.Mesh(new THREE.ExtrudeGeometry(st,{depth:.05,bevelEnabled:true,bevelSize:.02,bevelThickness:.02,bevelSegments:2}),new THREE.MeshStandardMaterial({color:0xffe082,emissive:0xffb830,emissiveIntensity:1.3,metalness:.85,roughness:.18,envMap:ENVMAP||null}));
  star.position.set(0,4.16,-.025);G.add(star);XM.star=star;if(typeof glowSprite==='function')glowSprite('#ffd878',1.9,G,.8).position.set(0,4.16,0);
  LIGHTSRC.push({x:tx,y:ty+2.3,z:tz,c:0xffc878,i:1.65});
  // wrapped festive presents
  const pc=[[0xa81c24,0xe8be54],[0x1e4d96,0xebe5d8],[0x266a3c,0xc8242c],[0xe2d8c4,0xa81c24],[0x6a2878,0xe8be54]];
  [[1.02,.52,.42],[-.96,.62,.36],[.22,1.12,.32],[-.38,-1.05,.4],[1.06,-.58,.32],[-1.18,-.22,.28]].forEach(([x,z,s],i)=>{const [a,b]=pc[i%pc.length];const g2=new THREE.Group();g2.position.set(x,s/2,z);g2.rotation.y=i*.7;G.add(g2);
    const bx=new THREE.Mesh(new THREE.BoxGeometry(s,s,s),new THREE.MeshStandardMaterial({color:a,roughness:.52,metalness:.06}));bx.castShadow=true;g2.add(bx);const rm=new THREE.MeshStandardMaterial({color:b,roughness:.3,metalness:.55,envMap:ENVMAP||null});
    for(const [w,d] of [[s*1.02,s*.16],[s*.16,s*1.02]]){const rb=new THREE.Mesh(new THREE.BoxGeometry(w,s*1.02,d),rm);g2.add(rb);}const bow=new THREE.Mesh(new THREE.TorusGeometry(s*.16,s*.045,6,12),rm);bow.position.y=s*.56;bow.rotation.x=Math.PI/2.4;g2.add(bow);});
  solid[Math.floor(tz)*MW+Math.floor(tx)]=7;solid[Math.floor(tz)*MW+Math.floor(tx)-1]=7;if(typeof pfMergeModel==='function')try{pfMergeModel({root:G,star:star});}catch(e){}
  XM.pos={x:tx*T,y:tz*T};
  // Ağaç üstünde tıklanabilir şenlik tabelası
  {const lc=document.createElement('canvas');lc.width=440;lc.height=74;const lg2=lc.getContext('2d');
    const gr=lg2.createLinearGradient(0,6,0,68);gr.addColorStop(0,'#2e1e12ee');gr.addColorStop(1,'#140c07ee');lg2.fillStyle=gr;lg2.beginPath();lg2.roundRect(6,8,428,58,10);lg2.fill();
    lg2.strokeStyle='#e2b65a';lg2.lineWidth=2.5;lg2.stroke();
    lg2.font='700 22px Cinzel,serif';lg2.textAlign='center';lg2.textBaseline='middle';lg2.fillStyle='#ffe69e';lg2.shadowColor='#000';lg2.shadowBlur=6;
    lg2.fillText('YILBAŞI AĞACI · TIKLA & OYNA',220,38);
    const lt=new THREE.CanvasTexture(lc);lt.colorSpace=THREE.SRGBColorSpace;
    const sp=new THREE.Sprite(new THREE.SpriteMaterial({map:lt,depthWrite:false,transparent:true}));sp.scale.set(2.9,.49,1);sp.position.set(0,4.88,0);G.add(sp);}
  // snowman
  {const S=new THREE.Group();const sx=VCX-8.2,sz=VCY+1.2;S.position.set(sx,hAt(sx,sz),sz);S.rotation.y=.9;SC.add(S);const wh=new THREE.MeshStandardMaterial({color:0xf2f6ff,roughness:.9}),bk=new THREE.MeshStandardMaterial({color:0x1a1a1e,roughness:.6});
    for(const [r,y] of [[.42,.38],[.31,.98],[.22,1.43]]){const b=new THREE.Mesh(new THREE.SphereGeometry(r,18,12),wh);b.position.y=y;b.castShadow=true;S.add(b);}
    for(const x of [-.08,.08]){const e=new THREE.Mesh(new THREE.SphereGeometry(.025,6,4),bk);e.position.set(x,1.5,.19);S.add(e);}for(let k=0;k<3;k++){const bt=new THREE.Mesh(new THREE.SphereGeometry(.03,6,4),bk);bt.position.set(0,.9+k*.12,.29);S.add(bt);}
    const n=new THREE.Mesh(new THREE.ConeGeometry(.04,.22,8),new THREE.MeshStandardMaterial({color:0xff7a1a}));n.rotation.x=Math.PI/2;n.position.set(0,1.43,.3);S.add(n);
    const h1=new THREE.Mesh(new THREE.CylinderGeometry(.2,.2,.03,16),bk);h1.position.y=1.6;S.add(h1);const h2=new THREE.Mesh(new THREE.CylinderGeometry(.13,.13,.24,16),bk);h2.position.y=1.73;S.add(h2);
    const sc=new THREE.Mesh(new THREE.TorusGeometry(.2,.05,8,20),new THREE.MeshStandardMaterial({color:0xc8202a,roughness:.8}));sc.rotation.x=Math.PI/2;sc.position.y=1.24;S.add(sc);
    const am=new THREE.MeshStandardMaterial({color:0x4a2e1a});for(const s of [-1,1]){const a=new THREE.Mesh(new THREE.CylinderGeometry(.015,.02,.6,5),am);a.position.set(s*.42,1.08,0);a.rotation.z=s*1.0;S.add(a);}
    solid[Math.floor(sz)*MW+Math.floor(sx)]=7;if(typeof pfMergeModel==='function')try{pfMergeModel({root:S});}catch(e){}}
  // 10.60: Meydan ortasındaki yanıp sönen alçak dizi lambalar kaldırıldı — meydan temiz ve ferah
  xmPatchScene();}
function xmTick(dt){if(!XM.on)return;XM.t.value+=dt;const z=P&&state==='play'?zoneW(P.x,P.y):0,cave=DGZ(z);const want=cave?0:1;XM.u.value+=(want-XM.u.value)*Math.min(1,dt*2);
  if(XM.snow){XM.snow.visible=!cave&&z!==12&&CFG.weather!==false;XM.snow.material.uniforms.uC.value.copy(CAM3.position);}
  // Ağaç üzerindeki sıcak altın periler yumuşak nefes alır (göz yoran yanıp sönme yok)
  if(XM.tm){const t=XM.t.value;XM.tm.forEach((m,i)=>{const k=.82+.18*Math.sin(t*1.1+i*1.9);m.color.setHSL(.10,.88,.54+.14*k);});}
  if(XM.star)XM.star.rotation.y+=dt*.65;}
// ---- 10.60: Yılbaşı Ağacı Etkileşimi & Basit Ödüllü Kış Mini-Oyunu (Yıldız & Hediye Avı) ----
const XMG={open:false,run:false,score:0,combo:0,best:0,left:15,tm:null,sp:null,items:[]};
const XMG_CD=180000; // 3 dakika ödül bekleme süresi
function xmGameCdLeft(){let t=P&&P.xmLast||0;try{t=Math.max(t,+(localStorage.getItem('otk_xmlast_'+(P&&P.name||''))||0));}catch(e){}return t?Math.max(0,XMG_CD-(Date.now()-t)):0;}
function xmGameEnsure(){
  let el=document.getElementById('xmGame');if(el)return el;
  const st=document.createElement('style');st.textContent=`
#xmGame{position:fixed;left:50%;top:50%;transform:translate(-50%,-50%);z-index:48;width:min(510px,94vw);border-radius:12px;overflow:hidden;
  background:linear-gradient(180deg,#1f1812f8,#0e0b08fa);border:1px solid #b58d5288;box-shadow:0 0 0 1px #000,0 0 0 4px #16100a,0 0 0 5px #8a693866,0 24px 70px #000d;color:#f0e0be;font:500 13px 'Alegreya Sans',system-ui,sans-serif}
#xmGame[hidden]{display:none}
#xmGame .xmh{display:flex;align-items:center;justify-content:space-between;padding:12px 16px;background:linear-gradient(90deg,#6e181844,#1d1610 55%,#14281844);border-bottom:1px solid #9c794444}
#xmGame .xmh b{font:700 17px Cinzel,serif;letter-spacing:.05em;color:#ffe294;text-shadow:0 1px 4px #000}
#xmGame .xmh button{width:30px;height:30px;border-radius:6px;border:1px solid #9c794455;background:#120d09;color:#f0d8a8;cursor:pointer;font-size:15px}
#xmGame .xmb{padding:14px 16px;display:flex;flex-direction:column;gap:10px}
#xmGame .xmbar{display:flex;justify-content:space-between;align-items:center;gap:10px;padding:7px 12px;border-radius:8px;background:#0a0806aa;border:1px solid #6e553444;font-weight:700}
#xmGame .xmbar span{color:#a89678;font-size:11px;text-transform:uppercase;letter-spacing:.06em;margin-right:4px}
#xmGame .xmbar b{color:#ffe08a;font:700 15px Cinzel,serif}
#xmGame .xmstage{position:relative;height:265px;border-radius:10px;overflow:hidden;border:1px solid #8a6c4055;
  background:radial-gradient(ellipse at 50% 20%,#1b2c44,#0d1624 60%,#070c14);box-shadow:inset 0 0 36px #000a;user-select:none}
#xmGame .xmstage svg.treebg{position:absolute;inset:0;width:100%;height:100%;pointer-events:none;opacity:.88}
#xmGame .xmtok{position:absolute;width:46px;height:46px;margin:-23px 0 0 -23px;border-radius:50%;display:grid;place-items:center;font-size:24px;cursor:pointer;
  border:2px solid #ffd87a88;background:radial-gradient(circle at 35% 30%,#382a18ee,#140e08ee);box-shadow:0 0 14px #ffc85055,0 4px 10px #000b;
  animation:xmpop .18s ease-out;transition:transform .1s}
#xmGame .xmtok:hover{transform:scale(1.12)}
#xmGame .xmtok.bad{border-color:#ff5a4a99;background:radial-gradient(circle at 35% 30%,#3a1212ee,#160707ee);box-shadow:0 0 14px #ff403055}
#xmGame .xmpop{position:absolute;font:800 15px Cinzel,serif;pointer-events:none;text-shadow:0 2px 4px #000;animation:xmflt .7s ease-out forwards}
@keyframes xmpop{0%{transform:scale(.2);opacity:0}100%{transform:scale(1);opacity:1}}
@keyframes xmflt{0%{transform:translate(-50%,0);opacity:1}100%{transform:translate(-50%,-36px);opacity:0}}
#xmGame .xmfoot{display:flex;align-items:center;justify-content:space-between;gap:10px;flex-wrap:wrap}
#xmGame .xmbtn{cursor:pointer;border:1px solid #d4a652;border-radius:8px;padding:8px 18px;font:700 13px Cinzel,serif;letter-spacing:.05em;
  color:#1c1104;background:linear-gradient(180deg,#ffe9a8,#d89f38);box-shadow:0 3px 12px #0008}
#xmGame .xmbtn:disabled{opacity:.5;cursor:default}
#xmGame .xmrew{font-size:12px;color:#cbb892;line-height:1.45;background:#ffffff08;border:1px solid #7d613b33;border-radius:8px;padding:8px 10px}
#xmGame .xmrew b{color:#ffe08a}`;document.head.appendChild(st);
  el=document.createElement('div');el.id='xmGame';el.hidden=true;
  el.innerHTML=`<div class="xmh"><b>🎄 Yılbaşı Ağacı Şenliği</b><button id="xmgX" title="Kapat">✕</button></div>
    <div class="xmb">
      <div class="xmbar"><div><span>Puan</span><b id="xmgSc">0</b></div><div><span>Kombo</span><b id="xmgCb">×1</b></div><div><span>Süre</span><b id="xmgTm">15.0s</b></div></div>
      <div class="xmstage" id="xmgSt">
        <svg class="treebg" viewBox="0 0 460 265" preserveAspectRatio="xMidYMax meet">
          <polygon points="230,18 170,98 290,98" fill="#183f26" stroke="#2d6940" stroke-width="2"/>
          <polygon points="230,62 142,158 318,158" fill="#153822" stroke="#2a623c" stroke-width="2"/>
          <polygon points="230,112 110,232 350,232" fill="#12301d" stroke="#265836" stroke-width="2"/>
          <rect x="214" y="232" width="32" height="28" rx="3" fill="#4a2e18"/>
          <circle cx="230" cy="18" r="10" fill="#ffe282"/>
        </svg>
      </div>
      <div class="xmrew" id="xmgInfo">🎁 Hediye (<b>+15</b>) · ⭐ Yıldız (<b>+25</b>) · 🔔 Çan (<b>+10</b>) topla · 💣 Buz Kömürüne (<b>-20</b>) dokunma!<br>
        Ödüller: <b>60+</b> 1.200 Yang + İksir · <b>140+</b> 2.500 Yang + Kutsama · <b>220+</b> 4.000 Yang + Yılbaşı Hediyesi</div>
      <div class="xmfoot"><span id="xmgCd" style="font-size:12px;color:#b8a582"></span><button class="xmbtn" id="xmgGo">▶ Oyunu Başlat</button></div>
    </div>`;
  document.body.appendChild(el);
  el.querySelector('#xmgX').onclick=()=>xmGameClose();
  el.querySelector('#xmgGo').onclick=()=>xmGameStart();
  return el;}
function xmGameClearToks(){const st=document.getElementById('xmgSt');if(!st)return;st.querySelectorAll('.xmtok,.xmpop').forEach(n=>n.remove());}
function xmGameStop(){XMG.run=false;if(XMG.tm){clearInterval(XMG.tm);XMG.tm=null;}if(XMG.sp){clearInterval(XMG.sp);XMG.sp=null;}}
function xmGameClose(){xmGameStop();xmGameClearToks();XMG.open=false;const el=document.getElementById('xmGame');if(el)el.hidden=true;}
function xmGameUpdCd(){const c=document.getElementById('xmgCd');if(!c)return;const left=xmGameCdLeft();
  if(left>0){const s=Math.ceil(left/1000);c.textContent=`Sonraki ödül için ${Math.floor(s/60)}:${String(s%60).padStart(2,'0')} kaldı (pratik oynayabilirsin)`;}
  else c.textContent='Ödül hakkın hazır! · En iyi skor: '+(XMG.best||0);}
function xmGameOpen(){const el=xmGameEnsure();xmGameStop();xmGameClearToks();XMG.open=true;el.hidden=false;
  document.getElementById('xmgSc').textContent='0';document.getElementById('xmgCb').textContent='×1';document.getElementById('xmgTm').textContent='15.0s';
  document.getElementById('xmgGo').disabled=false;document.getElementById('xmgGo').textContent='▶ Oyunu Başlat';xmGameUpdCd();}
function xmGamePop(st,x,y,txt,col){const d=document.createElement('div');d.className='xmpop';d.style.left=x+'px';d.style.top=y+'px';d.style.color=col;d.textContent=txt;st.appendChild(d);setTimeout(()=>d.remove(),720);}
function xmGameStart(){if(XMG.run)return;const st=document.getElementById('xmgSt');if(!st)return;
  xmGameClearToks();XMG.run=true;XMG.score=0;XMG.combo=0;XMG.left=15;
  document.getElementById('xmgSc').textContent='0';document.getElementById('xmgCb').textContent='×1';document.getElementById('xmgGo').disabled=true;document.getElementById('xmgGo').textContent='Oynanıyor…';
  const spawn=()=>{if(!XMG.run)return;const w=st.clientWidth||440,h=st.clientHeight||265;
    const r=Math.random();const kind=r<.18?{ic:'💣',pts:-20,bad:1,life:1500}:r<.42?{ic:'⭐',pts:25,bad:0,life:1150}:r<.76?{ic:'🎁',pts:15,bad:0,life:1450}:{ic:'🔔',pts:10,bad:0,life:1600};
    const row=Math.random();const y=46+row*(h-86);const halfW=48+row*118;const x=w/2+(Math.random()*2-1)*halfW;
    const b=document.createElement('button');b.type='button';b.className='xmtok'+(kind.bad?' bad':'');b.style.left=x+'px';b.style.top=y+'px';b.textContent=kind.ic;
    let dead=false;const kill=()=>{if(dead)return;dead=true;b.remove();};
    b.addEventListener('pointerdown',e=>{e.stopPropagation();if(!XMG.run||dead)return;kill();
      if(kind.bad){XMG.combo=0;XMG.score=Math.max(0,XMG.score+kind.pts);try{AU.play('err');}catch(x){}xmGamePop(st,x,y,'-20','#ff6a5a');}
      else{XMG.combo++;const mult=XMG.combo>=6?2:XMG.combo>=3?1.5:1;const add=Math.round(kind.pts*mult);XMG.score+=add;try{AU.play('coin');}catch(x){}xmGamePop(st,x,y,'+'+add,mult>1?'#ffe066':'#9effa8');}
      document.getElementById('xmgSc').textContent=XMG.score;document.getElementById('xmgCb').textContent='×'+(XMG.combo>=6?2:XMG.combo>=3?1.5:1);});
    st.appendChild(b);setTimeout(kill,kind.life);};
  spawn();XMG.sp=setInterval(spawn,480);
  const t0=performance.now();
  XMG.tm=setInterval(()=>{const rem=Math.max(0,15-(performance.now()-t0)/1000);XMG.left=rem;
    const tm=document.getElementById('xmgTm');if(tm)tm.textContent=rem.toFixed(1)+'s';
    if(rem<=0)xmGameFinish();},80);}
function xmGameFinish(){xmGameStop();xmGameClearToks();const sc=XMG.score;if(sc>XMG.best)XMG.best=sc;
  const btn=document.getElementById('xmgGo');if(btn){btn.disabled=false;btn.textContent='↻ Tekrar Oyna';}
  const info=document.getElementById('xmgInfo');
  if(!P){xmGameUpdCd();return;}
  if(xmGameCdLeft()>0){if(info)info.innerHTML=`<b>Skorun: ${sc} puan!</b> (En iyi: ${XMG.best}) · Ödül bekleme süresi dolunca tekrar ödül kazanabilirsin.`;xmGameUpdCd();return;}
  P.xmLast=Date.now();try{localStorage.setItem('otk_xmlast_'+(P.name||''),String(P.xmLast));}catch(e){}const got=[];let gold=350;
  if(sc>=220){gold=4000;if(addItem(mkItem('xm_gift')))got.push('Yılbaşı Hediyesi');if(addItem(mkItem('s_bless')))got.push('Kutsama Kağıdı');}
  else if(sc>=140){gold=2500;if(addItem(mkItem('s_bless')))got.push('Kutsama Kağıdı');if(addItem(mkItem(P.lvl<14?'p_red_m':'p_red_l',{count:5})))got.push('5× Kırmızı İksir');}
  else if(sc>=60){gold=1200;if(addItem(mkItem(P.lvl<14?'p_red_m':'p_red_l',{count:5})))got.push('5× Kırmızı İksir');if(addItem(mkItem('p_blue_m',{count:3})))got.push('3× Mavi İksir');}
  else{gold=350;if(addItem(mkItem('p_red_s',{count:3})))got.push('3× Kırmızı İksir');}
  P.gold+=gold;try{AU.play('upOk');burst(P.x,P.y-26,'#ffd56b',22,150,.85,3);refreshUI();save();}catch(e){}
  const msg=`+${fmt(gold)} Yang${got.length?' + '+got.join(' + '):''}`;
  if(info)info.innerHTML=`🎉 <b>Tebrikler! ${sc} puan</b> — Ödülün verildi: <b>${msg}</b>`;
  toast('Yılbaşı Ağacı Ödülü',msg);log(`🎄 Yılbaşı Ağacı Mini-Oyunu (${sc} puan): ${msg}`,'gold');xmGameUpdCd();}
// Ağaca tıklama (pickAt + openNpc) ve yakındayken E tuşu desteği
{const pa=pickAt;pickAt=function(sx,sy){const r=pa(sx,sy);try{if(XM.pos&&near(XM.pos.x,XM.pos.y,40)){const p=scr(XM.pos.x,XM.pos.y,2.2);
  if(p&&hyp(p[0]-sx,p[1]-sy)<Math.max(42,2.1*p[2]))return {kind:'npc',o:{id:'xm_tree',name:'Yılbaşı Ağacı',x:XM.pos.x,y:XM.pos.y}};}}catch(e){}return r;};}
{const on=openNpc;openNpc=function(n){if(n&&n.id==='xm_tree'){curNpc=null;P.target=null;P.auto=false;xmGameOpen();try{AU.play('open');}catch(e){}return;}return on(n);};}
addEventListener('keydown',e=>{if(e.code==='Escape'&&XMG.open){xmGameClose();e.stopPropagation();}else if(e.code==='KeyE'&&!XMG.open&&P&&state==='play'&&XM.pos&&!(e.target&&/INPUT|TEXTAREA/.test(e.target.tagName))&&hyp(P.x-XM.pos.x,P.y-XM.pos.y)<3.8*T){xmGameOpen();}});
if(XM.on){
  {const bw=buildWorldProps;buildWorldProps=function(){const r=bw.apply(this,arguments);try{xmSnow();xmVillage();}catch(e){console.warn('xm',e);}return r;};}
  {const km=koyMat;koyMat=function(m){const r=km(m);xmPatch(r);return r;};}
  koyWhen(()=>setTimeout(()=>{try{xmPatchScene();}catch(e){}},50));
  {const us=updSkfx;updSkfx=function(dt){us(dt);try{xmTick(dt);}catch(e){}};}
  {const rl=rollLoot;rollLoot=function(m){const o=rl(m);if(!m.ore&&Math.random()<(m.boss?.22:m.metin?.10:m.elite?.025:.004))o.push({item:mkItem('xm_gift')});return o;};}

}
// gift boxes: the item always exists (saved gifts open after the event too); they only drop while it runs
  defItem('xm_gift',{name:'Yılbaşı Hediyesi',type:'box',dg:'xmas',d:'Kar tanesi desenli bir hediye kutusu. İçinden Yang, iksir, efsun, taş ve şansın varsa güçlü bir eşya çıkar.',price:500,stack:1});
  {const ob=openBox;openBox=function(k){if(k!=='xmas')return ob(k);const L=P.lvl,got=[];const gold=Math.round(rint(L*60,L*160)+300);P.gold+=gold;
    const add=it=>{if(addItem(it))got.push(it);};add(mkItem(L<14?'p_red_m':'p_red_l',{count:rint(3,6)}));
    const r=Math.random();if(r<.04)add(mkItem('e_change'));else if(r<.42)add(mkItem('s_bless'));else if(r<.72)add(mkItem(pick(Object.keys(STONES))));else if(r<.92)add(genEquip(L+2,true));else add(mkItem(Math.random()<.15?'e_rare':'b_skill'));
    AU.play('upOk');burst(P.x,P.y-30,'#ff5a4a',24,200,.9,3.4);burst(P.x,P.y-30,'#ffffff',30,160,1.1,2.6);fx.push({k:'pillar',x:P.x,y:P.y,t:.9,max:.9,col:'#ffd56b'});
    toast('Yılbaşı Hediyesi',got.map(itName).join(' · '));log(`Hediyeden: ${fmt(gold)} Yang${got.length?', '+got.map(itName).join(', '):''}`,'gold');refreshUI();};}
  {const bp=boxPreview;boxPreview=function(k){return k==='xmas'?'<div class="ct" style="margin-top:4px">Yılbaşı etkinliği · 20 Ocak\'a kadar</div>':bp(k);};}
// ---- winter UI: snow caps, garland over the action bar, snowfall on the menus, event ribbon
function xmUI(){if(!XM.on||document.getElementById('xmSnowC'))return;document.body.classList.add('xmas');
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
