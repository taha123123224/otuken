// ================= WD2 v10.10: büyük harita için parçalı arazi =================
// 704x704 karelik arazi tek bir ağ olarak her karede (gölge geçişiyle birlikte) ~1M üçgen çizerdi.
// Ağ 11x11 parçaya bölünür; parçalar aynı köşe tamponlarını paylaşır (GPU belleği artmaz), yalnızca görünenler çizilir.
const TCH={n:0,parts:[]};
function tchSplit(){if(!TMESH||TCH.n)return;const geo=TMESH.geometry,N=11,cs=Math.ceil(MW/N),HWn=MW+1;
  for(let cy=0;cy<N;cy++)for(let cx=0;cx<N;cx++){const x0=cx*cs,y0=cy*cs,x1=Math.min(MW,x0+cs),y1=Math.min(MH,y0+cs);if(x1<=x0||y1<=y0)continue;
    const idx=new Uint32Array((x1-x0)*(y1-y0)*6);let k=0,ymin=1e9,ymax=-1e9;
    for(let y=y0;y<y1;y++)for(let x=x0;x<x1;x++){const a=y*HWn+x,b=a+HWn,c=b+1,d=a+1;idx[k++]=a;idx[k++]=b;idx[k++]=d;idx[k++]=b;idx[k++]=c;idx[k++]=d;}
    for(let y=y0;y<=y1;y++)for(let x=x0;x<=x1;x++){const h=HG[y*HWn+x];if(h<ymin)ymin=h;if(h>ymax)ymax=h;}
    const g=new THREE.BufferGeometry();for(const nm in geo.attributes)g.setAttribute(nm,geo.attributes[nm]);g.setIndex(new THREE.BufferAttribute(idx,1));
    g.boundingBox=new THREE.Box3(new THREE.Vector3(x0,ymin-.5,y0),new THREE.Vector3(x1,ymax+.5,y1));g.boundingSphere=g.boundingBox.getBoundingSphere(new THREE.Sphere());
    const m=new THREE.Mesh(g,TMESH.material);m.receiveShadow=true;m.matrixAutoUpdate=false;TMESH.add(m);TCH.parts.push(m);}
  geo.setDrawRange(0,0);TCH.n=TCH.parts.length;
  // ana ağın malzemesi sonradan değişirse parçalar da izler
  let mat=TMESH.material;Object.defineProperty(TMESH,'material',{configurable:true,get(){return mat;},set(v){mat=v;for(const p of TCH.parts)p.material=v;}});}
{const bt=buildTerrain;buildTerrain=function(){const r=bt.apply(this,arguments);try{tchSplit();}catch(e){console.warn('tch',e);}return r;};}
