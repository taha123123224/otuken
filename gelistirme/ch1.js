
// ================= HERO v10: new character models — Quaternius Universal Base Characters + Modular Character Outfits (CC0) =================
// The hidden mixamo hero keeps doing all the work (procedural brain, mocap, skills, weapon grips, class gear). A second, visible body
// (stylised base character + class outfit + hair) follows it bone for bone every frame. At build time the hidden skeleton is reshaped to
// the visible body's proportions, so weapons and gear sit on the new hands and shoulders. Male and female bodies, hair style, hair and skin colour.
const HC={ready:false,busy:false,fail:false,src:{},tex:{}};
const HC_LOOK={
  war:{fit:'ranger',parts:['Body','Legs','Arms','Feet','Belt'],tex:'war',hair:{m:['buzzed','beard'],f:['buns']}},
  nin:{fit:'ranger',parts:['Body','Legs','Arms','Feet','Belt','Bracer','Hood','Pauldron'],tex:'nin',hair:{m:[],f:[]}},
  sura:{fit:'ranger',parts:['Body','Legs','Arms','Feet','Belt','Bracer'],tex:'sura',hair:{m:['simpleparted','long'],f:['long','simpleparted']}},
  sham:{fit:'peasant',parts:['Body','Legs','Arms','Feet'],tex:'sham',hair:{m:['simpleparted','long','beard'],f:['long','simpleparted']}}};
// selectable hair styles per body (index 0 = the class default above)
const HC_HAIRS={m:[null,['buzzed'],['buzzed','beard'],['simpleparted'],['simpleparted','beard'],['long','simpleparted'],['long','simpleparted','beard']],
  f:[null,['long','simpleparted'],['buns'],['buzzedfemale'],['simpleparted'],['long']]};
const HC_HAIRCOL=['#1a120c','#3b2416','#6b4423','#a8742e','#c9b48a','#8c8c90','#e4e0d8','#7a1f18'];
const HC_SKIN=[1,.93,.84,.74,.62];
const HC_FING=['thumb','index','middle','ring','pinky'],HC_FINGM=['Thumb','Index','Middle','Ring','Pinky'];
const HC_MAP=UAL_MAP.slice();for(const [s,P] of [['l','Left'],['r','Right']])for(let f=0;f<5;f++)for(let k=1;k<=3;k++)HC_MAP.push([`${HC_FING[f]}_0${k}_${s}`,`${P}Hand${HC_FINGM[f]}${k}`]);
function hcInit(){if(HC.ready||HC.busy||HC.fail||typeof HERO_C==='undefined'||typeof GLTFLoader==='undefined')return;HC.busy=true;let n=0;const done=()=>{if(++n===3){HC.ready=!HC.fail;HC.busy=false;}};
  for(const g of ['male','female'])try{new GLTFLoader().parse(b64buf(HERO_C[g]),'',G=>{HC.src[g]=G;done();},e=>{console.warn('hc load',e);HC.fail=true;done();});}catch(e){console.warn('hc',e);HC.fail=true;done();}
  const TL=new THREE.TextureLoader();let m=0;const ks=Object.keys(HERO_C.tex);
  for(const k of ks){const t=TL.load('data:image/jpeg;base64,'+HERO_C.tex[k],()=>{if(++m===ks.length)done();},undefined,()=>{HC.fail=true;if(++m===ks.length)done();});t.flipY=false;t.colorSpace=THREE.SRGBColorSpace;t.anisotropy=4;HC.tex[k]=t;}}
{const hi0=heroInit;heroInit=function(){hi0();hcInit();};}
{const um0=useModel;useModel=function(obj,sig,build){if(HC.ready&&CFG.heroes!==false)sig+='#c';return um0(obj,sig,build);};}
function hcPartOf(name){const n=name.toLowerCase();let m=/^(ranger|peasant)core/.exec(n);if(m)return {kind:'fit',fit:m[1],part:'Core'};m=/_(ranger|peasant)_(.+)$/.exec(n);
  if(m){const r=m[2];const part=/^body_belt/.test(r)?'Belt':/^body/.test(r)?'Body':/^arms_bracer/.test(r)?'Bracer':/^arms/.test(r)?'Arms':/^acc/.test(r)?'Pauldron':/^feet/.test(r)?'Feet':/^head_hood/.test(r)?'Hood':/^legs/.test(r)?'Legs':'?';return {kind:'fit',fit:m[1],part};}
  m=/^hair_([a-z]+?)(hair|plane|cylinder|cube)/.exec(n);if(m)return {kind:'hair',style:m[1]};if(/^head/.test(n))return {kind:'head'};return {kind:'?'};}
