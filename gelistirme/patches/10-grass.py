# 10.0.0 tidier grass: tufts grow in meadow patches (low-frequency noise), stay off road verges and the plaza,
# are shorter and thinner under the winter snow, and keep a consistent height within a patch
def R(old,new,count=1):
    global s
    assert old in s,('patch10 missing',old[:90])
    s=s.replace(old,new,count)
R("const h=hash(tx*17,ty*31);const dens=z===4?.18:z===3?.35:z===9?.85:z===12?.12:z===13?.3:.6;if(h>dens)continue;",
  "const h=hash(tx*17,ty*31);const dens=z===4?.18:z===3?.35:z===9?.85:z===12?.12:z===13?.3:.6;"
  "const pm=Math.max(0,Math.min(1,(vnoise(tx*.09+7,ty*.09+3)*.75+vnoise(tx*.31,ty*.31+9)*.25-.42)*3.2));"
  "if(h>dens*pm*(typeof XM!=='undefined'&&XM.on?.6:1))continue;"
  "{let rd=false;for(let dy=-1;dy<=1&&!rd;dy++)for(let dx=-1;dx<=1;dx++)if(ground[i+dy*MW+dx]===1){rd=true;break;}if(rd)continue;}")
R("s:.75+hash(tx*3+k,ty*7)*.6,","s:(.5+pm*.3)*(.85+hash(tx*3+k,ty*7)*.3)*(typeof XM!=='undefined'&&XM.on?.8:1),")
