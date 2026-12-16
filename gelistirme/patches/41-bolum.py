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
