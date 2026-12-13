// ================= KÖY v3 (9.4.0): Quaternius Medieval Village MegaKit + Fantasy Props MegaKit (CC0 1.0) =================
// houses are assembled at load time from the modular kit pieces, merged per material and drawn instanced (one draw call per prefab+material)
const KOY={ready:false,busy:false,fail:false,src:null,node:{},mats:{},pre:{},cb:[],built:false};
const KOY_S=.82; // kit metres -> tiles
function koyParse(buf){KOY.busy=true;
  try{new GLTFLoader().parse(buf,'',G=>{KOY.src=G.scene;G.scene.updateMatrixWorld(true);for(const c of G.scene.children)KOY.node[c.name]=c;KOY.ready=true;KOY.busy=false;for(const f of KOY.cb.splice(0))try{f();}catch(e){console.warn('koy cb',e);}},
    e=>{console.warn('koy',e);KOY.fail=true;KOY.busy=false;});}catch(e){console.warn('koy',e);KOY.fail=true;KOY.busy=false;}}
function koyInit(){if(KOY.ready||KOY.busy||KOY.fail||typeof KOY_B==='undefined'||typeof GLTFLoader==='undefined')return;koyParse(b64buf(KOY_B));}
function koyWhen(f){if(KOY.ready){f();return;}KOY.cb.push(f);koyInit();}
function koyMat(m){const k=m.name||m.uuid;if(KOY.mats[k])return KOY.mats[k];let r;
  if(/Glass/i.test(k)){r=new THREE.MeshStandardMaterial({color:0x4a331c,emissive:0xffb24c,emissiveIntensity:.38,roughness:.22,metalness:.18,envMap:typeof ENVMAP!=='undefined'?ENVMAP:null,envMapIntensity:.65});if(typeof NIGHTMATS!=='undefined')NIGHTMATS.push(r);}
  else{const isMetal=/Metal|Iron|Gold|Bronze|Steel/i.test(k),isRoof=/Roof|Tile/i.test(k),isDbl=/Vine|Banner|Page|Fabric|Cloth/i.test(k);
    r=new THREE.MeshStandardMaterial({map:m.map||null,color:m.color?m.color.clone():0xffffff,roughness:isMetal?.36:isRoof?.58:.84,metalness:isMetal?.68:isRoof?.07:.02,envMap:typeof ENVMAP!=='undefined'?ENVMAP:null,envMapIntensity:isMetal?.85:isRoof?.42:.24,side:isDbl?THREE.DoubleSide:THREE.FrontSide,alphaTest:/Vine/i.test(k)?.45:0});}
  if(r.map)r.map.anisotropy=16;r.name=k;return KOY.mats[k]=r;}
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
const KOY_INS={d:['Door_1_Round',-.51,0,-.02],d4:['Door_4_Round',-.51,0,-.02],w:['Window_Wide_Round1',0,0,0],t:['Window_Thin_Round1',0,0,0]};
const KOY_HOUSE={
  ev:{W:4,D:6,fl:[{k:'U',f:'dw',b:'ts',r:'tws',l:'swt'},{k:'P',f:'wt',b:'gg',r:'wgw',l:'gwg'}],chim:[1.1,-1.6],vine:1},
  han:{W:6,D:8,fl:[{k:'U',f:'wdw',b:'sts',r:'wsws',l:'swsw'},{k:'P',f:'wtw',b:'gwg',r:'gwgw',l:'wgwg'}],chim:[-1.6,2.2],sign:1,door:'d4',balc:1,dormer:2,banner:'Banner_1',torch:1},
  kulube:{W:4,D:4,fl:[{k:'P',f:'dt',b:'wg',r:'wg',l:'gw'}],chim:[1.1,-.9],vine:1},
  konak:{W:6,D:6,fl:[{k:'U',f:'wdw',b:'tst',r:'wsw',l:'wsw'},{k:'P',f:'twt',b:'gwg',r:'gwg',l:'gwg'}],chim:[1.8,-1.4],door:'d4',balc:1,dormer:1,banner:'Banner_2',torch:1,vine:1},
  ahir:{W:4,D:6,fl:[{k:'U',f:'dt',b:'ss',r:'tst',l:'sws'}],chim:null}};
