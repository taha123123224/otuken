// ================= AK1 v10.30.3: yürürken silah taşıma ve kol duruşu =================
// Yürürken/koşarken kılıç aşağı sarkmaz: tek elli kılıç gövdenin önünde yukarı-ileri tutulur, iki elli kılıç omuza yaslanır,
// hançer ters tutuşta öne alınır. Sol kol adımla birlikte gövdeye yakın sallanır (dirsekler dışa açılmaz).
// Saldırı, beceri ve binicilikte devre dışı; geçişler yumuşak harmanlanır.
const AK={w:new WeakMap()};const _akd=new THREE.Vector3(),_akv=new THREE.Vector3(),_akq=new THREE.Quaternion(),_akq2=new THREE.Quaternion(),_akY=new THREE.Vector3(0,1,0),_ako=new THREE.Vector3();
const AK_CARRY={sword:{ua:[.12,-.92,.3],fa:[.78,.4,.12],bl:[.5,.84,.18]},saber:{ua:[.12,-.92,.3],fa:[.78,.4,.12],bl:[.5,.84,.18]},axe:{ua:[.12,-.92,.3],fa:[.78,.4,.12],bl:[.45,.86,.2]},
  big:{ua:[.25,-.55,.55],fa:[-.1,.95,.2],bl:[-.55,.78,.3]},gaxe:{ua:[.25,-.55,.55],fa:[-.1,.95,.2],bl:[-.55,.78,.3]},spear:{ua:[.12,-.92,.3],fa:[.78,.35,.1],bl:[.25,.96,.1]},
  dagger:{ua:[.08,-.95,.28],fa:[.8,.15,.15],bl:[.35,-.75,.45]},gdag:{ua:[.08,-.95,.28],fa:[.8,.15,.15],bl:[.35,-.75,.45]}};
function akCarry(R,st,dt){const b=R.bones;if(!b||!b.RightArm||!b.RightForeArm||!b.RightHand||!b.LeftArm)return false;
  const sub=R._wsub||(R.wpn&&R.wpn.userData&&R.wpn.userData.sub);const C=AK_CARRY[sub];
  const atk=st.swing>0||!!st.anim||st.cast>0||st.dead;const mt=!!st.mount;const want=!atk?1:0;// 10.35.4: dururken, yürürken, koşarken ve binekte sağ el silahı dik tutar (sol kol koşu animasyonuyla sallanır)
  let w=AK.w.get(R)||0;w+=(want-w)*Math.min(1,(dt||.016)*(want?7:12));AK.w.set(R,w);if(w<.02)return false;
  R.root.updateMatrixWorld(true);const lz=bn=>{bn.getWorldPosition(_akv);R.root.worldToLocal(_akv);return _akv.z>=0?1:-1;};const sA=lz(b.RightArm)>0?1:-1;
  const ph=(st.walk||0)*1.1,sw=Math.sin(ph);
  if(!C&&!mt)return false;
  {// binekte sol el dizginde; yayan iken sol kol animasyona kalır. Sağ el silahı dik ve önde tutar
    if(mt){aimBone(b.LeftArm,b.LeftForeArm,a2Dir(R,.42,-.88,-sA*.12,_akd),w);aimBone(b.LeftForeArm,b.LeftHand,a2Dir(R,.95,-.25,sA*.12,_akd),w);}
    let M=C?(sub==='big'||sub==='gaxe'?{ua:[.1,-.8,.45],fa:[.2,.95,.15],bl:[-.6,.75,.25]}:sub==='dagger'||sub==='gdag'?{ua:[.12,-.95,.25],fa:[.85,-.1,.12],bl:[.4,-.7,.4]}:{ua:[.12,-.94,.3],fa:[.72,.62,.14],bl:[.12,.97,.12]}):null;
    if(M&&!mt&&!(sub==='big'||sub==='gaxe'||sub==='dagger'||sub==='gdag'))M={ua:[.05,-.93,.35],fa:[.5,-.3,.55],bl:[.22,.74,.64]};// yayan: kılıç aşağıda, öne doğru eğik (yatayımsı) tutulur
    if(!M)return true;const bob=mt?Math.sin(ph*2)*.02:Math.abs(sw)*.035;aimBone(b.RightArm,b.RightForeArm,a2Dir(R,M.ua[0],M.ua[1],sA*M.ua[2],_akd),w);aimBone(b.RightForeArm,b.RightHand,a2Dir(R,M.fa[0],M.fa[1]+bob,sA*M.fa[2],_akd),w);
    if(R.hR&&R.hR.H)R.hR.H.updateMatrixWorld(true);
    if(R.wpn){const sc=R.wpn.scale.x||1;const blade=_akv.set(M.bl[0],M.bl[1],sA*M.bl[2]).normalize();_akq.setFromUnitVectors(_akY,blade);_akq.premultiply(_akq2.setFromAxisAngle(blade,sA*Math.PI/2));R.wpn.quaternion.slerp(_akq,w);
      (R.hR?R.hR.grip:b.RightHand).getWorldPosition(_ako);R.root.worldToLocal(_ako);const off=_akd.set(0,(R.wgy||0)*sc,0).applyQuaternion(R.wpn.quaternion);R.wpn.position.copy(_ako.sub(off));}
    return true;}
  // sol kol: gövdeye yakın, adımla karşılıklı salınım
  aimBone(b.LeftArm,b.LeftForeArm,a2Dir(R,.04-sw*.28,-.95,-sA*.16,_akd),w*.85);aimBone(b.LeftForeArm,b.LeftHand,a2Dir(R,.38-sw*.25,-.88,-sA*.06,_akd),w*.85);
  if(!C){aimBone(b.RightArm,b.RightForeArm,a2Dir(R,.04+sw*.28,-.95,sA*.16,_akd),w*.85);aimBone(b.RightForeArm,b.RightHand,a2Dir(R,.38+sw*.25,-.88,sA*.06,_akd),w*.85);return true;}
  const bob=Math.abs(sw)*.04;aimBone(b.RightArm,b.RightForeArm,a2Dir(R,C.ua[0],C.ua[1],sA*C.ua[2],_akd),w);aimBone(b.RightForeArm,b.RightHand,a2Dir(R,C.fa[0],C.fa[1]+bob,sA*C.fa[2],_akd),w);
  if(R.hR&&R.hR.H)R.hR.H.updateMatrixWorld(true);
  if(R.wpn){const sc=R.wpn.scale.x||1;const blade=_akv.set(C.bl[0],C.bl[1]+bob,sA*C.bl[2]).normalize();_akq.setFromUnitVectors(_akY,blade);_akq.premultiply(_akq2.setFromAxisAngle(blade,sA*Math.PI/2));R.wpn.quaternion.slerp(_akq,w);
    (R.hR?R.hR.grip:b.RightHand).getWorldPosition(_ako);R.root.worldToLocal(_ako);const off=_akd.set(0,(R.wgy||0)*sc,0).applyQuaternion(R.wpn.quaternion);R.wpn.position.copy(_ako.sub(off));}
  return true;}
{const ah=animHero;animHero=function(R,st,dt){const r=ah(R,st,dt);try{if(st&&R.bones&&R.pc!==false&&akCarry(R,st,dt)&&R.hc&&typeof hcPose==='function')hcPose(R);}catch(e){if(!AK.err){AK.err=1;AK.errm=String(e&&e.stack).slice(0,400);console.warn('ak1',e);}}return r;};}
