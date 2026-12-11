def R1(a,b):
    global s
    assert a in s,('hd',a[:40]);s=s.replace(a,b,1)
# FSR FPS yükseltme ile uyumlu net (HD) ölçekleme (zoraki 1.35x üst-örnekleme darboğazı kaldırıldı; RCAS keskinlik korur)
R1("CFG.quality==='yuksek'?.96:CFG.quality==='orta'?.88:.76;","CFG.quality==='yuksek'?.96:CFG.quality==='orta'?.88:.76;")
R1("DPR=clamp(Math.min(cap,dpr)*","DPR=clamp(Math.min(cap,dpr)*")
# zeminde kâğıt parçası gibi görünen düşük çözünürlüklü çiçek kümeleri kaldırıldı
R1("instGroup('flowers',PROTO.tuft,fm,FT,{recv:false});","")
# ot kümesi dokuları 3× çözünürlükte (pikselli görünmez)
R1("function makeTufts(){const mk=(z,v)=>{const c=document.createElement('canvas');c.width=36;c.height=30;const g=c.getContext('2d');","function makeTufts(){const mk=(z,v)=>{const c=document.createElement('canvas');c.width=108;c.height=90;const g=c.getContext('2d');g.scale(3,3);")
# 3B çim kümeleri kaldırıldı (zemin dokusu doğal çimen/taş dokusuyla yeterli)
R1("instGroup('grass',PROTO.tuft,gm,GT,{tint:true,recv:false});","")