function koyHouseList(name){const H=KOY_HOUSE[name],W=H.W,D=H.D,L=[];const FH=3.12;
  H.fl.forEach((F,fi)=>{const y=fi*FH,S=KOY_WALL[F.k];
    const side=(pat,ry,pos,isFront)=>{for(let i=0;i<pat.length;i++){const c=pat[i],[x,z]=pos(i);L.push([S[c]||S.s,x,y,z,ry]);
      const ins=c==='d'&&H.door?KOY_INS[H.door]:KOY_INS[c];
      if(ins&&!(c==='d'&&fi>0)){const a=ry*Math.PI/180,ca=Math.cos(a),sa=Math.sin(a);L.push([ins[0],x+ins[1]*ca+ins[3]*sa,y+ins[2],z-ins[1]*sa+ins[3]*ca,ry]);}
      if(c==='t'&&(isFront||fi>0))L.push(['WindowShutters_Thin_Round_Open',x,y,z,ry]);}};
    side(F.f,0,i=>[-W/2+1+2*i,D/2],1);side(F.b,180,i=>[W/2-1-2*i,-D/2],0);side(F.r,90,i=>[W/2,D/2-1-2*i],0);side(F.l,-90,i=>[-W/2,-D/2+1+2*i],0);
    for(const [cx,cz] of [[1,1],[1,-1],[-1,1],[-1,-1]])L.push(['Corner_Exterior_Wood',cx*W/2,y,cz*D/2,0]);});
  const top=H.fl.length*FH;L.push(['Roof_RoundTiles_'+W+'x'+D,0,top,0,0]);L.push(['Roof_Front_Brick'+W,0,top,D/2,0]);L.push(['Roof_Front_Brick'+W,0,top,-D/2,180]);
  if(H.chim)L.push(['Prop_Chimney2',H.chim[0],top-.6,H.chim[1],0]);
  // HD mimari detaylar: balkon korkuluğu, çatı penceresi (dormer), sancak, kapı meşalesi, sarmaşık
  if(H.balc&&H.fl.length>1)L.push(['Balcony_Cross_Straight',0,FH,D/2-.76,0]);
  if(H.dormer){L.push(['Roof_Dormer_RoundTile',W/2-1.52,top+.72,0,0]);if(H.dormer>1)L.push(['Roof_Dormer_RoundTile',-W/2+1.52,top+.72,0,180]);}
  if(H.banner)L.push([H.banner,W/2-.35,FH+2.25,D/2+.08,-90]);
  if(H.torch){const dx=W>=6?1.08:1.12;L.push(['Torch_Metal',-dx,2.05,D/2+.08,0]);L.push(['Torch_Metal',dx,2.05,D/2+.08,0]);}
  if(H.vine){L.push(['Prop_Vine1',-W/2+.95,2.28,D/2+.07,0]);if(H.fl.length>1)L.push(['Prop_Vine4',W/2-.06,FH+1.25,-D/2+1.2,90]);}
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
  ['Anvil',-5.5,-2.2,1,1],['Workbench',-6.1,-4.1,1,1],['Barrel',-7.1,-4.9,0,1],['Whetstone',-3.5,-4.3,1,0],['Pot_1',-5.0,-4.4,15,0],['Bag',-6.7,-3.2,25,0],
  ['Stall_Empty',6.4,-4.2,1,1],['Barrel_Apples',7.6,-5.3,0,1],['Crate_Wooden',5.1,-5.4,20,1],['Vase_2',4.7,-4.6,0,0],['Bag',7.4,-3.8,-20,0],
  ['Stall_Cart_Empty',-5.5,9.2,1,1],['WeaponStand',-3.1,9.3,1,1],['Crate_Wooden',-7.4,8.6,-15,1],['Barrel',-6.6,9.8,0,1],['Bag',-4.3,9.7,40,0],
  ['Table_Large',6.4,9.1,1,1],['Stool',4.9,9.5,0,0],['Barrel',8.1,8.3,0,1],['Vase_2',7.5,9.6,0,0],
  ['FarmCrate_Apple',-3.6,4.3,30,0],['Bucket_Wooden_1',-3.0,5.0,0,0],['Prop_WoodenFence_Single',-4.6,5.8,12,1],['Prop_WoodenFence_Single',-2.4,6.1,-6,1],
  ['Prop_Wagon',-13.4,3.4,96,1],['Cauldron',-9.6,-9.2,0,1],
  ['Bench',3.6,-7.6,1,0],['Bench',-7.8,5.9,1,0],['Bench',2.2,5.8,1,0],['Chest_Wood',9.4,-7.4,1,1]];
