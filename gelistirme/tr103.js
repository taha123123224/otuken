// ================= TR103 v10.105.0: Triumph2 Mega + Ötüken Kadim Anıtı + Pazar + Başlangıç Rehberi + HD Grafik =================
const TR103={
  worldLoaded:false,worldLoading:false,motionLoaded:false,gfxUpgraded:false,
  dgLoaded:false,dgLoading:false,dgBuilt:new Set(),
  mobAssets:{},mobLoading:new Set(),
  vfxReady:false,sigilTex:null,beamTex:null,arcGeo:null,
  sigilPool:[],beamPool:[],arcPool:[],domePool:[],activeVfx:[]
};

// ---------------- 1. ÇARPIŞMALI YAPI, ANIT HEYKELİ & PAZAR YERLEŞİMİ ----------------
function tr103Block(cx,cz,rad){
  const r=Math.max(1,Math.ceil(rad));
  for(let dy=-r;dy<=r;dy++)for(let dx=-r;dx<=r;dx++){
    if(Math.hypot(dx,dy)>rad)continue;
    const tx=Math.floor(cx+dx),tz=Math.floor(cz+dy);
    if(tx<2||tz<2||tx>=MW-2||tz>=MH-2)continue;
    const ii=tz*MW+tx;
    if(ground[ii]!==1&&!BRG[ii])solid[ii]=7;
  }
}

function tr103Place(key,x,z,width,yaw,yOff=0,regDist=12,blockRad=0){
  const a=DAG96.assets[key];if(!a)return null;
  const g=dagPlace96(key,x,hAt(x,z)+yOff,z,width,yaw);
  if(g){
    if(typeof PROPS!=='undefined')PROPS.push(g);
    if(typeof pfRegGroup==='function')pfRegGroup(g,regDist);
    if(blockRad>0)tr103Block(x,z,blockRad);
  }
  return g;
}

// Şehir DIŞINDA, yollardan, kapılardan, pazardan, NPC ve evlerden %100 uzak açık arazi bul
function tr103OuterSpot(cx,cz,rMin,rMax,seed,clearance=5,placed=[]){
  for(let t=0;t<140;t++){
    const a=((seed*1.61803+t*.37)%1)*TAU;
    const rad=rMin+(rMax-rMin)*hash(seed+t*17,BMAP*41+13);
    const x=cx+Math.cos(a)*rad,z=cz+Math.sin(a)*rad;
    if(x<14||z<14||x>MW-14||z>MH-14)continue;
    let ok=true;
    for(let dy=-clearance;dy<=clearance&&ok;dy+=1)for(let dx=-clearance;dx<=clearance;dx+=1){
      const tx=Math.floor(x+dx),tz=Math.floor(z+dy),ii=tz*MW+tx;
      if(solid[ii]||BRG[ii]||ground[ii]===1||ground[ii]===2||ground[ii]===3||ground[ii]===4){ok=false;break;}
      if(typeof DGZ==='function'&&DGZ(ZT[ii])){ok=false;break;}
    }
    if(!ok)continue;
    if(typeof WL!=='undefined'&&WL.rings&&WL.rings.some(r=>Math.hypot(r.x-x,r.y-z)<r.r+13))continue;
    if(typeof PZR!=='undefined'&&PZR.ok&&Math.hypot(PZR.x-x,PZR.y-z)<PZR.r+15)continue;
    if(typeof NPCS!=='undefined'&&NPCS.some(n=>Math.hypot(n.x/T-x,n.y/T-z)<10))continue;
    if(typeof houses!=='undefined'&&houses.some(h=>Math.hypot(h.x-x,h.y-z)<13))continue;
    if(typeof BOSS_AT!=='undefined'&&Object.values(BOSS_AT).some(b=>Math.hypot(b[0]-x,b[1]-z)<16))continue;
    if(typeof DAG96!=='undefined'&&DAG96.routes){
      let nearRoute=false;
      for(const rt of DAG96.routes){
        for(let s=0;s<=rt.L;s+=8){const [rx,rz]=rt.point(s);if(Math.hypot(rx-x,rz-z)<12){nearRoute=true;break;}}
        if(nearRoute)break;
      }
      if(nearRoute)continue;
    }
    if(placed.some(p=>Math.hypot(p[0]-x,p[1]-z)<18))continue;
    const h0=hAt(x,z);
    if(Math.abs(hAt(x+3,z)-h0)>.55||Math.abs(hAt(x-3,z)-h0)>.55||Math.abs(hAt(x,z+3)-h0)>.55||Math.abs(hAt(x,z-3)-h0)>.55)continue;
    placed.push([x,z]);
    return [x,z,Math.atan2(cx-x,cz-z)];
  }
  return null;
}

// HD Kesme Mermer-Taş + Selçuklu Altın Bordürlü Anıt Kaide Dokusu
let _ANIT_MATS=null;
function anitMats(){
  if(_ANIT_MATS)return _ANIT_MATS;
  const S=256,c=document.createElement('canvas'),n=document.createElement('canvas');
  c.width=c.height=n.width=n.height=S;
  const g=c.getContext('2d'),ng=n.getContext('2d');
  g.fillStyle='#3c3228';g.fillRect(0,0,S,S);
  ng.fillStyle='#8080ff';ng.fillRect(0,0,S,S);
  const rows=8,rh=S/rows;
  for(let r=0;r<rows;r++){
    const y=r*rh,goldRow=(r===1||r===6);
    const cols=goldRow?8:4,cw=S/cols,ox=(r%2)*(cw/2);
    for(let k=-1;k<=cols;k++){
      const x=k*cw+ox;
      if(goldRow){
        g.fillStyle='#4f3c26';g.fillRect(x+1,y+2,cw-2,rh-4);
        g.strokeStyle='#e2b857';g.lineWidth=2;
        g.strokeRect(x+4,y+5,cw-8,rh-10);
        g.fillStyle='#c99a3e';
        g.beginPath();g.moveTo(x+cw/2,y+7);g.lineTo(x+cw-7,y+rh/2);g.lineTo(x+cw/2,y+rh-7);g.lineTo(x+7,y+rh/2);g.closePath();g.fill();
        ng.fillStyle='#9c9cff';ng.fillRect(x+4,y+4,cw-8,rh-8);
      }else{
        const shade=145+((r*17+k*31)%28);
        const gr=g.createLinearGradient(x,y,x,y+rh);
        gr.addColorStop(0,`rgb(${shade+22},${shade+14},${shade-2})`);
        gr.addColorStop(1,`rgb(${shade-14},${shade-20},${shade-32})`);
        g.fillStyle=gr;g.fillRect(x+2,y+2,cw-4,rh-4);
        ng.fillStyle='#80b8ff';ng.fillRect(x+2,y+2,cw-4,2);
        ng.fillStyle='#8048ff';ng.fillRect(x+2,y+rh-4,cw-4,2);
      }
    }
  }
  const map=new THREE.CanvasTexture(c);map.colorSpace=THREE.SRGBColorSpace;map.wrapS=map.wrapT=THREE.RepeatWrapping;map.repeat.set(3,1);
  const nrm=new THREE.CanvasTexture(n);nrm.wrapS=nrm.wrapT=THREE.RepeatWrapping;nrm.repeat.set(3,1);
  const env=typeof ENVMAP!=='undefined'?ENVMAP:null;
  return _ANIT_MATS={
    stone:new THREE.MeshStandardMaterial({map,normalMap:nrm,normalScale:new THREE.Vector2(1.1,1.1),roughness:.58,metalness:.14,envMap:env,envMapIntensity:.75}),
    basalt:new THREE.MeshStandardMaterial({color:0x332b24,roughness:.76,metalness:.18,envMap:env,envMapIntensity:.55}),
    gold:new THREE.MeshStandardMaterial({color:0xe8be5a,emissive:0x4a2e08,emissiveIntensity:.38,roughness:.24,metalness:.88,envMap:env,envMapIntensity:1.35}),
    flame:new THREE.MeshBasicMaterial({color:0xffb038})
  };
}

