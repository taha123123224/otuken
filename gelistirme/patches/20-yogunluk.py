# 10.9.1: daha seyrek orman, daha az ve düzenli canavar; yollar güvenli kalır
def RR(a,b,cnt=1):
    global s
    assert a in s,('yogunluk',a[:80]);s=s.replace(a,b) if cnt==0 else s.replace(a,b,cnt)
RR("if(r()<dens*(.025+grove*grove*1.75)*(.6+nz[i]*.8))solid[i]=1;","if(r()<dens*.5*(.012+grove*grove*1.75)*(.6+nz[i]*.8))solid[i]=1;")
RR("const n=z>=9?3:z>=5?4:z>=3?3:4;","const n=z>=9?2:z>=5?4:z>=3?2:3;",0)
RR("const want={1:26,2:32,3:34,4:34,9:30,10:28,11:30,12:30,13:28};","const want={1:19,2:23,3:25,4:25,9:22,10:20,11:22,12:22,13:20};")
RR("const d=hyp(tx+.5-VCX,ty+.5-VCY);if(z===1&&d<28)continue;\n    if(spawnPts[z].some(p=>hyp(p.tx-tx,p.ty-ty)<9))continue;",
   "const d=hyp(tx+.5-VCX,ty+.5-VCY);if(z===1&&d<32)continue;\n    {let rd=false;for(let yy=-4;yy<=4&&!rd;yy++)for(let xx=-4;xx<=4;xx++){const j=(ty+yy)*MW+tx+xx;if(j>=0&&j<MW*MH&&ground[j]===1){rd=true;break;}}if(rd)continue;}\n    if(spawnPts[z].some(p=>hyp(p.tx-tx,p.ty-ty)<13))continue;")
RR("'seen','story','daily','look'])o[k]=P[k];","'seen','story','daily','look','tl','tlDay','tlLog'])o[k]=P[k];")
