// ================= PERFORMANCE v2 (9.8.0) =================
// The world was drawing ~2.5 million triangles and ~1150 draw calls per frame even on "Düşük": every tree in view used its full
// 5 000-triangle model with alpha-tested leaf cards. Distant trees now switch to a 60-triangle stand-in that keeps the tree's
// colours and size, props are culled at a quality-based distance, and the fog closes in a little on lower settings.
const PF={mat:null,gpu:'',soft:false};
function pfMat(){if(PF.mat)return PF.mat;PF.mat=new THREE.MeshLambertMaterial({vertexColors:true,flatShading:true});if(typeof xmPatch==='function'&&typeof XM!=='undefined'&&XM.on)xmPatch(PF.mat);return PF.mat;}
function pfProxy(geo){const ud=geo.userData;if(ud.pfx||ud.lod)return ud.pfx||null;const n=(geo.index?geo.index.count:geo.attributes.position.count)/3;if(n<900)return null;
  geo.computeBoundingBox();const bb=geo.boundingBox,sx=bb.max.x-bb.min.x,sy=bb.max.y-bb.min.y,sz=bb.max.z-bb.min.z;const P=geo.attributes.position,C=geo.attributes.color;
  // colours: lower fifth = trunk, the rest = crown (from the model's own vertex colours, or a forest default)
  const lo=[0,0,0,0],hi=[0,0,0,0];for(let i=0;i<P.count;i+=3){const y=(P.getY(i)-bb.min.y)/Math.max(.001,sy);const a=y<.22?lo:hi;if(C){a[0]+=C.getX(i);a[1]+=C.getY(i);a[2]+=C.getZ(i);}a[3]++;}
  const avg=(a,d)=>C&&a[3]?[a[0]/a[3],a[1]/a[3],a[2]/a[3]]:d;const ct=avg(lo,[.32,.22,.14]),cc=avg(hi,[.22,.42,.2]);
  const tall=sy>Math.max(sx,sz)*1.15;const parts=[];
  const crown=new THREE.IcosahedronGeometry(1,1);crown.scale(sx*.46,(tall?sy*.4:sy*.46),sz*.46);crown.translate((bb.min.x+bb.max.x)/2,tall?bb.min.y+sy*.58:bb.min.y+sy*.52,(bb.min.z+bb.max.z)/2);parts.push([crown,cc]);
  if(tall){const tr=new THREE.CylinderGeometry(Math.max(sx,sz)*.05,Math.max(sx,sz)*.07,sy*.3,5);tr.translate((bb.min.x+bb.max.x)/2,bb.min.y+sy*.15,(bb.min.z+bb.max.z)/2);parts.push([tr,ct]);}
  const pos=[],nor=[],col=[];for(const [g0,c] of parts){const g=g0.toNonIndexed();g.computeVertexNormals();const p=g.attributes.position,nn=g.attributes.normal;for(let i=0;i<p.count;i++){pos.push(p.getX(i),p.getY(i),p.getZ(i));nor.push(nn.getX(i),nn.getY(i),nn.getZ(i));
    const v=.86+((i*7919)%13)/13*.28;col.push(c[0]*v,c[1]*v,c[2]*v);}}
  const out=new THREE.BufferGeometry();out.setAttribute('position',new THREE.Float32BufferAttribute(pos,3));out.setAttribute('normal',new THREE.Float32BufferAttribute(nor,3));out.setAttribute('color',new THREE.Float32BufferAttribute(col,3));
  out.computeBoundingSphere();ud.pfx=out;return out;}