// look string "m.2.3.1" = body (m/f) . hair style . hair colour (-1 = class default) . skin tone
function hcLookStr(k){k=k||{};return (k.sex==='f'?'f':'m')+'.'+(k.hs|0)+'.'+(k.hc==null?-1:k.hc|0)+'.'+(k.tone|0);}
function hcParse(s){const a=String(s||'').split('.');const sex=a[0]==='f'?'f':'m';return {sex,hs:clamp(a[1]|0,0,HC_HAIRS[sex].length-1),hc:clamp(a[2]==null?-1:a[2]|0,-1,HC_HAIRCOL.length-1),tone:clamp(a[3]|0,0,HC_SKIN.length-1)};}
const HC_VILL={fit:'peasant',parts:['Body','Legs','Arms','Feet'],tex:'p1',hair:{m:['simpleparted'],f:['long','simpleparted']}};
const HC_GUARD={fit:'ranger',parts:['Body','Legs','Arms','Feet','Belt','Bracer','Pauldron'],tex:'r3',hair:{m:['buzzed','beard'],f:['buns']}};
function hcLook(o){const k=hcParse(o.lk);let L=HC_LOOK[o.cls]||HC_LOOK.war;
  if(o.vill){const h=o.vill;L=o.helm?HC_GUARD:Object.assign({},HC_VILL,{tex:h%2?'p2':'p1'});k.sex=h%3===1?'f':'m';k.hs=1+h%(HC_HAIRS[k.sex].length-1);k.hc=h%HC_HAIRCOL.length;k.tone=h%4;}
  const hs=k.hs?HC_HAIRS[k.sex][k.hs]:null;return {L,sx:k.sex,hair:o.cls==='nin'&&!o.vill?(k.hs?[]:[]):(hs||L.hair[k.sex]),hcol:k.hc>=0?HC_HAIRCOL[k.hc]:null,tone:HC_SKIN[k.tone]||1};}
