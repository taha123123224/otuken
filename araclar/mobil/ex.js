const fs=require('fs'),zlib=require('zlib');const s=fs.readFileSync('/tmp/srv3/index.html','utf8');
const P={};const a=s.indexOf('const PACK98=');const e=s.indexOf('},CACHE98',a)+1;Object.assign(P,JSON.parse(s.slice(a+13,e)));
let i=a;while((i=s.indexOf('Object.assign(PACK98,',i+1))>0){const b=s.indexOf('{',i);const c=s.indexOf('}',b)+1;try{Object.assign(P,JSON.parse(s.slice(b,c)))}catch(x){console.log('??',s.slice(i,i+200))}}
let m;const re=/PACK98\[['"](\w+)['"]\]\s*=\s*(\[[^\]]+\])/g;while(m=re.exec(s))P[m[1]]=JSON.parse(m[2].replace(/'/g,'"'));
const D='/home/claude/otuken/veri/oba/';const cache={};const bad=[];let tot=0;const rows=[];
for(const k in P){const [id,o,n]=P[k];try{if(!cache[id]){let b;if(id.startsWith('oda')){const L=[];for(let j=0;fs.existsSync(D+id+'_'+j+'.bin');j++)L.push(fs.readFileSync(D+id+'_'+j+'.bin'));b=Buffer.concat(L)}else b=fs.readFileSync(D+id+'.bin');cache[id]=b}
 const g=zlib.gunzipSync(cache[id].subarray(o,o+n));fs.writeFileSync('in/'+k+'.glb',g);const jl=g.readUInt32LE(12),j=JSON.parse(g.subarray(20,20+jl));let t=0,v=0;for(const q of j.meshes||[])for(const p of q.primitives){t+=(p.indices!=null?j.accessors[p.indices].count:j.accessors[p.attributes.POSITION].count)/3;v+=j.accessors[p.attributes.POSITION].count}
 let im=0;for(const q of j.images||[])if(q.bufferView!=null)im+=j.bufferViews[q.bufferView].byteLength;let an=0;for(const q of j.animations||[])an+=q.channels.length;rows.push([k,id,(n/1024)|0,(g.length/1024)|0,t|0,(im/1024)|0,(j.images||[]).length,(j.animations||[]).length+'/'+an,(j.skins||[]).length,(j.extensionsUsed||[]).join()]);tot+=n}catch(x){bad.push(k+':'+x.message)}}
for(const f of fs.readdirSync(D))if(f.endsWith('.glb')){fs.copyFileSync(D+f,'in/'+f);if(!P[f.slice(0,-4)]){const g=fs.readFileSync(D+f);rows.push([f.slice(0,-4),'glb',(g.length/1024)|0,(g.length/1024)|0,0,0,0,'',0,''])}}
fs.writeFileSync('rows.json',JSON.stringify(rows));console.log(Object.keys(P).length,'keys',(tot/1e6).toFixed(0)+'MB',bad.slice(0,8));
const g={};for(const r of rows){const c=r[0].replace(/_.*/,'_').replace(/\d+$/,'#');(g[c]=g[c]||[0,0,0]);g[c][0]++;g[c][1]+=r[2];g[c][2]+=r[4]}
console.log(Object.entries(g).sort((a,b)=>b[1][1]-a[1][1]).slice(0,60).map(([k,v])=>k+' n'+v[0]+' '+(v[1]/1024).toFixed(1)+'MB '+(v[2]/1000|0)+'k').join('\n'));
console.log([...new Set(rows.map(r=>r[9]))]);for(const k of ['warm0','warm1','w_sword0','smith','ride0','suram2'])console.log(rows.find(r=>r[0]===k)||k+' yok')
