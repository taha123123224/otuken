// ================= KÖY v3 (9.4.0): Quaternius Medieval Village MegaKit + Fantasy Props MegaKit (CC0 1.0) =================
// houses are assembled at load time from the modular kit pieces, merged per material and drawn instanced (one draw call per prefab+material)
const KOY={ready:false,busy:false,fail:false,src:null,node:{},mats:{},pre:{},cb:[],built:false};
const KOY_S=.82; // kit metres -> tiles
function koyParse(buf){KOY.busy=true;
  try{new GLTFLoader().parse(buf,'',G=>{KOY.src=G.scene;G.scene.updateMatrixWorld(true);for(const c of G.scene.children)KOY.node[c.name]=c;KOY.ready=true;KOY.busy=false;for(const f of KOY.cb.splice(0))try{f();}catch(e){console.warn('koy cb',e);}},
    e=>{console.warn('koy',e);KOY.fail=true;KOY.busy=false;});}catch(e){console.warn('koy',e);KOY.fail=true;KOY.busy=false;}}
function koyInit(){if(KOY.ready||KOY.busy||KOY.fail||typeof KOY_B==='undefined'||typeof GLTFLoader==='undefined')return;koyParse(b64buf(KOY_B));}
function koyWhen(f){if(KOY.ready){f();return;}KOY.cb.push(f);koyInit();}
const _KOYPBR={};
function koyPbrTex(f,srgb,rep){const k=f+rep;if(_KOYPBR[k])return _KOYPBR[k];
  const t=new THREE.TextureLoader().load('veri/'+f+'?v='+(window.OTUKEN_SURUM||''));
  if(srgb)t.colorSpace=THREE.SRGBColorSpace;t.wrapS=t.wrapT=THREE.RepeatWrapping;t.repeat.set(rep,rep);t.anisotropy=8;return _KOYPBR[k]=t;}
function koyMat(m){const k=m.name||m.uuid;if(KOY.mats[k])return KOY.mats[k];let r;
  const env=typeof ENVMAP!=='undefined'?ENVMAP:null;
  if(/Glass/i.test(k)){r=new THREE.MeshStandardMaterial({color:0x4a3822,emissive:0xffa040,emissiveIntensity:.25,roughness:.16,metalness:.25,envMap:env,envMapIntensity:1.1});if(typeof NIGHTMATS!=='undefined')NIGHTMATS.push(r);}
  else if(/Roof|Tile/i.test(k)){r=new THREE.MeshStandardMaterial({map:koyPbrTex('ev_cati_c.webp',1,2),normalMap:koyPbrTex('ev_cati_n.webp',0,2),normalScale:new THREE.Vector2(.85,.85),color:m.color?m.color.clone().lerp(new THREE.Color(0xffffff),.55):0xffffff,roughness:.62,metalness:.06,envMap:env,envMapIntensity:.45});}
  else if(/Brick|Stone|Chimney|Cobble/i.test(k)){r=new THREE.MeshStandardMaterial({map:koyPbrTex('ev_tas_c.webp',1,2),normalMap:koyPbrTex('ev_tas_n.webp',0,2),normalScale:new THREE.Vector2(.8,.8),color:m.color?m.color.clone().lerp(new THREE.Color(0xffffff),.6):0xffffff,roughness:.84,metalness:.04,envMap:env,envMapIntensity:.38});}
  else if(/Metal|Iron|Gold|Bronze|Steel|Anvil|Coin|Blade/i.test(k)){r=new THREE.MeshStandardMaterial({map:m.map||null,color:m.color?m.color.clone():0xb8b2a8,roughness:.30,metalness:.84,envMap:env,envMapIntensity:1.05});}
  else r=new THREE.MeshStandardMaterial({map:m.map||null,color:m.color?m.color.clone():0xffffff,roughness:.82,metalness:.03,envMap:env,envMapIntensity:.32,side:/Vine|Banner|Page/i.test(k)?THREE.DoubleSide:THREE.FrontSide,alphaTest:/Vine/i.test(k)?.5:0});
  if(r.map)r.map.anisotropy=8;r.name=k;return KOY.mats[k]=r;}
