// ================= TR103 v10.103.0: Triumph2 Mega Entegrasyon =================
// 1) Yapı, Pazar & Bölge (ikashop, privateshop, guild, sandworks, npc statues, zone landmarks)
// 2) Bölgesel Canavarlar & Dünya Bossları (monster, monster2, season1, season2)
// 3) Animasyonlu 3B Kanatlar (item/wing) & Arcane/Plechito Silahları (item/weapon)
// 4) Sihirli & Işıklı Yetenek Vuruş Efektleri (%100 havuzlu, sıfır takılma)
const TR103={
  worldLoaded:false,worldLoading:false,
  mobAssets:{},mobLoading:new Set(),
  wingAssets:{},wingLoading:new Set(),
  vfxReady:false,sigilTex:null,beamTex:null,arcGeo:null,
  sigilPool:[],beamPool:[],arcPool:[],domePool:[],activeVfx:[]
};

// ---------------- 1. YAPI, PAZAR & BÖLGE YERLEŞİMİ ----------------
function tr103Place(key,x,z,width,yaw,yOff=0,regDist=12){
  const a=DAG96.assets[key];if(!a)return null;
  const g=dagPlace96(key,x,hAt(x,z)+yOff,z,width,yaw);
  if(g){
    if(typeof PROPS!=='undefined')PROPS.push(g);
    if(typeof pfRegGroup==='function')pfRegGroup(g,regDist);
  }
  return g;
}

function tr103SpotNear(cx,cz,rMin,rMax,seed,minNpc=4.5,minHouse=6.5,placed=[]){
  for(let t=0;t<90;t++){
    const a=((seed*1.618+t*.47)%1)*TAU;
    const rad=rMin+(rMax-rMin)*hash(seed+t*13,BMAP*31+7);
    const x=cx+Math.cos(a)*rad,z=cz+Math.sin(a)*rad;
    if(x<8||z<8||x>MW-8||z>MH-8)continue;
    const i=Math.floor(z)*MW+Math.floor(x);
    if(solid[i]||BRG[i]||ground[i]===3||ground[i]===4||ground[i]===1)continue;
    if(typeof k97Open==='function'&&!k97Open(x,z))continue;
    if(typeof NPCS!=='undefined'&&NPCS.some(n=>Math.hypot(n.x/T-x,n.y/T-z)<minNpc))continue;
    if(typeof houses!=='undefined'&&houses.some(h=>Math.hypot(h.x-x,h.y-z)<minHouse))continue;
    if(typeof WL!=='undefined'&&WL.gates&&WL.gates.some(g=>Math.hypot((g.x||0)-x,(g.y||0)-z)<7))continue;
    if(placed.some(p=>Math.hypot(p[0]-x,p[1]-z)<6.5))continue;
    placed.push([x,z]);
    return [x,z,Math.atan2(cx-x,cz-z)];
  }
  return null;
}