const _cq=new THREE.Quaternion(),_cq2=new THREE.Quaternion(),_cv=new THREE.Vector3(),_cv2=new THREE.Vector3();
function hcAttach(R,o){const lk=hcLook(o),src=HC.src[lk.sx==='f'?'female':'male'];if(!src)return;
  const sc=SkeletonUtils.clone(src.scene),bones={},mats=[],skinned=[];
  // canonical skeleton = the head's armature; the loader renamed the other parts' bones (pelvis_1, Head_2 ...)
  let head=null;sc.traverse(k=>{if(!head&&k.isSkinnedMesh&&/^head/i.test(k.name))head=k;});for(const b of head.skeleton.bones)bones[b.name]=b;
  const canon=n=>bones[n]?n:bones[n.replace(/_\d+$/,'')]?n.replace(/_\d+$/,''):null;
  sc.traverse(k=>{if(!k.isSkinnedMesh)return;const nm=k.name+'|'+(k.parent?k.parent.name:'');const pi=hcPartOf(k.name);let vis=false;
    if(pi.kind==='head')vis=true;else if(pi.kind==='fit')vis=pi.fit===lk.L.fit&&(pi.part==='Core'||lk.L.parts.includes(pi.part));else if(pi.kind==='hair')vis=lk.hair.includes(pi.style);
    k.visible=vis;if(!vis)return;void nm;
    // one skeleton for every part
    const bs=k.skeleton.bones.map(b=>{const c=canon(b.name);return c?bones[c]:b;});k.bind(new THREE.Skeleton(bs,k.skeleton.boneInverses),k.bindMatrix);
    const m=k.material.clone();const mn=m.name||'';
    if(/Ranger|Peasant/.test(mn)&&HC.tex[lk.L.tex])m.map=HC.tex[lk.L.tex];
    if(/Hair/.test(mn))m.color.set(lk.hcol||o.hair||'#2a1c12');
    if(/Superhero|Regular/.test(mn)){const t=lk.tone,sk=new THREE.Color(o.skin||'#d6a27a'),base=new THREE.Color('#d6a27a');m.color.setRGB(t*clamp(.55+.45*sk.r/base.r,.6,1.2),t*clamp(.55+.45*sk.g/base.g,.6,1.2),t*clamp(.55+.45*sk.b/base.b,.6,1.2));}
    m.envMap=ENVMAP||null;m.envMapIntensity=.7;m.emissive=new THREE.Color(0);k.material=m;mats.push(m);
    k.castShadow=pi.kind==='fit'||/Superhero/i.test(mn)||pi.style==='long';k.receiveShadow=true;k.frustumCulled=false;skinned.push(k);});
  // drop the unused copies of the armature that came with each part file
  const keep=new Set(Object.values(bones));const dead=[];sc.traverse(k=>{if(k.isBone&&!keep.has(k)&&!keep.has(k.parent))dead.push(k);});for(const d of dead)if(d.parent)d.parent.remove(d);
  const holder=new THREE.Group();R.root.add(holder);holder.add(sc);
  // facing and size: line the T-poses up (shoulder line, head height)
  R.root.updateMatrixWorld(true);const b=R.bones,rl=x=>R.root.worldToLocal(x.getWorldPosition(new THREE.Vector3()));
  const hR=rl(b.RightArm).sub(rl(b.LeftArm)),uR=rl(bones.upperarm_r).sub(rl(bones.upperarm_l));
  holder.rotation.y=Math.atan2(hR.x,hR.z)-Math.atan2(uR.x,uR.z);
  R.root.updateMatrixWorld(true);const k=rl(b.Head).y/Math.max(.1,rl(bones.Head).y)*(lk.sx==='f'?.955:1)*(R.CL?R.CL.h:1)/(R.CL?R.CL.h:1);holder.scale.setScalar(k);
  R.root.updateMatrixWorld(true);const ph=rl(b.Hips),pu=rl(bones.pelvis);holder.position.set(ph.x-pu.x,0,ph.z-pu.z);R.root.updateMatrixWorld(true);
  // reshape the hidden skeleton to the visible body (weapons, grips and gear follow the new hands and shoulders)
  const hb=n=>n==='Hips'?b.Hips:(b[n]||R.inner.getObjectByName('mixamorig'+n));const hip0=b.Hips.position.clone();
  if(!/hcnosync/.test(location.search))for(const [u,h] of HC_MAP){const ub=bones[u],hh=hb(h);if(!ub||!hh)continue;ub.getWorldPosition(_cv);hh.parent.updateWorldMatrix(true,false);hh.position.copy(hh.parent.worldToLocal(_cv));hh.updateMatrixWorld(true);}
  const dHip=b.Hips.position.clone().sub(hip0);
  // locomotion clips re-seated on the new hip height
  const ck=lk.sx+(R.cls||'');HC.clips=HC.clips||{};if(!HC.clips[ck])HC.clips[ck]={};R.mixer.stopAllAction();
  for(const nm of ['Idle','Walk','Run']){let c=HC.clips[ck][nm];if(!c){c=HERO.clips[nm].clone();for(const t of c.tracks)if(/Hips\.position$/.test(t.name))for(let i=0;i<t.values.length;i+=3){t.values[i]+=dHip.x;t.values[i+1]+=dHip.y;t.values[i+2]+=dHip.z;}HC.clips[ck][nm]=c;}
    const a=R.mixer.clipAction(c);a.play();a.setEffectiveWeight(nm==='Idle'?1:0);R.act[nm]=a;}
  // hand rigs and mocap rest on the reshaped skeleton
  if(R.CL){for(const s of ['hR','hL'])if(R[s]&&R[s].grip)R[s].grip.removeFromParent();for(const s of ['hR','hL'])if(R[s])for(const j of R[s].J)j.b.quaternion.copy(j.q0);
    R.root.updateMatrixWorld(true);R.hR=handRig(R,1);R.hL=handRig(R,-1);try{ualHeroRest(R);}catch(e){}}
  // rest rotations of both skeletons in the hero root frame
  R.root.updateMatrixWorld(true);R.root.getWorldQuaternion(_cq2).invert();const pairs=[];
  for(const [u,h] of HC_MAP){const ub=bones[u],hh=hb(h);if(!ub||!hh)continue;const h0i=_cq2.clone().multiply(hh.getWorldQuaternion(new THREE.Quaternion())).invert(),u0=_cq2.clone().multiply(ub.getWorldQuaternion(new THREE.Quaternion()));pairs.push({u:ub,h:hh,h0i,u0});}
  R.body.visible=false;if(R.head)R.head.visible=false;
  R.hc={sc,holder,bones,pairs,mats,skinned,pel:bones.pelvis,sx:lk.sx,nb:pairs.filter(p=>!/_0\d_[lr]$/.test(p.u.name)).length};hcHead(R,o,lk);hcGear(R,o);}
