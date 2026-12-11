// ================= YL1 v10.21: patika ağı ve geniş yollar =================
// Ana yollar %30 genişler (patches/29-dunya3.py). Ayrıca her obanın kapısından, kervansaraylardan, Büyük Pazar kapılarından,
// zindan kapılarından ve balıkçı iskelelerinden en yakın yola toprak patikalar açılır; patika suyu kestiği yerde köprü olur.
function ylNearestRoad(x,y,R0){let best=null,bd=1e9;for(let r=2;r<R0&&!best;r+=2)for(let dy=-r;dy<=r;dy+=1)for(let dx=-r;dx<=r;dx+=1){if(Math.abs(dx)!==r&&Math.abs(dy)!==r)continue;const tx=Math.floor(x)+dx,ty=Math.floor(y)+dy;if(tx<4||ty<4||tx>=MW-4||ty>=MH-4)continue;const i=ty*MW+tx;
    if(ground[i]===1&&!BRG[i]){const d=dx*dx+dy*dy;if(d<bd){bd=d;best=[tx+.5,ty+.5];}}}return best;}
function ylPath(x,y,w,R0){const e=ylNearestRoad(x,y,R0||110);if(!e)return;const d=Math.hypot(e[0]-x,e[1]-y);if(d<3)return;const nx=-(e[1]-y)/d,ny=(e[0]-x)/d,k=(vnoise(x*.1,y*.1)-.5)*d*.25;
  paintRoad([[x,y],[(x+e[0])/2+nx*k,(y+e[1])/2+ny*k],e],w||2.2,1.2);}
{const gm=genMap;genMap=function(){gm();try{
  const outside=(g,a,o)=>[g.x+Math.cos(a)*(g.r+o),g.y+Math.sin(a)*(g.r+o)];
  if(WL&&WL.gates)for(const g of WL.gates){const [x,y]=outside(g,g.a,4);ylPath(x,y,g.big?3:2.4,140);}
  if(typeof KS!=='undefined'&&KS.list)for(const k of KS.list)ylPath(k.x,k.y+6,2.4,110);
  if(typeof PZR!=='undefined'&&PZR.ok&&PZR.gates)for(const a of PZR.gates){const x=PZR.x+Math.cos(a)*(PZR.r+3),y=PZR.y+Math.sin(a)*(PZR.r+3);ylPath(x,y,3,140);}
  for(const g of GATES)if(g.kind==='in')ylPath(g.x/T,g.y/T+3,2.6,160);
  if(typeof NT!=='undefined')for(const s of NT.spots)ylPath(s.x,s.y,1.8,70);
}catch(e){console.warn('patika',e);}};}
// ---- grafik: sıkı gölge kamerası + yüksek FPS gölge çözünürlüğü (2048px sıkı frustum = 4K keskinliğinde, 4x daha hızlı!)
{const aq=applyQuality;applyQuality=function(){aq.apply(this,arguments);try{const q=CFG.quality;if(q!=='dusuk'){if(R3.shadowMap.type!==THREE.PCFSoftShadowMap){R3.shadowMap.type=THREE.PCFSoftShadowMap;R3.shadowMap.needsUpdate=true;}
    const ms=q==='sinematik'||q==='ultra'?2048:q==='yuksek'?1536:1024;if(SUN.shadow.mapSize.x!==ms){SUN.shadow.mapSize.set(ms,ms);if(SUN.shadow.map){SUN.shadow.map.dispose();SUN.shadow.map=null;}}
    const fr=q==='sinematik'?20:q==='ultra'?22:q==='yuksek'?24:26;
    if(SUN.shadow.camera.right!==fr){Object.assign(SUN.shadow.camera,{left:-fr,right:fr,top:fr,bottom:-fr});SUN.shadow.camera.updateProjectionMatrix();}
    SUN.shadow.bias=-.00045;SUN.shadow.normalBias=.032;SUN.shadow.radius=q==='sinematik'?3.2:q==='ultra'?2.8:2.4;}}catch(e){}};}
setInterval(()=>{try{if(typeof ZM!=='undefined'&&ZM.ok&&!ZM._an&&ZM.C){const a=R3.capabilities.getMaxAnisotropy();for(const t of [ZM.C,ZM.N])if(t){t.anisotropy=a;t.needsUpdate=true;}ZM._an=1;}}catch(e){}},2000);
