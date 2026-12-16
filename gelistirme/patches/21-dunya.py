# 10.16.0: dünya 6.25 kat (352x352 -> 880x880 kare; 10.10'da 704'tü). Köyün kendisi aynı boyda kalır; köyün dışındaki her şey
# (bölge halkaları, yollar, göller, nehir, yayla, zindan kapıları, boss inleri, obalar, tarlalar) merkezden 2.5 kat uzağa taşınır.
import re
def RR(a,b,cnt=1):
    global s
    assert a in s,('dunya',a[:90]);s=s.replace(a,b) if cnt==0 else s.replace(a,b,cnt)
RR("const T=40,MW=352,MH=352,CH=16,VCX=176,VCY=176;","const T=40,MW=880,MH=880,CH=16,VCX=440,VCY=440,WSC=2.5,SO=v=>Math.abs(v)>=15?v*WSC:v;")
# köyden uzak sabit konumlar (merkeze göre 15 kareden uzak olanlar) iki katına çıkar
def big(m):
    n=float(m.group(3))
    if n<15:return m.group(0)
    v=round(n*2.5);t=('%d'%v) if v==int(v) else ('%g'%v)
    return 'VC'+m.group(1)+m.group(2)+t
s=re.sub(r"VC([XY])([+-])(\d+(?:\.\d+)?)(?![\d.])",big,s)
# bölge halkaları
RR("function zoneCalc(tx,ty){const d=hyp(tx+.5-VCX,ty+.5-VCY);if(d<24)return 0;if(d<40)return 1;if(d<32)return 1;if(d<56)return 2;if(d<80)return 3;if(d<103+(vnoise(tx*.2,ty*.2)-.5)*4)return 4;",
   "function zoneCalc(tx,ty){const d=hyp(tx+.5-VCX,ty+.5-VCY);if(d<30)return 0;const wob=(vnoise(tx*.042,ty*.042)-.5)*22+(vnoise(tx*.11+19,ty*.11+7)-.5)*8;if(d<100+wob)return 1;if(d<140+wob)return 2;if(d<200+wob)return 3;if(d<257+wob)return 4;")
RR("{const ed=d-(vnoise(tx*.13+40,ty*.13)-.5)*7;if(ed<158){","{const ed=d-(vnoise(tx*.052+40,ty*.052)-.5)*17;if(ed<395){")
RR("dmin=d-158;","dmin=d-395;")
RR("h*=clamp((d-25)/8,0,1);","h*=clamp((d-29)/8,0,1);")
# yollar ve yol süsleri
RR("roadC[k]=[];for(let s=0;s<150;s++){if(s>9){const rv=r();if(s>24){off+=(rv-.5)*.9;off=clamp(off,-5,5);}}","roadC[k]=[];for(let s=0;s<375;s++){if(s>9){const rv=r();if(s>30){off+=(rv-.5)*.9;off=clamp(off,-10,10);}}")
RR("for(const s of [26,40,60,80]){","for(const s of [34,100,150,200]){",0)
RR("for(let s=30;s<148;s++){const c=C[s];","for(let s=36;s<370;s++){const c=C[s];")
RR("for(const R of [31,64,88,128]){","for(const R of [44,160,220,320]){")
RR("function genFeatures(){const V=(x,y)=>[VCX+x,VCY+y];","function genFeatures(){const V=(x,y)=>Math.max(Math.abs(x),Math.abs(y))>=15?[VCX+x*WSC,VCY+y*WSC]:[VCX+x,VCY+y];")
RR("const a=.14+rr()*.42,d=106+rr()*30,","const a=.14+rr()*.42,d=(106+rr()*30)*WSC,")
# göller
RR("const SC4=4/3,","const SC4=10/3,")
RR("lake(sc4(lx,VCX),sc4(ly,VCY),lr*1.2,0);","lake(sc4(lx,VCX),sc4(ly,VCY),lr*2.6,0);")
RR("lake(sc4(lx,VCX),sc4(ly,VCY),lr*1.15,1);","lake(sc4(lx,VCX),sc4(ly,VCY),lr*2.5,1);")
# ağaçlar köyün yakınında başlamaz; canavar kampları büyük haritaya yayılır, seviye eşiği eski ölçekte kalır
RR("if(z===0||hyp(x+.5-VCX,y+.5-VCY)<26)continue;","if(z===0||hyp(x+.5-VCX,y+.5-VCY)<34)continue;")
RR("const want={1:19,2:23,3:25,4:25,9:22,10:20,11:22,12:22,13:20};","const want={1:60,2:70,3:80,4:80,9:70,10:64,11:70,12:70,13:64};")
RR("while(spawnPts[z].length<want[z]&&tries++<9000){","while(spawnPts[z].length<want[z]&&tries++<70000){")
RR("if(z===1&&d<32)continue;","if(z===1&&d<40)continue;")
RR("spawnPts[z].push({tx,ty,x:(tx+.5)*T,y:(ty+.5)*T,d});","spawnPts[z].push({tx,ty,x:(tx+.5)*T,y:(ty+.5)*T,d:d/WSC});")
# obalar ve tarlalar
RR("v.x=Math.round(VCX+Math.cos(ar)*v.r);v.y=Math.round(VCY+Math.sin(ar)*v.r);","v.x=Math.round(VCX+Math.cos(ar)*v.r*WSC);v.y=Math.round(VCY+Math.sin(ar)*v.r*WSC);")
RR("cx=VCX+Math.cos(ar)*r,cy=VCY+Math.sin(ar)*r;return {x0:","cx=VCX+Math.cos(ar)*(r+6),cy=VCY+Math.sin(ar)*(r+6);return {x0:")
# büyük harita halkaları ve kar örtüsü
RR("for(const r of [24,40,56,80,103,158]){","for(const r of [30,100,140,200,257,395]){")
RR("smoothstep(28.,70.,xd))*(1.-smoothstep(92.,106.,xd))","smoothstep(40.,175.,xd))*(1.-smoothstep(240.,265.,xd))")
# ana zemin dokusu: 4096 sınırı (bellek); ayrıntıyı katmanlı arazi gölgelendiricisi verir
RR("PX=Math.min(PX0,Math.floor(Math.min(8192,R3.capabilities.maxTextureSize||4096)/MW))","PX=Math.max(3,Math.min(PX0,Math.floor(Math.min(4096,R3.capabilities.maxTextureSize||4096)/MW)))")
# çimen: alan 4 kat, yoğunluk biraz düşer
RR("const h=hash(tx*17,ty*31);const dens=z===4?.18:z===3?.35:z===9?.85:z===12?.12:z===13?.3:.6;","const h=hash(tx*17,ty*31);const dens=(z===4?.18:z===3?.35:z===9?.85:z===12?.12:z===13?.3:.6)*.6;")
