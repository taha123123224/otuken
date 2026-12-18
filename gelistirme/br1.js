// ================= BR1 v10.22: kambur taş kemer köprüler =================
// Her köprü (yolun suyu kestiği bitişik kareler) tek parça kurulur: yolun iki ucundan yön bulunur, döşeme iki kıyıdaki
// yol yüksekliğinden başlayıp ortada kamburlaşır (yolla kesintisiz birleşir). Altında su seviyesinden kalkan yarım daire
// kemer(ler), kemer taşları ve kilit taşı; yanlarda taş babalar arasında ahşap küpeşte; uçlarda başlıklı taş direkler.
// Taş yüzeyler gölgelendiricide örülür (sıra sıra yontma taş, harç çizgileri, taş taş renk farkı), döşeme arnavut kaldırımı.
// Köprü üstünde yürüme yüksekliği döşeme profilinden gelir (hAt sarmalayıcısı); altındaki yatak artık yükseltilmez.
const BRC={map:null,L:[]};
function brDeck(c,a){const t=clamp((a+c.Ld/2)/c.Ld,0,1),q=2*t-1;return c.hA+(c.hB-c.hA)*t+.1+c.rise*(1-q*q);}
{const ha=hAt;hAt=function(tx,ty){const h=ha(tx,ty);const m=BRC.map;if(!m)return h;const x=Math.floor(tx),y=Math.floor(ty);if(x<0||y<0||x>=MW||y>=MH)return h;const k=m[y*MW+x];if(!k)return h;
  const c=BRC.L[k-1],dx=tx-c.cx,dy=ty-c.cz,a=dx*c.ux+dy*c.uy,b=-dx*c.uy+dy*c.ux;if(Math.abs(b)>c.W/2+.6)return h;if(Math.abs(a)>c.Ld/2){const t=clamp((Math.abs(a)-c.Ld/2)/1.6,0,1);const e=brDeck(c,Math.sign(a)*c.Ld/2)+.11;return e+(h-e)*t*t*(3-2*t);}return Math.max(h,brDeck(c,a)+.11);};}
function brMat(wood){const m=new THREE.MeshStandardMaterial({vertexColors:true,roughness:wood?.76:.86,metalness:wood?.02:.04});
  if(wood){
    m.onBeforeCompile=sh=>{sh.vertexShader='varying vec3 bwP;\n'+sh.vertexShader.replace('#include <project_vertex>','#include <project_vertex>\nbwP=(modelMatrix*vec4(transformed,1.)).xyz;');
      sh.fragmentShader='varying vec3 bwP;\nfloat bwh(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}\n'+sh.fragmentShader.replace('#include <color_fragment>',`#include <color_fragment>
        {float g=sin(bwP.x*22.+bwP.z*22.+sin(bwP.y*14.)*1.8)*.5+.5;float gr=bwh(floor(bwP.xz*16.+bwP.y*6.));diffuseColor.rgb*=mix(.84,1.12,g*.65+gr*.35);}`);};
    m.customProgramCacheKey=()=>'brWood2';return m;}
  m.onBeforeCompile=sh=>{sh.vertexShader='varying vec3 brP;varying vec3 brN;\n'+sh.vertexShader.replace('#include <project_vertex>','#include <project_vertex>\nbrP=(modelMatrix*vec4(transformed,1.)).xyz;brN=normalize(mat3(modelMatrix)*objectNormal);');
    sh.fragmentShader='varying vec3 brP;varying vec3 brN;\nfloat brh(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}\n'+sh.fragmentShader.replace('#include <color_fragment>',`#include <color_fragment>
      {vec3 n=abs(brN);vec2 uv;float rh;if(n.y>.62){uv=brP.xz*vec2(3.3,3.8);rh=1.;}else{uv=vec2((n.x>n.z?brP.z:brP.x)*2.1,brP.y*3.6);rh=0.;}
       float row=floor(uv.y);uv.x+=mod(row,2.)*.5+brh(vec2(row,7.))*.32;vec2 id=vec2(floor(uv.x),row),f=fract(uv);
       float e=min(min(f.x,1.-f.x)*(rh>.5?1.:1.85),min(f.y,1.-f.y));float mortar=1.-smoothstep(.018,.065,e);
       float v=brh(id),v2=brh(id+5.7);vec3 tint=mix(vec3(.82,.79,.74),vec3(1.12,1.06,.97),v);tint=mix(tint,tint*vec3(.93,.96,1.03),step(.78,v2)*.55);
       float grain=brh(floor(uv*9.));tint*=.93+.13*grain;
       float bev=smoothstep(.0,.22,e)*.18+.86;diffuseColor.rgb*=tint*bev;diffuseColor.rgb=mix(diffuseColor.rgb,diffuseColor.rgb*.34,mortar);
       float wet=smoothstep(-.25,-.75,brP.y);diffuseColor.rgb*=1.-wet*.38;diffuseColor.rgb=mix(diffuseColor.rgb,diffuseColor.rgb*vec3(.68,.88,.62),wet*.48);}`);};
  m.customProgramCacheKey=()=>'brStone2';return m;}