// goods on the counters: [piece, x, y, height, ryDeg, scale]
const KOY_GOODS=[['Potion_1',6.1,-4.0,.78,0,1],['Potion_2',6.5,-4.05,.78,40,1],['Potion_4',6.85,-4.1,.78,0,1],['SmallBottle',5.8,-3.95,.78,0,1],['Bottle_1',6.3,-4.3,.78,0,1],
  ['Chalice',6.95,-3.9,.78,0,1],['Mug',5.65,-4.2,.78,30,1],['Pouch_Large',6.6,-3.75,.78,15,1],['Coin_Pile_2',6.2,-3.8,.78,0,1],
  ['Sword_Bronze',-5.6,9.1,.72,80,1],['Axe_Bronze',-5.0,9.0,.72,60,1],['Shield_Wooden',-5.9,9.4,.72,10,1],['Pickaxe_Bronze',-6.1,-4.0,.86,35,.88],
  ['Book_5',6.1,8.95,.72,20,1],['Book_7',6.6,9.1,.72,-30,1],['Scroll_1',6.9,8.9,.72,70,1],['Scroll_2',6.35,9.25,.72,15,1],['Chalice',6.8,9.25,.72,0,1],['Candle_1',5.9,9.3,.72,0,1],['Coin_Pile',6.7,-3.8,.78,0,.9]];
const KOY_LAMP=[[45,13.4],[135,13.4],[-45,13.4],[-135,13.4],[0,22.5],[180,22.5],[90,22.5],[-90,22.5],[20,11.8],[-20,11.8],[160,11.8],[-160,11.8]];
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
  for(const [a,r] of KOY_LAMP){const [lx,ly]=koyLamp(a,r),tx=Math.floor(VCX+lx),ty=Math.floor(VCY+ly);if(!solid[ty*MW+tx])solid[ty*MW+tx]=7;}
  // Yongan Meydanı merkez şadırvan kaidesi (oyuncu doğuş noktası VCX+0.5, VCY+1.6'dan tamamen açık)
  const fx=VCX,fz=VCY-1.6;for(let ty=Math.floor(fz-2);ty<=Math.ceil(fz+2);ty++)for(let tx=Math.floor(fx-2);tx<=Math.ceil(fx+2);tx++){if(Math.hypot(tx+.5-fx,ty+.5-fz)<1.82&&!solid[ty*MW+tx])solid[ty*MW+tx]=7;}}
