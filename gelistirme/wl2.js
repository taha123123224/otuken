// ================= WL2 v10.18: kesintisiz surlar =================
// Çit halkasının yarıçapı artık içerideki en uzak evin ötesine itilir; böylece evlerin üstüne denk gelip boşluk bırakan
// parçalar kalmaz. Yongan taş surla (mazgallı, kırmızı direkli Çin tarzı kapı takı ve kiremit çatılı kapı köşkü),
// obalar taş temelli kalın palisatla çevrilir. Halkada köşegen sızıntı kalmasın diye her kazık karesinin komşusu da kapatılır.
wlRings=function(){const R=[{x:VCX+.5,y:VCY+.5,r:25,gates:null,big:1}];if(typeof VK!=='undefined')for(const v of VK)R.push({x:v.x+.5,y:v.y+.5,r:28.5,gates:[v.face,v.face+Math.PI]});
  for(const g of R){let mx=0;const S=Math.ceil(g.r+28);for(let dy=-S;dy<=S;dy++)for(let dx=-S;dx<=S;dx++){const tx=Math.floor(g.x)+dx,ty=Math.floor(g.y)+dy;if(tx<0||ty<0||tx>=MW||ty>=MH)continue;if(solid[ty*MW+tx]!==2)continue;const d=Math.hypot(tx+.5-g.x,ty+.5-g.y);if(d<g.r+27)mx=Math.max(mx,d);}
    g.r=Math.max(g.r,mx+2.6);}
  return R;};
{const wg=wlGen;wlGen=function(){wg();try{ // köşegen sızıntıyı kapat ve halkayı işaretle
  for(const s of WL.stakes){const tx=Math.floor(s[0]),ty=Math.floor(s[1]);const ox=Math.cos(s[2])>0?-1:1,oy=Math.sin(s[2])>0?-1:1;for(const [ax,ay] of [[tx+ox,ty],[tx,ty+oy]]){const k=ay*MW+ax;if(solid[k]===0&&ground[k]!==1&&ground[k]!==3){const d0=Math.hypot(ax+.5-s[0],ay+.5-s[1]);if(d0<.9)solid[k]=7;}}}
  const Y=WL.rings[0];for(const s of WL.stakes)s[3]=Math.abs(Math.hypot(s[0]-Y.x,s[1]-Y.y)-Y.r)<.6?1:0;
  // kapı grupları (merkez açı ve açıklık) — köşk ve tak için
  WL.gates=[];for(const g of WL.rings){const st=WL.stakes.filter(s=>Math.abs(Math.hypot(s[0]-g.x,s[1]-g.y)-g.r)<.6).map(s=>Math.atan2(s[1]-g.y,s[0]-g.x)).sort((a,b)=>a-b);
    for(let i=0;i<st.length;i++){const a=st[i],b=i+1<st.length?st[i+1]:st[0]+TAU;const gap=b-a;if(gap*g.r>1.6&&gap*g.r<14){WL.gates.push({x:g.x,y:g.y,r:g.r,a:a+gap/2,w:gap*g.r,big:!!g.big});}}}
}catch(e){console.warn('wl2',e);}};}
// yontma taş duvar malzemesi: dünya konumundan, halka merkezine göre yay uzunluğu boyunca sıralı taş örgüsü (derz, taş başına renk,
// kenar gölgesi, alt kısımda yosun ve kir); kuleler ve dişler de aynı malzemeyi kullanır, böylece örgü kesintisizdir
function wlStone(col,cx,cy,dark){const m=new THREE.MeshStandardMaterial({color:col,roughness:.92,metalness:0});m.userData.wl=1;
  m.onBeforeCompile=sh=>{sh.uniforms.uC={value:new THREE.Vector2(cx,cy)};sh.uniforms.uD={value:dark?1:0};
    sh.vertexShader='varying vec3 wlP;varying vec3 wlN;\n'+sh.vertexShader.replace('#include <project_vertex>','#include <project_vertex>\nvec4 wlq=vec4(transformed,1.);\n#ifdef USE_INSTANCING\nwlq=instanceMatrix*wlq;\n#endif\nwlP=(modelMatrix*wlq).xyz;wlN=normalize(mat3(modelMatrix)*objectNormal);');
    sh.fragmentShader='uniform vec2 uC;uniform float uD;varying vec3 wlP;varying vec3 wlN;\nfloat wlh(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}\n'+sh.fragmentShader.replace('#include <color_fragment>',`#include <color_fragment>
      {vec2 d=wlP.xz-uC;float s=atan(d.y,d.x)*length(d);float t=wlP.y;if(abs(wlN.y)>.7){s=wlP.x;t=wlP.z;}
       float rh=.46,row=floor(t/rh),u=(s+mod(row,2.)*.47)/(.94+.18*wlh(vec2(row,3.))),cell=floor(u);vec2 f=vec2(fract(u),fract(t/rh));
       float e=min(min(f.x,1.-f.x)*2.1,min(f.y,1.-f.y)*1.2);float mortar=1.-smoothstep(.02,.09,e);float bev=smoothstep(.06,.3,e);
       float r=wlh(vec2(cell,row));vec3 tone=mix(vec3(.82,.79,.74),vec3(1.12,1.06,.98),r)*(1.-.12*wlh(vec2(cell*3.1,row*7.7)));
       float n=wlh(floor(wlP.xz*9.)+floor(wlP.y*9.));tone*=.94+.1*n;
       diffuseColor.rgb*=tone*(.72+.28*bev);diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.22,.2,.18),mortar*.85);
       diffuseColor.rgb*=1.-.12*uD;}`);};
  m.customProgramCacheKey=()=>'wlstone'+(dark?1:0)+cx.toFixed(1)+cy.toFixed(1);return m;}