// Şehir meydanının tam ortasına görkemli "Ötüken Kadim Anıtı" (HD Oymalı Mermer-Altın Kaide + Ejderha Heykeli + Meşaleler)
function tr103BuildMonument(){
  const mx=VCX,mz=VCY-1.6,my=hAt(mx,mz);
  const M=anitMats();
  const G=new THREE.Group();G.name='OtukenAnit';G.position.set(mx,my,mz);
  // 3 kademeli kesme taş & altın bordürlü sekizgen anıt kaidesi
  const s1=new THREE.Mesh(new THREE.CylinderGeometry(3.15,3.45,.34,8),M.basalt);s1.position.y=.17;s1.receiveShadow=s1.castShadow=true;G.add(s1);
  const s2=new THREE.Mesh(new THREE.CylinderGeometry(2.65,2.92,.36,8),M.stone);s2.position.y=.52;s2.receiveShadow=s2.castShadow=true;G.add(s2);
  const body=new THREE.Mesh(new THREE.CylinderGeometry(1.88,2.15,1.08,8),M.stone);body.position.y=1.22;body.receiveShadow=body.castShadow=true;G.add(body);
  const cap=new THREE.Mesh(new THREE.CylinderGeometry(2.08,1.92,.22,8),M.basalt);cap.position.y=1.84;cap.receiveShadow=cap.castShadow=true;G.add(cap);
  // Üst ve alt altın korniş halkaları
  for(const [rr,yy] of [[2.72,.70],[2.06,1.76],[1.96,1.94]]){
    const tr=new THREE.Mesh(new THREE.TorusGeometry(rr,.065,8,8),M.gold);
    tr.rotation.x=Math.PI/2;tr.rotation.z=Math.PI/8;tr.position.y=yy;G.add(tr);
  }
  // 8 köşe oymalı taş-altın pilastır sütunları
  for(let k=0;k<8;k++){
    const a=k*Math.PI/4+Math.PI/8,px=Math.cos(a)*2.04,pz=Math.sin(a)*2.04;
    const pil=new THREE.Mesh(new THREE.BoxGeometry(.24,1.12,.24),M.basalt);pil.position.set(px,1.22,pz);pil.rotation.y=-a;pil.castShadow=true;G.add(pil);
    const orb=new THREE.Mesh(new THREE.SphereGeometry(.10,8,6),M.gold);orb.position.set(px,1.88,pz);G.add(orb);
  }
  // Zeminde rünlü altın anıt halkası
  const runeM=new THREE.MeshBasicMaterial({map:tr103SigilTex(),color:0xffd470,transparent:true,opacity:.32,depthWrite:false,blending:THREE.AdditiveBlending,side:THREE.DoubleSide});
  const rune=new THREE.Mesh(new THREE.PlaneGeometry(7.8,7.8),runeM);rune.rotation.x=-Math.PI/2;rune.position.y=.04;G.add(rune);
  // 4 köşe bronz mangal meşale sütunu
  for(let k=0;k<4;k++){
    const a=k*Math.PI/2+Math.PI/4,px=Math.cos(a)*2.82,pz=Math.sin(a)*2.82;
    const pb=new THREE.Mesh(new THREE.CylinderGeometry(.24,.30,.36,8),M.basalt);pb.position.set(px,.18,pz);G.add(pb);
    const ps=new THREE.Mesh(new THREE.CylinderGeometry(.12,.16,1.28,8),M.basalt);ps.position.set(px,.98,pz);ps.castShadow=true;G.add(ps);
    const bowl=new THREE.Mesh(new THREE.CylinderGeometry(.32,.14,.26,8),M.gold);bowl.position.set(px,1.72,pz);G.add(bowl);
    const fl=new THREE.Mesh(new THREE.ConeGeometry(.17,.42,7),M.flame);fl.position.set(px,2.04,pz);G.add(fl);
  }
  SC.add(G);
  if(typeof PROPS!=='undefined')PROPS.push(G);
  if(typeof pfRegGroup==='function')pfRegGroup(G,16);
  // Üstüne Triumph2 Ejderha Anıt Heykeli (n_dragonst) tam kaideye oturt
  if(DAG96.assets.n_dragonst){
    tr103Place('n_dragonst',mx,mz,3.0,0,1.92,18,0);
  }
  // Çarpışma yarıçapı 2.4 -> NPC etkileşim noktası 3.7 (karakter tıklayınca asla takılmaz!)
  tr103Block(mx,mz,2.4);
  LIGHTSRC.push({x:mx,y:my+4.8,z:mz,c:0xffc864,i:2.2,night:1});
  if(typeof P!=='undefined'&&P&&Math.hypot(P.x/T-mx,P.y/T-mz)<3.8){
    P.x=mx*T;P.y=(mz+4.8)*T;
  }
  if(typeof NPCS!=='undefined'&&!NPCS.some(n=>n.id==='anit')){
    NPCS.push({id:'anit',name:'Ötüken Kadim Anıtı',x:mx*T,y:(mz+3.8)*T,body:'#7a241b',trim:'#f0c860',skin:'#d4a27a',hair:'#e2dcd0',hs:'short',robe:true,anit:1});
  }
}

// Bölüm Kapısı (Portal) içindeki/yakınındaki alakasız oturak/bankları temizle
function tr103CleanPortals(){
  if(typeof BOLUM==='undefined'||!BOLUM.kapi||!BOLUM.kapi.length||typeof SC==='undefined')return;
  const portals=BOLUM.kapi.map(k=>[k.x,k.z]);
  const v=new THREE.Vector3(),m4=new THREE.Matrix4(),zero=new THREE.Matrix4().makeScale(0,0,0);
  SC.traverse(o=>{
    if(!o.isMesh||!o.name&&!o.isInstancedMesh)return;
    if(o.isInstancedMesh&&o.count>0){
      let touched=false;
      for(let i=0;i<o.count;i++){
        o.getMatrixAt(i,m4);v.setFromMatrixPosition(m4);
        if(v.y<1.8&&portals.some(([px,pz])=>Math.hypot(v.x-px,v.z-pz)<5.2)){
          // Portalın kendi parçası değilse (küçük bank/oturak/prop) gizle
          const bx=o.geometry&&o.geometry.boundingBox;
          const maxDim=bx?Math.max(bx.max.x-bx.min.x,bx.max.y-bx.min.y,bx.max.z-bx.min.z):2;
          if(maxDim<4.2){o.setMatrixAt(i,zero);touched=true;}
        }
      }
      if(touched)o.instanceMatrix.needsUpdate=true;
    }
  });
}

