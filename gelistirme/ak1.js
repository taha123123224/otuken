// ================= AK1 v10.36.0: dururken ve koşarken silah taşıma ve kol duruşu =================
// Dururken: tek elli kılıç kalça yanında yukarı-dışa (10.35.9 referans duruşu), iki elli kılıç omuza yakın, hançer ters tutuşta.
// Koşarken (10.36.0 kılıçlı Mixamo Running.fbx): sağ ve sol kol animasyonun kendi kılıçlı koşu hareketini oynar;
// kılıç avuç içine (ualWeaponQ, Running.fbx kabza açısı -2.10 rad) kilitlenir ve adımla doğal biçimde taşınır.
// Saldırı, beceri, takla, boşta gösteri hareketleri ve ölümde devre dışı kalır; tüm geçişler yumuşak harmanlanır.
const AK={w:new WeakMap()};const _akd=new THREE.Vector3(),_akv=new THREE.Vector3(),_akq=new THREE.Quaternion(),_akq2=new THREE.Quaternion(),_akq3=new THREE.Quaternion(),_akY=new THREE.Vector3(0,1,0),_ako=new THREE.Vector3();
const AK_CARRY={sword:{ua:[.12,-.92,.3],fa:[.78,.4,.12],bl:[.5,.84,.18]},moon:{ua:[.12,-.92,.3],fa:[.78,.4,.12],bl:[.5,.84,.18]},poison:{ua:[.12,-.92,.3],fa:[.78,.4,.12],bl:[.5,.84,.18]},
  saber:{ua:[.12,-.92,.3],fa:[.78,.4,.12],bl:[.5,.84,.18]},axe:{ua:[.12,-.92,.3],fa:[.78,.4,.12],bl:[.45,.86,.2]},
  big:{ua:[.25,-.55,.55],fa:[-.1,.95,.2],bl:[-.55,.78,.3]},gaxe:{ua:[.25,-.55,.55],fa:[-.1,.95,.2],bl:[-.55,.78,.3]},spear:{ua:[.12,-.92,.3],fa:[.78,.35,.1],bl:[.25,.96,.1]},
  dagger:{ua:[.08,-.95,.28],fa:[.8,.15,.15],bl:[.35,-.75,.45]},gdag:{ua:[.08,-.95,.28],fa:[.8,.15,.15],bl:[.35,-.75,.45]}};
// Koşu animasyonunda sağ avuç içindeki kabza açısı (Running.fbx Maria_sword dinlenme açısı: -2.10 rad; hançerde ters tutuş: +1.04 rad)
const AK_RUN_TH={sword:-2.1,moon:-2.1,poison:-2.1,saber:-2.1,axe:-2.1,big:-2.1,gaxe:-2.1,spear:-2.1,mace:-2.1,blade:-2.1,dagger:1.04,gdag:1.04};
function akCarry(R,st,dt){const b=R.bones;if(!b||!b.RightArm||!b.RightForeArm||!b.RightHand||!b.LeftArm)return false;
  const sub=R._wsub||(R.wpn&&R.wpn.userData&&R.wpn.userData.sub);const C=AK_CARRY[sub];
  const clip=(R.U&&R.U.on)||(R.MXU&&R.MXU.on);
  const atk=st.swing>0||!!st.anim||st.cast>0||st.dead||clip;const mt=!!st.mount;const want=!atk?1:0;
  let w=AK.w.get(R)||0;w+=(want-w)*Math.min(1,(dt||.016)*(want?7:16));AK.w.set(R,w);if(w<.02)return false;
  if(!C&&!mt)return false;
  R.root.updateMatrixWorld(true);const lz=bn=>{bn.getWorldPosition(_akv);R.root.worldToLocal(_akv);return _akv.z>=0?1:-1;};const sA=lz(b.RightArm)>0?1:-1;
  const ph=(st.walk||0)*1.1,sw=Math.sin(ph);
  if(mt){aimBone(b.LeftArm,b.LeftForeArm,a2Dir(R,.42,-.88,-sA*.12,_akd),w);aimBone(b.LeftForeArm,b.LeftHand,a2Dir(R,.95,-.25,sA*.12,_akd),w);}
  let M=C?(sub==='big'||sub==='gaxe'?{ua:[.1,-.8,.45],fa:[.2,.95,.15],bl:[-.6,.75,.25]}:sub==='dagger'||sub==='gdag'?{ua:[.12,-.95,.25],fa:[.85,-.1,.12],bl:[.4,-.7,.4]}:{ua:[.12,-.94,.3],fa:[.72,.62,.14],bl:[.12,.97,.12]}):null;
  if(M&&!mt&&!(sub==='big'||sub==='gaxe'||sub==='dagger'||sub==='gdag'))M={ua:[.05,-.93,.35],fa:[.5,-.3,.55],bl:[.22,.74,.64]};// yayan dururken: kalça yanında, yukarı-dışa açık
  if(!M)return true;const bob=mt?Math.sin(ph*2)*.02:Math.abs(sw)*.035;
  const rth=!mt?AK_RUN_TH[sub]:null;
  const rw=rth!=null&&R.MX&&R.hR&&typeof ualWeaponQ==='function'?clamp(R.MX.ew||0,0,1):0,wa=w*(1-rw);
  if(wa>.005){aimBone(b.RightArm,b.RightForeArm,a2Dir(R,M.ua[0],M.ua[1],sA*M.ua[2],_akd),wa);aimBone(b.RightForeArm,b.RightHand,a2Dir(R,M.fa[0],M.fa[1]+bob,sA*M.fa[2],_akd),wa);}
  if(R.hR&&R.hR.H)R.hR.H.updateMatrixWorld(true);
  if(R.wpn){const sc=R.wpn.scale.x||1;const blade=_akv.set(M.bl[0],M.bl[1],sA*M.bl[2]).normalize();_akq.setFromUnitVectors(_akY,blade);_akq.premultiply(_akq2.setFromAxisAngle(blade,sA*Math.PI/2));
    if(rw>.001){R.root.getWorldQuaternion(_akq3).invert();_akq3.multiply(ualWeaponQ(R,R.hR,rth,_akq2));_akq.slerp(_akq3,rw);}
    R.wpn.quaternion.slerp(_akq,w);
    (R.hR?R.hR.grip:b.RightHand).getWorldPosition(_ako);R.root.worldToLocal(_ako);const off=_akd.set(0,(R.wgy||0)*sc,0).applyQuaternion(R.wpn.quaternion);R.wpn.position.copy(_ako.sub(off));}
  return true;}
{const ah=animHero;animHero=function(R,st,dt){const r=ah(R,st,dt);try{if(st&&R.bones&&R.pc!==false&&akCarry(R,st,dt)&&R.hc&&typeof hcPose==='function')hcPose(R);}catch(e){if(!AK.err){AK.err=1;AK.errm=String(e&&e.stack).slice(0,400);console.warn('ak1',e);}}return r;};}
