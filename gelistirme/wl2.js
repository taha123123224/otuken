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
// kule taş örgüsü ve kiremit çatı için yüksek çözünürlüklü PBR dokular (tüm burç ve kapı kulelerinde kesintisiz çalışır)
let _WLTEX=null;
function wlTowerMats(){if(_WLTEX)return _WLTEX;
  // 1) 512x512 yontma kesme taş duvar dokusu + kabartma normal haritası
  const S=512,c=document.createElement('canvas'),n=document.createElement('canvas');c.width=c.height=n.width=n.height=S;
  const g=c.getContext('2d'),ng=n.getContext('2d'),rr=mulberry(907);
  g.fillStyle='#3a342c';g.fillRect(0,0,S,S);ng.fillStyle='#6060ff';ng.fillRect(0,0,S,S);
  const rows=10,rh=S/rows;
  for(let r=0;r<rows;r++){let x=-(r%2)*32;
    while(x<S){const bw=58+rr()*46,y=r*rh,v=145+rr()*42|0,warm=rr()*14|0;
      g.fillStyle=`rgb(${v+warm},${v+warm*.55|0},${v-8})`;g.fillRect(x+2,y+2,bw-4,rh-4);
      // taş içi damar ve hafif gölge
      const gr=g.createLinearGradient(x,y,x,y+rh);gr.addColorStop(0,'rgba(255,248,232,.14)');gr.addColorStop(.5,'rgba(0,0,0,0)');gr.addColorStop(1,'rgba(20,16,12,.22)');
      g.fillStyle=gr;g.fillRect(x+2,y+2,bw-4,rh-4);
      for(let k=0;k<8;k++){g.fillStyle=`rgba(${rr()<.5?40:230},${rr()<.5?36:220},${rr()<.5?30:200},.09)`;g.fillRect(x+4+rr()*(bw-10),y+4+rr()*(rh-8),4+rr()*12,2+rr()*4);}
      // normal haritası (kenar pahları + düz yüz)
      ng.fillStyle='#8080ff';ng.fillRect(x+4,y+4,bw-8,rh-8);
      ng.fillStyle='#80b8ff';ng.fillRect(x+3,y+2,bw-6,3);ng.fillStyle='#8048ff';ng.fillRect(x+3,y+rh-5,bw-6,3);
      ng.fillStyle='#b880ff';ng.fillRect(x+2,y+3,3,rh-6);ng.fillStyle='#4880ff';ng.fillRect(x+bw-5,y+3,3,rh-6);
      x+=bw;}}
  // alt kısımda hafif yosun/toprak eskitmesi
  const mg=g.createLinearGradient(0,S*.72,0,S);mg.addColorStop(0,'rgba(52,58,28,0)');mg.addColorStop(1,'rgba(48,54,26,.34)');g.fillStyle=mg;g.fillRect(0,S*.72,S,S*.28);
  const sMap=new THREE.CanvasTexture(c);sMap.colorSpace=THREE.SRGBColorSpace;sMap.wrapS=sMap.wrapT=THREE.RepeatWrapping;sMap.repeat.set(2.5,2.2);sMap.anisotropy=16;
  const sNrm=new THREE.CanvasTexture(n);sNrm.wrapS=sNrm.wrapT=THREE.RepeatWrapping;sNrm.repeat.set(2.5,2.2);sNrm.anisotropy=16;
  const tStone=new THREE.MeshStandardMaterial({map:sMap,normalMap:sNrm,normalScale:new THREE.Vector2(.95,.95),color:0xdcd4c6,roughness:.80,metalness:.04,envMap:typeof ENVMAP!=='undefined'?ENVMAP:null,envMapIntensity:.58});
  const tStoneD=new THREE.MeshStandardMaterial({map:sMap,normalMap:sNrm,normalScale:new THREE.Vector2(.82,.82),color:0xaba292,roughness:.84,metalness:.04,envMap:typeof ENVMAP!=='undefined'?ENVMAP:null,envMapIntensity:.48});
  // 2) 512x512 sırlı kiremit çatı dokusu + normal haritası (düz siyah koni yerine gerçekçi kiremit çatı)
  const rc=document.createElement('canvas'),rn=document.createElement('canvas');rc.width=rc.height=rn.width=rn.height=S;
  const rg=rc.getContext('2d'),rng2=rn.getContext('2d');
  rg.fillStyle='#1c262c';rg.fillRect(0,0,S,S);rng2.fillStyle='#8080ff';rng2.fillRect(0,0,S,S);
  const tw=32,th=32;
  for(let y=0;y<S;y+=th)for(let x=0;x<S;x+=tw){const ox=((y/th)&1)?tw/2:0,xx=(x+ox)%S;
    const gr=rg.createLinearGradient(xx,y,xx+tw,y);gr.addColorStop(0,'#1d2930');gr.addColorStop(.42,'#465c66');gr.addColorStop(.62,'#364952');gr.addColorStop(1,'#182228');
    rg.fillStyle=gr;rg.beginPath();rg.moveTo(xx+1,y+th);rg.lineTo(xx+1,y+5);rg.quadraticCurveTo(xx+tw/2,y-2,xx+tw-1,y+5);rg.lineTo(xx+tw-1,y+th);rg.fill();
    rg.fillStyle='rgba(0,0,0,.48)';rg.fillRect(xx,y+th-5,tw,5);rg.fillStyle='rgba(200,225,235,.14)';rg.fillRect(xx+8,y+4,12,3);
    rng2.fillStyle='#9a88ff';rng2.fillRect(xx+2,y+3,tw/2-2,th-6);rng2.fillStyle='#6688ff';rng2.fillRect(xx+tw/2,y+3,tw/2-2,th-6);rng2.fillStyle='#8048ff';rng2.fillRect(xx,y+th-5,tw,5);}
  const rMap=new THREE.CanvasTexture(rc);rMap.colorSpace=THREE.SRGBColorSpace;rMap.wrapS=rMap.wrapT=THREE.RepeatWrapping;rMap.repeat.set(3.5,2.2);rMap.anisotropy=16;
  const rNrm=new THREE.CanvasTexture(rn);rNrm.wrapS=rNrm.wrapT=THREE.RepeatWrapping;rNrm.repeat.set(3.5,2.2);rNrm.anisotropy=16;
  const tRoof=new THREE.MeshStandardMaterial({map:rMap,normalMap:rNrm,normalScale:new THREE.Vector2(.98,.98),color:0xd2dee4,roughness:.50,metalness:.16,envMap:typeof ENVMAP!=='undefined'?ENVMAP:null,envMapIntensity:.92});
  const tRed=new THREE.MeshStandardMaterial({color:0x8a241a,roughness:.62,metalness:.06,envMap:typeof ENVMAP!=='undefined'?ENVMAP:null,envMapIntensity:.45});
  const tGold=new THREE.MeshStandardMaterial({color:0xdfb254,emissive:0x3a2606,emissiveIntensity:.35,metalness:.82,roughness:.24,envMap:typeof ENVMAP!=='undefined'?ENVMAP:null,envMapIntensity:1.3});
  const tSlit=new THREE.MeshBasicMaterial({color:0x14110e});
  return _WLTEX={tStone,tStoneD,tRoof,tRed,tGold,tSlit};}