// Tüm zindan koridorlarını ve duvarlarını gerçek Triumph2 taş tapınak/mağara mimarisiyle yenile!
async function tr103BuildDungeon(dg){
  if(!dg||TR103.dgBuilt.has(dg.z)||TR103.dgLoading||typeof PACK98==='undefined')return;
  TR103.dgLoading=true;
  try{
    const dKeys=['dg_wall1','dg_wall2','dg_pil1','dg_pil2','dg_fence','dg_arch','dg_stone'];
    if(!TR103.dgLoaded){
      await Promise.allSettled(dKeys.map(k=>PACK98[k]?obaGlb(k).then(g=>{if(g&&g.scene)worldAsset96(k,g.scene);}):null));
      CACHE98.delete('zindan106');
      TR103.dgLoaded=true;
    }
    const wallSrc=DAG96.assets.dg_wall1||DAG96.assets.dg_wall2;
    const pilSrc=DAG96.assets.dg_pil1||DAG96.assets.dg_pil2;
    if(!wallSrc)return;
    const cx=dg.cx,cy=dg.cy,R0=dg.r||54;
    const x0=Math.max(2,Math.floor(cx-R0-2)),x1=Math.min(MW-3,Math.ceil(cx+R0+2));
    const y0=Math.max(2,Math.floor(cy-R0-2)),y1=Math.min(MH-3,Math.ceil(cy+R0+2));
    const wallMats=[],pilMats=[];
    let idx=0;
    // Zindan duvar sınırlarını tara (yürünebilir koridora bakan solid===8 hücreleri)
    for(let z=y0;z<=y1;z+=2)for(let x=x0;x<=x1;x+=2){
      const ii=z*MW+x;
      if(ZT[ii]!==dg.z||solid[ii]!==8)continue;
      // En az bir komşusu açık zemin (solid===0) olmalı ki sadece görünür duvarlara koyalım
      let openDir=-1;
      const dirs=[[1,0,0],[-1,0,Math.PI],[0,1,Math.PI/2],[0,-1,-Math.PI/2]];
      for(const [dx,dz,ang] of dirs){
        const ni=(z+dz)*MW+(x+dx);
        if(ZT[ni]===dg.z&&solid[ni]===0){openDir=ang;break;}
      }
      if(openDir<0)continue;
      // Boss salonu (101-boss.py) alanına girme
      if(dg.bossAt&&Math.hypot(x-dg.bossAt[0],z-dg.bossAt[1])<16)continue;
      const h=hAt(x+.5,z+.5);
      const tr=new THREE.Matrix4().makeRotationY(-openDir+Math.PI/2);
      tr.scale(new THREE.Vector3(3.2/Math.max(.2,wallSrc.dim.x),5.4/Math.max(.2,wallSrc.dim.y),1.8/Math.max(.2,wallSrc.dim.z)));
      tr.multiply(new THREE.Matrix4().makeTranslation(-wallSrc.ctr.x,-wallSrc.box.min.y,-wallSrc.ctr.z));
      tr.elements[12]+=x+.5;tr.elements[13]+=h-.45;tr.elements[14]+=z+.5;
      wallMats.push(tr);
      if(pilSrc&&(idx%5===0)){
        const tp=new THREE.Matrix4().makeRotationY(-openDir);
        tp.scale(new THREE.Vector3(1.5/Math.max(.2,pilSrc.dim.x),5.8/Math.max(.2,pilSrc.dim.y),1.5/Math.max(.2,pilSrc.dim.z)));
        tp.multiply(new THREE.Matrix4().makeTranslation(-pilSrc.ctr.x,-pilSrc.box.min.y,-pilSrc.ctr.z));
        tp.elements[12]+=x+.5;tp.elements[13]+=h-.35;tp.elements[14]+=z+.5;
        pilMats.push(tp);
        if(idx%10===0)LIGHTSRC.push({x:x+.5,y:h+3.2,z:z+.5,c:dg.z===5?0x7ee89a:dg.z===14?0x7ad8ff:0xffa048,i:1.7});
      }
      idx++;
    }
    const inst=(src,mats)=>{
      if(!mats.length)return;
      src.scene.traverse(o=>{
        if(!o.isMesh)return;
        const im=new THREE.InstancedMesh(o.geometry,o.material,mats.length);
        mats.forEach((m,i)=>im.setMatrixAt(i,m));
        im.castShadow=false;im.receiveShadow=true;im.computeBoundingSphere();
        SC.add(im);if(typeof PROPS!=='undefined')PROPS.push(im);
      });
    };
    inst(wallSrc,wallMats);
    if(pilSrc)inst(pilSrc,pilMats);
    // Zindan girişine heybetli Triumph2 mağara/tapınak kemeri yerleştir
    if(DAG96.assets.dg_arch&&dg.entry){
      const ex=dg.entry[0],ez=dg.entry[1],ang=Math.atan2(cy-ez,cx-ex);
      tr103Place('dg_arch',ex,ez,7.2,-ang+Math.PI/2,-.4,16,0);
    }
    TR103.dgBuilt.add(dg.z);
  }catch(e){console.warn('tr103Dungeon',e);}finally{TR103.dgLoading=false;}
}

