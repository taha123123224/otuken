// ================= MIXAMO MOTION LAYER (10.3.0) =================
// Mocap from Mixamo (great-sword slash, sword-and-shield slash, one/two-hand spells, area spells, bow draw, impact,
// victory, dizzy) retargeted at runtime onto the hero skeleton through world-space rest deltas, like the UAL layer.
// For attack clips the busiest stretch (peak hand speed) is found automatically and only that window is played,
// so long wind-ups don't slow the combat down.
const MX={ready:false,busy:false,scene:null,clips:{},q0:{},p0:new THREE.Vector3(),hipH:1,win:{},F:new THREE.Quaternion(),Fi:new THREE.Quaternion()};
const MX_B=['Hips','Spine','Spine1','Spine2','Neck','Head','LeftShoulder','LeftArm','LeftForeArm','LeftHand','RightShoulder','RightArm','RightForeArm','RightHand','LeftUpLeg','LeftLeg','LeftFoot','LeftToeBase','RightUpLeg','RightLeg','RightFoot','RightToeBase'];
function mxInit(){if(MX.ready||MX.busy||typeof HERO_MX==='undefined'||typeof GLTFLoader==='undefined')return;MX.busy=true;const names=Object.keys(HERO_MX);let n=0;
  for(const nm of names){try{new GLTFLoader().parse(b64buf(HERO_MX[nm]),'',g=>{if(nm==='X Bot')MX.scene=g.scene;else if(g.animations[0]){const c=g.animations[0];c.name=nm;
        c.tracks=c.tracks.filter(t=>/\.quaternion$/.test(t.name)||/Hips\.position$/.test(t.name));MX.clips[nm]=c;}
      if(++n===names.length){try{mxRest();MX.ready=true;}catch(e){console.warn('mx rest',e);}}},e=>{console.warn('mx load',nm,e);++n;});}catch(e){++n;}}}
function mxRest(){const S=MX.scene;S.updateMatrixWorld(true);for(const b of MX_B){const o=S.getObjectByName('mixamorig'+b);if(!o)throw new Error('mx bone '+b);MX.q0[b]=o.getWorldQuaternion(new THREE.Quaternion()).invert();}
  S.getObjectByName('mixamorigHips').getWorldPosition(MX.p0);MX.hipH=Math.max(.2,MX.p0.y);
  // find each clip's busiest window from the weapon hand's angular speed
  const C=S.clone(true),mx=new THREE.AnimationMixer(C),hR=C.getObjectByName('mixamorigRightHand'),hL=C.getObjectByName('mixamorigLeftHand'),q=new THREE.Quaternion(),pr=new THREE.Quaternion(),ql=new THREE.Quaternion(),pl=new THREE.Quaternion();
  for(const nm in MX.clips){const c=MX.clips[nm],a=mx.clipAction(c);a.play();let best=0,bt=c.duration*.5,first=true;
    for(let t=0;t<=c.duration;t+=1/30){mx.setTime(t);C.updateMatrixWorld(true);hR.getWorldQuaternion(q);hL.getWorldQuaternion(ql);if(!first){const s=q.angleTo(pr)+ql.angleTo(pl)*.6;if(s>best){best=s;bt=t;}}pr.copy(q);pl.copy(ql);first=false;}
    MX.win[nm]=[Math.max(0,bt-.62),Math.min(c.duration,bt+.5)];a.stop();mx.uncacheAction(c);}}
function mxBrain(R){if(R.MXU)return R.MXU;const S=MX.scene.clone(true);const U={root:S,mixer:new THREE.AnimationMixer(S),act:null,t:0,dur:0,w:0,on:false,hold:false,nodes:{},loop:false};
  for(const b of MX_B)U.nodes[b]=S.getObjectByName('mixamorig'+b);U.pel=U.nodes.Hips;R.MXU=U;return U;}