async function tr103LoadWorld(){
  if(TR103.worldLoaded||TR103.worldLoading||typeof PACK98==='undefined'||!SC)return;
  TR103.worldLoading=true;
  try{
    const keysA=['ikashop_stall','ikashop_auc','pshop1','pshop2','pshop3','pshop4','g_forge','g_work','g_altar','g_train','g_sym','sand_deco'];
    const keysB=['n_goldstatue','n_haetae','n_dragonst','n_flag_a','n_flag_b','n_flag_c','n_mailbox','z_lion','z_lantern','z_tent_e1','z_tent_war','z_devil_pil','z_house_a','z_house_c'];
    const low=CFG.quality==='dusuk';
    const want=low?['ikashop_stall','pshop1','pshop2','g_altar','n_goldstatue','n_flag_a','z_lion']:keysA.concat(keysB);
    await Promise.allSettled(want.map(k=>PACK98[k]?obaGlb(k).then(g=>{if(g&&g.scene)worldAsset96(k,g.scene);}):null));
    CACHE98.delete('yapi103_a');CACHE98.delete('yapi103_b');

    // A) BÜYÜK PAZAR: ikashop + privateshop_1..4 tezgahları + heykeller + bayraklar + posta kutusu
    if(typeof PZR!=='undefined'&&PZR.ok){
      const cx=PZR.x,cy=PZR.y,r=PZR.r;
      const stallKeys=['ikashop_stall','pshop1','pshop2','pshop3','pshop4'].filter(k=>DAG96.assets[k]);
      if(stallKeys.length&&PZR.stalls){
        // Mevcut ahşap tezgahları gerçek Triumph2 pazar tezgahlarıyla değiştir
        if(PZR._oldStalls)for(const m of PZR._oldStalls)m.visible=false;
        PZR.stalls.forEach((s,k)=>{
          const sk=stallKeys[k%stallKeys.length];
          tr103Place(sk,s.x,s.y,sk==='ikashop_stall'?2.9:2.5,-s.a+Math.PI,-.05,8);
        });
      }
      // Merkez köşk çevresine müzayede süsü, altın heykel, Haetae muhafızları ve posta kutusu
      if(DAG96.assets.ikashop_auc)tr103Place('ikashop_auc',cx,cy+4.9,1.8,0,-.04,10);
      if(DAG96.assets.n_mailbox)tr103Place('n_mailbox',cx+2.4,cy+4.2,1.15,-.4,-.04,10);
      for(const sgn of [-1,1]){
        if(DAG96.assets.n_haetae)tr103Place('n_haetae',cx+sgn*4.6,cy+4.6,1.9,sgn>0?-.4:.4,-.05,10);
      }
      // 4 kapının iki yanına imparatorluk bayrakları (kapı geçidini asla kapatmaz)
      const fKeys=['n_flag_a','n_flag_b','n_flag_c'].filter(k=>DAG96.assets[k]);
      if(fKeys.length&&PZR.gates){
        PZR.gates.forEach((ga,gi)=>{
          const fk=fKeys[(gi+BMAP)%fKeys.length];
          for(const sgn of [-1,1]){
            const ang=ga+sgn*(4.6/(r+.6));
            tr103Place(fk,cx+Math.cos(ang)*(r-1.8),cy+Math.sin(ang)*(r-1.8),1.3,-ga+Math.PI,-.06,10);
          }
        });
      }
    }

    // B) ŞEHİR MEYDANI & LONCA YAPILARI (WL.rings)
    if(typeof WL!=='undefined'&&WL.rings&&WL.rings.length){
      const placed=[];
      const r0=WL.rings[0];
      const guildSet=[
        ['g_forge',5.4],['g_work',6.4],['g_altar',5.2],['g_train',6.8],
        ['n_goldstatue',2.8],['n_dragonst',2.4],['g_sym',1.7],['sand_deco',2.8]
      ];
      guildSet.forEach(([k,w],idx)=>{
        if(!DAG96.assets[k])return;
        const sp=tr103SpotNear(r0.x,r0.y,Math.max(9,r0.r*.42),Math.max(15,r0.r*.82),100+idx*17,4.5,6.2,placed);
        if(sp)tr103Place(k,sp[0],sp[1],w,sp[2],-.08,14);
      });
      // Kapı girişlerine taş fenerler ve imparatorluk bayrakları
      if(WL.gates&&DAG96.assets.z_lantern){
        WL.gates.forEach((g,gi)=>{
          if(!g.big)return;
          const ang=g.a||0,rad=r0.r-2.2;
          for(const sgn of [-1,1]){
            const a2=ang+sgn*(4.2/Math.max(10,r0.r));
            const lx=r0.x+Math.cos(a2)*rad,lz=r0.y+Math.sin(a2)*rad;
            tr103Place('z_lantern',lx,lz,1.25,-ang,-.05,10);
            if(gi<2)LIGHTSRC.push({x:lx,y:hAt(lx,lz)+2.4,z:lz,c:0xffb258,i:1.25,night:1});
          }
        });
      }
      // İkinci kasaba / köy halkalarına bölgesel yapılar ve lonca sembolü
      for(let ri=1;ri<WL.rings.length;ri++){
        const rr=WL.rings[ri];
        const k1=BMAP===1?'z_house_a':BMAP===3?'z_house_c':BMAP===4?'g_altar':'g_forge';
        if(DAG96.assets[k1]){
          const sp=tr103SpotNear(rr.x,rr.y,Math.max(7,rr.r*.45),Math.max(12,rr.r*.8),300+ri*29,4.5,6,placed);
          if(sp)tr103Place(k1,sp[0],sp[1],5.2,sp[2],-.08,14);
        }
        if(DAG96.assets.n_flag_b){
          const sp=tr103SpotNear(rr.x,rr.y,6,11,420+ri*19,4,5,placed);
          if(sp)tr103Place('n_flag_b',sp[0],sp[1],1.3,sp[2],-.06,12);
        }
      }
    }

    // C) BÖLGESEL GEÇİT & ÇEVRE YAPILARI (BMAP 1..5)
    if(typeof DAG96!=='undefined'&&DAG96.routes){
      const campKey=BMAP<=2?'z_tent_e1':BMAP===3?'z_tent_war':BMAP>=4?'z_devil_pil':'z_tent_e1';
      DAG96.routes.forEach((rt,idx)=>{
        if(DAG96.assets.z_lion){
          const [px,pz]=rt.point(11);
          for(const sgn of [-1,1]){
            const lx=px-sgn*rt.dz*4.8,lz=pz+sgn*rt.dx*4.8;
            if(!BRG[(lz|0)*MW+(lx|0)]&&ground[(lz|0)*MW+(lx|0)]!==3)
              tr103Place('z_lion',lx,lz,2.3,Math.atan2(rt.dx,rt.dz)+sgn*Math.PI/2,-.12,12);
          }
        }
        if(DAG96.assets[campKey]){
          const [cx,cz]=rt.point(rt.L*.45,rt.side*11);
          const ii=(cz|0)*MW+(cx|0);
          if(cx>10&&cz>10&&cx<MW-10&&cz<MH-10&&!solid[ii]&&!BRG[ii]&&ground[ii]!==3&&ground[ii]!==4){
            tr103Place(campKey,cx,cz,campKey==='z_devil_pil'?3.2:4.6,idx*1.1,-.1,14);
          }
        }
      });
    }
    TR103.worldLoaded=true;
  }catch(e){console.warn('tr103World',e);}finally{TR103.worldLoading=false;}
}

