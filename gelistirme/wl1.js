// ================= WL1 v10.15: köy ve obaların etrafına ahşap çit (palisat), kapı kuleleri ve kapı meşaleleri =================
// Yongan 25 kare yarıçaplı bir çitle çevrilir; yolların geçtiği yerler kapı olur. Her oba 28.5 karelik çitle çevrilir,
// Yongan'a bakan yönde ve karşısında birer kapı vardır. Çit kazıkları geçilmez; kazıklar tek çizim çağrılı örneklenmiş ağdır.
const WL={rings:[],built:false};
function wlRings(){const R=[{x:VCX+.5,y:VCY+.5,r:25,gates:null,big:1}];if(typeof VK!=='undefined')for(const v of VK)R.push({x:v.x+.5,y:v.y+.5,r:28.5,gates:[v.face,v.face+Math.PI]});return R;}
function wlGen(){WL.rings=wlRings();WL.stakes=[];WL.towers=[];
  for(const g of WL.rings){const n=Math.round(TAU*g.r/.5);let gapRun=0;const gateAt=[];
    for(let i=0;i<n;i++){const a=i/n*TAU,x=g.x+Math.cos(a)*g.r,y=g.y+Math.sin(a)*g.r,tx=Math.floor(x),ty=Math.floor(y);if(tx<3||ty<3||tx>=MW-3||ty>=MH-3)continue;const k=ty*MW+tx;
      let gate=false;if(g.gates){for(const ga of g.gates)if(Math.abs(angDiff(a,ga))<3.4/g.r)gate=true;}
      else{for(let dy=-2;dy<=2&&!gate;dy++)for(let dx=-2;dx<=2;dx++)if(ground[(ty+dy)*MW+tx+dx]===1){gate=true;break;}}
      if(ground[k]===3)continue;
      if(gate){gateAt.push(a);continue;}
      if(solid[k]===2)continue;solid[k]=7;WL.stakes.push([x,y,a]);}
    // kapı kuleleri: kapı aralığının iki yanına
    gateAt.sort((p,q)=>p-q);const groups=[];for(const a of gateAt){const L=groups[groups.length-1];if(L&&Math.abs(angDiff(a,L[L.length-1]))<.2)L.push(a);else groups.push([a]);}
    if(groups.length>1&&Math.abs(angDiff(groups[0][0],groups[groups.length-1][groups[groups.length-1].length-1]))<.2){groups[0]=groups.pop().concat(groups[0]);}
    for(const G of groups){for(const a of [G[0]-.06,G[G.length-1]+.06]){const x=g.x+Math.cos(a)*g.r,y=g.y+Math.sin(a)*g.r;WL.towers.push([x,y,a]);const tx=Math.floor(x),ty=Math.floor(y);for(let dy=0;dy<=1;dy++)for(let dx=0;dx<=1;dx++){const kk=(ty+dy-1)*MW+tx+dx-1;if(solid[kk]!==2)solid[kk]=7;}}}}}
{const gm=genMap;genMap=function(){gm();try{wlGen();}catch(e){console.warn('wl',e);}};}
function wlBuild(){if(WL.built||!SC||!WL.stakes)return;WL.built=true;
  const wood=new THREE.MeshLambertMaterial({color:0x6a4a2c}),dark=new THREE.MeshLambertMaterial({color:0x3a281a}),roof=new THREE.MeshLambertMaterial({color:0x7a3a22});
  // kazık: altıgen gövde + sivri uç, birleştirilmiş geometri
  const body=new THREE.CylinderGeometry(.13,.15,2.1,6);body.translate(0,1.05,0);const tip=new THREE.ConeGeometry(.13,.35,6);tip.translate(0,2.27,0);
  const geo=(()=>{const A=body.toNonIndexed(),B=tip.toNonIndexed(),g=new THREE.BufferGeometry();for(const k of ['position','normal']){const a1=A.attributes[k].array,b1=B.attributes[k].array,c=new Float32Array(a1.length+b1.length);c.set(a1);c.set(b1,a1.length);g.setAttribute(k,new THREE.BufferAttribute(c,3));}return g;})();
  const N=WL.stakes.length,im=new THREE.InstancedMesh(geo,wood,N),m4=new THREE.Matrix4(),q=new THREE.Quaternion(),e=new THREE.Euler(),p=new THREE.Vector3(),s=new THREE.Vector3(),col=new THREE.Color();
  WL.stakes.forEach(([x,y,a],i)=>{const h=hash(x*31|0,y*17|0);e.set((h-.5)*.08,a,(hash(y*7|0,x*3|0)-.5)*.08);q.setFromEuler(e);p.set(x,hAt(x,y)-.15,y);s.set(1,.85+h*.35,1);m4.compose(p,q,s);im.setMatrixAt(i,m4);col.setHSL(.07+h*.02,.35,.24+h*.1);im.setColorAt(i,col);});
  im.castShadow=true;im.receiveShadow=true;im.userData.noSnow=0;SC.add(im);
  // yatay kuşak: her 6 kazıkta bir, kazıkları bağlayan iki ince kalas
  const rail=new THREE.BoxGeometry(.08,.12,1);const ri=[];for(let i=0;i<N-1;i++){const A=WL.stakes[i],B=WL.stakes[i+1];const d=Math.hypot(B[0]-A[0],B[1]-A[1]);if(d>.9)continue;for(const yy of [.7,1.55])ri.push([(A[0]+B[0])/2,(A[1]+B[1])/2,yy,Math.atan2(B[0]-A[0],B[1]-A[1]),d]);}
  const rm=new THREE.InstancedMesh(rail,dark,ri.length);ri.forEach(([x,z,yy,r,d],i)=>{q.setFromEuler(e.set(0,r,0));p.set(x,hAt(x,z)+yy,z);s.set(1,1,d+.05);m4.compose(p,q,s);rm.setMatrixAt(i,m4);});rm.castShadow=true;SC.add(rm);
  // kuleler: dört direk, platform, korkuluk, sivri çatı, meşale
  const post=new THREE.CylinderGeometry(.12,.14,4.2,6);post.translate(0,2.1,0);const plat=new THREE.BoxGeometry(1.9,.18,1.9);const rf=new THREE.ConeGeometry(1.45,1.3,4);
  for(const [x,y,a] of WL.towers){const G=new THREE.Group();G.position.set(x,hAt(x,y)-.1,y);G.rotation.y=-a+Math.PI/4;
    for(const [ox,oz] of [[-.75,-.75],[.75,-.75],[-.75,.75],[.75,.75]]){const m=new THREE.Mesh(post,wood);m.position.set(ox,0,oz);m.castShadow=true;G.add(m);}
    const pl=new THREE.Mesh(plat,dark);pl.position.y=3.3;pl.castShadow=true;G.add(pl);
    for(const [ox,oz,w,dd] of [[0,-.9,1.9,.08],[0,.9,1.9,.08],[-.9,0,.08,1.9],[.9,0,.08,1.9]]){const b=new THREE.Mesh(new THREE.BoxGeometry(w,.5,dd),wood);b.position.set(ox,3.65,oz);G.add(b);}
    const r=new THREE.Mesh(rf,roof);r.position.y=4.85;r.rotation.y=Math.PI/4;r.castShadow=true;G.add(r);
    SC.add(G);if(typeof glowSprite==='function'){const gs=glowSprite('#ffa040',.9,G,.75);gs.position.set(0,3.9,0);}LIGHTSRC.push({x,y:hAt(x,y)+3.8,z:y,c:0xff9a40,i:1.2,night:1});}}
{const kb=koyBuild;koyBuild=function(lam){const was=KOY.built;kb(lam);if(!was)try{wlBuild();}catch(e){console.warn('wl build',e);}};}
