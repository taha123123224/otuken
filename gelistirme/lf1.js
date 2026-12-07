// ================= LIVING WORLD (10.5.0): birds, chimney smoke, fireflies =================
// Three ambient layers, one draw call each, all animated on the GPU:
//  · flocks of birds wheeling over the land around the camera (wing beats in the vertex shader)
//  · smoke curling up from the chimneys of the houses near you
//  · fireflies drifting low among the trees at night
// Off on the lowest quality and hidden while the window is in the background.
const LF={ok:false,t:0,birds:null,smoke:null,ff:null,sp:[],si:0,sAcc:0};
function lfInit(){if(LF.ok||!SC||typeof CAM3==='undefined')return;LF.ok=true;
  // ---- birds: 3 flocks × 11, a bird = two wing triangles hinged on the body ----
  {const g=new THREE.InstancedBufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute([0,0,.12, -.55,0,-.12, 0,0,-.18,  0,0,.12, .55,0,-.12, 0,0,-.18],3));
    g.setAttribute('wing',new THREE.Float32BufferAttribute([0,1,0,0,1,0],1));
    const N=33,off=new Float32Array(N*4);for(let i=0;i<N;i++){const f=i%3,k=(i/3)|0;off[i*4]=f;off[i*4+1]=(k%4-1.5)*1.3+Math.random()*.5;off[i*4+2]=(Math.floor(k/4)-1)*1.2+k*.35;off[i*4+3]=Math.random()*6.28;}
    g.setAttribute('io',new THREE.InstancedBufferAttribute(off,4));g.instanceCount=N;
    const m=new THREE.ShaderMaterial({uniforms:{uT:{value:0},uC:{value:new THREE.Vector3()},uCol:{value:new THREE.Color('#1c1a22')},uA:{value:.85}},transparent:true,depthWrite:false,side:THREE.DoubleSide,
      vertexShader:`attribute float wing;attribute vec4 io;uniform float uT;uniform vec3 uC;varying float vF;
        void main(){float f=io.x;float sp=.05+f*.012;float a=uT*sp+f*2.1;float R=26.+f*9.;vec3 c=uC+vec3(cos(a)*R,18.+f*4.+sin(uT*.13+f)*2.,sin(a)*R*.8);
          vec3 fw=normalize(vec3(-sin(a)*R,0.,cos(a)*R*.8));vec3 rt=normalize(cross(fw,vec3(0.,1.,0.)));
          vec3 p=position;float fl=sin(uT*9.+io.w)*.55*wing;p.y+=fl*abs(p.x);
          vec3 w=c+rt*io.y+fw*(-io.z)+rt*p.x+fw*p.z+vec3(0.,p.y,0.);vF=.65+.35*wing;
          gl_Position=projectionMatrix*viewMatrix*vec4(w,1.);}`,
      fragmentShader:`uniform vec3 uCol;uniform float uA;varying float vF;void main(){gl_FragColor=vec4(uCol*vF,uA);}`});
    const o=new THREE.Mesh(g,m);o.frustumCulled=false;o.renderOrder=2;SC.add(o);LF.birds=o;}
  // ---- smoke: a pool of soft points recycled from chimney emitters ----
  {const N=360,g=new THREE.BufferGeometry(),pos=new Float32Array(N*3),age=new Float32Array(N).fill(99),sd=new Float32Array(N);for(let i=0;i<N;i++)sd[i]=Math.random();
    g.setAttribute('position',new THREE.BufferAttribute(pos,3));g.setAttribute('age',new THREE.BufferAttribute(age,1));g.setAttribute('sd',new THREE.BufferAttribute(sd,1));
    const m=new THREE.ShaderMaterial({uniforms:{uT:{value:0},uPx:{value:300},uCol:{value:new THREE.Color('#c9c4bc')},uWind:{value:new THREE.Vector2(.35,.12)}},transparent:true,depthWrite:false,
      vertexShader:`attribute float age;attribute float sd;uniform float uT;uniform float uPx;uniform vec2 uWind;varying float vA;
        void main(){float a=age;vec3 p=position+vec3(uWind.x*a+sin(a*1.3+sd*6.)*.15,a*1.05,uWind.y*a+cos(a*1.1+sd*5.)*.15);vA=a<4.?smoothstep(0.,.5,a)*(1.-a/4.)*.42:0.;
          vec4 mv=viewMatrix*vec4(p,1.);gl_Position=projectionMatrix*mv;gl_PointSize=uPx*(.35+a*.28)/-mv.z;}`,
      fragmentShader:`uniform vec3 uCol;varying float vA;void main(){vec2 d=gl_PointCoord-.5;float r=dot(d,d)*4.;if(r>1.)discard;gl_FragColor=vec4(uCol,vA*(1.-r)*(1.-r));}`});
    const o=new THREE.Points(g,m);o.frustumCulled=false;o.renderOrder=3;SC.add(o);LF.smoke=o;LF.sN=N;}
  // ---- fireflies ----
  {const N=140,g=new THREE.BufferGeometry(),pos=new Float32Array(N*3),sd=new Float32Array(N);for(let i=0;i<N;i++)sd[i]=Math.random()*100;
    g.setAttribute('position',new THREE.BufferAttribute(pos,3));g.setAttribute('sd',new THREE.BufferAttribute(sd,1));
    const m=new THREE.ShaderMaterial({uniforms:{uT:{value:0},uA:{value:0},uPx:{value:300}},transparent:true,depthWrite:false,blending:THREE.AdditiveBlending,
      vertexShader:`attribute float sd;uniform float uT;uniform float uPx;varying float vB;void main(){vec3 p=position+vec3(sin(uT*.6+sd)*.6,sin(uT*.9+sd*1.7)*.35,cos(uT*.5+sd*1.3)*.6);
        vB=pow(max(0.,sin(uT*1.7+sd*3.)),6.);vec4 mv=viewMatrix*vec4(p,1.);gl_Position=projectionMatrix*mv;gl_PointSize=uPx*.09/-mv.z*(1.+vB);}`,
      fragmentShader:`uniform float uA;varying float vB;void main(){vec2 d=gl_PointCoord-.5;float r=dot(d,d)*4.;if(r>1.)discard;gl_FragColor=vec4(vec3(1.,.92,.45)*(.35+vB*1.6),uA*(1.-r)*(.3+vB));}`});
    const o=new THREE.Points(g,m);o.frustumCulled=false;o.renderOrder=3;o.visible=false;SC.add(o);LF.ff=o;LF.fN=N;LF.fRe=0;}}
