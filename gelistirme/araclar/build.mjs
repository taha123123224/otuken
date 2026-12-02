// Builds the hero part libraries (one GLB per body type) from Quaternius Universal Base Characters + Modular Character Outfits (CC0).
import {NodeIO,Document} from '@gltf-transform/core';
import {ALL_EXTENSIONS} from '@gltf-transform/extensions';
import {mergeDocuments,prune,dedup,simplify,weld,quantize,joinPrimitives} from '@gltf-transform/functions';
import {MeshoptSimplifier} from 'meshoptimizer';
import fs from 'fs';import path from 'path';
const [UBC,MCO,TEX,OUT]=process.argv.slice(2);
const io=new NodeIO().registerExtensions(ALL_EXTENSIONS);
const BASE=path.join(UBC,'Base Characters','Godot - UE'),HAIR=path.join(UBC,'Hairstyles','Rigged to Head Bone','glTF (Godot -Unreal)'),OUTF=path.join(MCO,'Exports','glTF (Godot-Unreal)','Outfits');
const MAP=g=>({'T_Ranger_BaseColor.png':'ranger_col.jpg','T_Ranger_Normal.png':'ranger_nrm.jpg','T_Ranger_ORM.png':'ranger_orm.jpg',
  'T_Peasant_BaseColor.png':'peasant_col.jpg','T_Peasant_Normal.png':'peasant_nrm.jpg','T_Peasant_ORM.png':'peasant_orm.jpg',
  [`T_Regular_${g}_Dark_BaseColor.png`]:`rg_${g}_col.jpg`,[`T_Regular_${g}_Normal.png`]:`rg_${g}_nrm.jpg`,[`T_Regular_${g}_Roughness.png`]:`rg_${g}_rgh.jpg`,
  'T_Superhero_Male_Dark.png':'sh_Male_col.jpg','T_Superhero_Female_Dark_BaseColor.png':'sh_Female_col.jpg',[`T_Superhero_${g}_Normal.png`]:`sh_${g}_nrm.jpg`,[`T_Superhero_${g}_Roughness.png`]:`sh_${g}_rgh.jpg`,
  'T_Hair_1_BaseColor.png':'hair1_col.jpg','T_Hair_1_Normal.png':'hair1_nrm.jpg','T_Hair_1_Normal_png.png':'hair1_nrm.jpg','T_Hair_2_BaseColor.png':'hair2_col.jpg','T_Hair_2_Normal.png':'hair2_nrm.jpg',
  'T_Eye_Brown.png':'eye_col.jpg','T_Eye_Normal_png.png':null});
async function load(file,g,tag){const M=MAP(g);const tmp=fs.mkdtempSync('/tmp/hb-');const J=JSON.parse(fs.readFileSync(file,'utf8'));
  for(const im of J.images||[]){const u=path.basename(im.uri);let t=M[u];if(t===undefined){console.log('  unmapped',u);t='eye_col.jpg';}if(t===null)t='eye_col.jpg';im.uri=t;fs.copyFileSync(path.join(TEX,t),path.join(tmp,t));im.mimeType='image/jpeg';}
  for(const m of J.materials||[])if(/Eye/i.test(m.name||''))delete m.normalTexture;
  for(const b of J.buffers)fs.copyFileSync(path.join(path.dirname(file),b.uri),path.join(tmp,b.uri));fs.writeFileSync(path.join(tmp,'a.gltf'),JSON.stringify(J));
  const doc=await io.read(path.join(tmp,'a.gltf'));
  for(const n of doc.getRoot().listNodes())if(n.getMesh()){n.getMesh().setName(tag+(n.getMesh().getName()?':'+n.getMesh().getName():''));n.setName(tag+':'+n.getName());}
  return doc;}
// keep only the triangles of the superhero body that belong to the head and neck (outfits supply the rest)
function headOnly(doc){const skin=doc.getRoot().listSkins()[0];const names=skin.listJoints().map(j=>j.getName());
  for(const mesh of doc.getRoot().listMeshes())for(const p of mesh.listPrimitives()){const mn=mesh.getName();if(!/Superhero/i.test(mn)&&!/Sphere/.test(mn))continue;
    const J=p.getAttribute('JOINTS_0'),W=p.getAttribute('WEIGHTS_0'),I=p.getIndices();const keep=new Set(['Head','neck_01']);const ok=[];const a=[0,0,0,0],w=[0,0,0,0];
    for(let v=0;v<J.getCount();v++){J.getElement(v,a);W.getElement(v,w);let b=0;for(let k=1;k<4;k++)if(w[k]>w[b])b=k;ok[v]=keep.has(names[a[b]]);}
    const src=I.getArray(),out=[];for(let i=0;i<src.length;i+=3)if(ok[src[i]]&&ok[src[i+1]]&&ok[src[i+2]])out.push(src[i],src[i+1],src[i+2]);
    console.log('  head tris',src.length/3,'->',out.length/3);I.setArray(new Uint32Array(out));}}
