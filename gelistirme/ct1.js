// ================= CT1 v10.23: şehir ve köy meydanları =================
// Yongan'da evler surların dibine, iki sıra halinde dizilir; ortada geniş, tamamen taş döşeli bir meydan kalır.
// Esnaf (demirci, tüccar, silahçı, kitapçı, seyis, ışınlayıcı, muhafız) tezgâhlarıyla birlikte meydana geniş aralıklarla yayılır.
// Köylerde de aynısı (vk1.js): evler dış halkada, içerisi baştan sona taş döşeme, köylüler aralıklı.
// Sur içindeki ağaç, kaya ve süs bitkileri kaldırılır; fenerler meydanı aydınlatacak biçimde dışa alınır.
{KOY_HL.length=0;const T2=['ev','konak','kulube','han','ev','kulube','konak','ev','ahir','ev'];let k=0;
  for(let s=0;s<8;s++)for(const o of [-12.5,0,12.5])KOY_HL.push([T2[k++%T2.length],s*45+22.5+o,44]);
  for(let s=0;s<8;s++)for(const o of [-16,-5.3,5.3,16])KOY_HL.push([T2[k++%T2.length],s*45+22.5+o,51.5]);}
// esnafı meydana yay: her NPC ve yakınındaki tezgâh/eşyalar aynı kadar dışarı kayar
const CT_F=2.6;
{const moved=[];for(const n of NPCS){if(n.vk||!KOY_NPCMOVE[n.id]||n._ct)continue;const lx=n.x/T-VCX,ly=n.y/T-VCY;if(Math.hypot(lx,ly)>14)continue;n._ct=1;moved.push([lx,ly,(CT_F-1)*lx,(CT_F-1)*ly]);n.x=(VCX+lx*CT_F)*T;n.y=(VCY+ly*CT_F)*T;}
  for(const arr of [KOY_PL,KOY_GOODS])for(const p of arr){let best=null,bd=3.2;for(const m of moved){const d=Math.hypot(p[1]-m[0],p[2]-m[1]);if(d<bd){bd=d;best=m;}}
    if(best){p[1]+=best[2];p[2]+=best[3];}else{p[1]*=CT_F;p[2]*=CT_F;}}
  for(const L of KOY_LAMP)L[1]=L[1]*2.1;}