// play: dur = seconds on screen; full=true plays the whole clip instead of its busy window
function mxPlay(R,nm,dur,o){o=o||{};if(!MX.ready||!R.uh0)return false;const c=MX.clips[nm];if(!c)return false;const U=mxBrain(R);const a=U.mixer.clipAction(c);
  const [t0,t1]=o.full?[0,c.duration]:MX.win[nm]||[0,c.duration];const ts=clamp((t1-t0)/(dur||t1-t0),.5,3.2);
  if(U.act&&U.act!==a)U.act.fadeOut(.08);a.reset();a.setLoop(o.loop?THREE.LoopRepeat:THREE.LoopOnce,o.loop?Infinity:1);a.clampWhenFinished=true;a.timeScale=ts;a.time=t0;a.setEffectiveWeight(1);
  if(U.act&&U.act!==a&&U.w>.05)a.fadeIn(.08);a.play();U.act=a;U.name=nm;U.t=0;U.dur=o.loop?1e9:(t1-t0)/ts;U.hold=!!o.hold;U.loop=!!o.loop;U.on=true;
  if(R.U&&R.U.on)R.U.on=false;return true;}
function mxStop(R){if(R.MXU)R.MXU.on=false;}
const _mq=new THREE.Quaternion(),_mrq=new THREE.Quaternion(),_mv=new THREE.Vector3(),_mv2=new THREE.Vector3();
function mxApply(R,dt){const U=R.MXU;if(!U)return 0;if(U.on){U.t+=dt;if(!U.hold&&U.t>=U.dur-.12)U.on=false;
    const A=R.rig&&R.rig.A,v=A?A.v||0:0;if(!U.hold&&!U.loop&&v>1.25&&U.t>.2)U.on=false;}
  U.w+=((U.on?1:0)-U.w)*Math.min(1,dt*(U.on?18:8));if(!U.on&&U.w<.01){U.w=0;if(U.act){U.act.stop();U.act=null;}return 0;}
  U.mixer.update(dt);U.root.updateMatrixWorld(true);const w=U.w,b=R.bones;R.root.getWorldQuaternion(_mrq);R.pose.rotation.x*=1-w;R.pose.rotation.z*=1-w;
  for(const hn of MX_B){const ub=U.nodes[hn],hb=hn==='Hips'?b.Hips:b[hn]||R.inner.getObjectByName('mixamorig'+hn);if(!ub||!hb||!R.uh0[hn]||!MX.q0[hn])continue;
    ub.getWorldQuaternion(_mq).multiply(MX.q0[hn]);_mq.premultiply(MX.F).multiply(MX.Fi);_mq.multiply(R.uh0[hn]);_mq.premultiply(_mrq);setWorldQ(hb,_mq,w);}
  U.pel.getWorldPosition(_mv).sub(MX.p0).applyQuaternion(MX.F).multiplyScalar(R.uhb.y/MX.hipH);_mv.x=clamp(_mv.x*.4,-.3,.3);_mv.z=clamp(_mv.z*.4,-.3,.3);_mv.y=clamp(_mv.y,-.5,.3);
  _mv2.copy(R.uhb).add(_mv);R.root.localToWorld(_mv2);b.Hips.parent.worldToLocal(_mv2);b.Hips.position.lerp(_mv2,w);b.Hips.updateMatrixWorld(true);return w;}
// the hero rest also needs the legs/feet that the UAL map leaves out
{const hr=ualHeroRest;ualHeroRest=function(R){hr(R);try{if(!R.uh0)return;R.root.updateMatrixWorld(true);const rq=R.root.getWorldQuaternion(new THREE.Quaternion()).invert();
  for(const hn of MX_B){if(R.uh0[hn])continue;const b=R.inner.getObjectByName('mixamorig'+hn);if(b)R.uh0[hn]=rq.clone().multiply(b.getWorldQuaternion(new THREE.Quaternion()));}}catch(e){}};}
// run after the UAL + locomotion layers; the stronger weight steers the weapon-hand frame
{const ua=ualApply;ualApply=function(R,dt){const w=ua(R,dt);let m=0;try{m=mxApply(R,dt);}catch(e){}return Math.max(w,m);};}
// 'mx:' names go to this layer; a UAL clip cancels a running mocap clip
{const up=ualPlay;ualPlay=function(R,name,ts,hold){if(typeof name==='string'&&name.startsWith('mx:')){const d=typeof ts==='object'?ts:{dur:ts};return mxPlay(R,name.slice(3),d.dur,{hold,full:d.full});}
  const r=up(R,name,ts,hold);if(r&&R.MXU&&R.MXU.on&&!R.MXU.hold)R.MXU.on=false;return r;};}