// ---------------- 2. BÖLGESEL CANAVARLAR & DÜNYA BOSSLARI ----------------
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
    obaGlb(k).then(g=>{
      if(g&&g.scene)TR103.mobAssets[k]=g;
    }).catch(()=>{}).finally(()=>TR103.mobLoading.delete(k));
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
  if(typeof DGZ==='function'&&DGZ(zoneW(m.x,m.y)))return false; // Zindanlar 100/101 sisteminde kalır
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

// ---------------- 3. ANİMASYONLU 3B KANATLAR & ARCANE/PLECHITO SİLAHLARI ----------------
const TR103_WINGS=[
  {id:'wing_dragon',name:'Ejderha Krallığı',col:'#ffae42'},
  {id:'wing_frost', name:'Buzul Kristal',   col:'#7ae6ff'},
  {id:'wing_dark',  name:'Kara Tarikat',    col:'#b97aff'},
  {id:'wing_forest',name:'Orman Ruhu',      col:'#62f09c'},
  {id:'wing_fox',   name:'Dokuz Kuyruk',    col:'#ff6b57'},
  {id:'wing_azola', name:'Gök Kubbe',       col:'#82c8ff'},
  {id:'none',       name:'Gizle',           col:'#999999'}
];
const TR103_DEF_WING={war:'wing_dragon',nin:'wing_dark',sura:'wing_fox',sham:'wing_azola'};

function tr103WingId(cls,lkObj){
  if(lkObj&&lkObj.wing)return lkObj.wing;
  if(P&&P.look&&P.look.wing)return P.look.wing;
  return TR103_DEF_WING[cls]||'wing_dragon';
}

