def R1(a,b):
    global s
    assert a in s,('bolum',a[:50]);s=s.replace(a,b,1)
# 10.71: bölüm ilerlemesi (açık haritalar, harita başına yenilen canavar ve kırılan metin, bulunulan harita) kayda yazılır
R1("'pzBekle','pzPend'])o[k]=P[k];","'pzBekle','pzPend','bolum'])o[k]=P[k];")
# 10.73: ayrı haritalar — her harita kendi canavar sayısıyla dolar
R1("const want={1:60,2:70,3:80,4:80,9:70,10:64,11:70,12:70,13:64};","const want=blWant();")
# her haritanın çok oyunculu odası ayrı (kanal + harita)
R1("try{const r=await SOC.room.join('ch'+n);","try{const r=await SOC.room.join(blOda(n));")
R1("NET.send({t:'gpick',r:'ch'+SOC.ch,gid:dr.gid});","NET.send({t:'gpick',r:blOda(SOC.ch),gid:dr.gid});")
R1("NET.send({t:'gdrop',r:'ch'+SOC.ch,x:dx,y:dy,it,n:P.name});","NET.send({t:'gdrop',r:blOda(SOC.ch),x:dx,y:dy,it,n:P.name});")
# büyük haritada ortadaki kasabanın adı
R1("town(VCX,VCY,'Yongan',`#ffd56a`,true);","town(VCX,VCY,BL_KASABA,`#ffd56a`,true);")
# her haritanın nehirleri, gölleri ve yolları farklı (dünya tohumu haritaya göre)
R1("const r=mulberry(9173);\n  for(let y=0;y<MH;y++)for(let x=0;x<MW;x++)ZT[y*MW+x]=zoneCalc(x,y);","const r=mulberry(9173+(BMAP-1)*7919);\n  for(let y=0;y<MH;y++)for(let x=0;x<MW;x++)ZT[y*MW+x]=zoneCalc(x,y);")
R1("z===0?'Yongan Köyü'","z===0?BL_B.tn")
# 10.74: her haritanın kendi zemin dokuları (Poly Haven CC0) ve ağırlıkları
R1("const im=await img('veri/z_'+ZM.names[k]+'_'+suf+'.webp?v='+v);g.clearRect(0,0,S,S);g.drawImage(im,0,0,S,S);data.set(g.getImageData(0,0,S,S).data,k*S*S*4);",
   "const im=await img(blZmDosya(ZM.names[k],suf,v));g.clearRect(0,0,S,S);g.drawImage(im,0,0,S,S);const _id=g.getImageData(0,0,S,S).data;data.set(_id,k*S*S*4);if(suf==='c'&&blZmOv(ZM.names[k])){let r=0,gg=0,b=0,n=0;for(let q=0;q<_id.length;q+=4*97){r+=_id[q];gg+=_id[q+1];b+=_id[q+2];n++;}ZM.avg[k]=[r/n/255,gg/n/255,b/n/255];}")
R1("case 2:setB(0,.55);setB(1,.45+sm(.5,.9,nn)*.4);break;","case 2:setB(0,.55);setB(1,.3+sm(.5,.9,nn)*.45);setB(7,sm(.35,.05,nn)*.5);setB(4,sm(.86,.98,nn)*.35);break;")
R1("case 3:setB(0,.32);setB(7,.38+sm(.4,.8,nn)*.3);setB(1,.28);break;","case 3:{const v2=vnoise(x*.031+11,y*.031+5);setB(0,.42);setB(1,.15+sm(.42,.75,v2)*.75);setB(5,sm(.58,.9,nn)*.55+sm(.7,.95,v2)*.3);setB(7,sm(.35,.08,v2)*.6);setB(4,sm(.88,.99,nn)*.35);break;}")
R1("case 4:setB(6,1);setB(4,sm(.7,.95,nn)*.4);break;","case 4:setB(6,1);setB(0,sm(.5,.85,nn)*.7);setB(7,sm(.22,0,nn)*.35);setB(4,sm(.7,.95,nn)*.4);break;")
# orman sık, kızıl vadi seyrek ağaçlı ve kayalık
R1("const dens=(z===1?.09:z===2?.15:z===3?.12:","const dens=(z===1?.09:z===2?.26:z===3?.05:")
R1("else if(z>=2&&r()<(z===4?.008:.005))solid[i]=4;}","else if(z>=2&&r()<(z===4?.008:z===3?.018:.005))solid[i]=4;}")
# kasaba kapısı tabelası haritanın kasaba adını yazar
R1("txt=v.n.replace(' Köyü','').replace(' Obası','').toLocaleUpperCase('tr');}}}else txt='YONGAN';","txt=v.n.replace(' Köyü','').replace(' Obası','').toLocaleUpperCase('tr');}}}else txt=BL_KASABA.toLocaleUpperCase('tr');")
# plaza ağaçları (sakura) haritaya göre renk alır
R1("if(s===5)T_.sakura.push(it);","if(s===5){if(BL_SAK)it.c=it.c.map((v,i)=>v*BL_SAK[i]);T_.sakura.push(it);}")
