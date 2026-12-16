// ================= WORLD DESIGN (9.9.0): a planned landscape instead of noise =================
// · the four great roads get tree avenues and stone lanterns at a steady rhythm, with a clear verge on both sides
// · fenced farm fields with crop rows around the village
// · distant mountain ranges on the horizon, painted into the sky with aerial haze and snowy ridges
const WD_FIELDS=[[20,42,8,6],[160,42,8,6],[200,42,8,6],[340,42,8,6],[-70,44,6,8],[110,44,6,8]];
function wdFieldRects(){return WD_FIELDS.map(([a,r,w,h])=>{const ar=a*Math.PI/180,cx=VCX+Math.cos(ar)*r,cy=VCY+Math.sin(ar)*r;return {x0:Math.round(cx-w/2),y0:Math.round(cy-h/2),w,h};});}
{const gm=genMap;genMap=function(){gm();try{wdLayout();}catch(e){console.warn('wd',e);}};}
function wdLayout(){const isRoad=i=>ground[i]===1,F=wdFieldRects();const inF=(x,y)=>F.some(f=>x>=f.x0-1&&x<f.x0+f.w+1&&y>=f.y0-1&&y<f.y0+f.h+1);
  // clear verges: no trees or rocks within two tiles of a road, nothing inside the fields
  for(let y=2;y<MH-2;y++)for(let x=2;x<MW-2;x++){const i=y*MW+x,s=solid[i];if(s!==1&&s!==4)continue;let near=inF(x,y);
    if(!near)for(let dy=-2;dy<=2&&!near;dy++)for(let dx=-2;dx<=2;dx++)if(isRoad(i+dy*MW+dx)){near=true;break;}if(near)solid[i]=0;}
  const keep=decos.filter(d=>!inF(d.tx,d.ty));
  // avenues: trees every 5 tiles three tiles off the road, a stone lantern pair every 20
  const free=(x,y)=>{const i=y*MW+x;return x>2&&y>2&&x<MW-3&&y<MH-3&&!solid[i]&&ground[i]!==3&&ground[i]!==1&&ground[i]!==2&&!DGZ(zoneT(x,y))&&zoneT(x,y)!==7&&!inF(x,y);};
  for(const k of ['n','s','e','w']){const C=(window.WD_ROADC||{})[k];if(!C)continue;const horiz=k==='e'||k==='w';
    for(let s=30;s<148;s++){const c=C[s];if(!c)continue;const [cx,cy]=c;
      for(const sd of [-3,3]){const x=horiz?cx:cx+sd,y=horiz?cy+sd:cy;
        if(s%60===30&&sd===(s%120===30?3:-3)){if(free(x,y)){solid[y*MW+x]=7;keep.push({type:'slantern',wd:1,x:(x+.5)*T,y:(y+.7)*T,h:hash(x*13,y*7),tx:x,ty:y});}}
        else if(s%5===0&&free(x,y))solid[y*MW+x]=1;}}}
  decos.length=0;decoB.clear();for(const d of keep){decos.push(d);const kk=Math.floor(d.tx/CH)+','+Math.floor(d.ty/CH);if(!decoB.has(kk))decoB.set(kk,[]);decoB.get(kk).push(d);}
  for(const f of F)for(let y=f.y0;y<f.y0+f.h;y++)for(let x=f.x0;x<f.x0+f.w;x++){const i=y*MW+x;if(solid[i]===1||solid[i]===4)solid[i]=0;}}