// head-gear on the new head: helmet, sura horns, shaman feather band (built in head-bone space, sized to the new head)
function hcHead(R,o,lk){const H=R.hc.bones.Head;if(!H)return;const g=new THREE.Group();const ws=H.getWorldScale(new THREE.Vector3()).x;g.scale.setScalar(1/ws*(lk.sx==='f'?.94:1));
  R.root.updateMatrixWorld(true);g.quaternion.copy(H.getWorldQuaternion(new THREE.Quaternion()).invert().multiply(R.root.getWorldQuaternion(new THREE.Quaternion())).multiply(new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(0,1,0),R.hc.holder.rotation.y)));
  H.add(g);const top=.2;g.position.set(0,0,0);
  if(o.helm){const hc=o.helmCol||'#8d9095',hm=mat(hc,{metal:1});const cap=new THREE.Mesh(new THREE.SphereGeometry(.128,22,14,0,TAU,0,Math.PI*.55),hm);cap.position.set(0,top-.035,-.012);cap.scale.set(1,1.02,1.12);g.add(cap);
    const rim=new THREE.Mesh(new THREE.TorusGeometry(.128,.009,6,26),mat(shade(hc,-.3),{metal:1}));rim.rotation.x=Math.PI/2;rim.position.set(0,top-.03,-.012);rim.scale.set(1,1.12,1);g.add(rim);
    const nose=new THREE.Mesh(UBOX,hm);nose.scale.set(.012,.075,.012);nose.position.set(0,top-.06,.122);g.add(nose);
    if(o.helm>1)for(const s of [-1,1]){const c=new THREE.Mesh(UCONE,mat('#e3b75a',{metal:1}));c.scale.set(.02,.16,.02);c.position.set(s*.07,top+.07,-.02);c.rotation.z=-s*.35;g.add(c);}}
  else if(o.cls==='sura'){const hm=hmat('#2c2326',{r:.42});for(const s of [-1,1]){let par=new THREE.Group();par.position.set(s*.055,top+.0,.02);par.rotation.set(-.55,0,-s*.42);g.add(par);
      for(let k=0;k<4;k++){const r0=.018*(1-k*.22),r1=.018*(1-(k+1)*.22),L=.05;const seg=new THREE.Mesh(new THREE.CylinderGeometry(Math.max(.001,r1),r0,L,8),hm);seg.position.y=L/2;par.add(seg);const nx=new THREE.Group();nx.position.y=L;nx.rotation.x=-.42;par.add(nx);par=nx;}}}
  else if(o.cls==='sham'){const band=new THREE.Mesh(new THREE.TorusGeometry(.096,.008,6,28),hmat('#b8893a',{metal:1}));band.position.set(0,top-.01,-.006);band.rotation.x=Math.PI/2-.12;band.scale.set(1,1.1,1);g.add(band);
    const fW=hmat('#efe8dc',{ds:1,r:.7}),fT=hmat('#3a2a1e',{ds:1,r:.7}),fR=hmat('#b8452e',{ds:1,r:.7});
    for(let i=0;i<7;i++){const a=Math.PI+(i-3)*.34,fg=new THREE.Group();fg.position.set(Math.sin(a)*.09,top+.0,Math.cos(a)*.1-.006);fg.rotation.y=a;g.add(fg);
      const L=.13+.05*(1-Math.abs(i-3)/3);const f=new THREE.Mesh(USPH,i%3===1?fR:fW);f.scale.set(.013,L/2,.0035);f.position.y=L/2;fg.add(f);fg.rotateX(.55+Math.abs(i-3)*.07);
      const tp=new THREE.Mesh(USPH,fT);tp.scale.set(.01,L*.16,.004);tp.position.y=L*.9;fg.add(tp);}}
  g.traverse(k=>{if(k.isMesh)k.castShadow=true;});R.hc.headG=g;}
