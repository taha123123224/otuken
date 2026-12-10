// ================= PZ2 v10.24: Büyük Pazar — kalıcı tezgâh ve yeni tezgâh tasarımı =================
// Tezgâh kayda yazılır: oyundan çıkıp girince (ya da sayfa yenilenince) pazar meydanındaysan tezgâhın aynı eşya ve
// fiyatlarla kendiliğinden yeniden açılır. Eşyalar çanta yuvası + eşya türüyle eşlenir; çantadan çıkan eşya listeden düşer.
// Tezgâhlar: ahşap tezgâh, dört direk üstünde dalgalı çizgili tente ve saçaklı kenar, raflarda kumaş topları, küpler,
// çuval, fıçı, sepet ve oyunun kendi eşya modelleri (iksir, kitap, kılıç, para kesesi), yanında fener.
function pzSaveState(){if(!P)return;try{P.pzSave=PZ.open||PZ.items.length?{open:!!PZ.open,title:PZ.title||'',at:PZ.at,items:PZ.items.map(e=>{const k=P.inv.findIndex(x=>x&&x.u===e.u);const it=P.inv[k];return it?{k,id:it.id,plus:it.plus|0,price:e.price}:null;}).filter(Boolean)}:null;}catch(e){}}
{const o=pzOpen;pzOpen=function(){o.apply(this,arguments);pzSaveState();try{save();}catch(e){}};}
{const c=pzClose;pzClose=function(msg){const was=PZ.open;c.apply(this,arguments);if(was&&!PZ.restoring){pzSaveState();if(P&&P.pzSave)P.pzSave.open=false;try{save();}catch(e){}}};}
// tezgâh kurulurken (eşya ekle/çıkar) de kaydet
setInterval(()=>{try{if(P&&state==='play'&&PZR.ok){const key=JSON.stringify([PZ.open,PZ.title,PZ.items]);if(key!==PZ._sk){PZ._sk=key;pzSaveState();}}}catch(e){}},1500);
// girişte geri yükleme: meydandaysan tezgâh yeniden açılır
setInterval(()=>{try{if(!P||state!=='play'||PZ._rest===P.name)return;const sv=P.pzSave;if(!sv){PZ._rest=P.name;return;}if(!PZR.ok)return;
    const items=[];for(const e of sv.items||[]){let it=P.inv[e.k];if(!it||it.id!==e.id||(it.plus|0)!==e.plus)it=P.inv.find(x=>x&&x.id===e.id&&(x.plus|0)===e.plus&&!items.some(y=>y.u===x.u));if(it)items.push({u:it.u,price:e.price});}
    PZ.items=items;PZ.title=sv.title||PZ.title;PZ._rest=P.name;
    if(sv.open&&items.length){if(!pzIn()&&sv.at){P.x=sv.at[0];P.y=sv.at[1];P.face=sv.at[2]||P.face;}if(pzIn()){PZ.restoring=1;pzOpen();PZ.restoring=0;log('Tezgâhın yeniden açıldı ('+items.length+' eşya).','good');}}}catch(e){console.warn('pz geri',e);}},1000);
// ---- yeni tezgâh modeli
function pzCanvasStripe(a,b,n){const c=document.createElement('canvas');c.width=256;c.height=64;const g=c.getContext('2d');for(let i=0;i<n;i++){g.fillStyle=i%2?b:a;g.fillRect(i*256/n,0,256/n+1,64);}
  const gr=g.createLinearGradient(0,0,0,64);gr.addColorStop(0,'#ffffff18');gr.addColorStop(1,'#00000030');g.fillStyle=gr;g.fillRect(0,0,256,64);
  for(let i=0;i<1400;i++){g.fillStyle=`rgba(0,0,0,${Math.random()*.06})`;g.fillRect(Math.random()*256,Math.random()*64,1,1);}const t=new THREE.CanvasTexture(c);t.colorSpace=THREE.SRGBColorSpace;t.anisotropy=4;return t;}
