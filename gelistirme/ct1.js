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
      const d=Math.hypot(tx+.5-g.x,ty+.5-g.y);if(d>R0)continue;const i=ty*MW+tx;if(ground[i]===3||BRG[i])continue;ground[i]=2;if(solid[i]===1||solid[i]===4)solid[i]=0;if(typeof clearM!=='undefined')clearM[i]=1;}
    for(const d of decos)if(Math.hypot(d.tx+.5-g.x,d.ty+.5-g.y)<g.r-.5)rm.add(d);}
  if(rm.size){const keep=decos.filter(d=>!rm.has(d));decos.length=0;decoB.clear();for(const d of keep){decos.push(d);const kk=Math.floor(d.tx/CH)+','+Math.floor(d.ty/CH);if(!decoB.has(kk))decoB.set(kk,[]);decoB.get(kk).push(d);}}}
{const gm=genMap;genMap=function(){gm();try{ctPave();}catch(e){console.warn('ct pave',e);}};}
// şehir konakları ve hanlar üç katlı; şehir daha görkemli görünür
try{for(const k of ['han','konak']){const H=KOY_HOUSE[k];if(H&&H.fl.length===2)H.fl.push(Object.assign({},H.fl[1]));}}catch(e){}
