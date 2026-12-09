# 10.10.0: dünya 4 kat büyür (352x352 -> 704x704 kare). Köyün kendisi aynı boyda kalır; köyün dışındaki her şey
# (bölge halkaları, yollar, göller, nehir, yayla, zindan kapıları, boss inleri, obalar, tarlalar) merkezden 2 kat uzağa taşınır.
import re
def RR(a,b,cnt=1):
    global s
    assert a in s,('dunya',a[:90]);s=s.replace(a,b) if cnt==0 else s.replace(a,b,cnt)
RR("const T=40,MW=352,MH=352,CH=16,VCX=176,VCY=176;","const T=40,MW=704,MH=704,CH=16,VCX=352,VCY=352,WSC=2,SO=v=>Math.abs(v)>=15?v*WSC:v;")
# köyden uzak sabit konumlar (merkeze göre 15 kareden uzak olanlar) iki katına çıkar
def big(m):
    n=float(m.group(3))
    if n<15:return m.group(0)
    v=n*2;t=('%d'%v) if v==int(v) else ('%g'%v)
    return 'VC'+m.group(1)+m.group(2)+t
s=re.sub(r"VC([XY])([+-])(\d+(?:\.\d+)?)(?![\d.])",big,s)
# bölge halkaları
RR("function zoneCalc(tx,ty){const d=hyp(tx+.5-VCX,ty+.5-VCY);if(d<24)return 0;if(d<40)return 1;if(d<32)return 1;if(d<56)return 2;if(d<80)return 3;if(d<103+(vnoise(tx*.2,ty*.2)-.5)*4)return 4;",
   "function zoneCalc(tx,ty){const d=hyp(tx+.5-VCX,ty+.5-VCY);if(d<30)return 0;if(d<80)return 1;if(d<112)return 2;if(d<160)return 3;if(d<206+(vnoise(tx*.1,ty*.1)-.5)*8)return 4;")
RR("{const ed=d-(vnoise(tx*.13+40,ty*.13)-.5)*7;if(ed<158){","{const ed=d-(vnoise(tx*.065+40,ty*.065)-.5)*14;if(ed<316){")
RR("dmin=d-158;","dmin=d-316;")
RR("h*=clamp((d-25)/8,0,1);","h*=clamp((d-29)/8,0,1);")
# yollar ve yol süsleri
RR("roadC[k]=[];for(let s=0;s<150;s++){if(s>9){const rv=r();if(s>24){off+=(rv-.5)*.9;off=clamp(off,-5,5);}}","roadC[k]=[];for(let s=0;s<300;s++){if(s>9){const rv=r();if(s>30){off+=(rv-.5)*.9;off=clamp(off,-8,8);}}")
RR("for(const s of [26,40,60,80]){","for(const s of [34,80,120,160]){",0)
RR("for(let s=30;s<148;s++){const c=C[s];","for(let s=36;s<296;s++){const c=C[s];")
RR("for(const R of [31,64,88,128]){","for(const R of [44,128,176,256]){")
RR("function genFeatures(){const V=(x,y)=>[VCX+x,VCY+y];","function genFeatures(){const V=(x,y)=>Math.max(Math.abs(x),Math.abs(y))>=15?[VCX+x*WSC,VCY+y*WSC]:[VCX+x,VCY+y];")
RR("const a=.14+rr()*.42,d=106+rr()*30,","const a=.14+rr()*.42,d=(106+rr()*30)*WSC,")
# göller
RR("const SC4=4/3,","const SC4=8/3,")
RR("lake(sc4(lx,VCX),sc4(ly,VCY),lr*1.2,0);","lake(sc4(lx,VCX),sc4(ly,VCY),lr*2.1,0);")
RR("lake(sc4(lx,VCX),sc4(ly,VCY),lr*1.15,1);","lake(sc4(lx,VCX),sc4(ly,VCY),lr*2,1);")
# ağaçlar köyün yakınında başlamaz; canavar kampları büyük haritaya yayılır, seviye eşiği eski ölçekte kalır
RR("if(z===0||hyp(x+.5-VCX,y+.5-VCY)<26)continue;","if(z===0||hyp(x+.5-VCX,y+.5-VCY)<34)continue;")
RR("const want={1:19,2:23,3:25,4:25,9:22,10:20,11:22,12:22,13:20};","const want={1:40,2:46,3:52,4:52,9:46,10:42,11:46,12:46,13:42};")
RR("while(spawnPts[z].length<want[z]&&tries++<9000){","while(spawnPts[z].length<want[z]&&tries++<40000){")
RR("if(z===1&&d<32)continue;","if(z===1&&d<40)continue;")
RR("spawnPts[z].push({tx,ty,x:(tx+.5)*T,y:(ty+.5)*T,d});","spawnPts[z].push({tx,ty,x:(tx+.5)*T,y:(ty+.5)*T,d:d/WSC});")
# obalar ve tarlalar
RR("v.x=Math.round(VCX+Math.cos(ar)*v.r);v.y=Math.round(VCY+Math.sin(ar)*v.r);","v.x=Math.round(VCX+Math.cos(ar)*v.r*WSC);v.y=Math.round(VCY+Math.sin(ar)*v.r*WSC);")
RR("cx=VCX+Math.cos(ar)*r,cy=VCY+Math.sin(ar)*r;return {x0:","cx=VCX+Math.cos(ar)*(r+6),cy=VCY+Math.sin(ar)*(r+6);return {x0:")
# büyük harita halkaları ve kar örtüsü
RR("for(const r of [24,40,56,80,103,158]){","for(const r of [30,80,112,160,206,316]){")
RR("smoothstep(28.,70.,xd))*(1.-smoothstep(92.,106.,xd))","smoothstep(40.,140.,xd))*(1.-smoothstep(190.,212.,xd))")
# ana zemin dokusu: 4096 sınırı (bellek); ayrıntıyı katmanlı arazi gölgelendiricisi verir
RR("PX=Math.min(PX0,Math.floor(Math.min(8192,R3.capabilities.maxTextureSize||4096)/MW))","PX=Math.max(3,Math.min(PX0,Math.floor(Math.min(4096,R3.capabilities.maxTextureSize||4096)/MW)))")
# çimen: alan 4 kat, yoğunluk biraz düşer
RR("const h=hash(tx*17,ty*31);const dens=z===4?.18:z===3?.35:z===9?.85:z===12?.12:z===13?.3:.6;","const h=hash(tx*17,ty*31);const dens=(z===4?.18:z===3?.35:z===9?.85:z===12?.12:z===13?.3:.6)*.72;")