function tr103LoadWing(id){
  if(!id||id==='none'||TR103.wingAssets[id]||TR103.wingLoading.has(id)||typeof PACK98==='undefined'||!PACK98[id])return;
  TR103.wingLoading.add(id);
  obaGlb(id).then(g=>{
    if(g&&g.scene)TR103.wingAssets[id]=g;
  }).catch(()=>{}).finally(()=>TR103.wingLoading.delete(id));
}

function tr103SyncWing(R,st,dt){
  if(!R||!R.root||!R.hero)return;
  const isMe=(typeof P!=='undefined'&&P&&R===LIVE.get(P));
  const wid=isMe?tr103WingId(P.cls,P.look):(st&&st.wing)||TR103_DEF_WING[R.cls]||'none';
  if(wid==='none'||(st&&st.dead)){
    if(R._wingGrp)R._wingGrp.visible=false;
    return;
  }
  if(!TR103.wingAssets[wid]){tr103LoadWing(wid);return;}
  if(R._wingId!==wid){
    if(R._wingGrp&&R._wingGrp.parent)R._wingGrp.parent.remove(R._wingGrp);
    R._wingGrp=null;R._wingMx=null;R._wingId=wid;
    const asset=TR103.wingAssets[wid];
    const grp=new THREE.Group();grp.name='TR103Wing';
    const sc=SkeletonUtils.clone(asset.scene);
    sc.updateMatrixWorld(true);
    const box=new THREE.Box3(),p=new THREE.Vector3();
    sc.traverse(o=>{
      if(!o.isMesh)return;
      o.castShadow=false;o.receiveShadow=false;o.frustumCulled=false;
      if(o.material){
        o.material=o.material.clone();
        o.material.side=THREE.DoubleSide;
        if(o.material.emissive&&o.material.emissiveIntensity===0){o.material.emissive.setHex(0x181410);o.material.emissiveIntensity=.35;}
      }
      if(o.skeleton)o.skeleton.update();
      const pos=o.geometry&&o.geometry.attributes&&o.geometry.attributes.position;
      if(pos){
        const step=Math.max(1,Math.floor(pos.count/100));
        for(let i=0;i<pos.count;i+=step){
          if(o.isSkinnedMesh&&o.getVertexPosition)o.getVertexPosition(i,p);
          else p.fromBufferAttribute(pos,i);
          box.expandByPoint(p.applyMatrix4(o.matrixWorld));
        }
      }
    });
    const dx=Math.max(.1,box.max.x-box.min.x),dy=Math.max(.1,box.max.y-box.min.y),dz=Math.max(.1,box.max.z-box.min.z);
    const span=Math.max(.2,dx,dy,dz);
    const ctr=box.getCenter(p);
    sc.position.sub(ctr);
    const s=1.55/span;
    const pivot=new THREE.Group();
    pivot.add(sc);
    pivot.scale.setScalar(s);
    // Kanat açıklığını her zaman yatay (sol-sağ X ekseni) hizala ve karakterin tam sırt ortasına yerleştir
    if(dz>dx)pivot.rotation.y=Math.PI/2;
    grp.add(pivot);
    grp.position.set(0,1.24,-.20);
    R.root.add(grp);
    R._wingGrp=grp;
    if(asset.animations&&asset.animations.length){
      const mx=new THREE.AnimationMixer(sc);
      const act=mx.clipAction(asset.animations[0]);
      act.timeScale=.85;act.play();
      R._wingMx=mx;
    }
  }
  if(R._wingGrp){
    R._wingGrp.visible=true;
    if(R._wingMx)R._wingMx.update(Math.min(.06,dt||.016));
    else R._wingGrp.rotation.x=Math.sin(performance.now()*.003)*.06;
  }
}

// Arcane & Plechito silahlarını KIT95 silah sistemine ve eşya kataloğuna ekle
function tr103RegisterGear(){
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
      const kind=typeof kitKind95==='function'?kitKind95(sub):sub;
      if(sid.startsWith('w_arcane_')&&PACK98['w_arc_'+kind])return 'w_arc_'+kind;
      if((tier|0)>=7&&PACK98['w_arc_'+kind])return (P&&P.cls==='sura'&&kind==='sword'&&PACK98.w_arc_sura)?'w_arc_sura':'w_arc_'+kind;
      if((tier|0)===6&&PACK98['w_aa_'+kind])return 'w_aa_'+kind;
      return oldW.apply(this,arguments);
    };
  }
}

