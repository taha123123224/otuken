// ================= TR103 v10.104.0: Triumph2 Mega Entegrasyon (Düzenli, Çarpışmalı, Doğru Hizalı) =================
const TR103={
  worldLoaded:false,worldLoading:false,motionLoaded:false,
  mobAssets:{},mobLoading:new Set(),
  wingAssets:{},wingLoading:new Set(),
  vfxReady:false,sigilTex:null,beamTex:null,arcGeo:null,
  sigilPool:[],beamPool:[],arcPool:[],domePool:[],activeVfx:[]
};

// ---------------- 1. ÇARPIŞMALI YAPI & BÖLGE YERLEŞİMİ ----------------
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
    // Çevresindeki 5 karelik alanda yol, su, köprü, duvar veya zindan olmamalı!
    let ok=true;
    for(let dy=-clearance;dy<=clearance&&ok;dy+=1)for(let dx=-clearance;dx<=clearance;dx+=1){
      const tx=Math.floor(x+dx),tz=Math.floor(z+dy),ii=tz*MW+tx;
      if(solid[ii]||BRG[ii]||ground[ii]===1||ground[ii]===2||ground[ii]===3||ground[ii]===4){ok=false;break;}
      if(typeof DGZ==='function'&&DGZ(ZT[ii])){ok=false;break;}
    }
    if(!ok)continue;
    // Şehir surları, Büyük Pazar, kapılar, NPC'ler, evler, dağ geçitleri ve diğer dekorlardan uzak dur
    if(typeof WL!=='undefined'&&WL.rings&&WL.rings.some(r=>Math.hypot(r.x-x,r.y-z)<r.r+12))continue;
    if(typeof PZR!=='undefined'&&PZR.ok&&Math.hypot(PZR.x-x,PZR.y-z)<PZR.r+14)continue;
    if(typeof NPCS!=='undefined'&&NPCS.some(n=>Math.hypot(n.x/T-x,n.y/T-z)<10))continue;
    if(typeof houses!=='undefined'&&houses.some(h=>Math.hypot(h.x-x,h.y-z)<12))continue;
    if(typeof BOSS_AT!=='undefined'&&Object.values(BOSS_AT).some(b=>Math.hypot(b[0]-x,b[1]-z)<16))continue;
    if(typeof DAG96!=='undefined'&&DAG96.routes){
      let nearRoute=false;
      for(const rt of DAG96.routes){
        for(let s=0;s<=rt.L;s+=8){
          const [rx,rz]=rt.point(s);
          if(Math.hypot(rx-x,rz-z)<12){nearRoute=true;break;}
        }
        if(nearRoute)break;
      }
      if(nearRoute)continue;
    }
    if(placed.some(p=>Math.hypot(p[0]-x,p[1]-z)<16))continue;
    // Zemin eğimi düz olmalı (tepe/uçurum üstüne koyma)
    const h0=hAt(x,z);
    if(Math.abs(hAt(x+3,z)-h0)>.55||Math.abs(hAt(x-3,z)-h0)>.55||Math.abs(hAt(x,z+3)-h0)>.55||Math.abs(hAt(x,z-3)-h0)>.55)continue;
    placed.push([x,z]);
    return [x,z,Math.atan2(cx-x,cz-z)];
  }
  return null;
}

