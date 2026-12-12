// ================= MN1 v10.20: yeni örümcek ve ayı modelleri =================
// Örümcek: baş-göğüs ve desenli, kıllı karın; 8 göz (ikisi iri ve parlak), zehir dişleri, palpler; her bacak dört parçalı
// (kalça, uyluk, baldır, ayak ucu), dizden yukarı kalkık, uçları yere değer. Yürüyüş gerçek örümcekler gibi dörtlü takımlarla
// (L1-R2-L3-R4 / R1-L2-R3-L4) dönüşümlü. Kraliçede taç dikenleri ve parlayan desen.
// Ayı: omuz kamburu belirgin gövde, kalın boyun, iri kafa, kısa burun, yuvarlak kulaklar, pençeli kalın bacaklar.
// Kürk: gövdenin üstüne 7 kat "kabuk" çizilir; her katta saç dokusu daha seyrek kalır, böylece kenarlarda yumuşak, tüylü bir
// görünüm oluşur (gerçek zamanlı oyunlarda kullanılan shell-fur tekniği). Yürürken çapraz bacak çiftleri, saldırıda şaha kalkıp pençe.
const MN={hair:null,pat:new Map()};
function mnHairTex(){if(MN.hair)return MN.hair;const c=document.createElement('canvas');c.width=c.height=256;const g=c.getContext('2d');g.fillStyle='#000';g.fillRect(0,0,256,256);
  for(let i=0;i<9000;i++){const x=Math.random()*256,y=Math.random()*256,v=150+Math.random()*105|0;g.fillStyle=`rgb(${v},${v},${v})`;g.fillRect(x,y,1.4,1.4);}
  const t=new THREE.CanvasTexture(c);t.wrapS=t.wrapT=THREE.RepeatWrapping;t.minFilter=THREE.NearestFilter;t.magFilter=THREE.NearestFilter;return MN.hair=t;}
function mnFur(mesh,col,layers,len,rep){const G=new THREE.Group();const ht=mnHairTex();for(let l=1;l<=layers;l++){const f=l/layers;
    const m=new THREE.MeshStandardMaterial({color:new THREE.Color(col).multiplyScalar(.85+.35*f),roughness:1});
    m.onBeforeCompile=sh=>{sh.uniforms.uF={value:len*f};sh.uniforms.uA={value:f};sh.uniforms.uH={value:ht};sh.uniforms.uR={value:rep};
      sh.vertexShader='uniform float uF;varying vec2 vHU;\n'+sh.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\ntransformed+=normal*uF;transformed.y-=uF*uF*1.6;vHU=uv;');
      sh.fragmentShader='uniform float uA,uR;uniform sampler2D uH;varying vec2 vHU;\n'+sh.fragmentShader.replace('#include <clipping_planes_fragment>','#include <clipping_planes_fragment>\nif(texture2D(uH,vHU*uR).r<uA*.92+.06)discard;');};
    m.customProgramCacheKey=()=>'mnfur';const s=new THREE.Mesh(mesh.geometry,m);s.castShadow=l===layers;G.add(s);}mesh.add(G);return G;}
// ---------------- örümcek
function mnSpiderPat(c1,c2,queen){const k=c1+c2+queen;if(MN.pat.has(k))return MN.pat.get(k);const c=document.createElement('canvas');c.width=256;c.height=128;const g=c.getContext('2d');
  g.fillStyle=c1;g.fillRect(0,0,256,128);g.globalAlpha=.9;g.fillStyle=c2;
  for(let i=0;i<5;i++){const x=40+i*36;g.beginPath();g.moveTo(x,40);g.lineTo(x+16,64);g.lineTo(x,88);g.lineTo(x+8,64);g.closePath();g.fill();}
  g.beginPath();g.ellipse(128,64,14,24,0,0,TAU);g.fill();g.globalAlpha=1;
  for(let i=0;i<5000;i++){g.fillStyle=Math.random()<.5?'rgba(0,0,0,.25)':'rgba(255,255,255,.06)';g.fillRect(Math.random()*256,Math.random()*128,1,2);}
  const t=new THREE.CanvasTexture(c);t.colorSpace=THREE.SRGBColorSpace;MN.pat.set(k,t);return t;}
