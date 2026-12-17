// ================= NT1 v10.18: büyük nehirler, balıkçılar, gerçekçi kuşlar =================
// · Üç büyük nehir (Kara Su, Ak Su, Gök Irmak) dünyayı kıvrılarak geçer; köylerin, kervansarayların, zindan kapılarının
//   çevresinden dolanır, yolların kesiştiği yerde köprü olur. Nehir kenarına iskeleli balıkçı obaları kurulur.
// · Balıkçı Ata (NPC): olta satar; büyük nehirlerde Yayın Balığı ve nadir Mersin Balığı tutulur.
// · Kuşlar: gövde, kuyruk ve iki parçalı kanat (iç ve dış kanat ayrı açıyla çırpar), kanat çırpma ve süzülme dönemleri,
//   sürüler dağınık ve tek tük yüksekte süzülen kartallar.
const NT={rivT:null,spots:[],docks:[]};
const FSH={spots:NT.spots};
defItem('f_catfish',{name:'Yayın Balığı',type:'fish',stack:1,price:650,d:'Büyük nehirlerin dibinde yaşayan iri balık. Balıkçıya ya da bakkala iyi fiyata gider.'});
defItem('f_sturgeon',{name:'Mersin Balığı',type:'fish',stack:1,price:2600,d:'Kara Su ve Ak Su\'nun nadir devi. Havyarı için tüccarlar peşindedir.'});
SHOPS.fish={n:'Balıkçı',items:()=>['tool_rod','p_red_m','p_blue_m','s_tele']};
if(typeof M2_NPC!=='undefined')M2_NPC.fish={say:['"Su sabırlıya balık verir, evlat."','"Kara Su\'nun yayınları bu mevsim çok iri."','"Oltan yoksa benden al; iyi bambudandır."'],ic:'fish',cats:[['all','Hepsi']],cat:()=>'all'};
{const o=openNpc;openNpc=function(n){if(n&&n.id==='fish'){curNpc=n;P.target=null;P.auto=false;shopTab='buy';openPanel('shop');return;}return o(n);};}

