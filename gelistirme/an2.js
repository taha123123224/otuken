// ================= AN2 v10.22: canlı karakterler =================
// • Binici eyere gerçekten oturur: kalça eyerin üstüne, uyluklar atın gövdesini sarar, dizler yanda, ayaklar üzengide.
// • Atlıyken (durur ya da koşarken) kılıç hafif yukarıda, öne doğru tutulur; sol el dizgindedir. Savaşçının pelerini yok.
// • Boşta bekleyen kahraman kendi kendine hareket eder (etrafa bakma, kılıç duruşu, kol kavuşturma, büyü hazırlığı).
// • Şehir NPC'leri işine göre yaşar: demirci örsünde demir döver (yanına gelince durup sana döner), balıkçı olta bekler,
//   muhafız nöbet duruşunda, tüccar kollarını kavuşturur ya da çevreye bakar, seyis tımar eder, ışınlayıcı büyü yapar.
// • Lobi ve karakter oluşturma: her sınıfa uygun düzgün gösteri hareketleri; "Oyuna Gir"de karakter güçlü bir vuruş yapar.
if(typeof CLS!=='undefined'&&CLS.war)delete CLS.war.cape;
const _a2v=new THREE.Vector3(),_a2v2=new THREE.Vector3(),_a2q=new THREE.Quaternion(),_a2q2=new THREE.Quaternion(),_a2Y=new THREE.Vector3(0,1,0);
const A2={seatDy:0,seatDx:0};const _a2d=new THREE.Vector3(),_a2q3=new THREE.Quaternion(),_a2X=new THREE.Vector3(1,0,0),_a2o=new THREE.Vector3();
const A2_MELEE={sword:1,big:1,saber:1,axe:1,gaxe:1,dagger:1,gdag:1,spear:1,blade:1,mace:1};
// kök uzayında (x ileri, y yukarı) bir yönü dünya yönüne çevir
function a2Dir(R,x,y,z,out){return out.set(x,y,z).normalize().applyQuaternion(R.root.getWorldQuaternion(_a2q2));}
function a2Ride(R,st,isMe){const b=R.bones;if(!b||!b.LeftUpLeg||!b.Hips)return;R.root.updateMatrixWorld(true);
  // binici yüksekliği: yerel ve diğer tüm oyuncular kendi bineklerinin eyerine tam oturur
  const H=st&&st.mountR?st.mountR:(isMe&&typeof HORSEK!=='undefined'&&LIVE.get(HORSEK)?LIVE.get(HORSEK).R:null);
  const sd=H&&H.saddle;
  if(sd){sd.updateMatrixWorld(true);sd.getWorldPosition(_a2v);b.Hips.getWorldPosition(_a2v2);
    const ly=_a2v.y+.17-_a2v2.y;R.root.worldToLocal(_a2v);const hl=R.root.worldToLocal(_a2v2.clone());
    if(R._sDy==null){R._sDy=ly;R._sDx=clamp(_a2v.x-hl.x+.04,-.9,.9);R._sDz=clamp(_a2v.z-hl.z,-.4,.4);}
    else{R._sDy+=(ly-R._sDy)*.5;R._sDx+=(clamp(_a2v.x-hl.x+.04,-.9,.9)-R._sDx)*.5;R._sDz+=(clamp(_a2v.z-hl.z,-.4,.4)-R._sDz)*.5;}
    if(isMe){A2.seatDy=R._sDy;A2.seatDx=R._sDx;A2.seatDz=R._sDz;}}
  const sdy=R._sDy!=null?R._sDy:(A2.seatDy||.56),sdx=R._sDx!=null?R._sDx:(A2.seatDx||0),sdz=R._sDz!=null?R._sDz:(A2.seatDz||0);
  R.pose.position.y+=sdy;R.pose.position.x+=sdx;R.pose.position.z+=sdz;R.root.updateMatrixWorld(true);
  const lz=(bn)=>{bn.getWorldPosition(_a2v);R.root.worldToLocal(_a2v);return _a2v.z>=0?1:-1;};const sL=lz(b.LeftUpLeg),sR=-sL;
  const bob=st.moving?Math.sin((st.walk||0)*1.1)*.05:0;
  for(const [u,l,f,s] of [[b.LeftUpLeg,b.LeftLeg,b.LeftFoot,sL],[b.RightUpLeg,b.RightLeg,b.RightFoot,sR]]){
    aimBone(u,l,a2Dir(R,.78,-.5+bob,s*.42,_a2d),1);aimBone(l,f,a2Dir(R,-.22,-1,s*.1,_a2d),1);
    if(f.children[0]&&f.children[0].isBone)aimBone(f,f.children[0],a2Dir(R,1,-.15,s*.12,_a2d),.9);}
  if(b.Spine)aimBone(b.Spine,b.Neck,a2Dir(R,st.moving?.22:.06,1,0,_a2d),.55);
  // kollar ve kılıç
  const sub=R._wsub||(R.wpn&&R.wpn.userData&&R.wpn.userData.sub);const atk=st.swing>0||!!st.anim||st.cast>0;
  R._rw=(R._rw||0)+((atk?0:1)-(R._rw||0))*Math.min(1,(FRAMEDT||.016)*(atk?18:7));const w=R._rw;if(w<.02)return;
  const sA=lz(b.RightArm||b.RightUpLeg)>0?1:-1;
  const gph=st.moving?Math.sin((st.walk||0)*1.1):Math.sin(now*1.3)*.3;aimBone(b.RightArm,b.RightForeArm,a2Dir(R,.12,-.9,sA*.42,_a2d),w);aimBone(b.RightForeArm,b.RightHand,a2Dir(R,.8,-.05+gph*.06,sA*.3,_a2d),w);
  aimBone(b.LeftArm,b.LeftForeArm,a2Dir(R,.18,-.85,-sA*.32,_a2d),w);aimBone(b.LeftForeArm,b.LeftHand,a2Dir(R,.9,-.25,sA*.25,_a2d),w);
  if(R.hR&&R.hR.H)R.hR.H.updateMatrixWorld(true);
  if(R.wpn){const sc=R.wpn.scale.x||1;if(A2_MELEE[sub]){const blade=_a2v.set(.86,.36+(st.moving?Math.sin((st.walk||0)*1.1)*.07:Math.sin(now*1.3)*.02),sA*.2).normalize();_a2q.setFromUnitVectors(_a2Y,blade);_a2q.premultiply(_a2q3.setFromAxisAngle(blade,sA*Math.PI/2));R.wpn.quaternion.slerp(_a2q,w);}
    (R.hR?R.hR.grip:b.RightHand).getWorldPosition(_a2v2);R.root.worldToLocal(_a2v2);const off=_a2o.set(0,(R.wgy||0)*sc,0).applyQuaternion(R.wpn.quaternion);R.wpn.position.copy(_a2v2.sub(off));}
  if(R.wpnL&&R.hL){const sc=R.wpnL.scale.x||1;R.hL.grip.getWorldPosition(_a2v2);R.root.worldToLocal(_a2v2);const off=_a2o.set(0,(R.wgy||0)*sc,0).applyQuaternion(R.wpnL.quaternion);R.wpnL.position.copy(_a2v2.sub(off));}}