// fields: ploughed earth, crop rows, a wooden fence (Quaternius kit) around each
function wdFields(){if(WDF.done)return;WDF.done=1;const F=wdFieldRects();
  const cv=document.createElement('canvas');cv.width=64;cv.height=64;const g=cv.getContext('2d');g.fillStyle='#5a3e26';g.fillRect(0,0,64,64);for(let y=0;y<64;y+=8){g.fillStyle='#4a321e';g.fillRect(0,y,64,3);g.fillStyle='#6e4c30';g.fillRect(0,y+4,64,2);}
  const tex=new THREE.CanvasTexture(cv);tex.wrapS=tex.wrapT=THREE.RepeatWrapping;tex.colorSpace=THREE.SRGBColorSpace;const soil=new THREE.MeshLambertMaterial({map:tex});
  // a wheat tuft: nine thin leaning stalks, each with a seed head; green at the root, ripening to gold at the ear
  const crop=new THREE.MeshLambertMaterial({vertexColors:true,side:THREE.DoubleSide});const cg=new THREE.BufferGeometry();{const P=[],C=[],g0=new THREE.Color('#5f7a2c'),g1=new THREE.Color('#c9a544'),g2=new THREE.Color('#e7c76a');
    const tri=(a,b,c,ca,cb,cc)=>{P.push(...a,...b,...c);C.push(ca.r,ca.g,ca.b,cb.r,cb.g,cb.b,cc.r,cc.g,cc.b);};
    for(let k=0;k<9;k++){const a=k*2.399+.3,r=.03+(k%3)*.035,lean=.06+(k%4)*.03,h=.5+(k%5)*.06,bx=Math.cos(a)*r,bz=Math.sin(a)*r,tx=bx+Math.cos(a)*lean,tz=bz+Math.sin(a)*lean,w=.012,px=-Math.sin(a)*w,pz=Math.cos(a)*w;
      tri([bx-px,0,bz-pz],[bx+px,0,bz+pz],[tx,h,tz],g0,g0,g1);
      const ew=.028,eh=.16,ex=-Math.sin(a)*ew,ez=Math.cos(a)*ew;tri([tx-ex,h-eh*.55,tz-ez],[tx+ex,h-eh*.55,tz+ez],[tx+Math.cos(a)*.02,h+eh*.45,tz+Math.sin(a)*.02],g1,g1,g2);
      tri([tx,h-eh,tz],[tx+ex*.8,h-eh*.5,tz+ez*.8],[tx-ex*.8,h-eh*.5,tz-ez*.8],g1,g2,g2);}
    cg.setAttribute('position',new THREE.Float32BufferAttribute(P,3));cg.setAttribute('color',new THREE.Float32BufferAttribute(C,3));cg.computeVertexNormals();}
  const crops=[],fence=[];
  for(const f of F){const seg=2,gw=f.w*seg,gh=f.h*seg;const geo=new THREE.PlaneGeometry(f.w,f.h,gw,gh);geo.rotateX(-Math.PI/2);const p=geo.attributes.position;const cx=f.x0+f.w/2,cy=f.y0+f.h/2;
    for(let i=0;i<p.count;i++){const x=p.getX(i)+cx,z=p.getZ(i)+cy;p.setY(i,hAt(x,z)+.04);p.setX(i,x);p.setZ(i,z);}geo.computeVertexNormals();const uv=geo.attributes.uv;for(let i=0;i<uv.count;i++)uv.setXY(i,uv.getX(i)*f.w/2,uv.getY(i)*f.h/2);
    const m=new THREE.Mesh(geo,soil);m.receiveShadow=true;SC.add(m);
    for(let y=f.y0+.5;y<f.y0+f.h;y+=1)for(let x=f.x0+.3;x<f.x0+f.w-.2;x+=.3)crops.push([x,hAt(x,y)+.04,y+((x*7)%1)*.08,(x*13+y*7)%6]);
    const L=1.64;for(const [ax,ay,bx,by] of [[f.x0-.3,f.y0-.3,f.x0+f.w+.3,f.y0-.3],[f.x0+f.w+.3,f.y0-.3,f.x0+f.w+.3,f.y0+f.h+.3],[f.x0+f.w+.3,f.y0+f.h+.3,f.x0-.3,f.y0+f.h+.3],[f.x0-.3,f.y0+f.h+.3,f.x0-.3,f.y0-.3]]){
      const len=Math.hypot(bx-ax,by-ay),n=Math.max(1,Math.round(len/L)),r=Math.atan2(-(by-ay),bx-ax);for(let k=0;k<n;k++){if(k===1&&ay===by&&ay<f.y0)continue;const t=(k+.5)/n,x=ax+(bx-ax)*t,z=ay+(by-ay)*t;fence.push({x,z,y:hAt(x,z),r,s:1});}}}
  const im=new THREE.InstancedMesh(cg,crop,crops.length);const m4=new THREE.Matrix4(),q=new THREE.Quaternion(),e=new THREE.Euler(),v=new THREE.Vector3(),sc=new THREE.Vector3();
  crops.forEach(([x,y,z,r],i)=>{e.set(0,r,0);q.setFromEuler(e);sc.set(1,.8+((x*31)%1)*.4,1);m4.compose(v.set(x,y,z),q,sc);im.setMatrixAt(i,m4);});im.instanceMatrix.needsUpdate=true;im.computeBoundingSphere();SC.add(im);
  if(typeof koyWhen==='function')koyWhen(()=>{if(!KOY.node.Prop_WoodenFence_Single)return;for(const o of koyInst(koyPrefab('Prop_WoodenFence_Single'),fence))SC.add(o);});
  if(typeof xmPatch==='function'&&typeof XM!=='undefined'&&XM.on){xmPatch(soil);xmPatch(crop);}}