let _YF_ANIM=null;
function buildYonganFountain(){
  if(_YF_ANIM||typeof SC==='undefined')return;
  const fx=VCX,fz=VCY-1.6,fy=hAt(fx,fz)-.02;
  const G=new THREE.Group();G.position.set(fx,fy,fz);
  const st=typeof wlStone==='function'?wlStone('#b8afa0',fx,fz,0):new THREE.MeshStandardMaterial({color:0xb8afa0,roughness:.85});
  const stD=typeof wlStone==='function'?wlStone('#888072',fx,fz,1):new THREE.MeshStandardMaterial({color:0x888072,roughness:.9});
  const gold=new THREE.MeshStandardMaterial({color:0xe2b44f,emissive:0x3c2604,emissiveIntensity:.32,roughness:.24,metalness:.88,envMap:typeof ENVMAP!=='undefined'?ENVMAP:null,envMapIntensity:1.25});
  const iron=new THREE.MeshStandardMaterial({color:0x2b2824,roughness:.45,metalness:.78,envMap:typeof ENVMAP!=='undefined'?ENVMAP:null,envMapIntensity:.75});
  const add=(geo,mat,x,y,z,rx=0,ry=0,rz=0,cs=true)=>{const m=new THREE.Mesh(geo,mat);m.position.set(x,y,z);m.rotation.set(rx,ry,rz);m.castShadow=cs;m.receiveShadow=true;G.add(m);return m;};
  // Sekizgen basamaklı taş kaide ve oyma havuz duvarı
  add(new THREE.CylinderGeometry(2.08,2.22,.22,8),stD,0,.11,0,0,Math.PI/8);
  add(new THREE.CylinderGeometry(1.86,1.96,.20,8),st,0,.31,0,0,Math.PI/8);
  for(let k=0;k<8;k++){const a=k/8*TAU+Math.PI/8,mx=Math.cos(a)*1.62,mz=Math.sin(a)*1.62;
    add(new THREE.BoxGeometry(1.36,.52,.24),st,mx,.65,mz,0,-a+Math.PI/2);
    add(new THREE.BoxGeometry(1.44,.11,.32),stD,mx,.93,mz,0,-a+Math.PI/2);
    const ca=a+Math.PI/8;add(new THREE.CylinderGeometry(.13,.15,.64,6),stD,Math.cos(ca)*1.74,.70,Math.sin(ca)*1.74);}
  // Havuz içi koyu taş taban + berrak turkuaz su yüzeyi
  add(new THREE.CylinderGeometry(1.52,1.52,.12,16),stD,0,.44,0,0,0,0,false);
  const wMat=new THREE.MeshStandardMaterial({color:0x2698b0,emissive:0x0a3846,emissiveIntensity:.32,roughness:.09,metalness:.14,transparent:true,opacity:.88,envMap:typeof ENVMAP!=='undefined'?ENVMAP:null,envMapIntensity:1.35});
  const waterDisc=add(new THREE.CylinderGeometry(1.53,1.53,.06,24),wMat,0,.81,0,0,0,0,false);
  // Merkez yontma taş sütun + çift kademeli çanak + altın Göktürk güneş alemi
  add(new THREE.CylinderGeometry(.42,.52,.85,8),stD,0,.85,0,0,Math.PI/8);
  add(new THREE.CylinderGeometry(.82,.42,.26,12),st,0,1.35,0);
  add(new THREE.CylinderGeometry(.76,.76,.05,16),wMat,0,1.49,0,0,0,0,false);
  add(new THREE.CylinderGeometry(.24,.30,.92,10),st,0,1.90,0);
  add(new THREE.CylinderGeometry(.46,.22,.20,12),stD,0,2.42,0);
  add(new THREE.TorusGeometry(.28,.045,8,18),gold,0,2.56,0,Math.PI/2);
  add(new THREE.SphereGeometry(.19,14,12),gold,0,2.78,0);
  add(new THREE.ConeGeometry(.07,.48,8),gold,0,3.12,0);
  // 4 bronz su oluğu + 4 köşe taş meşale/mangal (gece altın parıltı)
  const jets=[],rings=[];
  const jetMat=new THREE.MeshBasicMaterial({color:0xc8f4ff,transparent:true,opacity:.56,depthWrite:false});
  for(let k=0;k<4;k++){const a=k*Math.PI/2;
    add(new THREE.CylinderGeometry(.04,.055,.32,6),gold,Math.cos(a)*.42,2.42,Math.sin(a)*.42,0,-a,Math.PI/2-.28);
    const j=add(new THREE.CylinderGeometry(.024,.065,1.62,6),jetMat,Math.cos(a)*.68,1.60,Math.sin(a)*.68,0,-a,-.16,false);jets.push(j);
    const rm=new THREE.MeshBasicMaterial({color:0xe8fbff,transparent:true,opacity:.45,side:THREE.DoubleSide,depthWrite:false});
    const rg=add(new THREE.RingGeometry(.12,.22,16),rm,Math.cos(a)*.92,.85,Math.sin(a)*.92,-Math.PI/2,0,0,false);rings.push(rg);
    // Köşe taş fener direkleri (45° çaprazda)
    const ba=a+Math.PI/4,bx=Math.cos(ba)*2.18,bz=Math.sin(ba)*2.18;
    add(new THREE.CylinderGeometry(.14,.18,.68,6),stD,bx,.34,bz);
    add(new THREE.CylinderGeometry(.22,.12,.18,8),iron,bx,.76,bz);
    const emb=new THREE.MeshStandardMaterial({color:0xff7a24,emissive:0xff6a18,emissiveIntensity:1.55,roughness:.5});
    add(new THREE.SphereGeometry(.12,8,6),emb,bx,.90,bz,0,0,0,false);
    LIGHTSRC.push({x:fx+bx,y:fy+1.15,z:fz+bz,c:0xff9a3c,i:1.15,night:1});}
  const topJet=add(new THREE.ConeGeometry(.14,.55,10,1,true),jetMat,0,2.72,0,0,0,0,false);
  SC.add(G);if(typeof pfRegGroup==='function')pfRegGroup(G,5);
  _YF_ANIM={waterDisc,jets,rings,topJet};
}
if(typeof renderFinal==='function'){const _rfYF=renderFinal;renderFinal=function(){
  if(_YF_ANIM){const t=performance.now()*.0028;
    _YF_ANIM.waterDisc.position.y=.805+Math.sin(t*1.6)*.012;
    _YF_ANIM.topJet.scale.set(1+Math.sin(t*3.1)*.08,.92+Math.cos(t*4.2)*.14,1+Math.cos(t*3.1)*.08);
    _YF_ANIM.rings.forEach((rg,i)=>{const p=(t*.7+i*.25)%1;rg.scale.setScalar(.6+p*1.65);rg.material.opacity=.48*(1-p);});
    _YF_ANIM.jets.forEach((j,i)=>{j.scale.x=j.scale.z=.88+Math.sin(t*5.5+i*1.7)*.18;});}
  return _rfYF.apply(this,arguments);};}
