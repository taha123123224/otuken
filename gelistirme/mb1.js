// ================= MONSTERS (10.0.0): a real bear silhouette for Boz Ayı and Yeti, larger wolves =================
// The old bear was one stretched sphere on four sticks. This one has a shoulder hump, heavy rump, a broad head with a
// lighter muzzle, round ears, thick tapered legs and clawed paws: the Metin2 brown bear silhouette, built from primitives.
{const bb0=buildBeast;buildBeast=function(d){if(!d||!d.bear)return bb0(d);
  const S=d.size/16,L=.95*S*1.15,root=new THREE.Group(),body=grp(root),R={root,body,L,d};
  const c1=mat(d.col),c2=mat(d.col2),dk=mat(shade(d.col,-.35)),dk2=mat(shade(d.col,-.6)),claw=mat('#e8e0cc'),nose=mat('#111');
  const legH=L*.28;R.legH=legH;const tor=grp(body,0,legH+L*.14,0);R.tor=tor;
  mesh(USPH,c1,L*.42,L*.27,L*.27,0,0,0,tor);                    // barrel
  mesh(USPH,c1,L*.27,L*.27,L*.27,L*.2,L*.08,0,tor);            // shoulder hump
  mesh(USPH,dk,L*.18,L*.16,L*.2,L*.24,L*.24,0,tor);            // hump ridge (darker fur)
  mesh(USPH,c1,L*.28,L*.26,L*.27,-L*.26,-L*.01,0,tor);         // rump
  mesh(USPH,c2,L*.34,L*.14,L*.2,0,-L*.13,0,tor);               // lighter belly
  mesh(USPH,dk,L*.07,L*.06,L*.07,-L*.52,L*.06,0,tor);          // stub tail
  const head=grp(tor,L*.5,L*.13,0);R.head=head;head.rotation.z=-.12;
  mesh(USPH,c1,L*.2,L*.18,L*.2,0,0,0,head);
  mesh(USPH,c1,L*.12,L*.13,L*.24,-L*.04,-L*.02,0,head);        // jowls
  mesh(USPH,c2,L*.15,L*.09,L*.1,L*.17,-L*.05,0,head);           // muzzle
  mesh(USPH,nose,L*.045,L*.035,L*.05,L*.31,-L*.03,0,head,false);
  mesh(UBOX,dk2,L*.12,L*.015,L*.07,L*.2,-L*.11,0,head,false);    // mouth line
  for(const z of [-.12,.12]){mesh(USPH,c1,L*.06,L*.06,L*.035,-L*.03,L*.16,L*z,head);mesh(USPH,dk2,L*.035,L*.035,L*.02,-L*.02,L*.16,L*z*1.04,head,false);}
  R.eyeM=[mat('#1a1210'),mat('#ff3a2a',{emissive:0xff2010})];R.eyes=[];for(const z of [-.075,.075])R.eyes.push(mesh(USPH,R.eyeM[0],L*.022,L*.022,L*.022,L*.14,L*.06,L*z,head,false));
  R.tail=grp(tor,-L*.52,L*.06,0);
  R.legs=[];for(const [x,z,ph] of [[.26,.15,0],[.26,-.15,Math.PI],[-.26,.15,Math.PI],[-.26,-.15,0]]){const g=grp(body,L*x,legH+L*.06,L*z);
    mesh(USPH,x>0?c1:dk,L*.13,L*.17,L*.12,0,-L*.02,0,g);                 // upper leg
    mesh(UCYL,x>0?c1:dk,L*.085,legH*.9,L*.085,0,-legH*.5,0,g);           // fore/shank
    const paw=mesh(USPH,dk,L*.1,L*.06,L*.1,L*.03,-legH-L*.02,0,g);
    for(const cz of [-.05,0,.05]){const c=mesh(UCONE,claw,L*.016,L*.06,L*.016,L*.12,-legH-L*.04,L*cz,g,false);c.rotation.z=-1.6;}
    R.legs.push({g,ph});}
  if(d.boss){const a=glowSprite('#ff7a3a',L*2.6,root,.25);a.position.y=.1;a.scale.set(L*3,L*1.1,1);R.aura=a;}
  return R;};}
// Spiders: tapered, jointed and bristled legs with a third segment and claw tip, a bristly abdomen and a hairy cephalothorax
{const bs0=buildSpider;buildSpider=function(d){const R=bs0(d);try{const S=R.S,c1=mat(d.col),dk=mat(shade(d.col,-.35)),hr=mat(shade(d.col,.2)),tip=mat(shade(d.col2,-.2));
  const seg=(par,len,r0,r1,m)=>{const g=ogk(`spl${r0.toFixed(3)}_${r1.toFixed(3)}_${len.toFixed(3)}`,()=>{const c=new THREE.CylinderGeometry(r1,r0,len,8);c.rotateZ(-Math.PI/2);c.translate(len/2,0,0);return c;});const o=new THREE.Mesh(g,m);o.castShadow=true;par.add(o);return o;};
  const bristle=ogk('spb',()=>new THREE.ConeGeometry(1,1,4));
  for(const L of R.legs){for(const ch of [...L.fem.children])if(ch.isMesh)ch.visible=false;for(const ch of [...L.kn.children])if(ch.isMesh&&ch.geometry===UBOX)ch.visible=false;
    seg(L.fem,.54*S,.075*S,.05*S,c1);seg(L.kn,.46*S,.05*S,.034*S,dk);
    for(let k=0;k<4;k++){const b=new THREE.Mesh(bristle,hr);b.scale.set(.012*S,.08*S,.012*S);b.position.set((.1+k*.12)*S,.05*S,0);b.rotation.z=-.5;L.fem.add(b);}
    const ta=grp(L.kn,.46*S,0,0);ta.rotation.z=.55;seg(ta,.3*S,.034*S,.012*S,dk);const t=new THREE.Mesh(bristle,tip);t.scale.set(.018*S,.08*S,.018*S);t.position.set(.33*S,0,0);t.rotation.z=-Math.PI/2;ta.add(t);}
  const ab=R.ab;for(let k=0;k<26;k++){const a=k*2.399,y=((k*.37)%1)*2-1,r=Math.sqrt(1-y*y);const n=new THREE.Vector3(r*Math.cos(a)*.9,Math.abs(y),r*Math.sin(a));if(n.y<.15)continue;
    const b=new THREE.Mesh(bristle,hr);b.scale.set(.02*S,.1*S,.02*S);b.position.set(-.4*S+n.x*.5*S,.1*S+n.y*.4*S,n.z*.42*S);b.quaternion.setFromUnitVectors(new THREE.Vector3(0,1,0),n.normalize());ab.add(b);}
  for(let k=0;k<10;k++){const b=new THREE.Mesh(bristle,hr);b.scale.set(.015*S,.07*S,.015*S);b.position.set((.0+((k*.29)%1)*.3)*S,.17*S,((k*.53)%1-.5)*.36*S);b.rotation.x=((k*.71)%1-.5)*.8;R.tor.add(b);}
  }catch(e){console.warn('spider',e);}return R;};}