// sur içi tamamen taş döşeme; ağaç/kaya/süs yok
function ctPave(){if(typeof WL==='undefined'||!WL.rings)return;const rm=new Set();
  for(const g of WL.rings){const R0=g.r-1.3,S=Math.ceil(g.r);for(let dy=-S;dy<=S;dy++)for(let dx=-S;dx<=S;dx++){const tx=Math.floor(g.x)+dx,ty=Math.floor(g.y)+dy;if(tx<1||ty<1||tx>=MW-1||ty>=MH-1)continue;
      const d=Math.hypot(tx+.5-g.x,ty+.5-g.y);if(d>R0+1.5)continue;const i=ty*MW+tx;if(ground[i]===3||BRG[i]){ground[i]=2;BRG[i]=0;if(solid[i]===3)solid[i]=0;if(typeof FLOW!=='undefined'){FLOW[i*2]=0;FLOW[i*2+1]=0;}if(typeof NT!=='undefined'&&NT.rivT)NT.rivT[i]=0;continue;}if(d>R0)continue;ground[i]=2;if(solid[i]===1||solid[i]===4)solid[i]=0;if(typeof clearM!=='undefined')clearM[i]=1;}
    for(const d of decos)if(Math.hypot(d.tx+.5-g.x,d.ty+.5-g.y)<g.r-.5)rm.add(d);}
  // sur içine düşen balıkçı obaları kalkar
  const inR=(x,y)=>WL.rings.some(g=>Math.hypot(x-g.x,y-g.y)<g.r+2);
  for(let k=NPCS.length-1;k>=0;k--){const n=NPCS[k];if(n.id==='fish'&&inR(n.x/T,n.y/T))NPCS.splice(k,1);}
  if(typeof NT!=='undefined'){for(const L of [NT.spots,NT.docks])if(L)for(let k=L.length-1;k>=0;k--)if(inR(L[k].x,L[k].y))L.splice(k,1);}
  if(rm.size){const keep=decos.filter(d=>!rm.has(d));decos.length=0;decoB.clear();for(const d of keep){decos.push(d);const kk=Math.floor(d.tx/CH)+','+Math.floor(d.ty/CH);if(!decoB.has(kk))decoB.set(kk,[]);decoB.get(kk).push(d);}}
  // 10.67: şehir, köy ve Büyük Pazar surlarının içindeki/dibindeki tüm canavar doğma noktalarını temizle ve doğrudan dış ormana taşı
  for(const zk in spawnPts){const z=+zk;if(typeof DGZ==='function'&&DGZ(z))continue;const L=spawnPts[zk];if(!L)continue;
    let movedN=0;
    for(let k=L.length-1;k>=0;k--){const p=L[k],i=p.ty*MW+p.tx;
      if((typeof inSafeTile==='function'&&inSafeTile(p.tx,p.ty,12))||ground[i]===2||ground[i]===3){L.splice(k,1);movedN++;}}
    if(movedN>0){const rr=mulberry(9917+z*37),wsc=typeof WSC==='number'?WSC:1;let tr=0;
      while(movedN>0&&tr++<25000){const tx=6+Math.floor(rr()*(MW-12)),ty=6+Math.floor(rr()*(MH-12)),i=ty*MW+tx;
        if(zoneT(tx,ty)!==z||(ground[i]!==0&&ground[i]!==4)||solid[i])continue;
        if(typeof inSafeTile==='function'&&inSafeTile(tx,ty,14))continue;
        let rd=false;for(let yy=-3;yy<=3&&!rd;yy++)for(let xx=-3;xx<=3;xx++){const j=(ty+yy)*MW+tx+xx;if(j>=0&&j<MW*MH&&(ground[j]===1||ground[j]===2))rd=true;}
        if(rd||L.some(p=>Math.hypot(p.tx-tx,p.ty-ty)<12))continue;
        L.push({tx,ty,x:(tx+.5)*T,y:(ty+.5)*T,d:Math.hypot(tx+.5-VCX,ty+.5-VCY)/wsc});movedN--;}}}}
{const gm=genMap;genMap=function(){gm();try{ctPave();}catch(e){console.warn('ct pave',e);}};}
// şehir konakları ve hanlar üç katlı; şehir daha görkemli görünür
try{for(const k of ['han','konak']){const H=KOY_HOUSE[k];if(H&&H.fl.length===2)H.fl.push(Object.assign({},H.fl[1]));}}catch(e){}
// ---- köprü ayıklama: yalnızca yolun suyu iki kıyı arasında gerçekten kestiği yerlerde köprü kalır.
// Tek kıyıya değen (çıkmaz) köprüler, yolun nehre paralel aktığı yerlerdeki şeritler ve birbirine çok yakın ikinci köprüler suya döner.
function ctBridges(){const seen=new Uint8Array(MW*MH),comps=[];const isB=(x,y)=>x>=0&&y>=0&&x<MW&&y<MH&&BRG[y*MW+x];
  for(let i=0;i<MW*MH;i++){if(!BRG[i]||seen[i])continue;const C=[],q=[i];seen[i]=1;while(q.length){const k=q.pop(),x=k%MW,y=(k/MW)|0;C.push(k);for(const [dx,dy] of [[1,0],[-1,0],[0,1],[0,-1],[1,1],[-1,-1],[1,-1],[-1,1]]){const xx=x+dx,yy=y+dy;if(isB(xx,yy)&&!seen[yy*MW+xx]){seen[yy*MW+xx]=1;q.push(yy*MW+xx);}}}
    // kıyıdaki yol uçları ve kümeleri
    const ends=new Map();for(const k of C){const x=k%MW,y=(k/MW)|0;for(const [dx,dy] of [[1,0],[-1,0],[0,1],[0,-1]]){const j=(y+dy)*MW+x+dx;if(ground[j]===1&&!BRG[j])ends.set(j,[x+dx,y+dy]);}}
    const E=[...ends.values()],cl=[];const used=new Set();for(let a=0;a<E.length;a++){if(used.has(a))continue;const g=[E[a]];used.add(a);let ch=true;while(ch){ch=false;for(let b=0;b<E.length;b++){if(used.has(b))continue;if(g.some(p=>Math.abs(p[0]-E[b][0])<=1.5&&Math.abs(p[1]-E[b][1])<=1.5)){g.push(E[b]);used.add(b);ch=true;}}}cl.push(g);}
    const cen=g=>[g.reduce((s,p)=>s+p[0],0)/g.length,g.reduce((s,p)=>s+p[1],0)/g.length];let ok=false,best=0;
    for(let a=0;a<cl.length;a++)for(let b=a+1;b<cl.length;b++){const A=cen(cl[a]),B=cen(cl[b]),d=Math.hypot(A[0]-B[0],A[1]-B[1]);if(d>best)best=d;}
    // iki ayrı kıyı ve aradaki mesafe köprü genişliğinden büyük olmalı; köprü bileşeni de bu doğrultuda uzanmalı
    if(cl.length>=2&&best>=2.5){let mx=0,my=0;for(const k of C){mx+=k%MW;my+=(k/MW)|0;}ok=true;comps.push({C,n:C.length,x:mx/C.length,y:my/C.length,span:best});}
    if(!ok)comps.push({C,n:C.length,dead:1});}
  const keep=[];comps.filter(c=>!c.dead).sort((a,b)=>b.span-a.span).forEach(c=>{if(keep.some(k=>Math.hypot(k.x-c.x,k.y-c.y)<16))c.dead=1;else keep.push(c);});
  // kalan köprüler bir kare genişletilir: köşegen geçişlerde suya takılmadan yürünür
  for(const c of keep){const add=[];for(const k of c.C){const x=k%MW,y=(k/MW)|0;for(const [dx,dy] of [[1,0],[-1,0],[0,1],[0,-1],[1,1],[-1,-1],[1,-1],[-1,1]]){const j=(y+dy)*MW+x+dx;if(ground[j]===3&&!BRG[j])add.push(j);}}
    for(const j of add){BRG[j]=1;ground[j]=1;solid[j]=0;c.C.push(j);}}
  let rm=0;for(const c of comps)if(c.dead){rm++;for(const k of c.C){BRG[k]=0;ground[k]=3;solid[k]=3;if(typeof clearM!=='undefined')clearM[k]=1;}}
  CT_BR={kept:keep.length,removed:rm};}
let CT_BR=null;
{const gm=genMap;genMap=function(){gm();try{ctBridges();}catch(e){console.warn('ct köprü',e);}};}
