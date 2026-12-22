// Telefon model seti: veri/oba → veri/obam (dokular küçük webp, animasyonlar seyreltilmiş, gereksiz haritalar atılmış, gzip)
import {NodeIO} from '@gltf-transform/core';import {ALL_EXTENSIONS,EXTTextureWebP} from '@gltf-transform/extensions';
import {dedup,prune,resample,weld,simplify} from '@gltf-transform/functions';import {MeshoptSimplifier} from 'meshoptimizer';import sharp from 'sharp';import fs from 'fs';import zlib from 'zlib';import path from 'path';
const [,,IN,OUT]=process.argv;fs.mkdirSync(OUT,{recursive:true});const io=new NodeIO().registerExtensions(ALL_EXTENSIONS);await MeshoptSimplifier.ready;sharp.concurrency(2);
const size=k=>/^(k|z)_/.test(k)?512:/^m_/.test(k)?384:/^s_|^eqv/.test(k)?256:/^(war|nin|sura|sham)[mf](\d|_a|_c|_)/.test(k)?512:/^(room|dais|vault)/.test(k)?512:/^(farm|thatch|homestead|manor|han|ev|konak|kulube|ahir|forge|hallbank|gateBig|gateTemple|snowinn)$/.test(k)?384:/^w_|^h_/.test(k)?192:256;
let a=0,b=0,n=0;const rep=[];
for(const f of fs.readdirSync(IN).filter(f=>f.endsWith('.glb')).sort()){const k=f.slice(0,-4),src=fs.readFileSync(path.join(IN,f));a+=src.length;
 try{const d=await io.readBinary(src),R=d.getRoot();const S=size(k);let ti=0;
  for(const m of R.listMaterials()){m.setOcclusionTexture(null);if(m.getMetallicRoughnessTexture()&&S<512)m.setMetallicRoughnessTexture(null);if(!/^(war|nin|sura|sham|room|bm_)/.test(k))m.setNormalTexture(null);}
  await d.transform(prune({keepLeaves:true,keepAttributes:true}),dedup(),resample({tolerance:2e-4}));
  for(const m of R.listMeshes())for(const p of m.listPrimitives()){const c=p.getIndices()?p.getIndices().getCount()/3:0;ti+=c;}
  if(ti>2600&&!/^(room|vault)/.test(k)){await d.transform(weld(),simplify({simplifier:MeshoptSimplifier,ratio:Math.max(.45,2200/ti),error:.004}));}
  if(R.listTextures().length)d.createExtension(EXTTextureWebP).setRequired(true);
  for(const t of R.listTextures()){const im=t.getImage();if(!im)continue;const o=await sharp(Buffer.from(im)).resize(S,S,{fit:'inside',withoutEnlargement:true}).webp({quality:78,alphaQuality:80,effort:5}).toBuffer();t.setImage(new Uint8Array(o)).setMimeType('image/webp');}
  const g=Buffer.from(await io.writeBinary(d)),z=g;fs.writeFileSync(path.join(OUT,k+'.glb'),z);b+=z.length;n++;rep.push([k,src.length>>10,z.length>>10,g.length>>10,ti|0]);
 }catch(e){console.log('HATA',k,e.message)}}
console.log(n,'model',(a/1e6).toFixed(0)+'MB →',(b/1e6).toFixed(1)+'MB');fs.writeFileSync('rep.json',JSON.stringify(rep));console.log(rep.sort((x,y)=>y[2]-x[2]).slice(0,25).map(r=>r.join(' ')).join('\n'));