function ntRivers(){const rivT=NT.rivT=new Uint8Array(MW*MH);const S=(MW/2)/440;
  // kaçınılacak yerler: merkez sur, oba surları, kervansaraylar, zindan kapıları, NPC'ler
  const av=[[VCX+.5,VCY+.5,(WL&&WL.rings&&WL.rings[0]?WL.rings[0].r:30)+9]];
  if(typeof VK!=='undefined')for(const v of VK)av.push([v.x+.5,v.y+.5,34*S+8]);if(typeof KS!=='undefined'&&KS.list)for(const k of KS.list)av.push([k.x,k.y,13]);
  for(const g of GATES)av.push([g.x/T,g.y/T,9]);for(const n of NPCS)av.push([n.x/T,n.y/T,5]);if(WL&&WL.rings)for(const g of WL.rings)av.push([g.x,g.y,g.r+7]);
  const pol=L=>L.map(([a,r])=>[VCX+Math.cos(a*Math.PI/180)*r*S,VCY+Math.sin(a*Math.PI/180)*r*S]);
  const R1=pol([[198,262],[206,215],[220,170],[236,132],[256,108],[282,100],[308,108],[334,124],[356,146],[12,178],[24,215],[30,262]]);
  const R2=pol([[152,262],[143,215],[131,172],[117,142],[100,128],[84,140],[72,172],[63,215],[57,262]]);
  const R3=pol([[300,262],[303,215],[307,170],[309,132],[310,112]]);
  const paint=(pts,w0,mea,seed)=>{const P=densify(pts,.3);for(const p of P){const off=(vnoise(p[0]*.045+seed,p[1]*.045)-.5)*mea;p[0]+=-p[3]*off;p[1]+=p[2]*off;
      for(const [cx,cy,A] of av){const dx=p[0]-cx,dy=p[1]-cy,d=Math.hypot(dx,dy);if(d<A&&d>.01){p[0]=cx+dx/d*A;p[1]=cy+dy/d*A;}}}
    for(const p of P){const w=w0*(.8+vnoise(p[0]*.07+9,p[1]*.07)*.45);for(let y=Math.floor(p[1]-w);y<=p[1]+w;y++)for(let x=Math.floor(p[0]-w);x<=p[0]+w;x++){if(x<4||y<4||x>=MW-4||y>=MH-4)continue;
      const i=y*MW+x;if(ZT[i]===0||!OUTZ(ZT[i]))continue;if(Math.hypot(x+.5-p[0],y+.5-p[1])>=w/2+.25)continue;const so=solid[i];if(so===2||so===5||so===6||so===8||(so===7&&!decoAt(x,y))||ground[i]===2||ground[i]===4)continue;
      FLOW[i*2]+=p[2];FLOW[i*2+1]+=p[3];rivT[i]=1;if(ground[i]===1||BRG[i]){BRG[i]=1;solid[i]=0;continue;}ground[i]=3;solid[i]=3;clearM[i]=1;}}return P;};
  const decoSet=new Set(decos.map(d=>d.ty*MW+d.tx));function decoAt(x,y){return decoSet.has(y*MW+x);}
  const P1=paint(R1,7.5,26,3),P2=paint(R2,6.5,22,11),P3=paint(R3,4.6,14,21);
  for(let i=0;i<MW*MH;i++)if(rivT[i]){const fx=FLOW[i*2],fy=FLOW[i*2+1],l=Math.hypot(fx,fy);if(l>0){FLOW[i*2]=fx/l;FLOW[i*2+1]=fy/l;}}
  // nehre düşen süs, doğma noktası ve ağaç kayıtlarını temizle
  for(let k=decos.length-1;k>=0;k--){const d=decos[k];if(ground[d.ty*MW+d.tx]===3&&NT.rivT[d.ty*MW+d.tx])decos.splice(k,1);}decoB.clear();for(const d of decos){const k=Math.floor(d.tx/CH)+','+Math.floor(d.ty/CH);if(!decoB.has(k))decoB.set(k,[]);decoB.get(k).push(d);}
  for(const z in spawnPts){const L=spawnPts[z];for(let k=L.length-1;k>=0;k--){const p=L[k];if(ground[p.ty*MW+p.tx]===3||solid[p.ty*MW+p.tx]===3)L.splice(k,1);}}
  // balıkçı obaları: nehir boyunca eşit aralıklarla, kıyıda boş bir kare
  const names=['Balıkçı Ata','Balıkçı Kara Arslan','Balıkçı Tokuz','Balıkçı Ay Kağan','Balıkçı Bilge','Balıkçı Ozan','Balıkçı Sevinç'];let ni=0;
  for(const [PP,every] of [[P1,8],[P2,6],[P3,3]]){const st=Math.floor(PP.length/every);for(let k=Math.floor(st/2);k<PP.length;k+=st){const p=PP[k];let best=null;
      for(const sgn of [1,-1])for(let o=3;o<9&&!best;o+=.5){const x=Math.floor(p[0]-p[3]*o*sgn),y=Math.floor(p[1]+p[2]*o*sgn);if(x<5||y<5||x>=MW-5||y>=MH-5)continue;const i=y*MW+x;
        if(ground[i]!==3&&solid[i]!==3&&solid[i]!==2&&solid[i]!==8&&ground[i]!==1&&OUTZ(ZT[i])&&ZT[i]!==0){let ok=true;for(let dy=-1;dy<=1;dy++)for(let dx=-1;dx<=1;dx++){const j=(y+dy)*MW+x+dx;if(solid[j]===2||solid[j]===8)ok=false;}if(ok)best=[x,y,sgn];}}
      if(!best)continue;const [x,y,sgn]=best;for(let dy=-2;dy<=2;dy++)for(let dx=-2;dx<=2;dx++){const j=(y+dy)*MW+x+dx;if(solid[j]===1||solid[j]===7)solid[j]=0;clearM[j]=1;}
      NPCS.push({id:'fish',name:names[ni%names.length],x:(x+.5)*T,y:(y+.5)*T,body:'#3a5a6a',trim:'#d8c89a',skin:'#c99570',hair:'#d8d0c0',hs:'short'});ni++;
      NT.spots.push({x:x+.5,y:y+.5});NT.docks.push({x:x+.5,y:y+.5,a:Math.atan2(-p[2]*sgn*-1,p[3]*sgn)});}}
}
{const gm=genMap;genMap=function(){gm();try{ntRivers();}catch(e){console.warn('nt rivers',e);}};}