// list: [piece,x,y,z,ryDeg,scale?] in kit metres -> {mat:BufferGeometry}
const _km=new THREE.Matrix4(),_km2=new THREE.Matrix4(),_kn=new THREE.Matrix3(),_kv=new THREE.Vector3(),_kq=new THREE.Quaternion(),_ke=new THREE.Euler(),_ks=new THREE.Vector3();
function koyGeo(list){const acc={};
  for(const [pc,x,y,z,ry,sc] of list){const nd=KOY.node[pc];if(!nd){console.warn('koy piece?',pc);continue;}
    _ke.set(0,(ry||0)*Math.PI/180,0);_kq.setFromEuler(_ke);_ks.setScalar(sc||1);_km.compose(_kv.set(x,y,z),_kq,_ks);_km2.copy(nd.matrixWorld).invert();
    nd.traverse(o=>{if(!o.isMesh)return;const M=new THREE.Matrix4().multiplyMatrices(_km,_km2).multiply(o.matrixWorld);_kn.getNormalMatrix(M);
      const g=o.geometry,mats=Array.isArray(o.material)?o.material:[o.material];const grp=g.groups.length?g.groups:[{start:0,count:g.index?g.index.count:g.attributes.position.count,materialIndex:0}];
      for(const gr of grp){const mt=koyMat(mats[gr.materialIndex||0]);const a=acc[mt.name]||(acc[mt.name]={m:mt,p:[],n:[],u:[]});
        const P=g.attributes.position,N=g.attributes.normal,UV=g.attributes.uv,I=g.index;
        for(let i=gr.start;i<gr.start+gr.count;i++){const v=I?I.getX(i):i;_kv.fromBufferAttribute(P,v).applyMatrix4(M);a.p.push(_kv.x,_kv.y,_kv.z);
          if(N){_kv.fromBufferAttribute(N,v).applyMatrix3(_kn).normalize();a.n.push(_kv.x,_kv.y,_kv.z);}else a.n.push(0,1,0);a.u.push(UV?UV.getX(v):0,UV?UV.getY(v):0);}
}});}
  const out={};for(const k in acc){const a=acc[k],g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(a.p,3));g.setAttribute('normal',new THREE.Float32BufferAttribute(a.n,3));
    g.setAttribute('uv',new THREE.Float32BufferAttribute(a.u,2));g.computeBoundingSphere();g.computeBoundingBox();out[k]={g,m:a.m};}return out;}
// ---- house prefabs: W along x, D along z (kit metres, multiples of 2); door side is +z
const KOY_WALL={U:{s:'Wall_UnevenBrick_Straight',d:'Wall_UnevenBrick_Door_Round',w:'Wall_UnevenBrick_Window_Wide_Round',t:'Wall_UnevenBrick_Window_Thin_Round',g:'Wall_UnevenBrick_Straight'},
  P:{s:'Wall_Plaster_Straight',d:'Wall_Plaster_Door_Round',w:'Wall_Plaster_Window_Wide_Round',t:'Wall_Plaster_Window_Thin_Round',g:'Wall_Plaster_WoodGrid'}};
const KOY_INS={d:['Door_1_Round',-.51,0,-.02],w:['Window_Wide_Round1',0,0,0],t:['Window_Thin_Round1',0,0,0]};
const KOY_HOUSE={
  ev:{W:4,D:6,fl:[{k:'U',f:'dw',b:'ts',r:'tws',l:'swt'},{k:'P',f:'ww',b:'gg',r:'wgw',l:'gwg'}],chim:[1.1,-1.6]},
  han:{W:6,D:8,fl:[{k:'U',f:'wdw',b:'sts',r:'wsws',l:'swsw'},{k:'P',f:'www',b:'gwg',r:'gwgw',l:'wgwg'}],chim:[-1.6,2.2],sign:1},
  kulube:{W:4,D:4,fl:[{k:'P',f:'dt',b:'wg',r:'wg',l:'gw'}],chim:[1.1,-.9]},
  konak:{W:6,D:6,fl:[{k:'U',f:'wdw',b:'tst',r:'wsw',l:'wsw'},{k:'P',f:'tgt',b:'gwg',r:'gwg',l:'gwg'}],chim:[1.8,-1.4]},
  ahir:{W:4,D:6,fl:[{k:'U',f:'dt',b:'ss',r:'tst',l:'sws'}],chim:null}};
