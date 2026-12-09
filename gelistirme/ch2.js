// ================= CLASS OUTFITS (9.5.0): every class gets its own silhouette =================
// Plate knight (Savaşçı), wrapped shadow (Ninja), dark-rune warlock (Sura), robed spirit caller (Şaman).
// Pieces ride on the bones of the visible body; sizes come from the body's own shoulder span so male and female both fit.
const _OG=new Map();const ogk=(k,f)=>{let g=_OG.get(k);if(!g){g=f();_OG.set(k,g);}return g;};
function hcFrame(R,bone,org,ydir){const F=R.hc.fwd,y=ydir.clone().normalize();const z=F.clone().sub(y.clone().multiplyScalar(F.dot(y)));if(z.lengthSq()<1e-6)z.set(0,0,1);z.normalize();
  const x=new THREE.Vector3().crossVectors(y,z);const m=new THREE.Matrix4().makeBasis(x,y,z).setPosition(org);const g=new THREE.Group();bone.updateMatrixWorld(true);
  new THREE.Matrix4().copy(bone.matrixWorld).invert().multiply(m).decompose(g.position,g.quaternion,g.scale);bone.add(g);return g;}
function hcOutfit(R,o){if(!R.hc||!o.pc)return;const B=R.hc.bones,W=n=>B[n]?B[n].getWorldPosition(new THREE.Vector3()):null;R.root.updateMatrixWorld(true);
  const ar=W('upperarm_r'),al=W('upperarm_l');if(!ar||!al)return;const u=ar.distanceTo(al),UP=new THREE.Vector3(0,1,0);
  R.hc.fwd=new THREE.Vector3().crossVectors(UP,ar.clone().sub(al).normalize()).normalize();
  const fr=(n,dir)=>B[n]?hcFrame(R,B[n],W(n),dir||UP):null;
  const seg=(n,c)=>{if(!B[n]||!B[c])return [null,0];const a=W(n),b=W(c);return [hcFrame(R,B[n],a,b.clone().sub(a)),a.distanceTo(b)];};
  const K=o.cls+(R.hc.sx||'m'),add=(g,geo,m,x,y,z,rx,ry,rz,sx,sy,sz)=>{if(!g)return null;const me=new THREE.Mesh(geo,m);me.position.set(x||0,y||0,z||0);me.rotation.set(rx||0,ry||0,rz||0);if(sx!=null)me.scale.set(sx,sy==null?sx:sy,sz==null?sx:sz);me.castShadow=true;me.userData.noSnow=1;g.add(me);return me;};
  const cyl=(a,b,h,s,open)=>ogk(`c${a.toFixed(3)}_${b.toFixed(3)}_${h.toFixed(3)}_${s}_${open?1:0}`,()=>new THREE.CylinderGeometry(a,b,h,s||16,1,!!open));
  const hemi=r=>ogk('h'+r.toFixed(3),()=>new THREE.SphereGeometry(r,20,10,0,TAU,0,Math.PI/2));
  const tor=(r,t,arc)=>ogk(`t${r.toFixed(3)}_${t.toFixed(3)}_${arc||0}`,()=>new THREE.TorusGeometry(r,t,8,28,arc||TAU));
  const box=(a,b,c)=>ogk(`b${a.toFixed(3)}_${b.toFixed(3)}_${c.toFixed(3)}`,()=>new THREE.BoxGeometry(a,b,c));
  const cone=(r,h)=>ogk(`k${r.toFixed(3)}_${h.toFixed(3)}`,()=>new THREE.ConeGeometry(r,h,10));
  const lat=(k,pts)=>ogk(k+u.toFixed(3),()=>new THREE.LatheGeometry(pts.map(([r,y])=>new THREE.Vector2(r*u,y*u)),26));
  const sph=r=>ogk('s'+r.toFixed(3),()=>new THREE.SphereGeometry(r,14,10));
  const pln=(a,b)=>ogk(`p${a.toFixed(3)}_${b.toFixed(3)}`,()=>{const g=new THREE.PlaneGeometry(a,b,1,6);const p=g.attributes.position;for(let i=0;i<p.count;i++){const t=(p.getY(i)+b/2)/b;p.setZ(i,Math.sin((1-t)*Math.PI*.5)*a*.18);}g.computeVertexNormals();return g;});
  const c=o.cls,sides=[['r',1],['l',-1]];
  if(c==='war'){const _P=EQ_MET[Math.min(8,o.plate!=null?o.plate:1)],st=eqMat(_P.b,{r:.3}),dk=eqMat(shade(_P.b,-.45),{r:.38}),gd=eqMat(_P.t,{r:.24}),lamM=eqLamMat(_P.b,14,6),lamT=eqLamMat(_P.b,3,2),fur=hmat('#5e4530',{r:1}),red=hmat('#7a1a16',{r:.7,ds:1});
    const T=fr('spine_03');const lath=ogk('cuir'+u.toFixed(3),()=>new THREE.LatheGeometry([[.38,-.68],[.41,-.6],[.44,-.42],[.49,-.2],[.52,0],[.5,.14],[.43,.24],[.3,.3]].map(([r,y])=>new THREE.Vector2(r*u,y*u)),26));
    add(T,lath,lamM,0,-.0*u,.03*u,0,0,0,1,1,.72);try{const mr=eqMirror(_P);mr.scale.setScalar(u*2.3);mr.position.set(0,-.06*u,.375*u);T.add(mr);}catch(e){}for(const [y,r] of [[-.44,.455],[-.53,.43],[-.62,.405]])add(T,tor(r*u,.022*u),dk,0,y*u,.03*u,Math.PI/2,0,0,1,.72,1);
    add(T,box(.05*u,.36*u,.04*u),gd,0,-.44*u,.33*u);
    add(T,tor(.47*u,.035*u),gd,0,-.66*u,.02*u,Math.PI/2,0,0,1,.76,1);add(T,tor(.44*u,.03*u),gd,0,.2*u,.02*u,Math.PI/2,0,0,1,.74,1);
    const N=fr('neck_01');add(N,tor(.33*u,.13*u),fur,0,-.1*u,-.02*u,Math.PI/2,0,0,1,.85,.55);
    for(const [s,sg] of sides){const P=fr('upperarm_'+s);for(let k=0;k<3;k++)add(P,hemi(.3*u*(1-k*.13)),k?dk:st,sg*.06*u,(.06-k*.11)*u,0,0,0,-sg*.35,1.1,.8,1.05);
      add(P,tor(.3*u,.025*u),gd,sg*.06*u,.06*u,0,Math.PI/2,0,-sg*.35,1.1,1.05,1);
      const [G,gl]=seg('lowerarm_'+s,'hand_'+s);add(G,cyl(.15*u,.12*u,gl*.62,14),st,0,gl*.6,0);add(G,tor(.15*u,.03*u),gd,0,gl*.92,0,Math.PI/2);
      const [L,ll]=seg('calf_'+s,'foot_'+s);add(L,cyl(.2*u,.16*u,ll*.7,16),st,0,ll*.45,.015*u);add(L,box(.06*u,ll*.66,.05*u),gd,0,ll*.45,.2*u);add(L,sph(.17*u),dk,0,.02*ll,.08*u,0,0,0,1,1,.8);
      const [H,hl]=seg('thigh_'+s,'calf_'+s);add(H,box(.42*u,hl*.42,.05*u),lamT,0,hl*.2,.27*u,-.12);add(H,box(.06*u,hl*.4,.07*u),gd,0,hl*.2,.3*u,-.12);add(H,box(.05*u,hl*.42,.36*u),dk,sg*.25*u,hl*.2,.03*u);}
    const Pv=fr('pelvis');add(Pv,tor(.44*u,.06*u),hmat('#3a2618',{r:.8}),0,.05*u,0,Math.PI/2,0,0,1,.78,1);add(Pv,box(.16*u,.16*u,.06*u),gd,0,.05*u,.36*u);
    add(Pv,pln(.5*u,.8*u),red,0,-.42*u,-.33*u,.1,Math.PI);}
  else if(c==='nin'){const blk=hmat('#17171c',{r:.85,ds:1}),lea=hmat('#5a3a26',{r:.7}),lea2=hmat('#24180f',{r:.8}),wrap=hmat('#3a3a42',{r:.9}),red=hmat('#b3141c',{r:.75,ds:1}),lac=hmat('#5a0c10',{metal:1,r:.3}),ir=hmat('#8a8f98',{metal:1,r:.35});
    const Hd=fr('Head');add(Hd,cyl(.3*u,.27*u,.24*u,18,true),blk,0,.17*u,.02*u,0,0,0,1,1,1.05).geometry=ogk('nmask'+u.toFixed(3),()=>new THREE.CylinderGeometry(.3*u,.27*u,.24*u,18,1,true,-Math.PI*.55,Math.PI*1.1));
    add(Hd,tor(.29*u,.035*u),red,0,.42*u,0,Math.PI/2+.12,0,0,1,1.05,1);add(Hd,pln(.09*u,.6*u),red,.05*u,.25*u,-.3*u,.5,Math.PI,.2);add(Hd,pln(.08*u,.5*u),red,-.05*u,.28*u,-.3*u,.6,Math.PI,-.25);
    // light leather cuirass with lacquered plates and a crossed harness
    const T=fr('spine_03');add(T,lat('nvest',[[.36,-.66],[.39,-.5],[.44,-.28],[.48,-.06],[.47,.12],[.4,.22],[.28,.27]]),lea,0,0,.02*u,0,0,0,1.02,1,.74);
    for(let k=0;k<3;k++)add(T,box(.46*u,.09*u,.05*u),lac,0,(-.5+k*.11)*u,.3*u,-.08,0,0);
    for(const sg of [-1,1])add(T,box(.07*u,.9*u,.04*u),lea2,0,-.2*u,.335*u,0,0,sg*.62);add(T,cyl(.07*u,.07*u,.04*u,12),ir,0,-.2*u,.36*u,Math.PI/2);
    add(T,box(.07*u,.9*u,.04*u),lea2,0,-.2*u,-.3*u,0,0,.62);
    const N=fr('neck_01');add(N,tor(.27*u,.07*u),red,0,-.02*u,0,Math.PI/2,0,0,1,.9,.8);add(N,pln(.16*u,1.0*u),red,.09*u,-.5*u,-.3*u,.38,Math.PI,.1);
    const Pv=fr('pelvis');add(Pv,tor(.43*u,.07*u),red,0,.06*u,0,Math.PI/2,0,0,1,.8,1);add(Pv,pln(.14*u,.6*u),red,.22*u,-.22*u,.28*u,-.12,0,.15);add(Pv,pln(.12*u,.5*u),red,.3*u,-.18*u,.24*u,-.1,0,.3);
    add(Pv,box(.12*u,.16*u,.08*u),lac,-.3*u,-.02*u,.22*u);add(Pv,box(.12*u,.16*u,.08*u),lac,.32*u,-.02*u,.18*u);
    for(const sg of [-1,1])add(Pv,pln(.3*u,.34*u),lea,sg*.3*u,-.16*u,.05*u,0,sg*Math.PI/2,0);
    for(const [s,sg] of sides){const P=fr('upperarm_'+s);for(let k=0;k<2;k++)add(P,hemi(.25*u*(1-k*.15)),k?lea2:lac,sg*.05*u,(.05-k*.1)*u,0,0,0,-sg*.4,1.1,.6,1);
      const [G,gl]=seg('lowerarm_'+s,'hand_'+s);for(let k=0;k<5;k++)add(G,tor(.12*u-k*.004*u,.028*u),wrap,0,gl*(.3+k*.14),0,Math.PI/2+(k%2?.15:-.15));add(G,box(.05*u,gl*.5,.06*u),lac,0,gl*.6,-.13*u);
      const [L,ll]=seg('calf_'+s,'foot_'+s);for(let k=0;k<6;k++)add(L,tor(.13*u-k*.006*u,.03*u),wrap,0,ll*(.35+k*.11),0,Math.PI/2+(k%2?.18:-.18));add(L,sph(.13*u),lac,0,ll*.02,.07*u,0,0,0,1,1,.7);}}
  else if(c==='sura'){// Metin2-style novice sura: bare muscled torso in a black harness with an iron ring, one great curved pauldron,
    // a grey feather mantle, red clawed gauntlets, a heavy belt with a red sash and dark leather war-skirt
    const skin=hmat('#c09a82',{r:.7}),sk2=hmat('#a8826c',{r:.75}),blk=hmat('#16131a',{r:.55}),lea=hmat('#2c2024',{r:.7,ds:1}),ir=hmat('#4a4450',{metal:1,r:.3}),ir2=hmat('#6e6676',{metal:1,r:.25}),
      red=hmat('#8e1a16',{r:.55}),red2=hmat('#5a0e0c',{r:.6,ds:1}),gd=hmat('#c9a24f',{metal:1,r:.3}),fth=hmat('#b8b4ae',{r:.9,ds:1}),fth2=hmat('#8a8680',{r:.9,ds:1}),gl=hmat('#3a1050',{r:.4,em:0x9a30ff}),claw=hmat('#e8dcc0',{r:.5});
    const T=fr('spine_03');add(T,lat('ssk',[[.35,-.66],[.38,-.52],[.41,-.34],[.46,-.14],[.49,.02],[.47,.15],[.4,.24],[.28,.3]]),skin,0,0,.02*u,0,0,0,1,1,.7);
    for(const sg of [-1,1]){add(T,sph(.2*u),sk2,sg*.17*u,.02*u,.22*u,0,0,sg*.15,1.2,.55,.28);for(let k=0;k<3;k++)add(T,sph(.075*u),sk2,sg*.075*u,(-.24-k*.13)*u,.27*u-k*.012*u,0,0,0,1,.75,.45);}
    for(const sg of [-1,1]){add(T,box(.09*u,1.0*u,.04*u),blk,0,-.17*u,.345*u,-.06,0,sg*.6);add(T,box(.075*u,1.0*u,.035*u),blk,0,-.17*u,-.31*u,.08,0,sg*.6);}
    add(T,tor(.085*u,.025*u),ir2,0,-.17*u,.36*u);add(T,cyl(.05*u,.05*u,.03*u,10),blk,0,-.17*u,.355*u,Math.PI/2);
    add(T,box(.03*u,.08*u,.01*u),gl,.0,.1*u,.33*u,0,0,.5);add(T,box(.03*u,.08*u,.01*u),gl,.04*u,.1*u,.33*u,0,0,-.5);
    const N=fr('neck_01');for(let k=0;k<9;k++){const a=(k/8-.5)*2.6;add(N,pln(.16*u,.5*u),k%2?fth:fth2,.3*u+Math.sin(a)*.1*u,-.22*u,Math.cos(a)*.16*u-.02*u,.2,Math.PI/2+a*.5,-.9);}
    add(N,tor(.27*u,.05*u),fth2,.03*u,-.08*u,0,Math.PI/2,0,-.25,1,.9,.8);
    const Hd=fr('Head');for(const sg of [-1,1])add(Hd,box(.012*u,.12*u,.012*u),hmat('#3a1840',{r:.6}),sg*.1*u,.14*u,.27*u,.25,0,sg*.25);
    for(const [s,sg] of sides){const P=fr('upperarm_'+s);
      if(s==='l'){for(let k=0;k<4;k++)add(P,hemi(.29*u*(1-k*.12)),k%2?ir2:ir,sg*.06*u,(.06-k*.09)*u,0,0,0,-sg*.42,1.15,.6,1.05);
        for(let k=0;k<4;k++){const c=add(P,tor(.18*u,.045*u),ir2,sg*(.14+k*.04)*u,(.24-k*.02)*u,(k-1.5)*.13*u,0,Math.PI/2,0);c.geometry=ogk('scurv'+u.toFixed(3),()=>new THREE.TorusGeometry(.18*u,.045*u,6,12,Math.PI*.7));c.rotation.set(Math.PI/2,0,-sg*(.6+k*.1));}
        add(P,tor(.29*u,.02*u),gl,sg*.06*u,.06*u,0,Math.PI/2,0,-sg*.42,1.15,1.05,1);}
      else{for(let k=0;k<7;k++){const a=(k/6-.5)*2.2;add(P,pln(.14*u,.42*u),k%2?fth:fth2,sg*(.1+Math.cos(a)*.05)*u,.02*u,Math.sin(a)*.18*u,0,0,-sg*(.5+Math.abs(a)*.15));}
        add(P,cyl(.17*u,.15*u,.12*u,12),lea,sg*.02*u,-.12*u,0);}
      const [Ua,ul]=seg('upperarm_'+s,'lowerarm_'+s);add(Ua,cyl(.13*u,.12*u,ul*.55,12),skin,0,ul*.55,0);
      const [G,gln]=seg('lowerarm_'+s,'hand_'+s);add(G,cyl(.16*u,.12*u,gln*.68,12),red,0,gln*.62,0);add(G,tor(.155*u,.025*u),gd,0,gln*.3,0,Math.PI/2);for(const z of [-1,0,1]){const c=add(G,cone(.03*u,.14*u),claw,z*.06*u,gln*.62,-.15*u,-Math.PI/2.3,0,0);}
      const Hn=fr('hand_'+s);for(const z of [-1,0,1])add(Hn,cone(.022*u,.16*u),claw,z*.05*u,.22*u,.06*u,.25,0,0);add(Hn,box(.2*u,.12*u,.14*u),red2,0,.08*u,0);
      const [Th,tl]=seg('thigh_'+s,'calf_'+s);add(Th,cyl(.2*u,.16*u,tl*.95,12),lea,0,tl*.5,0);add(Th,pln(.32*u,tl*1.3),red2,sg*.06*u,tl*.6,.2*u,-.05,0,0);add(Th,pln(.34*u,tl*1.6),lea,sg*.04*u,tl*.75,-.2*u,-.06,Math.PI,0);
      const [L,ll]=seg('calf_'+s,'foot_'+s);add(L,cyl(.16*u,.13*u,ll*.6,12),ir,0,ll*.55,.01*u);add(L,sph(.11*u),ir2,0,ll*.06,.1*u,0,0,0,1,1,.7);add(L,cone(.04*u,.16*u),ir2,0,ll*.08,.17*u,Math.PI/2.2);}
    const Pv=fr('pelvis');add(Pv,cyl(.42*u,.43*u,.16*u,24),blk,0,.08*u,0,0,0,0,1,1,.8);add(Pv,box(.2*u,.17*u,.06*u),gd,0,.08*u,.35*u);add(Pv,sph(.05*u),gl,0,.08*u,.39*u);
    add(Pv,pln(.22*u,.75*u),red,-.14*u,-.32*u,.33*u,-.08,0,.12);add(Pv,pln(.16*u,.6*u),red2,-.24*u,-.26*u,.3*u,-.08,0,.3);}
  else if(c==='sham'){const wh=hmat('#efe6d2',{r:.85,ds:1}),te=hmat('#1d7a6c',{r:.8,ds:1}),te2=hmat('#13564c',{r:.8,ds:1}),gd=hmat('#d8ae55',{metal:1,r:.3}),gem=hmat('#2fc0b0',{r:.25,em:0x0c4a44}),bd=[hmat('#2fc0b0',{r:.3}),hmat('#c0402a',{r:.3}),hmat('#e8d8a0',{r:.3})];
    // layered priest robe: fitted bodice, gold breast ornament, short mantle, bell sleeves, sash and a feathered circlet
    const T=fr('spine_03');add(T,lat('srobe',[[.42,-.7],[.42,-.55],[.43,-.36],[.47,-.14],[.49,.04],[.46,.16],[.38,.25],[.27,.3]]),wh,0,0,.02*u,0,0,0,1,1,.74);
    add(T,box(.2*u,.95*u,.04*u),te,0,-.25*u,.34*u,-.05);for(const sg of [-1,1])add(T,box(.025*u,.95*u,.03*u),gd,sg*.1*u,-.25*u,.355*u,-.05);
    add(T,tor(.13*u,.025*u),gd,0,-.05*u,.36*u);add(T,sph(.07*u),gem,0,-.05*u,.36*u,0,0,0,1,1,.6);for(let k=0;k<6;k++){const a=k/6*TAU;add(T,sph(.025*u),gd,Math.cos(a)*.17*u,-.05*u+Math.sin(a)*.17*u,.35*u);}
    add(T,tor(.46*u,.035*u),gd,0,-.62*u,.02*u,Math.PI/2,0,0,1,.76,1);add(T,tor(.46*u,.05*u),te2,0,-.55*u,.02*u,Math.PI/2,0,0,1,.76,1);
    const N=fr('neck_01');add(N,cyl(.22*u,.46*u,.24*u,24,true),te,0,-.14*u,0,0,0,0,1,1,.8);add(N,tor(.46*u,.022*u),gd,0,-.26*u,0,Math.PI/2,0,0,1,.8,1);
    for(let k=0;k<11;k++){const a=Math.PI*(.2+k*.6/10);add(N,sph(.032*u),bd[k%3],Math.cos(a)*.24*u,-.3*u-Math.sin(a)*.16*u,.25*u-Math.abs(Math.cos(a))*.04*u);}
    const Hd=fr('Head');add(Hd,tor(.28*u,.03*u),gd,0,.4*u,0,Math.PI/2+.1,0,0,1,1.05,1);add(Hd,sph(.05*u),gem,0,.42*u,.28*u);
    for(let k=0;k<5;k++){const a=(k-2)*.3;add(Hd,pln(.09*u,.5*u),k%2?te:wh,Math.sin(a)*.22*u,.62*u,-.2*u-Math.cos(a)*.04*u,-.35,0,-a*.8);}
    const Pv=fr('pelvis');for(const [sd,sg] of sides){const [Th,tl]=seg('thigh_'+sd,'calf_'+sd);add(Th,pln(.36*u,tl*2.1),te,sg*.03*u,tl*.98,.2*u,0,0,0);add(Th,pln(.36*u,tl*2.1),te,sg*.03*u,tl*.98,-.2*u,0,Math.PI,0);
      add(Th,pln(.3*u,tl*2.0),wh,sg*.2*u,tl*.95,0,0,sg*Math.PI/2,0);add(Th,box(.03*u,tl*2,.02*u),gd,sg*.17*u,tl*.98,.22*u);}
    add(Pv,tor(.44*u,.07*u),gd,0,.05*u,0,Math.PI/2,0,0,1,.8,1);add(Pv,pln(.2*u,1.1*u),te2,0,-.5*u,.38*u,-.05,0,0);add(Pv,box(.04*u,.2*u,.04*u),gd,0,-1.0*u,.4*u);
    for(const [s,sg] of sides){const P=fr('upperarm_'+s);add(P,hemi(.25*u),te,sg*.04*u,.03*u,0,0,0,-sg*.35,1.1,.6,1);add(P,tor(.25*u,.02*u),gd,sg*.04*u,.03*u,0,Math.PI/2,0,-sg*.35,1.1,1,1);
      const [G,gl]=seg('lowerarm_'+s,'hand_'+s);add(G,cyl(.13*u,.3*u,gl*.62,18,true),wh,0,gl*.6,0);add(G,tor(.3*u,.025*u),gd,0,gl*.91,0,Math.PI/2);add(G,tor(.27*u,.04*u),te,0,gl*.84,0,Math.PI/2);}}
  if(R._bf)for(const k in R._bf)R._bf[k].traverse(m=>{if(m.isMesh)m.visible=false;});
  R.hc.outfit=1;}
{const ha0=hcAttach;hcAttach=function(R,o){ha0(R,o);try{hcOutfit(R,o);}catch(e){console.warn('outfit',e);}};}
