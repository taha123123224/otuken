# 10.137.0 köy/oba canlıları (at, geyik…) da uzaktan görünür
assert s.count("(CFG.quality==='dusuk'?26:42)**2")==1
s=s.replace("(CFG.quality==='dusuk'?26:42)**2","(CFG.quality==='dusuk'?26:CFG.quality==='orta'?42:66)**2",1)
