// ================= BR1 v10.20: sade taş kemer köprüler =================
// Her köprü (yolun suyu kestiği bitişik kareler) tek parça olarak kurulur: yolun giriş-çıkış uçlarından köprünün yönü bulunur,
// o yöne döndürülmüş tek bir düz taş döşeme, iki yanda kesintisiz korkuluk (babalar + küpeşte), altta bir ya da birkaç
// yuvarlak kemer ve uçlarda fenerli taş direkler. Kare kare duvar parçaları yok; çapraz geçen köprüler de düz ve temiz görünür.
buildBridges=function(){const parts=[];const isB=(x,y)=>x>=0&&y>=0&&x<MW&&y<MH&&BRG[y*MW+x];const seen=new Uint8Array(MW*MH);
  const DECK='#b0a690',RAIL='#c2b8a2',ARCH='#968c7a',DK='#6f685c';
  for(let y0=1;y0<MH-1;y0++)for(let x0=1;x0<MW-1;x0++){if(!BRG[y0*MW+x0]||seen[y0*MW+x0])continue;
    const C=[],q=[[x0,y0]];seen[y0*MW+x0]=1;while(q.length){const [x,y]=q.pop();C.push([x,y]);for(const [dx,dy] of [[1,0],[-1,0],[0,1],[0,-1],[1,1],[-1,-1],[1,-1],[-1,1]]){const xx=x+dx,yy=y+dy;if(isB(xx,yy)&&!seen[yy*MW+xx]){seen[yy*MW+xx]=1;q.push([xx,yy]);}}}
    let mx=0,my=0;for(const [x,y] of C){mx+=x+.5;my+=y+.5;}mx/=C.length;my/=C.length;let sxx=0,syy=0,sxy=0;for(const [x,y] of C){const a=x+.5-mx,b=y+.5-my;sxx+=a*a;syy+=b*b;sxy+=a*b;}
    let th=.5*Math.atan2(2*sxy,sxx-syy);
    {const ends=[];for(const [x,y] of C)for(const [dx,dy] of [[1,0],[-1,0],[0,1],[0,-1]]){const i=(y+dy)*MW+x+dx;if(ground[i]===1&&!BRG[i])ends.push([x+.5+dx,y+.5+dy]);}
      if(ends.length>=2){let best=0,A=null,B=null;for(let i=0;i<ends.length;i++)for(let j=i+1;j<ends.length;j++){const d=Math.hypot(ends[i][0]-ends[j][0],ends[i][1]-ends[j][1]);if(d>best){best=d;A=ends[i];B=ends[j];}}if(best>1.5)th=Math.atan2(B[1]-A[1],B[0]-A[0]);}}
    const ux=Math.cos(th),uy=Math.sin(th);let a0=1e9,a1=-1e9,b0=1e9,b1=-1e9,h=.06;
    for(const [x,y] of C){const a=(x+.5-mx)*ux+(y+.5-my)*uy,b=-(x+.5-mx)*uy+(y+.5-my)*ux;a0=Math.min(a0,a-.5);a1=Math.max(a1,a+.5);b0=Math.min(b0,b-.5);b1=Math.max(b1,b+.5);h=Math.max(h,hAt(x,y),hAt(x+1,y),hAt(x,y+1),hAt(x+1,y+1));}
    const L=a1-a0+.6,W=Math.min(Math.max(b1-b0,2.4),4.2),ca=(a0+a1)/2,cb=(b0+b1)/2,cx=mx+ux*ca-uy*cb,cz=my+uy*ca+ux*cb,top=h+.16,rot=-th;
    const P=(lx,lz)=>[cx+ux*lx-uy*lz,cz+uy*lx+ux*lz];
    parts.push(part(BX(L,.3,W),DECK,M(cx,top-.15,cz,1,1,1,rot),.015));
    for(const s of [-1,1]){const [px,pz]=P(0,s*(W/2-.12));parts.push(part(BX(L,.14,.3),DK,M(px,top+.06,pz,1,1,1,rot)));
      const n=Math.max(2,Math.round(L/1.1));for(let k=0;k<=n;k++){const [bx,bz]=P(-L/2+.25+k*(L-.5)/n,s*(W/2-.12));parts.push(part(BX(.2,.62,.2),RAIL,M(bx,top+.44,bz,1,1,1,rot)));}
      parts.push(part(BX(L-.3,.12,.26),RAIL,M(px,top+.8,pz,1,1,1,rot)));parts.push(part(BX(L-.3,.07,.12),RAIL,M(px,top+.36,pz,1,1,1,rot)));
      for(const e of [-1,1]){const [ex,ez]=P(e*(L/2-.1),s*(W/2-.12));parts.push(part(BX(.42,1.25,.42),RAIL,M(ex,top+.5,ez,1,1,1,rot)));parts.push(part(BX(.56,.12,.56),DK,M(ex,top+1.16,ez,1,1,1,rot)));
        parts.push(part(BX(.26,.3,.26),'#ffb05a',M(ex,top+1.37,ez,1,1,1,rot)));parts.push(part(CO(.34,.3,4),'#3a3f44',M(ex,top+1.66,ez,1,1,1,rot+Math.PI/4)));LIGHTSRC.push({x:ex,y:top+1.4,z:ez,c:0xffa050,i:.8,night:1});}}
    const nA=Math.max(1,Math.round(L/5.5)),span=L/nA,rr=Math.min(span/2*.8,2.4),bot=top-.3-Math.max(1.2,rr+.25),half=L/2;
    const sh=new THREE.Shape();sh.moveTo(-half,bot);sh.lineTo(-half,top-.3);sh.lineTo(half,top-.3);sh.lineTo(half,bot);for(let i=nA-1;i>=0;i--){const ci=-half+span*(i+.5);sh.lineTo(ci+rr,bot);sh.absarc(ci,bot,rr,0,Math.PI,false);}sh.lineTo(-half,bot);
    const g=new THREE.ExtrudeGeometry(sh,{depth:W-.2,bevelEnabled:false,curveSegments:16});g.translate(0,0,-(W-.2)/2);g.rotateY(rot);parts.push(part(g,ARCH,M(cx,0,cz),.02));
    for(let i=0;i<nA;i++)for(let k=0;k<=10;k++){const ci=-half+span*(i+.5),a=k/10*Math.PI;for(const s of [-1,1]){const [vx,vz]=P(ci+Math.cos(a)*(rr+.14),s*(W/2-.08));
      const geo=BX(.36,.3,.08);geo.rotateZ(a-Math.PI/2);geo.rotateY(rot);parts.push(part(geo,'#aaa08c',M(vx,bot+Math.sin(a)*(rr+.14),vz)));}}}
  if(!parts.length)return;for(let i=0;i<parts.length;i+=3000){const g=merge(parts.slice(i,i+3000));const m=new THREE.Mesh(g,new THREE.MeshStandardMaterial({vertexColors:true,roughness:.88}));m.castShadow=m.receiveShadow=true;SC.add(m);}};