async function tr103LoadWorld(){
  if(TR103.worldLoaded||TR103.worldLoading||typeof PACK98==='undefined'||!SC)return;
  TR103.worldLoading=true;
  try{
    const keysA=['ikashop_stall','pshop1','pshop2','pshop3','pshop4','g_forge','g_work','g_train','g_sym'];
    const keysB=['n_goldstatue','n_haetae','n_dragonst','n_flag_a','n_flag_b','n_flag_c','n_mailbox','z_lion','z_lantern','z_tent_e1','z_tent_war','z_devil_pil','z_house_a','z_house_c'];
    const low=CFG.quality==='dusuk';
    const want=low?['ikashop_stall','pshop1','pshop2','n_goldstatue','n_flag_a']:keysA.concat(keysB);
    await Promise.allSettled(want.map(k=>PACK98[k]?obaGlb(k).then(g=>{if(g&&g.scene)worldAsset96(k,g.scene);}):null));
    CACHE98.delete('yapi103_a');CACHE98.delete('yapi103_b');

    // A) ŞEHİR MEYDANI TAM ORTASI: Ötüken Kadim Anıt Heykeli + Portal önü bank temizliği
    tr103BuildMonument();
    tr103CleanPortals();

    // B) BÜYÜK PAZAR: Daha görkemli, ferah ve simetrik tasarım
    if(typeof PZR!=='undefined'&&PZR.ok){
      const cx=PZR.x,cy=PZR.y,r=PZR.r,hy=hAt(cx,cy);
      const stallKeys=['ikashop_stall','pshop1','pshop2','pshop3','pshop4'].filter(k=>DAG96.assets[k]);
      if(stallKeys.length&&PZR.stalls){
        if(PZR._oldStalls)for(const m of PZR._oldStalls)m.visible=false;
        PZR.stalls.forEach((s,k)=>{
          const sk=stallKeys[k%stallKeys.length];
          tr103Place(sk,s.x,s.y,sk==='ikashop_stall'?2.55:2.25,-s.a+Math.PI,-.05,9,1.15);
        });
      }
      // Pazar merkez köşkü etrafına altın taş bordür halkası + Haetae muhafız heykelleri
      const ringM=new THREE.MeshStandardMaterial({color:0xd8aa4c,roughness:.38,metalness:.68});
      for(const rr of [7.2,18.2]){
        const rg=new THREE.Mesh(new THREE.RingGeometry(rr,rr+.36,48),ringM);
        rg.rotation.x=-Math.PI/2;rg.position.set(cx,hy+.04,cy);rg.receiveShadow=true;SC.add(rg);
      }
      if(DAG96.assets.n_mailbox)tr103Place('n_mailbox',cx+3.8,cy+4.2,1.1,-.4,-.04,10,.6);
      for(const sgn of [-1,1]){
        if(DAG96.assets.n_haetae)tr103Place('n_haetae',cx+sgn*5.2,cy+5.2,1.95,sgn>0?-.5:.5,-.05,10,1.0);
      }
      // 4 ana kapı girişine ikili taş fener + imparatorluk bayrakları
      const fKeys=['n_flag_a','n_flag_b','n_flag_c'].filter(k=>DAG96.assets[k]);
      if(PZR.gates){
        PZR.gates.forEach((ga,gi)=>{
          const fk=fKeys.length?fKeys[(gi+BMAP)%fKeys.length]:null;
          for(const sgn of [-1,1]){
            const ang=ga+sgn*(4.9/(r+.6));
            if(fk)tr103Place(fk,cx+Math.cos(ang)*(r-1.7),cy+Math.sin(ang)*(r-1.7),1.35,-ga+Math.PI,-.06,10,.5);
            if(DAG96.assets.z_lantern){
              const lx=cx+Math.cos(ga+sgn*(3.8/(r+.6)))*(r-3.5),lz=cy+Math.sin(ga+sgn*(3.8/(r+.6)))*(r-3.5);
              tr103Place('z_lantern',lx,lz,1.25,-ga,-.05,10,.5);
              LIGHTSRC.push({x:lx,y:hAt(lx,lz)+2.5,z:lz,c:0xffb454,i:1.35,night:1});
            }
          }
        });
      }
    }

    // C) ŞEHİR DIŞI & HARİTA ÇEVRESİ BÜYÜK YAPILAR (Orantılı büyük, %100 çarpışmalı, yolları kapatmaz!)
    if(typeof WL!=='undefined'&&WL.rings&&WL.rings.length){
      const placed=[];
      const r0=WL.rings[0];
      const outerProps=[
        ['g_work',7.8,3.6],
        ['g_forge',6.4,3.0],
        ['g_train',8.0,3.6],
        ['n_dragonst',3.4,1.6],
        ['g_sym',1.9,.9],
        [BMAP<=2?'z_tent_e1':BMAP===3?'z_tent_war':'z_devil_pil',5.6,2.6],
        [BMAP===1?'z_house_a':BMAP===3?'z_house_c':'z_house_a',7.4,3.4],
        ['z_house_c',7.4,3.4],
        ['z_lion',2.9,1.4],
        [BMAP<=3?'z_tent_e1':'z_devil_pil',5.4,2.5]
      ];
      outerProps.forEach(([k,w,brad],idx)=>{
        if(!DAG96.assets[k])return;
        const sp=tr103OuterSpot(r0.x,r0.y,r0.r+17,r0.r+58,120+idx*23,5,placed);
        if(sp)tr103Place(k,sp[0],sp[1],w,sp[2],-.1,18,brad);
      });
    }

    TR103.worldLoaded=true;
  }catch(e){console.warn('tr103World',e);}finally{TR103.worldLoading=false;}
}

// ---------------- 2. ÖTÜKEN KADİM ANITI — HİKAYE, BAĞIŞ & SIRALAMA SİSTEMİ ----------------
const ANIT_KEY='otuken_anit_rank_v1';
const ANIT_BASE_RANK=[
  {n:'Bilge Kağan',v:250000},{n:'Kül Tigin',v:180000},{n:'Tonyukuk',v:125000},
  {n:'Alparslan',v:85000},{n:'Börü Han',v:52000},{n:'Aybars',v:31000},{n:'Selçuk Bey',v:18000}
];
function anitLoadRank(){
  let list=[];
  try{list=JSON.parse(localStorage.getItem(ANIT_KEY)||'[]');}catch(e){list=[];}
  if(!Array.isArray(list)||!list.length)list=ANIT_BASE_RANK.map(x=>({...x}));
  if(P&&P.anitBagis>0){
    const me=list.find(x=>x.n===P.name);
    if(me)me.v=Math.max(me.v,P.anitBagis);
    else list.push({n:P.name,v:P.anitBagis});
  }
  list.sort((a,b)=>b.v-a.v);
  return list.slice(0,10);
}
function anitDonate(amt){
  if(!P||P.gold<amt){log('Anıt bağışı için yeterli Yang yok!','bad');return;}
  P.gold-=amt;P.anitBagis=(P.anitBagis||0)+amt;
  const list=anitLoadRank();
  const me=list.find(x=>x.n===P.name);
  if(me)me.v=P.anitBagis;else list.push({n:P.name,v:P.anitBagis});
  list.sort((a,b)=>b.v-a.v);
  try{localStorage.setItem(ANIT_KEY,JSON.stringify(list.slice(0,15)));}catch(e){}
  // 20 dakika Anıt Kutsaması (+%10 EXP, +%8 Saldırı/Savunma)
  P.anitBuffUntil=Date.now()+20*60*1000;
  try{AU.play('gold');}catch(e){}
  try{if(typeof fx2Pillar==='function')fx2Pillar(P.x,P.y,'#ffd86b',4.6);}catch(e){}
  try{if(typeof fx2Sparks==='function')fx2Sparks(P.x,P.y,'#fff0a8',24,6,1.2);}catch(e){}
  log(`✦ Ötüken Kadim Anıtı'na ${fmt(amt)} Yang bağışladın! (20 dk Anıt Kutsaması aktif)`,'gold');
  try{save();}catch(e){}
  try{if(typeof renderHud==='function')renderHud();}catch(e){}
  try{if(typeof renderNpc==='function')renderNpc();}catch(e){}
}
function anitHtml(){
  const my=P?(P.anitBagis||0):0;
  const title=my>=100000?'Kadim Hami':my>=25000?'Altın Hayırsever':my>=5000?'Oba Destekçisi':'Yolcu';
  const buffLeft=P&&P.anitBuffUntil>Date.now()?Math.ceil((P.anitBuffUntil-Date.now())/60000):0;
  const rank=anitLoadRank();
  return `<div style="font:500 14px/1.45 'Alegreya Sans',sans-serif;color:#ead9bc">
    <div style="padding:10px 12px;margin-bottom:10px;border:1px solid #7d5f36;border-left:3px solid #f0c25b;border-radius:6px;background:linear-gradient(135deg,#2d2013,#150f0a)">
      <div style="font:700 14px Cinzel,serif;color:#ffe29c;margin-bottom:4px">✦ ÖTÜKEN KADİM ANITI'NIN HİKAYESİ</div>
      <p style="margin:0;color:#dfd0b4;font-size:13px">Gök ile Yer'in birleştiği kutsal Ötüken ovasında, kadim kağanlar karanlık Gölgeler Çağı'nı mühürlemek için bu Altın Anıt'ı dikti. O günden beri obanın her yiğidi, surları ayakta tutmak ve Gök Tengri'nin bereketini çağırmak için anıta adak bırakır. Bağışın hem adını ölümsüz taşlara kazır hem de sana 20 dakikalık <b>Anıt Kutsaması</b> bahşeder.</p>
    </div>
    <div style="display:flex;justify-content:space-between;align-items:center;padding:8px 10px;margin-bottom:10px;border:1px solid #5e472b;border-radius:6px;background:#1a130d">
      <div>Toplam Bağışın: <b style="color:#ffd86b">${fmt(my)} Yang</b> · Unvan: <b style="color:#9ef0b8">${title}</b></div>
      <div style="font-size:12px;color:${buffLeft?'#7effa8':'#bba98c'}">${buffLeft?'✦ Kutsama: '+buffLeft+' dk':'Kutsama pasif'}</div>
    </div>
    <div style="display:grid;grid-template-columns:repeat(4,1fr);gap:6px;margin-bottom:12px">
      ${[1000,5000,25000,100000].map(a=>`<button type="button" data-anit-amt="${a}" style="padding:8px 4px;border:1px solid #a87f3d;border-radius:5px;background:linear-gradient(180deg,#4c3419,#281a0c);color:#ffe7a6;font:700 13px 'Alegreya Sans',sans-serif;cursor:pointer">+${fmt(a)} Yang</button>`).join('')}
    </div>
    <div style="font:700 13px Cinzel,serif;color:#ffd985;margin-bottom:5px">🏆 ANIT BAĞIŞI SIRALAMASI (TOP 10)</div>
    <div style="max-height:175px;overflow-y:auto;border:1px solid #5a4429;border-radius:6px;background:#130d08">
      ${rank.map((r,i)=>{
        const me=P&&r.n===P.name;
        const med=i===0?'🥇':i===1?'🥈':i===2?'🥉':(i+1)+'.';
        return `<div style="display:flex;justify-content:space-between;padding:5px 10px;border-bottom:1px solid #2b2015;background:${me?'rgba(235,185,75,.16)':'transparent'};color:${me?'#fff2be':'#e4d4b7'}"><span><b>${med}</b> ${esc(r.n)}</span><b style="color:#ffd56b">${fmt(r.v)} Yang</b></div>`;
      }).join('')}
    </div>
  </div>`;
}
window.anitDonate=anitDonate;

