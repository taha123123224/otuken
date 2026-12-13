// ================= GN1 v10.11: kadın ve erkek karakterlerin yürüyüşü ayrı =================
// Gövde artık aynı iskelet kopyası gibi yürümez:
// · kadın: kalça adım ritminde yana ve öne doğru salınır (adım başına bir kez), omuzlar ters yönde dengeler, beklerken ağırlık tek kalçada
// · erkek: kalça sabit, omuzlar daha geniş açıyla döner, adımlar daha ağır (hafif öne eğik gövde)
// Ofsetler karışım (UAL/Mixamo) bittikten sonra, görünen gövdeye aktarılmadan önce iskelet kemiklerine eklenir.
const _gq=new THREE.Quaternion(),_gq2=new THREE.Quaternion(),_gq3=new THREE.Quaternion(),_gqR=new THREE.Quaternion(),_gAx=new THREE.Vector3(),_gE=new THREE.Euler();
function gnRot(R,bone,rx,ry,rz){if(!bone||!bone.parent)return;R.root.getWorldQuaternion(_gqR);_gE.set(rx,ry,rz,'YXZ');_gq.setFromEuler(_gE);
  _gq.premultiply(_gqR).multiply(_gq3.copy(_gqR).invert());bone.parent.getWorldQuaternion(_gq2);const pi=_gq3.copy(_gq2).invert();
  bone.quaternion.premultiply(_gq2).premultiply(_gq).premultiply(pi);}
function gnGait(R,st,dt){if(!R||!R.hc||!R.bones||!R.bones.Hips||st.mount||st.dead||!R.hc.sx)return;const b=R.bones,f=R.hc.sx==='f';
  const busy=st.anim||st.swing>0||st.cast>0;const mv=st.moving&&!busy?1:0;R._gm=(R._gm||0)+(mv-(R._gm||0))*Math.min(1,dt*8);R._gi=(R._gi||0)+((st.moving||busy?0:1)-(R._gi||0))*Math.min(1,dt*3);
  const m=R._gm,id=R._gi,ph=(st.walk||0);if(m<.01&&id<.01)return;
  const mxOn=!!(R.MX&&R.MX.ew>.15),um=mxOn?0:m;
  if(f){const sw=Math.sin(ph),yw=Math.cos(ph);
    gnRot(R,b.Hips,0,yw*.13*um,sw*.075*um+id*.045);
    gnRot(R,b.Spine,0,-yw*.1*um,-sw*.05*um-id*.03);
    gnRot(R,b.Spine2||b.Spine1,0,-yw*.05*um,-id*.02);
    gnRot(R,b.Neck,0,0,-sw*.025*um);
    gnRot(R,b.LeftArm,0,0,-.08*um-.05*id);gnRot(R,b.RightArm,0,0,.08*um+.05*id);}
  else{const yw=Math.cos(ph);
    // +X ileri ekseninde öne eğilme Z ekseni etrafındadır (rz < 0); Mixamo koşusunda faz dışı gövde bükmesi uygulanmaz
    gnRot(R,b.Spine,0,-yw*.045*um,-.045*m);gnRot(R,b.Spine2||b.Spine1,0,-yw*.08*um,0);
    if(b.Neck)gnRot(R,b.Neck,0,0,.03*m);
    if(!mxOn){gnRot(R,b.LeftArm,0,0,.04*um+.03*id);gnRot(R,b.RightArm,0,0,-.04*um-.03*id);}}}
{const ah=animHero;animHero=function(R,st,dt){const r=ah(R,st,dt);try{gnGait(R,st,Math.min(.05,typeof FRAMEDT!=='undefined'&&FRAMEDT>0?FRAMEDT:.016));}catch(e){}return r;};}