// class gear that would clash with the new outfits is hidden (the outfits bring their own bracers, boots, hoods)
const HC_GEAR_HIDE={nin:['wr','wl','cowl'],sham:['sleeve','slh'],war:[],sura:[]};
function hcGear(R,o){const hide=HC_GEAR_HIDE[o.cls]||[];if(!R._bf)return;const hideG=new Set(hide.map(k=>GG[k]).filter(Boolean));
  for(const f of Object.values(R._bf))f.traverse(k=>{if(k.isMesh&&hideG.has(k.geometry))k.visible=false;});
  if(R.hc.sx==='f')for(const f of Object.values(R._bf))f.scale.multiplyScalar(.93);}
// every frame: copy the hidden skeleton's pose onto the visible body
const _crq=new THREE.Quaternion(),_crqi=new THREE.Quaternion();
function hcPose(R){const H=R.hc;R.root.updateMatrixWorld(true);R.root.getWorldQuaternion(_crq);_crqi.copy(_crq).invert();
  R.bones.Hips.getWorldPosition(_cv);H.pel.parent.updateWorldMatrix(true,false);H.pel.position.copy(H.pel.parent.worldToLocal(_cv));
  const far=CAM3.position.distanceToSquared(R.root.position)>26*26,n=far?H.nb:H.pairs.length;
  for(let i=0;i<n;i++){const p=H.pairs[i];p.h.getWorldQuaternion(_cq);_cq.premultiply(_crqi).multiply(p.h0i).multiply(p.u0).premultiply(_crq);setWorldQ(p.u,_cq,1);}
  const hit=R.body.material.userData.u.uHit.value;if(hit!==H.hit){H.hit=hit;for(const m of H.mats)m.emissive.setRGB(hit*.55,hit*.14,hit*.08);}}
{const bh0=buildHero;buildHero=function(o){const R=bh0(o);if(HC.ready&&(o.pc&&R.CL||o.vill&&CFG.quality!=='dusuk')){try{hcAttach(R,o);if(/hcdbg/.test(location.search))window.__hcR=R;}catch(e){console.warn('hc attach',e);if(R.hc&&R.hc.holder)R.hc.holder.removeFromParent();R.hc=null;R.body.visible=true;if(R.head)R.head.visible=true;}}return R;};}
{const ah0=animHero;animHero=function(R,st,dt){ah0(R,st,dt);if(R.hc)hcPose(R);};}

