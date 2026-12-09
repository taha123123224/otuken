// ================= CF1 v10.10: şehir ve obalarda kamp ateşleri =================
// Taş halka, çapraz kütükler, iki kesişen düzlemde gürültüyle canlanan alev (GPU), yükselen kıvılcımlar, sıcak ışık ve çıtırtı sesi.
const CF={list:[],t:{value:0},built:false,snd:0};
function cfMats(){if(CF.m)return CF.m;
  const flame=new THREE.ShaderMaterial({uniforms:{uT:CF.t},transparent:true,depthWrite:false,blending:THREE.AdditiveBlending,side:THREE.DoubleSide,
    vertexShader:`varying vec2 vU;void main(){vU=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,
    fragmentShader:`uniform float uT;varying vec2 vU;float h(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}
      float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}
      void main(){vec2 p=vU;float t=uT;float q=n(vec2(p.x*4.,p.y*3.-t*2.6))*.6+n(vec2(p.x*9.,p.y*7.-t*4.2))*.4;
        float w=(1.-p.y)*.42+.04;float d=abs(p.x-.5+ (q-.5)*.22*p.y);float body=smoothstep(w,w*.35,d)*smoothstep(1.,.15,p.y+q*.35)*smoothstep(0.,.08,p.y);
        vec3 c=mix(vec3(1.,.28,.04),vec3(1.,.78,.32),smoothstep(.25,.9,body));c=mix(c,vec3(1.,.95,.8),smoothstep(.75,1.,body)*(1.-p.y));
        gl_FragColor=vec4(c*body*1.6,1.);}`});
  const stone=new THREE.MeshLambertMaterial({color:0x6e6a64}),log=new THREE.MeshLambertMaterial({color:0x4a3020}),ash=new THREE.MeshLambertMaterial({color:0x1e1a18});
  const emb=new THREE.ShaderMaterial({uniforms:{uT:CF.t},transparent:true,depthWrite:false,blending:THREE.AdditiveBlending,
    vertexShader:`attribute float aR;uniform float uT;varying float vA;void main(){float k=fract(uT*(.35+aR*.3)+aR*7.);vec3 p=position;p.y+=k*2.6;p.x+=sin(uT*2.+aR*40.)*.25*k;p.z+=cos(uT*1.7+aR*23.)*.25*k;
      vec4 mv=modelViewMatrix*vec4(p,1.);gl_PointSize=min(6.,(1.4+aR*1.6)*60./max(1.,-mv.z));vA=(1.-k)*(.5+.5*sin(uT*9.+aR*50.));gl_Position=projectionMatrix*mv;}`,
    fragmentShader:`varying float vA;void main(){vec2 d=gl_PointCoord-.5;float a=smoothstep(.5,0.,length(d))*vA;gl_FragColor=vec4(vec3(1.,.55,.15)*a*1.4,1.);}`});
  return CF.m={flame,stone,log,ash,emb};}
function cfBuild(x,z,big){const M=cfMats(),G=new THREE.Group(),y=hAt(x,z),s=big?1.25:1;G.position.set(x,y,z);G.scale.setScalar(s);G.userData.noSnow=1;
  const sg=new THREE.IcosahedronGeometry(.17,0);for(let k=0;k<10;k++){const a=k/10*TAU,m=new THREE.Mesh(sg,M.stone);m.position.set(Math.cos(a)*.62,.06,Math.sin(a)*.62);m.scale.set(1.2,.7,1);m.rotation.set(k,k*2,k*3);m.castShadow=true;G.add(m);}
  const ash=new THREE.Mesh(new THREE.CircleGeometry(.52,14),M.ash);ash.rotation.x=-Math.PI/2;ash.position.y=.03;G.add(ash);
  const lg=new THREE.CylinderGeometry(.07,.08,1.05,6);for(let k=0;k<4;k++){const a=k/4*TAU+.4,m=new THREE.Mesh(lg,M.log);m.position.set(Math.cos(a)*.2,.28,Math.sin(a)*.2);m.rotation.z=Math.cos(a)*.95;m.rotation.x=-Math.sin(a)*.95;m.castShadow=true;G.add(m);}
  const fg=new THREE.PlaneGeometry(.95,1.5);fg.translate(0,.75,0);for(let k=0;k<3;k++){const f=new THREE.Mesh(fg,M.flame);f.rotation.y=k*Math.PI/3;f.position.y=.1;f.renderOrder=7;G.add(f);}
  const N=26,ep=new Float32Array(N*3),er=new Float32Array(N);for(let i=0;i<N;i++){ep[i*3]=(Math.random()-.5)*.5;ep[i*3+1]=.3;ep[i*3+2]=(Math.random()-.5)*.5;er[i]=Math.random();}
  const eg=new THREE.BufferGeometry();eg.setAttribute('position',new THREE.BufferAttribute(ep,3));eg.setAttribute('aR',new THREE.BufferAttribute(er,1));const pts=new THREE.Points(eg,M.emb);pts.frustumCulled=false;pts.renderOrder=7;G.add(pts);
  if(typeof glowSprite==='function'){const g=glowSprite('#ff9a40',1.5*s,G,.55);g.position.set(0,.7,0);}
  SC.add(G);LIGHTSRC.push({x,y:y+1.1,z,c:0xff8a30,i:big?2.1:1.7});
  const tx=Math.floor(x),ty=Math.floor(z);if(tx>0&&ty>0&&tx<MW&&ty<MH&&!solid[ty*MW+tx])solid[ty*MW+tx]=7;
  CF.list.push({x,z,G});}
function cfFree(cx,cy,r0,r1,ang){for(let r=r0;r<=r1;r+=.5)for(let k=0;k<24;k++){const a=ang+(k%2?1:-1)*Math.ceil(k/2)*.13,x=Math.floor(cx+Math.cos(a)*r),y=Math.floor(cy+Math.sin(a)*r);let ok=true;
    for(let dy=-1;dy<=1&&ok;dy++)for(let dx=-1;dx<=1;dx++){const i=(y+dy)*MW+x+dx;if(solid[i]||ground[i]===3){ok=false;break;}}
    if(ok&&!NPCS.some(n=>Math.hypot(n.x/T-x-.5,n.y/T-y-.5)<2.2))return [x+.5,y+.5];}return null;}
function cfPlace(){if(CF.built||!SC)return;CF.built=true;
  // Yongan: meydanın iki yanında birer ateş
  for(const a of [Math.PI*.82,Math.PI*1.82]){const p=cfFree(VCX,VCY,7.5,12,a);if(p)cfBuild(p[0],p[1],true);}
  // obalar: meydanın ortasında kazanın altında, bir de kenarda
  if(typeof VK!=='undefined')for(const v of VK){cfBuild(v.x,v.y,false);const p=cfFree(v.x,v.y,8,12,v.face+Math.PI);if(p)cfBuild(p[0],p[1],false);}}
{const kb=koyBuild;koyBuild=function(lam){const was=KOY.built;kb(lam);if(!was)try{cfPlace();}catch(e){console.warn('cf',e);}};}
{const rf=renderFinal;renderFinal=function(env){if(CF.list.length){CF.t.value=now;
    if(P&&state==='play'){let dmin=99;for(const f of CF.list){const d=Math.hypot(P.x/T-f.x,P.y/T-f.z);if(d<dmin)dmin=d;}CF.snd-=1/60;if(dmin<7&&CF.snd<=0){CF.snd=1.6+Math.random()*1.4;try{AU.play('fire',{v:.12*(1-dmin/7)});}catch(e){}}}}
  return rf(env);};}