function lfTick(env){if(!LF.ok){if(state==='play'||state==='menu')lfInit();if(!LF.ok)return;}
  const on=CFG.quality!=='dusuk'&&!document.hidden;LF.birds.visible=LF.smoke.visible=on;if(!on){LF.ff.visible=false;return;}
  const dt=Math.min(.05,(performance.now()-(LF.lt||performance.now()))/1000);LF.lt=performance.now();LF.t+=dt;const pl=state==='play'&&P;const cx=pl?P.x*U:CAM3.position.x,cz=pl?P.y*U:CAM3.position.z;
  const ph=R3.getPixelRatio()*innerHeight*.5;
  // birds circle a point that drifts with the camera
  const bu=LF.birds.material.uniforms;bu.uT.value=LF.t;bu.uC.value.set(cx,(typeof hAt==='function'?hAt(cx,cz):0),cz);const dk=env&&env.dark||0;bu.uA.value=.85*(1-dk*.8);LF.birds.visible=dk<.7;
  // smoke from the nearest chimneys
  const su=LF.smoke.material.uniforms;su.uT.value=LF.t;su.uPx.value=ph*1.4;const age=LF.smoke.geometry.attributes.age,pos=LF.smoke.geometry.attributes.position;
  for(let i=0;i<LF.sN;i++)age.array[i]+=dt;
  LF.sAcc+=dt;if(LF.sAcc>.5||!LF.src){LF.sAcc=0;LF.src=[];if(typeof houses!=='undefined')for(const h of houses){if(!h.kv)continue;const d=Math.hypot(h.x-cx,h.y-cz);if(d<46)LF.src.push(h);}LF.src.sort((a,b)=>Math.hypot(a.x-cx,a.y-cz)-Math.hypot(b.x-cx,b.y-cz));LF.src.length=Math.min(LF.src.length,14);}
  LF.eAcc=(LF.eAcc||0)+dt;while(LF.eAcc>.06&&LF.src.length){LF.eAcc-=.06;const h=LF.src[(LF.si++)%LF.src.length];const i=(LF.pi=((LF.pi||0)+1)%LF.sN);
    const ca=Math.cos(h.r),sa=Math.sin(h.r),ox=(h.hw||1)*.45,oz=-(h.hd||1)*.15;const x=h.x+ox*ca+oz*sa,z=h.y-ox*sa+oz*ca;pos.array[i*3]=x;pos.array[i*3+1]=hAt(h.x,h.y)+(h.n==='han'||h.n==='konak'?5.6:4.6);pos.array[i*3+2]=z;age.array[i]=0;}
  if(LF.eAcc>1)LF.eAcc=0;age.needsUpdate=true;pos.needsUpdate=true;
  // fireflies at night, re-seeded around the camera among the trees
  const fu=LF.ff.material.uniforms;fu.uT.value=LF.t;fu.uPx.value=ph;const night=clamp((dk-.35)*3,0,1);fu.uA.value=night;LF.ff.visible=night>.02;
  if(LF.ff.visible){LF.fRe-=dt;if(LF.fRe<=0){LF.fRe=2.5;const fp=LF.ff.geometry.attributes.position;let k=0;for(let tries=0;tries<900&&k<LF.fN;tries++){const x=cx+(Math.random()-.5)*44,z=cz+(Math.random()-.5)*44;const tx=Math.floor(x),tz=Math.floor(z);
      if(tx<1||tz<1||tx>=MW-1||tz>=MH-1)continue;let near=false;for(let d=-2;d<=2&&!near;d++)if(solid[(tz+d)*MW+tx]===1||solid[tz*MW+tx+d]===1)near=true;if(!near&&Math.random()<.85)continue;
      fp.array[k*3]=x;fp.array[k*3+1]=hAt(x,z)+.5+Math.random()*1.6;fp.array[k*3+2]=z;k++;}for(;k<LF.fN;k++)fp.array[k*3+1]=-999;fp.needsUpdate=true;}}}
{const rf=renderFinal;renderFinal=function(env){try{lfTick(env);}catch(e){}return rf(env);};}
