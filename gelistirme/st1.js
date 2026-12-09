// ================= SAHNE v1 (10.7.0): lobi ve karakter oluşturma sahnesi =================
// Lobide ve karakter oluşturmada dünya gizlenir, karakter kendi sahnesinde durur: gün batımında bozkır (katmanlı dağlar, uzak otağlar,
// bulutlar, yıldızlar — tek gölgelendirici), arazi dokulu zemin, rün halkalı taş kürsü, iki mangal ateşi, iki tuğ, yükselen korlar.
// Karakter sürükleyerek döndürülür; sınıf değişince gösteri hareketi yapar. Lobide dört sınıf sırayla sahneye çıkar.
const ST={vill:true,g:null,on:false,hid:[],spin:0,spinV:0,drag:null,cls:null,showT:0,lobbyT:0,lobbyCls:'war',u:{uT:{value:0},uCol:{value:new THREE.Color('#e8b04a')}},fires:[],ok:false};
const ST_COL={war:'#ffb347',nin:'#7fe0ff',sura:'#c07aff',sham:'#7dffb0'};
function stActive(){return (state==='create'||(state==='menu'&&!CINE.on))&&CFG.lobiSahne!==false&&typeof ZM!=='undefined'&&ZM.ok&&!!TMESH;}
function stLayerMat(top,side,sc,opt={}){const m=new THREE.MeshLambertMaterial({color:opt.col||0xffffff});m.userData.xm=1;
  m.onBeforeCompile=sh=>{Object.assign(sh.uniforms,{zC:{value:ZM.C},zN:{value:ZM.N},uFade:{value:opt.fade||0}});
    sh.vertexShader='varying vec3 sWP;varying vec3 sN;varying vec2 sUV;\n'+sh.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\nsN=normalize((modelMatrix*vec4(normal,0.)).xyz);sWP=(modelMatrix*vec4(position,1.)).xyz;sUV=uv;');
    sh.fragmentShader='precision highp sampler2DArray;uniform sampler2DArray zC,zN;uniform float uFade;varying vec3 sWP;varying vec3 sN;varying vec2 sUV;vec2 sNr=vec2(0.);\n'+sh.fragmentShader
      .replace('#include <map_fragment>',`#include <map_fragment>
{bool tp=sN.y>.5;vec3 q=tp?vec3(sWP.xz*${sc.toFixed(3)},${top}.):vec3(sUV*vec2(${opt.su||8}.,${opt.sv||1}.),${side}.);vec3 c=texture(zC,q).rgb;vec3 nn=texture(zN,q).rgb;
 ${opt.mix!=null?`if(tp){vec3 q2=vec3(sWP.xz*${(sc*.61).toFixed(3)}+.3,${opt.mix}.);float k=smoothstep(.35,.65,texture(zN,vec3(sWP.xz*.05,3.)).b);c=mix(c,texture(zC,q2).rgb,k);}`:''}
 diffuseColor.rgb*=c;sNr=nn.rg*2.-1.;
 if(uFade>0.){float d=length(sWP.xz-vec2(${VCX}.0,${VCY+1.6}));diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.16,.1,.08),smoothstep(6.,uFade,d)*.85);}}`)
      .replace('#include <normal_fragment_maps>',`#include <normal_fragment_maps>
{vec3 gN=normalize(sN);vec3 T=normalize(abs(gN.y)>.5?vec3(1.,0.,0.)-gN*gN.x:cross(vec3(0.,1.,0.),gN));vec3 B=cross(T,gN);normal=normalize((viewMatrix*vec4(normalize(gN+(T*sNr.x-B*sNr.y)*.9),0.)).xyz);}`);};
  m.customProgramCacheKey=()=>'st'+top+side+sc+(opt.fade||0)+(opt.mix||'');return m;}