buildBridges=function(){const S=[],Wd=[],Gl=[],Ir=[];const isB=(x,y)=>x>=0&&y>=0&&x<MW&&y<MH&&BRG[y*MW+x];const seen=new Uint8Array(MW*MH);BRC.map=null;BRC.L=[];const map=new Uint16Array(MW*MH);
  const STONE='#c9bea6',DK='#a89c84',CAP='#d8cfba',WOOD='#7a5534',WOOD2='#5e3f24',WY=-.62;
  for(let y0=1;y0<MH-1;y0++)for(let x0=1;x0<MW-1;x0++){if(!BRG[y0*MW+x0]||seen[y0*MW+x0])continue;
    const C=[],q=[[x0,y0]];seen[y0*MW+x0]=1;while(q.length){const [x,y]=q.pop();C.push([x,y]);for(const [dx,dy] of [[1,0],[-1,0],[0,1],[0,-1],[1,1],[-1,-1],[1,-1],[-1,1]]){const xx=x+dx,yy=y+dy;if(isB(xx,yy)&&!seen[yy*MW+xx]){seen[yy*MW+xx]=1;q.push([xx,yy]);}}}
    let mx=0,my=0;for(const [x,y] of C){mx+=x+.5;my+=y+.5;}mx/=C.length;my/=C.length;let sxx=0,syy=0,sxy=0;for(const [x,y] of C){const a=x+.5-mx,b=y+.5-my;sxx+=a*a;syy+=b*b;sxy+=a*b;}
    let th=.5*Math.atan2(2*sxy,sxx-syy);
    // yönü yolun kendisi belirler: iki kıyıdaki yol uçlarından yol boyunca birkaç adım ilerlenir, iki tarafın ağırlık merkezleri birleştirilir
    {const ends=[];for(const [x,y] of C)for(const [dx,dy] of [[1,0],[-1,0],[0,1],[0,-1]]){const i=(y+dy)*MW+x+dx;if(ground[i]===1&&!BRG[i])ends.push([x+dx,y+dy]);}
      if(ends.length>=2){let best=0,A=null,B=null;for(let i=0;i<ends.length;i++)for(let j=i+1;j<ends.length;j++){const d=Math.hypot(ends[i][0]-ends[j][0],ends[i][1]-ends[j][1]);if(d>best){best=d;A=ends[i];B=ends[j];}}
        if(best>1.5){const walk=(S0,O)=>{const seen=new Set(),q=[[S0[0],S0[1],0]],L=[];seen.add(S0[1]*MW+S0[0]);while(q.length){const [x,y,d]=q.shift();L.push([x,y]);if(d>=7)continue;
              for(const [dx,dy] of [[1,0],[-1,0],[0,1],[0,-1],[1,1],[-1,-1],[1,-1],[-1,1]]){const xx=x+dx,yy=y+dy,k=yy*MW+xx;if(xx<0||yy<0||xx>=MW||yy>=MH||seen.has(k))continue;if(ground[k]!==1||BRG[k])continue;if(Math.hypot(xx-O[0],yy-O[1])<Math.hypot(x-O[0],y-O[1])-.2)continue;seen.add(k);q.push([xx,yy,d+1]);}}
            let sx=0,sy=0;for(const p of L){sx+=p[0];sy+=p[1];}return [sx/L.length,sy/L.length];};
          const Ac=walk(A,B),Bc=walk(B,A);th=Math.atan2(Bc[1]-Ac[1],Bc[0]-Ac[0]);}}}
    const ux=Math.cos(th),uy=Math.sin(th);let a0=1e9,a1=-1e9,b0=1e9,b1=-1e9;
    for(const [x,y] of C){const a=(x+.5-mx)*ux+(y+.5-my)*uy,b=-(x+.5-mx)*uy+(y+.5-my)*ux;a0=Math.min(a0,a-.5);a1=Math.max(a1,a+.5);b0=Math.min(b0,b-.5);b1=Math.max(b1,b+.5);}
    const Ld=a1-a0+1.2,W=Math.min(Math.max(b1-b0+.2,2.8),6.2),ca=(a0+a1)/2,cb=(b0+b1)/2,cx=mx+ux*ca-uy*cb,cz=my+uy*ca+ux*cb,rot=-th;
    const P=(lx,lz)=>[cx+ux*lx-uy*lz,cz+uy*lx+ux*lz];
    // kıyıdaki yol yüksekliği (köprünün biraz dışından, en yüksek nokta)
    const bank=s=>{let h=0,n=0;for(const o of [.4,1,1.6])for(const lz of [-W/4,0,W/4]){const [x,z]=P(s*(Ld/2+o),lz);h+=BRC_RAW(x,z);n++;}return Math.max(h/n,-.25);};
    const c={cx,cz,ux,uy,Ld,W,hA:bank(-1),hB:bank(1),rise:clamp((a1-a0)*.1,.35,1.15)};BRC.L.push(c);const ci=BRC.L.length;
    // döşemenin altında kalan her kare (köşegen köprülerde de) köprü yüksekliğini kullanır
    {const R0=Math.ceil(Ld/2+W/2+2);for(let ty=Math.floor(cz)-R0;ty<=Math.floor(cz)+R0;ty++)for(let tx=Math.floor(cx)-R0;tx<=Math.floor(cx)+R0;tx++){if(tx<0||ty<0||tx>=MW||ty>=MH)continue;
      let hit=false;for(const [ox,oy] of [[.5,.5],[.1,.1],[.9,.1],[.1,.9],[.9,.9]]){const dx=tx+ox-cx,dy=ty+oy-cz,a=dx*ux+dy*uy,b=-dx*uy+dy*ux;if(Math.abs(a)<=Ld/2+1.6&&Math.abs(b)<=W/2+.05){hit=true;break;}}if(hit&&!map[ty*MW+tx]){map[ty*MW+tx]=ci;const k=ty*MW+tx;if(solid[k]===3)solid[k]=0;}}
      for(const [x,y] of C){const k=y*MW+x;if(map[k]!==ci){solid[k]=3;}}}
    const timber=(BRC.L.length+BMAP)%2===0;
    if(timber)c.rise*=.48;
    const D=a=>brDeck(c,a),N=Math.max(6,Math.ceil(Ld/.45)),seg=Ld/N;
    // döşeme: eğime göre dönmüş kısa levhalar, kenarda bordür taşı
    for(let i=0;i<N;i++){const a=-Ld/2+seg*(i+.5),y=D(a),sl=Math.atan2(D(a+seg/2)-D(a-seg/2),seg);const [px,pz]=P(a,0);
      if(timber){
       Wd.push(part(BX(seg-.012,.26,W),i%2?'#ae7950':'#976443',M(px,y-.13,pz,1,1,1,rot,0,sl)));
       if(i%4===0)for(const sg of [-1,1]){const [bx,bz]=P(a,sg*(W/2-.14));Wd.push(part(BX(.18,1.09,.18),WOOD2,M(bx,y+.5,bz,1,1,1,rot)));Ir.push(part(BX(.23,.09,.23),'#bd925b',M(bx,y+1.05,bz,1,1,1,rot)))}
      }else S.push(part(BX(seg+.04,.26,W),i%2?STONE:'#c2b79f',M(px,y-.13,pz,1,1,1,rot,0,sl)));
      for(const s of [-1,1]){const [bx,bz]=P(a,s*(W/2-.14));S.push(part(BX(seg+.03,.2,.28),DK,M(bx,y+.04,bz,1,1,1,rot,0,sl)));}}
    // uç rampaları: döşemenin ucundan yola inen taş levha (boşluğu kapatır)
    for(const sgn of [-1,1]){const a0=sgn*c.Ld/2,y0=D(a0);for(let k=0;k<3;k++){const a=a0+sgn*(k*.55+.27);const [px,pz]=P(a,0);const yy=y0-.03*(k+1);S.push(part(BX(.56,.22,W-.1),k%2?STONE:'#c2b79f',M(px,yy-.12,pz,1,1,1,rot)));}}
    // yan duvarlar + kemerler (tek parça çıkarım: üstü döşemeyi izler, altta su seviyesinden kalkan kemer açıklıkları)
    const span=a1-a0,nA=span>9?Math.round(span/5.5):1,sp=span/nA,yMid=D(0);
    const springY=WY-.12,bot=-2.1;let rr=Math.min(sp/2*.86,Math.max(.6,yMid-.42-springY));
    const sh=new THREE.Shape();sh.moveTo(-Ld/2,bot);for(let i=0;i<=N;i++){const a=-Ld/2+seg*i;sh.lineTo(a,D(a)-.2);}sh.lineTo(Ld/2,bot);
    for(let i=nA-1;i>=0;i--){const cA=ca-ca+(a0-ca+.0)+sp*(i+.5);const r2=Math.min(rr,D(cA)-.45-springY);sh.lineTo(cA+r2,bot);sh.lineTo(cA+r2,springY);sh.absarc(cA,springY,r2,0,Math.PI,false);sh.lineTo(cA-r2,bot);}
    sh.lineTo(-Ld/2,bot);
    {const g=new THREE.ExtrudeGeometry(sh,{depth:W-.3,bevelEnabled:false,curveSegments:20});g.translate(0,0,-(W-.3)/2);g.rotateY(rot);S.push(part(g,STONE,M(cx,0,cz),.012));}
    // kemer taşları (iki yüzde, çıkıntılı) ve kilit taşı; ayaklarda su kesici
    for(let i=0;i<nA;i++){const cA=(a0-ca)+sp*(i+.5),r2=Math.min(rr,D(cA)-.45-springY);const nV=Math.max(9,Math.round(r2*7));
      for(let k=0;k<=nV;k++){const an=k/nV*Math.PI;for(const s of [-1,1]){const [vx,vz]=P(cA+Math.cos(an)*(r2+.17),s*(W-.3)/2+s*.04);
        const geo=BX(.36,k===Math.round(nV/2)?.5:.3,.16);geo.rotateZ(an-Math.PI/2);geo.rotateY(rot);S.push(part(geo,k===Math.round(nV/2)?CAP:DK,M(vx,springY+Math.sin(an)*(r2+.17),vz),.01));}}
      if(i>0){const pA=(a0-ca)+sp*i;for(const s of [-1,1]){const [wx,wz]=P(pA,s*((W-.3)/2+.35));S.push(part(CY(.01,.5,1.8,4),DK,M(wx,WY-.2,wz,1,1,1,rot+Math.PI/4)));}}}
    // korkuluk: taş babalar, aralarında iki sıra ahşap küpeşte
    const nP=Math.max(3,Math.round(Ld/1.5));
    for(const s of [-1,1]){const lz=s*(W/2-.14);let prev=null;
      for(let k=0;k<=nP;k++){const a=-Ld/2+.2+k*(Ld-.4)/nP,y=D(a)+.14;const [bx,bz]=P(a,lz);const end=k===0||k===nP;
        if(end){S.push(part(BX(.46,1.25,.46),STONE,M(bx,y+.5,bz,1,1,1,rot)));S.push(part(BX(.56,.12,.56),CAP,M(bx,y+1.17,bz,1,1,1,rot)));S.push(part(CO(.3,.3,4),DK,M(bx,y+1.38,bz,1,1,1,rot+Math.PI/4)));}
        else{S.push(part(BX(.26,.86,.26),STONE,M(bx,y+.36,bz,1,1,1,rot)));S.push(part(BX(.32,.08,.32),CAP,M(bx,y+.83,bz,1,1,1,rot)));}
        if(prev){const [pa,py]=prev,len=a-pa,sl=Math.atan2(y-py,len),ma=(a+pa)/2,my2=(y+py)/2;const [rx,rz]=P(ma,lz);
          Wd.push(part(BX(len-.2,.1,.09),WOOD,M(rx,my2+.66,rz,1,1,1,rot,0,sl)));Wd.push(part(BX(len-.2,.07,.07),WOOD2,M(rx,my2+.32,rz,1,1,1,rot,0,sl)));
          for(let u=1;u<4;u++){const ua=pa+len*u/4,uy2=py+(y-py)*u/4;const [qx,qz]=P(ua,lz);Wd.push(part(BX(.05,.36,.05),WOOD2,M(qx,uy2+.49,qz,1,1,1,rot)));}}
        prev=[a,y];}
      // uç fenerleri (dövme demir kafes + parlayan kehribar fener + gece ışığı)
      for(const e of [-1,1]){const ea=e*(Ld/2-.2),ey=D(ea)+.14,[ex,ez]=P(ea,lz);
        Ir.push(part(CY(.045,.055,.32,6),'#241c16',M(ex,ey+1.52,ez)));
        Ir.push(part(BX(.3,.05,.3),'#2a2018',M(ex,ey+1.66,ez,1,1,1,rot)));
        Ir.push(part(CO(.26,.22,4),'#2a2018',M(ex,ey+2.08,ez,1,1,1,rot+Math.PI/4)));
        Gl.push(part(BX(.19,.28,.19),'#ffbe60',M(ex,ey+1.84,ez,1,1,1,rot)));
        LIGHTSRC.push({x:ex,y:ey+1.85,z:ez,c:0xffa850,i:.85,night:1});}}
  }
  BRC.map=map;
  // köprü uçlarında arazi döşemeye kadar yükseltilir/alçaltılır: yol ile köprü arasında basamak ya da boşluk kalmaz
  try{if(TMESH){const pos=TMESH.geometry.attributes.position;let ch=false;
    for(const c of BRC.L){const E=[brDeck(c,-c.Ld/2)+.02,brDeck(c,c.Ld/2)+.02],R0=Math.ceil(c.Ld/2+c.W/2+4);
      for(let y=Math.floor(c.cz)-R0;y<=Math.floor(c.cz)+R0;y++)for(let x=Math.floor(c.cx)-R0;x<=Math.floor(c.cx)+R0;x++){if(x<0||y<0||x>MW||y>MH)continue;
        const dx=x-c.cx,dy=y-c.cz,a=dx*c.ux+dy*c.uy,b=-dx*c.uy+dy*c.ux,ab=Math.abs(a),bb=Math.abs(b);if(ab<c.Ld/2-1.4||ab>c.Ld/2+3.2||bb>c.W/2+1.6)continue;
        const e=E[a<0?0:1],ta=ab<=c.Ld/2+.25?0:clamp((ab-c.Ld/2-.25)/2.9,0,1),tb=clamp((bb-c.W/2-.2)/1.4,0,1),w=(1-ta*ta*(3-2*ta))*(1-tb*tb*(3-2*tb));if(w<=0)continue;
        const i=y*HW+x,y0=HG[i];let tgt=e-.03;if(ab<c.Ld/2-.3)tgt=Math.min(y0,e-.25);const ny=y0+(tgt-y0)*w;if(Math.abs(ny-y0)<1e-3)continue;HG[i]=ny;pos.setY(i,ny);ch=true;}}
    if(ch){pos.needsUpdate=true;TMESH.geometry.computeVertexNormals();TMESH.geometry.computeBoundingSphere();}}}catch(e){console.warn('köprü arazi',e);}
  const add=(arr,mat)=>{for(let i=0;i<arr.length;i+=3000){const g=merge(arr.slice(i,i+3000));const m=new THREE.Mesh(g,mat);m.castShadow=m.receiveShadow=true;SC.add(m);}};
  if(S.length)add(S,brMat(0));if(Wd.length)add(Wd,brMat(1));
  if(Ir.length)add(Ir,new THREE.MeshStandardMaterial({vertexColors:true,roughness:.48,metalness:.55}));
  if(Gl.length){const gm=new THREE.MeshLambertMaterial({vertexColors:true,emissive:0xff9c38,emissiveIntensity:.75});if(typeof NIGHTMATS!=='undefined')NIGHTMATS.push(gm);add(Gl,gm);}};
// köprü profili hesaplanırken ham zemin yüksekliği (sarmalayıcıdan önceki)
function BRC_RAW(x,z){const m=BRC.map;BRC.map=null;try{return hAt(x,z);}finally{BRC.map=m;}}
