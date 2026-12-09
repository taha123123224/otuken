// ================= WX1 v10.9: hava — kar çok nadir, gün ışığı huzmeleri =================
// · Yılbaşı süsleri kalır ama kar yağışı artık sürekli değil: ara sıra (ortalama 20-30 dakikada bir, 2-3 dakika) yağar.
//   Yerdeki kar örtüsü yağış sırasında birikir, sonra yavaşça erir; normalde yalnızca hafif bir kırağı kalır.
// · Gündüz açık havada güneş yönünde eğik, yumuşak ışık huzmeleri (ağaçların arasından süzülen güneş) ve içinde uçuşan toz.
const WX={snow:false,nx:rnd(900,1700),cov:.06,rays:null,dust:null,t:0,k:0};
{const xt=xmTick;xmTick=function(dt){xt(dt);if(!XM.on)return;
  WX.nx-=dt;if(WX.nx<=0){WX.snow=!WX.snow;WX.nx=WX.snow?rnd(110,190):rnd(1100,2000);}
  const z=P&&state==='play'?zoneW(P.x,P.y):0,cave=typeof DGZ==='function'&&DGZ(z);
  const want=cave?0:WX.snow?1:.06;WX.cov+=(want-WX.cov)*Math.min(1,dt*(WX.snow?.05:.012));XM.u.value=WX.cov;
  if(XM.snow){XM.snow.visible=XM.snow.visible&&WX.snow;}
  const c=document.getElementById('xmSnowC');if(c)c.style.display='none';};}
// ---- güneş huzmeleri: kameraya dönen uzun yarı saydam şeritler, güneş yönüne eğik
function wxRays(){if(WX.rays||!SC)return;const N=CFG.quality==='dusuk'?0:CFG.quality==='orta'?14:22;if(!N)return;
  const g=new THREE.InstancedBufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute([-.5,0,0, .5,0,0, .5,1,0, -.5,0,0, .5,1,0, -.5,1,0],3));
  const io=new Float32Array(N*4);for(let i=0;i<N;i++){io[i*4]=R()*28;io[i*4+1]=R()*28;io[i*4+2]=R();io[i*4+3]=R()*6.28;}
  g.setAttribute('io',new THREE.InstancedBufferAttribute(io,4));g.instanceCount=N;
  const m=new THREE.ShaderMaterial({uniforms:{uT:{value:0},uC:{value:new THREE.Vector3()},uS:{value:new THREE.Vector3(0,1,0)},uCol:{value:new THREE.Color('#ffe2a8')},uA:{value:0},uCam:{value:new THREE.Vector3()}},
    transparent:true,depthWrite:false,blending:THREE.AdditiveBlending,side:THREE.DoubleSide,
    vertexShader:`attribute vec4 io;uniform float uT;uniform vec3 uC,uS,uCam;varying vec2 vU;varying float vF;
      void main(){vec2 xz=mod(io.xy-uC.xz+14.,28.)+uC.xz-14.;vec3 base=vec3(xz.x,uC.y-.6,xz.y);
        vec3 ax=normalize(vec3(uS.x*1.3,uS.y,uS.z*1.3));float L=4.5+io.z*3.5;float W=.9+io.z*1.9;
        vec3 side=normalize(cross(ax,normalize(uCam-base)));vec3 p=base+ax*position.y*L+side*position.x*W;
        vU=position.xy+vec2(.5,0.);float e=length(xz-uC.xz);vF=(1.-smoothstep(9.,13.5,e))*smoothstep(1.5,4.,e)*(.55+.45*sin(uT*.35+io.w));
        vF*=smoothstep(5.,10.,length(p-uCam));gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);}`,
    fragmentShader:`uniform vec3 uCol;uniform float uA;varying vec2 vU;varying float vF;
      void main(){float w=1.-abs(vU.x-.5)*2.;w=w*w*(3.-2.*w);float a=w*smoothstep(0.,.18,vU.y)*(1.-smoothstep(.35,1.,vU.y));gl_FragColor=vec4(uCol*a*uA*vF,1.);}`});
  WX.rays=new THREE.Mesh(g,m);WX.rays.frustumCulled=false;WX.rays.renderOrder=8;SC.add(WX.rays);
  // huzmelerde uçuşan toz
  const D=N*5,dp=new Float32Array(D*3),dr=new Float32Array(D);for(let i=0;i<D;i++){dp[i*3]=R()*40;dp[i*3+1]=R()*7;dp[i*3+2]=R()*40;dr[i]=R();}
  const dg=new THREE.BufferGeometry();dg.setAttribute('position',new THREE.BufferAttribute(dp,3));dg.setAttribute('aR',new THREE.BufferAttribute(dr,1));
  const dm=new THREE.ShaderMaterial({uniforms:{uT:m.uniforms.uT,uC:m.uniforms.uC,uA:m.uniforms.uA,uCol:m.uniforms.uCol},transparent:true,depthWrite:false,blending:THREE.AdditiveBlending,
    vertexShader:`attribute float aR;uniform float uT;uniform vec3 uC;varying float vA;void main(){vec3 p=position;p.x+=sin(uT*.3+aR*30.)*1.2;p.y=mod(p.y+uT*(.15+aR*.2),7.);p.z+=cos(uT*.25+aR*17.)*1.2;
      p.xz=mod(p.xz-uC.xz+20.,40.)+uC.xz-20.;p.y+=uC.y-.5;vec4 mv=modelViewMatrix*vec4(p,1.);gl_PointSize=min(5.,(1.+aR*1.8)*70./max(1.,-mv.z));vA=(.3+.7*fract(aR*7.3+uT*.08))*(1.-smoothstep(12.,19.,length(p.xz-uC.xz)));gl_Position=projectionMatrix*mv;}`,
    fragmentShader:`uniform float uA;uniform vec3 uCol;varying float vA;void main(){vec2 d=gl_PointCoord-.5;float a=smoothstep(.5,.0,length(d));gl_FragColor=vec4(uCol*a*vA*uA*.55,1.);}`});
  WX.dust=new THREE.Points(dg,dm);WX.dust.frustumCulled=false;WX.dust.renderOrder=8;SC.add(WX.dust);}
