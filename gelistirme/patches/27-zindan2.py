# 10.19: yeni zindan bölgeleri 14 (Örümcek Mağarası görünümü) ve 15 (Kara Tapınak görünümü); yeni silah aileleri:
# 'gdag' hançer sınıfı, 'gaxe' iki elli büyük silah sınıfı gibi davranır; düello vekil canavarı çizilmez ve yayınlanmaz.
import re
n0=len(re.findall(r"\b((?:g\.)?z)===6\b",s));n1=len(re.findall(r"\b((?:g\.)?z)===8\b",s))
s=re.sub(r"\b((?:g\.)?z)===6\b(?![.\d])",r"(\1===6||\1===14)",s)
s=re.sub(r"\b((?:g\.)?z)===8\b(?![.\d])",r"(\1===8||\1===15)",s)
assert n0>5 and n1>5,(n0,n1)
k=s.count('[1,2,3,4,5,6,8,9,10,11,12,13]');assert k>=2,k
s=s.replace('[1,2,3,4,5,6,8,9,10,11,12,13]','[1,2,3,4,5,6,8,9,10,11,12,13,14,15]')
nd=len(re.findall(r"([\w$.]*sub)==='dagger'",s));nb=len(re.findall(r"([\w$.]*sub)==='big'",s))
s=re.sub(r"([\w$.]*sub)==='dagger'",r"(\1==='dagger'||\1==='gdag')",s)
s=re.sub(r"([\w$.]*sub)==='big'",r"(\1==='big'||\1==='gaxe')",s)
assert nd>8 and nb>8,(nd,nb)
a="for(const m of mobs){if(m.dead&&m.deadT<=0)continue;if(!inView(m.x,m.y,m.boss?7:3.5))continue;"
assert a in s;s=s.replace(a,"for(const m of mobs){if(m.duel)continue;if(m.dead&&m.deadT<=0)continue;if(!inView(m.x,m.y,m.boss?7:3.5))continue;",1)
a="for(const m of mobs){let near=false;for(const t of TL)"
assert a in s;s=s.replace(a,"for(const m of mobs){if(m.duel)continue;let near=false;for(const t of TL)",1)
a="const deco=g.z===5?['mstatue','mpillar','vine','bones']:(g.z===8||g.z===15)?"
assert a in s;s=s.replace(a,"const deco=g.z===5?['mstatue','mpillar','vine','bones']:g.z===14?['pcrystal','bones','mpillar','pcrystal']:(g.z===8||g.z===15)?",1)
