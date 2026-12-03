// Packs selected Quaternius Medieval Village MegaKit + Fantasy Props MegaKit (CC0) pieces into one GLB (base colour textures only).
import {NodeIO,Document} from '@gltf-transform/core';
import {ALL_EXTENSIONS} from '@gltf-transform/extensions';
import {mergeDocuments,prune,dedup,weld,quantize} from '@gltf-transform/functions';
import sharp from 'sharp';import fs from 'fs';import path from 'path';
const VIL='/home/claude/dl/medieval-village-megakit/x/glTF',PRO='/home/claude/dl/fantasy-props-megakit/x/Exports/glTF',PTEX='/home/claude/dl/fantasy-props-megakit/x/Textures';
const [OUT,LIST]=process.argv.slice(2);const want=JSON.parse(fs.readFileSync(LIST,'utf8'));
const io=new NodeIO().registerExtensions(ALL_EXTENSIONS);
const tmp='/tmp/koypack';fs.rmSync(tmp,{recursive:true,force:true});fs.mkdirSync(tmp);
const SZ={T_VineLeaf:256,T_WindowGradient:64,T_Trim_Cloth_BaseColor:512,T_MetalOrnaments_BaseColor:256};
const done=new Map();
async function tex(src,name){if(done.has(name))return done.get(name);const base=name.replace(/\.png$/,'');const keep=/BaseColor|VineLeaf|WindowGradient|Page_Noise/.test(base);
  let out;if(!keep){out='dummy.png';if(!fs.existsSync(tmp+'/dummy.png'))await sharp({create:{width:4,height:4,channels:3,background:'#808080'}}).png().toFile(tmp+'/dummy.png');}
  else{const s=SZ[base]||512;const alpha=/VineLeaf/.test(base);out=base+(alpha?'.png':'.jpg');let im=sharp(src).resize(s,s,{fit:'fill'});im=alpha?im.png():im.flatten({background:'#808080'}).jpeg({quality:82});await im.toFile(path.join(tmp,out));}
  done.set(name,out);return out;}
const doc=new Document();doc.createBuffer();
for(const [name,kit] of want){const dir=kit==='v'?VIL:PRO;const J=JSON.parse(fs.readFileSync(path.join(dir,name+'.gltf'),'utf8'));
  for(const im of J.images||[]){const u=path.basename(im.uri);const src=fs.existsSync(path.join(dir,u))?path.join(dir,u):path.join(PTEX,u);im.uri=await tex(src,u);im.mimeType=im.uri.endsWith('png')?'image/png':'image/jpeg';}
  for(const m of J.materials||[]){delete m.normalTexture;delete m.occlusionTexture;if(m.pbrMetallicRoughness)delete m.pbrMetallicRoughness.metallicRoughnessTexture;}
  for(const b of J.buffers)fs.copyFileSync(path.join(dir,b.uri),path.join(tmp,b.uri));fs.writeFileSync(path.join(tmp,'a.gltf'),JSON.stringify(J));
  const d=await io.read(path.join(tmp,'a.gltf'));const sc=d.getRoot().listScenes()[0];
  const wrap=d.createNode(name);for(const n of sc.listChildren()){sc.removeChild(n);wrap.addChild(n);}sc.addChild(wrap);
  mergeDocuments(doc,d);}
const scs=doc.getRoot().listScenes();for(const sc of scs.slice(1)){for(const n of sc.listChildren())scs[0].addChild(n);sc.dispose();}doc.getRoot().setDefaultScene(scs[0]);
const bufs=doc.getRoot().listBuffers();for(const b of bufs.slice(1))b.dispose();for(const a of doc.getRoot().listAccessors())a.setBuffer(bufs[0]);
await doc.transform(prune(),dedup(),weld(),prune(),quantize({quantizeNormal:8,quantizeTexcoord:12,quantizePosition:14}));
let tris=0;for(const m of doc.getRoot().listMeshes())for(const p of m.listPrimitives())tris+=p.getIndices()?p.getIndices().getCount()/3:0;
const glb=await io.writeBinary(doc);fs.writeFileSync(OUT,glb);
console.log('tris',tris,'bytes',glb.length,'mats',doc.getRoot().listMaterials().map(m=>m.getName()).join(','),'tex',doc.getRoot().listTextures().map(t=>t.getURI()+':'+t.getImage().length).join(' '));