// fewer draw calls: the outfit pieces every class wears become one mesh (one primitive per material); hoods, bracers, pauldrons stay separate
function joinCore(doc,tag){const CORE=/_(body|legs|arms|feet|body_belt_\d|body_belt_1\.001)$|_(arms|feet_boots)$|_legs$|_feet$/i;
  const nodes=doc.getRoot().listNodes().filter(n=>n.getMesh()&&/_(Body|Legs|Arms|Feet|Feet_Boots|Body_Belt_1|Body_Belt_2|Body_Belt_1\.001)$/.test(n.getMesh().getName()));
  if(nodes.length<2)return;const byMat=new Map();for(const n of nodes)for(const p of n.getMesh().listPrimitives()){const k=p.getMaterial();if(!byMat.has(k))byMat.set(k,[]);byMat.get(k).push(p);}
  const mesh=doc.createMesh(tag+':core');
  for(const [m,ps] of byMat){// make attribute sets identical: keep the common semantics, same component types
    const common=ps.map(p=>new Set(p.listSemantics())).reduce((a,b)=>new Set([...a].filter(x=>b.has(x))));
    for(const p of ps){for(const sm of p.listSemantics())if(!common.has(sm))p.setAttribute(sm,null);
      const J=p.getAttribute('JOINTS_0');if(J&&J.getComponentType()!==5123){const a=new Uint16Array(J.getArray());p.setAttribute('JOINTS_0',doc.createAccessor().setType('VEC4').setArray(a).setBuffer(J.getBuffer()));}
      const I=p.getIndices();if(I&&I.getComponentType()!==5125){p.setIndices(doc.createAccessor().setType('SCALAR').setArray(new Uint32Array(I.getArray())).setBuffer(I.getBuffer()));}
      for(const sm of p.listSemantics()){const a=p.getAttribute(sm);if(a.getNormalized()||(a.getArray() instanceof Float32Array===false&&!/JOINTS/.test(sm))){p.setAttribute(sm,doc.createAccessor().setType(a.getType()).setArray(new Float32Array(a.getArray().length).map((_,i)=>a.getArray()[i])).setBuffer(a.getBuffer()));}}}
    if(ps.length===1){mesh.addPrimitive(ps[0].clone());continue;}
    try{mesh.addPrimitive(joinPrimitives(ps));}catch(e){console.log('  join failed',ps.map(p=>p.listSemantics().join('+')+':'+p.listAttributes().map(a=>a.getComponentType()).join(',')).join(' | '));for(const p of ps)mesh.addPrimitive(p.clone());}}
  const n0=nodes[0];n0.setMesh(mesh).setName(tag+':core');for(const n of nodes.slice(1)){n.dispose();}console.log('  joined',nodes.length,'nodes ->',mesh.listPrimitives().length,'prims');void CORE;}
for(const g of ['Male','Female']){const doc=new Document();doc.createBuffer();
  const parts=[[path.join(BASE,`Superhero_${g}_FullBody.gltf`),'head'],[path.join(OUTF,`${g}_Ranger.gltf`),'ranger'],[path.join(OUTF,`${g}_Peasant.gltf`),'peasant']];
  const hairs=g==='Male'?['Hair_Buzzed','Hair_SimpleParted','Hair_Long','Hair_Beard']:['Hair_Long','Hair_Buns','Hair_BuzzedFemale','Hair_SimpleParted'];
  for(const h of hairs)parts.push([path.join(HAIR,h+'.gltf'),h.replace('Hair_','hair_').toLowerCase()]);
  for(const [f,tag] of parts){console.log(g,tag);const d=await load(f,g,tag);if(tag==='head')headOnly(d);if(tag==='ranger'||tag==='peasant')joinCore(d,tag);mergeDocuments(doc,d);}
  const scs=doc.getRoot().listScenes();for(const sc of scs.slice(1)){for(const n of sc.listChildren())scs[0].addChild(n);sc.dispose();}doc.getRoot().setDefaultScene(scs[0]);
  const bufs=doc.getRoot().listBuffers();for(const b of bufs.slice(1))b.dispose();
  for(const a of doc.getRoot().listAccessors())a.setBuffer(bufs[0]);
  await doc.transform(prune(),dedup(),weld(),simplify({simplifier:MeshoptSimplifier,ratio:.62,error:.0015}),prune(),quantize({quantizeNormal:10,quantizeTexcoord:12,quantizePosition:14}));
  let tris=0;for(const m of doc.getRoot().listMeshes())for(const p of m.listPrimitives())tris+=p.getIndices().getCount()/3;
  const glb=await io.writeBinary(doc);fs.writeFileSync(path.join(OUT,`hero_${g.toLowerCase()}.glb`),glb);console.log(g,'tris',tris,'bytes',glb.length,'meshes',doc.getRoot().listMeshes().map(m=>m.getName()).join(','));}
