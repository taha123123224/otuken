// Rasterise each outfit part's UV triangles into a 1024x1024 mask (which texels belong to body, legs, arms ...)
import {NodeIO} from '@gltf-transform/core';import fs from 'fs';import path from 'path';
const [DIR,OUT]=process.argv.slice(2);const N=1024;const io=new NodeIO();
for(const f of ['Male_Ranger','Male_Peasant']){const J=JSON.parse(fs.readFileSync(path.join(DIR,f+'.gltf')));for(const im of J.images||[])delete im.uri;J.images=[];J.textures=[];
  for(const m of J.materials){for(const k of ['baseColorTexture','metallicRoughnessTexture'])if(m.pbrMetallicRoughness)delete m.pbrMetallicRoughness[k];delete m.normalTexture;delete m.occlusionTexture;}
  const tmp=fs.mkdtempSync('/tmp/uv-');fs.copyFileSync(path.join(DIR,J.buffers[0].uri),path.join(tmp,J.buffers[0].uri));fs.writeFileSync(path.join(tmp,'a.gltf'),JSON.stringify(J));
  const doc=await io.read(path.join(tmp,'a.gltf'));
  for(const mesh of doc.getRoot().listMeshes())for(const [pi,p] of mesh.listPrimitives().entries()){const mn=p.getMaterial()?p.getMaterial().getName():'';if(/Regular/.test(mn))continue;
    const uv=p.getAttribute('TEXCOORD_0'),I=p.getIndices().getArray(),M=new Uint8Array(N*N);const t=[0,0];
    for(let i=0;i<I.length;i+=3){const P=[0,1,2].map(k=>{uv.getElement(I[i+k],t);return [t[0]*N,t[1]*N];});
      const x0=Math.max(0,Math.floor(Math.min(...P.map(p=>p[0])))),x1=Math.min(N-1,Math.ceil(Math.max(...P.map(p=>p[0])))),y0=Math.max(0,Math.floor(Math.min(...P.map(p=>p[1])))),y1=Math.min(N-1,Math.ceil(Math.max(...P.map(p=>p[1]))));
      const [a,b,c]=P;const ar=(b[0]-a[0])*(c[1]-a[1])-(b[1]-a[1])*(c[0]-a[0]);if(Math.abs(ar)<1e-9)continue;
      for(let y=y0;y<=y1;y++)for(let x=x0;x<=x1;x++){const px=x+.5,py=y+.5;const w0=((b[0]-px)*(c[1]-py)-(b[1]-py)*(c[0]-px))/ar,w1=((c[0]-px)*(a[1]-py)-(c[1]-py)*(a[0]-px))/ar,w2=1-w0-w1;
        if(w0>=-.02&&w1>=-.02&&w2>=-.02)M[y*N+x]=255;}}
    const name=f.split('_')[1].toLowerCase()+'_'+mesh.getName().replace(/^Male_(Ranger|Peasant)_/,'')+(pi?'_'+pi:'');fs.writeFileSync(path.join(OUT,name+'.raw'),M);console.log(name);}}
