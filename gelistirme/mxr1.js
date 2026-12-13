// ================= MXR1 v10.34: Mixamo koşu animasyonu =================
// 10.36.0: veri/mx_kosu.glb yerine kılıçlı Mixamo "Running" (Maria + kılıç, 22 kare) geldi; mx2glb5.py ile çevrildi.
// Sağ kol koşuda kılıcı tutan animasyonu oynar, ak1.js tek elli silahı avuca (ualWeaponQ) bağlar. Adım hızı klip süresine göre ölçeklenir.
// Yürürken ve koşarken karakterin bütün gövdesi Mixamo "Run Forward" hareketini oynar: kollar adımla birlikte sallanır,
// silah elde kalır ve elle birlikte sallanır. Aktarma, var olan hareket sisteminin formülünü kullanır:
// hedef = F·(kaynak_dünya · kaynak_dinlenme⁻¹)·F⁻¹ · hedef_dinlenme. Hız düştükçe adım yavaşlar; binekte ve ölüyken kapalı.
const MXR={ready:false,busy:false,scene:null,clip:null,q0:{},p0:new THREE.Vector3(),hipH:1,F:new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(0,1,0),Math.PI/2),Fi:null};
MXR.Fi=MXR.F.clone().invert();
const _mxq=new THREE.Quaternion(),_mxq2=new THREE.Quaternion(),_mxv=new THREE.Vector3(),_mxv2=new THREE.Vector3();
function mxrInit(){if(MXR.ready||MXR.busy||typeof GLTFLoader==='undefined')return;MXR.busy=true;
  new GLTFLoader().load('veri/mx_kosu.glb?v='+(window.OTUKEN_SURUM||''),g=>{try{const c=g.animations[0];
      c.tracks=c.tracks.filter(t=>/\.quaternion$/.test(t.name)||/Hips\.position$/.test(t.name));
      // Başlangıç boşluğunu (0.033s) sıfırlayıp döngü ek yerini pürüzsüzleştir (paylaşılan times dizileri yalnızca 1 kez kaydırılır!)
      let t0=1e9;for(const t of c.tracks)if(t.times&&t.times.length&&t.times[0]<t0)t0=t.times[0];
      if(t0>0&&t0<.2){const seen=new Set();for(const t of c.tracks){if(!t.times||seen.has(t.times))continue;seen.add(t.times);for(let i=0;i<t.times.length;i++)t.times[i]=Math.max(0,t.times[i]-t0);}c.resetDuration();}
      MXR.clip=c;MXR.scene=g.scene;
      g.scene.updateMatrixWorld(true);// animasyonsuz sahne = dinlenme (T) pozu
      for(const [,hn] of UAL_MAP){const b=g.scene.getObjectByName('mixamorig'+hn);if(!b)throw new Error('mxr '+hn);MXR.q0[hn]=b.getWorldQuaternion(new THREE.Quaternion()).invert();}
      g.scene.getObjectByName('mixamorigHips').getWorldPosition(MXR.p0);MXR.hipH=Math.max(.2,MXR.p0.y);MXR.ready=true;}catch(e){console.warn('mxr',e);MXR.fail=1;}},undefined,e=>{console.warn('mxr yükle',e);MXR.fail=1;});}
function mxrBrain(R){if(R.MX)return R.MX;const S=MXR.scene.clone(true),mx=new THREE.AnimationMixer(S),nodes={};for(const [,hn] of UAL_MAP)nodes[hn]=S.getObjectByName('mixamorig'+hn);
  const a=mx.clipAction(MXR.clip);a.play();R.MX={root:S,mixer:mx,act:a,nodes,w:0};return R.MX;}
{const la=locoApply;locoApply=function(R,dt){const w0=la(R,dt);if(R.MX)R.MX.ew=0;try{if(CFG.mxRun===false)return w0;if(!MXR.ready){mxrInit();return w0;}if(!R.uh0||!R.CL||!w0)return w0;
    const st=R._st||{};const A=R.rig&&R.rig.A||{};const v=A.v||0;const S=(R.hc&&R.hc.holder&&!R.hc.tk)?R.hc.holder.scale.x:1;const vs=v/Math.max(.5,S);
    const roll=st.anim&&st.anim.k==='roll';
    const mv=st.mount||st.dead||roll?0:clamp((vs-.28)/.85,0,1);const M=mxrBrain(R);M.w+=(mv-M.w)*Math.min(1,dt*10);if(M.w<.01)return w0;
    M.act.timeScale=clamp(vs/3.75*(MXR.clip.duration/.70),.75,1.45);M.mixer.update(dt);M.root.updateMatrixWorld(true);
    const b=R.bones,w=M.w*w0;M.ew=w;R.root.updateMatrixWorld(true);R.root.getWorldQuaternion(_mxq2);
    for(const [,hn] of UAL_MAP){const sb=M.nodes[hn],hb=hn==='Hips'?b.Hips:b[hn]||R.inner.getObjectByName('mixamorig'+hn);if(!sb||!hb||!R.uh0[hn])continue;
      sb.getWorldQuaternion(_mxq).multiply(MXR.q0[hn]);_mxq.premultiply(MXR.F).multiply(MXR.Fi);_mxq.multiply(R.uh0[hn]);_mxq.premultiply(_mxq2);setWorldQ(hb,_mxq,w);}
    // kalça: yalnızca adımın yükselip alçalması (ileri kayma yok)
    M.nodes.Hips.getWorldPosition(_mxv).sub(MXR.p0);const dy=clamp(_mxv.y*(R.uhb.y/MXR.hipH),-.08,.05);_mxv2.copy(R.uhb);_mxv2.y+=dy;R.root.localToWorld(_mxv2);b.Hips.parent.worldToLocal(_mxv2);
    b.Hips.position.lerp(_mxv2,w);b.Hips.updateMatrixWorld(true);}catch(e){if(!MXR.err){MXR.err=1;console.warn('mxr uygula',e);}}return w0;};}