// Karakter paneline 1 tıkla Kanat Seçici ekle
function tr103HookCharUI(){
  if(typeof renderChar!=='function')return;
  const oldRC=renderChar;
  renderChar=function(){
    const out=oldRC.apply(this,arguments);
    try{
      const el=document.getElementById('p-char');
      const body=el&&(el.querySelector('.pb')||el);
      if(body&&P&&!body.querySelector('.tr103-wings')){
        if(!P.look)P.look={};
        const cur=tr103WingId(P.cls,P.look);
        const box=document.createElement('div');
        box.className='tr103-wings';
        box.style.cssText='margin-top:10px;padding:8px 10px;border:1px solid #6b5134;border-radius:6px;background:linear-gradient(180deg,#241a12,#140e0a);';
        box.innerHTML='<div style="font:700 12px Cinzel,serif;color:#ffe2a0;letter-spacing:.04em;margin-bottom:6px">✦ KANAT GÖRÜNÜMÜ</div>'
          +'<div style="display:flex;flex-wrap:wrap;gap:5px">'+TR103_WINGS.map(w=>
            `<button type="button" data-wing103="${w.id}" style="padding:4px 8px;border-radius:4px;font:600 11px Alegreya Sans,sans-serif;cursor:pointer;border:1px solid ${cur===w.id?'#ffd97a':'#5a442c'};background:${cur===w.id?'linear-gradient(180deg,#4d361d,#2b1c0e)':'#1c140e'};color:${cur===w.id?'#fff3c8':w.col}">${w.name}</button>`
          ).join('')+'</div>';
        box.addEventListener('click',e=>{
          const b=e.target.closest('[data-wing103]');if(!b||!P)return;
          const wid=b.dataset.wing103;
          P.look=P.look||{};P.look.wing=wid;
          tr103LoadWing(wid);
          try{save();}catch(_){}
          renderChar();
        });
        body.appendChild(box);
      }
    }catch(e){}
    return out;
  };
}

// ---------------- 4. SİHİRLİ & IŞIKLI YETENEK VURUŞ EFEKTLERİ (%100 HAVUZLU) ----------------
function tr103SigilTex(){
  if(TR103.sigilTex)return TR103.sigilTex;
  const S=256,c=document.createElement('canvas');c.width=c.height=S;
  const g=c.getContext('2d'),cx=S/2,cy=S/2;
  g.clearRect(0,0,S,S);
  const rg=g.createRadialGradient(cx,cy,8,cx,cy,124);
  rg.addColorStop(0,'rgba(255,255,255,.55)');
  rg.addColorStop(.45,'rgba(255,255,255,.22)');
  rg.addColorStop(.82,'rgba(255,255,255,.45)');
  rg.addColorStop(1,'rgba(255,255,255,0)');
  g.fillStyle=rg;g.fillRect(0,0,S,S);
  g.strokeStyle='rgba(255,255,255,.95)';g.lineWidth=3.5;
  for(const rad of [114,96,64,34]){g.beginPath();g.arc(cx,cy,rad,0,TAU);g.stroke();}
  // 8 köşeli büyülü yıldız & rün çizgileri
  g.lineWidth=2.5;
  for(let k=0;k<2;k++){
    g.beginPath();
    for(let i=0;i<=4;i++){
      const a=i*Math.PI/2+k*Math.PI/4;
      const x=cx+Math.cos(a)*95,y=cy+Math.sin(a)*95;
      if(i===0)g.moveTo(x,y);else g.lineTo(x,y);
    }
    g.stroke();
  }
  for(let i=0;i<16;i++){
    const a=i*TAU/16;
    g.beginPath();g.moveTo(cx+Math.cos(a)*96,cy+Math.sin(a)*96);g.lineTo(cx+Math.cos(a)*114,cy+Math.sin(a)*114);g.stroke();
  }
  const tx=new THREE.CanvasTexture(c);tx.needsUpdate=true;
  return TR103.sigilTex=tx;
}

