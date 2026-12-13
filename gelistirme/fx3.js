// ================= FX3 v10.17: yükseltme parıltıları ve güç aurası =================
// Silah +4..+9: bıçak boyunca akan enerji şeritleri (fresnel kenar ışığı + kayan bantlar) ve bıçaktan kopan kıvılcımlar.
//   +4–6 çelik mavisi hafif parıltı · +7 buz mavisi · +8 mor ruh ateşi · +9 altın-alev (en güçlü, kıvılcım yoğun)
// Zırh +7..+9: gövdenin kenarlarında nabız gibi atan renkli ışık zarı (deri iskeletine bağlı, hareketle birlikte).
// Güç aurası (seviye ve silah artısına göre 3 kademe): ayak altında dönen rün halkası, yükselen ışık zerreleri,
//   üst kademede çevrede dönen rünlü kalkan levhaları. Renk sınıfa göre.
const FX3={t:{value:0},mats:new Map()};
const FX3_PLUS={4:'#9fc4e8',5:'#9fc4e8',6:'#b8d8ff',7:'#3aa8ff',8:'#b04aff',9:'#ffa21a'};
const FX3_CLS={war:'#ff9a40',nin:'#5ac8ff',sura:'#b46cff',sham:'#5ae0a0'};
function fx3Shell(col,k,bands){const ck=col+'|'+k+'|'+(bands?1:0);let m=FX3.mats.get(ck);if(m)return m;
  m=new THREE.MeshLambertMaterial({color:0x000000,transparent:true,depthWrite:false,blending:THREE.AdditiveBlending});
  m.userData.u={uC:{value:new THREE.Color(col)},uK:{value:k},uT:FX3.t,uPush:{value:bands?.004:.012}};
  m.onBeforeCompile=sh=>{Object.assign(sh.uniforms,m.userData.u);
    sh.vertexShader='uniform float uPush;varying vec3 vLP;\n'+sh.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\nvLP=position;').replace('#include <skinning_vertex>','#include <skinning_vertex>\ntransformed+=normalize(objectNormal)*uPush;');
    sh.fragmentShader='uniform vec3 uC;uniform float uK,uT;varying vec3 vLP;\n'+sh.fragmentShader.replace('#include <opaque_fragment>',`float fr=pow(1.-abs(dot(normalize(vViewPosition),normalize(normal))),2.2);
      float b=${bands?'pow(.5+.5*sin(vLP.y*22.-uT*6.+sin(vLP.x*9.+uT)*1.5),6.)*.9+.25':'.6+.4*sin(uT*2.6)'};
      gl_FragColor=vec4(uC*(fr*1.4+b*.35*fr+${bands?'b*.25':'0.'})*uK,1.);`);};
  m.customProgramCacheKey=()=>'fx3'+(bands?'b':'s');FX3.mats.set(ck,m);return m;}
function fx3Weapon(R,plus){const w=R.wpn;if(!w)return;if(w._fx3===plus)return;
  if(w._fx3o){for(const o of w._fx3o)o.removeFromParent();}w._fx3o=[];w._fx3=plus;if(plus<4)return;const col=FX3_PLUS[plus],k=plus>=9?1.6:plus>=8?1.3:plus>=7?1.1:.45;
  const meshes=[];w.traverse(o=>{if(o.isMesh&&!o.userData.fx3&&o.visible&&o.material&&!o.material.transparent)meshes.push(o);});
  const box=new THREE.Box3();
  for(const o of meshes){const s=new THREE.Mesh(o.geometry,fx3Shell(col,k,true));s.userData.fx3=1;s.position.copy(o.position);s.quaternion.copy(o.quaternion);s.scale.copy(o.scale).multiplyScalar(1.02);s.renderOrder=7;o.parent.add(s);w._fx3o.push(s);
    if(!o.geometry.boundingBox)o.geometry.computeBoundingBox();const bb=o.geometry.boundingBox.clone();o.updateMatrix();bb.applyMatrix4(o.matrix);box.union(bb);}
  if(plus>=7&&!box.isEmpty()){const N=plus>=9?36:plus>=8?24:14,P=new Float32Array(N*3),Rr=new Float32Array(N);const sz=box.getSize(new THREE.Vector3());
    for(let i=0;i<N;i++){P[i*3]=box.min.x+Math.random()*sz.x;P[i*3+1]=box.min.y+Math.random()*sz.y;P[i*3+2]=box.min.z+Math.random()*sz.z;Rr[i]=Math.random();}
    const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.BufferAttribute(P,3));g.setAttribute('aR',new THREE.BufferAttribute(Rr,1));
    const m=new THREE.ShaderMaterial({uniforms:{uT:FX3.t,uC:{value:new THREE.Color(col)}},transparent:true,depthWrite:false,blending:THREE.AdditiveBlending,
      vertexShader:`attribute float aR;uniform float uT;varying float vA;void main(){float k=fract(uT*(.5+aR*.8)+aR*13.);vec3 p=position;p.y+=k*.08;vec4 mv=modelViewMatrix*vec4(p,1.);gl_PointSize=min(9.,(2.+aR*3.)*28./max(.5,-mv.z));vA=sin(k*3.1416)*(.5+.5*sin(uT*14.+aR*60.));gl_Position=projectionMatrix*mv;}`,
      fragmentShader:`uniform vec3 uC;varying float vA;void main(){vec2 d=gl_PointCoord-.5;float r=length(d);float a=smoothstep(.5,.0,r)+smoothstep(.06,0.,abs(d.x))*smoothstep(.5,0.,abs(d.y))*.6+smoothstep(.06,0.,abs(d.y))*smoothstep(.5,0.,abs(d.x))*.6;gl_FragColor=vec4((uC+vec3(.4))*a*vA,1.);}`});
    const pts=new THREE.Points(g,m);pts.frustumCulled=false;pts.renderOrder=8;pts.userData.fx3=1;w.add(pts);w._fx3o.push(pts);}}