// iskele + balık kurutma sehpası + sepet
// Balıkçı obası. Aynı ahşap gövde ve donanımı her iskelede paylaş.
function ntSandal(){
  const pos=[],colors=[];
  function face(a,b,c,d,col){
    const tint=new THREE.Color(col);
    for(const p of [a,b,c,a,c,d]){pos.push(...p);colors.push(tint.r,tint.g,tint.b);}
  }
  function timber(x,y,z,w,h,d,col,angle=0){
    const ca=Math.cos(angle),sa=Math.sin(angle);
    const corner=(i,j,k)=>[x+i*w*ca/2-k*d*sa/2,y+j*h/2,z+i*w*sa/2+k*d*ca/2];
    const v=[-1,1].flatMap(j=>[corner(-1,j,-1),corner(1,j,-1),corner(1,j,1),corner(-1,j,1)]);
    face(v[0],v[1],v[2],v[3],col);face(v[7],v[6],v[5],v[4],col);
    for(let i=0;i<4;i++){const j=(i+1)%4;face(v[i],v[i+4],v[j+4],v[j],col);}
  }
  // İstasyonlar: boyuna konum, yarı genişlik ve baş/kıç yükseltisi.
  const frames=[[-1.53,.025,.22],[-1.18,.33,.09],[-.68,.49,.02],[0,.535,0],[.68,.51,.02],[1.24,.36,.08],[1.47,.24,.12]];
  const plank=(i,s,k)=>{const [x,r,lift]=frames[i];return [x,-.20+.134*k+lift,r*s*(.52+.16*k)];};
  for(let i=1;i<frames.length;i++){
    face(plank(i-1,-1,0),plank(i,-1,0),plank(i,1,0),plank(i-1,1,0),0x523421);
    for(const s of [-1,1]){
      for(let k=0;k<3;k++)face(plank(i-1,s,k),plank(i,s,k),plank(i,s,k+1),plank(i-1,s,k+1),[0x502e21,0x985c31,0x34605e][k]);
      const a=plank(i-1,s,3),b=plank(i,s,3);
      face(a,b,[b[0],b[1]+.018,b[2]*.86],[a[0],a[1]+.018,a[2]*.86],0xd3a16c);
    }
  }
  for(const i of [0,6])face(plank(i,-1,0),plank(i,1,0),plank(i,1,3),plank(i,-1,3),0x784225);
  for(const x of [-.78,0,.8])timber(x,.145,0,.23,.053,x===0?1:.89,0xb4804a);
  for(const s of [-1,1]){
    timber(0,.25,s*.14,2.12,.036,.037,0xd7ac76,s*.18);
    timber(.99,.25,s*.32,.41,.044,.115,0x9f663b,s*.18);
  }
  const geo=new THREE.BufferGeometry();
  geo.setAttribute('position',new THREE.Float32BufferAttribute(pos,3));
  geo.setAttribute('color',new THREE.Float32BufferAttribute(colors,3));
  geo.computeVertexNormals();
  return new THREE.Mesh(geo,new THREE.MeshLambertMaterial({vertexColors:true,side:THREE.DoubleSide}));
}

// Sazları ve çakılları yalnızca mevcut su hücrelerine yerleştir.
// Dünya üretimindeki rastgele sayı dizisi, yürüyüş ve avlanma değişmez.
function ntSazlik(d,angle){
  const pos=[],cols=[],ca=Math.cos(angle),sa=Math.sin(angle);
  const rnd=i=>hash((d.x*2|0)+i*37,(d.y*2|0)+i*17);
  function tri(a,b,c,color){
    const t=new THREE.Color(color);
    pos.push(...a,...b,...c);
    for(const k of [.56,.76,1])cols.push(t.r*k,t.g*k,t.b*k);
  }
  const wl=WATER.position.y;
  for(let i=0;i<66;i++){
    const u=.7+4.2*rnd(i),v=(i%2?1:-1)*(2.3+3.4*rnd(i+97));
    const x=d.x+ca*u-sa*v,z=d.y+sa*u+ca*v;
    if(x<1||z<1||x>=MW-1||z>=MH-1||ground[Math.floor(z)*MW+Math.floor(x)]!==3)continue;
    const y=hAt(x,z),depth=wl-y;
    if(depth<-.08||depth>.55)continue;
    if(i%3===0){
      const r=.14+rnd(i+400)*.29,top=[x+.04,y+r*.89,z];
      for(let j=0;j<6;j++){
        const pt=k=>[x+r*Math.cos(k*Math.PI/3),y-.05,z+r*.76*Math.sin(k*Math.PI/3)];
        tri(pt(j),pt(j+1),top,j%2?0x887f6e:0x766f65);
      }
    }else for(let j=0;j<8;j++){
      const a=j*2.4+i,bx=x+.15*Math.cos(a),bz=z+.15*Math.sin(a),h=.38+.49*rnd(271+i*8+j);
      tri([bx-.028,y-.1,bz-.016],[bx+.028,y-.1,bz+.016],[bx+.16*Math.cos(a),wl+h,bz+.18*Math.sin(a)],j%3?0x889052:0xb29a55);
    }
  }
  if(!pos.length)return;
  const geo=new THREE.BufferGeometry();
  geo.setAttribute('position',new THREE.Float32BufferAttribute(pos,3));
  geo.setAttribute('color',new THREE.Float32BufferAttribute(cols,3));
  geo.computeVertexNormals();
  const m=new THREE.Mesh(geo,new THREE.MeshLambertMaterial({vertexColors:true,side:THREE.DoubleSide}));
  m.receiveShadow=true;SC.add(m);
}