// ---------------- 3. ZIRHSIZ BAŞLANGIÇ REHBERİ (SİLAHÇI / ZIRHÇI YÖNLENDİRMESİ) ----------------
function tr103UpdateGuide(){
  if(!P||state!=='play')return;
  let box=document.getElementById('tr103Guide');
  const hasArmor=!!(P.eq&&P.eq.armor);
  if(P.starterGuide&&hasArmor){
    P.starterGuide=0;P.gold+=500;P.exp+=120;
    log('✦ Başlangıç Rehberi tamamlandı! İlk zırhını kuşandın: +500 Yang & +120 EXP','good');
    try{AU.play('gold');save();}catch(e){}
    if(box)box.remove();
    return;
  }
  if(!P.starterGuide||P.lvl>4){if(box)box.remove();return;}
  if(!box){
    box=document.createElement('div');box.id='tr103Guide';
    box.style.cssText='position:fixed;right:14px;top:248px;z-index:26;width:236px;padding:10px 12px;border:1px solid #a88342;border-left:3px solid #ffd56b;border-radius:7px;background:linear-gradient(155deg,rgba(36,25,15,.94),rgba(16,11,7,.95));box-shadow:0 6px 18px rgba(0,0,0,.6);font:500 13px/1.35 "Alegreya Sans",sans-serif;color:#f0dfc0';
    document.body.appendChild(box);
  }
  const hasInvArmor=P.inv&&P.inv.some(it=>it&&ITEMS[it.id]&&ITEMS[it.id].slot==='armor');
  box.innerHTML=`<div style="font:700 12px Cinzel,serif;color:#ffe296;margin-bottom:4px">✦ YENİ SAVAŞÇI REHBERİ</div>
    <div style="margin-bottom:7px">${hasInvArmor?'2) Çantanı aç (<b>I</b>) ve aldığın <b>zırhı kuşan</b>!':'1) Şu an <b>zırhsızsın</b>! Sistemin verdiği <b>'+fmt(P.gold)+' Yang</b> ile Silahçı/Zırhçıdan ilk zırhını ve silahını al.'}</div>
    <button type="button" id="tr103GoArms" style="width:100%;padding:6px 8px;border:1px solid #c99d4a;border-radius:4px;background:linear-gradient(180deg,#5b3f1c,#2f1f0d);color:#fff0be;font:700 12px 'Alegreya Sans',sans-serif;cursor:pointer">${hasInvArmor?'Çantayı Aç (I)':'Silahçı / Zırhçıya Git'}</button>`;
  const btn=box.querySelector('#tr103GoArms');
  if(btn)btn.onclick=()=>{
    if(hasInvArmor){if(typeof openPanel==='function')openPanel('inv');return;}
    const arms=typeof NPCS!=='undefined'&&NPCS.find(n=>n.id==='arms'&&Math.hypot(n.x-P.x,n.y-P.y)<90*T);
    if(arms){
      if(Math.hypot(arms.x-P.x,arms.y-P.y)<4*T&&typeof openNpc==='function')openNpc(arms);
      else{P.moveTo={x:arms.x,y:arms.y+36};log('Silahçı / Zırhçıya yürünülüyor...','sys');}
    }
  };
}

// ---------------- 4. HD GRAFİK KALİTESİ ARTIŞI ----------------
function tr103UpgradeGfx(){
  if(TR103.gfxUpgraded||typeof R3==='undefined'||!R3||typeof SC==='undefined'||!SC)return;
  TR103.gfxUpgraded=true;
  try{
    R3.toneMapping=THREE.ACESFilmicToneMapping;
    R3.toneMappingExposure=1.12;
    if(CFG.quality!=='dusuk'&&R3.shadowMap){
      R3.shadowMap.enabled=true;
      R3.shadowMap.type=THREE.PCFSoftShadowMap;
    }
    const maxA=Math.min(16,R3.capabilities.getMaxAnisotropy()||8);
    SC.traverse(o=>{
      if(!o.isMesh||!o.material)return;
      const mats=Array.isArray(o.material)?o.material:[o.material];
      for(const m of mats){
        if(m.map&&m.map.anisotropy<maxA){m.map.anisotropy=maxA;m.map.needsUpdate=true;}
        if(m.normalMap&&m.normalMap.anisotropy<maxA){m.normalMap.anisotropy=maxA;m.normalMap.needsUpdate=true;}
        if(m.isMeshStandardMaterial&&m.envMap&&m.envMapIntensity<.9)m.envMapIntensity=1.05;
      }
    });
  }catch(e){}
}

// ---------------- 5. BÖLGESEL CANAVARLAR & DÜNYA BOSSLARI ----------------
const TR103_MOB_MAP={
  wolf:['m_wolf',1.35],awolf:['m_awolf',1.75],wolfking:['m_awolf',2.85],steppewolf:['m_wolf',1.45],
  boar:['m_boar',1.35],blackbull:['m_boar',2.15],bear:['m_bear',2.25],
  orc:['m_orc1',2.15],orcchief:['m_orc2',2.95],kurganguard:['m_skipia1',2.25],kurganhan:['m_skipia2',3.1],
  ghost:['m_ghost',2.15],bogwitch:['m_ghost',2.25],bogspirit:['m_dog',1.65],bogfox:['m_tiger',1.55],
  bogspider:['m_ent',2.45],demon:['m_skel',2.65],
  icewolf:['m_icewolf',1.55],yeti:['m_yeti',2.85],icewitch:['m_ninetail',2.35],ninetail:['m_ninetail',2.75],
  icedragon:['m_dragonman',3.55]
};
const TR103_BMAP_PACKS={
  1:['m_wolf','m_awolf','m_boar','m_bear','m_tiger','m_orc1','m_orc2','m_ghost'],
  2:['m_wolf','m_awolf','m_boar','m_bear','m_tiger','m_ent','m_dog','m_ghost','m_orc1'],
  3:['m_orc1','m_orc2','m_skipia1','m_skipia2','m_firetiger','m_barbboss','m_wolf','m_boar'],
  4:['m_icewolf','m_yeti','m_ninetail','m_dragonman','m_ghost','m_skel'],
  5:['m_skel','m_firetiger','m_skipia1','m_skipia2','m_barbboss','m_dragonman','m_orc2','m_ninetail']
};