function stRuneTex(){const S=1024,c=document.createElement('canvas');c.width=c.height=S;const g=c.getContext('2d'),C=S/2;
  g.translate(C,C);g.strokeStyle='#fff';g.lineCap='round';g.lineJoin='round';
  g.lineWidth=5;g.beginPath();g.arc(0,0,C*.96,0,TAU);g.stroke();g.lineWidth=2.5;g.beginPath();g.arc(0,0,C*.9,0,TAU);g.stroke();g.beginPath();g.arc(0,0,C*.7,0,TAU);g.stroke();g.lineWidth=4;g.beginPath();g.arc(0,0,C*.64,0,TAU);g.stroke();
  // Göktürk-like rune strokes around the band
  const N=36;for(let i=0;i<N;i++){g.save();g.rotate(i/N*TAU);g.translate(0,-C*.8);const h=hash(i*7,3),w=C*.05,ht=C*.075;g.lineWidth=7;g.beginPath();
    const k=Math.floor(h*6);if(k===0){g.moveTo(-w*.5,-ht);g.lineTo(-w*.5,ht);g.moveTo(-w*.5,0);g.lineTo(w*.5,-ht);g.moveTo(-w*.5,0);g.lineTo(w*.5,ht);}
    else if(k===1){g.moveTo(0,-ht);g.lineTo(0,ht);g.moveTo(0,-ht*.4);g.lineTo(w*.6,-ht);g.moveTo(0,ht*.4);g.lineTo(-w*.6,ht);}
    else if(k===2){g.moveTo(-w*.6,-ht);g.lineTo(0,0);g.lineTo(w*.6,-ht);g.moveTo(0,0);g.lineTo(0,ht);}
    else if(k===3){g.moveTo(-w*.5,ht);g.lineTo(-w*.5,-ht);g.lineTo(w*.5,-ht*.2);g.lineTo(-w*.5,ht*.4);}
    else if(k===4){g.moveTo(-w*.6,-ht);g.lineTo(w*.6,ht);g.moveTo(w*.6,-ht);g.lineTo(-w*.6,ht);g.moveTo(0,-ht);g.lineTo(0,-ht*.3);}
    else{g.moveTo(0,-ht);g.lineTo(0,ht);g.moveTo(-w*.6,-ht*.5);g.lineTo(0,0);g.lineTo(-w*.6,ht*.5);}
    g.stroke();g.restore();}
  // inner ram-horn rosette
  for(let i=0;i<8;i++){g.save();g.rotate(i/8*TAU);g.lineWidth=6;g.beginPath();g.moveTo(0,-C*.3);g.bezierCurveTo(C*.12,-C*.52,C*.26,-C*.4,C*.18,-C*.3);g.bezierCurveTo(C*.12,-C*.24,C*.08,-C*.32,C*.12,-C*.35);g.stroke();
    g.beginPath();g.moveTo(0,-C*.3);g.bezierCurveTo(-C*.12,-C*.52,-C*.26,-C*.4,-C*.18,-C*.3);g.bezierCurveTo(-C*.12,-C*.24,-C*.08,-C*.32,-C*.12,-C*.35);g.stroke();g.restore();}
  g.lineWidth=3;g.beginPath();g.arc(0,0,C*.2,0,TAU);g.stroke();
  const t=new THREE.CanvasTexture(c);t.anisotropy=8;return t;}
function stBannerTex(col){const c=document.createElement('canvas');c.width=128;c.height=320;const g=c.getContext('2d');
  const gr=g.createLinearGradient(0,0,0,320);gr.addColorStop(0,'#7a1a14');gr.addColorStop(1,'#3a0a08');g.fillStyle=gr;g.beginPath();g.moveTo(0,0);g.lineTo(128,0);g.lineTo(128,280);g.lineTo(64,320);g.lineTo(0,280);g.closePath();g.fill();
  g.strokeStyle='#e8c070';g.lineWidth=5;g.strokeRect(10,10,108,262);
  // stylised wolf head (bozkurt) in gold
  g.fillStyle='#e8c070';g.beginPath();g.moveTo(64,70);g.lineTo(84,52);g.lineTo(88,86);g.lineTo(104,118);g.lineTo(80,128);g.lineTo(70,150);g.lineTo(58,150);g.lineTo(48,128);g.lineTo(24,118);g.lineTo(40,86);g.lineTo(44,52);g.closePath();g.fill();
  g.fillStyle='#3a0a08';g.beginPath();g.arc(54,104,4,0,TAU);g.arc(74,104,4,0,TAU);g.fill();
  g.strokeStyle='#e8c070';g.lineWidth=4;for(let i=0;i<3;i++){g.beginPath();g.moveTo(30,180+i*26);g.lineTo(64,166+i*26);g.lineTo(98,180+i*26);g.stroke();}
  const t=new THREE.CanvasTexture(c);t.colorSpace=THREE.SRGBColorSpace;return t;}
