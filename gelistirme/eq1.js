// ================= EKİPMAN v1 (10.8.0): kasklar, lamel zırh, pelerin, gerçek metal =================
// Kasklar beş tasarım (deri kalpak · demir sivri miğfer · kartal miğferi · ejder miğferi · buzul miğferi), savaşçıya Türk usulü
// lamel zırh ve göğüs aynası, dokuma pelerin (astar, motifli bordür, bozkurt arması, rüzgârda dalgalanma). Metaller çekiç
// dövmesi normal haritası ve ortam yansımasıyla; renkler seviyeye göre gerçek metal tonlarında (boya rengi değil).
const EQ={tex:{},mat:new Map(),uT:{value:0}};
function eqNoise(S,oct,seed){const h=new Float32Array(S*S);let amp=1,tot=0;for(let o=0;o<oct;o++){const g=4<<o,r=new Float32Array((g+1)*(g+1));for(let i=0;i<r.length;i++)r[i]=hash(i*7+o*131+seed,o*17+seed*3);
    for(let i=0;i<=g;i++){r[g*(g+1)+i]=r[i];r[i*(g+1)+g]=r[i*(g+1)];}
    for(let y=0;y<S;y++)for(let x=0;x<S;x++){const fx=x/S*g,fy=y/S*g,ix=fx|0,iy=fy|0,tx=fx-ix,ty=fy-iy,sx=tx*tx*(3-2*tx),sy=ty*ty*(3-2*ty);
      const a=r[iy*(g+1)+ix],b=r[iy*(g+1)+ix+1],c=r[(iy+1)*(g+1)+ix],d=r[(iy+1)*(g+1)+ix+1];h[y*S+x]+=amp*(a+(b-a)*sx+(c-a)*sy+(a-b-c+d)*sx*sy);}
    tot+=amp;amp*=.5;}for(let i=0;i<h.length;i++)h[i]/=tot;return h;}
function eqNormalTex(h,S,str){const c=document.createElement('canvas');c.width=c.height=S;const g=c.getContext('2d'),im=g.createImageData(S,S);
  for(let y=0;y<S;y++)for(let x=0;x<S;x++){const l=h[y*S+(x+S-1)%S],r=h[y*S+(x+1)%S],u=h[((y+S-1)%S)*S+x],d=h[((y+1)%S)*S+x];let nx=(l-r)*str,ny=(u-d)*str,nz=1;const L=Math.hypot(nx,ny,nz);
    const i=(y*S+x)*4;im.data[i]=(nx/L*.5+.5)*255;im.data[i+1]=(ny/L*.5+.5)*255;im.data[i+2]=(nz/L*.5+.5)*255;im.data[i+3]=255;}
  g.putImageData(im,0,0);const t=new THREE.CanvasTexture(c);t.wrapS=t.wrapT=THREE.RepeatWrapping;t.anisotropy=4;return t;}
