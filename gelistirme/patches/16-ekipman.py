# 10.8.0: new helmets, lamellar cuirass, textured steel for the warrior's plates (eq1.js)
a=s.find("if(o.helm){const hc=o.helmCol||'#8d9095',hm=mat(hc,{metal:1});const cap=");b=s.find("\n  else if(CL&&CL.wrap){}",a)
assert a>0 and b>a,'ekipman kask'
s=s[:a]+"if(o.helm){try{eqHelm(G,o,top);}catch(e){console.warn('kask',e);}}"+s[b:]
a=s.find("const cu=new THREE.Mesh(ggeo('cuir'");e="gear(R,'Spine2',cr,.2,.03,0);";b=s.find(e,a)
assert a>0 and b>a,'ekipman zirh'
s=s[:a]+"try{eqCuirass(R,o,gold);}catch(e){console.warn('zirh',e);}"+s[b+len(e):]
x="const iron=hmat(metal||'#64615e',{metal:1}),ironD=hmat(shade(metal||'#64615e',-.25),{metal:1}),leather=hmat('#3b281b',{r:.75});"
assert x in s,'ekipman demir'
s=s.replace(x,"const iron=eqMat(metal||'#8a8f96',{r:.3}),ironD=eqMat(shade(metal||'#8a8f96',-.25),{r:.36}),leather=hmat('#3b281b',{r:.75});",1)