function ntDocks(){if(NT.built||!SC)return;NT.built=1;const wood=new THREE.MeshLambertMaterial({color:0x6a4a2c}),dark=new THREE.MeshLambertMaterial({color:0x3a281a}),fishM=new THREE.MeshLambertMaterial({color:0xb8c0b0}),rope=new THREE.MeshLambertMaterial({color:0xc8b080});
  const sandal=ntSandal();
  for(const d of NT.docks){// iskele kıyıdan suya doğru: nehrin yönünü yakındaki su karesinden bul
    let wx=0,wy=0;for(let dy=-6;dy<=6;dy++)for(let dx=-6;dx<=6;dx++){const tx=Math.floor(d.x)+dx,ty=Math.floor(d.y)+dy;if(tx<0||ty<0||tx>=MW||ty>=MH)continue;if(ground[ty*MW+tx]===3){const w=1/(1+dx*dx+dy*dy);wx+=dx*w;wy+=dy*w;}}
    const a=Math.atan2(wy,wx),G=new THREE.Group();G.position.set(d.x,hAt(d.x,d.y)-.05,d.y);G.rotation.y=-a;
    for(let k=0;k<9;k++){const pl=new THREE.Mesh(new THREE.BoxGeometry(.34,.08,1.5),k%2?wood:dark);pl.position.set(.8+k*.36,.18,0);pl.castShadow=true;pl.receiveShadow=true;G.add(pl);}
    for(const k of [1,4,7])for(const s of [-.65,.65]){const po=new THREE.Mesh(new THREE.CylinderGeometry(.06,.07,1.6,6),dark);po.position.set(.8+k*.36,-.35,s);G.add(po);}
    const rack=new THREE.Group();rack.position.set(-1.2,0,1.2);G.add(rack);for(const s of [-.7,.7]){const p=new THREE.Mesh(new THREE.CylinderGeometry(.05,.05,1.5,6),wood);p.position.set(0,.75,s);rack.add(p);}
    const bar=new THREE.Mesh(new THREE.CylinderGeometry(.03,.03,1.5,6),rope);bar.rotation.x=Math.PI/2;bar.position.y=1.45;rack.add(bar);
    for(let k=0;k<4;k++){const f=new THREE.Mesh(new THREE.SphereGeometry(.12,8,6),fishM);f.scale.set(.5,1.6,.25);f.position.set(0,1.18,-.5+k*.33);rack.add(f);}
    const bk=new THREE.Mesh(new THREE.CylinderGeometry(.28,.22,.36,10,1,true),new THREE.MeshLambertMaterial({color:0x9a7a4a,side:THREE.DoubleSide}));bk.position.set(-.6,.2,-1.1);G.add(bk);
    G.name='NehirObasi';
    // Tekneyi su seviyesiyle hizala, kıyıdaki kuru toprağa oturtma.
    for(const v of [1.56,-1.56]){
      let fits=true;
      for(const u of [1.8,2.9,4.0]){
        const x=d.x+Math.cos(a)*u-Math.sin(a)*v,z=d.y+Math.sin(a)*u+Math.cos(a)*v;
        if(ground[Math.floor(z)*MW+Math.floor(x)]!==3||hAt(x,z)>WATER.position.y+.06){fits=false;break;}
      }
      if(!fits)continue;
      const boat=sandal.clone();boat.name='Sandal';boat.receiveShadow=true;
      boat.position.set(2.9,WATER.position.y-G.position.y+.05,v);G.add(boat);break;
    }
    if(zmQ()>=2)ntSazlik(d,a);
    SC.add(G);}}
{const kb=koyBuild;koyBuild=function(lam){const was=KOY.built;kb(lam);if(!was)try{ntDocks();}catch(e){console.warn('nt docks',e);}};}