function tr103LoadMobs(){
  if(typeof PACK98==='undefined')return;
  const list=TR103_BMAP_PACKS[BMAP]||TR103_BMAP_PACKS[1];
  const packs=new Set();
  for(const k of list){
    if(TR103.mobAssets[k]||TR103.mobLoading.has(k)||!PACK98[k])continue;
    TR103.mobLoading.add(k);
    packs.add(PACK98[k][0]);
    obaGlb(k).then(g=>{if(g&&g.scene)TR103.mobAssets[k]=g;}).catch(()=>{}).finally(()=>TR103.mobLoading.delete(k));
  }
  setTimeout(()=>{for(const p of packs)CACHE98.delete(p);},25000);
}

function tr103BuildMob(asset,hTarget){
  const root=new THREE.Group(),model=SkeletonUtils.clone(asset.scene),turn=new THREE.Group();
  turn.add(model);root.add(turn);model.updateMatrixWorld(true);
  const box=new THREE.Box3(),p=new THREE.Vector3();
  model.traverse(o=>{
    if(!o.isMesh)return;
    o.castShadow=o.receiveShadow=true;o.frustumCulled=false;
    if(o.skeleton)o.skeleton.update();
    const pos=o.geometry&&o.geometry.attributes&&o.geometry.attributes.position;
    if(pos){
      const step=Math.max(1,Math.floor(pos.count/160));
      for(let i=0;i<pos.count;i+=step){
        if(o.isSkinnedMesh&&o.getVertexPosition)o.getVertexPosition(i,p);
        else p.fromBufferAttribute(pos,i);
        box.expandByPoint(p.applyMatrix4(o.matrixWorld));
      }
    }
  });
  const dy=Math.max(.15,box.max.y-box.min.y),dx=Math.max(.15,box.max.x-box.min.x),dz=Math.max(.15,box.max.z-box.min.z);
  const scale=Math.min(hTarget/dy,(hTarget*2.2)/Math.max(dx,dz));
  const ctr=box.getCenter(p);
  model.position.sub(new THREE.Vector3(ctr.x,box.min.y,ctr.z));
  turn.scale.setScalar(scale);turn.rotation.y=Math.PI/2;
  const mixer=new THREE.AnimationMixer(model),clips=asset.animations||[];
  const find=re=>clips.find(c=>re.test(c.name));
  const idle=find(/(stay00|wait0?0?|00)$/i)||clips[0]||null;
  const move=find(/(run|walk|03)$/i)||idle;
  const attack=find(/(attack00|normal_attack1?|attack|20)$/i)||idle;
  const dead=find(/(front_dead|dead|31)$/i)||idle;
  return {root,ani:true,mixer,actions:{idle,move,attack,dead}};
}

function syncMob103(m,dead){
  if(!m||m.metin||!m.type)return false;
  if(typeof DGZ==='function'&&DGZ(zoneW(m.x,m.y)))return false;
  const spec=TR103_MOB_MAP[m.type];if(!spec)return false;
  const [key,hTarget]=spec;
  const asset=TR103.mobAssets[key];
  if(!asset){
    if(PACK98[key]&&!TR103.mobLoading.has(key)){
      TR103.mobLoading.add(key);
      obaGlb(key).then(g=>{if(g&&g.scene)TR103.mobAssets[key]=g;}).catch(()=>{}).finally(()=>TR103.mobLoading.delete(key));
    }
    return false;
  }
  const r=useModel(m,'tr103_'+key,()=>tr103BuildMob(asset,hTarget));
  place3(r,m.x,m.y);
  r.root.rotation.y=-m.face;
  if(r.mixer&&r.actions.idle){
    const k=m.dead?'dead':m.swing>0?'attack':m.moving?'move':'idle';
    if(k!==r.key&&r.actions[k]){
      const a=r.mixer.clipAction(r.actions[k]);
      if(r.a&&r.a!==a)r.a.fadeOut(.14);
      a.reset().setLoop(k==='dead'?THREE.LoopOnce:THREE.LoopRepeat,k==='dead'?1:Infinity);
      a.clampWhenFinished=k==='dead';
      a.fadeIn(.12).play();r.a=a;r.key=k;
    }
    r.mixer.update(Math.min(.065,FRAMEDT||.016));
  }
  r.root.scale.setScalar((m.elite?1.18:m.boss?1.15:1)*(1-dead*.55));
  return true;
}

// ---------------- 6. TRIUMPH2 SINIF YETENEK ANİMASYONLARI & ARCANE/PLECHITO SİLAHLARI ----------------
async function tr103LoadMotion(){
  if(TR103.motionLoaded||typeof OBA==='undefined'||!OBA.motion)return;
  TR103.motionLoaded=true;
  try{
    const a=await (await fetch('veri/oba/motion103.json?v=101050')).json();
    const stride=1+4*a.bones.length;
    for(const [cls,set] of Object.entries(a.clips||{})){
      for(const sx of ['m','f']){
        const k=cls+sx;
        if(!OBA.motion[k])continue;
        for(const [name,[duration,s]] of Object.entries(set)){
          const values=new Int16Array(b64buf(s));
          OBA.motion[k][name]={duration,values,stride,n:values.length/stride};
        }
      }
    }
  }catch(e){console.warn('motion103',e);}
}

function tr103RegisterGear(){
  if(typeof k97Role==='function'&&!k97Role._tr109){
    const oldK97R=k97Role;
    k97Role=function(n){if(n&&n.id==='anit')return 'elder';return oldK97R.apply(this,arguments);};
    k97Role._tr109=1;
  }
  if(typeof ITEMS!=='undefined'){
    if(!ITEMS.w_arcane_sword)ITEMS.w_arcane_sword={id:'w_arcane_sword',name:'Arkan Yıldız Kılıcı',type:'equip',slot:'weapon',sub:'sword',tier:8,lvl:45,uq:true,base:{atk:215,crit:8},price:18000};
    if(!ITEMS.w_arcane_big)ITEMS.w_arcane_big={id:'w_arcane_big',name:'Arkan Ejder Palası',type:'equip',slot:'weapon',sub:'big',tier:8,lvl:45,uq:true,base:{atk:255,crit:6},price:19500};
    if(!ITEMS.w_arcane_dagger)ITEMS.w_arcane_dagger={id:'w_arcane_dagger',name:'Arkan Gölge Hançeri',type:'equip',slot:'weapon',sub:'dagger',tier:8,lvl:45,uq:true,base:{atk:198,crit:12},price:18000};
    if(!ITEMS.w_arcane_fan)ITEMS.w_arcane_fan={id:'w_arcane_fan',name:'Arkan Gök Yelpazesi',type:'equip',slot:'weapon',sub:'fan',tier:8,lvl:45,uq:true,base:{atk:205,matk:120},price:18000};
  }
  if(typeof kitWeapon95==='function'){
    const oldW=kitWeapon95;
    kitWeapon95=function(sub,tier,id){
      const sid=String(id||'');
      if(window.WK119&&window.WK119.MAP&&window.WK119.MAP[sid]&&window.WK119.MAP[sid].pk&&PACK98[window.WK119.MAP[sid].pk])return window.WK119.MAP[sid].pk;
      if(sid.startsWith('u_fi_'))return oldW.apply(this,arguments);
      const kind=typeof kitKind95==='function'?kitKind95(sub):sub;
      if(sid.startsWith('w_arcane_')&&PACK98['w_arc_'+kind])return 'w_arc_'+kind;
      if((tier|0)>=7&&PACK98['w_arc_'+kind])return (P&&P.cls==='sura'&&kind==='sword'&&PACK98.w_arc_sura)?'w_arc_sura':'w_arc_'+kind;
      if((tier|0)===6&&PACK98['w_aa_'+kind])return 'w_aa_'+kind;
      return oldW.apply(this,arguments);
    };
  }
}