// baltalar: sap ucundan tutulsun (kavrama noktası modelin gerçek sap ucundan hesaplanır)
const A2_POLE={axe:.1,gaxe:.12};
function a2Grip(R){const w=R.wpn;if(!w||R._wgK===w.uuid)return;R._wgK=w.uuid;if(w.userData&&w.userData.gripY!=null){R.wgy=w.userData.gripY;return;}const sub=R._wsub;const k=A2_POLE[sub];if(k==null)return;
  w.updateMatrixWorld(true);const inv=new THREE.Matrix4().copy(w.matrixWorld).invert(),bx=new THREE.Box3(),m=new THREE.Matrix4();
  w.traverse(o=>{if(o.isMesh&&o.geometry){if(!o.geometry.boundingBox)o.geometry.computeBoundingBox();const b=o.geometry.boundingBox.clone().applyMatrix4(m.multiplyMatrices(inv,o.matrixWorld));bx.union(b);}});
  if(isFinite(bx.min.y))R.wgy=bx.min.y+k*(bx.max.y-bx.min.y)*.5;}
{const ah=animHero;animHero=function(R,st,dt){const r=ah(R,st,dt);try{if(R.capeG&&R.cls==='war')R.capeG.visible=false;a2Grip(R);
    const hasObaRide=!!(R&&R.oba&&R.hc&&typeof OBA!=='undefined'&&OBA.motion&&OBA.motion[R.hc.oba]&&OBA.motion[R.hc.oba].horseWait);
    if(st&&st.mount&&!st.dead&&R.bones&&!hasObaRide){const L=LIVE.get(P);a2Ride(R,st,!!(L&&L.R===R));if(R.hc&&typeof hcPose==='function')hcPose(R);}}catch(e){if(!A2.err){A2.err=1;console.warn('an2 ride',e);}}return r;};}