const PZ_MAT={};const pzM=(k,f)=>PZ_MAT[k]||(PZ_MAT[k]=f());
pzStallMesh=function(col,goods){const G=new THREE.Group();const wood=pzM('w',()=>new THREE.MeshStandardMaterial({color:0x7a5434,roughness:.85})),dark=pzM('d',()=>new THREE.MeshStandardMaterial({color:0x4a3220,roughness:.9})),
    rope=pzM('r',()=>new THREE.MeshStandardMaterial({color:0xb89a6a,roughness:1})),iron=pzM('i',()=>new THREE.MeshStandardMaterial({color:0x3a3a3e,metalness:.7,roughness:.45}));
  const add=(geo,m,x,y,z,ry=0,rx=0,rz=0)=>{const o=new THREE.Mesh(geo,m);o.position.set(x,y,z);o.rotation.set(rx,ry,rz);o.castShadow=o.receiveShadow=true;G.add(o);return o;};
  // tezgâh: tahta kutu, üst tabla, ön yüzde dikey tahtalar
  add(new THREE.BoxGeometry(1,.86,2.6),wood,0,.43,0);add(new THREE.BoxGeometry(1.14,.07,2.76),dark,0,.9,0);
  for(let i=0;i<7;i++)add(new THREE.BoxGeometry(.03,.8,.34),dark,-.515,.42,-1.13+i*.377);
  // direkler ve tente (dalgalı, çizgili), saçaklı kenar
  for(const [x,z] of [[-.62,-1.3],[-.62,1.3],[.7,-1.3],[.7,1.3]])add(new THREE.CylinderGeometry(.045,.055,x<0?2.25:2.55,8),dark,x,x<0?1.12:1.27,z);
  const tex=pzCanvasStripe(col,'#f2e6c8',10);const cm=new THREE.MeshStandardMaterial({map:tex,roughness:.9,side:THREE.DoubleSide});
  const cg=new THREE.PlaneGeometry(1.75,3,6,12);const p=cg.attributes.position;for(let i=0;i<p.count;i++){const x=p.getX(i),y=p.getY(i);p.setZ(i,Math.sin((y/3+.5)*Math.PI*3)*.035-Math.pow(x/.9,2)*.08);}cg.computeVertexNormals();
  {const roof=new THREE.Group();roof.position.set(.04,2.42,0);roof.rotation.z=.26;G.add(roof);const can=new THREE.Mesh(cg,cm);can.rotation.x=-Math.PI/2;can.castShadow=true;roof.add(can);}
  {const vt=new THREE.PlaneGeometry(.32,3,1,1);const val=new THREE.Mesh(vt,cm);val.position.set(-.82,2.08,0);val.rotation.y=Math.PI/2;G.add(val);
    for(let i=0;i<12;i++){const tr=new THREE.Mesh(new THREE.ConeGeometry(.06,.14,3),cm);tr.position.set(-.83,1.86,-1.38+i*.25);tr.rotation.z=Math.PI;G.add(tr);}}
  // mallar: kumaş topları, küpler, çuval, sepet, fıçı
  const gc=goods||['#b83a2a','#e8c063','#3a7a4a','#2a5a9a','#8a3a8a','#d8d0c0'];
  for(let i=0;i<5;i++){const m=new THREE.MeshStandardMaterial({color:gc[i%gc.length],roughness:.95});add(new THREE.CylinderGeometry(.09,.09,.7,12),m,-.1+(i%2)*.18,1.02+(i>2?.17:0),-1+i*.34,0,0,Math.PI/2);}
  const clay=pzM('c',()=>new THREE.MeshStandardMaterial({color:0xb0633a,roughness:.8}));for(let i=0;i<3;i++){add(new THREE.SphereGeometry(.12,10,8),clay,.25,1.04,.55+i*.25);add(new THREE.CylinderGeometry(.05,.07,.12,8),clay,.25,1.18,.55+i*.25);}
  add(new THREE.CylinderGeometry(.32,.28,.7,12),dark,.25,.35,-1.75);add(new THREE.TorusGeometry(.32,.02,6,16),iron,.25,.6,-1.75,0,Math.PI/2);add(new THREE.TorusGeometry(.3,.02,6,16),iron,.25,.12,-1.75,0,Math.PI/2);
  const sack=pzM('s',()=>new THREE.MeshStandardMaterial({color:0xc9b48a,roughness:1}));const sk=add(new THREE.SphereGeometry(.28,10,8),sack,-.2,.25,1.78);sk.scale.set(1,1.2,1);add(new THREE.CylinderGeometry(.06,.12,.15,8),rope,-.2,.58,1.78);
  const bas=add(new THREE.CylinderGeometry(.22,.17,.2,14,1,true),rope,.5,1.03,-.55);bas.material=pzM('b',()=>new THREE.MeshStandardMaterial({color:0x9a7a4a,roughness:1,side:THREE.DoubleSide}));
  for(let i=0;i<5;i++)add(new THREE.SphereGeometry(.055,8,6),pzM('ap',()=>new THREE.MeshStandardMaterial({color:0xc8302a,roughness:.6})),.5+Math.cos(i*1.3)*.09,1.1,-.55+Math.sin(i*1.3)*.09);
  // kit eşyaları (yüklendiyse)
  try{if(KOY.ready)for(const [n,x,z,ry] of [['Potion_1',.1,-.3,0],['Potion_2',.15,-.12,0],['Book_5',.12,.18,.4],['Coin_Pile',.2,.35,0]]){if(!KOY.node[n])continue;const pre=koyPrefab(n);for(const k in pre){const o=new THREE.Mesh(pre[k].g,pre[k].m);o.scale.setScalar(KOY_S);o.position.set(x,.94,z);o.rotation.y=ry;o.castShadow=true;G.add(o);}}}catch(e){}
  // fener
  const ln=pzM('l',()=>new THREE.MeshStandardMaterial({color:0xffa050,emissive:0xff7a20,emissiveIntensity:1.6}));add(new THREE.CylinderGeometry(.1,.1,.24,8),ln,-.66,1.95,1.3);add(new THREE.ConeGeometry(.13,.12,8),iron,-.66,2.12,1.3);
  return G;};
