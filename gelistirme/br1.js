// ================= BR1 v10.19: taş kemer köprüler =================
// Ahşap tahta köprüler yerine kesme taştan köprüler: her köprü karesi taş döşeme, suya bakan kenarlarda kapaklı taş korkuluk
// ve aralıklı babalar; köprünün uçlarında fenerli taş direkler. Düz uzanan köprülerin altına tek parça taş kemer (yarım daire
// boşluklu) ve sudaki ayaklar eklenir. Hepsi tek bir birleştirilmiş, köşe renkli ağ olarak çizilir.
buildBridges=function(){const parts=[];const isB=(x,y)=>x>=0&&y>=0&&x<MW&&y<MH&&BRG[y*MW+x];const isW=(x,y)=>x>=0&&y>=0&&x<MW&&y<MH&&ground[y*MW+x]===3&&!BRG[y*MW+x];
  const ST=['#8d877c','#837d72','#958f83','#7b766c'],CAP='#a39d90',DK='#5f5a52';
  const seen=new Uint8Array(MW*MH);
  for(let y0=1;y0<MH-1;y0++)for(let x0=1;x0<MW-1;x0++){if(!BRG[y0*MW+x0]||seen[y0*MW+x0])continue;
    // bileşen
    const C=[],q=[[x0,y0]];seen[y0*MW+x0]=1;while(q.length){const [x,y]=q.pop();C.push([x,y]);for(const [dx,dy] of [[1,0],[-1,0],[0,1],[0,-1]]){const xx=x+dx,yy=y+dy;if(isB(xx,yy)&&!seen[yy*MW+xx]){seen[yy*MW+xx]=1;q.push([xx,yy]);}}}
    let mnx=1e9,mny=1e9,mxx=-1e9,mxy=-1e9,hmax=.06;for(const [x,y] of C){mnx=Math.min(mnx,x);mny=Math.min(mny,y);mxx=Math.max(mxx,x);mxy=Math.max(mxy,y);hmax=Math.max(hmax,hAt(x,y),hAt(x+1,y),hAt(x,y+1),hAt(x+1,y+1));}
    const wX=mxx-mnx+1,wY=mxy-mny+1,alongX=wX>=wY,L=alongX?wX:wY,W=alongX?wY:wX,fill=C.length/(wX*wY);
    for(const [x,y] of C){const h=Math.max(hAt(x,y),hAt(x+1,y),hAt(x,y+1),hAt(x+1,y+1),.06)+.12,cx=x+.5,cz=y+.5,hs=hash(x*7,y*13);
      parts.push(part(BX(1.02,.24,1.02),ST[(hs*4)|0],M(cx,h,cz),.02));
      // döşeme derzleri: hafif koyu iki şerit
      parts.push(part(BX(alongX?.04:1.0,.02,alongX?1.0:.04),DK,M(cx+(alongX?.25:0),h+.125,cz+(alongX?0:.25))));
      for(const [dx,dy] of [[1,0],[-1,0],[0,1],[0,-1]]){if(!isW(x+dx,y+dy))continue;const ex=cx+dx*.45,ez=cz+dy*.45,sx=dx?.14:1.02,sz=dx?1.02:.14;
        parts.push(part(BX(sx,.36,sz),ST[((hs*7)%1*4)|0],M(ex,h+.28,ez),.015));parts.push(part(BX(dx?.2:1.06,.07,dx?1.06:.2),CAP,M(ex,h+.49,ez)));
        if((x+y)%3===0){parts.push(part(BX(.24,.72,.24),ST[1],M(ex,h+.42,ez)));parts.push(part(CO(.17,.18,4),CAP,M(ex,h+.87,ez,1,1,1,Math.PI/4)));}
}
      if((x+y)%2===0&&(isW(x+1,y)||isW(x-1,y)||isW(x,y+1)||isW(x,y-1)))parts.push(part(BX(.36,1.4,.36),DK,M(cx,h-.8,cz),.02));}
    // kemer: düz ve dolu köprülerde
    if(fill>.6&&L>=3){const cx=(mnx+mxx+1)/2,cz=(mny+mxy+1)/2;let hmin=1e9;for(const [x,y] of C)hmin=Math.min(hmin,Math.max(hAt(x,y),hAt(x+1,y),hAt(x,y+1),hAt(x+1,y+1),.06)+.12);
      const top=hmin-.1,half=L/2+.05,nA=Math.max(1,Math.round(L/5)),span=L/nA,rr=Math.min(span/2*.78,2.2),bot=top-Math.max(1.3,rr+.35);
      const s=new THREE.Shape();s.moveTo(-half,bot);s.lineTo(-half,top);s.lineTo(half,top);s.lineTo(half,bot);for(let i=nA-1;i>=0;i--){const ci=-half+span*(i+.5);s.lineTo(ci+rr,bot);s.absarc(ci,bot,rr,0,Math.PI,false);}s.lineTo(-half,bot);
      const g=new THREE.ExtrudeGeometry(s,{depth:W-.1,bevelEnabled:false,curveSegments:14});g.translate(0,0,-(W-.1)/2);if(!alongX)g.rotateY(Math.PI/2);
      parts.push(part(g,'#7d776c',M(cx,0,cz),.02));
      // kemer taşları (voussoir) halkası
      for(let i=0;i<nA;i++)for(let k=0;k<=8;k++){const ci=-half+span*(i+.5),a=k/8*Math.PI,ox=ci+Math.cos(a)*(rr+.12),oy=bot+Math.sin(a)*(rr+.12);for(const sd of [-1,1]){const off=sd*(W/2-.02);
        parts.push(part(BX(.34,.34,.06),'#a09a8d',alongX?M(cx+ox,oy,cz+off,1,1,1,0,0,a-Math.PI/2):M(cx+off,oy,cz+ox,1,1,1,Math.PI/2,0,a-Math.PI/2)));}}
      // uç direkleri ve fenerler
      for(const e of [-1,1])for(const sd of [-1,1]){const px=alongX?cx+e*(half-.1):cx+sd*(W/2+.05),pz=alongX?cz+sd*(W/2+.05):cz+e*(half-.1),h0=hAt(px,pz);
        parts.push(part(BX(.42,1.6,.42),ST[2],M(px,h0+.8,pz),.02));parts.push(part(BX(.56,.14,.56),CAP,M(px,h0+1.65,pz)));parts.push(part(CO(.36,.4,4),'#2e3a40',M(px,h0+2.02,pz,1,1,1,Math.PI/4)));
        parts.push(part(BX(.22,.28,.22),'#e8682a',M(px,h0+1.86,pz)));LIGHTSRC.push({x:px,y:h0+1.9,z:pz,c:0xff9a40,i:.9,night:1});}}}
  if(!parts.length)return;for(let i=0;i<parts.length;i+=4000){const g=merge(parts.slice(i,i+4000));const m=new THREE.Mesh(g,new THREE.MeshLambertMaterial({vertexColors:true}));m.castShadow=m.receiveShadow=true;SC.add(m);}};