// ---- boşta kendi kendine hareketler (oyuncu ve diğer oyuncular)
const A2_IDLE={war:['Sword_Idle','Idle_LookAround_Loop','Idle_FoldArms_Loop','Sword_Idle'],nin:['Idle_LookAround_Loop','Sword_Idle','NinjaJump_Idle_Loop'],
  sura:['Idle_LookAround_Loop','Spell_Simple_Enter','Sword_Idle'],sham:['Idle_LookAround_Loop','Spell_Double_Enter','Idle_FoldArms_Loop']};
{const ud=ualDrive;ualDrive=function(R,st,v){ud(R,st,v);try{if(!UAL.ready||!R.uh0||R._npc||(typeof ST!=='undefined'&&ST.on))return;
    const busy=st.mount||st.dead||st.anim||st.swing>0||st.cast>0||st.combat||st.mine||v>.08||(typeof FISH!=='undefined'&&FISH.on&&LIVE.get(P)&&LIVE.get(P).R===R);
    if(busy){R._idl=now+5+Math.random()*2;return;}if(R._idl==null)R._idl=now+5;
    if(now>R._idl&&!(R.U&&R.U.on)){const L=A2_IDLE[R.cls]||A2_IDLE.war;const n=L[(R._idk=(R._idk||0)+1)%L.length];if(UAL.clips[n])ualPlay(R,n,.95);R._idl=now+(UAL.clips[n]?UAL.clips[n].duration/.95:2)+4+Math.random()*5;}}catch(e){}};}
// ---- şehir NPC'leri: göreve göre davranış
const A2_NPC={smith:{loop:'Mining_Loop',ts:.95,prop:'anvil'},fish:{loop:'Fish_Cast_Idle_Loop',ts:1,water:1},guard:{every:['Sword_Idle','Idle_Shield_Loop'],gap:4},vguard:{every:['Sword_Idle','Idle_FoldArms_Loop'],gap:5},
  shop:{every:['Idle_FoldArms_Loop','Idle_LookAround_Loop','Interact'],gap:3},arms:{every:['Idle_FoldArms_Loop','Sword_Idle'],gap:4},stable:{every:['Farm_Harvest','Idle_LookAround_Loop'],gap:2.5},
  tele:{every:['Spell_Simple_Enter','Spell_Double_Enter'],gap:4,glow:'#7fd8ff'},books:{every:['Interact','Idle_LookAround_Loop'],gap:4},pz:{every:['Idle_LookAround_Loop','Idle_FoldArms_Loop'],gap:3}};
{const um=useModel;useModel=function(obj,sig,build){const R=um(obj,sig,build);if(R&&typeof sig==='string'&&sig.startsWith('npc:'))R._npc=obj;return R;};}
function a2Prop(n){if(n._prop||!SC)return;n._prop=1;const D=A2_NPC[n.id];if(!D)return;
  if(D.water){let bd=9,bx=0,by=1;const tx=Math.floor(n.x/T),ty=Math.floor(n.y/T);for(let dy=-4;dy<=4;dy++)for(let dx=-4;dx<=4;dx++){const i=(ty+dy)*MW+tx+dx;if(ground[i]===3){const d=Math.hypot(dx,dy);if(d<bd){bd=d;bx=dx;by=dy;}}}n._f0=Math.atan2(by,bx);return;}
  if(D.prop==='anvil'){let A=null,bd=4;const nx=n.x/T,ny=n.y/T;if(typeof KOY_PL!=='undefined'&&!n.vk)for(const p of KOY_PL)if(p[0]==='Anvil'){const x=VCX+p[1],y=VCY+p[2],d=Math.hypot(x-nx,y-ny);if(d<bd){bd=d;A=[x,y];}}
    if(!A)A=[nx,ny+.95];n._anv=A;n._f0=Math.atan2(A[1]-ny,A[0]-nx);const px=-Math.sin(n._f0),py=Math.cos(n._f0);const ax=nx+px*1.6-Math.cos(n._f0)*.4,ay=ny+py*1.6-Math.sin(n._f0)*.4;
    const st=new THREE.MeshStandardMaterial({color:0x6e655a,roughness:.95}),coal=new THREE.MeshStandardMaterial({color:0xff6a1a,emissive:0xff4a0a,emissiveIntensity:1.8});
    const fg=new THREE.Group();fg.position.set(ax,hAt(ax,ay),ay);SC.add(fg);const base=new THREE.Mesh(new THREE.CylinderGeometry(.5,.58,.6,10),st);base.position.y=.3;base.castShadow=true;fg.add(base);
    const co=new THREE.Mesh(new THREE.CylinderGeometry(.4,.4,.06,10),coal);co.position.y=.62;fg.add(co);const lt=new THREE.PointLight(0xff7a30,1.6,6,2);lt.position.y=.9;fg.add(lt);n._fl=lt;}}