// class kits: what each class swings and casts (durations in seconds on screen)
function mxKits(){if(!MX.ready)return;
  UAL_ATK.war=[['mx:Great Sword Slash',.86],['Sword_Heavy_B',(UAL.clips.Sword_Heavy_B?UAL.clips.Sword_Heavy_B.duration/.86:1.2)],['mx:Great Sword Slash',1.0]];
  UAL_ATK.sura=[['mx:Sword And Shield Slash',.7],['Sword_Regular_B',(UAL.clips.Sword_Regular_B?UAL.clips.Sword_Regular_B.duration/.72:1.2)],['mx:Standing 1H Magic Attack 01',.9]];
  UAL_ATK.sham=[['mx:Standing 1H Magic Attack 01',.85],['mx:Standing 1H Magic Attack 02',.85],['mx:Standing 1H Magic Attack 03',.95]];
  const sk=(c,k,n,d,full)=>{UAL_SK[c]=UAL_SK[c]||{};UAL_SK[c][k]=['mx:'+n,{dur:d,full}];};
  sk('war','roar','Victory Idle',1.3,true);
  sk('sura','cast','Standing 1H Magic Attack 02',1.0);sk('sura','orb','Standing 1H Magic Attack 02',1.0);sk('sura','roar','Standing 2H Magic Area Attack 02',1.4);
  sk('sham','cast','Standing 2H Magic Attack 01',1.05);sk('sham','chain','Standing 2H Magic Area Attack 01',1.1);sk('sham','heal','standing 1H cast spell 01',1.2);sk('sham','roar','Standing 2H Cast Spell 01',1.3,true);
  sk('nin','throw','Standing Draw Arrow',.75,true);
  MX.kits=true;}
// ninja with a bow draws and looses instead of cutting
{const ud=ualDrive;ualDrive=function(R,st,v){if(MX.ready&&!MX.kits2&&typeof LOCO_ATK_DONE!=='undefined'&&LOCO_ATK_DONE){mxKits();MX.kits2=true;}if(MX.ready&&R.cls==='nin'){const bow=R._wsub==='bow';
    if(bow&&UAL_ATK.nin&&UAL_ATK.nin[0][0]!=='mx:Standing Draw Arrow'){R._ninAtk=R._ninAtk||UAL_ATK.nin;UAL_ATK.nin=[['mx:Standing Draw Arrow',{dur:.7,full:true}]];}
    else if(!bow&&R._ninAtk&&UAL_ATK.nin[0][0]==='mx:Standing Draw Arrow')UAL_ATK.nin=R._ninAtk;}
  ud(R,st,v);};}
// level up: a victory pose; stunned: dizzy loop
{const ge=gainExp;gainExp=function(n){const L0=P.lvl;ge(n);try{if(P.lvl>L0){const L=LIVE.get(P),R=L&&L.R;if(R&&R.uh0&&!P.dead)setTimeout(()=>{if(!P.moving&&!(P.swing>0))mxPlay(R,'Victory Idle',1.6,{full:true});},350);}}catch(e){}};}
setInterval(()=>{try{if(!MX.ready&&ANI.ready&&HERO.ready)mxInit();if(!MX.ready||!P||state!=='play')return;const L=LIVE.get(P),R=L&&L.R;if(!R||!R.uh0)return;
  const st=(P.stun||0)>0;if(st&&!(R.MXU&&R.MXU.on&&R.MXU.name==='Dizzy Idle'))mxPlay(R,'Dizzy Idle',2,{full:true,loop:true});else if(!st&&R.MXU&&R.MXU.on&&R.MXU.name==='Dizzy Idle')R.MXU.on=false;}catch(e){}},300);
{const bh=buildHero;buildHero=function(o){const R=bh(o);try{if(R&&o)R._wsub=o.wsub||null;}catch(e){}return R;};}