// players (self and others) and villagers get the new bodies; monsters keep their own look
{const ap0=appearP;appearP=function(){const o=ap0();o.pc=1;o.lk=hcLookStr(P.look);return o;};}
{const ao0=appearO;appearO=function(x){const o=ao0(x);o.pc=1;o.lk=typeof x.lk==='string'?x.lk:'';return o;};}
{const bu0=buildHuman;buildHuman=function(o){if(o&&!o.cls&&!o.noBeard&&!o.monkey&&!o.ghost&&!o.crown&&!o.horns&&o.vill==null&&o.body){let h=0;for(const ch of String(o.body)+String(o.hair)+String(o.hs))h=(h*31+ch.charCodeAt(0))|0;o.vill=1+Math.abs(h)%97;}return bu0(o);};}
// ---- character creation: body, hair style, hair colour, skin tone
const CLK={sex:'m',hs:0,hc:-1,tone:0};
{const st=document.createElement('style');st.textContent=`
.clook{display:grid;gap:7px;margin:2px 0 4px}
.clook .lr{display:flex;align-items:center;gap:8px}
.clook .lb{width:62px;flex:none;color:var(--muted);font-size:12px;letter-spacing:.04em}
.clook .seg{display:flex;border:1px solid var(--rim2);border-radius:6px;overflow:hidden}
.clook .seg button{border:0;background:#05080b;color:var(--parch);font:600 13px var(--body);padding:6px 12px;cursor:pointer}
.clook .seg button.on{background:linear-gradient(180deg,#e7c27a,#b8873c);color:#21170a}
.clook .arw{display:flex;align-items:center;gap:6px;flex:1}
.clook .arw button{width:28px;height:28px;border-radius:6px;border:1px solid var(--rim2);background:#05080b;color:var(--parch);cursor:pointer;font:700 14px var(--body)}
.clook .arw span{flex:1;text-align:center;font-size:13px}
.clook .sw{display:flex;gap:5px;flex-wrap:wrap;flex:1;min-width:0}
.clook .sw button{width:20px;height:20px;border-radius:50%;border:2px solid #0008;cursor:pointer;padding:0;box-shadow:0 0 0 1px var(--rim2)}
.clook .sw button.on{box-shadow:0 0 0 2px var(--bronze-hi)}
.clook .sw button.def{background:conic-gradient(#1a120c,#a8742e,#e4e0d8,#7a1f18,#1a120c)}
@media (max-height:700px){.clook{gap:4px}.clook .seg button{padding:4px 10px}}`;document.head.appendChild(st);}
const HC_HAIRN={m:['Sınıfa göre','Kısa','Kısa · Sakallı','Yana tarama','Yana tarama · Sakallı','Uzun','Uzun · Sakallı'],f:['Sınıfa göre','Uzun','Topuz','Kısa','Yana tarama','Dalgalı uzun']};
const HC_SKINC=['#e6bf9d','#d6a27a','#b9845d','#8e5f3d','#5f3d26'];
function renderLook(){let el=document.getElementById('cLook');if(!el){el=document.createElement('div');el.id='cLook';el.className='clook';const bars=document.getElementById('cBars');bars.parentNode.insertBefore(el,bars.nextSibling);
    const h=document.createElement('div');h.className='h3';h.textContent='Görünüm';el.parentNode.insertBefore(h,el);
    el.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;e.stopPropagation();const d=b.dataset;
      if(d.sex){CLK.sex=d.sex;CLK.hs=0;}if(d.hs)CLK.hs=(CLK.hs+(+d.hs)+HC_HAIRS[CLK.sex].length)%HC_HAIRS[CLK.sex].length;if(d.hc!=null)CLK.hc=+d.hc;if(d.tone!=null)CLK.tone=+d.tone;try{AU.play('click');}catch(_){}renderLook();});}
  const hn=HC_HAIRN[CLK.sex][CLK.hs]||'';
  el.innerHTML=`<div class="lr"><span class="lb">Beden</span><div class="seg"><button data-sex="m" class="${CLK.sex==='m'?'on':''}">Erkek</button><button data-sex="f" class="${CLK.sex==='f'?'on':''}">Kadın</button></div></div>
    <div class="lr"><span class="lb">Saç</span><div class="arw"><button data-hs="-1" aria-label="Önceki saç">‹</button><span>${hn}</span><button data-hs="1" aria-label="Sonraki saç">›</button></div></div>
    <div class="lr"><span class="lb">Saç rengi</span><div class="sw"><button data-hc="-1" class="def ${CLK.hc<0?'on':''}" title="Sınıfa göre" aria-label="Sınıfa göre"></button>${HC_HAIRCOL.map((c,i)=>`<button data-hc="${i}" class="${CLK.hc===i?'on':''}" style="background:${c}" aria-label="Saç rengi ${i+1}"></button>`).join('')}</div></div>
    <div class="lr"><span class="lb">Ten</span><div class="sw">${HC_SKINC.map((c,i)=>`<button data-tone="${i}" class="${CLK.tone===i?'on':''}" style="background:${c}" aria-label="Ten rengi ${i+1}"></button>`).join('')}</div></div>`;
  el.hidden=!(HC.ready&&CFG.heroes!==false);if(el.previousSibling)el.previousSibling.hidden=el.hidden;}
{const uc0=updateCreate;updateCreate=function(){uc0();try{renderLook();}catch(e){console.warn(e);}};}
{const np0=newPlayer;newPlayer=function(n,c){np0(n,c);P.look=Object.assign({},CLK);};}
// ---- character creation stage: a soft key light from the camera side and a cool rim light behind the hero
const STAGE_L={key:null,rim:null};
{const r0=render;render=function(dt){const on=state==='create';
  if(on&&!STAGE_L.key){STAGE_L.key=new THREE.PointLight('#ffe2bf',0,9,2);STAGE_L.rim=new THREE.PointLight('#9fc4ff',0,7,2);SC.add(STAGE_L.key);SC.add(STAGE_L.rim);}
  if(STAGE_L.key){const k=STAGE_L.key,r=STAGE_L.rim;k.visible=r.visible=on;if(on){const y=hAt(VCX,VCY+1.6);_cv.set(VCX,y+1.1,VCY+1.6);_cv2.copy(CAM3.position).sub(_cv);_cv2.y=0;_cv2.normalize();
      k.position.copy(_cv).addScaledVector(_cv2,2.4);k.position.y+=.9;k.position.x+=_cv2.z*1.2;k.position.z-=_cv2.x*1.2;k.intensity=26;
      r.position.copy(_cv).addScaledVector(_cv2,-1.6);r.position.y+=1.1;r.intensity=18;}}
  return r0(dt);};}