wlBuild=function(){if(WL.built||!SC||!WL.stakes)return;WL.built=true;
  const Y0=WL.rings[0],stone=wlStone('#9a9284',Y0.x,Y0.y,0),stoneD=wlStone('#7a7368',Y0.x,Y0.y,1),TM=wlTowerMats(),wood=new THREE.MeshLambertMaterial({color:0x6a4a2c}),dark=new THREE.MeshLambertMaterial({color:0x3a281a}),
    red=TM.tRed,tile=TM.tRoof,gold=TM.tGold;
  const m4=new THREE.Matrix4(),q=new THREE.Quaternion(),e=new THREE.Euler(),p=new THREE.Vector3(),s=new THREE.Vector3(),col=new THREE.Color();
  const Ys=WL.stakes.filter(t=>t[3]),Ps=WL.stakes.filter(t=>!t[3]);
  // --- Yongan taş suru: her kazık noktasında bir blok (kesintisiz), üstte sırayla mazgal dişleri
  {const blk=new THREE.BoxGeometry(.62,4.0,1.2);blk.translate(0,1.7,0);const mer=new THREE.BoxGeometry(.36,.6,1.0);mer.translate(0,4.05,0);const cap=new THREE.BoxGeometry(.66,.16,1.4);cap.translate(0,3.72,0);
    const B=new THREE.InstancedMesh(blk,stone,Ys.length),C=new THREE.InstancedMesh(cap,stoneD,Ys.length),M=new THREE.InstancedMesh(mer,stone,Math.ceil(Ys.length/2)+1);let mi=0;
    Ys.forEach(([x,y,a],i)=>{q.setFromEuler(e.set(0,-a,0));p.set(x,hAt(x,y)-.35,y);s.set(1,1,1);m4.compose(p,q,s);B.setMatrixAt(i,m4);C.setMatrixAt(i,m4);const h=hash(x*13|0,y*7|0);col.setHSL(.08,.06,.5+h*.12);B.setColorAt(i,col);if(i%2===0&&mi<M.count){M.setMatrixAt(mi++,m4);}});
    M.count=mi;for(const I of [B,C,M]){I.castShadow=true;I.receiveShadow=true;I.computeBoundingSphere();if(typeof PROPS!=='undefined')PROPS.push(I);SC.add(I);}}
  // yuvarlak burçlar: yontma taş gövde, taş korniş halkaları, ok mazgalları, sırlı kiremit külah ve altın alem
  {let last=-1e9;Ys.forEach(([x,y,a],i)=>{if(i-last<34)return;if((WL.gates||[]).some(g=>g.big&&Math.abs(angDiff(g.a,a))<.16))return;last=i;
    const G=new THREE.Group();G.position.set(x,hAt(x,y)-.3,y);
    const base=new THREE.Mesh(new THREE.CylinderGeometry(1.66,1.82,.65,18),TM.tStoneD);base.position.y=.32;base.castShadow=base.receiveShadow=true;G.add(base);
    const b=new THREE.Mesh(new THREE.CylinderGeometry(1.42,1.62,4.85,18),TM.tStone);b.position.y=2.85;b.castShadow=b.receiveShadow=true;G.add(b);
    const mid=new THREE.Mesh(new THREE.CylinderGeometry(1.56,1.58,.18,18),TM.tStoneD);mid.position.y=2.95;G.add(mid);
    const c=new THREE.Mesh(new THREE.CylinderGeometry(1.70,1.52,.32,18),TM.tStoneD);c.position.y=5.32;c.castShadow=true;G.add(c);
    for(let k=0;k<4;k++){const q=k*Math.PI/2+.4,sl=new THREE.Mesh(new THREE.BoxGeometry(.16,.68,.12),TM.tSlit);sl.position.set(Math.cos(q)*1.50,3.85,Math.sin(q)*1.50);sl.rotation.y=-q;G.add(sl);}
    for(let k=0;k<10;k++){const q=k/10*TAU,m=new THREE.Mesh(new THREE.BoxGeometry(.44,.56,.44),TM.tStone);m.position.set(Math.cos(q)*1.48,5.72,Math.sin(q)*1.48);m.rotation.y=-q;m.castShadow=true;G.add(m);}
    for(let k=0;k<6;k++){const q=k/6*TAU,p=new THREE.Mesh(new THREE.CylinderGeometry(.085,.09,1.25,8),red);p.position.set(Math.cos(q)*1.08,6.05,Math.sin(q)*1.08);G.add(p);}
    const eave=new THREE.Mesh(new THREE.ConeGeometry(2.12,.38,16),tile);eave.position.y=6.62;eave.castShadow=true;G.add(eave);
    const r=new THREE.Mesh(new THREE.ConeGeometry(1.88,1.55,16),tile);r.position.y=7.38;r.castShadow=true;G.add(r);
    const f=new THREE.Mesh(new THREE.SphereGeometry(.14,10,8),gold);f.position.y=8.18;G.add(f);
    const sp=new THREE.Mesh(new THREE.ConeGeometry(.07,.38,8),gold);sp.position.y=8.44;G.add(sp);
    SC.add(G);if(typeof pfRegGroup==='function')pfRegGroup(G,6);for(let dy=-1;dy<=1;dy++)for(let dx=-1;dx<=1;dx++){const k=(Math.floor(y)+dy)*MW+Math.floor(x)+dx;if(!solid[k])solid[k]=7;}LIGHTSRC.push({x,y:hAt(x,y)+5.5,z:y,c:0xff9a40,i:1,night:1});});}
  // --- oba palisatı: taş temel + sivri kazık + iki kuşak (yerleşim bazlı bölgesel kesme ile uzaktaki obalar GPU yormaz)
  {const base=new THREE.BoxGeometry(.6,.6,.85);base.translate(0,.2,0);const body=new THREE.CylinderGeometry(.14,.16,2.4,6);body.translate(0,1.4,0);const tip=new THREE.ConeGeometry(.14,.4,6);tip.translate(0,2.8,0);const rail=new THREE.BoxGeometry(.08,.12,1);
    const pB=new Map();Ps.forEach((pt,idx)=>{const bk=Math.floor(pt[0]/64)+','+Math.floor(pt[1]/64);if(!pB.has(bk))pB.set(bk,[]);pB.get(bk).push([pt,idx]);});
    for(const grp of pB.values()){const Bb=new THREE.InstancedMesh(base,stoneD,grp.length),Bd=new THREE.InstancedMesh(body,wood,grp.length),Bt=new THREE.InstancedMesh(tip,wood,grp.length);const ri=[];
      grp.forEach(([[x,y,a],origIdx],i)=>{const h=hash(x*31|0,y*17|0);q.setFromEuler(e.set(0,-a,0));p.set(x,hAt(x,y)-.1,y);s.set(1,.9+h*.25,1);m4.compose(p,q,s);Bd.setMatrixAt(i,m4);Bt.setMatrixAt(i,m4);col.setHSL(.07+h*.02,.35,.24+h*.1);Bd.setColorAt(i,col);s.set(1,1,1);m4.compose(p,q,s);Bb.setMatrixAt(i,m4);
        if(origIdx<Ps.length-1){const Bq=Ps[origIdx+1],d=Math.hypot(Bq[0]-x,Bq[1]-y);if(d<=.9)for(const yy of [.95,1.9])ri.push([(x+Bq[0])/2,(y+Bq[1])/2,yy,Math.atan2(Bq[0]-x,Bq[1]-y),d]);}});
      for(const I of [Bb,Bd,Bt]){I.castShadow=true;I.receiveShadow=true;I.computeBoundingSphere();if(typeof PROPS!=='undefined')PROPS.push(I);SC.add(I);}
      if(ri.length){const rm=new THREE.InstancedMesh(rail,dark,ri.length);ri.forEach(([x,z,yy,r,d],i)=>{q.setFromEuler(e.set(0,r,0));p.set(x,hAt(x,z)+yy,z);s.set(1,1,d+.05);m4.compose(p,q,s);rm.setMatrixAt(i,m4);});rm.castShadow=true;rm.computeBoundingSphere();if(typeof PROPS!=='undefined')PROPS.push(rm);SC.add(rm);}}}
  // --- kuleler: Yongan'da yontma taş burç + kiremit çatı, obalarda ahşap gözetleme kulesi
  const post=new THREE.CylinderGeometry(.12,.14,4.2,6);post.translate(0,2.1,0);const plat=new THREE.BoxGeometry(1.9,.18,1.9);const rf=new THREE.ConeGeometry(1.45,1.3,4);
  const Yr=WL.rings[0];
  for(const [x,y,a] of WL.towers){const G=new THREE.Group();G.position.set(x,hAt(x,y)-.1,y);G.rotation.y=-a+Math.PI/4;const big=Math.abs(Math.hypot(x-Yr.x,y-Yr.y)-Yr.r)<1;
    if(big){const bs=new THREE.Mesh(new THREE.BoxGeometry(2.48,.58,2.48),TM.tStoneD);bs.position.y=.22;bs.castShadow=bs.receiveShadow=true;G.add(bs);
      const t=new THREE.Mesh(new THREE.BoxGeometry(2.22,4.15,2.22),TM.tStone);t.position.y=2.25;t.castShadow=t.receiveShadow=true;G.add(t);
      const mid=new THREE.Mesh(new THREE.BoxGeometry(2.38,.16,2.38),TM.tStoneD);mid.position.y=2.45;G.add(mid);
      const c=new THREE.Mesh(new THREE.BoxGeometry(2.58,.24,2.58),TM.tStoneD);c.position.y=4.35;c.castShadow=true;G.add(c);
      for(const [ox,oz,ry] of [[0,1.12,0],[0,-1.12,0],[1.12,0,Math.PI/2],[-1.12,0,Math.PI/2]]){const sl=new THREE.Mesh(new THREE.BoxGeometry(.18,.62,.08),TM.tSlit);sl.position.set(ox,3.3,oz);sl.rotation.y=ry;G.add(sl);}
      for(const [ox,oz] of [[-1,-1],[1,-1],[-1,1],[1,1],[0,-1.12],[0,1.12],[-1.12,0],[1.12,0]]){const m=new THREE.Mesh(new THREE.BoxGeometry(.42,.52,.42),TM.tStone);m.position.set(ox,4.68,oz);m.castShadow=true;G.add(m);}
      const r=new THREE.Mesh(new THREE.ConeGeometry(2.05,1.45,4),tile);r.position.y=5.75;r.rotation.y=Math.PI/4;r.castShadow=true;G.add(r);
      const f=new THREE.Mesh(new THREE.SphereGeometry(.12,8,6),gold);f.position.y=6.5;G.add(f);
      for(const [ox,oz] of [[-.9,-.9],[.9,-.9],[-.9,.9],[.9,.9]]){const c2=new THREE.Mesh(new THREE.CylinderGeometry(.09,.09,1.15,8),red);c2.position.set(ox,4.9,oz);G.add(c2);}}
    else{for(const [ox,oz] of [[-.75,-.75],[.75,-.75],[-.75,.75],[.75,.75]]){const m=new THREE.Mesh(post,wood);m.position.set(ox,0,oz);m.castShadow=true;G.add(m);}
      const pl=new THREE.Mesh(plat,dark);pl.position.y=3.3;pl.castShadow=true;G.add(pl);for(const [ox,oz,w,dd] of [[0,-.9,1.9,.08],[0,.9,1.9,.08],[-.9,0,.08,1.9],[.9,0,.08,1.9]]){const b=new THREE.Mesh(new THREE.BoxGeometry(w,.5,dd),wood);b.position.set(ox,3.65,oz);G.add(b);}
      const r=new THREE.Mesh(rf,tile);r.position.y=4.85;r.rotation.y=Math.PI/4;r.castShadow=true;G.add(r);}
    SC.add(G);if(typeof pfRegGroup==='function')pfRegGroup(G,6);if(typeof glowSprite==='function'){const gs=glowSprite('#ffa040',.9,G,.75);gs.position.set(0,big?4.6:3.9,0);}LIGHTSRC.push({x,y:hAt(x,y)+4,z:y,c:0xff9a40,i:1.2,night:1});}
  // --- kapı takları (paifang): iki kırmızı direk, altın levhalı kiriş, kıvrık kiremit çatı, fener
  for(const gt of (WL.gates||[])){if(gt.w>12)continue;const x=gt.x+Math.cos(gt.a)*gt.r,y=gt.y+Math.sin(gt.a)*gt.r,W=Math.min(gt.w+.9,9.5),H=gt.big?5.6:4.6;
    let txt='ÖTÜKEN';if(!gt.big&&typeof VK!=='undefined'){let bd=1e9;for(const v of VK){const d=Math.hypot(v.x-gt.x,v.y-gt.y);if(d<bd){bd=d;txt=v.n.replace(' Köyü','').replace(' Obası','').toLocaleUpperCase('tr');}}}else txt='YONGAN';
    const G=gtPaifang(W,H,{big:gt.big,txt});G.position.set(x,hAt(x,y)-.1,y);G.rotation.y=-gt.a;
    SC.add(G);if(typeof pfRegGroup==='function')pfRegGroup(G,10);LIGHTSRC.push({x,y:hAt(x,y)+H-1.5,z:y,c:0xff7a3a,i:1.4,night:1});}
};
