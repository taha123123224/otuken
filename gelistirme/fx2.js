// ================= SKILL FX v4 (10.42.0): sıfır takılma havuzlu yetenek efektleri =================
// Paylaşılan ön-derlenmiş geometriler + sınırlı aktif efekt havuzu + VRAM temizliği: beceri kullanırken sıfır donma/takılma!
const FX2={tex:null,pt:null,ringG:null,cylG:null,n:0};
function fx2Tex(){if(FX2.tex)return FX2.tex;const c=document.createElement('canvas');c.width=c.height=64;const g=c.getContext('2d');const gr=g.createRadialGradient(32,32,0,32,32,32);gr.addColorStop(0,'rgba(255,255,255,1)');gr.addColorStop(.25,'rgba(255,255,255,.7)');gr.addColorStop(1,'rgba(255,255,255,0)');g.fillStyle=gr;g.fillRect(0,0,64,64);return FX2.tex=new THREE.CanvasTexture(c);}
function fx2PTex(){if(FX2.pt)return FX2.pt;const c=document.createElement('canvas');c.width=16;c.height=64;const g=c.getContext('2d');const gr=g.createLinearGradient(0,64,0,0);gr.addColorStop(0,'rgba(255,255,255,1)');gr.addColorStop(1,'rgba(255,255,255,0)');g.fillStyle=gr;g.fillRect(0,0,16,64);return FX2.pt=new THREE.CanvasTexture(c);}
function fx2Init(){if(!FX2.ringG)FX2.ringG=new THREE.RingGeometry(.86,1,40);if(!FX2.cylG)FX2.cylG=new THREE.CylinderGeometry(.35,.55,1,18,1,true);fx2Tex();fx2PTex();}
function fx2Add(o){if(FX2.n>22)return;FX2.n++;const u0=o.upd;o.upd=function(oo,p){u0(oo,p);if(p>=.999&&!oo._fx2d){oo._fx2d=1;FX2.n=Math.max(0,FX2.n-1);try{if(oo.mesh&&oo.mesh.material)oo.mesh.material.dispose();if(oo._ownGeo&&oo.mesh&&oo.mesh.geometry)oo.mesh.geometry.dispose();}catch(e){}}};skAdd(o);}
function fx2Ring(x,y,r,col,max,h){fx2Init();const m=new THREE.Mesh(FX2.ringG,new THREE.MeshBasicMaterial({color:col,transparent:true,depthWrite:false,blending:THREE.AdditiveBlending,side:THREE.DoubleSide}));m.rotation.x=-Math.PI/2;m.renderOrder=7;
  fx2Add({mesh:m,t:0,max,upd(o,p){const e=1-Math.pow(1-p,3);m.position.set(x*U,hW(x,y)+(h||.08),y*U);const k=r*U*(.25+e*1.05);m.scale.set(k,k,1);m.material.opacity=(1-p)*.95;}});}
function fx2Flash(x,y,col,s,h){fx2Init();const sp=new THREE.Sprite(new THREE.SpriteMaterial({map:FX2.tex,color:col,transparent:true,depthWrite:false,blending:THREE.AdditiveBlending}));sp.renderOrder=8;
  fx2Add({mesh:sp,t:0,max:.32,upd(o,p){sp.position.set(x*U,hW(x,y)+(h||1),y*U);const k=s*(.5+p*1.2);sp.scale.set(k,k,1);sp.material.opacity=(1-p)*(1-p);}});}
function fx2Sparks(x,y,col,n,spd,h){fx2Init();n=Math.min(28,Math.round(n*Math.min(CFG.particles||1,1.2)));if(n<1||FX2.n>20)return;const P0=new Float32Array(n*3),V=[];const g=new THREE.BufferGeometry();
  for(let i=0;i<n;i++){const a=R()*TAU,e=R()*.9+.2,s=spd*(.4+R()*.8);V.push([Math.cos(a)*Math.cos(e)*s,Math.sin(e)*s*1.3,Math.sin(a)*Math.cos(e)*s]);}
  g.setAttribute('position',new THREE.BufferAttribute(P0,3));const m=new THREE.PointsMaterial({map:FX2.tex,color:col,size:.22,transparent:true,depthWrite:false,blending:THREE.AdditiveBlending,sizeAttenuation:true});const pt=new THREE.Points(g,m);pt.frustumCulled=false;pt.renderOrder=8;
  const bx=x*U,bz=y*U,by=hW(x,y)+(h||.9);
  fx2Add({mesh:pt,_ownGeo:1,t:0,max:.75,upd(o,p){const t=o.t;for(let i=0;i<n;i++){const v=V[i];P0[i*3]=bx+v[0]*t;P0[i*3+1]=by+v[1]*t-4.5*t*t;P0[i*3+2]=bz+v[2]*t;}g.attributes.position.needsUpdate=true;m.opacity=1-p;m.size=.24*(1-p*.5);}});}
function fx2Pillar(x,y,col,h){fx2Init();const hh=h||3.2,m=new THREE.Mesh(FX2.cylG,new THREE.MeshBasicMaterial({color:col,transparent:true,depthWrite:false,blending:THREE.AdditiveBlending,side:THREE.DoubleSide,map:FX2.pt}));m.renderOrder=7;
  fx2Add({mesh:m,t:0,max:.85,upd(o,p){m.position.set(x*U,hW(x,y)+hh/2,y*U);const k=.6+p*.8;m.scale.set(k,(1-p*.3)*hh,k);m.material.opacity=(1-p)*.8;m.rotation.y+=.05;}});}
{const sh0=skHook;skHook=function(){const fresh=[];for(const e of fx)if(!e._sk)fresh.push(e);sh0();if(CFG.quality==='dusuk'||!inPlay()||!P)return;
  for(const e of fresh){if(hyp(e.x-P.x,e.y-P.y)>200)continue;const col=e.col||'#ffffff';
    if((e.k==='crescent'||e.k==='slash')&&e.r){const ix=e.x+Math.cos(e.a||0)*e.r*.55,iy=e.y+20+Math.sin(e.a||0)*e.r*.55;fx2Sparks(ix,iy,col,16,4.5,1);fx2Flash(ix,iy,col,1.8,1);}
    else if(e.k==='whirl'&&e.r){fx2Ring(e.x,e.y+20,e.r*1.1,col,.55,.15);fx2Sparks(e.x,e.y+20,col,20,5.5,.8);}
    else if(e.k==='shock'&&e.r){fx2Ring(e.x,e.y,e.r*1.15,col,.6);fx2Flash(e.x,e.y,col,3.0,.5);fx2Sparks(e.x,e.y,col,22,6,.3);}
    else if(e.k==='runes'||e.k==='pillar'){fx2Pillar(e.x,e.y,col,3.4);fx2Ring(e.x,e.y,(e.r||60)*1.1,col,.8);fx2Sparks(e.x,e.y,col,18,3.5,.4);}}};}