function koyHouseList(name){const H=KOY_HOUSE[name],W=H.W,D=H.D,L=[];const FH=3.12;
  H.fl.forEach((F,fi)=>{const y=fi*FH,S=KOY_WALL[F.k];
    const side=(pat,ry,pos)=>{for(let i=0;i<pat.length;i++){const c=pat[i],[x,z]=pos(i);L.push([S[c]||S.s,x,y,z,ry]);const ins=KOY_INS[c];
      if(ins&&!(c==='d'&&fi>0)){const a=ry*Math.PI/180,ca=Math.cos(a),sa=Math.sin(a);L.push([ins[0],x+ins[1]*ca+ins[3]*sa,y+ins[2],z-ins[1]*sa+ins[3]*ca,ry]);}}};
    side(F.f,0,i=>[-W/2+1+2*i,D/2]);side(F.b,180,i=>[W/2-1-2*i,-D/2]);side(F.r,90,i=>[W/2,D/2-1-2*i]);side(F.l,-90,i=>[-W/2,-D/2+1+2*i]);
    for(const [cx,cz] of [[1,1],[1,-1],[-1,1],[-1,-1]])L.push(['Corner_Exterior_Wood',cx*W/2,y,cz*D/2,0]);});
  const top=H.fl.length*FH;L.push(['Roof_RoundTiles_'+W+'x'+D,0,top,0,0]);L.push(['Roof_Front_Brick'+W,0,top,D/2,0]);L.push(['Roof_Front_Brick'+W,0,top,-D/2,180]);
  if(H.chim)L.push(['Prop_Chimney2',H.chim[0],top-.6,H.chim[1],0]);
  return L;}
function koyPrefab(name){if(KOY.pre[name])return KOY.pre[name];const L=KOY_HOUSE[name]?koyHouseList(name):[[name,0,0,0,0]];return KOY.pre[name]=koyGeo(L);}
// instanced draw: items [{x,z,y,r,s}] in tiles — bucketed into 48x48 spatial regions & registered in PROPS so distant villages cull cleanly!
function koyInst(pre,items,opt){opt=opt||{};if(!items||!items.length)return [];const out=[];const m4=new THREE.Matrix4(),q=new THREE.Quaternion(),e=new THREE.Euler(),p=new THREE.Vector3(),s=new THREE.Vector3();
  const buckets=new Map();for(const it of items){const bk=Math.floor(it.x/48)+','+Math.floor(it.z/48);let L=buckets.get(bk);if(!L){L=[];buckets.set(bk,L);}L.push(it);}
  for(const list of buckets.values())for(const k in pre){const {g,m}=pre[k];const im=new THREE.InstancedMesh(g,m,list.length);list.forEach((it,i)=>{e.set(0,it.r||0,0);q.setFromEuler(e);s.setScalar((it.s||1)*KOY_S);m4.compose(p.set(it.x,it.y,it.z),q,s);im.setMatrixAt(i,m4);});
    im.instanceMatrix.needsUpdate=true;im.castShadow=opt.cast!==false;im.receiveShadow=true;if(im.computeBoundingSphere)im.computeBoundingSphere();if(typeof PROPS!=='undefined')PROPS.push(im);out.push(im);}return out;}
// ---- village layout (tile offsets from the village centre; houses face the square)
const KOY_HL=[['han',-68,19.6],['konak',-112,18.9],['ev',-25,18.6],['ev',-46,18.6],['ev',-155,18.6],['kulube',-134,17.8],['kulube',25,17.8],['ev',47,18.6],['konak',68,18.9],['konak',112,18.9],['ev',134,18.6],['ahir',155,18.6]];
// props: [piece, x, y, faceCentre(1) | ryDeg, solid?, scale?]
const KOY_PL=[
  ['Anvil',-5.5,-2.2,1,1],['Workbench',-6.1,-4.1,1,1],['Barrel',-7.1,-4.9,0,1],['Whetstone',-3.5,-4.3,1,0],
  ['Stall_Empty',6.4,-4.2,1,1],['Barrel_Apples',7.6,-5.3,0,1],['Crate_Wooden',5.1,-5.4,20,1],
  ['Stall_Cart_Empty',-5.5,9.2,1,1],['WeaponStand',-3.1,9.3,1,1],['Crate_Wooden',-7.4,8.6,-15,1],
  ['Table_Large',6.4,9.1,1,1],['Stool',4.9,9.5,0,0],['Barrel',8.1,8.3,0,1],
  ['FarmCrate_Apple',-3.6,4.3,30,0],['Bucket_Wooden_1',-3.0,5.0,0,0],['Prop_Wagon',-13.4,3.4,96,1],['Cauldron',-9.6,-9.2,0,1],
  ['Bench',3.6,-7.6,1,0],['Bench',-7.8,5.9,1,0],['Chest_Wood',9.4,-7.4,1,1]];
