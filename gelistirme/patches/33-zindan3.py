# 10.27: zindanlarda yol kesen taş sütun, heykel, yumurta ve kristal yok; yalnızca duvar dibinde meşale ve seyrek, geçilebilir süs
import re
pat=re.compile(r"else if\(q2<\.1\d?\)\{const t=pick\(deco\);addDeco\(t,tx,ty,\{solid:\[[^\]]*\]\.includes\(t\)\?1:0,dg:k\}\);\}")
assert pat.search(s),'zindan3'
s=pat.sub("else if(q2<.035&&wallN){const t=pick(deco.filter(t=>!['mstatue','mpillar','egg','pcrystal','icrystal'].includes(t)));if(t)addDeco(t,tx,ty,{solid:0,dg:k});}",s,count=1)