function tr103BeamTex(){
  if(TR103.beamTex)return TR103.beamTex;
  const c=document.createElement('canvas');c.width=128;c.height=128;
  const g=c.getContext('2d');
  const lg=g.createLinearGradient(0,128,0,0);
  lg.addColorStop(0,'rgba(255,255,255,0)');
  lg.addColorStop(.2,'rgba(255,255,255,.9)');
  lg.addColorStop(.7,'rgba(255,255,255,.45)');
  lg.addColorStop(1,'rgba(255,255,255,0)');
  g.fillStyle=lg;g.fillRect(0,0,128,128);
  // Sarmal parlak ışık şeritleri
  g.strokeStyle='rgba(255,255,255,.95)';g.lineWidth=6;
  for(let i=0;i<4;i++){
    g.beginPath();g.moveTo(i*32,128);g.lineTo(i*32+48,0);g.stroke();
  }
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
  for(let i=0;i<6;i++){
    const m=new THREE.Mesh(sGeo,new THREE.MeshBasicMaterial({map:stex,color:0xffffff,transparent:true,depthWrite:false,blending:THREE.AdditiveBlending,side:THREE.DoubleSide}));
    m.rotation.x=-Math.PI/2;m.renderOrder=8;m.visible=false;SC.add(m);TR103.sigilPool.push(m);
  }
  for(let i=0;i<6;i++){
    const m=new THREE.Mesh(bGeo,new THREE.MeshBasicMaterial({map:btex,color:0xffffff,transparent:true,depthWrite:false,blending:THREE.AdditiveBlending,side:THREE.DoubleSide}));
    m.renderOrder=8;m.visible=false;SC.add(m);TR103.beamPool.push(m);
  }
  for(let i=0;i<6;i++){
    const m=new THREE.Mesh(aGeo,new THREE.MeshBasicMaterial({color:0xffffff,transparent:true,depthWrite:false,blending:THREE.AdditiveBlending,side:THREE.DoubleSide}));
    m.rotation.x=-Math.PI/2;m.renderOrder=9;m.visible=false;SC.add(m);TR103.arcPool.push(m);
  }
  for(let i=0;i<4;i++){
    const m=new THREE.Mesh(dGeo,new THREE.MeshBasicMaterial({color:0xffffff,transparent:true,depthWrite:false,blending:THREE.AdditiveBlending,side:THREE.DoubleSide,wireframe:false}));
    m.renderOrder=8;m.visible=false;SC.add(m);TR103.domePool.push(m);
  }
}