const WDF={done:0};
// distant mountains: two ridgelines on a ring that follows the camera, shaded with the sky's own horizon colours
const MNT={m:null};
function mntBuild(){if(MNT.m||!SKY)return;const N=256,pos=[],ly=[];for(const layer of [0,1])for(let i=0;i<=N;i++){const a=i/N*TAU;for(const top of [0,1]){pos.push(Math.cos(a),top,Math.sin(a));ly.push(layer,a);}}
  const idx=[];for(const layer of [0,1]){const b=layer*(N+1)*2;for(let i=0;i<N;i++){const p=b+i*2;idx.push(p,p+2,p+1,p+1,p+2,p+3);}}
  const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(pos,3));g.setAttribute('aL',new THREE.Float32BufferAttribute(ly,2));g.setIndex(idx);
  const su=SKY.material.uniforms;
  const m=new THREE.ShaderMaterial({side:THREE.DoubleSide,depthWrite:false,fog:false,transparent:false,uniforms:{top:su.top,bot:su.bot,sunCol:su.sunCol,sunDir:su.sunDir,uDark:su.uDark},
    vertexShader:`attribute vec2 aL;varying float vH,vL,vA,vY;
      float h1(float x){return fract(sin(x*127.1)*43758.5453);}float n1(float x){float i=floor(x),f=fract(x);f=f*f*(3.-2.*f);return mix(h1(i),h1(i+1.),f);}
      float ridge(float a,float s){float v=0.,amp=.5,fr=s;for(int k=0;k<5;k++){float n=1.-abs(n1(a*fr)*2.-1.);v+=n*n*amp;fr*=2.1;amp*=.5;}return v;}
      void main(){float a=aL.y,L=aL.x;float r=L<.5?1.:.93;float h=L<.5?(.035+ridge(a*6.,1.)*.11):(.012+ridge(a*9.+17.,1.)*.065);vH=h;vL=L;vA=a;
        vec3 p=vec3(position.x*r,position.y>.5?h:-.06,position.z*r);vY=position.y;gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);}`,
    fragmentShader:`uniform vec3 top,bot,sunCol,sunDir;uniform float uDark;varying float vH,vL,vA,vY;
      void main(){vec3 far=mix(bot,top,.55)*vec3(.7,.76,.86);vec3 c=vL<.5?mix(far,bot,.22):far*.62;
        float snow=smoothstep(.62,.95,vY)*smoothstep(.06,.12,vH)*(vL<.5?1.:.4);c=mix(c,mix(bot,vec3(1.),.75)*(1.-uDark*.8),snow*.75);
        vec2 d=normalize(vec2(cos(vA),sin(vA)));float lit=max(0.,dot(d,normalize(sunDir.xz+1e-4)));c+=sunCol*lit*.12*vY;c=mix(c,bot,(1.-vY)*.55);
        gl_FragColor=vec4(c,1.);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }`});
  MNT.m=new THREE.Mesh(g,m);MNT.m.renderOrder=-1;MNT.m.frustumCulled=false;SC.add(MNT.m);}
function mntTick(){if(!MNT.m){mntBuild();if(!MNT.m)return;}const R0=CAM3.far*.86;MNT.m.position.set(CAM3.position.x,hW(CAM3.position.x/U,CAM3.position.z/U)-2,CAM3.position.z);MNT.m.scale.set(R0,R0,R0);
  const z=typeof P!=='undefined'&&P&&state==='play'?zoneW(P.x,P.y):0;MNT.m.visible=!DGZ(z);}
{const bw=buildWorldProps;buildWorldProps=function(){const r=bw.apply(this,arguments);try{wdFields();mntBuild();}catch(e){console.warn('wd',e);}return r;};}
{const us=updSkfx;updSkfx=function(dt){us(dt);try{mntTick();}catch(e){}};}
// the title screen also gets the mountains (its loop doesn't run the effect tick)
setInterval(()=>{try{if(state!=='play')mntTick();}catch(e){}},50);