function a2Hammer(R){if(R._ham||!R.bones||!R.bones.RightHand)return;const h=new THREE.Group(),wood=new THREE.MeshStandardMaterial({color:0x6a4426,roughness:.8}),iron=new THREE.MeshStandardMaterial({color:0x3c3e42,metalness:.85,roughness:.35});
  const hd=new THREE.Mesh(new THREE.CylinderGeometry(.016,.02,.38,8),wood);hd.position.y=.12;h.add(hd);const head=new THREE.Mesh(new THREE.BoxGeometry(.16,.07,.07),iron);head.position.y=.29;h.add(head);
  R.root.getWorldScale(_a2v);h.scale.setScalar(1/Math.max(.001,_a2v.x));R._hamG=h;R.root.add(h);R._ham=1;}
{const ah=animHuman;animHuman=function(R,st,dt){const n=R&&R._npc,D=n&&A2_NPC[n.id];if(!D||!R.hero||!R.bones||!R.bones.Hips||typeof P==='undefined')return ah(R,st,dt);
  if(!R.uh0&&UAL.ready){try{ualHeroRest(R);}catch(e){}}a2Prop(n);
  const play=state==='play',near=play&&Math.hypot(P.x-n.x,P.y-n.y)<4.2*T;
  if(!near&&n._f0!=null)st=Object.assign({},st,{face:n._f0});
  const r=ah(R,st,dt);if(!R.uh0)return r;if(!R.CL&&R.U){try{ualApply(R,Math.min(.05,FRAMEDT||.016));}catch(e){}}
  try{if(near){if(R.U&&R.U.on&&R._na){ualStop(R);R._na=0;}if(!R._gr&&UAL.clips.Yes){R._gr=1;ualPlay(R,'Yes',1);R._na=0;}}
    else{R._gr=0;const on=R.U&&R.U.on;
      if(D.loop){if(!on||R.U.name!==D.loop){ualPlay(R,D.loop,D.ts||1);R._na=1;}}
      else if(D.every&&!on&&now>(R._nt||0)){const n2=D.every[(R._nk=(R._nk||0)+1)%D.every.length];if(UAL.clips[n2]){ualPlay(R,n2,.95);R._na=1;R._nt=now+UAL.clips[n2].duration/.95+D.gap*(.6+Math.random()*.8);}
        if(D.glow&&typeof burst==='function')burst(n.x,n.y-30,D.glow,14,60,.8);}}
    // demirci: çekiç elinde, her vuruşta örsten kıvılcım
    if(n.id==='smith'){a2Hammer(R);const hm=R._hamG;if(hm){const hb=R.bones.RightHand;hb.getWorldPosition(_a2v);R.root.worldToLocal(_a2v);hm.position.copy(_a2v);hb.getWorldQuaternion(_a2q);R.root.getWorldQuaternion(_a2q2).invert();hm.quaternion.copy(_a2q2.multiply(_a2q)).multiply(_a2q3.setFromAxisAngle(_a2X,Math.PI/2));}
      const hit=!near&&R.U&&R.U.on&&R.U.name==='Mining_Loop';const ph=hit?((R.U.t*(D.ts||1))%UAL.clips.Mining_Loop.duration)/UAL.clips.Mining_Loop.duration:0;
      if(hit&&ph>.42&&(R._lph||0)<=.42&&typeof burst==='function'&&n._anv){burst(n._anv[0]*T,n._anv[1]*T-28,'#ffb347',9,110,.45);if(play&&Math.hypot(P.x-n.x,P.y-n.y)<9*T&&typeof AU!=='undefined')try{AU.play('clop',{v:.25});}catch(e){}}R._lph=ph;
      if(n._fl)n._fl.intensity=1.4+Math.sin(now*11)*.25+Math.sin(now*23)*.15;}}catch(e){if(!A2.e2){A2.e2=1;console.warn('an2 npc',e);}}
  return r;};}