// goods on the counters: [piece, x, y, height, ryDeg, scale]
const KOY_GOODS=[['Potion_1',6.1,-4.0,.78,0,1],['Potion_2',6.5,-4.05,.78,40,1],['Potion_4',6.85,-4.1,.78,0,1],['SmallBottle',5.8,-3.95,.78,0,1],['Bottle_1',6.3,-4.3,.78,0,1],
  ['Sword_Bronze',-5.6,9.1,.72,80,1],['Axe_Bronze',-5.0,9.0,.72,60,1],['Shield_Wooden',-5.9,9.4,.72,10,1],
  ['Book_5',6.1,8.95,.72,20,1],['Book_7',6.6,9.1,.72,-30,1],['Scroll_1',6.9,8.9,.72,70,1],['Candle_1',5.9,9.3,.72,0,1],['Coin_Pile',6.7,-3.8,.78,0,.9]];
const KOY_LAMP=[[45,13.4],[135,13.4],[-45,13.4],[-135,13.4],[0,22.5],[180,22.5],[90,22.5],[-90,22.5]];
const KOY_SIDE=[['Barrel',1,1,.6,-.6],['Crate_Wooden',-1,1,-.7,-1.1],['Barrel_Apples',1,-1,.6,1]];
const KOY_NPCMOVE={smith:[-4.5,-3.1,-7.4,-5.2],shop:[5.5,-3.1,8.6,-5.0],arms:[-4.5,7.7,-7.0,11.2],books:[5.5,7.7,8.4,11.2],stable:[-2.4,3,-3.6,4.6],tele:[-1.6,-4.4,-2.2,-6.6],guard:[3.2,-1.7,4.4,-2.6]};
for(const n of NPCS){const m=KOY_NPCMOVE[n.id];if(m){n.x=(VCX+m[2])*T;n.y=(VCY+m[3])*T;}}
for(const arr of [KOY_PL,KOY_GOODS])for(const p of arr){let best=null,bd=3.6;for(const k in KOY_NPCMOVE){const m=KOY_NPCMOVE[k],d=Math.hypot(p[1]-m[0],p[2]-m[1]);if(d<bd){bd=d;best=m;}}
  if(best){p[1]+=best[2]-best[0];p[2]+=best[3]-best[1];}else{p[1]*=1.45;p[2]*=1.45;}}
function koyFace(x,y){return Math.atan2(-x,-y);}
function koyLamp(a,r){const ar=a*Math.PI/180,x=Math.cos(ar)*r,y=Math.sin(ar)*r;return a%90?[x,y]:a%180?[x+2.1,y]:[x,y+2.1];}
function koyHouses(){// map generation: footprints become solid house tiles
  houses.length=0;const S=KOY_S;
  for(const [n,a,r] of KOY_HL){const H=KOY_HOUSE[n],ar=a*Math.PI/180,ox=Math.cos(ar)*r,oy=Math.sin(ar)*r,ry=koyFace(ox,oy),hw=H.W*S/2,hd=H.D*S/2,ca=Math.cos(ry),sa=Math.sin(ry);
    const h={n,x:VCX+ox,y:VCY+oy,r:ry,hw,hd,tx:Math.round(VCX+ox-1.5),ty:Math.round(VCY+oy-1),w:3,h:2,kv:1};h.door=[h.x+sa*(hd+.9),h.y+ca*(hd+.9)];houses.push(h);
    const ext=Math.ceil(Math.max(hw,hd)*1.5)+1;
    for(let ty=Math.floor(h.y-ext);ty<=h.y+ext;ty++)for(let tx=Math.floor(h.x-ext);tx<=h.x+ext;tx++){const dx=tx+.5-h.x,dy=ty+.5-h.y,lx=dx*ca-dy*sa,lz=dx*sa+dy*ca;
      if(Math.abs(lx)<hw+.15&&Math.abs(lz)<hd+.15)solid[ty*MW+tx]=2;}}
  for(const p of KOY_PL)if(p[4]){const tx=Math.floor(VCX+p[1]),ty=Math.floor(VCY+p[2]);if(!solid[ty*MW+tx])solid[ty*MW+tx]=7;}
  for(const [a,r] of KOY_LAMP){const [lx,ly]=koyLamp(a,r),tx=Math.floor(VCX+lx),ty=Math.floor(VCY+ly);if(!solid[ty*MW+tx])solid[ty*MW+tx]=7;}}