buildSpider=function(d){const S=d.size/18,root=new THREE.Group(),body=grp(root),R={root,body,S,legs:[],bs:1,sp2:1,fangs:[]};
  const c1=new THREE.Color(d.col),c2=new THREE.Color(d.col2);const skin=new THREE.MeshStandardMaterial({color:c1,roughness:.55,metalness:.1,bumpMap:mnHairTex(),bumpScale:1.2});
  const legM=new THREE.MeshStandardMaterial({color:c1.clone().multiplyScalar(1.15),roughness:.6,metalness:.08,bumpMap:mnHairTex(),bumpScale:.8});const band=new THREE.MeshStandardMaterial({color:c2.clone().lerp(c1,.55),roughness:.6});
  const tor=grp(body,0,.5*S,0);R.tor=tor;const ct=mesh(USPH,skin,.4*S,.24*S,.34*S,.18*S,0,0,tor);
  const ab=grp(tor,-.28*S,.06*S,0);R.ab=ab;const am=new THREE.Mesh(new THREE.SphereGeometry(1,28,18),new THREE.MeshStandardMaterial({map:mnSpiderPat(d.col,d.col2,d.queen?1:0),roughness:.5,metalness:.12,bumpMap:mnHairTex(),bumpScale:1.5}));
  am.scale.set(.62*S,.48*S,.5*S);am.position.set(-.5*S,.12*S,0);am.rotation.z=-.25;am.rotation.y=Math.PI/2;am.castShadow=true;ab.add(am);mnFur(am,d.col,4,.03,6);
  mesh(UCONE,skin,.06*S,.12*S,.06*S,-1.1*S,0,0,ab).rotation.z=Math.PI/2;
  if(d.queen){for(let i=0;i<7;i++){const sp=mesh(UCONE,new THREE.MeshStandardMaterial({color:c2,emissive:c2.clone().multiplyScalar(.5)}),.05*S,.32*S,.05*S,-.25*S-i*.08*S,.55*S-Math.abs(i-3)*.03*S,(i%2?1:-1)*.12*S,ab);sp.rotation.z=.3;}R.aura=glowSprite(d.col2,S*3,root,.25);}
  const hd=grp(tor,.5*S,.02*S,0);R.hd=hd;mesh(USPH,skin,.16*S,.14*S,.18*S,0,0,0,hd);
  const em=new THREE.MeshBasicMaterial({color:d.queen?c2:new THREE.Color('#ff3020')});
  for(const z of [-1,1]){mesh(USPH,em,.045*S,.045*S,.045*S,.13*S,.08*S,z*.05*S,hd,false);mesh(USPH,em,.025*S,.025*S,.025*S,.11*S,.13*S,z*.1*S,hd,false);mesh(USPH,em,.02*S,.02*S,.02*S,.06*S,.15*S,z*.12*S,hd,false);mesh(USPH,em,.02*S,.02*S,.02*S,.02*S,.16*S,z*.06*S,hd,false);
    const fg=grp(hd,.14*S,-.06*S,z*.06*S);fg.position.z=z*.06*S;const f1=mesh(USPH,skin,.06*S,.09*S,.05*S,0,-.05*S,0,fg);const f2=mesh(UCONE,new THREE.MeshStandardMaterial({color:'#1a1210',roughness:.3}),.025*S,.12*S,.025*S,.02*S,-.16*S,0,fg);f2.rotation.z=Math.PI+.4;R.fangs.push(fg);
    const pp=grp(hd,.12*S,-.02*S,z*.15*S);const p1=mesh(TP(.025*S,.03*S,6),legM,1,.22*S,1,0,.11*S,0,pp);pp.rotation.z=-.9;pp.rotation.x=z*.3;}
  const Lf=.62*S,Lt=.7*S,Lm=.36*S;
  for(const s of [-1,1])for(let k=0;k<4;k++){const phi=s*(.55+k*.62);const g=grp(tor,.3*S-k*.13*S,-.02*S,s*.22*S);g.rotation.y=-phi;
    mesh(USPH,legM,.07*S,.06*S,.06*S,.04*S,0,0,g);const fem=grp(g,.06*S,0,0);const fm=new THREE.Mesh(new THREE.CylinderGeometry(.045*S,.06*S,Lf,8),legM);fm.rotation.z=-Math.PI/2;fm.position.x=Lf/2;fm.castShadow=true;fem.add(fm);
    mesh(USPH,band,.065*S,.065*S,.065*S,Lf,0,0,fem,false);const kn=grp(fem,Lf,0,0);const tb=new THREE.Mesh(new THREE.CylinderGeometry(.03*S,.045*S,Lt,8),legM);tb.rotation.z=-Math.PI/2;tb.position.x=Lt/2;tb.castShadow=true;kn.add(tb);
    const tbb=new THREE.Mesh(new THREE.CylinderGeometry(.047*S,.047*S,.1*S,8),band);tbb.rotation.z=-Math.PI/2;tbb.position.x=Lt*.35;kn.add(tbb);
    const ta=grp(kn,Lt,0,0);const tm=new THREE.Mesh(new THREE.CylinderGeometry(.012*S,.028*S,Lm,6),legM);tm.rotation.z=-Math.PI/2;tm.position.x=Lm/2;ta.add(tm);
    fem.rotation.z=.75;kn.rotation.z=-1.55;ta.rotation.z=-.45;R.legs.push({g,fem,kn,ta,base:-phi,ph:((k%2===0)===(s>0)?0:Math.PI),s});}
  return R;};
{const as=animSpider;animSpider=function(R,st){if(!R.sp2)return as(R,st);const S=R.S,mv=st.moving?1:0,w=(st.walk||0)*1.9,dd=st.dead||0;R.root.rotation.y=-st.face;
  for(const L of R.legs){const ph=w+L.ph;const lift=Math.max(0,Math.sin(ph))*mv;L.g.rotation.y=L.base+Math.cos(ph)*.24*mv*L.s;L.fem.rotation.z=.75+lift*.42-dd*.7+Math.sin(now*1.3+L.ph)*.02;L.kn.rotation.z=-1.55-lift*.2-dd*.5;L.ta.rotation.z=-.45-dd*.4;}
  R.tor.position.y=.5*S+Math.abs(Math.sin(w*2))*.02*S*mv-dd*.32*S;R.ab.rotation.z=Math.sin(now*1.8)*.04+(st.swing>0?.22*Math.sin((1-st.swing)*Math.PI):0);R.ab.rotation.x=Math.sin(now*1.1)*.03;
  const sw=st.swing>0?Math.sin((1-st.swing)*Math.PI):0;for(const f of R.fangs)f.rotation.z=sw*.7+Math.sin(now*5)*.05;R.hd.rotation.z=-sw*.3;R.tor.rotation.z=sw*.18;
  R.body.rotation.x=dd*Math.PI*.9;const q=st.squash>0?st.squash:0,b=R.bs||1;R.root.scale.set(b*(1+.1*q),b*(1-.1*q),b*(1+.1*q));if(R.aura)R.aura.material.opacity=.22+.1*Math.sin(now*3);};}