// balık tutma: büyük nehirde yeni türler, etkinlikte altın balık şansı
const ntOnRiver=(x,y)=>{if(!NT.rivT)return false;const tx=Math.floor(x/T),ty=Math.floor(y/T);for(let dy=-2;dy<=2;dy++)for(let dx=-2;dx<=2;dx++){const i=(ty+dy)*MW+tx+dx;if(i>=0&&i<MW*MH&&NT.rivT[i])return true;}return false;};
fishReel=function(){if(!FISH.on)return;if(!FISH.bite){fishStop('Oltayı erken çektin, balık kaçtı.');return;}
  const z=zoneW(FISH.x,FISH.y),r=R(),boost=(typeof EV!=='undefined'&&EV.cur&&EV.cur.f&&EV.cur.f.fish)||1,riv=ntOnRiver(FISH.x,FISH.y);
  let id=r<.012*boost?'f_gold':riv&&r<.05*boost?'f_sturgeon':riv&&r<.34?'f_catfish':z===10?(r<.45?'f_pike':'f_carp'):z===4||z===9?(r<.5?'f_trout':'f_carp'):(r<.25?'f_trout':'f_carp');
  if(freeCount()<1){fishStop('Çantanda yer yok.');AU.play('err');return;}addItem(mkItem(id));const d=ITEMS[id],rare=id==='f_gold'||id==='f_sturgeon';sfxAt('splash',FISH.x,FISH.y);AU.play(rare?'level':'pick');
  burst(FISH.x,FISH.y-6,'rgba(200,235,255,.8)',14,90,.5);ftext(P.x,P.y-70,d.name+'!',rare?'#ffd56b':'#bfe8ff',rare?22:17,{force:1});
  log(`${d.name} yakaladın!`,rare?'gold':'good');if(rare&&typeof announce==='function')try{announce('fish',d.name);}catch(e){}
  gainExp(Math.round((20+P.lvl*P.lvl*.8)*(id==='f_catfish'?1.6:rare?4:1)));FISH.on=false;fishVis(false);const HR=heroOf(P);if(HR)ualPlay(HR,'Fish_Reel',1.3);renderInv&&document.querySelector('#p-inv:not([hidden])')&&renderInv();};

// ---- boyalı balık ve olta simgeleri
function ic2Fish(g,c,c2,big){g.save();g.translate(32,33);g.rotate(-.35);const L=big?25:22,H=big?11:9;
  g.fillStyle=ic2Lin(g,0,-H,0,H,[[0,ic2Shade(c,.35)],[.5,c],[1,ic2Shade(c,-.45)]]);g.beginPath();g.moveTo(-L,0);g.bezierCurveTo(-L*.5,-H*1.5,L*.6,-H*1.3,L*.75,0);g.bezierCurveTo(L*.6,H*1.3,-L*.5,H*1.5,-L,0);g.closePath();g.fill();ic2Ink(g,1.3);
  g.fillStyle=ic2Shade(c,-.25);g.beginPath();g.moveTo(L*.7,0);g.lineTo(L*1.12,-H*1.05);g.quadraticCurveTo(L*.98,0,L*1.12,H*1.05);g.closePath();g.fill();ic2Ink(g,1.1);
  g.beginPath();g.moveTo(-L*.1,-H*1.02);g.quadraticCurveTo(L*.15,-H*1.75,L*.38,-H*.95);g.closePath();g.fill();ic2Ink(g,1);
  g.strokeStyle=ic2Shade(c,-.35);g.lineWidth=1;for(let k=0;k<5;k++){g.beginPath();g.arc(-L*.25+k*L*.17,0,H*.5,-1,1);g.stroke();}
  if(c2){g.strokeStyle=c2;g.lineWidth=1.6;g.beginPath();g.moveTo(-L*.65,H*.15);g.quadraticCurveTo(0,H*.55,L*.6,H*.1);g.stroke();}
  g.fillStyle='#fff';g.beginPath();g.arc(-L*.66,-H*.2,2.6,0,TAU);g.fill();g.fillStyle='#111';g.beginPath();g.arc(-L*.68,-H*.22,1.4,0,TAU);g.fill();
  g.fillStyle='rgba(255,255,255,.5)';g.beginPath();g.ellipse(-L*.2,-H*.55,L*.35,H*.18,-.05,0,TAU);g.fill();g.restore();}
