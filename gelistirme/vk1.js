// ================= MORE VILLAGES (10.2.0) =================
// Three new settlements out in the world, built from the same Quaternius Medieval Village kit as Yongan:
// a stone plaza, a ring of houses facing it, lamps, a market corner, a merchant, a teleporter and a guard.
// Each is a safe haven (no monster camps inside) and a teleport destination.
const VK=[
  {id:'ergene',n:'Ergene Köyü',a:315,r:64,lv:20,cost:3000,col:'#ffd27a',types:['ev','kulube','konak','ev','ahir','ev','han']},
  {id:'kayi',n:'Kayı Obası',a:160,r:88,lv:35,cost:7000,col:'#ffb070',types:['kulube','ev','han','kulube','ev','konak','ahir']},
  {id:'tengri',n:'Tengri Obası',a:340,r:128,lv:55,cost:14000,col:'#9fd8ff',types:['konak','ev','kulube','han','ev','ev','ahir']}];
for(const v of VK){const ar=v.a*Math.PI/180;v.x=Math.round(VCX+Math.cos(ar)*v.r);v.y=Math.round(VCY+Math.sin(ar)*v.r);v.face=Math.atan2(VCY-v.y,VCX-v.x);}
const VK_REL=[25,70,115,160,205,250,295];
// 10.10: obalar büyüdü — dış halkada ikinci sıra evler (Yongan yolu ve karşısı açık kalır)
const VK_RING=VK_REL.map(r=>[r,0]).concat([48,92,138,222,268,312].map(r=>[r,1])).concat([22,52,82,112,142,218,248,278,308,338].map(r=>[r,2])); // house bearings around the plaza, relative to the way toward Yongan
function vkHousesAndGround(){const S=KOY_S;
  for(const v of VK){const cx=v.x,cy=v.y,base=v.face*180/Math.PI;
    // clear a circle: no trees, rocks or decorations; stone plaza in the middle, flattened dirt around it
    for(let y=cy-32;y<=cy+32;y++)for(let x=cx-32;x<=cx+32;x++){if(x<2||y<2||x>=MW-2||y>=MH-2)continue;const d=Math.hypot(x+.5-cx,y+.5-cy),i=y*MW+x;if(d>30.5)continue;
      if(solid[i]===1||solid[i]===4||solid[i]===7)solid[i]=0;if(ground[i]===3)ground[i]=0;if(d<5.8)ground[i]=2;}
    const keep=decos.filter(d=>Math.hypot(d.tx+.5-cx,d.ty+.5-cy)>30.5);if(keep.length!==decos.length){decos.length=0;decoB.clear();for(const d of keep){decos.push(d);const kk=Math.floor(d.tx/CH)+','+Math.floor(d.ty/CH);if(!decoB.has(kk))decoB.set(kk,[]);decoB.get(kk).push(d);}}
    for(const z in spawnPts)spawnPts[z]=spawnPts[z].filter(p=>Math.hypot(p.tx-cx,p.ty-cy)>36);
    VK_RING.forEach(([rel,ring],k)=>{const n=v.types[(k+ring*3)%v.types.length],H=KOY_HOUSE[n];if(!H)return;const ar=(base+rel)*Math.PI/180,rr=ring===2?24.5:ring?17.2:n==='han'||n==='konak'?10.2:9.4,ox=Math.cos(ar)*rr,oy=Math.sin(ar)*rr,ry=koyFace(ox,oy),hw=H.W*S/2,hd=H.D*S/2,ca=Math.cos(ry),sa=Math.sin(ry);
      const h={n,x:cx+ox,y:cy+oy,r:ry,hw,hd,tx:Math.round(cx+ox-1.5),ty:Math.round(cy+oy-1),w:3,h:2,kv:1,vk:v.id};h.door=[h.x+sa*(hd+.9),h.y+ca*(hd+.9)];houses.push(h);
      const ext=Math.ceil(Math.max(hw,hd)*1.5)+1;
      for(let ty=Math.floor(h.y-ext);ty<=h.y+ext;ty++)for(let tx=Math.floor(h.x-ext);tx<=h.x+ext;tx++){const dx=tx+.5-h.x,dy=ty+.5-h.y,lx=dx*ca-dy*sa,lz=dx*sa+dy*ca;if(Math.abs(lx)<hw+.15&&Math.abs(lz)<hd+.15)solid[ty*MW+tx]=2;}});
    // lamps and props are solid little obstacles
    for(const [px,py] of vkLamps(v).concat(vkProps(v).filter(p=>p[4]).map(p=>[p[1],p[2]]))){const tx=Math.floor(px),ty=Math.floor(py);if(!solid[ty*MW+tx])solid[ty*MW+tx]=7;}}}
function vkRot(v,lx,ly){const a=v.face,ca=Math.cos(a),sa=Math.sin(a);return [v.x+lx*ca-ly*sa,v.y+lx*sa+ly*ca];}
function vkLamps(v){const L=[];for(let k=0;k<4;k++){const a=v.face+Math.PI/4+k*Math.PI/2;L.push([v.x+Math.cos(a)*6.4,v.y+Math.sin(a)*6.4]);}return L;}
// [piece, x, y, rotDeg|1=face plaza, solid, scale] in village-local coords (x toward Yongan)
const VK_PROPS=[['Stall_Empty',-3.4,2.6,1,1],['Barrel_Apples',-4.4,3.6,0,1],['Crate_Wooden',-2.2,3.7,20,1],['Cauldron',0,0,0,1],['Bench',2.4,-2.6,1,0],['Bench',2.4,2.6,1,0],
  ['Barrel',-3.6,-3.4,0,1],['FarmCrate_Apple',-2.6,-3.9,30,0],['Prop_Wagon',4.6,-6.8,60,1],['WeaponStand',-5.2,-1.2,1,1]];