// ---------------- ayı (gerçekçi çok tonlu kürk dokusu + kabartma + ıslak burun/göz)
function mnBearFurTex(c1,c2){const k='bf:'+c1+c2;if(MN.pat.has(k))return MN.pat.get(k);
  const c=document.createElement('canvas');c.width=c.height=512;const g=c.getContext('2d');
  const b1=new THREE.Color(c1),b2=new THREE.Color(c2||c1).lerp(b1,.35);
  const gr=g.createLinearGradient(0,0,0,512);gr.addColorStop(0,'#'+b1.clone().multiplyScalar(1.12).getHexString());gr.addColorStop(.55,'#'+b1.getHexString());gr.addColorStop(1,'#'+b2.clone().multiplyScalar(.72).getHexString());
  g.fillStyle=gr;g.fillRect(0,0,512,512);
  for(let i=0;i<7500;i++){const x=Math.random()*512,y=Math.random()*512,len=7+Math.random()*14,lt=Math.random()<.42;
    g.strokeStyle=lt?'rgba(255,240,220,.14)':'rgba(18,12,8,.22)';g.lineWidth=1+Math.random()*1.4;
    g.beginPath();g.moveTo(x,y);g.lineTo(x+(Math.random()-.5)*4,y+len);g.stroke();}
  const t=new THREE.CanvasTexture(c);t.colorSpace=THREE.SRGBColorSpace;t.wrapS=t.wrapT=THREE.RepeatWrapping;t.repeat.set(2,2);t.anisotropy=8;MN.pat.set(k,t);return t;}