// ---------------- 7. SİHİRLİ & IŞIKLI YETENEK VURUŞ EFEKTLERİ (%100 HAVUZLU) ----------------
function tr103SigilTex(){
  if(TR103.sigilTex)return TR103.sigilTex;
  const S=256,c=document.createElement('canvas');c.width=c.height=S;
  const g=c.getContext('2d'),cx=S/2,cy=S/2;
  g.clearRect(0,0,S,S);
  const rg=g.createRadialGradient(cx,cy,8,cx,cy,124);
  rg.addColorStop(0,'rgba(255,255,255,.55)');rg.addColorStop(.45,'rgba(255,255,255,.22)');
  rg.addColorStop(.82,'rgba(255,255,255,.45)');rg.addColorStop(1,'rgba(255,255,255,0)');
  g.fillStyle=rg;g.fillRect(0,0,S,S);
  g.strokeStyle='rgba(255,255,255,.95)';g.lineWidth=3.5;
  for(const rad of [114,96,64,34]){g.beginPath();g.arc(cx,cy,rad,0,TAU);g.stroke();}
  g.lineWidth=2.5;
  for(let k=0;k<2;k++){
    g.beginPath();
    for(let i=0;i<=4;i++){const a=i*Math.PI/2+k*Math.PI/4;const x=cx+Math.cos(a)*95,y=cy+Math.sin(a)*95;if(i===0)g.moveTo(x,y);else g.lineTo(x,y);}
    g.stroke();
  }
  for(let i=0;i<16;i++){const a=i*TAU/16;g.beginPath();g.moveTo(cx+Math.cos(a)*96,cy+Math.sin(a)*96);g.lineTo(cx+Math.cos(a)*114,cy+Math.sin(a)*114);g.stroke();}
  const tx=new THREE.CanvasTexture(c);tx.needsUpdate=true;
  return TR103.sigilTex=tx;
}

function tr103BeamTex(){
  if(TR103.beamTex)return TR103.beamTex;
  const c=document.createElement('canvas');c.width=128;c.height=128;
  const g=c.getContext('2d');
  const lg=g.createLinearGradient(0,128,0,0);
  lg.addColorStop(0,'rgba(255,255,255,0)');lg.addColorStop(.2,'rgba(255,255,255,.9)');
  lg.addColorStop(.7,'rgba(255,255,255,.45)');lg.addColorStop(1,'rgba(255,255,255,0)');
  g.fillStyle=lg;g.fillRect(0,0,128,128);
  g.strokeStyle='rgba(255,255,255,.95)';g.lineWidth=6;
  for(let i=0;i<4;i++){g.beginPath();g.moveTo(i*32,128);g.lineTo(i*32+48,0);g.stroke();}
  const tx=new THREE.CanvasTexture(c);tx.wrapS=tx.wrapT=THREE.RepeatWrapping;tx.needsUpdate=true;
  return TR103.beamTex=tx;
}

function tr103VfxInit(){
  if(TR103.vfxReady||typeof SC==='undefined'||!SC)return;
  TR103.vfxReady=true;
  const stex=tr103SigilTex(),btex=tr103BeamTex();
  const sGeo=new THREE.PlaneGeometry(1,1);
  const bGeo=new THREE.CylinderGeometry(.95,1.25,1,24,1,true);
  const aGeo=TR103.arcGeo=new THREE.RingGeometry(.55,1,24,1,-Math.PI*.48,Math.PI*.96);
  const dGeo=new THREE.SphereGeometry(1,18,12,0,TAU,0,Math.PI*.5);
  for(let i=0;i<6;i++){const m=new THREE.Mesh(sGeo,new THREE.MeshBasicMaterial({map:stex,color:0xffffff,transparent:true,depthWrite:false,blending:THREE.AdditiveBlending,side:THREE.DoubleSide}));m.rotation.x=-Math.PI/2;m.renderOrder=8;m.visible=false;SC.add(m);TR103.sigilPool.push(m);}
  for(let i=0;i<6;i++){const m=new THREE.Mesh(bGeo,new THREE.MeshBasicMaterial({map:btex,color:0xffffff,transparent:true,depthWrite:false,blending:THREE.AdditiveBlending,side:THREE.DoubleSide}));m.renderOrder=8;m.visible=false;SC.add(m);TR103.beamPool.push(m);}
  for(let i=0;i<6;i++){const m=new THREE.Mesh(aGeo,new THREE.MeshBasicMaterial({color:0xffffff,transparent:true,depthWrite:false,blending:THREE.AdditiveBlending,side:THREE.DoubleSide}));m.rotation.x=-Math.PI/2;m.renderOrder=9;m.visible=false;SC.add(m);TR103.arcPool.push(m);}
  for(let i=0;i<4;i++){const m=new THREE.Mesh(dGeo,new THREE.MeshBasicMaterial({color:0xffffff,transparent:true,depthWrite:false,blending:THREE.AdditiveBlending,side:THREE.DoubleSide}));m.renderOrder=8;m.visible=false;SC.add(m);TR103.domePool.push(m);}
}

function tr103SpawnMagic(cls,sk){
  if(!P||CFG.quality==='dusuk'||!inPlay())return;
  tr103VfxInit();
  const pal={war:['#ffae38','#ff5522','#fff2b8'],nin:['#3ef2b0','#8c52ff','#d6fff0'],sura:['#b252ff','#ff4878','#ebd0ff'],sham:['#5ee2ff','#ffe066','#7bffb0']}[cls]||['#ffd26b','#ff7a33','#ffffff'];
  const c1=sk.col||pal[0],c2=pal[1];
  const x=P.x*U,z=P.y*U,y0=hW(P.x,P.y),f=P.face;
  const sg=TR103.sigilPool.pop();
  if(sg){sg.material.color.set(c1);sg.material.opacity=.92;sg.visible=true;const rad=Math.max(2.8,Math.min(6.2,(sk.r||95)*U*1.15));TR103.activeVfx.push({m:sg,pool:TR103.sigilPool,t:0,max:.95,upd(o,p){const s=rad*(.35+.65*(1-Math.pow(1-p,3)));sg.position.set(x,y0+.09,z);sg.scale.set(s,s,1);sg.rotation.z=p*2.6;sg.material.opacity=(1-p*p)*.92;}});}
  const bm=TR103.beamPool.pop();
  if(bm){bm.material.color.set(c2);bm.material.opacity=.85;bm.visible=true;const hMax=sk.type==='buff'||sk.type==='heal'?4.8:3.6;TR103.activeVfx.push({m:bm,pool:TR103.beamPool,t:0,max:.78,upd(o,p){const e=1-Math.pow(1-p,2),r2=.75+e*1.55,hh=hMax*(.4+e*.6);bm.position.set(x,y0+hh*.5,z);bm.scale.set(r2,hh,r2);bm.rotation.y=p*5.5;bm.material.opacity=(1-p)*.82;}});}
  const ar=TR103.arcPool.pop();
  if(ar){ar.material.color.set(pal[2]);ar.material.opacity=.95;ar.visible=true;const dist=Math.max(2.2,Math.min(5.8,(sk.r||90)*U));TR103.activeVfx.push({m:ar,pool:TR103.arcPool,t:0,max:.48,upd(o,p){const d=p*dist,s=1.2+p*2.6;ar.position.set(x+Math.cos(f)*d,y0+1.1,z+Math.sin(f)*d);ar.rotation.z=-f;ar.scale.set(s,s,1);ar.material.opacity=(1-p)*.95;}});}
  if(sk.type==='buff'||sk.type==='spin'||sk.type==='heal'||sk.type==='chain'){const dm=TR103.domePool.pop();if(dm){dm.material.color.set(c1);dm.material.opacity=.36;dm.visible=true;TR103.activeVfx.push({m:dm,pool:TR103.domePool,t:0,max:.65,upd(o,p){const r3=.6+p*4.4;dm.position.set(x,y0+.05,z);dm.scale.set(r3,r3*.75,r3);dm.material.opacity=(1-p)*(1-p)*.38;}});}}
  if(typeof fx2Sparks==='function')fx2Sparks(P.x,P.y,pal[2],20,5.8,1.1);
  if(typeof fx2Flash==='function')fx2Flash(P.x,P.y,c1,2.8,1.2);
}