wlBuild=function(){if(WL.built||!SC||!WL.stakes)return;WL.built=true;
  const Y0=WL.rings[0],stone=wlStone('#9a9284',Y0.x,Y0.y,0),stoneD=wlStone('#7a7368',Y0.x,Y0.y,1),wood=new THREE.MeshLambertMaterial({color:0x6a4a2c}),dark=new THREE.MeshLambertMaterial({color:0x3a281a}),
    red=new THREE.MeshLambertMaterial({color:0x9a2a1e}),tile=new THREE.MeshLambertMaterial({color:0x2e3a40}),gold=new THREE.MeshLambertMaterial({color:0xd2a84a,emissive:0x3a2a08});
  const m4=new THREE.Matrix4(),q=new THREE.Quaternion(),e=new THREE.Euler(),p=new THREE.Vector3(),s=new THREE.Vector3(),col=new THREE.Color();
  const Ys=WL.stakes.filter(t=>t[3]),Ps=WL.stakes.filter(t=>!t[3]);
  // --- Yongan taş suru: her kazık noktasında bir blok (kesintisiz), üstte sırayla mazgal dişleri
  {const blk=new THREE.BoxGeometry(.62,4.0,1.2);blk.translate(0,1.7,0);const mer=new THREE.BoxGeometry(.36,.6,1.0);mer.translate(0,4.05,0);const cap=new THREE.BoxGeometry(.66,.16,1.4);cap.translate(0,3.72,0);
    const B=new THREE.InstancedMesh(blk,stone,Ys.length),C=new THREE.InstancedMesh(cap,stoneD,Ys.length),M=new THREE.InstancedMesh(mer,stone,Math.ceil(Ys.length/2)+1);let mi=0;
    Ys.forEach(([x,y,a],i)=>{q.setFromEuler(e.set(0,-a,0));p.set(x,hAt(x,y)-.35,y);s.set(1,1,1);m4.compose(p,q,s);B.setMatrixAt(i,m4);C.setMatrixAt(i,m4);const h=hash(x*13|0,y*7|0);col.setHSL(.08,.06,.5+h*.12);B.setColorAt(i,col);if(i%2===0&&mi<M.count){M.setMatrixAt(mi++,m4);}});
    M.count=mi;for(const I of [B,C,M]){I.castShadow=true;I.receiveShadow=true;SC.add(I);}}
  // yuvarlak burçlar: Yongan surunda eşit aralıklarla, kiremit külahlı ve fenerli
  {const tileM=new THREE.MeshLambertMaterial({color:0x2e3a40}),redM=new THREE.MeshLambertMaterial({color:0x9a2a1e});let last=-1e9;Ys.forEach(([x,y,a],i)=>{if(i-last<34)return;if((WL.gates||[]).some(g=>g.big&&Math.abs(angDiff(g.a,a))<.16))return;last=i;
    const G=new THREE.Group();G.position.set(x,hAt(x,y)-.3,y);const b=new THREE.Mesh(new THREE.CylinderGeometry(1.35,1.6,5.2,18),stone);b.position.y=2.6;b.castShadow=b.receiveShadow=true;G.add(b);
    const c=new THREE.Mesh(new THREE.CylinderGeometry(1.62,1.5,.25,18),stoneD);c.position.y=5.25;G.add(c);for(let k=0;k<10;k++){const q=k/10*TAU,m=new THREE.Mesh(new THREE.BoxGeometry(.42,.55,.42),stone);m.position.set(Math.cos(q)*1.45,5.65,Math.sin(q)*1.45);m.rotation.y=-q;G.add(m);}
    for(let k=0;k<6;k++){const q=k/6*TAU,p=new THREE.Mesh(new THREE.CylinderGeometry(.08,.08,1.2,6),redM);p.position.set(Math.cos(q)*1.05,6.0,Math.sin(q)*1.05);G.add(p);}
    const r=new THREE.Mesh(new THREE.ConeGeometry(1.9,1.5,12),tileM);r.position.y=7.2;r.castShadow=true;G.add(r);const f=new THREE.Mesh(new THREE.SphereGeometry(.14,8,6),new THREE.MeshLambertMaterial({color:0xd8a84a}));f.position.y=8.0;G.add(f);
    SC.add(G);for(let dy=-1;dy<=1;dy++)for(let dx=-1;dx<=1;dx++){const k=(Math.floor(y)+dy)*MW+Math.floor(x)+dx;if(!solid[k])solid[k]=7;}LIGHTSRC.push({x,y:hAt(x,y)+5.5,z:y,c:0xff9a40,i:1,night:1});});}
  // --- oba palisatı: taş temel + sivri kazık + iki kuşak
  {const base=new THREE.BoxGeometry(.6,.6,.85);base.translate(0,.2,0);const body=new THREE.CylinderGeometry(.14,.16,2.4,6);body.translate(0,1.4,0);const tip=new THREE.ConeGeometry(.14,.4,6);tip.translate(0,2.8,0);
    const Bb=new THREE.InstancedMesh(base,stoneD,Ps.length),Bd=new THREE.InstancedMesh(body,wood,Ps.length),Bt=new THREE.InstancedMesh(tip,wood,Ps.length);
    Ps.forEach(([x,y,a],i)=>{const h=hash(x*31|0,y*17|0);q.setFromEuler(e.set(0,-a,0));p.set(x,hAt(x,y)-.1,y);s.set(1,.9+h*.25,1);m4.compose(p,q,s);Bd.setMatrixAt(i,m4);Bt.setMatrixAt(i,m4);col.setHSL(.07+h*.02,.35,.24+h*.1);Bd.setColorAt(i,col);s.set(1,1,1);m4.compose(p,q,s);Bb.setMatrixAt(i,m4);});
    for(const I of [Bb,Bd,Bt]){I.castShadow=true;I.receiveShadow=true;SC.add(I);}
    const rail=new THREE.BoxGeometry(.08,.12,1);const ri=[];for(let i=0;i<Ps.length-1;i++){const A=Ps[i],Bq=Ps[i+1];const d=Math.hypot(Bq[0]-A[0],Bq[1]-A[1]);if(d>.9)continue;for(const yy of [.95,1.9])ri.push([(A[0]+Bq[0])/2,(A[1]+Bq[1])/2,yy,Math.atan2(Bq[0]-A[0],Bq[1]-A[1]),d]);}
    const rm=new THREE.InstancedMesh(rail,dark,Math.max(1,ri.length));ri.forEach(([x,z,yy,r,d],i)=>{q.setFromEuler(e.set(0,r,0));p.set(x,hAt(x,z)+yy,z);s.set(1,1,d+.05);m4.compose(p,q,s);rm.setMatrixAt(i,m4);});rm.count=ri.length;rm.castShadow=true;SC.add(rm);}
  // --- kuleler: Yongan'da taş burç, obalarda ahşap gözetleme kulesi
  const post=new THREE.CylinderGeometry(.12,.14,4.2,6);post.translate(0,2.1,0);const plat=new THREE.BoxGeometry(1.9,.18,1.9);const rf=new THREE.ConeGeometry(1.45,1.3,4);
  const Yr=WL.rings[0];
  for(const [x,y,a] of WL.towers){const G=new THREE.Group();G.position.set(x,hAt(x,y)-.1,y);G.rotation.y=-a+Math.PI/4;const big=Math.abs(Math.hypot(x-Yr.x,y-Yr.y)-Yr.r)<1;
    if(big){const t=new THREE.Mesh(new THREE.BoxGeometry(2.2,4.4,2.2),stone);t.position.y=1.9;t.castShadow=true;G.add(t);const c=new THREE.Mesh(new THREE.BoxGeometry(2.5,.2,2.5),stoneD);c.position.y=4.15;G.add(c);
      for(const [ox,oz] of [[-1,-1],[1,-1],[-1,1],[1,1],[0,-1.1],[0,1.1],[-1.1,0],[1.1,0]]){const m=new THREE.Mesh(new THREE.BoxGeometry(.4,.5,.4),stone);m.position.set(ox,4.5,oz);G.add(m);}
      const r=new THREE.Mesh(new THREE.ConeGeometry(1.9,1.4,4),tile);r.position.y=5.6;r.rotation.y=Math.PI/4;r.castShadow=true;G.add(r);for(const [ox,oz] of [[-.9,-.9],[.9,-.9],[-.9,.9],[.9,.9]]){const c2=new THREE.Mesh(new THREE.CylinderGeometry(.09,.09,1.1,6),red);c2.position.set(ox,4.75,oz);G.add(c2);}}
    else{for(const [ox,oz] of [[-.75,-.75],[.75,-.75],[-.75,.75],[.75,.75]]){const m=new THREE.Mesh(post,wood);m.position.set(ox,0,oz);m.castShadow=true;G.add(m);}
      const pl=new THREE.Mesh(plat,dark);pl.position.y=3.3;pl.castShadow=true;G.add(pl);for(const [ox,oz,w,dd] of [[0,-.9,1.9,.08],[0,.9,1.9,.08],[-.9,0,.08,1.9],[.9,0,.08,1.9]]){const b=new THREE.Mesh(new THREE.BoxGeometry(w,.5,dd),wood);b.position.set(ox,3.65,oz);G.add(b);}
      const r=new THREE.Mesh(rf,tile);r.position.y=4.85;r.rotation.y=Math.PI/4;r.castShadow=true;G.add(r);}
    SC.add(G);if(typeof glowSprite==='function'){const gs=glowSprite('#ffa040',.9,G,.75);gs.position.set(0,big?4.6:3.9,0);}LIGHTSRC.push({x,y:hAt(x,y)+4,z:y,c:0xff9a40,i:1.2,night:1});}
  // --- kapı takları (paifang): iki kırmızı direk, altın levhalı kiriş, kıvrık kiremit çatı, fener
  for(const gt of (WL.gates||[])){if(gt.w>12)continue;const x=gt.x+Math.cos(gt.a)*gt.r,y=gt.y+Math.sin(gt.a)*gt.r,W=Math.min(gt.w+.6,9),H=gt.big?5.2:4.2;const G=new THREE.Group();G.position.set(x,hAt(x,y)-.1,y);G.rotation.y=-gt.a;
    for(const sz of [-W/2,W/2]){const c=new THREE.Mesh(new THREE.CylinderGeometry(.24,.28,H,10),red);c.position.set(0,H/2,sz);c.castShadow=true;G.add(c);const b=new THREE.Mesh(new THREE.BoxGeometry(.8,.5,.8),stoneD);b.position.set(0,.25,sz);G.add(b);}
    const beam=new THREE.Mesh(new THREE.BoxGeometry(.4,.45,W+.8),red);beam.position.y=H-.4;G.add(beam);const beam2=new THREE.Mesh(new THREE.BoxGeometry(.32,.3,W+.4),red);beam2.position.y=H-1.25;G.add(beam2);
    const pl=new THREE.Mesh(new THREE.BoxGeometry(.12,.6,Math.min(2.6,W*.45)),gold);pl.position.set(.22,H-.82,0);G.add(pl);
    const roof=new THREE.Mesh(new THREE.CylinderGeometry(.01,1.15,1,4,1),tile);roof.scale.set(1.1,.9,(W+2.4)/1.6);roof.rotation.y=Math.PI/4;roof.position.y=H+.35;roof.castShadow=true;G.add(roof);
    for(const sz of [-(W/2+1.1),W/2+1.1]){const tip=new THREE.Mesh(new THREE.ConeGeometry(.12,.5,5),tile);tip.position.set(0,H+.15,sz);tip.rotation.x=sz>0?-.9:.9;G.add(tip);}
    for(const sz of [-W/2+.6,W/2-.6]){const l=new THREE.Mesh(new THREE.CylinderGeometry(.18,.18,.45,10),new THREE.MeshBasicMaterial({color:0xc83a1a}));l.position.set(.3,H-1.8,sz);G.add(l);}
    SC.add(G);LIGHTSRC.push({x,y:hAt(x,y)+H-1.5,z:y,c:0xff7a3a,i:1.4,night:1});}
};