// v10.26: tezgâhlar köy kitinin gerçek tezgâh modelleriyle (sırayla tezgâh ve el arabası), üstlerinde ve yanlarında kitin
// meyve sandıkları, fıçıları, küpleri, iksirleri; tente bezleri her tezgâhta farklı renk.
{const sm0=pzStallMesh;let n=0;pzStallMesh=function(col,goods){if(typeof KOY==='undefined'||!KOY.ready||!KOY.node.Stall_Empty)return sm0(col,goods);const G=new THREE.Group();const k=n++;
  const put=(name,x,y,z,ry,s)=>{if(!KOY.node[name])return null;const pre=koyPrefab(name);const g=new THREE.Group();for(const key in pre){let m=pre[key].m;
      if(/Cloth|Fabric/i.test(key)){m=m.clone();m.color=new THREE.Color(col);}const o=new THREE.Mesh(pre[key].g,m);o.castShadow=o.receiveShadow=true;g.add(o);}
    g.scale.setScalar(KOY_S*(s||1));g.position.set(x,y,z);g.rotation.y=ry||0;G.add(g);return g;};
  const cart=k%3===2&&KOY.node.Stall_Cart_Empty;put(cart?'Stall_Cart_Empty':'Stall_Empty',0,0,0,-Math.PI/2,1.25);
  const H=cart?.75:.92;const L=[['Potion_1',.05,H,-.5],['Potion_2',.1,H,-.3],['Potion_4',0,H,-.1],['Pot_1',.05,H,.25,0,.9],['FarmCrate_Apple',.0,H,.65,0,.7]];
  const sets=[L,[['Barrel_Apples',0,H-.05,-.4,0,.55],['Pot_1',.05,H,.3,0,.9],['Potion_1',.1,H,.6]],[['FarmCrate_Apple',0,H,-.4,0,.7],['FarmCrate_Apple',0,H,.35,.4,.7]]];
  for(const [nm,x,y,z,ry,s] of sets[k%3])put(nm,x,y,z,ry||0,s||1);
  put('Barrel',.9,0,-1.3,0,.9);put('Crate_Wooden',.95,0,1.25,.3,.85);if(k%2)put('Barrel_Apples',-.9,0,1.4,0,.9);
  return G;};}
// 10.30.2: tezgâha (ya da tezgâhın başındaki satıcıya) dünyada tıklayınca tezgâh açılır — kendi tezgâhın yönetim penceresi, başkasınınki satın alma penceresi
function pzStallAt(){const L=[];if(typeof PZ==='undefined'||!PZ.meshes)return L;for(const [k,m] of PZ.meshes)L.push({id:'pzStall',peer:k,x:m.position.x*T,y:m.position.z*T,name:'Tezgâh'});return L;}
{const pa=pickAt;pickAt=function(sx,sy){let best=pa(sx,sy);try{if(best&&best.kind==='other'&&best.o&&best.o.pz){return {kind:'npc',o:{id:'pzStall',peer:best.o.peer,x:best.o.x,y:best.o.y,name:'Tezgâh'}};}
    let bd=1e9,hit=null;for(const s of pzStallAt()){if(!near(s.x,s.y,40))continue;const p=scr(s.x,s.y,1.2);if(!p)continue;const d=hyp(p[0]-sx,p[1]-sy),rp=Math.max(28,1.5*p[2]);if(d<rp&&d<bd){bd=d;hit=s;}}
    if(hit&&(!best||best.kind==='drop'||best.kind==='npc'&&best.o&&best.o.id!=='pzStall'&&bd<20||!best))return {kind:'npc',o:hit};}catch(e){}return best;};}
{const on=openNpc;openNpc=function(n){if(n&&n.id==='pzStall'){curNpc=null;P.target=null;P.auto=false;if(n.peer==='me'){PZ.view=null;pzPanel(true);pzRender();}else pzView(n.peer);try{AU.play('open');}catch(e){}return;}return on(n);};}