function eqTex(k){if(EQ.tex[k])return EQ.tex[k];let t;
  if(k==='ham'){const S=256,h=eqNoise(S,5,11);for(let n=0;n<70;n++){const cx=hash(n,3)*S,cy=hash(n,9)*S,r=4+hash(n,5)*10;for(let y=-r;y<=r;y++)for(let x=-r;x<=r;x++){const d=Math.hypot(x,y)/r;if(d<1){const i=((cy+y+S)%S|0)*S+((cx+x+S)%S|0);h[i]-=.08*(1-d*d);}}}t=eqNormalTex(h,S,3.2);}
  else if(k==='lam'||k==='lamN'){const S=256,c=document.createElement('canvas');c.width=c.height=S;const g=c.getContext('2d');const hh=new Float32Array(S*S);
    g.fillStyle='#1a1816';g.fillRect(0,0,S,S);const W=21.33,H=64;
    for(let row=0;row<4;row++)for(let i=-1;i<13;i++){const x=i*W+(row%2?W/2:0),y=row*H;const gr=g.createLinearGradient(x,0,x+W,0);gr.addColorStop(0,'#6a6c70');gr.addColorStop(.45,'#d6d8dc');gr.addColorStop(1,'#77797e');
      g.fillStyle=gr;g.beginPath();g.moveTo(x+2,y+3);g.lineTo(x+W-2,y+3);g.lineTo(x+W-2,y+H-12);g.quadraticCurveTo(x+W/2,y+H+2,x+2,y+H-12);g.closePath();g.fill();
      g.fillStyle='#2a2522';for(const ry of [y+10,y+H-20]){g.beginPath();g.arc(x+W/2,ry,1.8,0,TAU);g.fill();}
      for(let yy=Math.max(0,y+3);yy<Math.min(S,y+H-6);yy++)for(let xx=Math.max(0,Math.ceil(x+2));xx<Math.min(S,x+W-2);xx++){const u=(xx-x)/W;hh[yy*S+xx]=.55+.45*Math.sin(u*Math.PI);}}
    g.strokeStyle='#5a3a22';g.lineWidth=2;for(let row=0;row<4;row++){g.beginPath();g.moveTo(0,row*H+H-8);g.lineTo(S,row*H+H-8);g.stroke();}
    EQ.tex.lam=new THREE.CanvasTexture(c);EQ.tex.lam.colorSpace=THREE.SRGBColorSpace;EQ.tex.lam.wrapS=EQ.tex.lam.wrapT=THREE.RepeatWrapping;EQ.tex.lam.anisotropy=8;
    EQ.tex.lamN=eqNormalTex(hh,S,6);return EQ.tex[k];}
  else if(k==='mail'||k==='mailN'){const S=128,c=document.createElement('canvas');c.width=c.height=S;const g=c.getContext('2d');const hh=new Float32Array(S*S);g.fillStyle='#141414';g.fillRect(0,0,S,S);
    const r=6.2,st=8;for(let row=-1;row<S/st+1;row++)for(let i=-1;i<S/st+1;i++){const x=i*st*1.0+(row%2?st/2:0),y=row*st*.8;g.strokeStyle='#b9bcc0';g.lineWidth=2.2;g.beginPath();g.ellipse(x,y,r*.62,r*.5,0,0,TAU);g.stroke();
      for(let a=0;a<40;a++){const t2=a/40*TAU,px=Math.round(x+Math.cos(t2)*r*.62),py=Math.round(y+Math.sin(t2)*r*.5);if(px>=0&&py>=0&&px<S&&py<S)hh[py*S+px]=1;}}
    EQ.tex.mail=new THREE.CanvasTexture(c);EQ.tex.mail.colorSpace=THREE.SRGBColorSpace;EQ.tex.mail.wrapS=EQ.tex.mail.wrapT=THREE.RepeatWrapping;EQ.tex.mail.anisotropy=8;
    const hb=new Float32Array(S*S);for(let y=0;y<S;y++)for(let x=0;x<S;x++){let v=0;for(let dy=-1;dy<=1;dy++)for(let dx=-1;dx<=1;dx++)v+=hh[((y+dy+S)%S)*S+(x+dx+S)%S];hb[y*S+x]=v/9;}
    EQ.tex.mailN=eqNormalTex(hb,S,4);return EQ.tex[k];}
  else if(k==='fur'){const S=128,c=document.createElement('canvas');c.width=c.height=S;const g=c.getContext('2d');g.fillStyle='#808080';g.fillRect(0,0,S,S);
    for(let i=0;i<900;i++){const x=hash(i,1)*S,y=hash(i,2)*S,L=6+hash(i,3)*10,a=-Math.PI/2+(hash(i,4)-.5)*.8;g.strokeStyle=`rgba(${hash(i,5)>.5?255:0},${hash(i,5)>.5?255:0},${hash(i,5)>.5?255:0},.18)`;g.lineWidth=1.2;g.beginPath();g.moveTo(x,y);g.lineTo(x+Math.cos(a)*L,y+Math.sin(a)*L);g.stroke();}
    t=new THREE.CanvasTexture(c);t.wrapS=t.wrapT=THREE.RepeatWrapping;}
  return EQ.tex[k]=t;}
// metal palette per tier: real metal tones; colour shows in trims, gems and plumes
const EQ_MET=[{b:'#8a8f96',t:'#9a7a4a'},{b:'#a9aeb5',t:'#b08a52'},{b:'#9da2a9',t:'#d4a650'},{b:'#a4a8ae',t:'#d9ad55'},{b:'#3a3a40',t:'#d6a54c'},{b:'#4a4458',t:'#c9a0ff'},{b:'#b8a070',t:'#f0cc6a'},{b:'#b9cbd8',t:'#e8f4ff'},{b:'#2e2a32',t:'#ff8ad8'}];
function eqMat(col,o={}){const k=col+JSON.stringify(o);let m=EQ.mat.get(k);if(m)return m;
  const metal=o.metal!=null?o.metal:1;
  m=new THREE.MeshStandardMaterial({color:col,metalness:metal,roughness:o.r!=null?o.r:.32,envMap:typeof ENVMAP!=='undefined'?ENVMAP:null,envMapIntensity:o.env||1.25,side:o.ds?THREE.DoubleSide:THREE.FrontSide,emissive:o.em||0x000000,emissiveIntensity:o.ei||1});
  if(o.tex==='lam'){m.map=eqTex('lam');m.normalMap=eqTex('lamN');m.normalScale.set(.9,.9);}
  else if(o.tex==='mail'){m.map=eqTex('mail');m.normalMap=eqTex('mailN');m.normalScale.set(1,1);}
  else if(o.tex==='fur'){m.bumpMap=eqTex('fur');m.bumpScale=2;}
  else if(metal>.5){m.normalMap=eqTex('ham');m.normalScale.set(.35,.35);}
  m.userData.eq=1;EQ.mat.set(k,m);return m;}