function tr103SpawnMagic(cls,sk){
  if(!P||CFG.quality==='dusuk'||!inPlay())return;
  tr103VfxInit();
  const pal={
    war:['#ffae38','#ff5522','#fff2b8'],
    nin:['#3ef2b0','#8c52ff','#d6fff0'],
    sura:['#b252ff','#ff4878','#ebd0ff'],
    sham:['#5ee2ff','#ffe066','#7bffb0']
  }[cls]||['#ffd26b','#ff7a33','#ffffff'];
  const c1=sk.col||pal[0],c2=pal[1];
  const x=P.x*U,z=P.y*U,y0=hW(P.x,P.y),f=P.face;

  // 1) Dönen Sihirli Yer Rün Mandalı
  const sg=TR103.sigilPool.pop();
  if(sg){
    sg.material.color.set(c1);sg.material.opacity=.92;sg.visible=true;
    const rad=Math.max(2.8,Math.min(6.2,(sk.r||95)*U*1.15));
    TR103.activeVfx.push({m:sg,pool:TR103.sigilPool,t:0,max:.95,upd(o,p){
      const s=rad*(.35+.65*(1-Math.pow(1-p,3)));
      sg.position.set(x,y0+.09,z);sg.scale.set(s,s,1);sg.rotation.z=p*2.6;
      sg.material.opacity=(1-p*p)*.92;
    }});
  }
  // 2) Yükselen Sarmal Işık Sütunu (Helix Vortex)
  const bm=TR103.beamPool.pop();
  if(bm){
    bm.material.color.set(c2);bm.material.opacity=.85;bm.visible=true;
    const hMax=sk.type==='buff'||sk.type==='heal'?4.8:3.6;
    TR103.activeVfx.push({m:bm,pool:TR103.beamPool,t:0,max:.78,upd(o,p){
      const e=1-Math.pow(1-p,2),r2=.75+e*1.55,hh=hMax*(.4+e*.6);
      bm.position.set(x,y0+hh*.5,z);bm.scale.set(r2,hh,r2);bm.rotation.y=p*5.5;
      bm.material.opacity=(1-p)*.82;
    }});
  }
  // 3) İleri Fırlayan Parlayan Kılıç / Büyü Hilal Dalgası
  const ar=TR103.arcPool.pop();
  if(ar){
    ar.material.color.set(pal[2]);ar.material.opacity=.95;ar.visible=true;
    const dist=Math.max(2.2,Math.min(5.8,(sk.r||90)*U));
    TR103.activeVfx.push({m:ar,pool:TR103.arcPool,t:0,max:.48,upd(o,p){
      const d=p*dist,s=1.2+p*2.6;
      ar.position.set(x+Math.cos(f)*d,y0+1.1,z+Math.sin(f)*d);
      ar.rotation.z=-f;ar.scale.set(s,s,1);
      ar.material.opacity=(1-p)*.95;
    }});
  }
  // 4) Güçlendirme / Alan Büyüsünde Işıklı Enerji Kubbesi
  if(sk.type==='buff'||sk.type==='spin'||sk.type==='heal'||sk.type==='chain'){
    const dm=TR103.domePool.pop();
    if(dm){
      dm.material.color.set(c1);dm.material.opacity=.36;dm.visible=true;
      TR103.activeVfx.push({m:dm,pool:TR103.domePool,t:0,max:.65,upd(o,p){
        const r3=.6+p*4.4;
        dm.position.set(x,y0+.05,z);dm.scale.set(r3,r3*.75,r3);
        dm.material.opacity=(1-p)*(1-p)*.38;
      }});
    }
  }
  // 5) Mevcut havuzlu FX2 kıvılcım + ışık patlamasıyla birleştir
  if(typeof fx2Sparks==='function')fx2Sparks(P.x,P.y,pal[2],20,5.8,1.1);
  if(typeof fx2Flash==='function')fx2Flash(P.x,P.y,c1,2.8,1.2);
}

function tr103TickVfx(dt){
  if(!TR103.activeVfx.length)return;
  for(let i=TR103.activeVfx.length-1;i>=0;i--){
    const o=TR103.activeVfx[i];
    o.t+=dt;const p=o.t/o.max;
    if(p>=1){
      o.m.visible=false;o.pool.push(o.m);TR103.activeVfx.splice(i,1);
    }else o.upd(o,p);
  }
}

// ---------------- BAĞLANTILAR (HOOKS) ----------------
tr103RegisterGear();
tr103HookCharUI();

// Pazar tezgahlarını takip et ki Triumph2 tezgahları gelince eskileri gizleyelim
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

// Animasyon döngüsüne kanat & sihirli efekt güncelleyici bağla
{
  const oldAH=animHuman;
  animHuman=function(R,st,dt){
    const r=oldAH.apply(this,arguments);
    try{tr103SyncWing(R,st,dt);}catch(e){}
    return r;
  };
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

// Dünya ve canavar paketlerini oyuna girince arka planda yükle + efektleri güncelle
{
  const oldLf=lfTick;
  lfTick=function(env){
    oldLf.apply(this,arguments);
    const dt=Math.min(.06,FRAMEDT||.016);
    tr103TickVfx(dt);
    if(state==='play'&&P){
      if(!TR103.worldLoaded&&!TR103.worldLoading&&typeof DAG96!=='undefined')tr103LoadWorld();
      if(!TR103._mobsStarted){
        TR103._mobsStarted=true;
        tr103LoadMobs();
        tr103LoadWing(tr103WingId(P.cls,P.look));
        tr103VfxInit();
      }
    }
  };
}
