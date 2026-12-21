// ================= MP118 v10.118.1: 5 BENZERSİZ HARİTA DÜZENİ + GENİŞ DÜZLÜKLER + PÜRÜZSÜZ ARAZİ =================
// • Her bölüm (1..5) tamamen kendine özgü dış harita biçimine, genişletilmiş oynanabilir alana (r ≈ 416–426),
//   benzersiz yol ağına, farklı dağ/tepe/sırt dizilimine ve bol geniş düz ovalara sahiptir.
// • Tüm kasaba, dış köy, pazar, oba, ev, NPC ve köprü çevreleri pürüzsüz düz zeminle harmanlanır (sıfır çukur/gedik).
(function(){
'use strict';
if(window._MP118_INIT)return;
window._MP118_INIT=1;

const M=typeof BMAP!=='undefined'?BMAP:1;

const PROFILES={
  1:{ // Yongan Vadisi: Geniş Doğu-Batı Yeşil Ovalar & Akarsu Vadisi
    seed:101, hillAmp:0.42, ridgeAmp:0.28,
    bound:a=>418+16*Math.cos(a*2)-8*Math.sin(a*3),
    plains:[[0,-110,88],[125,20,96],[-125,35,84],[35,130,90]],
    roads:[
      [[0,-16],[48,-55],[115,-82],[195,-115],[285,-145]],
      [[0,16],[-55,68],[-130,115],[-215,155]],
      [[-18,0],[-95,-18],[-185,-32],[-295,-58]],
      [[18,0],[105,35],[205,78],[310,120]]
    ]
  },
  2:{ // Derin Orman: 3-Loblu Kadim Orman Havzası & X-Çapraz Patikalar
    seed:207, hillAmp:0.48, ridgeAmp:0.34,
    bound:a=>416+22*Math.cos(a*3+0.55),
    plains:[[-95,-95,85],[110,-85,82],[0,125,95],[-135,75,78]],
    roads:[
      [[-14,-14],[-75,-75],[-155,-145],[-245,-215]],
      [[14,14],[80,82],[165,155],[255,220]],
      [[14,-14],[85,-72],[175,-128],[265,-180]],
      [[-14,14],[-88,66],[-175,118],[-260,175]]
    ]
  },
  3:{ // Kızıl Vadi: Kızıl Kanyon & Güney Dev Savaş Platosu
    seed:319, hillAmp:0.54, ridgeAmp:0.38,
    bound:a=>418+20*Math.cos(a*2-0.75)+10*Math.sin(a*4),
    plains:[[0,115,108],[135,10,92],[-115,-25,86],[40,-130,82]],
    roads:[
      [[0,-18],[32,-68],[-18,-132],[45,-210],[12,-295]],
      [[0,18],[-28,74],[30,142],[-22,225],[15,305]],
      [[18,0],[95,-12],[185,22],[288,-10]]
    ]
  },
  4:{ // Buzul Dağları: Batı Donmuş Göl Ovası, Kuzey Alp Zirveleri & Doğu Bataklık Düzlüğü
    seed:431, hillAmp:0.52, ridgeAmp:0.40,
    bound:a=>416+22*Math.sin(a*2+0.35),
    plains:[[-120,10,112],[125,35,104],[15,135,88],[-40,-125,78]],
    roads:[
      [[-18,0],[-95,8],[-185,-12],[-295,6]],
      [[18,0],[95,16],[195,42],[295,65]],
      [[0,-18],[-12,-95],[14,-185],[-8,-285]]
    ]
  },
  5:{ // Uzak Diyarlar: En Geniş 426 Yarıçaplı İmparatorluk Bozkırı & 5-Yıldız Kurgan Yolları
    seed:547, hillAmp:0.38, ridgeAmp:0.26,
    bound:a=>426+14*Math.cos(a*5+0.2),
    plains:[[0,-120,108],[130,0,112],[-130,0,108],[0,128,108]],
    roads:[
      [[0,-18],[0,-115],[18,-225],[0,-330]],
      [[18,-6],[112,-38],[218,-72],[320,-105]],
      [[12,15],[82,98],[168,195],[255,285]],
      [[-12,15],[-88,95],[-175,188],[-260,280]],
      [[-18,-6],[-115,-35],[-220,-68],[-322,-98]]
    ]
  }
};

const PROF=PROFILES[M]||PROFILES[1];
const MP118={caves:[],prof:PROF};
window.MP118=MP118;

// 1) Harita sınırını genişlet ve her bölüme özgün biçim ver
if(typeof zoneCalc==='function'){
  const _zc118=zoneCalc;
  zoneCalc=function(tx,ty){
    const z0=_zc118(tx,ty);
    if(z0===0||typeof DGZ==='function'&&DGZ(z0))return z0;
    const dx=tx+.5-VCX,dy=ty+.5-VCY,d=Math.hypot(dx,dy);
    const a=Math.atan2(dy,dx);
    const lim=PROF.bound(a)+(vnoise(tx*.08+PROF.seed,ty*.08)-.5)*14;
    if(tx<10||ty<10||tx>=MW-10||ty>=MH-10||d>=lim)return 7;
    if(z0!==7)return z0;
    switch(M){
      case 1:return 1;
      case 2:return 2;
      case 3:return 3;
      case 4:return (a>-.6&&a<1.0)?10:4;
      default:if(a>-Math.PI/2+.1&&a<.23)return 9;if(a>=.23&&a<2.35)return 11;if(a>=2.35||a<-2.45)return 12;return 13;
    }
  };
}

// 2) Bölüme özgün yollar ve geniş düzlüklerde ferah açıklıklar
if(typeof genMap==='function'){
  const _gm118=genMap;
  genMap=function(){
    const r=_gm118.apply(this,arguments);
    try{
      if(typeof paintRoad==='function'){
        for(const pts of PROF.roads){
          paintRoad(pts.map(([x,y])=>[VCX+x,VCY+y]),2.4,1.8);
        }
      }
      const rr=mulberry(PROF.seed*17+3);
      for(const [px,py,pr] of PROF.plains){
        const cx=VCX+px,cy=VCY+py,r2=pr*pr;
        for(let y=Math.max(4,Math.floor(cy-pr));y<=Math.min(MH-5,Math.ceil(cy+pr));y++){
          for(let x=Math.max(4,Math.floor(cx-pr));x<=Math.min(MW-5,Math.ceil(cx+pr));x++){
            const dx=x-cx,dy=y-cy;if(dx*dx+dy*dy>r2)continue;
            const i=y*MW+x;
            if((solid[i]===1||solid[i]===4)&&rr()<0.62)solid[i]=0;
          }
        }
      }
    }catch(e){console.warn('mp118 genMap',e);}
    return r;
  };
}

// 3) Bölüme özgün pürüzsüz topografya (sıfır çukur/gedik, düz köy/ev/NPC zeminleri, geniş düzlükler)
if(typeof buildHeights==='function'){
  const _bh118=buildHeights;
  buildHeights=function(){
    const r=_bh118.apply(this,arguments);
    try{
      const sd=PROF.seed;
      const az=M*1.18+0.4,ca=Math.cos(az),sa=Math.sin(az);
      const sm=(t)=>t<=0?0:t>=1?1:t*t*(3-2*t);

      const pads=[[VCX,VCY,62,24]];
      if(typeof VK!=='undefined'&&Array.isArray(VK))for(const v of VK)pads.push([v.x,v.y,36,18]);
      if(typeof PZR!=='undefined'&&PZR&&PZR.ok)pads.push([PZR.x,PZR.y,(PZR.r||42)+8,16]);
      if(typeof KS!=='undefined'&&KS.list)for(const v of KS.list)pads.push([v.x,v.y,15,12]);
      if(typeof houses!=='undefined')for(const h of houses)pads.push([h.tx+1.5,h.ty+1.5,8,10]);
      if(typeof NPCS!=='undefined')for(const n of NPCS)pads.push([n.x/T,n.y/T,7,9]);
      if(typeof GATES!=='undefined')for(const g of GATES)pads.push([g.tx,g.ty,9,10]);

      const padFactor=(x,y)=>{
        let f=0;
        for(let p=0;p<pads.length;p++){
          const pd=pads[p],dx=x-pd[0],dy=y-pd[1],lim=pd[2]+pd[3];
          if(Math.abs(dx)>lim||Math.abs(dy)>lim)continue;
          const d=Math.hypot(dx,dy);
          if(d<=pd[2])return 1;
          if(d<lim){
            const k=1-sm((d-pd[2])/pd[3]);
            if(k>f)f=k;
          }
        }
        return f;
      };

      const isWaterAdj=(x,y)=>{
        for(let dy=-1;dy<=0;dy++)for(let dx=-1;dx<=0;dx++){
          const tx=x+dx,ty=y+dy;
          if(tx>=0&&ty>=0&&tx<MW&&ty<MH&&ground[ty*MW+tx]===3)return true;
        }
        return false;
      };
      const isBrgAdj=(x,y)=>{
        if(typeof BRG==='undefined')return false;
        for(let dy=-1;dy<=0;dy++)for(let dx=-1;dx<=0;dx++){
          const tx=x+dx,ty=y+dy;
          if(tx>=0&&ty>=0&&tx<MW&&ty<MH&&BRG[ty*MW+tx])return true;
        }
        return false;
      };

      for(let y=2;y<MH-2;y++){
        for(let x=2;x<MW-2;x++){
          const i=y*MW+x,hi=y*HW+x,z=ZT[i];
          if(z===7||(typeof DGZ==='function'&&DGZ(z)))continue;
          if(isWaterAdj(x,y)||ground[i]===4)continue;

          const pf=padFactor(x,y);
          if(pf>=0.999){HG[hi]=0.04;continue;}

          const dx=x-VCX,dy=y-VCY,dist=Math.hypot(dx,dy);
          let flat=pf;
          for(const [px,py,pr] of PROF.plains){
            const pd=Math.hypot(dx-px,dy-py);
            if(pd<pr){
              const k=sm(1-pd/pr);
              if(k>flat)flat=k;
            }
          }

          const u=dx*ca+dy*sa,v=-dx*sa+dy*ca;
          const n1=vnoise(u*0.011+sd,v*0.016+sd*0.7)-0.5;
          const n2=vnoise(x*0.028+sd*1.3,y*0.028-sd*0.5)-0.5;
          const nh=(n1*2.4+n2*0.65)*PROF.hillAmp;
          const ridgeN=1-Math.abs(2*vnoise(u*0.0085+sd*2,v*0.019+sd)-1);
          const outerK=sm((dist-135)/130);
          const rh=Math.pow(Math.max(0,ridgeN-0.44)/0.56,2.2)*7.5*PROF.ridgeAmp*outerK;

          const targetH=Math.max(0.02,0.04+(nh+rh)*(1-flat*0.95));
          const edgeBlend=sm((dist-355)/55);
          HG[hi]=lerp(targetH,Math.max(targetH,HG[hi]*0.45+targetH*0.55),edgeBlend)*(1-pf)+0.04*pf;
        }
      }

      for(let pass=0;pass<3;pass++){
        const src=HG.slice();
        for(let y=3;y<MH-3;y++){
          for(let x=3;x<MW-3;x++){
            const i=y*MW+x,z=ZT[i];
            if(z===7||(typeof DGZ==='function'&&DGZ(z)))continue;
            if(isWaterAdj(x,y)||ground[i]===4)continue;
            const hi=y*HW+x;
            let sum=0;
            for(let dy=-1;dy<=1;dy++)for(let dx=-1;dx<=1;dx++)sum+=src[(y+dy)*HW+(x+dx)];
            let val=sum/9;
            if(isBrgAdj(x,y))val=Math.max(val,0.08);
            const pf=padFactor(x,y);
            if(pf>0.85)val=lerp(val,0.04,sm((pf-0.85)/0.15));
            HG[hi]=val;
          }
        }
      }
    }catch(e){console.warn('mp118 heights',e);}
    return r;
  };
}
})();