function eqTierOfCol(c){const i=TIER_COL.indexOf(c);return i<0?1:i;}
function eqRivets(G,mat,n,r,y,zs,s=.0055,skip){for(let i=0;i<n;i++){const a=i/n*TAU;if(skip&&skip(a))continue;const v=new THREE.Mesh(USPH,mat);v.scale.setScalar(s);v.position.set(Math.sin(a)*r,y,Math.cos(a)*r*zs);G.add(v);}}
// ---- helmets (head frame: +z face, +y up, metres)
function eqHelm(G,o,top,sc){const t=eqTierOfCol(o.helmCol),D=t<=0?0:t<=2?1:t<=4?2:t<=6?3:4,P=EQ_MET[Math.min(8,t)];
  const rimY=top-.098,zs=1.12;const H=new THREE.Group();H.position.y=rimY;if(sc)H.scale.setScalar(sc);G.add(H);
  const steel=eqMat(D===3?'#2c2c31':D===4?'#c9d6e2':'#a3a8af',{r:D===3?.42:D===4?.18:.3}),steelD=eqMat(D===3?'#17171a':'#5b6067',{r:.45}),
    gold=eqMat(D===4?'#dfe9f2':'#d2a24a',{r:.28}),leather=eqMat('#4a3020',{metal:0,r:.8}),mail=eqMat(D===3?'#55575c':'#9a9ea4',{tex:'mail',r:.42,ds:1});
  const lathe=(pts,seg=40)=>{const g=new THREE.LatheGeometry(pts.map(([r,y])=>new THREE.Vector2(r,y)),seg);g.scale(1,1,zs);return g;};
  const add=(geo,m,y=0)=>{const x=new THREE.Mesh(geo,m);x.position.y=y;x.castShadow=true;H.add(x);return x;};
  if(D===0){ // deri kalpak with fur brim and ear flaps
    add(ggeo('h0dome',()=>lathe([[.118,0],[.12,.03],[.115,.06],[.1,.09],[.078,.115],[.045,.132],[.012,.14],[0,.141]])),leather);
    const st=eqMat('#2a1a10',{metal:0,r:.9});for(let i=0;i<6;i++){const s=new THREE.Mesh(ggeo('h0seam',()=>{const c=new THREE.CatmullRomCurve3([[.119,.01],[.117,.05],[.1,.09],[.07,.12],[.03,.138],[0,.141]].map(([r,y])=>new THREE.Vector3(0,y,r)));return new THREE.TubeGeometry(c,16,.0018,4,false);}),st);s.rotation.y=i/6*TAU;s.scale.z=zs;H.add(s);}
    const fur=eqMat('#7a6248',{metal:0,r:1,tex:'fur'});const br=add(ggeo('h0fur',()=>{const g=new THREE.TorusGeometry(.124,.022,10,36);g.rotateX(Math.PI/2);g.scale(1,1.1,zs);return g;}),fur,.004);
    for(const s of [-1,1]){const f=new THREE.Mesh(ggeo('h0flap',()=>{const g=new THREE.CylinderGeometry(.126,.13,.09,10,1,true,Math.PI/2-.45,.9);g.translate(0,-.045,0);g.scale(1,1,zs);return g;}),fur);f.material.side=THREE.DoubleSide;if(s<0)f.rotation.y=Math.PI;H.add(f);}
    return;}
  // bowl profile: rounded for iron, tall pointed (Turkic sivri) for higher tiers
  const prof=D===1?[[.124,0],[.125,.03],[.119,.065],[.104,.1],[.08,.13],[.05,.152],[.022,.166],[.004,.172],[0,.173]]
            :D===4?[[.125,0],[.126,.035],[.12,.07],[.105,.105],[.082,.135],[.054,.158],[.026,.172],[.006,.178],[0,.178]]
            :[[.124,0],[.125,.03],[.12,.07],[.106,.108],[.084,.14],[.058,.168],[.032,.19],[.014,.21],[.004,.228],[0,.232]];
  add(ggeo('h'+D+'bowl',()=>lathe(prof,48)),steel);
  // vertical bands (spangen) with rivets
  const bandM=D===1?steelD:gold;
  for(let i=0;i<(D===1?4:6);i++){const b=new THREE.Mesh(ggeo('h'+D+'band',()=>{const c=new THREE.CatmullRomCurve3(prof.slice(0,-1).map(([r,y])=>new THREE.Vector3(0,y,r+.0035)));return new THREE.TubeGeometry(c,24,.0045,5,false);}),bandM);
    b.rotation.y=i/(D===1?4:6)*TAU+(D===1?Math.PI/4:0);b.scale.z=zs;b.castShadow=true;H.add(b);}
  // brow band with rivets
  add(ggeo('h'+D+'brow',()=>{const g=new THREE.CylinderGeometry(.1285,.1295,.03,48,1,true);g.translate(0,.012,0);g.scale(1,1,zs);return g;}),bandM);
  eqRivets(H,D===1?eqMat('#cfd2d6',{r:.25}):eqMat('#f0d28a',{r:.25}),22,.131,.012,zs,.0042);
  // finial
  if(D!==1){const fy=prof[prof.length-1][1];const f=add(ggeo('h'+D+'fin',()=>new THREE.SphereGeometry(.014,14,10)),gold,fy+.004);
    if(D===2){const sp=add(ggeo('h2spk',()=>new THREE.ConeGeometry(.006,.06,8)),gold,fy+.04);
      // horsehair plume
      const plM=eqMat('#a8201a',{metal:0,r:.85,ds:1});for(let i=0;i<14;i++){const a=i/14*TAU,L=.2+hash(i,3)*.06;const c=new THREE.Mesh(ggeo('h2pl',()=>{const g=new THREE.ConeGeometry(.007,1,4,1,true);g.translate(0,-.5,0);return g;}),plM);
        c.scale.set(1,L,1);c.position.set(Math.sin(a)*.006,fy+.03,Math.cos(a)*.006);c.rotation.set(-.55-Math.cos(a)*.35,0,Math.sin(a)*.35);H.add(c);}}
    if(D===4){const cr=eqMat('#bff4ff',{r:.05,em:0x3a9ac0,ei:.6,env:2});for(let i=0;i<7;i++){const a=Math.PI+(i-3)*.42;const k=new THREE.Mesh(ggeo('h4cr',()=>{const g=new THREE.OctahedronGeometry(1,0);return g;}),cr);
      const L=.05+(1-Math.abs(i-3)/3)*.04;k.scale.set(.012,L,.012);k.position.set(Math.sin(a)*.1,.08+L*.4,Math.cos(a)*.1*zs);k.rotation.set(Math.cos(a)*-.35,0,Math.sin(a)*.35);k.castShadow=true;H.add(k);}}}
  if(D===3){// dragon crest fin along the ridge + brow gem
    const sh=new THREE.Shape();sh.moveTo(-.13,0);for(let i=0;i<=10;i++){const u=i/10,x=-.13+u*.24,y=.035+Math.sin(u*Math.PI)*.04+(i%2?.018:0);sh.lineTo(x,y);}sh.lineTo(.11,0);sh.closePath();
    const fin=new THREE.Mesh(ggeo('h3fin',()=>{const g=new THREE.ExtrudeGeometry(sh,{depth:.006,bevelEnabled:true,bevelThickness:.002,bevelSize:.002,bevelSegments:1});g.translate(0,0,-.003);g.rotateY(-Math.PI/2);return g;}),gold);fin.position.y=.17;fin.castShadow=true;H.add(fin);
    const gem=new THREE.Mesh(ggeo('h3gem',()=>new THREE.OctahedronGeometry(.016,1)),eqMat('#ff2a1a',{r:.08,em:0xb01008,ei:.9,env:2}));gem.scale.set(1,1.3,.6);gem.position.set(0,.03,.131*zs+.006);H.add(gem);
    for(const s of [-1,1]){const h=new THREE.Mesh(ggeo('h3horn',()=>{const g=new THREE.ConeGeometry(.012,.09,8);g.rotateX(-Math.PI/2*.85);return g;}),gold);h.position.set(s*.1,.07,-.04);h.rotation.set(-.2,s*.5,0);H.add(h);}}
  // nasal guard
  const ns=new THREE.Mesh(ggeo('hnas',()=>{const g=new THREE.BoxGeometry(.016,.075,.007);g.translate(0,-.03,0);return g;}),D===1?steel:bandM);ns.position.set(0,.02,.13*zs+.003);ns.rotation.x=-.08;ns.castShadow=true;H.add(ns);
  // cheek guards (eagle, dragon, glacier)
  if(D>=2)for(const s of [-1,1]){const c=new THREE.Mesh(ggeo('hchk',()=>{const g=new THREE.CylinderGeometry(.13,.118,.085,12,1,true,.55,.75);g.translate(0,-.042,0);g.scale(1,1,zs);return g;}),eqMat(D===3?'#2c2c31':D===4?'#c9d6e2':'#a3a8af',{r:.3,ds:1}));
    if(s<0)c.scale.x=-1;H.add(c);}
  // mail aventail around the back and sides
  const av=new THREE.Mesh(ggeo('hav',()=>{const g=new THREE.CylinderGeometry(.127,.15,.13,40,4,true,1.05,TAU-2.1);g.translate(0,-.06,0);g.scale(1,1,zs);
    const uv=g.attributes.uv;for(let i=0;i<uv.count;i++)uv.setXY(i,uv.getX(i)*9,uv.getY(i)*2);return g;}),D===4?eqMat('#e8e4dc',{metal:0,r:1,tex:'fur',ds:1}):mail);av.castShadow=true;H.add(av);}