const PF_LOD={dusuk:12,orta:20,yuksek:30,ultra:40,sinematik:52},PF_FAR={dusuk:46,orta:58,yuksek:72,ultra:84,sinematik:96};
{const pc=propCull;propCull=function(){pc();const cx=CAM3.position.x,cz=CAM3.position.z,q=CFG.quality,ld=PF_LOD[q]||30,far=Math.min(SC.fog.far+12,(PF_FAR[q]||72)+10);
  for(const im of PROPS){const s=im.boundingSphere;if(!s||!im.visible)continue;const d=Math.hypot(s.center.x-cx,s.center.z-cz)-s.radius;if(d>far){im.visible=false;continue;}
    const U0=im.userData;if(U0.hiG===undefined){U0.hiG=im.geometry.userData.lod?null:im.geometry;U0.hiM=im.material;U0.px=U0.hiG?pfProxy(U0.hiG):null;}
    if(U0.cs0===undefined)U0.cs0=im.castShadow;if(U0.cs0)im.castShadow=d<(CFG.quality==='sinematik'?44:CFG.quality==='ultra'?36:28);
    if(!U0.px)continue;const lod=d>ld;const g=lod?U0.px:U0.hiG,m=lod?pfMat():U0.hiM;if(im.geometry!==g){im.geometry=g;im.material=m;}}};}
// fog / view distance per quality (the far plane follows the fog)
{const ae=applyEnv;applyEnv=function(env,tx,tz){ae(env,tx,tz);if(DGENV[env.z])return;const f=PF_FAR[CFG.quality];if(f&&SC.fog.far>f){SC.fog.far=f;SC.fog.near=Math.min(SC.fog.near,f*.45);const nf=Math.round(f+10);if(CAM3.far!==nf){CAM3.far=nf;CAM3.updateProjectionMatrix();}}};}
// graphics card check: if the browser fell back to software rendering, say so (that alone makes any game crawl)
try{const c=document.createElement('canvas').getContext('webgl2')||document.createElement('canvas').getContext('webgl');const e=c&&c.getExtension('WEBGL_debug_renderer_info');PF.gpu=e?c.getParameter(e.UNMASKED_RENDERER_WEBGL):'';
  PF.soft=/swiftshader|llvmpipe|software|basic render|microsoft basic/i.test(PF.gpu);}catch(e){}
{let warned=false;const ch=setInterval(()=>{if(typeof state==='undefined'||state!=='play')return;clearInterval(ch);if(PF.soft&&!warned){warned=true;toast('Ekran kartı kullanılmıyor','Oyun işlemciyle çiziliyor, bu yüzden çok yavaş. Tarayıcı/uygulama ayarlarında donanım hızlandırmayı aç ve ekran kartı sürücünü güncelle.');log('Uyarı: ekran kartı yerine yazılım çizimi kullanılıyor ('+PF.gpu+'). Donanım hızlandırmayı açıp sürücüyü güncelle.','bad');}},1000);}
// Fewer draw calls per character: a hero was ~90 draw calls (outfit plates, weapon parts, gear), a human monster ~80. Static meshes that
// ride the same bone frame and share a material are merged into one mesh after the model is built.
function pfMergeModel(R){if(!R||!R.root||R._pfm)return;R._pfm=1;const keep=new Set();for(const k in R){const v=R[k];if(v&&v.isMesh)keep.add(v);else if(Array.isArray(v))for(const x of v)if(x&&x.isMesh)keep.add(x);}
  if(R.rig&&R.rig.handGlow)for(const x of R.rig.handGlow)keep.add(x);
  const frames=new Set();R.root.traverse(o=>{if(o.isMesh&&!o.isSkinnedMesh&&!o.isInstancedMesh&&o.parent)frames.add(o.parent);});let saved=0;
  for(const f of frames){const groups=new Map();
    for(const m of f.children){if(!m.isMesh||m.isSkinnedMesh||m.isInstancedMesh||m.children.length||keep.has(m)||!m.visible||Array.isArray(m.material)||!m.geometry||m.geometry.morphAttributes&&Object.keys(m.geometry.morphAttributes).length)continue;
      const g=m.geometry;if(!g.attributes.position||!g.attributes.normal)continue;const sig=m.material.uuid+'|'+Object.keys(g.attributes).sort().join(',')+'|'+(m.castShadow?1:0)+'|'+(m.renderOrder||0)+'|'+(m.frustumCulled?1:0);
      if(!groups.has(sig))groups.set(sig,[]);groups.get(sig).push(m);}
    for(const list of groups.values()){if(list.length<2)continue;const names=Object.keys(list[0].geometry.attributes);let nv=0,ni=0;for(const m of list){nv+=m.geometry.attributes.position.count;ni+=m.geometry.index?m.geometry.index.count:m.geometry.attributes.position.count;}
      const out={};for(const a of names){const it=list[0].geometry.attributes[a].itemSize;out[a]=new Float32Array(nv*it);}const idx=new Uint32Array(ni);let vo=0,io=0;const v3=new THREE.Vector3(),nm=new THREE.Matrix3();
      for(const m of list){m.updateMatrix();const g=m.geometry,M=m.matrix;nm.getNormalMatrix(M);const c=g.attributes.position.count;
        for(const a of names){const A=g.attributes[a],it=A.itemSize,O=out[a];for(let i=0;i<c;i++){if(a==='position'){v3.fromBufferAttribute(A,i).applyMatrix4(M);O[(vo+i)*3]=v3.x;O[(vo+i)*3+1]=v3.y;O[(vo+i)*3+2]=v3.z;}
            else if(a==='normal'){v3.fromBufferAttribute(A,i).applyMatrix3(nm).normalize();O[(vo+i)*3]=v3.x;O[(vo+i)*3+1]=v3.y;O[(vo+i)*3+2]=v3.z;}
            else for(let q=0;q<it;q++)O[(vo+i)*it+q]=A.getComponent?A.getComponent(i,q):A.array[i*it+q];}}
        if(g.index){const I=g.index;for(let i=0;i<I.count;i++)idx[io++]=I.getX(i)+vo;}else for(let i=0;i<c;i++)idx[io++]=vo+i;vo+=c;}
      const ng=new THREE.BufferGeometry();for(const a of names)ng.setAttribute(a,new THREE.BufferAttribute(out[a],list[0].geometry.attributes[a].itemSize));ng.setIndex(new THREE.BufferAttribute(idx,1));ng.computeBoundingSphere();
      const mm=new THREE.Mesh(ng,list[0].material);mm.castShadow=list[0].castShadow;mm.receiveShadow=list[0].receiveShadow;mm.renderOrder=list[0].renderOrder;mm.frustumCulled=list[0].frustumCulled;mm.userData.noSnow=1;f.add(mm);
      for(const m of list)f.remove(m);saved+=list.length-1;}}
  R._pfSaved=saved;}
