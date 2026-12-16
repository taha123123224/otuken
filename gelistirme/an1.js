// ================= CLASS MOTION (10.1.0): each class moves and fights in its own style =================
// Savaşçı: heavy two-handed swings, sword held out low while running, weighty stride.
// Ninja: crouched ready stance, low fast sprint early, quick light cuts.
// Sura: arrogant folded-arm idle, sword-ready running guard, flowing regular cuts.
// Şaman: calm look-around idle, lighter upright jog, spell casts as attacks.
// Clips: Quaternius Universal Animation Library 1+2 (CC0).
const LOCO_P={
  war:{idle:'Idle_Loop',cidle:'Sword_Idle',arm:'Sword_Idle',armW:2.2,armRe:/_(r)$/,jogAt:1.7,sprAt:99,jogTS:.86,walkTS:.9,dy:-.012,atk:[['Sword_Heavy_A',.82],['Sword_Heavy_B',.82],['Sword_Heavy_C',1.05]]},
  nin:{idle:'Idle_Loop',cidle:'NinjaJump_Idle_Loop',arm:null,jogAt:1.3,sprAt:2.9,jogTS:1.08,sprTS:1.08,walkTS:1.1,dy:-.03,atk:[['Sword_Light_A',.46],['Sword_Light_B',.46],['Sword_Light_C',.6]]},
  sura:{idle:'Idle_FoldArms_Loop',cidle:'Sword_Idle',arm:'Sword_Idle',armW:1.3,armRe:/_(r|l)$/,jogAt:1.6,sprAt:6.2,jogTS:.95,walkTS:.95,dy:0,atk:[['Sword_Regular_A',.72],['Sword_Regular_B',.72],['Sword_Regular_C',.95]]},
  sham:{idle:'Idle_LookAround_Loop',cidle:'Idle_Loop',arm:null,jogAt:2.1,sprAt:99,jogTS:1.04,walkTS:1.0,dy:.006,atk:[['Spell_Simple_Shoot',.85]]}};
let LOCO_ATK_DONE=false;
function locoAtkInit(){if(LOCO_ATK_DONE||!UAL.ready)return;LOCO_ATK_DONE=true;
  for(const c in LOCO_P){const L=[];for(const [n,dur] of LOCO_P[c].atk){const cl=UAL.clips[n];if(cl)L.push([n,clamp(cl.duration/dur,.6,2.6)]);}if(L.length)UAL_ATK[c]=L;}}
const LOCO_ARM={};
function locoArmClip(name,re){const k=name+re.source;if(LOCO_ARM[k])return LOCO_ARM[k];const c=UAL.clips[name];if(!c)return null;
  const tr=c.tracks.filter(t=>{const b=t.name.split('.')[0];return /^(clavicle|upperarm|lowerarm|hand)_/.test(b)&&re.test(b);});
  return LOCO_ARM[k]=tr.length?new THREE.AnimationClip(name+'_arm',c.duration,tr):null;}
locoBrain=function(R){if(R.LB)return R.LB;locoAtkInit();const p=LOCO_P[R.cls]||LOCO_P.war;const S=UAL.scene.clone(true),mx=new THREE.AnimationMixer(S),nodes={};for(const [u] of UAL_MAP)nodes[u]=S.getObjectByName(u);
  const mk=(n,c)=>{c=c||UAL.clips[n];if(!c)return null;const a=mx.clipAction(c);a.play();a.setEffectiveWeight(0);return a;};
  const L={root:S,mixer:mx,nodes,pel:nodes.pelvis,p,idle:mk(p.idle)||mk('Idle_Loop'),cidle:mk(p.cidle)||mk('Idle_Loop'),walk:mk('Walk_Loop'),jog:mk('Jog_Fwd_Loop'),sprint:mk('Sprint_Loop'),
    arm:p.arm?mk(null,locoArmClip(p.arm,p.armRe)):null,w:0};
  R.LB=L;return L;};
locoApply=function(R,dt){if(!UAL.ready||!R.uh0||!R.CL)return 0;const st=R._st||{};const A=R.rig&&R.rig.A||{};const v=A.v||0;
  const want=st.mount||st.dead?0:1;const L=locoBrain(R),p=L.p;L.w+=(want-L.w)*Math.min(1,dt*8);if(L.w<.01)return 0;
  const S=(R.hc&&R.hc.holder&&!R.hc.tk)?R.hc.holder.scale.x:1;const vs=v/Math.max(.5,S*1.0);
  const jog=clamp((vs-p.jogAt)/1.3,0,1),spr=clamp((vs-p.sprAt)/1.6,0,1),mvw=clamp(vs/.8,0,1),walk=mvw*(1-jog),idle=1-mvw;
  const cb=st.combat||st.swing>0?1:0;L.cb=(L.cb||0)+(cb-(L.cb||0))*Math.min(1,dt*4);
  if(L.idle)L.idle.setEffectiveWeight(idle*(1-L.cb));if(L.cidle&&L.cidle!==L.idle)L.cidle.setEffectiveWeight(idle*L.cb);
  if(L.walk){L.walk.setEffectiveWeight(walk);L.walk.timeScale=clamp(vs/1.35,.6,1.5)*p.walkTS;}
  if(L.jog){L.jog.setEffectiveWeight(jog*(1-spr));L.jog.timeScale=clamp(vs/3.1,.75,1.35)*p.jogTS;}
  if(L.sprint){L.sprint.setEffectiveWeight(jog*spr);L.sprint.timeScale=clamp(vs/5.6,.8,1.3)*(p.sprTS||1);}
  // weapon-ready arms while moving (layered over the run; normalised weights give the layer ~p.armW/(1+p.armW) of the arm pose)
  if(L.arm)L.arm.setEffectiveWeight(mvw*(p.armW||1));
  L.mixer.update(dt);L.root.updateMatrixWorld(true);const w=L.w,b=R.bones;R.pose.rotation.x*=1-w;R.pose.rotation.z*=1-w;R.root.updateMatrixWorld(true);R.root.getWorldQuaternion(_lrq);
  for(const [un,hn] of UAL_MAP){const ub=L.nodes[un],hb=hn==='Hips'?b.Hips:b[hn]||R.inner.getObjectByName('mixamorig'+hn);if(!ub||!hb||!R.uh0[hn])continue;
    ub.getWorldQuaternion(_lq).multiply(UAL.q0[un]);_lq.premultiply(UAL.F).multiply(UAL.Fi);_lq.multiply(R.uh0[hn]);_lq.premultiply(_lrq);setWorldQ(hb,_lq,w);}
  L.pel.getWorldPosition(_lv).sub(UAL.p0);const dy=clamp(_lv.y*(R.uhb.y/UAL.hipH),-.07,.05)+(p.dy||0)*mvw*R.uhb.y;_lv2.copy(R.uhb);_lv2.y+=dy;R.root.localToWorld(_lv2);b.Hips.parent.worldToLocal(_lv2);b.Hips.position.lerp(_lv2,w);b.Hips.updateMatrixWorld(true);
  return w;};