// ---- lamellar cuirass with a chest mirror (war); frame on Spine2: +x forward, +y up, +z right
function eqCuirass(R,o,gold){const t=o.plate!=null?o.plate:1,P=EQ_MET[Math.min(8,t)];
  const lam=eqMat(P.b,{tex:'lam',r:.38}),trim=eqMat(P.t,{r:.26}),lea=eqMat('#3a2416',{metal:0,r:.75});
  const geo=ggeo('lamCu',()=>{const A0=-1.75,A1=1.75,NA=28,NY=10,y0=-.21,y1=.15,P2=[],UV=[],I=[];
    for(let j=0;j<=NY;j++){const v=j/NY,y=y0+(y1-y0)*v,ch=Math.sin(Math.min(1,v*1.25)*Math.PI*.5),tp=1-Math.pow(Math.max(0,v-.82)/.18,2)*.18,rx=(.108+.048*ch)*tp,rz=(.142+.055*ch)*tp;
      for(let i=0;i<=NA;i++){const u=i/NA,a=A0+(A1-A0)*u;P2.push(Math.cos(a)*rx,y,Math.sin(a)*rz);UV.push(u*2.6,v*1.0);}}
    for(let j=0;j<NY;j++)for(let i=0;i<NA;i++){const a=j*(NA+1)+i,b=a+1,c=a+NA+1,d=c+1;I.push(a,c,b,b,c,d);}
    const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(P2,3));g.setAttribute('uv',new THREE.Float32BufferAttribute(UV,2));g.setIndex(I);g.computeVertexNormals();return g;});
  const cu=new THREE.Mesh(geo,lam);gear(R,'Spine2',cu,.008,0,0);
  for(const [y,rx,rz] of [[-.21,.108,.142],[.15,.156*.82,.197*.82]]){const rim=new THREE.Mesh(ggeo('lamRim'+y,()=>{const pts=[];for(let i=0;i<=28;i++){const a=-1.75+3.5*i/28;pts.push(new THREE.Vector3(Math.cos(a)*rx,0,Math.sin(a)*rz));}return new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts),40,.009,6,false);}),trim);gear(R,'Spine2',rim,.008,y,0);}
  // chest mirror (göğüs aynası) with ram-horn relief
  const mir=new THREE.Group();const disc=new THREE.Mesh(ggeo('mirD',()=>{const g=new THREE.CylinderGeometry(.068,.072,.012,36);g.rotateZ(Math.PI/2);return g;}),trim);mir.add(disc);
  const inner=new THREE.Mesh(ggeo('mirI',()=>{const g=new THREE.SphereGeometry(.058,28,12,0,TAU,0,Math.PI*.22);g.rotateZ(-Math.PI/2);return g;}),eqMat(P.b,{r:.12,env:1.8}));inner.position.x=-.035;mir.add(inner);
  const ring=new THREE.Mesh(ggeo('mirR',()=>{const g=new THREE.TorusGeometry(.064,.006,6,36);g.rotateY(Math.PI/2);return g;}),trim);ring.position.x=.008;mir.add(ring);
  for(const s of [-1,1]){const c=new THREE.Mesh(ggeo('mirH',()=>{const pts=[];for(let i=0;i<=16;i++){const u=i/16,a=u*Math.PI*1.6;const r=.03*(1-u*.6);pts.push(new THREE.Vector3(0,.02+Math.sin(a)*r,(.012+Math.cos(a)*r)));}return new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts),24,.0045,5,false);}),trim);
    c.position.x=.012;if(s<0)c.scale.z=-1;mir.add(c);}
  gear(R,'Spine2',mir,R.hc?.2:.165,.03,0);mir.scale.setScalar(.8);
  // shoulder straps
  for(const s of [-1,1]){const st=new THREE.Mesh(UBOX,lea);st.scale.set(.26,.012,.045);gear(R,'Spine2',st,0,.155,s*.1);}}