function ic2Rod(g){g.save();g.strokeStyle='#3a2410';g.lineWidth=6;g.lineCap='round';g.beginPath();g.moveTo(14,54);g.lineTo(50,10);g.stroke();
  g.strokeStyle=ic2Lin(g,14,54,50,10,[[0,'#8a5a2a'],[.5,'#e8c070'],[1,'#a87a3a']]);g.lineWidth=3.6;g.beginPath();g.moveTo(14,54);g.lineTo(50,10);g.stroke();
  g.strokeStyle='#2a1a08';g.lineWidth=1.2;for(const t of [.25,.5,.75]){const x=14+36*t,y=54-44*t;g.beginPath();g.moveTo(x-3,y-2.5);g.lineTo(x+3,y+2.5);g.stroke();}
  g.fillStyle='#4a4a52';g.beginPath();g.arc(22,44,5,0,TAU);g.fill();ic2Ink(g,1);g.fillStyle='#c8c8d0';g.beginPath();g.arc(22,44,2,0,TAU);g.fill();
  g.strokeStyle='rgba(230,240,255,.85)';g.lineWidth=.9;g.beginPath();g.moveTo(50,10);g.quadraticCurveTo(58,30,52,46);g.stroke();
  g.fillStyle='#e03020';g.beginPath();g.arc(52,47,3,0,TAU);g.fill();g.fillStyle='#fff';g.beginPath();g.arc(52,45.5,3,Math.PI,TAU);g.fill();ic2Ink(g,.8);g.restore();}
{const d0=ic2Draw;ic2Draw=function(g,d){if(d&&d.type==='fish'){const C={f_carp:['#c8a050','#8a6a2a'],f_trout:['#a8b8a0','#ff7a8a'],f_pike:['#6a8a4a','#d8e0a0'],f_gold:['#ffc030','#fff0a0'],f_catfish:['#6a6458',null],f_sturgeon:['#8a9aa8','#e0e8f0']}[d.id]||['#9ab0c0',null];
    ic2Halo(g,d.id==='f_gold'?'#ffd040':d.id==='f_sturgeon'?'#9fd8ff':'#7ac8ff',d.id==='f_gold'||d.id==='f_sturgeon'?.55:.35);ic2Fish(g,C[0],C[1],d.id==='f_catfish'||d.id==='f_sturgeon');return true;}
  if(d&&d.id==='tool_rod'){ic2Halo(g,'#ffc070',.4);ic2Rod(g);return true;}return d0(g,d);};}
if(typeof m2NpcIcon==='function'){const mi=m2NpcIcon;m2NpcIcon=function(k){if(k!=='fish')return mi(k);const key='npcfish';if(IC2[key])return IC2[key];const c=document.createElement('canvas');c.width=c.height=96;const g=c.getContext('2d');g.scale(1.5,1.5);g.lineJoin='round';g.lineCap='round';try{ic2Halo(g,'#5ac8ff',.5);ic2Fish(g,'#a8b8a0','#ff7a8a',true);}catch(e){}return IC2[key]=c.toDataURL();};}