// class move speed differences (ninja quickest, warrior heaviest) applied on top of the existing move-speed stat
const CLS_MSPD={war:.97,nin:1.08,sura:1.0,sham:1.0};
// Riding: the rider sits in the saddle (thighs forward and apart, knees bent, heels down) instead of standing on the horse
{const ah1=animHero;animHero=function(R,st,dt){if(!(st&&st.mount)||!R.hc||!R.bones||!R.bones.LeftUpLeg)return ah1(R,st,dt);
  const hp0=hcPose;hcPose=function(){};try{ah1(R,st,dt);}finally{hcPose=hp0;}
  try{const b=R.bones,sw=Math.sin((st.walk||0)*1.0)*.06*(st.moving?1:0);
    for(const [t,k,s] of [[b.LeftUpLeg,b.LeftLeg,1],[b.RightUpLeg,b.RightLeg,-1]]){if(!t||!k)continue;t.rotateX(-1.25+sw*s);t.rotateZ(s*-.42);k.rotateX(1.35);}
    if(b.LeftFoot)b.LeftFoot.rotateX(-.35);if(b.RightFoot)b.RightFoot.rotateX(-.35);if(b.Spine)b.Spine.rotateX(.08+(st.moving?.08:0));
    R.root.updateMatrixWorld(true);}catch(e){}
  if(R.hc)hcPose(R);};}
// Horse tack: a blanket that drapes over the barrel with gold hems, a deep seat with pommel and cantle, girth and stirrups
{const bh2=buildHorse;buildHorse=function(){const R=bh2();try{const sd=R&&R.saddle;if(!sd)return R;for(const c of sd.children.slice(0,2))c.visible=false;
  const red=hmat('#7a1a1a',{r:.75,ds:1}),gold=hmat('#d2a84a',{metal:1,r:.3}),lea=hmat('#3b2416',{r:.55}),lea2=hmat('#24160c',{r:.6}),ir=hmat('#8a8f98',{metal:1,r:.35});
  const drape=new THREE.Mesh(gk('hdrape',()=>new THREE.CylinderGeometry(.34,.34,.7,20,1,true,Math.PI/2-1.15,2.3)),red);drape.rotation.set(0,0,Math.PI/2);drape.position.y=-.32;drape.material.side=THREE.DoubleSide;drape.castShadow=true;sd.add(drape);
  for(const z of [-1,1]){const h=new THREE.Mesh(gk('hhem',()=>new THREE.BoxGeometry(.7,.03,.012)),gold);h.position.set(0,-.3+Math.cos(1.15)*.34,z*Math.sin(1.15)*.345);h.rotation.x=z*1.15;sd.add(h);
    const t=new THREE.Mesh(gk('htass',()=>new THREE.ConeGeometry(.025,.07,6)),gold);t.position.set(-.33,-.3+Math.cos(1.15)*.34-.04,z*.31);sd.add(t);const t2=t.clone();t2.position.x=.33;sd.add(t2);
    const st=new THREE.Mesh(gk('hstrap',()=>new THREE.BoxGeometry(.035,.4,.012)),lea2);st.position.set(.02,-.12,z*.27);st.rotation.x=z*.25;sd.add(st);
    const sr=new THREE.Mesh(gk('hstir',()=>new THREE.TorusGeometry(.045,.01,6,12)),ir);sr.position.set(.02,-.33,z*.31);sd.add(sr);}
  const cant=new THREE.Mesh(gk('hcant',()=>new THREE.TorusGeometry(.12,.035,8,14,Math.PI)),lea);cant.position.set(-.18,.08,0);cant.rotation.y=Math.PI/2;sd.add(cant);
  const pom=new THREE.Mesh(gk('hpom',()=>new THREE.CylinderGeometry(.03,.045,.12,10)),lea);pom.position.set(.2,.12,0);pom.rotation.z=-.3;sd.add(pom);
  const pk=new THREE.Mesh(gk('hpk',()=>new THREE.SphereGeometry(.035,10,8)),gold);pk.position.set(.22,.18,0);sd.add(pk);
  const gir=new THREE.Mesh(gk('hgirth',()=>new THREE.TorusGeometry(.42,.02,6,24)),lea2);gir.position.set(.08,-.3,0);gir.rotation.y=Math.PI/2;gir.scale.set(.85,1.15,1);sd.add(gir);
  sd.traverse(k=>{if(k.isMesh)k.castShadow=true;});}catch(e){console.warn('tack',e);}return R;};}
