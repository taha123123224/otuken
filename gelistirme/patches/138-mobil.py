# 10.138.0 telefon: hafif veri paketleri, sıkıştırma yedeği, webp arka planlar
import re as _r
def R1(a,b,n=1):
    global s
    assert s.count(a)>=1,('138',a[:80]);s=s.replace(a,b) if n==0 else s.replace(a,b,n)
_T="(/iPhone|iPad|iPod|Android|Mobile|Tablet/i.test(navigator.userAgent)||(navigator.platform===\\'MacIntel\\'&&navigator.maxTouchPoints>1))"
for f in ['ha','hc','mon','hnat']:
    m=_r.search(r'<script src="veri/'+f+r'\.js\?v=([^"]*)"></script>',s);assert m,('138',f)
    s=s.replace(m.group(0),'<script>document.write(\'<script src="veri/\'+('+_T.replace("\\'","'")+'?\'m/\':\'\')+\''+f+'.js?v='+m.group(1)+'"><\\/script>\')</script>',1)
R1("?'koy_m':'koy')+'.js","?'m/koy_m':'koy')+'.js")
for f in ['atlas100','oba126','otuken_vadi']: R1('veri/'+f+'.png','veri/'+f+'.webp',0)
# paket çözücü: eski Safari'de de çalışsın (masaüstü dahil)
R1("return new Response(new Blob([new Uint8Array(data,off,n)]).stream().pipeThrough(new DecompressionStream('gzip'))).arrayBuffer()","return otkGz(new Uint8Array(data,off,n).slice().buffer)")

# yaprak atlası telefonda yarı boy (11 MB → 2,7 MB); arazi belleği artık mb3b'de sıkıştırılır (eski boşaltma görünmemiş parçaları siliyordu)
R1("c.width=2048;c.height=1024;const g=c.getContext('2d'),rr=mulberry(77);g.scale(2,2);","const lk138=(typeof MB!=='undefined'&&MB.on)?1:2;c.width=1024*lk138;c.height=512*lk138;const g=c.getContext('2d'),rr=mulberry(77);g.scale(lk138,lk138);")
R1("if(MB.ok>12&&!MB.tf){MB.tf=1;mbFreeTerrain();}","")
R1("if(typeof state!=='undefined'&&state==='play'){mbInstCull();mbLod();}","")

R1("<script>window.OTUKEN_SURUM=","<script>window.OTK_MOB=/iPhone|iPad|iPod|Android|Mobile|Tablet/i.test(navigator.userAgent)||(navigator.platform==='MacIntel'&&navigator.maxTouchPoints>1);window.OTUKEN_SURUM=")
# telefonda 4 yerine 2 nokta ışığı (piksel başına ışık hesabı yarıya iner)
R1("const PL=[];for(let i=0;i<4;i++)","const PL=[];for(let i=0;i<(window.OTK_MOB?2:4);i++)")
# açılış ısınması: telefonda yalnız yakındaki yaratık türleri kurulur
R1("const d=MD[type];if(d.kind==='dragon')continue;const n=","const d=MD[type];if(d.kind==='dragon'||(MB.on&&!mbIsit(type)))continue;const n=MB.on?1:")
# her gölgelendirici bağlamada kaynak kodunu okuyup diske yazan tanı kancası telefonda ciddi donma yapıyordu
R1("p.linkProgram=function(pr){try{let nm='?'","p.linkProgram=function(pr){if(!MBR.iz)return o8.apply(this,arguments);try{let nm='?'")
R1("const goster=()=>{if(MBR.last)mbRaporGoster(MBR.last);};","const goster=()=>{};")
R1("if(localStorage.getItem('mbLiteV')!=='2'){localStorage.setItem('mbLiteV','2')","if(localStorage.getItem('mbLiteV')!=='3'){localStorage.setItem('mbLiteV','3')")
R1("addEventListener('pagehide',()=>mbDiagYaz(true));","addEventListener('pagehide',()=>{mbDiagYaz(true);try{localStorage.setItem('mbDurum','menu');}catch(e){}});")
# çözünürlük: telefonda daha net, FPS düşerse daha çok inebilir
R1("DYN:1),.75,1.35);","DYN:1),MB.on?.6:.75,MB.on?1.8:1.35);")
R1("if(PERF.lo>=3&&DYN>.8&&!_busy){DYN=Math.max(.8,DYN-.1)","if(PERF.lo>=(MB.on?2:3)&&DYN>(MB.on?.55:.8)&&(!_busy||MB.on)){DYN=Math.max(MB.on?.55:.8,DYN-.1)")
R1("MB.dprCap=[1.3,1.15,1,.9,.8][MB.lite]","MB.dprCap=[1.6,1.3,1.1,.95,.8][MB.lite]")

# telefonda çok örneklemeli kenar yumuşatma (karo tabanlı ekran kartlarında neredeyse ücretsiz)
R1("antialias:!isTouch&&!(CFG.bloom||CFG.ssao||CFG.rays)","antialias:window.OTK_MOB?+(localStorage.getItem('mbLite')||0)<2:!isTouch&&!(CFG.bloom||CFG.ssao||CFG.rays)")