// ---- lobi ve karakter oluşturma gösterileri
const A2_SHOW={war:[['Sword_Heavy_Combo',1],['Sword_Idle',1],['Idle_FoldArms_Loop',1]],nin:[['Sword_Light_Combo',1.1],['NinjaJump_Idle_Loop',1],['Idle_LookAround_Loop',1]],
  sura:[['Sword_Regular_Combo',1],['Spell_Simple_Enter',1],['Spell_Simple_Shoot',1]],sham:[['Spell_Double_Enter',1],['Spell_Double_Shoot_Loop',1],['Spell_Simple_Shoot',1]]};
stShow=function(R,k){if(!UAL.ready||!R.uh0)return;const seq=A2_SHOW[k]||A2_SHOW.war;const tok=R._shTok=(R._shTok||0)+1;let t=0;
  const run=()=>{for(const [n,ts] of seq){const d=UAL.clips[n]?UAL.clips[n].duration/ts:0;if(!d)continue;setTimeout(()=>{const L=LIVE.get(SHOWK);if(L&&L.R===R&&ST.on&&R._shTok===tok)ualPlay(R,n,ts);},t*1000);t+=d+.35;}
    setTimeout(()=>{const L=LIVE.get(SHOWK);if(L&&L.R===R&&ST.on&&R._shTok===tok){t=0;run();}},(t+2.5)*1000);};run();};
// "Oyuna Gir": vitrindeki karakter güçlü bir vuruş yapar, ardından oyun açılır
const A2_ENTER={war:['Sword_Heavy_C',1],nin:['Sword_Aerial_A',1.1],sura:['Sword_Heavy_B',1.05],sham:['Spell_Double_Shoot_Loop',1.1]};
{const oc=openChannels;openChannels=function(cb){try{const L=typeof SHOWK!=='undefined'&&LIVE.get(SHOWK);if(L&&L.R&&L.R.uh0&&ST.on&&!A2.ent){const k=L.R.cls||'war',e=A2_ENTER[k]||A2_ENTER.war;
      if(UAL.clips[e[0]]){L.R._shTok=(L.R._shTok||0)+1;ualPlay(L.R,e[0],e[1]);A2.ent=1;try{AU.play('swing');}catch(x){}const d=Math.min(1.25,UAL.clips[e[0]].duration/e[1]*.8);
        const fl=document.createElement('div');fl.className='a2flash';document.body.appendChild(fl);setTimeout(()=>fl.remove(),1400);
        setTimeout(()=>{A2.ent=0;oc(cb);},d*1000);return;}}}catch(x){}return oc(cb);};}
{const st=document.createElement('style');st.textContent=`.a2flash{position:fixed;inset:0;pointer-events:none;z-index:9;background:radial-gradient(circle at 62% 55%,#ffe7b0aa,#ff9a3a33 30%,transparent 60%);animation:a2f 1.3s ease-out forwards}
@keyframes a2f{0%{opacity:0}35%{opacity:1}100%{opacity:0}}`;document.head.appendChild(st);}

// demirci erkek; yanaklarında sakal, deri önlük
{const bh=buildHuman;buildHuman=function(o){if(o&&o.apron&&!o.cls&&o.vill==null){o.vill=6;o.hs='short';}return bh(o);};}
// 10.54.2: oyun-içi tam sahne R3.compile(SC,CAM3) kaldırıldı (açılışta boot + fx2Prewarm hafif ön-derleme yapar)