// ---- cape: woven cloth, darker lining, motif border, bozkurt crest; vertices sway in the wind
function eqCapeTex(col){const k='cape'+col;if(EQ.tex[k])return EQ.tex[k];const W=256,H=512,c=document.createElement('canvas');c.width=W;c.height=H;const g=c.getContext('2d');
  g.fillStyle=col;g.fillRect(0,0,W,H);const im=g.getImageData(0,0,W,H),d=im.data;
  for(let y=0;y<H;y++)for(let x=0;x<W;x++){const i=(y*W+x)*4,w=((x+y)%4<2?1:-1)*4+(hash(x,y)-.5)*14+Math.sin(y*.05)*3;d[i]=clamp(d[i]+w,0,255);d[i+1]=clamp(d[i+1]+w,0,255);d[i+2]=clamp(d[i+2]+w,0,255);}
  g.putImageData(im,0,0);
  const sh=g.createLinearGradient(0,0,W,0);sh.addColorStop(0,'rgba(0,0,0,.35)');sh.addColorStop(.12,'rgba(0,0,0,0)');sh.addColorStop(.88,'rgba(0,0,0,0)');sh.addColorStop(1,'rgba(0,0,0,.35)');g.fillStyle=sh;g.fillRect(0,0,W,H);
  // bottom border band with running ram-horn motif, gold side lines
  const by=H-70;g.fillStyle='rgba(0,0,0,.45)';g.fillRect(0,by,W,58);g.strokeStyle='#e2b65a';g.lineWidth=3;for(const y of [by+4,by+54]){g.beginPath();g.moveTo(0,y);g.lineTo(W,y);g.stroke();}
  g.lineWidth=3.2;g.lineCap='round';for(let i=0;i<8;i++){const x=i*32+16,y=by+29;g.beginPath();g.moveTo(x-12,y);g.bezierCurveTo(x-12,y-16,x+4,y-16,x+4,y-6);g.bezierCurveTo(x+4,y,x-4,y,x-4,y-6);g.stroke();
    g.beginPath();g.moveTo(x+12,y);g.bezierCurveTo(x+12,y+16,x-4,y+16,x-4,y+6);g.bezierCurveTo(x-4,y,x+4,y,x+4,y+6);g.stroke();}
  g.fillStyle='#e2b65a';g.fillRect(6,0,3,by);g.fillRect(W-9,0,3,by);
  // bozkurt crest
  g.save();g.translate(W/2,H*.34);g.globalAlpha=.9;g.fillStyle='rgba(0,0,0,.28)';g.beginPath();g.arc(0,0,58,0,TAU);g.fill();g.strokeStyle='#e2b65a';g.lineWidth=3;g.beginPath();g.arc(0,0,54,0,TAU);g.stroke();
  g.fillStyle='#e2b65a';g.beginPath();g.moveTo(0,-30);g.lineTo(16,-44);g.lineTo(20,-16);g.lineTo(34,10);g.lineTo(14,18);g.lineTo(6,38);g.lineTo(-6,38);g.lineTo(-14,18);g.lineTo(-34,10);g.lineTo(-20,-16);g.lineTo(-16,-44);g.closePath();g.fill();
  g.fillStyle=col;g.beginPath();g.arc(-9,-2,4,0,TAU);g.arc(9,-2,4,0,TAU);g.fill();g.restore();
  const t=new THREE.CanvasTexture(c);t.colorSpace=THREE.SRGBColorSpace;t.anisotropy=8;return EQ.tex[k]=t;}