function vkProps(v){return VK_PROPS.map(p=>{const [x,y]=vkRot(v,p[1],p[2]);return [p[0],x,y,p[3],p[4],p[5]||1];});}
{const gm=genMap;genMap=function(){gm();try{vkHousesAndGround();}catch(e){console.warn('vk',e);}};}
// build the props and lamps once the kit is ready (houses go through koyBuild with the rest)
{const kb=koyBuild;koyBuild=function(lam){const was=KOY.built;kb(lam);if(was)return;try{const by={};
  for(const v of VK){for(const p of vkProps(v)){const x=p[1],z=p[2];(by[p[0]]=by[p[0]]||[]).push({x,z,y:hAt(x,z),r:p[3]===1?koyFace(x-v.x,z-v.y):p[3]*Math.PI/180+v.face,s:p[5]});}
    for(const [lx,ly] of vkLamps(v)){const x=Math.floor(lx)+.5,z=Math.floor(ly)+.5;(by.Lantern_Wall=by.Lantern_Wall||[]).push({x,z,y:hAt(x,z),r:koyFace(x-v.x,z-v.y)+Math.PI,s:1.15});LIGHTSRC.push({x,y:hAt(x,z)+1.7,z,c:0xffa050,i:1.3,night:1});}}
  for(const k in by)for(const m of koyInst(koyPrefab(k),by[k],{cast:true}))SC.add(m);}catch(e){console.warn('vk build',e);}};}
// people
for(const v of VK){const P3=(lx,ly)=>{const [x,y]=vkRot(v,lx,ly);return [x*T,y*T];};
  {const [x,y]=P3(-3.0,1.6);NPCS.push({id:'shop',name:'Tüccar',x,y,body:'#4a3a22',trim:'#d8b060',skin:'#d6a27a',hair:'#2a1a10',hs:'short',vk:v.id});}
  {const [x,y]=P3(1.4,-1.2);NPCS.push({id:'tele',name:'Işınlayıcı',x,y,body:'#2a3a5a',trim:'#86e6ff',skin:'#e0b08a',hair:'#e8e4dc',hs:'long',robe:1,vk:v.id});}
  {const [x,y]=P3(3.6,.4);NPCS.push({id:'vguard',name:v.n+' Muhafızı',x,y,body:'#3a3a48',trim:'#c9a24f',skin:'#d0a07a',hair:'#1a1a1a',hs:'short',helm:2,cape:'#4a1210',vk:v.id});}
  TELE_DEST.push({id:'vk_'+v.id,n:v.n,lv:v.lv,cost:v.cost,at:()=>mpOpen(v.x+2,v.y+1)});}
// map labels
{const db=drawBigMap;drawBigMap=function(){db();try{const c=$('#bigcv'),g=c.getContext('2d'),k=c.width/MW;g.font='12px "Cinzel","Marcellus SC",serif';g.textAlign='center';
  for(const v of VK){g.fillStyle='#000a';g.beginPath();g.arc(v.x*k,v.y*k,5,0,TAU);g.fill();g.fillStyle=v.col;g.beginPath();g.arc(v.x*k,v.y*k,3.4,0,TAU);g.fill();
    g.lineWidth=3;g.strokeStyle='#000';g.strokeText(v.n,v.x*k,v.y*k-9);g.fillStyle=v.col;g.fillText(v.n,v.x*k,v.y*k-9);}}catch(e){}};}
// arriving: a banner, and monsters give up the chase at the palisade
let VK_IN=null;setInterval(()=>{try{if(!P||state!=='play')return;const tx=P.x/T,ty=P.y/T;let at=null;for(const v of VK)if(Math.hypot(tx-v.x,ty-v.y)<29)at=v;
  if(at&&VK_IN!==at.id){VK_IN=at.id;toast(at.n,'Güvenli bölge · Tüccar ve Işınlayıcı burada');}else if(!at)VK_IN=null;
  if(at)for(const m of mobs)if(!m.dead&&!m.metin&&m.aggro&&Math.hypot(m.x/T-at.x,m.y/T-at.y)<31){m.aggro=false;m.ret=true;}}catch(e){}},700);
{const rn=renderNpc;renderNpc=function(){rn();try{const n=curNpc;if(n&&n.id==='vguard'){const v=VK.find(x=>x.id===n.vk);
  const tip={ergene:'Kızıl Vadi\'nin hayaletleri geceleri çitlerimize kadar geliyor. Seviyen yeterliyse doğuya, şeytanların yuvasına git.',
    kayi:'Buzul Dağları\'ndan inen yetiler sürülerimize saldırıyor. Kuzeyin soğuğuna hazırlıklı ol, savaşçı.',
    tengri:'Sis Bataklığı ve Kurgan Bozkırı arasında, diyarın en tehlikeli yerindesin. Metin taşları burada çok daha güçlü.'}[n.vk]||'';
  $('#b-npc').innerHTML=`<p class="say">"${v?v.n:'Köy'}'ne hoş geldin. Burası güvenli; tüccarımızdan iksir alabilir, ışınlayıcıyla diğer köylere geçebilirsin."</p><p class="say">"${tip}"</p>`;}}catch(e){}};}