const _wxS=new THREE.Vector3();
function wxTick(dt,env){if(!WX.rays){if(state==='play')try{wxRays();}catch(e){console.warn('wxrays',e);WX.rays=1;}return;}if(WX.rays===1)return;
  const u=WX.rays.material.uniforms;WX.t+=dt;u.uT.value=WX.t;
  const z=env?env.z:0,out=state==='play'&&OUTZ(z),day=env?clamp(1-env.dark*2.4,0,1):0;
  const su=SKY&&SKY.material&&SKY.material.uniforms&&SKY.material.uniforms.sunDir?SKY.material.uniforms.sunDir.value:null;
  let tgt=0;if(out&&su&&su.y>.08&&CFG.rays!==false){tgt=day*(1-weather.k*.9)*(WX.snow?.3:1)*(z===2?1.25:z===1?1.1:.8)*(.55+(env.golden||0)*.8);}
  WX.k+=(tgt-WX.k)*Math.min(1,dt*.8);u.uA.value=WX.k*.9;
  WX.rays.visible=WX.dust.visible=WX.k>.01;if(!WX.rays.visible)return;
  if(su){_wxS.copy(su);if(_wxS.y<.35){_wxS.y=.35;}_wxS.normalize();u.uS.value.copy(_wxS);}
  u.uC.value.set(tgX,hW(tgX/U,tgZ/U),tgZ);u.uCam.value.copy(CAM3.position);
  if(env)u.uCol.value.setRGB(1,.84-(env.golden||0)*.16,.56-(env.golden||0)*.24);}
{const rf=renderFinal;renderFinal=function(env){try{wxTick(Math.min(.05,typeof FRAMEDT!=='undefined'&&FRAMEDT>0?FRAMEDT:.016),env);}catch(e){}return rf(env);};}
