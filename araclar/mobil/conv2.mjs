// Gömülü (base64) GLB paketlerinin telefon sürümü: yalnız dokular küçülür, ağ ve iskelet aynı kalır.
import {NodeIO} from '@gltf-transform/core';import {ALL_EXTENSIONS,EXTTextureWebP} from '@gltf-transform/extensions';import {MeshoptDecoder,MeshoptEncoder} from 'meshoptimizer';import {resample} from '@gltf-transform/functions';import sharp from 'sharp';import fs from 'fs';
await MeshoptDecoder.ready;await MeshoptEncoder.ready;const io=new NodeIO().registerExtensions(ALL_EXTENSIONS).registerDependencies({'meshopt.decoder':MeshoptDecoder,'meshopt.encoder':MeshoptEncoder});
const [,,V,O]=process.argv;fs.mkdirSync(O,{recursive:true});
const JOB={hc:256,ha:256,hani:256,koy_m:256,mon:256,hnat:256,ux:256,mx:256};
for(const f in JOB){let s=fs.readFileSync(V+'/'+f+'.js','utf8');const L0=s.length;const out=[];let i=0,n=0,last=0;
 while((i=s.indexOf('Z2xURg',i))>0){let a=i,b=i;const ok=c=>(c>=48&&c<58)||(c>=65&&c<91)||(c>=97&&c<123)||c===43||c===47||c===61;while(ok(s.charCodeAt(b)))b++;const raw=Buffer.from(s.slice(a,b),'base64');
  try{const d=await io.readBinary(raw);const ext=raw.subarray(0,6000).toString('latin1').match(/"extensionsUsed":\[[^\]]*\]/);let ch=0,ib=0,oa=0;
   for(const t of d.getRoot().listTextures()){const im=t.getImage();if(!im)continue;const m=await sharp(Buffer.from(im)).metadata();ib+=im.length;const S=JOB[f];const o=await sharp(Buffer.from(im)).resize(S,S,{fit:'inside',withoutEnlargement:true}).webp({quality:80,alphaQuality:85}).toBuffer();if(o.length<im.length){t.setImage(new Uint8Array(o)).setMimeType('image/webp');ch++;oa+=o.length}else oa+=im.length}
   if(ch){d.createExtension(EXTTextureWebP).setRequired(true);const g=Buffer.from(await io.writeBinary(d));if(g.length<raw.length){out.push(s.slice(last,a),g.toString('base64'));last=b;n++;}console.log(f,'glb',raw.length>>10,'→',g.length>>10,'doku',ib>>10,'→',oa>>10,ext&&ext[0])}else console.log(f,'glb',raw.length>>10,'dokusuz',ext&&ext[0]);
  }catch(e){console.log(f,'HATA',raw.length>>10,e.message)}i=b}
 out.push(s.slice(last));const r=out.join('');fs.writeFileSync(O+'/'+f+'.js',r);console.log('==',f,L0>>10,'→',r.length>>10)}