// Meydan sokak fenerleri için taş kaideli yüksek demir/ahşap direkler (asılı fenerleri 2.7m yükseğe taşır)
function koyAddLampPosts(pts){
  if(!pts||!pts.length||typeof SC==='undefined')return;
  const stM=typeof wlStone==='function'?wlStone('#9c9488',VCX,VCY,1):new THREE.MeshStandardMaterial({color:0x9c9488,roughness:.88});
  const wdM=new THREE.MeshStandardMaterial({color:0x3c291b,roughness:.72,metalness:.08});
  const irM=new THREE.MeshStandardMaterial({color:0x2b2928,roughness:.42,metalness:.75,envMap:typeof ENVMAP!=='undefined'?ENVMAP:null,envMapIntensity:.8});
  const glM=new THREE.MeshStandardMaterial({color:0xffd888,emissive:0xffa030,emissiveIntensity:1.1,roughness:.25});
  if(typeof NIGHTMATS!=='undefined')NIGHTMATS.push(glM);
  const gBase=new THREE.CylinderGeometry(.24,.30,.46,8);gBase.translate(0,.23,0);
  const gPole=new THREE.CylinderGeometry(.085,.115,2.75,8);gPole.translate(0,1.72,0);
  const gCap=new THREE.CylinderGeometry(.15,.12,.16,8);gCap.translate(0,3.12,0);
  const gGlow=new THREE.SphereGeometry(.13,8,6);gGlow.translate(0,2.36,0);
  const m4=new THREE.Matrix4(),q=new THREE.Quaternion(),e=new THREE.Euler(),p=new THREE.Vector3(),s=new THREE.Vector3(1,1,1);
  const bks=new Map();for(const it of pts){const k=Math.floor(it.x/64)+','+Math.floor(it.z/64);if(!bks.has(k))bks.set(k,[]);bks.get(k).push(it);}
  for(const list of bks.values()){
    const B=new THREE.InstancedMesh(gBase,stM,list.length),P2=new THREE.InstancedMesh(gPole,wdM,list.length),C=new THREE.InstancedMesh(gCap,irM,list.length),Gl=new THREE.InstancedMesh(gGlow,glM,list.length);
    list.forEach((it,i)=>{e.set(0,it.r||0,0);q.setFromEuler(e);p.set(it.x,it.y0,it.z);m4.compose(p,q,s);B.setMatrixAt(i,m4);P2.setMatrixAt(i,m4);C.setMatrixAt(i,m4);
      const dx=Math.sin(it.r||0)*.72,dz=Math.cos(it.r||0)*.72;p.set(it.x+dx,it.y0,it.z+dz);m4.compose(p,q,s);Gl.setMatrixAt(i,m4);});
    for(const I of [B,P2,C,Gl]){I.castShadow=I!==Gl;I.receiveShadow=I!==Gl;I.instanceMatrix.needsUpdate=true;I.computeBoundingSphere();if(typeof PROPS!=='undefined')PROPS.push(I);SC.add(I);}}
}
function koyBuild(lam){if(KOY.built)return;KOY.built=true;const S=KOY_S;
  const by={};const smoke=[];
  for(const h of houses){if(!h.kv)continue;(by[h.n]=by[h.n]||[]).push({x:h.x,z:h.y,y:hAt(h.x,h.y)-.04,r:h.r});const H=KOY_HOUSE[h.n];
    if(H.chim){const top=H.fl.length*3.12+2.6,cx=H.chim[0]*S,cz=H.chim[1]*S,ca=Math.cos(h.r),sa=Math.sin(h.r);smoke.push([h.x+cx*ca+cz*sa,hAt(h.x,h.y)+top*S,h.y-cx*sa+cz*ca]);}
    if(H.torch){const dx=1.08*S,dz=(H.D/2+.22)*S,ca=Math.cos(h.r),sa=Math.sin(h.r),ty=hAt(h.x,h.y)+2.15*S;
      for(const sx of [-1,1])LIGHTSRC.push({x:h.x+(sx*dx)*ca+dz*sa,y:ty,z:h.y-(sx*dx)*sa+dz*ca,c:0xff9638,i:.95,night:1});}
    for(const [pc,sx,sz,ox,oz] of KOY_SIDE.slice(0,1+(hash(h.x|0,h.y|0)*3|0))){const lx=sx*(H.W/2+ox)*S,lz=sz*(H.D/2+oz)*S,ca=Math.cos(h.r),sa=Math.sin(h.r);const x=h.x+lx*ca+lz*sa,z=h.y-lx*sa+lz*ca;
      (by[pc]=by[pc]||[]).push({x,z,y:hAt(x,z),r:h.r+hash(x|0,z|0)*.6});}}
  for(const p of KOY_PL){const x=VCX+p[1],z=VCY+p[2];(by[p[0]]=by[p[0]]||[]).push({x,z,y:hAt(x,z),r:p[3]===1?koyFace(p[1],p[2]):p[3]*Math.PI/180,s:p[5]||1});}
  for(const g of KOY_GOODS){const x=VCX+g[1],z=VCY+g[2];(by[g[0]]=by[g[0]]||[]).push({x,z,y:hAt(x,z)+g[3],r:g[4]*Math.PI/180,s:g[5]});}
  const lampPts=[];
  for(const [a,r] of KOY_LAMP){const [lx,ly]=koyLamp(a,r),x=Math.floor(VCX+lx)+.5,z=Math.floor(VCY+ly)+.5,y0=hAt(x,z),ang=koyFace(x-VCX,z-VCY);
    (by.Lantern_Wall=by.Lantern_Wall||[]).push({x,z,y:y0+2.05,r:ang,s:1.0});lampPts.push({x,z,y0,r:ang});
    LIGHTSRC.push({x,y:y0+2.5,z,c:0xffa050,i:1.35,night:1});}
  // Demirci ocağı sıcak ışık kaynağı
  LIGHTSRC.push({x:VCX-8.4,y:hAt(VCX-8.4,VCY-4.3)+1.2,z:VCY-4.3,c:0xff6e20,i:1.35,night:0});
  for(const k in by)for(const m of koyInst(koyPrefab(k),by[k],{cast:!/Potion|Bottle|Book|Scroll|Candle|Coin|Chalice|Mug|Pouch/.test(k)}))SC.add(m);
  koyAddLampPosts(lampPts);
  buildYonganFountain();
  buildSmoke(smoke);}
