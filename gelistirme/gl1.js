// ================= GL1 v10.35: yükseltme parıltısı =================
// Ekipmanın yükseltme seviyesine göre karakter parlar: silahta silahın kendi seviyesi, gövdede bütün ekipmanın (zırh, kask,
// ayakkabı, bilezik, kolye, küpe, kalkan...) en yüksek seviyesi. +1..+3 soluk gümüş, +4..+6 mavi, +7..+8 altın, +9 ve üstü
// kızıl-altın; seviye arttıkça ışıma güçlenir, nabız gibi atar; +7 ve üstünde çevresinde kıvılcımlar uçuşur.
// Diğer oyuncular da görür (seviye, varlık bilgisinde taşınır).
const GLW={u:{uT:{value:0}},geo:null,tex:null,mats:new Map()};
function eqGp(){let m=0;try{for(const k in P.eq){const it=P.eq[k];if(it&&it.plus>m)m=it.plus|0;}}catch(e){}return m;}
function glwCol(lv){return lv>=9?new THREE.Color(1,.42,.16):lv>=7?new THREE.Color(1,.78,.3):lv>=4?new THREE.Color(.35,.7,1):new THREE.Color(.85,.9,1);}
function glwK(lv){return lv<=0?0:lv>=9?1.25:lv>=7?.85+(lv-7)*.12:lv>=4?.42+(lv-4)*.1:.14+(lv-1)*.07;}
function glwMat(lv,skin){const ck=lv+(skin?'s':'');let m=GLW.mats.get(ck);if(m)return m;
  m=new THREE.MeshLambertMaterial({color:0x000000,transparent:true,blending:THREE.AdditiveBlending,depthWrite:false});
  const col=glwCol(lv),k=glwK(lv);m.onBeforeCompile=sh=>{sh.uniforms.uT=GLW.u.uT;sh.uniforms.uC={value:col};sh.uniforms.uK={value:k};
    sh.fragmentShader='uniform float uT;uniform vec3 uC;uniform float uK;\n'+sh.fragmentShader.replace('#include <dithering_fragment>',
      `vec3 vd=normalize(vViewPosition);float fr=pow(1.0-clamp(abs(dot(normal,vd)),0.0,1.0),2.2);float pu=.78+.22*sin(uT*3.2+vViewPosition.y*1.7);
       vec3 gc=uC*(fr*1.6+.10)*uK*pu;gl_FragColor=vec4(gc,1.0);`);};
  m.customProgramCacheKey=()=>skin?'glws':'glw';GLW.mats.set(ck,m);return m;}
function glwClear(R){if(R._glw){for(const o of R._glw)o.removeFromParent();}R._glw=[];R._glwK='';}
function glwSpark(R,lv,host){if(lv<7)return;if(!GLW.tex){const c=document.createElement('canvas');c.width=c.height=32;const g=c.getContext('2d');const gr=g.createRadialGradient(16,16,0,16,16,16);gr.addColorStop(0,'#fff');gr.addColorStop(.3,'#fff8');gr.addColorStop(1,'#fff0');g.fillStyle=gr;g.fillRect(0,0,32,32);GLW.tex=new THREE.CanvasTexture(c);}
  const N=lv>=9?26:16,pos=new Float32Array(N*3),ph=new Float32Array(N);for(let i=0;i<N;i++){ph[i]=Math.random();pos[i*3]=Math.random()*6.28;pos[i*3+1]=Math.random();pos[i*3+2]=.35+Math.random()*.25;}
  const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.BufferAttribute(pos,3));g.setAttribute('aP',new THREE.BufferAttribute(ph,1));
  const m=new THREE.ShaderMaterial({uniforms:{uT:GLW.u.uT,uC:{value:glwCol(lv)},uTex:{value:GLW.tex},uH:{value:1.8}},transparent:true,depthWrite:false,blending:THREE.AdditiveBlending,
    vertexShader:`attribute float aP;uniform float uT;uniform float uH;varying float vA;void main(){float t=fract(aP+uT*.22);float a=position.x+uT*.6*(aP-.5);float r=position.z*(1.-t*.35);
      vec3 p=vec3(cos(a)*r,t*uH,sin(a)*r);vA=sin(t*3.14159);vec4 mv=modelViewMatrix*vec4(p,1.);gl_PointSize=(7.+aP*6.)*(30./-mv.z);gl_Position=projectionMatrix*mv;}`,
    fragmentShader:`uniform vec3 uC;uniform sampler2D uTex;varying float vA;void main(){vec4 t=texture2D(uTex,gl_PointCoord);gl_FragColor=vec4(uC*t.a*vA*1.4,1.);}`});
  const p=new THREE.Points(g,m);p.frustumCulled=false;host.add(p);R._glw.push(p);}
function glwBuild(R){glwClear(R);const wp=R._wp|0,gp=Math.max(R._gp|0,R._ap|0);R._glwK=wp+'/'+gp+'/'+(R.hc?R.hc.tk?'t':'h':'p')+'/'+(R.wpn?R.wpn.uuid:'');
  if(CFG.eqGlow===false)return;
  // silah (sadece opak ana geometriye uygula; fx3/hava/parıltı katmanlarını tekrar sarmala)
  for(const w of [R.wpn,R.wpnL])if(w&&wp>0){const list=[];w.traverse(o=>{if(o.isMesh&&!o.userData.glw&&!o.userData.fx3&&o.visible&&o.material&&!o.material.transparent)list.push(o);});
    for(const o of list){const ov=new THREE.Mesh(o.geometry,glwMat(wp,false));ov.userData.glw=1;ov.renderOrder=5;ov.scale.setScalar(1.015);o.add(ov);R._glw.push(ov);}}
  // gövde
  if(gp>0&&R.hc){const sk=[];(R.hc.holder||R.hc.sc||R.root).traverse(o=>{if(o.isSkinnedMesh&&!o.userData.glw&&o.visible!==false)sk.push(o);});
    for(const o of sk){const ov=new THREE.SkinnedMesh(o.geometry,glwMat(gp,true));ov.userData.glw=1;ov.bind(o.skeleton,o.bindMatrix);ov.bindMode=o.bindMode;ov.position.copy(o.position);ov.quaternion.copy(o.quaternion);ov.scale.copy(o.scale);
      ov.frustumCulled=false;ov.renderOrder=5;o.parent.add(ov);R._glw.push(ov);}
    glwSpark(R,gp,R.root);}}
{const bh=buildHuman;buildHuman=function(o){const R=bh.apply(this,arguments);try{if(R&&o){R._wp=o.wplus|0;R._ap=o.aplus|0;R._gp=o.gp|0;}}catch(e){}return R;};}
{const a=appearP;appearP=function(){const r=a.apply(this,arguments);try{r.gp=eqGp();}catch(e){}return r;};}
{const a=appearO;appearO=function(o){const r=a.apply(this,arguments);try{r.gp=o&&Array.isArray(o.w)?(o.w[4]|0):0;}catch(e){}return r;};}
{const hp=hcPose;hcPose=function(R){const r=hp.apply(this,arguments);try{if(R&&!R._nog){const k=(R._wp|0)+'/'+Math.max(R._gp|0,R._ap|0)+'/'+(R.hc?R.hc.tk?'t':'h':'p')+'/'+(R.wpn?R.wpn.uuid:'');if(k!==R._glwK)glwBuild(R);}}catch(e){R._nog=1;console.warn('glw',e);}return r;};}
{const r0=render;render=function(dt){GLW.u.uT.value+=Math.min(.1,dt||.016);return r0.apply(this,arguments);};}
