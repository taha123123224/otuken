# 10.22: su yatağı derinleşir, su yüzeyi kıyının biraz altına iner (görünür taş/toprak kıyı), köprü altındaki zemin
# artık yükseltilmez (köprüler suyun üstünden kemerle geçer; yürüme yüksekliği br1.js'deki köprü profilinden gelir)
def R1(a,b,n=1):
    global s
    assert s.count(a)>=1,('su',a[:60]);s=s.replace(a,b) if n==0 else s.replace(a,b,n)
R1("if(adj(x,y,g=>g===3))HG[i]=Math.min(HG[i],-.95);","if(adj(x,y,g=>g===3)||BRG[Math.min(MH-1,y)*MW+Math.min(MW-1,x)]||(x>0&&y>0&&BRG[(y-1)*MW+x-1]))HG[i]=Math.min(HG[i],-1.6);")
R1("HG[i]=adj(x,y,g=>g===3)?Math.min(s/9,-.7):s/9;","const wa=adj(x,y,g=>g===3)||BRG[y*MW+x]||BRG[(y-1)*MW+x-1]||BRG[y*MW+x-1]||BRG[(y-1)*MW+x];HG[i]=wa?Math.min(s/9,-1.35):s/9;")
R1("if(bAdj(x,y))HG[i]=Math.max(HG[i],.06);","")
R1("const top=PLAT.top-.42,bot=-.42","const top=PLAT.top-.42,bot=-.62")
R1("WATER.material.onBeforeCompile=WATERHOOK(-.42);","WATER.material.onBeforeCompile=WATERHOOK(-.62);")
R1("WATER.position.set(MW/2,-.42,MH/2)","WATER.position.set(MW/2,-.62,MH/2)")
