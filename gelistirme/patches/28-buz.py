# 10.20: Buzul Mağarası'nın kendi görünümü: buz kristalleri, mavi-beyaz kaya, soğuk ışık ve kar zerreleri.
def R1(a,b):
    global s
    assert a in s,('buz',a[:70]);s=s.replace(a,b,1)
R1("['pcrystal','bones','mpillar','pcrystal']","['icrystal','bones','icrystal','mpillar','icrystal']")
R1("['mstatue','mpillar','egg','pcrystal'].includes(t)","['mstatue','mpillar','egg','pcrystal','icrystal'].includes(t)")
i=s.index("  PROTO.pcrystal=merge(");j=s.index("\n",i)
s=s[:j]+"\n  PROTO.icrystal=merge([part(new THREE.OctahedronGeometry(.34,0),'#bfefff',M(0,.85,0,1,3.1,1,0,0,.18)),part(new THREE.OctahedronGeometry(.26,0),'#7fd0ff',M(.32,.6,.22,1,2.5,1,0,.3,-.35)),part(new THREE.OctahedronGeometry(.24,0),'#e8fbff',M(-.3,.55,-.12,1,2.3,1,0,-.2,.38)),part(new THREE.OctahedronGeometry(.18,0),'#9fe0ff',M(.05,.35,-.35,1,1.8,1,0,0,-.5))]);"+s[j:]
R1("t==='pcrystal'?glowP:","(t==='pcrystal'||t==='icrystal')?glowP:")
R1("z===5?[95,12,14]:(z===6||z===14)?[268,10,11]","z===5?[95,12,14]:z===14?[200,28,34]:(z===6||z===14)?[268,10,11]")
R1("return {dark:(z===6||z===14)?.62:","return z===14?{dark:.36,tint:[30,60,90],h,golden:0,sunX:.3,z}:{dark:(z===6||z===14)?.62:")
R1("else if((z===6||z===14))k=['mote',[.8,.5,1],","else if(z===14)k=['mote',[.85,.95,1],[0,-.05,0],.6,.07,.85,.6];else if((z===6||z===14))k=['mote',[.8,.5,1],")
R1("c:(z===8||z===15)?[1.15,.48,.42]:[1,1,1]","c:(z===8||z===15)?[1.15,.48,.42]:z===14?[.78,1.02,1.3]:[1,1,1]")