function koyBuild(lam){if(KOY.built)return;KOY.built=true;const S=KOY_S;
  const by={};const smoke=[];
  for(const h of houses){if(!h.kv)continue;(by[h.n]=by[h.n]||[]).push({x:h.x,z:h.y,y:hAt(h.x,h.y)-.04,r:h.r});const H=KOY_HOUSE[h.n];
    if(H.chim){const top=H.fl.length*3.12+2.6,cx=H.chim[0]*S,cz=H.chim[1]*S,ca=Math.cos(h.r),sa=Math.sin(h.r);smoke.push([h.x+cx*ca+cz*sa,hAt(h.x,h.y)+top*S,h.y-cx*sa+cz*ca]);}
    for(const [pc,sx,sz,ox,oz] of KOY_SIDE.slice(0,1+(hash(h.x|0,h.y|0)*3|0))){const lx=sx*(H.W/2+ox)*S,lz=sz*(H.D/2+oz)*S,ca=Math.cos(h.r),sa=Math.sin(h.r);const x=h.x+lx*ca+lz*sa,z=h.y-lx*sa+lz*ca;
      (by[pc]=by[pc]||[]).push({x,z,y:hAt(x,z),r:h.r+hash(x|0,z|0)*.6});}}
  for(const p of KOY_PL){const x=VCX+p[1],z=VCY+p[2];(by[p[0]]=by[p[0]]||[]).push({x,z,y:hAt(x,z),r:p[3]===1?koyFace(p[1],p[2]):p[3]*Math.PI/180,s:p[5]||1});}
  for(const g of KOY_GOODS){const x=VCX+g[1],z=VCY+g[2];(by[g[0]]=by[g[0]]||[]).push({x,z,y:hAt(x,z)+g[3],r:g[4]*Math.PI/180,s:g[5]});}
  for(const [a,r] of KOY_LAMP){const [lx,ly]=koyLamp(a,r),x=Math.floor(VCX+lx)+.5,z=Math.floor(VCY+ly)+.5;(by.Lantern_Wall=by.Lantern_Wall||[]).push({x,z,y:hAt(x,z),r:koyFace(x-VCX,z-VCY)+Math.PI,s:1.15});
    LIGHTSRC.push({x,y:hAt(x,z)+1.7,z,c:0xffa050,i:1.3,night:1});}
  for(const k in by)for(const m of koyInst(koyPrefab(k),by[k],{cast:!/Potion|Bottle|Book|Scroll|Candle|Coin/.test(k)}))SC.add(m);
  buildSmoke(smoke);}
// old renderer fallback (kit failed to load): the procedural v2 house, turned to face the square
function koyFallback(lam){if(KOY.built)return;KOY.built=true;const HV=buildHouseV2();const rm=new THREE.MeshLambertMaterial({map:roofTex(),color:'#d89a86',vertexColors:true});
  for(const h of houses){if(!h.kv)continue;for(const [g,m] of [[HV.body,lam],[HV.under,lam],[HV.roof,rm]]){const o=new THREE.Mesh(g,m);o.position.set(h.x,hAt(h.x,h.y),h.y);o.rotation.y=h.r;o.castShadow=o.receiveShadow=true;SC.add(o);}}}
{const bv0=buildVillage;buildVillage=function(lam,glowW){const hs=houses.splice(0);bv0(lam,glowW);houses.push(...hs);KOY.built=false;
  if(KOY.fail)koyFallback(lam);else koyWhen(()=>koyBuild(lam));setTimeout(()=>{if(!KOY.built&&(KOY.fail||!KOY.ready))koyFallback(lam);},12000);};}
villPts=function(){const p=[];for(const h of houses)p.push([(h.door?h.door[0]:h.tx+1.5)*T,(h.door?h.door[1]:h.ty+3.6)*T]);p.push([(VCX-1)*T,(VCY+2.6)*T],[(VCX+2.6)*T,(VCY-.5)*T],[(VCX-2.6)*T,(VCY+.6)*T],[(VCX+.5)*T,(VCY-3)*T]);return p;};
{const hi0=heroInit;heroInit=function(){hi0();koyInit();};}
if(/[?&]dbg\b/.test(location.search))window.__g={get P(){return P;},get cam(){return cam;},get CFG(){return CFG;},get houses(){return houses;},KOY,tp:(x,y)=>{P.x=x*T;P.y=y*T;cam.x=P.x;cam.y=P.y;},ev:s=>eval(s)};