function fx3Armor(R,plus){const H=R.hc;if(!H||!H.holder)return;if(H._fx3===plus)return;if(H._fx3o)for(const o of H._fx3o)o.removeFromParent();H._fx3o=[];H._fx3=plus;if(plus<7)return;
  const col=FX3_PLUS[plus],k=plus>=9?.5:plus>=8?.42:.34;const list=[];H.holder.traverse(o=>{if(o.isSkinnedMesh&&o.visible&&!o.userData.fx3&&!/hair|eye|brow|head/i.test(o.name))list.push(o);});
  for(const o of list){const s=new THREE.SkinnedMesh(o.geometry,fx3Shell(col,k,false));s.bind(o.skeleton,o.bindMatrix);s.bindMode=o.bindMode;s.position.copy(o.position);s.quaternion.copy(o.quaternion);s.scale.copy(o.scale);s.frustumCulled=false;s.renderOrder=7;s.userData.fx3=1;o.parent.add(s);H._fx3o.push(s);}}
// ---- aura
let FX3_RING=null,FX3_SH=null;
function fx3RingMat(col){return new THREE.ShaderMaterial({uniforms:{uT:FX3.t,uC:{value:new THREE.Color(col)},uK:{value:1}},transparent:true,depthWrite:false,blending:THREE.AdditiveBlending,side:THREE.DoubleSide,
  vertexShader:'varying vec2 vU;void main(){vU=uv*2.-1.;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
  fragmentShader:`uniform float uT,uK;uniform vec3 uC;varying vec2 vU;
    void main(){float r=length(vU),a=atan(vU.y,vU.x);float o=smoothstep(.02,0.,abs(r-.92))+smoothstep(.015,0.,abs(r-.8))*.8;
      float ticks=smoothstep(.6,1.,sin(a*36.+uT*1.5))*smoothstep(.04,0.,abs(r-.86));float seg=step(.5,fract(a/6.2832*8.-uT*.12))*smoothstep(.03,0.,abs(r-.72))*.9;
      float runes=smoothstep(.35,1.,sin(a*12.-uT*.8)*sin(a*5.+r*30.))*smoothstep(.06,.0,abs(r-.62))*.7;float glow=smoothstep(1.,.1,r)*.18;
      float pulse=.7+.3*sin(uT*2.2);float v=(o+ticks+seg+runes)*pulse+glow;v*=smoothstep(1.,.96,r);gl_FragColor=vec4(uC*v*uK,1.);}`});}
function fx3ShieldTex(){if(FX3_SH)return FX3_SH;const c=document.createElement('canvas');c.width=c.height=128;const g=c.getContext('2d');g.translate(64,64);
  const hex=r=>{g.beginPath();for(let i=0;i<6;i++){const a=i/6*Math.PI*2+Math.PI/6;g.lineTo(Math.cos(a)*r,Math.sin(a)*r);}g.closePath();};
  g.shadowColor='#fff';g.shadowBlur=10;g.strokeStyle='#fff';g.lineWidth=4;hex(52);g.stroke();g.lineWidth=2;hex(40);g.stroke();
  g.fillStyle='rgba(255,255,255,.18)';hex(40);g.fill();g.lineWidth=3;g.beginPath();g.moveTo(0,-26);g.lineTo(0,26);g.moveTo(-18,-10);g.lineTo(0,4);g.lineTo(18,-10);g.moveTo(-14,14);g.lineTo(14,14);g.stroke();
  return FX3_SH=new THREE.CanvasTexture(c);}