function eqCape(R,o){const cp=R.capeM;if(!cp)return;
  const geo=ggeo('cape2',()=>{const g=new THREE.PlaneGeometry(.56,1.0,10,16);g.translate(0,-.5,0);const p=g.attributes.position;
    for(let i=0;i<p.count;i++){const x=p.getX(i),y=p.getY(i),v=-y;const w=1+v*.45;const xx=x*w;const wrap=Math.cos(xx/.36*1.3);
      p.setXYZ(i,xx,y,-(1-wrap)*.12*(1-v*.6)-Math.pow(v,1.4)*.1+Math.sin(xx*18)*.008*v);}g.computeVertexNormals();return g;});
  const front=new THREE.MeshStandardMaterial({map:eqCapeTex(o.cape),roughness:.88,metalness:0,side:THREE.FrontSide}),lining=new THREE.MeshStandardMaterial({color:shade(o.cape,-.45),roughness:.95,side:THREE.BackSide});
  const wave=m=>{m.onBeforeCompile=sh=>{sh.uniforms.uT=EQ.uT;sh.vertexShader='uniform float uT;\n'+sh.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\nfloat cv=clamp(-position.y,0.,1.);transformed.z-=sin(uT*2.1+position.y*4.+position.x*5.)*.028*cv*cv+sin(uT*3.3+position.x*9.)*.01*cv;transformed.x+=sin(uT*1.7+position.y*3.)*.01*cv;');};m.customProgramCacheKey=()=>'capew';};
  wave(front);wave(lining);cp.geometry=geo;cp.material=front;const ln=new THREE.Mesh(geo,lining);cp.add(ln);ln.castShadow=false;
  // shoulder clasps
  const cl=eqMat('#d2a24a',{r:.25});for(const s of [-1,1]){const k=new THREE.Mesh(ggeo('clasp',()=>new THREE.CylinderGeometry(.03,.03,.012,20)),cl);k.rotation.x=Math.PI/2;k.position.set(s*.2,-.02,.02);cp.add(k);}}
// ---- hook into the hero builder
{const bh=buildHero;buildHero=function(o){const R=bh(o);try{if(R&&R.capeM&&o.cape)eqCape(R,o);if(R&&R.aura)R.aura.visible=false;}catch(e){console.warn('ekipman',e);}return R;};}
{const ah=animHero;animHero=function(R,st,dt){const r=ah(R,st,dt);if(R&&R.aura)R.aura.visible=false;return r;};}
{let last=performance.now();const tick=()=>{const n=performance.now();EQ.uT.value+=Math.min(.1,(n-last)/1000);last=n;requestAnimationFrame(tick);};requestAnimationFrame(tick);}
// ---- weapons: real steel blades; the tier shows in hilt, gems, inlay and a thin edge light, not in painted blades or big glow clouds
const EQ_BLADE=['#b4b9c0','#c6cad0','#cbbf9f','#b9c8c0','#5a5458','#5c5468','#e2d2a0','#cfe2ee','#55525c'];
function eqWeapon(g,sub,tier,plus){const tc=new THREE.Color(TIER_COL[tier]||'#c0c6cc'),steel=eqMat(EQ_BLADE[tier]||'#c0c6cc',{r:tier===4||tier===8?.24:.14,env:1.8});
  const gold=eqMat(tier>=4?'#e2b85a':'#c79a48',{r:.26});
  g.traverse(k=>{if(k.isSprite){k.visible=false;return;}
    if(!k.isMesh||!k.material||Array.isArray(k.material))return;const m=k.material;
    if(m.isShaderMaterial){if(k.renderOrder===6)k.visible=false;return;}
    if(!m.color)return;const em=m.emissive?m.emissive.getHex():0;const eh2=em?m.emissive.getHSL({}):null;
    const hc=m.color.getHSL({}),ht=tc.getHSL({}),dh=Math.min(Math.abs(hc.h-ht.h),1-Math.abs(hc.h-ht.h));
    const dhe=eh2?Math.min(Math.abs(eh2.h-ht.h),1-Math.abs(eh2.h-ht.h)):1;const tierLike=(hc.s>.18&&ht.s>.18&&dh<.07)||(ht.s<=.18&&Math.abs(hc.l-ht.l)<.12&&hc.s<.2)||(eh2&&eh2.s>.2&&dhe<.07&&m.metalness>.3);
    if(tierLike&&(sub!=='fan'||m.metalness>.5)){if(!(em&&k.scale.x<.05&&k.scale.z<.05))k.material=steel;}
    else if(/^(e8c063|c9a24f)$/.test(m.color.getHexString()))k.material=gold;});
  g.traverse(k=>{if(k.userData.eqShell&&k.material.uniforms){for(const u of Object.values(k.material.uniforms))if(u&&typeof u.value==='number'&&u.value>.3&&u.value<=4)u.value*=.45;}});
  return g;}
{const bw=buildWeapon3;buildWeapon3=function(sub,tier,plus){const g=bw(sub,tier,plus);try{eqWeapon(g,sub,tier,plus);}catch(e){console.warn('silah',e);}return g;};}
// ---- lamellar pattern painted into the outfit's metal region (the visible body's own chest piece), in bind-pose space so it rides the skin
function eqLamellar(m,o){const t=o.plate!=null?o.plate:1;const tint=new THREE.Color(EQ_MET[Math.min(8,t)].b),gold=new THREE.Color(EQ_MET[Math.min(8,t)].t);
  m.metalness=.55;m.roughness=.42;
  m.onBeforeCompile=sh=>{sh.uniforms.uLT={value:tint};sh.uniforms.uLG={value:gold};
    sh.vertexShader='varying vec3 vLP;\n'+sh.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\nvLP=position;');
    sh.fragmentShader='uniform vec3 uLT,uLG;varying vec3 vLP;float eqLM=0.;\n'+sh.fragmentShader.replace('#include <map_fragment>',`#include <map_fragment>
{vec3 c=diffuseColor.rgb;float mx=max(c.r,max(c.g,c.b)),mn=min(c.r,min(c.g,c.b));float sat=(mx-mn)/max(mx,.001);float lum=dot(c,vec3(.3,.59,.11));
 float mk=smoothstep(.16,.08,sat)*smoothstep(.08,.16,lum);
 if(mk>.01){float ang=atan(vLP.x,vLP.z);float u=ang*.15/.024;float row=floor(vLP.y/.042);float v=fract(vLP.y/.042);u+=mod(row,2.)*.5;float fx=fract(u);
   float edge=smoothstep(0.,.12,fx)*smoothstep(1.,.88,fx);float bot=smoothstep(0.,.18,v);float body=edge*bot;
   float riv=1.-smoothstep(.0,.1,length(vec2((fx-.5)*.6,v-.78)));
   float shade=.45+.75*body*(.75+.25*sin(fx*3.1416))+riv*.5;
   float lace=step(abs(v-.12),.03)*(1.-edge*.4);
   vec3 metal=uLT*(.55+.55*lum)*shade;metal=mix(metal,vec3(.23,.14,.08),lace*.85);
   diffuseColor.rgb=mix(c,metal,mk);eqLM=mk*body;}}`)
      .replace('#include <roughnessmap_fragment>','#include <roughnessmap_fragment>\nroughnessFactor=mix(roughnessFactor,.28,eqLM);')
      .replace('#include <metalnessmap_fragment>','#include <metalnessmap_fragment>\nmetalnessFactor=mix(metalnessFactor*.2,.9,eqLM);');};
  m.customProgramCacheKey=()=>'eqlam';}
function eqLamMat(col,rx,ry){const k='lamM'+col+rx+'x'+ry;let m=EQ.mat.get(k);if(m)return m;eqTex('lam');
  const t=EQ.tex.lam.clone(),n=EQ.tex.lamN.clone();for(const x of [t,n]){x.repeat.set(rx,ry);x.wrapS=x.wrapT=THREE.RepeatWrapping;x.needsUpdate=true;}
  m=new THREE.MeshStandardMaterial({color:col,map:t,normalMap:n,normalScale:new THREE.Vector2(.9,.9),metalness:.85,roughness:.36,envMap:typeof ENVMAP!=='undefined'?ENVMAP:null,envMapIntensity:1.2});EQ.mat.set(k,m);return m;}
// chest mirror facing +z
function eqMirror(P){const trim=eqMat(P.t,{r:.24});const g=new THREE.Group();
  const d=new THREE.Mesh(ggeo('mirZ',()=>{const x=new THREE.CylinderGeometry(.068,.072,.012,36);x.rotateX(Math.PI/2);return x;}),trim);g.add(d);
  const inner=new THREE.Mesh(ggeo('mirZi',()=>{const x=new THREE.SphereGeometry(.058,28,12,0,TAU,0,Math.PI*.22);x.rotateX(Math.PI/2);x.translate(0,0,-.048);return x;}),eqMat(P.b,{r:.1,env:1.9}));g.add(inner);
  const ring=new THREE.Mesh(ggeo('mirZr',()=>new THREE.TorusGeometry(.064,.006,6,36)),trim);ring.position.z=.007;g.add(ring);
  for(const s of [-1,1]){const c=new THREE.Mesh(ggeo('mirZh',()=>{const pts=[];for(let i=0;i<=16;i++){const u=i/16,a=u*Math.PI*1.6,r=.03*(1-u*.6);pts.push(new THREE.Vector3(.012+Math.cos(a)*r,.02+Math.sin(a)*r,0));}return new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts),24,.0045,5,false);}),trim);
    c.position.z=.014;if(s<0)c.scale.x=-1;g.add(c);}
  g.traverse(k=>{if(k.isMesh)k.castShadow=true;});return g;}
