// ================= MB3 (B): TELEFON MOTORU — bellek ve çizim =================
if(MB.on){
  // Arazi: köşelerin yalnız kullanılan dörtte biri, sıkıştırılmış biçimde (44 → 20 bayt) ve parça başına 16 bit dizinle tutulur (~85 MB → ~6 MB).
  MB.arazi=function(){if(MB.arzOk||!TMESH||!TCH.n)return;MB.arzOk=1;const G=TMESH.geometry,P0=G.attributes.position.array,N0=G.attributes.normal.array,HWn=MW+1;
    for(const m of TCH.parts){const g=m.geometry,ix=g.index.array,map=new Map(),n=ix.length,I=new Uint16Array(n);for(let i=0;i<n;i++){let k=map.get(ix[i]);if(k===undefined){k=map.size;map.set(ix[i],k);}I[i]=k;}
      const c=map.size,p=new Float32Array(c*3),nr=new Int8Array(c*4),uv=new Uint16Array(c*2);
      map.forEach((k,v)=>{p[k*3]=P0[v*3];p[k*3+1]=P0[v*3+1];p[k*3+2]=P0[v*3+2];nr[k*4]=N0[v*3]*127;nr[k*4+1]=N0[v*3+1]*127;nr[k*4+2]=N0[v*3+2]*127;uv[k*2]=(v%HWn)/MW*65535;uv[k*2+1]=(1-Math.floor(v/HWn)/MH)*65535;});
      const o=new THREE.BufferGeometry();o.setAttribute('position',new THREE.BufferAttribute(p,3));o.setAttribute('normal',new THREE.BufferAttribute(nr,4,true));o.setAttribute('uv',new THREE.BufferAttribute(uv,2,true));o.setIndex(new THREE.BufferAttribute(I,1));o.boundingBox=g.boundingBox;o.boundingSphere=g.boundingSphere;m.geometry=o;}
    const e=new THREE.BufferGeometry();e.setAttribute('position',new THREE.BufferAttribute(new Float32Array(9),3));e.setAttribute('normal',new THREE.BufferAttribute(new Float32Array(9),3));e.setAttribute('uv',new THREE.BufferAttribute(new Float32Array(6),2));e.setDrawRange(0,0);e.boundingSphere=new THREE.Sphere();TMESH.geometry=e;TMESH.frustumCulled=false;};
  // Durağan gruplar: malzeme başına birleştirilir ve her karede yeniden hesaplanmaz.
  MB.durgun=function(){let a=0,b=0;const live=new Set();try{for(const v of LIVE.values())v&&v.R&&live.add(v.R.root);}catch(e){}
    const say=c=>{let n=0;c.traverse(o=>{if(o.isMesh)n++;});return n;};
    for(const c of SC.children){if(c.name!=='NehirObasi'||live.has(c))continue;let bad=false;c.traverse(o=>{if(o.isSkinnedMesh||o.isPoints)bad=true;});a+=say(c);if(!bad)try{pfMergeModel({root:c});}catch(e){}b+=say(c);}
    for(const e of PF.grps)if(e.g&&e.g.parent===SC&&/^Pass96|^$/.test(e.g.name||'')){e.g.updateMatrixWorld(true);}
    MB.brl=[a,b];};
  {const iw=initWorld;initWorld=function(){try{MB.arazi();}catch(e){console.warn('mb3 arazi',e);}const r=iw.apply(this,arguments);try{MB.durgun();}catch(e){console.warn('mb3 durgun',e);}return r;};}
  // Oyuncu gövdelerinin dokusu tam boy kalsın
  const tamDoku=g=>g.scene.traverse(o=>{if(o.isMesh)for(const m of [].concat(o.material))for(const k of ['map','normalMap'])if(m[k])m[k]._mbk=1;});
  // Bina, eşya ve canavarlar hafif aydınlatmayla (Lambert) çizilir: telefon ekran kartında piksel başına ~3 kat ucuz. Oyuncu gövdeleri ve silahlar PBR kalır.
  {const og=obaGlb;const L=new Map();obaGlb=function(k){const p=og(k);if(/^(war|nin|sura|sham)[mf]|^w_|^h_|^wing/.test(k))return /^[wns]\w+[mf]/.test(k)&&!MB.lite&&!/^w_|^wing/.test(k)?p.then(g=>{tamDoku(g);return g;}):p;return p.then(g=>{if(g.mb3)return g;g.mb3=1;
      g.scene.traverse(o=>{if(!o.isMesh)return;const f=m=>{if(!m.isMeshStandardMaterial)return m;let n=L.get(m);if(n)return n;n=new THREE.MeshLambertMaterial({name:m.name,color:m.color,map:m.map,alphaTest:m.alphaTest,transparent:m.transparent,opacity:m.opacity,side:m.side,vertexColors:m.vertexColors,emissive:m.emissive,emissiveMap:m.emissiveMap,depthWrite:m.depthWrite});n.roughness=1;n.metalness=0;L.set(m,n);return n;};o.material=Array.isArray(o.material)?o.material.map(f):f(o.material);});L.clear();return g;});};}
  // Balıkçı obaları sonradan kurulur: oyuna girince birleştir
  let dg=0;setInterval(()=>{if(state==='play'&&dg<2&&!document.hidden){dg++;try{MB.durgun();}catch(e){}}},5000);
}
function mbIsit(type){if(MB._ys===undefined){MB._ys=new Set();try{const L=[];for(const m of mobs)if(!m.metin&&!m.boss&&m.type)L.push([hyp(m.x-P.x,m.y-P.y),m.type]);L.sort((a,b)=>a[0]-b[0]);for(const [,t] of L){if(typeof TR103_MOB_MAP!=='undefined'&&TR103_MOB_MAP[t])continue;MB._ys.add(t);if(MB._ys.size>=5)break;}}catch(e){}}return MB._ys.has(type);}

// Gizli nesneler (uzaktaki yaratıklar, kapalı bölgeler) her karede boşuna hesaplanmasın: sahne taramasında atlanır, görünür olunca tazelenir.
if(MB.on){try{const O=THREE.Object3D.prototype,um=O.updateMatrixWorld;MB.tara=0;
  O.updateMatrixWorld=function(f){if(MB.tara){if(!this.visible&&!this.isLight&&!this.isCamera){this._mbs=1;return;}if(this._mbs){this._mbs=0;f=true;}}return um.call(this,f);};
  SC.updateMatrixWorld=function(f){MB.tara=1;try{return O.updateMatrixWorld.call(this,f);}finally{MB.tara=0;}};}catch(e){console.warn('mb3 tara',e);}}

if(MB.on){try{if(typeof hd125UpgradeObj==='function')hd125UpgradeObj=function(){};if(typeof hd125UpgradeTex==='function')hd125UpgradeTex=t=>t;}catch(e){}}