// Heroes: rigid armour, outfit plates and gear ride bones; they become ONE skinned mesh per material (one bone per vertex),
// so a fully geared character costs a handful of draw calls instead of ~70.
function pfSkinMerge(R){if(!R||!R.root||R._pfs)return;R._pfs=1;R.root.updateMatrixWorld(true);const skels=[],boneOf=new Map();
  R.root.traverse(o=>{if(o.isSkinnedMesh&&o.skeleton){const bs=o.skeleton.bones;if(boneOf.has(bs[0]))return;const si=skels.length;skels.push(bs);bs.forEach((b,i)=>{if(!boneOf.has(b))boneOf.set(b,[si,i]);});}});
  if(!skels.length)return;const keep=new Set();for(const k in R){const v=R[k];if(v&&v.isMesh)keep.add(v);else if(Array.isArray(v))for(const x of v)if(x&&x.isMesh)keep.add(x);}
  if(R.rig&&R.rig.handGlow)for(const x of R.rig.handGlow)keep.add(x);const groups=new Map();
  R.root.traverse(m=>{if(!m.isMesh||m.isSkinnedMesh||m.isInstancedMesh||keep.has(m)||Array.isArray(m.material)||!m.geometry||!m.geometry.attributes.position||!m.geometry.attributes.normal)return;
    let p=m,vis=true;while(p&&p!==R.root){if(!p.visible){vis=false;break;}p=p.parent;}if(!vis)return;
    let b=m.parent;while(b&&!boneOf.has(b))b=b.parent;if(!b)return;const [si,bi]=boneOf.get(b);
    const hasUv=!!m.geometry.attributes.uv&&!!(m.material.map||m.material.normalMap);const key=si+'|'+m.material.uuid+'|'+(hasUv?1:0)+'|'+(m.castShadow?1:0);if(!groups.has(key))groups.set(key,{si,uv:hasUv,list:[]});groups.get(key).list.push([m,bi]);});
  const inv=new THREE.Matrix4().copy(R.root.matrixWorld).invert(),M=new THREE.Matrix4(),nm=new THREE.Matrix3(),v3=new THREE.Vector3();let saved=0;
  for(const G of groups.values()){if(G.list.length<2)continue;let nv=0,ni=0;for(const [m] of G.list){const g=m.geometry;nv+=g.attributes.position.count;ni+=g.index?g.index.count:g.attributes.position.count;}
    const pos=new Float32Array(nv*3),nor=new Float32Array(nv*3),uv=G.uv?new Float32Array(nv*2):null,si=new Uint16Array(nv*4),sw=new Float32Array(nv*4),idx=new Uint32Array(ni);let vo=0,io=0;
    for(const [m,bi] of G.list){const g=m.geometry,P=g.attributes.position,N=g.attributes.normal,UV=g.attributes.uv,c=P.count;M.multiplyMatrices(inv,m.matrixWorld);nm.getNormalMatrix(M);
      for(let i=0;i<c;i++){v3.fromBufferAttribute(P,i).applyMatrix4(M);pos.set([v3.x,v3.y,v3.z],(vo+i)*3);v3.fromBufferAttribute(N,i).applyMatrix3(nm).normalize();nor.set([v3.x,v3.y,v3.z],(vo+i)*3);
        if(uv){uv[(vo+i)*2]=UV.getX(i);uv[(vo+i)*2+1]=UV.getY(i);}si[(vo+i)*4]=bi;sw[(vo+i)*4]=1;}
      if(g.index){const I=g.index;for(let i=0;i<I.count;i++)idx[io++]=I.getX(i)+vo;}else for(let i=0;i<c;i++)idx[io++]=vo+i;vo+=c;}
    const ng=new THREE.BufferGeometry();ng.setAttribute('position',new THREE.BufferAttribute(pos,3));ng.setAttribute('normal',new THREE.BufferAttribute(nor,3));if(uv)ng.setAttribute('uv',new THREE.BufferAttribute(uv,2));
    ng.setAttribute('skinIndex',new THREE.BufferAttribute(si,4));ng.setAttribute('skinWeight',new THREE.BufferAttribute(sw,4));ng.setIndex(new THREE.BufferAttribute(idx,1));
    const m0=G.list[0][0];const sm=new THREE.SkinnedMesh(ng,m0.material);sm.castShadow=m0.castShadow;sm.receiveShadow=true;sm.frustumCulled=false;sm.userData.noSnow=1;R.root.add(sm);sm.updateMatrixWorld(true);
    sm.bind(new THREE.Skeleton(skels[G.si]),sm.matrixWorld);for(const [m] of G.list)m.parent.remove(m);saved+=G.list.length-1;}
  R._pfSkin=saved;}
{const bh=buildHero;buildHero=function(o){const R=bh(o);try{pfSkinMerge(R);}catch(e){console.warn('skin merge',e);}return R;};}
{const bu=buildHumanP;buildHumanP=function(o){const R=bu(o);try{pfMergeModel(R);}catch(e){console.warn('merge',e);}return R;};}
{const bw=buildWeapon3;buildWeapon3=function(sub,tier,plus){const g=bw(sub,tier,plus);try{pfMergeModel({root:g,tip:null});}catch(e){}return g;};}
// Monsters and townsfolk on "Düşük" use the light procedural body (merged into a handful of meshes) instead of the full hero rig
{const ho=heroOk;heroOk=function(o){if(o&&!o.pc&&CFG.quality==='dusuk')return false;return ho(o);};}
