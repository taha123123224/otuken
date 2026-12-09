# 10.14: zindanlar yenilendi — %85 daha geniş mağaralar, 5 oda ve birbirine bağlanan koridorlar, büyük patron salonu,
# daha çok canavar kampı, daha sık meşale ve süs; patron sandığı ve zindana özgü ganimet korunur
def RR(a,b,cnt=1):
    global s
    assert a in s,('zindan',a[:80]);s=s.replace(a,b) if cnt==0 else s.replace(a,b,cnt)
RR("monkey:{z:5,cx:31,cy:31,r:25,","monkey:{z:5,cx:40,cy:40,r:34,")
RR("spider:{z:6,cx:MW-31,cy:MH-31,r:25,","spider:{z:6,cx:MW-40,cy:MH-40,r:34,")
RR("temple:{z:8,cx:31,cy:MH-31,r:25,","temple:{z:8,cx:40,cy:MH-40,r:34,")
RR("const mids=[0,1,2].map(i=>{const a=dir+Math.PI/2*(i-1)*1.1+Math.PI*.15*(r()-.5),rr=R0*.45;","const mids=[0,1,2,3,4].map(i=>{const a=dir+(i-2)*.62+Math.PI*.12*(r()-.5),rr=R0*(i%2?.62:.38);")
RR("carve(g.ent[0],g.ent[1],4);carve(g.bossAt[0],g.bossAt[1],6.5);","carve(g.ent[0],g.ent[1],5);carve(g.bossAt[0],g.bossAt[1],8.5);")
RR("for(const m of mids){tunnel(g.ent,m,2.2);tunnel(m,g.bossAt,2.2);carve(m[0],m[1],4);}","for(let mi=0;mi<mids.length;mi++){const m=mids[mi];tunnel(g.ent,m,2.4);tunnel(m,g.bossAt,2.4);carve(m[0],m[1],5.5);if(mi)tunnel(mids[mi-1],m,2);}")
RR("else if(q2<.1){const t=pick(deco)","else if(q2<.13){const t=pick(deco)")
RR("while(spawnPts[g.z].length<11&&tries++<4000){","while(spawnPts[g.z].length<19&&tries++<6000){")