function stBuild(){if(ST.g)return;const G=new THREE.Group();G.position.set(VCX,0,VCY+1.6);G.visible=false;G.userData.noSnow=1;ST.g=G;SC.add(G);const U=ST.u;
  // --- backdrop: sky, clouds, layered mountains, hills with distant yurts and standards (procedural)
  const bm=new THREE.ShaderMaterial({side:THREE.BackSide,fog:false,depthWrite:false,uniforms:{uT:U.uT},
    vertexShader:'varying vec3 vP;void main(){vP=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
    fragmentShader:`uniform float uT;varying vec3 vP;
float h1(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}
float n2(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h1(i),h1(i+vec2(1,0)),f.x),mix(h1(i+vec2(0,1)),h1(i+vec2(1,1)),f.x),f.y);}
float fbm(vec2 p){float v=0.,a=.5;for(int i=0;i<5;i++){v+=a*n2(p);p=p*2.07+vec2(3.1,1.7);a*=.5;}return v;}
float ridge(float az,float k,float s){vec2 c=vec2(cos(az),sin(az))*k+s;return fbm(c);}
void main(){float az=atan(vP.z,vP.x);float el=(vP.y+12.6)/28.;
  // sky
  vec3 top=vec3(.03,.06,.16),mid=vec3(.42,.2,.3),hor=vec3(1.,.6,.26);
  vec3 c=mix(hor,mid,smoothstep(-.02,.2,el));c=mix(c,top,smoothstep(.16,.75,el));
  float sa=cos(az+1.85);c+=vec3(1.,.55,.25)*pow(max(sa,0.),6.)*exp(-max(el,0.)*7.)*.9;c+=vec3(1.,.8,.5)*pow(max(sa,0.),60.)*exp(-max(el+.01,0.)*30.)*1.5;
  float st=step(.9975,h1(floor(vec2(az*260.,el*260.))))*smoothstep(.25,.6,el);c+=vec3(.9,.95,1.)*st*(.6+.4*sin(uT*2.+az*90.));
  float cl=fbm(vec2(az*2.2+uT*.004,el*9.))*smoothstep(.02,.12,el)*smoothstep(.45,.15,el);c=mix(c,vec3(.5,.24,.3)+vec3(.7,.4,.15)*pow(max(sa,0.),2.),smoothstep(.42,.72,cl)*.75);
  // mountain layers (far → near)
  float m3=.075+ridge(az,2.6,1.)*.13;float m2=.045+ridge(az,4.1,7.)*.09;float m1=.012+ridge(az,6.3,13.)*.045;
  if(el<m3){float sn=smoothstep(m3-.035,m3-.01,el)*step(.11,m3);c=mix(vec3(.25,.2,.36),vec3(.62,.52,.66),sn*.8)+vec3(.35,.18,.1)*pow(max(sa,0.),4.)*.4;c=mix(c,hor*.7,.25);}
  if(el<m2){c=vec3(.14,.1,.2)+vec3(.3,.14,.08)*pow(max(sa,0.),4.)*.5;c=mix(c,hor*.55,.18*smoothstep(m2-.05,m2,el));}
  if(el<m1){c=vec3(.07,.055,.07);
    // distant yurts with warm doorways and a few horse-tail standards
    for(int i=0;i<7;i++){float ca=float(i)*.9+.4+sin(float(i)*3.)*.2;float dx=(az-ca)*26.;float dy=(el-m1)*26.;float r=.55+fract(float(i)*.37)*.3;
      if(abs(dx)<r*1.6){float dome=(dx*dx)/(r*r*1.9)+(dy-r*.45)*(dy-r*.45)/(r*r*.36);if(dy>-r*.1&&(dome<1.||(abs(dx)<r*1.28&&dy<r*.5))){c=vec3(.045,.035,.04);if(abs(dx)<r*.22&&dy<r*.42)c=vec3(1.,.55,.2)*(.7+.3*sin(uT*3.+float(i)));}}
      float px=(az-ca-.35)*26.;if(abs(px)<.04&&dy<r*3.)c=vec3(.04);if(abs(px)<.18&&dy>r*2.4&&dy<r*3.1&&abs(px)<.18-(dy-r*2.4)*.15)c=vec3(.05);}
  }
  if(el<-.004){float gk=smoothstep(-.004,-.12,el);c=mix(vec3(.09,.06,.05),vec3(.05,.04,.035),gk);}
  gl_FragColor=vec4(c,1.);}`});
  const bd=new THREE.Mesh(new THREE.CylinderGeometry(28,28,48,128,1,true),bm);ST.set=[bd];bd.position.y=14;bd.renderOrder=-2;bd.frustumCulled=false;G.add(bd);
  // --- ground: steppe + grass texture, fading into the dusk at the edge
  const gr=new THREE.Mesh(new THREE.CircleGeometry(27,96),stLayerMat(7,7,.32,{mix:0,fade:24}));gr.rotation.x=-Math.PI/2;gr.position.y=-.21;gr.receiveShadow=true;G.add(gr);ST.set.push(gr);
  // --- dais: stepped stone, bronze inlay, glowing rune circle
  const d1=new THREE.Mesh(new THREE.CylinderGeometry(1.62,1.78,.14,72),stLayerMat(3,4,.55,{su:10}));d1.position.y=-.07;d1.receiveShadow=d1.castShadow=true;G.add(d1);
  const d0=new THREE.Mesh(new THREE.CylinderGeometry(2.1,2.25,.08,72),stLayerMat(3,4,.55,{su:12,col:0xbbb2a6}));d0.position.y=-.17;d0.receiveShadow=true;G.add(d0);
  const brz=new THREE.MeshStandardMaterial({color:0xc4914a,metalness:.85,roughness:.35});brz.userData.xm=1;
  const tor=new THREE.Mesh(new THREE.TorusGeometry(1.66,.035,10,96),brz);tor.rotation.x=Math.PI/2;tor.position.y=.0;G.add(tor);
  const rt=stRuneTex();const rm=new THREE.ShaderMaterial({transparent:true,depthWrite:false,blending:THREE.AdditiveBlending,uniforms:{map:{value:rt},uT:U.uT,uCol:U.uCol},
    vertexShader:'varying vec2 vUv;void main(){vUv=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
    fragmentShader:'uniform sampler2D map;uniform float uT;uniform vec3 uCol;varying vec2 vUv;void main(){vec2 p=vUv-.5;float a=atan(p.y,p.x);float r=length(p)*2.;float m=texture2D(map,vUv).r;'+
      'float sweep=.55+.45*pow(.5+.5*sin(a*2.-uT*1.4),6.);float pulse=.8+.2*sin(uT*2.2);vec3 c=uCol*m*sweep*pulse*1.6+uCol*smoothstep(1.,.2,r)*.05*pulse;gl_FragColor=vec4(c,1.);}'});
  const ring=new THREE.Mesh(new THREE.PlaneGeometry(3.1,3.1),rm);ring.rotation.x=-Math.PI/2;ring.position.y=.006;ring.renderOrder=2;G.add(ring);ST.ring=ring;
  // soft light pool on the dais
  const pool=new THREE.Mesh(new THREE.CircleGeometry(2.4,48),new THREE.ShaderMaterial({transparent:true,depthWrite:false,blending:THREE.AdditiveBlending,uniforms:{uCol:U.uCol},
    vertexShader:'varying vec2 vUv;void main(){vUv=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',fragmentShader:'uniform vec3 uCol;varying vec2 vUv;void main(){float r=length(vUv-.5)*2.;gl_FragColor=vec4(uCol*pow(1.-r,2.)*.12,1.);}'}));
  pool.rotation.x=-Math.PI/2;pool.position.y=.01;G.add(pool);
  // --- braziers with fire
  const iron=new THREE.MeshStandardMaterial({color:0x2a2420,metalness:.7,roughness:.55});iron.userData.xm=1;
  const fireM=new THREE.ShaderMaterial({transparent:true,depthWrite:false,blending:THREE.AdditiveBlending,uniforms:{uT:U.uT,uS:{value:500}},
    vertexShader:`attribute float aR;uniform float uT;uniform float uS;varying float vL;void main(){float t=fract(uT*(.55+aR*.5)+aR*7.);vec3 p=position;p.y+=t*.95;p.x+=sin(uT*3.+aR*30.)*.06*t+(aR-.5)*.18*(1.-t);p.z+=cos(uT*2.6+aR*20.)*.06*t;
      vL=1.-t;vec4 mv=modelViewMatrix*vec4(p,1.);gl_PointSize=(.09+.2*(1.-t)*(1.-t))*uS/max(.5,-mv.z);gl_Position=projectionMatrix*mv;}`,
    fragmentShader:'varying float vL;void main(){float d=length(gl_PointCoord-.5)*2.;float a=smoothstep(1.,0.,d)*vL;vec3 c=mix(vec3(.9,.18,.02),vec3(1.,.62,.18),vL*vL);gl_FragColor=vec4(c*a*.55,1.);}'});
  for(const sx of [-1,1]){const B=new THREE.Group();B.position.set(sx*2.75,0,-1.05);G.add(B);ST.set.push(B);
    for(let k=0;k<3;k++){const a=k/3*TAU;const l=new THREE.Mesh(new THREE.CylinderGeometry(.025,.03,1.15,6),iron);l.position.set(Math.cos(a)*.22,.52,Math.sin(a)*.22);l.rotation.z=Math.cos(a)*.22;l.rotation.x=-Math.sin(a)*.22;l.castShadow=true;B.add(l);}
    const bowl=new THREE.Mesh(new THREE.LatheGeometry([new THREE.Vector2(0,0),new THREE.Vector2(.16,.02),new THREE.Vector2(.3,.12),new THREE.Vector2(.36,.22),new THREE.Vector2(.33,.23)],24),brz);bowl.position.y=1.02;bowl.castShadow=true;B.add(bowl);
    const coal=new THREE.Mesh(new THREE.CircleGeometry(.31,20),new THREE.MeshBasicMaterial({color:0xff6a20}));coal.rotation.x=-Math.PI/2;coal.position.y=1.22;B.add(coal);
    const n=90,pos=new Float32Array(n*3),ar=new Float32Array(n);for(let i=0;i<n;i++){const a=R()*TAU,r=R()*.2;pos[i*3]=Math.cos(a)*r;pos[i*3+1]=1.2;pos[i*3+2]=Math.sin(a)*r;ar[i]=R();}
    const fg=new THREE.BufferGeometry();fg.setAttribute('position',new THREE.BufferAttribute(pos,3));fg.setAttribute('aR',new THREE.BufferAttribute(ar,1));const F=new THREE.Points(fg,fireM);F.frustumCulled=false;F.renderOrder=3;B.add(F);
    const L=new THREE.PointLight(0xff8a3a,5,9,1.6);L.position.set(0,1.6,0);B.add(L);ST.fires.push(L);}
  // --- tuğ standards with banners
  const wood=new THREE.MeshStandardMaterial({color:0x4a3020,roughness:.8});wood.userData.xm=1;const hair=new THREE.MeshStandardMaterial({color:0x1a1410,roughness:1});hair.userData.xm=1;
  const banM=new THREE.MeshStandardMaterial({map:stBannerTex(),side:THREE.DoubleSide,roughness:.9});banM.userData.xm=1;
  banM.onBeforeCompile=sh=>{sh.uniforms.uT=U.uT;sh.vertexShader='uniform float uT;\n'+sh.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\nfloat sw=(.5-uv.y);transformed.z+=sin(uT*1.6+position.x*2.+uv.y*3.)*.08*(1.-uv.y)+sin(uT*2.7+uv.y*5.)*.03;');};
  for(const sx of [-1,1]){const T=new THREE.Group();T.position.set(sx*3.9,0,-2.9);T.rotation.y=-sx*.35;G.add(T);ST.set.push(T);
    const p=new THREE.Mesh(new THREE.CylinderGeometry(.04,.05,4.2,8),wood);p.position.y=2.1;p.castShadow=true;T.add(p);
    const orb=new THREE.Mesh(new THREE.SphereGeometry(.09,16,12),brz);orb.position.y=4.25;T.add(orb);
    const cr=new THREE.Mesh(new THREE.TorusGeometry(.13,.022,8,24,Math.PI*1.3),brz);cr.position.y=4.42;cr.rotation.z=Math.PI*.85;T.add(cr);
    const tail=new THREE.Mesh(new THREE.ConeGeometry(.2,.9,12,1,true),hair);tail.position.y=3.72;tail.rotation.x=Math.PI;T.add(tail);
    const ban=new THREE.Mesh(new THREE.PlaneGeometry(.75,1.9,6,12),banM);ban.position.set(.4,2.45,0);ban.castShadow=true;T.add(ban);}
  // --- rising embers and dust around the hero
  const en=140,ep=new Float32Array(en*3),er=new Float32Array(en);for(let i=0;i<en;i++){const a=R()*TAU,r=.6+R()*4.5;ep[i*3]=Math.cos(a)*r;ep[i*3+1]=0;ep[i*3+2]=Math.sin(a)*r-.6;er[i]=R();}
  const eg=new THREE.BufferGeometry();eg.setAttribute('position',new THREE.BufferAttribute(ep,3));eg.setAttribute('aR',new THREE.BufferAttribute(er,1));
  const em=new THREE.ShaderMaterial({transparent:true,depthWrite:false,blending:THREE.AdditiveBlending,uniforms:{uT:U.uT,uCol:U.uCol,uS:{value:500}},
    vertexShader:`attribute float aR;uniform float uT,uS;varying float vA;void main(){float t=fract(uT*(.035+aR*.05)+aR);vec3 p=position;p.y=t*4.2;p.x+=sin(uT*.6+aR*40.)*.35;p.z+=cos(uT*.5+aR*30.)*.3;
      vA=smoothstep(0.,.1,t)*smoothstep(1.,.6,t);vec4 mv=modelViewMatrix*vec4(p,1.);gl_PointSize=(.05+aR*.06)*uS/max(.5,-mv.z);gl_Position=projectionMatrix*mv;}`,
    fragmentShader:'uniform vec3 uCol;varying float vA;void main(){float d=length(gl_PointCoord-.5)*2.;gl_FragColor=vec4(mix(vec3(1.,.55,.2),uCol,.35)*smoothstep(1.,0.,d)*vA*1.4,1.);}'});
  const E=new THREE.Points(eg,em);E.frustumCulled=false;E.renderOrder=4;G.add(E);
  // --- class rim light and a soft warm fill
  ST.rim=new THREE.PointLight(0xffffff,6,7,1.4);ST.rim.position.set(0,2.2,-1.7);G.add(ST.rim);
  ST.fill=new THREE.PointLight(0xffd8b0,5,10,1.4);ST.fill.position.set(-1.8,2.4,3.2);G.add(ST.fill);
  G.traverse(o=>{if(o.material)o.userData.noSnow=1;});
  ST.ok=true;}
// world is hidden (not changed) for the frames the stage is drawn
{const rf=renderFinal;renderFinal=function(env){if(!ST.on)return rf(env);if(ST.vill){R3.shadowMap.needsUpdate=true;const mv=typeof MIST!=='undefined'&&MIST.visible;if(mv)MIST.visible=false;try{return rf(env);}finally{if(mv)MIST.visible=true;}}const hero=LIVE.get(SHOWK);const hr=hero&&hero.R.root;ST.hid.length=0;
  for(const o of SC.children){if(o===ST.g||o===hr||o.isLight||!o.visible)continue;o.visible=false;ST.hid.push(o);}
  R3.shadowMap.needsUpdate=true;try{return rf(env);}finally{for(const o of ST.hid)o.visible=true;ST.hid.length=0;}};}
{const ae=applyEnv;applyEnv=function(env,tx,tz){ae(env,tx,tz);if(!ST.on)return;SC.fog.near=ST.vill?45:300;SC.fog.far=ST.vill?150:600;if(CAM3.far!==80){CAM3.far=80;CAM3.updateProjectionMatrix();}};}
{const el=envLight;envLight=function(){if(ST.on)return ST.vill?{dark:.2,tint:[10,16,44],h:18.15,golden:1,sunX:0,z:0,menu:1}:{dark:.05,tint:[10,16,44],h:17.2,golden:1,sunX:0,z:0,menu:1};return el();};}
// lobby: the four classes take turns on the dais; drawn through the same showcase slot as character creation
{const sw=sweepModels;sweepModels=function(){if(ST.on&&state==='menu'&&!stMap()){ST.lobbyT-=FRAMEDT||.016;if(ST.lobbyT<=0){const ks=Object.keys(CLS);ST.lobbyCls=ST.cls?ks[(ks.indexOf(ST.lobbyCls)+1)%ks.length]:ST.lobbyCls;ST.lobbyT=11;}
    const k=ST.lobbyCls,c=CLS[k],w=ITEMS[c.start.replace('0','5')]||ITEMS[c.start];const ap={cls:k,body:c.body,trim:c.trim,skin:c.skin,hair:c.hair,hs:c.hs,cape:c.cape,scarf:c.scarf,robe:c.robe,pants:c.pants,wsub:w.sub,wtier:w.tier,wplus:7,pauld:1,plate:1};
    const Rh=useModel(SHOWK,'S:'+k,()=>buildHuman(ap));Rh.root.position.set(VCX,0,VCY+1.6);animHuman(Rh,{face:Math.PI/2,walk:0,moving:false,swing:0,combo:0,cast:0,seed:2});}
  return sw();};}
// hero turn (drag), class show-off moves
{const ah=animHuman;animHuman=function(R,st,dt){const L=LIVE.get(SHOWK);if(ST.on&&L&&L.R===R){st=Object.assign({},st,{swing:0,face:Math.PI/2-.35+ST.spin});}
  const r=ah(R,st,dt);if(ST.on&&L&&L.R===R){const k=state==='menu'?ST.lobbyCls:selCls;if(ST.cls!==k){ST.cls=k;ST.showT=.55;}
    if(ST.showT>0){ST.showT-=FRAMEDT||.016;if(ST.showT<=0)stShow(R,k);}}return r;};}
function stShow(R,k){if(typeof mxPlay!=='function')return;const P2=(n,d,o)=>mxPlay(R,n,d,o)||mxPlay(R,'mx:'+n,d,o);
  const seq={war:[['Great Sword Slash',1.1],['Victory Idle',2.2,{full:true}]],nin:[['Sword And Shield Slash',.9],['Standing Draw Arrow',1.4]],sura:[['Standing 1H Magic Attack 02',1.2],['Victory Idle',2,{full:true}]],sham:[['Standing 2H Magic Area Attack 02',1.6],['Standing 2H Magic Attack 01',1.2]]}[k]||[['Victory Idle',2,{full:true}]];
  let t=0;for(const [n,d,o] of seq){setTimeout(()=>{const L=LIVE.get(SHOWK);if(L&&L.R===R&&ST.on)P2(n,d,o);},t*1000);t+=d+.25;}}
// camera: lobby frames the hero to the right of the menu; creation keeps its own framing, a touch wider
{const uc=updateCamera;updateCamera=function(dt){uc(dt);if(!(ST.on&&state==='menu'))return;if(stMap()){stMapCam();return;}const hx=VCX,hz=VCY+1.6,a=.28+Math.sin(now*.12)*.06,d=W<H?8.4:6.6;
    CAM3.position.set(hx+Math.sin(a)*d,1.75,hz+Math.cos(a)*d);CAM3.lookAt(hx,1.12,hz);CAM3.setViewOffset(W,H,W<900?0:-W*.17,H*.03,W,H);CAM3.updateMatrixWorld();};}
function stTick(dt){const on=stActive();if(on&&!ST.g)stBuild();if(!ST.g)return;
  if(ST.set)for(const o of ST.set)o.visible=!ST.vill;
  if(ST.g&&ST.on)ST.g.visible=!stMap();
  if(on!==ST.on){ST.on=on;ST.g.visible=on;document.body.classList.toggle('st-on',on);if(on){ST.cls=null;ST.lobbyT=11;ST.spin=0;}}
  {const pl=document.getElementById('stCls');if(pl){const vis=on&&state==='menu'&&!stMap();pl.hidden=!vis;if(vis&&pl.dataset.k!==ST.lobbyCls){const c=CLS[ST.lobbyCls];pl.dataset.k=ST.lobbyCls;pl.style.setProperty('--cc',ST_COL[ST.lobbyCls]);pl.innerHTML=`<small>${c.role||''}</small><b>${c.n}</b>`;pl.classList.remove('in');void pl.offsetWidth;pl.classList.add('in');}}}
  if(!on)return;const t=ST.u.uT.value+=dt;const col=ST_COL[state==='menu'?ST.lobbyCls:selCls]||'#ffb347';ST.u.uCol.value.lerp(new THREE.Color(col),Math.min(1,dt*3));
  ST.rim.color.copy(ST.u.uCol.value);ST.ring.rotation.z=t*.05;
  for(const [i,L] of ST.fires.entries())L.intensity=4.2+Math.sin(t*13+i*3)*.6+Math.sin(t*7.3+i)*.7+(R()-.5)*.6;
  if(!ST.drag){ST.spin+=ST.spinV*dt;ST.spinV*=Math.pow(.04,dt);ST.spin*=Math.pow(.5,dt*.35);}}
{const t0=performance.now();let last=t0;const loop=()=>{const n=performance.now(),dt=Math.min(.1,(n-last)/1000);last=n;try{stTick(dt);}catch(e){console.warn('sahne',e);}requestAnimationFrame(loop);};requestAnimationFrame(loop);}
// drag to turn the hero (on the creation stage and on the lobby background)
addEventListener('pointerdown',e=>{if(!ST.on)return;const tg=e.target;if(tg&&tg.closest&&tg.closest('button,input,a,.ccard,.lb-news,.mcard,.cinfo,.cside,#clist,select,label'))return;ST.drag={x:e.clientX,s:ST.spin};ST.spinV=0;},true);
addEventListener('pointermove',e=>{if(!ST.drag)return;const ns=ST.drag.s+(e.clientX-ST.drag.x)*.012;ST.spinV=(ns-ST.spin)*30;ST.spin=ns;});
addEventListener('pointerup',()=>{ST.drag=null;});

// 10.15: lobi artık karakter vitrini değil, dünyanın üstünde ağır ağır süzülen sinematik bir kamera: Yongan'ın damları, kamp ateşleri, yollar ve ufuktaki dağlar
function stMap(){return state==='menu'&&CFG.lobiHarita!==false;}
const _smT=new THREE.Vector3();
function stMapCam(){const t=now*.035,cx=VCX+.5,cz=VCY+2,r=19+Math.sin(t*.7)*4,a=t,h=13+Math.sin(t*.9)*2.5;
  CAM3.position.set(cx+Math.cos(a)*r,hAt(cx,cz)+h,cz+Math.sin(a)*r);_smT.set(cx+Math.cos(a+1.9)*5,hAt(cx,cz)+.5,cz+Math.sin(a+1.9)*5);CAM3.lookAt(_smT);
  CAM3.setViewOffset(W,H,W<900?0:-W*.12,0,W,H);if(CAM3.far<260){CAM3.far=260;CAM3.updateProjectionMatrix();}CAM3.updateMatrixWorld();
  if(typeof tgX!=='undefined'){tgX=cx;tgZ=cz;}}
{const ae=applyEnv;applyEnv=function(env,tx,tz){ae(env,tx,tz);if(ST.on&&stMap()){SC.fog.near=60;SC.fog.far=240;if(CAM3.far<260){CAM3.far=260;CAM3.updateProjectionMatrix();}}};}