function tr103TickVfx(dt){
  if(!TR103.activeVfx.length)return;
  for(let i=TR103.activeVfx.length-1;i>=0;i--){
    const o=TR103.activeVfx[i];o.t+=dt;const p=o.t/o.max;
    if(p>=1){o.m.visible=false;o.pool.push(o.m);TR103.activeVfx.splice(i,1);}
    else o.upd(o,p);
  }
}

// ---------------- BAĞLANTILAR (HOOKS) ----------------
tr103RegisterGear();

// Eski şehir çeşmesini kaldır (tam ortaya Ötüken Kadim Anıt Heykeli gelir)
if(typeof buildYonganFountain==='function'){buildYonganFountain=function(){return;};}

// Anıt NPC diyalog penceresini bağla (#b-npc!) + bağış butonlarını güvenli dinle + insan modelini gizle
if(typeof renderNpc==='function'){
  const oldRN=renderNpc;
  renderNpc=function(){
    if(typeof curNpc!=='undefined'&&curNpc&&curNpc.id==='anit'){
      $('#npcTitle').textContent=curNpc.name;
      const b=document.getElementById('b-npc')||document.querySelector('#p-npc .body');
      if(b){
        b.innerHTML=anitHtml();
        b.querySelectorAll('[data-anit-amt]').forEach(btn=>{
          btn.addEventListener('click',ev=>{
            ev.preventDefault();ev.stopPropagation();
            try{anitDonate(+btn.dataset.anitAmt);}catch(e){console.warn('anitDonate',e);}
          });
        });
      }
      return;
    }
    return oldRN.apply(this,arguments);
  };
}
// Anıt Bekçisi NPC'si gerçek Triumph2 Bilge (elder) 3B modeliyle görünür durur!
if(typeof k97Role==='function'){
  const oldK97R=k97Role;
  k97Role=function(n){if(n&&n.id==='anit')return 'elder';return oldK97R.apply(this,arguments);};
}
// Doğrudan 3B Anıt Heykeline veya Kaidesine tıklayınca da Anıt Bekçisi / Anıt Paneli seçilsin!
if(typeof pickAt==='function'){
  const oldPick109=pickAt;
  pickAt=function(sx,sy){
    const hit=oldPick109.apply(this,arguments);
    if(hit)return hit;
    try{
      if(typeof screenToWorld==='function'&&typeof NPCS!=='undefined'){
        const anit=NPCS.find(n=>n.id==='anit');
        if(anit){
          const [wx,wy]=screenToWorld(sx,sy);
          if(Math.hypot(wx-VCX*T,wy-(VCY-1.6)*T)<4.8*T||Math.hypot(wx-anit.x,wy-anit.y)<2.4*T){
            return {kind:'npc',o:anit};
          }
        }
      }
    }catch(e){}
    return hit;
  };
}
// Yükleme ekranında (oyuna girmeden önce!) anıt ve yapıları önceden yükle ki ilk kareden hazır görünsün
if(typeof buildWorldProps==='function'){
  const oldBWP107=buildWorldProps;
  buildWorldProps=function(){
    const res=oldBWP107.apply(this,arguments);
    try{
      if(!TR103.worldLoaded&&!TR103.worldLoading&&typeof DAG96!=='undefined')tr103LoadWorld();
      tr103LoadMotion();
    }catch(e){}
    return res;
  };
}

// Pazar eski tezgahlarını takip et
{
  const oldPzm=typeof pzStallMesh==='function'?pzStallMesh:null;
  if(oldPzm){
    pzStallMesh=function(){
      const m=oldPzm.apply(this,arguments);
      if(typeof PZR!=='undefined'){PZR._oldStalls=PZR._oldStalls||[];PZR._oldStalls.push(m);}
      return m;
    };
  }
}

// Yetenek kullanımında sihirli ışıklı efektleri tetikle
{
  const oldSk2=typeof sk2Fx==='function'?sk2Fx:null;
  if(oldSk2){
    sk2Fx=function(cls,sk){
      const r=oldSk2.apply(this,arguments);
      try{tr103SpawnMagic(cls,sk);}catch(e){}
      return r;
    };
  }
}

// Dünya, canavar, Triumph2 animasyon, başlangıç rehberi ve HD grafik güncelleyici
{
  let guideT=0;
  const oldLf=lfTick;
  lfTick=function(env){
    oldLf.apply(this,arguments);
    const dt=Math.min(.06,FRAMEDT||.016);
    tr103TickVfx(dt);
    if(state==='play'&&P){
      // Eski kayıtlarda oyuncu anıtın içinde kaldıysa anında önüne çıkar
      if(Math.hypot(P.x/T-VCX,P.y/T-(VCY-1.6))<3.1&&!P.dead){P.x=VCX*T;P.y=(VCY+3.8)*T;}
      // Anıta tıklanıp yürürken yakına gelince kaideye sürtmeden anında paneli aç!
      if(P.moveTo&&P.moveTo.npc&&P.moveTo.npc.id==='anit'){
        const an=P.moveTo.npc;
        if(Math.hypot(P.x-an.x,P.y-an.y)<4.2*T||Math.hypot(P.x-VCX*T,P.y-(VCY-1.6)*T)<5.4*T){
          P.moveTo=null;if(typeof openNpc==='function')openNpc(an);
        }
      }
      if(!TR103.worldLoaded&&!TR103.worldLoading&&typeof DAG96!=='undefined')tr103LoadWorld();
      if(!TR103._mobsStarted){
        TR103._mobsStarted=true;
        tr103LoadMobs();
        tr103LoadMotion();
        tr103VfxInit();
        setTimeout(tr103UpgradeGfx,1200);
      }
      guideT+=dt;
      if(guideT>=.6){
        guideT=0;
        try{tr103UpdateGuide();}catch(e){}
        const curZ=zoneW(P.x,P.y);
        if(typeof DGZ==='function'&&DGZ(curZ)&&typeof DG!=='undefined'){
          for(const dk in DG){if(DG[dk]&&DG[dk].z===curZ&&!TR103.dgBuilt.has(curZ))tr103BuildDungeon(DG[dk]);}
        }
      }
    }
  };
}