// ---- kuşlar: yeni geometri ve hareket
function ntBirds(){if(!LF.birds||LF.birds.userData.nt)return;SC.remove(LF.birds);
  const g=new THREE.InstancedBufferGeometry();const pos=[],seg=[];const tri=(a,b,c,s)=>{pos.push(...a,...b,...c);seg.push(s[0],s[1],s[2]);};
  // gövde (iki yüz), kuyruk yelpazesi
  tri([0,.02,.42],[-.07,0,.05],[0,0,-.32],[0,0,0]);tri([0,.02,.42],[0,0,-.32],[.07,0,.05],[0,0,0]);tri([0,-.02,.4],[0,-.03,-.3],[-.06,0,.05],[0,0,0]);tri([0,-.02,.4],[.06,0,.05],[0,-.03,-.3],[0,0,0]);
  tri([0,0,-.26],[-.15,0,-.5],[.15,0,-.5],[0,0,0]);
  for(const sx of [-1,1]){// iç kanat (dikdörtgen) ve dış kanat (sivri uç)
    tri([.05*sx,0,.16],[.5*sx,0,.1],[.5*sx,0,-.14],[1,1,1]);tri([.05*sx,0,.16],[.5*sx,0,-.14],[.05*sx,0,-.1],[1,1,1]);
    tri([.5*sx,0,.1],[1.0*sx,0,-.08],[.5*sx,0,-.14],[1,2,1]);tri([.5*sx,0,.1],[.82*sx,0,.02],[1.0*sx,0,-.08],[1,2,2]);}
  g.setAttribute('position',new THREE.Float32BufferAttribute(pos,3));g.setAttribute('seg',new THREE.Float32BufferAttribute(seg,1));
  // örnek: x sürü (0-3 sürü, 4-5 kartal), y yanal, z boyuna, w faz
  const L=[];for(let f=0;f<4;f++){const n=5+(f%2)*3;for(let k=0;k<n;k++)L.push([f,(Math.random()-.5)*6,k*.9+Math.random()*1.5,Math.random()*6.28]);}L.push([4,0,0,1.3],[5,0,0,4.1]);
  const off=new Float32Array(L.length*4);L.forEach((v,i)=>off.set(v,i*4));g.setAttribute('io',new THREE.InstancedBufferAttribute(off,4));g.instanceCount=L.length;
  const m=new THREE.ShaderMaterial({uniforms:{uT:{value:0},uC:{value:new THREE.Vector3()},uCol:{value:new THREE.Color('#2a221c')},uA:{value:.9}},transparent:true,depthWrite:false,side:THREE.DoubleSide,
    vertexShader:`attribute float seg;attribute vec4 io;uniform float uT;uniform vec3 uC;varying float vS;
      void main(){float f=io.x;bool eagle=f>3.5;float sp=eagle?.025:.045+f*.01;float a=uT*sp*(mod(f,2.)<.5?1.:-1.)+f*1.7+io.w*(eagle?1.:0.);
        float R=eagle?48.+f*6.:30.+f*11.+sin(uT*.05+f)*8.;vec3 c=uC+vec3(cos(a)*R,(eagle?34.:16.+f*3.)+sin(uT*.11+f*2.)*3.,sin(a)*R*.85);
        vec3 fw=normalize(vec3(-sin(a)*R,0.,cos(a)*R*.85))*(mod(f,2.)<.5?1.:-1.);vec3 rt=normalize(cross(fw,vec3(0.,1.,0.)));
        float wob=io.w*3.;vec3 off=rt*(io.y+sin(uT*.6+wob)*.6)+fw*(-io.z+cos(uT*.5+wob)*.4)+vec3(0.,sin(uT*.8+wob)*.5,0.);
        // çırpma / süzülme
        float gl=eagle?0.:smoothstep(-.1,.45,sin(uT*.42+io.w*1.3));float ph=uT*(eagle?3.:8.5)+io.w;float fl=sin(ph);
        float a1=mix(.08,fl*.75,gl)+(eagle?sin(uT*.7+io.w)*.06:0.),a2=mix(.12,sin(ph-.9)*.5,gl);
        vec3 p=position;float ax=abs(p.x),sx=sign(p.x)+step(0.,-abs(p.x));vec2 q=vec2(ax,0.);
        if(seg>.5&&seg<1.5){q=vec2(ax*cos(a1),ax*sin(a1));}
        else if(seg>1.5){float b=.5;q=vec2(b*cos(a1)+(ax-b)*cos(a1+a2),b*sin(a1)+(ax-b)*sin(a1+a2));}
        float bank=eagle?.25:.12;vec3 l=vec3(q.x*sx,q.y+p.y-fl*.05*gl,p.z);l.y+=l.x*bank;
        float sc=eagle?2.6:1.35;vec3 w=c+off+(rt*l.x+fw*l.z+vec3(0.,l.y,0.))*sc;vS=seg;gl_Position=projectionMatrix*viewMatrix*vec4(w,1.);}`,
    fragmentShader:`uniform vec3 uCol;uniform float uA;varying float vS;void main(){vec3 c=uCol*(1.+.25*step(.5,vS))+vec3(.02,.015,.01)*step(1.5,vS);gl_FragColor=vec4(c,uA);}`});
  const o=new THREE.Mesh(g,m);o.frustumCulled=false;o.renderOrder=2;o.userData.nt=1;SC.add(o);LF.birds=o;}
{const li=lfInit;lfInit=function(){li();try{ntBirds();}catch(e){console.warn('nt birds',e);}};}