// old renderer fallback (kit failed to load): the procedural v2 house, turned to face the square
function koyFallback(lam){if(KOY.built)return;KOY.built=true;const HV=buildHouseV2();const rm=new THREE.MeshLambertMaterial({map:roofTex(),color:'#d89a86',vertexColors:true});
  for(const h of houses){if(!h.kv)continue;for(const [g,m] of [[HV.body,lam],[HV.under,lam],[HV.roof,rm]]){const o=new THREE.Mesh(g,m);o.position.set(h.x,hAt(h.x,h.y),h.y);o.rotation.y=h.r;o.castShadow=o.receiveShadow=true;SC.add(o);}}}
{const bv0=buildVillage;buildVillage=function(lam,glowW){const hs=houses.splice(0);bv0(lam,glowW);houses.push(...hs);KOY.built=false;_YF_ANIM=null;
  if(KOY.fail)koyFallback(lam);else koyWhen(()=>koyBuild(lam));setTimeout(()=>{if(!KOY.built&&(KOY.fail||!KOY.ready))koyFallback(lam);},12000);};}
villPts=function(){const p=[];for(const h of houses)p.push([(h.door?h.door[0]:h.tx+1.5)*T,(h.door?h.door[1]:h.ty+3.6)*T]);p.push([(VCX-1)*T,(VCY+2.6)*T],[(VCX+2.8)*T,(VCY-.6)*T],[(VCX-2.8)*T,(VCY+.6)*T],[(VCX+.5)*T,(VCY-4.4)*T]);return p;};
{const hi0=heroInit;heroInit=function(){hi0();koyInit();};}
if(/[?&]dbg\b/.test(location.search))window.__g={get P(){return P;},get cam(){return cam;},get CFG(){return CFG;},get houses(){return houses;},KOY,tp:(x,y)=>{P.x=x*T;P.y=y*T;cam.x=P.x;cam.y=P.y;},ev:s=>eval(s)};
