// ================= MP118 v10.118.0: 5 BENZERSİZ HARİTA DÜZENİ + GENİŞ DÜZLÜKLER + YÜRÜNEREK GİRİLEBİLEN 3B MAĞARALAR =================
// • Her bölüm (1..5) tamamen kendine özgü dış harita biçimine, genişletilmiş oynanabilir alana (r ≈ 420+),
//   benzersiz yol ağına, farklı dağ/tepe/mesa/zirve dizilimine ve bol geniş düz ovalara sahiptir.
// • Aşırı bayır/engebe yumuşatılır; her bölümde ferah av ve at sürme düzlükleri oluşturulur.
// • Her bölümde ana yoldan taş patikayla bağlı, içine doğrudan yürünerek girilebilen 2 adet 3B Mağara (kristaller,
//   meşaleler, sarkıtlar, taş kemerli giriş, içeride canavarlar ve haritada Mağara işareti) yer alır.
(function(){
'use strict';
if(window._MP118_INIT)return;
window._MP118_INIT=1;

const M=typeof BMAP!=='undefined'?BMAP:1;

// ---- 1. Her bölüm için benzersiz profil (şekil, düzlük merkezleri, dağ yönü, 2 yürünerek girilen mağara) ----
const PROFILES={
  1:{ // Yongan Vadisi: Geniş Doğu-Batı Yeşil Ovalar & Akarsu Vadisi
    seed:101, hillAmp:0.42, ridgeAmp:0.28, terrace:0,
    bound:a=>418+16*Math.cos(a*2)-8*Math.sin(a*3),
    plains:[[0,-110,88],[125,20,96],[-125,35,84],[35,130,90]],
    roads:[
      [[0,-16],[48,-55],[115,-82],[195,-115],[285,-145]],
      [[0,16],[-55,68],[-130,115],[-215,155]],
      [[-18,0],[-95,-18],[-185,-32],[-295,-58]],
      [[18,0],[105,35],[205,78],[310,120]]
    ],
    caves:[
      {id:'kurt_ini',n:'Kurt İnı Mağarası',dx:-68,dy:-116,face:0.55,col:0x66e8a8,rock:0x4b4742,mob:'awolf'},
      {id:'zumrut_mag',n:'Zümrüt Kaya Mağarası',dx:118,dy:88,face:-2.35,col:0x5ce0c8,rock:0x444c47,mob:'boar'}
    ]
  },
  2:{ // Derin Orman: 3-Loblu Kadim Orman Havzası & X-Çapraz Patikalar
    seed:207, hillAmp:0.48, ridgeAmp:0.34, terrace:0,
    bound:a=>416+22*Math.cos(a*3+0.55),
    plains:[[-95,-95,85],[110,-85,82],[0,125,95],[-135,75,78]],
    roads:[
      [[-14,-14],[-75,-75],[-155,-145],[-245,-215]],
      [[14,14],[80,82],[165,155],[255,220]],
      [[14,-14],[85,-72],[175,-128],[265,-180]],
      [[-14,14],[-88,66],[-175,118],[-260,175]]
    ],
    caves:[
      {id:'ayi_mag',n:'Yosunlu Ayı Mağarası',dx:106,dy:-54,face:-1.9,col:0x78f088,rock:0x3c473b,mob:'bear'},
      {id:'kok_mag',n:'Kadim Kök Mağarası',dx:-98,dy:92,face:0.8,col:0xa8e058,rock:0x423c33,mob:'orc'}
    ]
  },
  3:{ // Kızıl Vadi: Basamaklı Kızıl Kanyon Mesaları & Güney Dev Savaş Platosu
    seed:319, hillAmp:0.54, ridgeAmp:0.38, terrace:1,
    bound:a=>418+20*Math.cos(a*2-0.75)+10*Math.sin(a*4),
    plains:[[0,115,108],[135,10,92],[-115,-25,86],[40,-130,82]],
    roads:[
      [[0,-18],[32,-68],[-18,-132],[45,-210],[12,-295]],
      [[0,18],[-28,74],[30,142],[-22,225],[15,305]],
      [[18,0],[95,-12],[185,22],[288,-10]]
    ],
    caves:[
      {id:'kizil_mag',n:'Kızıl Kristal Mağarası',dx:-96,dy:76,face:0.65,col:0xff5838,rock:0x54322a,mob:'demon'},
      {id:'alev_mag',n:'Alev Yarık Mağarası',dx:112,dy:-94,face:-2.4,col:0xff9438,rock:0x4a2c26,mob:'ghost'}
    ]
  },
  4:{ // Buzul Dağları: Batı Donmuş Göl Ovası, Kuzey Alp Zirveleri & Doğu Bataklık Düzlüğü
    seed:431, hillAmp:0.52, ridgeAmp:0.40, terrace:0,
    bound:a=>416+22*Math.sin(a*2+0.35),
    plains:[[-120,10,112],[125,35,104],[15,135,88],[-40,-125,78]],
    roads:[
      [[-18,0],[-95,8],[-185,-12],[-295,6]],
      [[18,0],[95,16],[195,42],[295,65]],
      [[0,-18],[-12,-95],[14,-185],[-8,-285]]
    ],
    caves:[
      {id:'buzul_mag',n:'Buzul Kristal Mağarası',dx:24,dy:-102,face:3.0,col:0x6ce2ff,rock:0x4a5a6c,mob:'yeti'},
      {id:'donmus_in',n:'Donmuş İn Mağarası',dx:-116,dy:48,face:1.2,col:0x98d4ff,rock:0x445262,mob:'icewolf'}
    ]
  },
  5:{ // Uzak Diyarlar: En Geniş 426 Yarıçaplı İmparatorluk Bozkırı & 5-Yıldız Kurgan Yolları
    seed:547, hillAmp:0.38, ridgeAmp:0.26, terrace:0,
    bound:a=>426+14*Math.cos(a*5+0.2),
    plains:[[0,-120,108],[130,0,112],[-130,0,108],[0,128,108]],
    roads:[
      [[0,-18],[0,-115],[18,-225],[0,-330]],
      [[18,-6],[112,-38],[218,-72],[320,-105]],
      [[12,15],[82,98],[168,195],[255,285]],
      [[-12,15],[-88,95],[-175,188],[-260,280]],
      [[-18,-6],[-115,-35],[-220,-68],[-322,-98]]
    ],
    caves:[
      {id:'erlik_mag',n:'Kadim Yeraltı Mağarası',dx:98,dy:-88,face:-2.35,col:0xd078ff,rock:0x3e324a,mob:'kurganguard'},
      {id:'ay_mag',n:'Ay Taşı Mağarası',dx:-104,dy:82,face:0.75,col:0x88b8ff,rock:0x383c4e,mob:'steppewolf'}
    ]
  }
};

const PROF=PROFILES[M]||PROFILES[1];
const MP118={caves:[],built:0,prof:PROF};
window.MP118=MP118;

// ---- 2. Harita Sınırını Genişlet ve Her Bölüme Özgün Biçim Ver (zoneCalc kancası) ----
if(typeof zoneCalc==='function'){
  const _zc118=zoneCalc;
  zoneCalc=function(tx,ty){
    const z0=_zc118(tx,ty);
    if(z0===0||typeof DGZ==='function'&&DGZ(z0))return z0;
    const dx=tx+.5-VCX,dy=ty+.5-VCY,d=Math.hypot(dx,dy);
    const a=Math.atan2(dy,dx);
    const lim=PROF.bound(a)+(vnoise(tx*.08+PROF.seed,ty*.08)-.5)*14;
    // Kenar 12 karo her zaman geçilmez ufuk dağı
    if(tx<10||ty<10||tx>=MW-10||ty>=MH-10||d>=lim)return 7;
    if(z0!==7)return z0;
    // Genişletilen yeni oynanabilir alanı bu bölümün bölgesine ata
    switch(M){
      case 1:return 1;
      case 2:return 2;
      case 3:return 3;
      case 4:return (a>-.6&&a<1.0)?10:4;
      default:if(a>-Math.PI/2+.1&&a<.23)return 9;if(a>=.23&&a<2.35)return 11;if(a>=2.35||a<-2.45)return 12;return 13;
    }
  };
}

// ---- 3. Her Bölüme Özgün Yol Ağı + Yürünerek Girilebilen Mağara Oyukları (genMap kancası) ----
function mp118CarveCaves(){
  MP118.caves=[];
  for(const cd of PROF.caves){
    const cx=Math.round(VCX+cd.dx),cy=Math.round(VCY+cd.dy);
    if(cx<24||cy<24||cx>=MW-24||cy>=MH-24)continue;
    const fx=Math.sin(cd.face),fz=Math.cos(cd.face);
    // Mağara odasını oy (r=7.5 iç mekan, önü açık kemer kapı, arkası ve yanları kaya duvarı solid=8)
    for(let yy=cy-11;yy<=cy+11;yy++){
      for(let xx=cx-11;xx<=cx+11;xx++){
        if(xx<4||yy<4||xx>=MW-4||yy>=MH-4)continue;
        const i=yy*MW+xx;
        const dx=xx+.5-cx,dz=yy+.5-cy,dist=Math.hypot(dx,dz);
        const fwd=dx*fx+dz*fz; // giriş yönüne doğru pozitif
        const lat=Math.abs(-dx*fz+dz*fx); // yan mesafe
        if(dist<=6.8){
          ground[i]=6;solid[i]=0;clearM[i]=1;
        }else if(fwd>1.5&&lat<=3.2&&dist<=12.5){
          // Geniş yürünerek girilen mağara kapısı & ön meydanı
          ground[i]=1;solid[i]=0;clearM[i]=1;
        }else if(dist<=9.4&&!(fwd>2.0&&lat<=3.5)){
          // Mağaranın kavisli kaya duvarları (içinden geçilmez)
          solid[i]=8;clearM[i]=1;
        }
      }
    }
    // Ana yola bağlayan taş patika
    try{
      const ex=cx+fx*11,ez=cy+fz*11;
      const midx=VCX+(ex-VCX)*0.55,midz=VCY+(ez-VCY)*0.55;
      if(typeof paintRoad==='function')paintRoad([[ex,ez],[midx,midz],[VCX+Math.sign(cd.dx)*28,VCY+Math.sign(cd.dy)*28]],2.3,1.2);
    }catch(_){}

    const info=Object.assign({},cd,{cx,cy,fx,fz,ex:cx+fx*12.5,ez:cy+fz*12.5});
    MP118.caves.push(info);

    // Işınlayıcı listesine ekle (kolay keşif için)
    if(typeof TELE_DEST!=='undefined'&&Array.isArray(TELE_DEST)){
      const tid='cave118_'+cd.id;
      if(!TELE_DEST.some(t=>t.id===tid)){
        TELE_DEST.push({id:tid,n:'⛰ '+cd.n,lv:1,cost:0,at:()=>[(info.ex+.5)*T,(info.ez+.5)*T]});
      }
    }
  }
}

if(typeof genMap==='function'){
  const _gm118=genMap;
  genMap=function(){
    const r=_gm118.apply(this,arguments);
    try{
      // Bölüme özgü benzersiz yolları boya
      if(typeof paintRoad==='function'){
        for(const pts of PROF.roads){
          paintRoad(pts.map(([x,y])=>[VCX+x,VCY+y]),2.4,1.8);
        }
      }
      // Her bölümde 2 yürünerek girilebilen mağara oy
      mp118CarveCaves();
      // Düzlük alanlardaki sık ağaçları hafifçe seyrelt ki ferah av meydanları oluşsun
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

// ---- 4. Bölüme Özgün Pürüzsüz Topografya: Sıfır Çukur/Gedik, Düz Ev/Köy/NPC Zeminleri, Geniş Düzlükler & Benzersiz Dağlar ----
if(typeof buildHeights==='function'){
  const _bh118=buildHeights;
  buildHeights=function(){
    const r=_bh118.apply(this,arguments);
    try{
      const sd=PROF.seed;
      const az=M*1.18+0.4,ca=Math.cos(az),sa=Math.sin(az);
      const sm=(t)=>t<=0?0:t>=1?1:t*t*(3-2*t);

      // Tüm kasaba, dış köy (VK), pazar (PZR), oba (KS), ev (houses), NPC, kapı ve mağaralar için pürüzsüz düz zemin listesi
      const pads=[[VCX,VCY,62,24]];
      if(typeof VK!=='undefined'&&Array.isArray(VK))for(const v of VK)pads.push([v.x,v.y,36,18]);
      if(typeof PZR!=='undefined'&&PZR&&PZR.ok)pads.push([PZR.x,PZR.y,(PZR.r||42)+8,16]);
      if(typeof KS!=='undefined'&&KS.list)for(const v of KS.list)pads.push([v.x,v.y,15,12]);
      if(typeof houses!=='undefined')for(const h of houses)pads.push([h.tx+1.5,h.ty+1.5,8,10]);
      if(typeof NPCS!=='undefined')for(const n of NPCS)pads.push([n.x/T,n.y/T,7,9]);
      if(typeof GATES!=='undefined')for(const g of GATES)pads.push([g.tx,g.ty,9,10]);
      for(const cv of MP118.caves)pads.push([cv.cx,cv.cy,12,12]);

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

      // A) Oynanabilir tüm alanı bölüme özgü yumuşak, geniş düzlüklü topografyayla yeniden şekillendir (ani yol çukuru YOK!)
      for(let y=2;y<MH-2;y++){
        for(let x=2;x<MW-2;x++){
          const i=y*MW+x,hi=y*HW+x,z=ZT[i];
          if(z===7||(typeof DGZ==='function'&&DGZ(z)))continue;
          if(isWaterAdj(x,y))continue;
          const g=ground[i];
          if(g===4)continue; // donmuş göl düz kalsın

          const pf=padFactor(x,y);
          if(pf>=0.999){
            HG[hi]=0.04;
            continue;
          }

          const dx=x-VCX,dy=y-VCY,dist=Math.hypot(dx,dy);
          // Geniş düzlük ovaları (smoothstep)
          let flat=pf;
          for(const [px,py,pr] of PROF.plains){
            const pd=Math.hypot(dx-px,dy-py);
            if(pd<pr){
              const k=sm(1-pd/pr);
              if(k>flat)flat=k;
            }
          }

          // Bölüme özgü doğal, yumuşak tepe & sırt fonksiyonu (her bölüm farklı yön ve biçimde)
          const u=dx*ca+dy*sa,v=-dx*sa+dy*ca;
          const n1=vnoise(u*0.011+sd,v*0.016+sd*0.7)-0.5;
          const n2=vnoise(x*0.028+sd*1.3,y*0.028-sd*0.5)-0.5;
          const nh=(n1*2.4+n2*0.65)*PROF.hillAmp;
          const ridgeN=1-Math.abs(2*vnoise(u*0.0085+sd*2,v*0.019+sd)-1);
          const outerK=sm((dist-135)/130);
          const rh=Math.pow(Math.max(0,ridgeN-0.44)/0.56,2.2)*7.5*PROF.ridgeAmp*outerK;

          // Yumuşak yükseklik: asla çukur/gedik yapma (minimum +0.02m, yumuşak tepe)
          let targetH=Math.max(0.02,0.04+(nh+rh)*(1-flat*0.95));
          // Dış dağ sınırına yaklaşırken yumuşak geçiş
          const edgeBlend=sm((dist-355)/55);
          HG[hi]=lerp(targetH,Math.max(targetH,HG[hi]*0.45+targetH*0.55),edgeBlend)*(1-pf)+0.04*pf;
        }
      }

      // B) 3 geçişli pürüzsüzleştirme (3×3 box filter): yol kenarı, köy sınırı, ev altı ve tepe geçişlerinde KESİNLİKLE gedik/çukur kalmaz!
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

// ---- 5. Gerçek 3B Yürünerek Girilen Mağara Modellerini Sahneye Kur (buildWorldProps kancası) ----
function mp118BuildCaveMeshes(){
  if(MP118.built||typeof THREE==='undefined'||typeof SC==='undefined'||!SC)return;
  MP118.built=1;
  for(const cv of MP118.caves){
    try{
      const G=new THREE.Group();
      G.name='Cave118_'+cv.id;
      const baseH=typeof hAt==='function'?hAt(cv.cx+.5,cv.cy+.5):0;
      G.position.set(cv.cx+.5,baseH,cv.cy+.5);
      G.rotation.y=cv.face; // +Z giriş yönü!

      const rc=document.createElement('canvas');rc.width=rc.height=128;const rg=rc.getContext('2d');
      rg.fillStyle='#'+cv.rock.toString(16).padStart(6,'0');rg.fillRect(0,0,128,128);
      for(let n=0;n<240;n++){rg.fillStyle=n%2?'rgba(0,0,0,.18)':'rgba(255,245,225,.09)';rg.fillRect((n*37)%128,(n*53)%128,6+(n%10),4+(n%8));}
      const rtx=new THREE.CanvasTexture(rc);rtx.colorSpace=THREE.SRGBColorSpace;rtx.wrapS=rtx.wrapT=THREE.RepeatWrapping;rtx.repeat.set(3,3);
      const rockMat=new THREE.MeshStandardMaterial({map:rtx,color:0xd8d0c4,roughness:.94,metalness:.04,flatShading:true});
      const darkRock=new THREE.MeshStandardMaterial({map:rtx,color:0x5a524a,roughness:.96,metalness:.04,flatShading:true});
      const crysMat=new THREE.MeshStandardMaterial({color:cv.col,emissive:cv.col,emissiveIntensity:1.35,roughness:.25,metalness:.2,flatShading:true});
      const floorMat=new THREE.MeshStandardMaterial({map:rtx,color:0x665e55,roughness:.92});

      // 1) At nalı biçimli kırık kayalık mağara duvarı (yalnız arka ve yanlar — ön +Z giriş kemeri %100 açık!)
      for(let k=0;k<7;k++){
        const ang=Math.PI+(-0.68+(k/6)*1.36)*Math.PI;
        const rx=Math.sin(ang)*8.4,rz=Math.cos(ang)*8.4;
        if(rz>2.8)continue;
        const m=new THREE.Mesh(new THREE.DodecahedronGeometry(3.1+(k%3)*0.4,0),rockMat);
        m.position.set(rx,2.6+(k%2)*0.45,rz);
        m.rotation.set(k*0.7,k*1.1,k*0.4);
        m.scale.set(1.15,1.2,1.1);
        m.castShadow=true;m.receiveShadow=true;
        G.add(m);
      }

      // 2) Mağara tavanı (köşeli kaya tabakası — arka ve orta üstü örter, ön kemere açılır)
      const roof=new THREE.Mesh(new THREE.DodecahedronGeometry(7.6,0),rockMat);
      roof.position.set(0,6.6,-2.2);
      roof.scale.set(1.15,0.42,1.05);
      roof.castShadow=true;roof.receiveShadow=true;
      G.add(roof);

      // 3) Görkemli Taş Kemerli Mağara Girişi (+Z yönünde, geniş 5.6m açıklık!)
      for(const sx of [-3.4,3.4]){
        const pil=new THREE.Mesh(new THREE.BoxGeometry(1.6,5.8,2.2),rockMat);
        pil.position.set(sx,2.9,6.8);pil.castShadow=true;pil.receiveShadow=true;G.add(pil);
        // Giriş meşaleleri
        const post=new THREE.Mesh(new THREE.CylinderGeometry(0.16,0.22,1.6,8),darkRock);
        post.position.set(sx*1.18,0.8,8.1);G.add(post);
        const fl=new THREE.Mesh(new THREE.ConeGeometry(0.28,0.85,8),new THREE.MeshBasicMaterial({color:0xffaa38,transparent:true,opacity:.9,blending:THREE.AdditiveBlending,depthWrite:false}));
        fl.position.set(sx*1.18,1.9,8.1);G.add(fl);
      }
      const arch=new THREE.Mesh(new THREE.TorusGeometry(3.5,1.05,8,20,Math.PI),rockMat);
      arch.position.set(0,5.2,6.8);arch.castShadow=true;G.add(arch);

      // 4) İç mekan taş zemini + ortada kadim sunak + parlayan kristal kümeleri + tavan sarkıtları
      const flr=new THREE.Mesh(new THREE.CircleGeometry(7.2,24),floorMat);
      flr.rotation.x=-Math.PI/2;flr.position.set(0,0.06,0);flr.receiveShadow=true;G.add(flr);

      const altar=new THREE.Mesh(new THREE.CylinderGeometry(1.1,1.45,0.9,8),darkRock);
      altar.position.set(0,0.45,-2.8);altar.castShadow=true;G.add(altar);
      const mainCrys=new THREE.Mesh(new THREE.OctahedronGeometry(0.85,0),crysMat);
      mainCrys.scale.set(0.7,1.65,0.7);mainCrys.position.set(0,1.75,-2.8);G.add(mainCrys);

      for(const [cx2,cz2,sc] of [[-4.2,-1.5,1.1],[4.4,-2.2,1.25],[-3.6,2.8,0.9],[3.8,2.4,0.95],[0,-5.4,1.35]]){
        const cr=new THREE.Mesh(new THREE.ConeGeometry(0.42*sc,1.9*sc,6),crysMat);
        cr.position.set(cx2,0.9*sc,cz2);cr.rotation.set((cx2%2)*0.15,0,(cz2%2)*0.18);G.add(cr);
      }
      // Tavan sarkıtları (yüksekte, başa değmez)
      for(let k=0;k<8;k++){
        const a=k*Math.PI*2/8;
        const st=new THREE.Mesh(new THREE.ConeGeometry(0.28,1.35,6),darkRock);
        st.rotation.x=Math.PI;st.position.set(Math.cos(a)*3.5,5.3,Math.sin(a)*3.5-0.6);G.add(st);
      }

      // Mağara içi yumuşak kristal ışığı
      const pl=new THREE.PointLight(cv.col,5.5,18,1.6);
      pl.position.set(0,3.2,-1.5);G.add(pl);
      if(typeof LIGHTSRC!=='undefined'&&Array.isArray(LIGHTSRC)){
        LIGHTSRC.push({x:cv.cx+.5,y:baseH+2.6,z:cv.cy+.5,c:cv.col,i:1.6});
      }

      // Mağara üstü okunaklı tabela
      const tc=document.createElement('canvas');tc.width=512;tc.height=110;const tg=tc.getContext('2d');
      tg.textAlign='center';tg.font='700 40px Cinzel,serif';tg.lineWidth=8;tg.strokeStyle='#100a06';
      tg.strokeText(cv.n,256,52);tg.fillStyle='#ffe6a8';tg.fillText(cv.n,256,52);
      tg.font='600 24px "Alegreya Sans",sans-serif';tg.lineWidth=6;
      tg.strokeText('İçeri Yürü · Keşfet',256,92);tg.fillStyle='#9fe8df';tg.fillText('İçeri Yürü · Keşfet',256,92);
      const ttx=new THREE.CanvasTexture(tc);ttx.colorSpace=THREE.SRGBColorSpace;
      const sp=new THREE.Sprite(new THREE.SpriteMaterial({map:ttx,transparent:true,depthWrite:false}));
      sp.scale.set(4.2,0.92,1);sp.position.set(0,7.9,7.0);G.add(sp);

      SC.add(G);
    }catch(e){console.warn('mp118 cave mesh',e);}
  }
}

if(typeof buildWorldProps==='function'){
  const _bwp118=buildWorldProps;
  buildWorldProps=function(){
    const r=_bwp118.apply(this,arguments);
    try{mp118BuildCaveMeshes();}catch(e){}
    return r;
  };
}

// ---- 6. Mağara İçi Canavar Doğumu (initWorld kancası) ----
if(typeof initWorld==='function'){
  const _iw118=initWorld;
  initWorld=function(){
    const r=_iw118.apply(this,arguments);
    try{
      if(typeof mkMob==='function'&&typeof mobs!=='undefined'){
        for(const cv of MP118.caves){
          const mtype=(typeof MD!=='undefined'&&MD[cv.mob])?cv.mob:'wolf';
          for(let k=0;k<4;k++){
            const a=k*Math.PI/2+0.4;
            const mx=(cv.cx+.5+Math.cos(a)*3.2)*T,my=(cv.cy+.5+Math.sin(a)*3.2)*T;
            const mb=mkMob(mtype,mx,my);
            if(mb)mobs.push(mb);
          }
        }
      }
    }catch(e){}
    return r;
  };
}

// ---- 7. Büyük Haritada (M) Mağara İşaretlerini Göster ----
if(typeof mp2Draw==='function'){
  const _mp2=mp2Draw;
  mp2Draw=function(){
    const r=_mp2.apply(this,arguments);
    try{
      const cv=document.getElementById('mp2cv');if(!cv)return r;
      const g=cv.getContext('2d'),W2=cv.width,H2=cv.height,k=mp2K(cv),sx=x=>(x-MP2.cx)*k+W2/2,sy=y=>(y-MP2.cy)*k+H2/2;
      for(const c of MP118.caves){
        const X=sx(c.cx),Y=sy(c.cy);
        g.fillStyle='#120a04';g.beginPath();g.arc(X,Y,8,0,TAU);g.fill();
        g.fillStyle='#'+c.col.toString(16).padStart(6,'0');g.beginPath();g.arc(X,Y,5.2,0,TAU);g.fill();
        if(k>1.0){
          g.font='700 12px Cinzel,serif';g.textAlign='center';g.lineWidth=4;g.strokeStyle='rgba(10,4,2,.92)';
          g.strokeText('⛰ '+c.n,X,Y-13);g.fillStyle='#ffe8b0';g.fillText('⛰ '+c.n,X,Y-13);
        }
      }
    }catch(_){}
    return r;
  };
}
})();