async function tr103LoadWorld(){
  if(TR103.worldLoaded||TR103.worldLoading||typeof PACK98==='undefined'||!SC)return;
  TR103.worldLoading=true;
  try{
    const keysA=['ikashop_stall','pshop1','pshop2','pshop3','pshop4','g_forge','g_work','g_altar','g_train','g_sym'];
    const keysB=['n_goldstatue','n_haetae','n_dragonst','n_flag_a','n_flag_b','n_flag_c','n_mailbox','z_lion','z_lantern','z_tent_e1','z_tent_war','z_devil_pil','z_house_a','z_house_c'];
    const low=CFG.quality==='dusuk';
    const want=low?['ikashop_stall','pshop1','pshop2','g_altar','n_flag_a']:keysA.concat(keysB);
    await Promise.allSettled(want.map(k=>PACK98[k]?obaGlb(k).then(g=>{if(g&&g.scene)worldAsset96(k,g.scene);}):null));
    CACHE98.delete('yapi103_a');CACHE98.delete('yapi103_b');

    // A) ŞEHİR MEYDANI MERKEZİ: Eski çeşme kaldırıldı -> Tam ortaya tek, şık ve çarpışmalı Lonca Sunağı / Anıtı!
    if(DAG96.assets.g_altar){
      tr103Place('g_altar',VCX,VCY-1.6,5.2,0,-.08,16,2.6);
      LIGHTSRC.push({x:VCX,y:hAt(VCX,VCY-1.6)+4.2,z:VCY-1.6,c:0xffc66e,i:1.8,night:1});
    }

    // B) BÜYÜK PAZAR: Ferah 2 halkalı düzen + doğru ölçekli Triumph2 tezgahları + kapı yanı bayrakları
    if(typeof PZR!=='undefined'&&PZR.ok){
      const cx=PZR.x,cy=PZR.y,r=PZR.r;
      const stallKeys=['ikashop_stall','pshop1','pshop2','pshop3','pshop4'].filter(k=>DAG96.assets[k]);
      if(stallKeys.length&&PZR.stalls){
        if(PZR._oldStalls)for(const m of PZR._oldStalls)m.visible=false;
        PZR.stalls.forEach((s,k)=>{
          const sk=stallKeys[k%stallKeys.length];
          tr103Place(sk,s.x,s.y,sk==='ikashop_stall'?2.35:2.05,-s.a+Math.PI,-.05,8,1.1);
        });
      }
      if(DAG96.assets.n_mailbox)tr103Place('n_mailbox',cx+3.6,cy+4.0,1.05,-.4,-.04,10,.6);
      const fKeys=['n_flag_a','n_flag_b','n_flag_c'].filter(k=>DAG96.assets[k]);
      if(fKeys.length&&PZR.gates){
        PZR.gates.forEach((ga,gi)=>{
          const fk=fKeys[(gi+BMAP)%fKeys.length];
          for(const sgn of [-1,1]){
            const ang=ga+sgn*(4.8/(r+.6));
            tr103Place(fk,cx+Math.cos(ang)*(r-1.6),cy+Math.sin(ang)*(r-1.6),1.25,-ga+Math.PI,-.06,10,.5);
          }
        });
      }
    }

    // C) ŞEHİR DIŞI & HARİTA ÇEVRESİ DEKORLARI (Şehir içine tek bir büyük dekor konmaz, tüm yollar %100 açık!)
    if(typeof WL!=='undefined'&&WL.rings&&WL.rings.length){
      const placed=[];
      const r0=WL.rings[0];
      const outerProps=[
        ['g_work',6.4,3.1],
        ['g_forge',5.2,2.5],
        ['g_train',6.6,3.1],
        ['n_goldstatue',2.8,1.4],
        ['n_dragonst',2.6,1.4],
        ['g_sym',1.7,.9],
        [BMAP<=2?'z_tent_e1':BMAP===3?'z_tent_war':'z_devil_pil',4.8,2.3],
        [BMAP===1?'z_house_a':BMAP===3?'z_house_c':'z_lion',5.0,2.4],
        ['z_lion',2.5,1.3],
        [BMAP<=3?'z_tent_e1':'z_devil_pil',4.6,2.2]
      ];
      outerProps.forEach(([k,w,brad],idx)=>{
        if(!DAG96.assets[k])return;
        const sp=tr103OuterSpot(r0.x,r0.y,r0.r+16,r0.r+56,120+idx*23,5,placed);
        if(sp)tr103Place(k,sp[0],sp[1],w,sp[2],-.1,16,brad);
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

// ---------------- 3. ANİMASYONLU 3B KANATLAR (TAM SIRT ORTASI) & ARCANE/PLECHITO SİLAHLARI ----------------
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
  obaGlb(id).then(g=>{if(g&&g.scene)TR103.wingAssets[id]=g;}).catch(()=>{}).finally(()=>TR103.wingLoading.delete(id));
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
    const dx=Math.max(.05,box.max.x-box.min.x),dy=Math.max(.05,box.max.y-box.min.y),dz=Math.max(.05,box.max.z-box.min.z);
    const span=Math.max(.2,dx,dy,dz);
    const ctr=box.getCenter(p);
    sc.position.sub(ctr);
    const s=1.42/span;
    const pivot=new THREE.Group();
    pivot.add(sc);
    pivot.scale.setScalar(s);
    // R.root yerel eksenleri: +X = ileri (yüz), -X = sırt (arka), ±Z = sol-sağ (kanat açıklığı), +Y = yukarı!
    // En geniş eksen mutlaka Z (sol-sağ), yükseklik Y (yukarı), kalınlık X (ön-arka) olacak şekilde hizala:
    if(dy<dx&&dy<dz){
      // Kanat yatay (Y kalınlık) geldiyse dik konuma getir
      pivot.rotation.z=Math.PI/2;
    }else if(dx>dz){
      // Kanat açıklığı X'teyse Z'ye (sol-sağ) çevir
      pivot.rotation.y=Math.PI/2;
    }
    grp.add(pivot);
    // Tam sırt arkasına (-X), kürek kemiği hizasına (+Y), sol-sağ tam ortaya (Z=0) sabitle!
    grp.position.set(-.28,1.28,0);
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
    R._wingGrp.position.set(-.28,(st&&st.mount)?1.34:1.28,0);
    if(R._wingMx)R._wingMx.update(Math.min(.06,dt||.016));
  }
}

// Triumph2 gerçek sınıf yetenek animasyonlarını (motion103.json) OBA.motion'a yükle
async function tr103LoadMotion(){
  if(TR103.motionLoaded||typeof OBA==='undefined'||!OBA.motion)return;
  TR103.motionLoaded=true;
  try{
    const a=await (await fetch('veri/oba/motion103.json?v=101040')).json();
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
  rg.addColorStop(0,'rgba(255,255,255,.55)');rg.addColorStop(.45,'rgba(255,255,255,.22)');
  rg.addColorStop(.82,'rgba(255,255,255,.45)');rg.addColorStop(1,'rgba(255,255,255,0)');
  g.fillStyle=rg;g.fillRect(0,0,S,S);
  g.strokeStyle='rgba(255,255,255,.95)';g.lineWidth=3.5;
  for(const rad of [114,96,64,34]){g.beginPath();g.arc(cx,cy,rad,0,TAU);g.stroke();}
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
    const m=new THREE.Mesh(dGeo,new THREE.MeshBasicMaterial({color:0xffffff,transparent:true,depthWrite:false,blending:THREE.AdditiveBlending,side:THREE.DoubleSide}));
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
  if(typeof fx2Sparks==='function')fx2Sparks(P.x,P.y,pal[2],20,5.8,1.1);
  if(typeof fx2Flash==='function')fx2Flash(P.x,P.y,c1,2.8,1.2);
}

function tr103TickVfx(dt){
  if(!TR103.activeVfx.length)return;
  for(let i=TR103.activeVfx.length-1;i>=0;i--){
    const o=TR103.activeVfx[i];
    o.t+=dt;const p=o.t/o.max;
    if(p>=1){o.m.visible=false;o.pool.push(o.m);TR103.activeVfx.splice(i,1);}
    else o.upd(o,p);
  }
}

// ---------------- BAĞLANTILAR (HOOKS) ----------------
tr103RegisterGear();
tr103HookCharUI();

// Eski şehir çeşmesini kaldır (yerine tam ortaya çarpışmalı Triumph2 Lonca Sunağı gelir)
if(typeof buildYonganFountain==='function'){
  buildYonganFountain=function(){return;};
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

// Animasyon döngüsüne kanat güncelleyici bağla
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

// Dünya, canavar ve Triumph2 yetenek animasyon paketlerini yükle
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
        tr103LoadMotion();
        tr103LoadWing(tr103WingId(P.cls,P.look));
        tr103VfxInit();
      }
    }
  };
}