function fx3Aura(R,tier,cls){if(R._fx3a===tier+cls)return;if(R._fx3ao)for(const o of R._fx3ao)o.removeFromParent();R._fx3ao=[];R._fx3a=tier+cls;if(tier<1)return;const col=FX3_CLS[cls]||'#ffb040';
  const ring=new THREE.Mesh(new THREE.PlaneGeometry(1,1),fx3RingMat(col));ring.rotation.x=-Math.PI/2;ring.position.y=.04;const s=tier>=3?2.6:tier>=2?2.1:1.6;ring.scale.set(s,s,1);ring.material.uniforms.uK.value=tier>=3?1.25:tier>=2?1:.6;ring.renderOrder=6;ring.userData.fx3=1;R.root.add(ring);R._fx3ao.push(ring);
  if(tier>=3){const r2=new THREE.Mesh(new THREE.PlaneGeometry(1,1),fx3RingMat('#ffe8a0'));r2.rotation.x=-Math.PI/2;r2.position.y=.05;r2.scale.set(1.5,1.5,1);r2.material.uniforms.uK.value=.6;r2.userData.spin=-1;r2.renderOrder=6;R.root.add(r2);R._fx3ao.push(r2);}
  if(tier>=2){const N=tier>=3?60:32,P=new Float32Array(N*3),Rr=new Float32Array(N);for(let i=0;i<N;i++){const a=Math.random()*6.283,r=.3+Math.random()*.7;P[i*3]=Math.cos(a)*r;P[i*3+1]=0;P[i*3+2]=Math.sin(a)*r;Rr[i]=Math.random();}
    const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.BufferAttribute(P,3));g.setAttribute('aR',new THREE.BufferAttribute(Rr,1));
    const m=new THREE.ShaderMaterial({uniforms:{uT:FX3.t,uC:{value:new THREE.Color(col)}},transparent:true,depthWrite:false,blending:THREE.AdditiveBlending,
      vertexShader:`attribute float aR;uniform float uT;varying float vA;void main(){float k=fract(uT*(.18+aR*.25)+aR*9.);vec3 p=position*(1.-k*.35);p.y=k*2.3;p.x+=sin(uT+aR*20.)*.08;vec4 mv=modelViewMatrix*vec4(p,1.);gl_PointSize=min(8.,(1.5+aR*2.5)*40./max(1.,-mv.z));vA=sin(k*3.1416);gl_Position=projectionMatrix*mv;}`,
      fragmentShader:`uniform vec3 uC;varying float vA;void main(){float a=smoothstep(.5,0.,length(gl_PointCoord-.5));gl_FragColor=vec4((uC+vec3(.25))*a*vA*.9,1.);}`});
    const pts=new THREE.Points(g,m);pts.frustumCulled=false;pts.renderOrder=7;R.root.add(pts);R._fx3ao.push(pts);}
  if(tier>=3){const G=new THREE.Group();G.userData.orbit=1;G.position.y=1.15;const tex=fx3ShieldTex();
    for(let i=0;i<3;i++){const m=new THREE.SpriteMaterial({map:tex,color:new THREE.Color(col),transparent:true,depthWrite:false,blending:THREE.AdditiveBlending,opacity:.85});const sp=new THREE.Sprite(m);const a=i/3*6.283;sp.position.set(Math.cos(a)*.95,0,Math.sin(a)*.95);sp.scale.set(.42,.42,1);sp.userData.ph=a;G.add(sp);}
    R.root.add(G);R._fx3ao.push(G);}}
function fx3Tick(dt){FX3.t.value+=dt;if(!P||state!=='play'||CFG.fx3===false)return;
  const doR=(R,cls,lvl,wp,ap)=>{if(!R||!R.root)return;try{fx3Weapon(R,wp|0);fx3Armor(R,ap|0);const tier=(lvl>=60||wp>=9)?3:(lvl>=35||wp>=7)?2:(lvl>=15||wp>=5)?1:0;fx3Aura(R,tier,cls);
    if(R._fx3ao)for(const o of R._fx3ao){if(o.isMesh&&o.geometry.type==='PlaneGeometry'){o.rotation.z+=dt*(o.userData.spin||1)*.35;}if(o.userData.orbit){o.rotation.y+=dt*.9;o.position.y=1.15+Math.sin(FX3.t.value*1.3)*.08;o.children.forEach(s=>{s.material.opacity=.55+.35*Math.sin(FX3.t.value*2+s.userData.ph);});}}}catch(e){}};
  const L=LIVE.get(P);if(L&&L.R)doR(L.R,P.cls,P.lvl,P.eq.weapon?P.eq.weapon.plus:0,P.eq.armor?P.eq.armor.plus:0);
  if(typeof SOC!=='undefined'&&CFG.others)for(const o of SOC.others.values()){if(!o.show)continue;const L2=LIVE.get(o);if(L2&&L2.R)doR(L2.R,o.c,o.l|0,o.w?o.w[2]|0:0,0);}}
{const rf=renderFinal;renderFinal=function(env){try{fx3Tick(Math.min(.05,typeof FRAMEDT!=='undefined'&&FRAMEDT>0?FRAMEDT:.016));}catch(e){}return rf(env);};}