function mnBear(d){const S=d.size/16,L=1.1*S,root=new THREE.Group(),body=grp(root),R={root,body,L,d,bear2:1,legs:[]};
  const col=new THREE.Color(d.col),ftex=mnBearFurTex(d.col,d.col2);
  const fm=new THREE.MeshStandardMaterial({map:ftex,bumpMap:mnHairTex(),bumpScale:.9,roughness:.88,metalness:.02}),dk=new THREE.MeshStandardMaterial({color:col.clone().multiplyScalar(.42),roughness:.85}),nose=new THREE.MeshStandardMaterial({color:0x141010,roughness:.18,metalness:.1});
  const legH=L*.42;const tor=grp(body,0,legH+L*.18,0);R.tor=tor;
  const tg=new THREE.SphereGeometry(1,32,22);{const p=tg.attributes.position;for(let i=0;i<p.count;i++){let x=p.getX(i),y=p.getY(i),z=p.getZ(i);const hump=Math.exp(-((x-.35)*(x-.35))/.06)*Math.max(0,y)*.32;y+=hump;if(x<-.4)y*=.92;p.setXYZ(i,x,y,z);}tg.computeVertexNormals();}
  const tm=new THREE.Mesh(tg,fm);tm.scale.set(L*.62,L*.36,L*.33);tm.castShadow=true;tor.add(tm);mnFur(tm,d.col,7,.06,10);
  const nk=grp(tor,L*.5,L*.12,0);const nm=new THREE.Mesh(new THREE.SphereGeometry(1,20,14),fm);nm.scale.set(L*.24,L*.22,L*.22);nk.add(nm);mnFur(nm,d.col,6,.08,9);
  const hd=grp(nk,L*.2,-.01*L,0);R.head=hd;const hm=new THREE.Mesh(new THREE.SphereGeometry(1,22,16),fm);hm.scale.set(L*.2,L*.18,L*.19);hd.add(hm);mnFur(hm,d.col,6,.07,9);
  const sn=new THREE.Mesh(new THREE.CylinderGeometry(L*.07,L*.1,L*.2,12),new THREE.MeshStandardMaterial({color:col.clone().lerp(new THREE.Color(d.col2),.6),roughness:.9}));sn.rotation.z=-Math.PI/2;sn.position.set(L*.2,-L*.04,0);hd.add(sn);
  mesh(USPH,nose,L*.045,L*.035,L*.055,L*.3,-L*.02,0,hd,false);for(const z of [-1,1]){mesh(USPH,nose,L*.022,L*.022,L*.022,L*.12,L*.06,z*L*.09,hd,false);const e=mesh(USPH,fm,L*.06,L*.06,L*.035,-L*.02,L*.16,z*L*.12,hd);mnFur(e,d.col,3,.03,6);}
  const jaw=grp(hd,L*.1,-L*.09,0);mesh(USPH,dk,L*.12,L*.04,L*.08,L*.05,0,0,jaw);R.jaw=jaw;
  for(const [fx,front] of [[L*.36,1],[-L*.4,0]])for(const z of [-1,1]){const lg=grp(tor,fx,-L*.12,z*L*.2);const up=new THREE.Mesh(new THREE.CylinderGeometry(L*.11,L*.09,legH*.7,14),fm);up.position.y=-legH*.3;up.castShadow=true;lg.add(up);mnFur(up,d.col,5,.05,8);
    const kn=grp(lg,0,-legH*.62,0);const lo=new THREE.Mesh(new THREE.CylinderGeometry(L*.085,L*.08,legH*.6,12),fm);lo.position.y=-legH*.28;lo.castShadow=true;kn.add(lo);mnFur(lo,d.col,4,.045,8);
    const pw=grp(kn,0,-legH*.6,0);mesh(USPH,dk,L*.12,L*.06,L*.1,L*.03,0,0,pw);for(const cz of [-.05,0,.05]){const cl=mesh(UCONE,new THREE.MeshStandardMaterial({color:0xe8e0d0,roughness:.4}),L*.015,L*.06,L*.015,L*.13,-L*.02,cz*L,pw,false);cl.rotation.z=-Math.PI/2-.4;}
    R.legs.push({lg,kn,pw,front,z});}
  mesh(USPH,fm,L*.07,L*.06,L*.06,-L*.62,L*.05,0,tor);return R;}
{const bb=buildBeast;buildBeast=function(d){if(d&&d.bear)try{return mnBear(d);}catch(e){console.warn('mn bear',e);}return bb.apply(this,arguments);};}
{const ab=animBeast;animBeast=function(R,st,dt0){if(!R.bear2)return ab.apply(this,arguments);const L=R.L,w=(st.walk||0)*1.25,mv=st.moving?1:0,dd=st.dead||0;R.root.rotation.y=-st.face;
  const sw=st.swing>0?Math.sin((1-st.swing)*Math.PI):0;
  for(const l of R.legs){const ph=w+(l.front?0:Math.PI)+(l.z>0?0:Math.PI);const s=Math.sin(ph)*mv;l.lg.rotation.z=s*.5+(l.front?-sw*1.2:0);l.kn.rotation.z=-Math.max(0,-Math.cos(ph))*.6*mv+(l.front?-sw*.8:0);l.pw.rotation.z=-l.kn.rotation.z*.5;}
  R.tor.position.y=L*.42+L*.18+Math.abs(Math.sin(w))*.04*L*mv+sw*L*.25-dd*L*.3;R.tor.rotation.z=sw*.55+Math.sin(w)*.03*mv;R.tor.rotation.x=Math.sin(w*.5)*.04*mv;
  R.head.rotation.y=Math.sin(now*.7)*.15*(1-mv);R.head.rotation.z=-sw*.3+Math.sin(now*1.1)*.03;R.jaw.rotation.z=-sw*.45-(st.aggro?.08+.05*Math.sin(now*4):0);
  R.body.rotation.x=dd*1.4;const q=st.squash>0?st.squash:0;R.root.scale.set(1+.08*q,1-.08*q,1+.08*q);};}
