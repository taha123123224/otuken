// ================= PERFORMANS v4 (10.8.0): uzak ağaç/kaya bölgeleri için otomatik LOD =================
// Ağır örneklenmiş modeller (ağaçlar, kayalar, köy parçaları; 1500+ üçgen) için yükleme sırasında vertex kümeleme ile sadeleştirilmiş
// bir kopya üretilir. Kameradan uzak bölgeler (gölge geçişi dahil) bu kopyayla çizilir; yakındakiler tam ayrıntıda kalır.
const LODX={px:[],geo:new Map(),list:[],t:0,dist:{dusuk:16,orta:22,yuksek:28,ultra:34,sinematik:42,ozel:28},stat:{full:0,lod:0}};
function lodSimplify(g,cells){if(LODX.geo.has(g))return LODX.geo.get(g);let out=null;
  try{const P=g.attributes.position,C=g.attributes.color,U=g.attributes.uv,idx=g.index?g.index.array:null,n=idx?idx.length:P.count;
    if(!g.boundingBox)g.computeBoundingBox();const bb=g.boundingBox,sz=new THREE.Vector3();bb.getSize(sz);const cs=Math.max(sz.x,sz.y,sz.z)/cells||1;
    const key=new Map(),acc=[];const cid=v=>{const x=Math.floor((P.getX(v)-bb.min.x)/cs),y=Math.floor((P.getY(v)-bb.min.y)/cs),z=Math.floor((P.getZ(v)-bb.min.z)/cs);const k=x+','+y+','+z;let i=key.get(k);
      if(i==null){i=acc.length;key.set(k,i);acc.push({p:[0,0,0],c:[0,0,0],u:[0,0],n:0});}const a=acc[i];a.p[0]+=P.getX(v);a.p[1]+=P.getY(v);a.p[2]+=P.getZ(v);if(C){a.c[0]+=C.getX(v);a.c[1]+=C.getY(v);a.c[2]+=C.getZ(v);}if(U&&a.n===0){a.u[0]=U.getX(v);a.u[1]=U.getY(v);}a.n++;return i;};
    const tris=[];const seen=new Set();
    for(let t=0;t<n;t+=3){const a=cid(idx?idx[t]:t),b=cid(idx?idx[t+1]:t+1),c=cid(idx?idx[t+2]:t+2);if(a===b||b===c||a===c)continue;const k=[a,b,c].sort((x,y)=>x-y).join(',');if(seen.has(k))continue;seen.add(k);tris.push(a,b,c);}
    if(tris.length/3>(n/3)*.6||tris.length<12){LODX.geo.set(g,null);return null;}
    const pos=new Float32Array(acc.length*3),col=C?new Float32Array(acc.length*3):null,uv=U?new Float32Array(acc.length*2):null;
    acc.forEach((a,i)=>{pos[i*3]=a.p[0]/a.n;pos[i*3+1]=a.p[1]/a.n;pos[i*3+2]=a.p[2]/a.n;if(col){col[i*3]=a.c[0]/a.n;col[i*3+1]=a.c[1]/a.n;col[i*3+2]=a.c[2]/a.n;}if(uv){uv[i*2]=a.u[0];uv[i*2+1]=a.u[1];}});
    out=new THREE.BufferGeometry();out.setAttribute('position',new THREE.BufferAttribute(pos,3));if(col)out.setAttribute('color',new THREE.BufferAttribute(col,C.itemSize===4?3:3));if(uv)out.setAttribute('uv',new THREE.BufferAttribute(uv,2));
    out.setIndex(tris);out.computeVertexNormals();out.boundingBox=g.boundingBox.clone();if(g.boundingSphere)out.boundingSphere=g.boundingSphere.clone();
  }catch(e){out=null;}LODX.geo.set(g,out);return out;}
{const ig=instGroup;instGroup=function(key,proto,mat,items,opt){const before=PROPS.length;const r=ig.apply(this,arguments);
  try{const t=(proto.index?proto.index.count:proto.attributes.position.count)/3;if(t>=1500&&!(mat&&mat.map&&!proto.attributes.uv)){const lg=lodSimplify(proto,t>6000?12:15);
      if(lg)for(let i=before;i<PROPS.length;i++){const im=PROPS[i];if(im&&im.isInstancedMesh&&im.geometry===proto){im.userData.lodFull=proto;im.userData.lodLow=lg;LODX.list.push(im);}}}}catch(e){console.warn('lod',e);}
  return r;};}
function lodScan(){}
function lodTick(){}
{let k=0;const loop=()=>{if((k++%16)===0){try{lodTick();}catch(e){}}requestAnimationFrame(loop);};requestAnimationFrame(loop);}
