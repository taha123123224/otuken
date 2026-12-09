// ================= KS1 v10.16: büyük yollar boyunca kervansaraylar =================
// Dünya 2.5 kat genişleyince bölgeler arası yol uzadı; dört büyük yolun her birinde üç kervansaray var:
// yolun kenarında taş avlu, han ve ahır, kamp ateşi, fenerler ve bir tüccar. Güvenli bölgedir (canavar kovalamaz).
const KS={list:[]};
function ksGen(){const RC=window.WD_ROADC||{};KS.list=[];let side=1;
  for(const k of ['n','e','s','w'])for(const st of [118,228,332]){const C=RC[k];if(!C||!C[st]||!C[st+1])continue;side=-side;const [rx,ry]=C[st],[nx,ny]=C[st+1];let dx=nx-rx,dy=ny-ry;const L=Math.hypot(dx,dy)||1;dx/=L;dy/=L;
    const cx=Math.round(rx-dy*9*side),cy=Math.round(ry+dx*9*side);if(cx<12||cy<12||cx>MW-12||cy>MH-12)continue;const z=zoneT(cx,cy);if(z===7||DGZ(z))continue;
    const v={x:cx,y:cy,face:Math.atan2(ry-cy,rx-cx),n:'Kervansaray',k,st};KS.list.push(v);
    for(let y=cy-11;y<=cy+11;y++)for(let x=cx-11;x<=cx+11;x++){const d=Math.hypot(x+.5-cx,y+.5-cy),i=y*MW+x;if(d>10.5)continue;if(solid[i]===1||solid[i]===4||solid[i]===7)solid[i]=0;if(ground[i]===3){ground[i]=0;solid[i]=0;}if(d<3.2)ground[i]=2;}
    const keep=decos.filter(d=>Math.hypot(d.tx+.5-cx,d.ty+.5-cy)>10.5);if(keep.length!==decos.length){decos.length=0;decoB.clear();for(const d of keep){decos.push(d);const kk=Math.floor(d.tx/CH)+','+Math.floor(d.ty/CH);if(!decoB.has(kk))decoB.set(kk,[]);decoB.get(kk).push(d);}}
    for(const zz in spawnPts)spawnPts[zz]=spawnPts[zz].filter(p=>Math.hypot(p.tx-cx,p.ty-cy)>18);
    // han ve ahır, avluya bakar
    [['han',v.face+Math.PI*.75,6.4],['ahir',v.face-Math.PI*.75,6],['kulube',v.face+Math.PI,6.2]].forEach(([n,ar,rr])=>{const H=typeof KOY_HOUSE!=='undefined'&&KOY_HOUSE[n];if(!H)return;const S=KOY_S;
      const ox=Math.cos(ar)*rr,oy=Math.sin(ar)*rr,ry2=koyFace(ox,oy),hw=H.W*S/2,hd=H.D*S/2,ca=Math.cos(ry2),sa=Math.sin(ry2);
      const h={n,x:cx+ox,y:cy+oy,r:ry2,hw,hd,tx:Math.round(cx+ox-1.5),ty:Math.round(cy+oy-1),w:3,h:2,kv:1,ks:1};h.door=[h.x+sa*(hd+.9),h.y+ca*(hd+.9)];houses.push(h);
      const ext=Math.ceil(Math.max(hw,hd)*1.5)+1;for(let ty=Math.floor(h.y-ext);ty<=h.y+ext;ty++)for(let tx=Math.floor(h.x-ext);tx<=h.x+ext;tx++){const ddx=tx+.5-h.x,ddy=ty+.5-h.y,lx=ddx*ca-ddy*sa,lz=ddx*sa+ddy*ca;if(Math.abs(lx)<hw+.15&&Math.abs(lz)<hd+.15)solid[ty*MW+tx]=2;}});
    const mx=cx+Math.cos(v.face)*2.2,my=cy+Math.sin(v.face)*2.2;NPCS.push({id:'shop',name:'Kervan Tüccarı',x:(mx+.5)*T,y:(my+.5)*T,body:'#5a3a1e',trim:'#e0b060',skin:'#c99570',hair:'#2a1a10',hs:'short',vk:'ks'});}}
{const gm=genMap;genMap=function(){gm();try{ksGen();}catch(e){console.warn('ks',e);}};}
{const kb=koyBuild;koyBuild=function(lam){const was=KOY.built;kb(lam);if(was)return;try{for(const v of KS.list){if(typeof cfBuild==='function')cfBuild(v.x+Math.cos(v.face+Math.PI)*1.5+.5,v.y+Math.sin(v.face+Math.PI)*1.5+.5,false);
    for(const a of [v.face+.9,v.face-.9]){const x=Math.floor(v.x+Math.cos(a)*3.6)+.5,z=Math.floor(v.y+Math.sin(a)*3.6)+.5;if(typeof koyInst==='function'&&typeof koyPrefab==='function')for(const m of koyInst(koyPrefab('Lantern_Wall'),[{x,z,y:hAt(x,z),r:0,s:1.15}],{cast:true}))SC.add(m);LIGHTSRC.push({x,y:hAt(x,z)+1.7,z,c:0xffa050,i:1.3,night:1});}}}catch(e){console.warn('ks build',e);}};}
{const db=drawBigMap;drawBigMap=function(){db();try{const c=$('#bigcv'),g=c.getContext('2d'),k=c.width/MW;for(const v of KS.list){g.fillStyle='#000a';g.beginPath();g.arc(v.x*k,v.y*k,4,0,TAU);g.fill();g.fillStyle='#e8c063';g.beginPath();g.arc(v.x*k,v.y*k,2.6,0,TAU);g.fill();}}catch(e){}};}
let KS_IN=null;setInterval(()=>{try{if(!P||state!=='play')return;const tx=P.x/T,ty=P.y/T;let at=null;for(const v of KS.list)if(Math.hypot(tx-v.x,ty-v.y)<9)at=v;
  if(at&&KS_IN!==at){KS_IN=at;toast('Kervansaray','Güvenli bölge · Tüccar ve kamp ateşi');}else if(!at)KS_IN=null;
  if(at)for(const m of mobs)if(!m.dead&&!m.metin&&m.aggro&&Math.hypot(m.x/T-at.x,m.y/T-at.y)<12){m.aggro=false;m.ret=true;}}catch(e){}},800);