// ---------------- kurt: kürk kabukları (iskelete bağlı)
// Kurt modelinin her deri örgüsünün üstüne aynı iskelete bağlı 4 kat kabuk eklenir; kabuklar deriden dışa itilir ve
// gövdeye yapışık 3B tüy deseniyle seyrelir. Sonuç: düz renkli poligon kurt yerine yumuşak, tüylü bir silüet.
function mnWolfFur(R){if(!R||!R.inner||R._fur)return;R._fur=1;const q=CFG.quality;if(q==='dusuk'||q==='orta')return;const N=4;
  const sk=[];R.inner.traverse(o=>{if(o.isSkinnedMesh)sk.push(o);});
  for(const o of sk){o.geometry.computeBoundingBox();const gs=o.geometry.boundingBox.getSize(new THREE.Vector3()),gl=Math.max(gs.x,gs.y,gs.z)||1;const base=Array.isArray(o.material)?o.material[0]:o.material;
    for(let l=1;l<=N;l++){const f=l/N;const m=new THREE.MeshStandardMaterial({color:(base.color?base.color.clone():new THREE.Color('#888')).multiplyScalar(.9+.3*f),roughness:1,vertexColors:!!base.vertexColors});
      m.onBeforeCompile=sh=>{sh.uniforms.uF={value:gl*.022*f};sh.uniforms.uA={value:f};sh.uniforms.uK={value:220/gl};
        sh.vertexShader='uniform float uF;varying vec3 vWP2;\n'+sh.vertexShader.replace('#include <skinning_vertex>','#include <skinning_vertex>\ntransformed+=normalize(objectNormal)*uF;vWP2=position;');
        sh.fragmentShader='uniform float uA,uK;varying vec3 vWP2;\n'+sh.fragmentShader.replace('#include <clipping_planes_fragment>','#include <clipping_planes_fragment>\n{vec3 c=floor(vWP2*uK);float h=fract(sin(dot(c,vec3(12.9898,78.233,37.719)))*43758.5453);if(h<uA*.85+.1)discard;}');};
      m.customProgramCacheKey=()=>'wolffur';const s=new THREE.SkinnedMesh(o.geometry,m);s.bind(o.skeleton,o.bindMatrix);s.frustumCulled=false;s.castShadow=false;s.receiveShadow=true;o.parent.add(s);s.position.copy(o.position);s.quaternion.copy(o.quaternion);s.scale.copy(o.scale);}}}
{const ba=buildAnimal;buildAnimal=function(k,d,opt){const R=ba.apply(this,arguments);try{if(R&&k==='Wolf'&&d&&!(opt&&opt.len&&d.size===16))mnWolfFur(R);}catch(e){console.warn('kurt kürk',e);}return R;};}
