# 10.20: her zaman açık ve güneşli gündüz, sis ve hava perdesi yok, açık mavi nehirler, sakin çim, daha az orman,
# daha geniş ve açık zindanlar (engel oranı düşük), Yongan çevre yolu dışarı alındı, yeni zindan kapısı modeli
def R1(a,b,n=1):
    global s
    assert s.count(a)>=1,('dunya3',a[:60]);s=s.replace(a,b) if n==0 else s.replace(a,b,n)
R1("c.uIn.value=outdoor&&CFG.lighting?(hi?1:.7)*(1-weather.k*.5):0","c.uIn.value=0")
R1("weather.type=r<.86?'clear':'rain'","weather.type='clear'")
R1("WX.snow=!WX.snow","WX.snow=false")
R1("function motesInit(){if(MOTES.pts)return;const N=70","function motesInit(){if(MOTES.pts)return;const N=0")
R1("z<=2&&!night?2:0","0")
R1("color:0x1f5f7a,specular:0xb8d8e8,shininess:110,transparent:true,opacity:.84","color:0x52b8e0,specular:0xe0f2ff,shininess:140,transparent:true,opacity:.8")
R1("outgoingLight=mix(outgoingLight,vec3(.92,.96,.97)*(.35+uDay*.65),foam*.85);diffuseColor.a=max(diffuseColor.a,foam*.95);","outgoingLight=mix(outgoingLight,vec3(.92,.97,1.)*(.35+uDay*.65),foam*.3);diffuseColor.a=max(diffuseColor.a,foam*.4);")
R1("c*=i==0?vec3(1.12,1.2,1.0)","if(i==0||i==1||i==7){c=mix(zAvg[i]*vec3(1.02,1.06,.96),c,.26);}c*=i==0?vec3(1.12,1.2,1.0)")
R1("A[y*N+x]=d>R0-2.5?1:r()<.43?1:0","A[y*N+x]=d>R0-2.5?1:r()<.34?1:0")
R1("[44,160,220,320]","[68,160,220,320]")
R1("const am=new THREE.Mesh(archMk(g.dg,g.kind==='out'),lam);","const am=(typeof gtModel==='function'&&gtModel(g))||new THREE.Mesh(archMk(g.dg,g.kind==='out'),lam);")
R1("disc.position.set(x,y0+1.75,z);disc.scale.set(1,1.15,1);","disc.position.set(x,y0+(typeof gtModel==='function'?2.55:1.75),z);disc.scale.set(typeof gtModel==='function'?1.18:1,typeof gtModel==='function'?1.18:1.15,1);")
import re
m=re.search(r"const dens=z===1\?\.09:z===2\?\.15:z===3\?\.12:z===9\?\.018:z===10\?\.13:z===11\?\.17:z===12\?\.012:z===13\?\.045:\.1;",s)
assert m;s=s.replace(m.group(0),"const dens=(z===1?.09:z===2?.15:z===3?.12:z===9?.018:z===10?.13:z===11?.17:z===12?.012:z===13?.045:.1)*.45;",1)
R1("useModel(HORSEK,'horse'+(ANI.ready?'#a':''),buildHorse)","useModel(HORSEK,'horse'+(ANI.ready?'#a':'')+(P.mountK||'')+'#'+(typeof BN!=='undefined'?BN.v:0),()=>P.mountK&&typeof buildMount==='function'?buildMount(P.mountK):buildHorse())")
R1("useModel(hk,'horse'+(ANI.ready?'#a':''),buildHorse)","useModel(hk,'horse'+(ANI.ready?'#a':'')+(o.mk||'')+'#'+(typeof BN!=='undefined'?BN.v:0),()=>o.mk&&typeof buildMount==='function'?buildMount(o.mk):buildHorse())")
R1("mt:P.mounted?1:0,","mt:P.mounted?1:0,mk:P.mountK||null,")
R1("o.mt=!!p.mt","o.mt=!!p.mt;o.mk=typeof p.mk==='string'&&typeof MOUNTS!=='undefined'&&MOUNTS[p.mk]?p.mk:null")
R1("'tl','tlDay','tlLog'])o[k]=P[k];","'tl','tlDay','tlLog','mounts','mountK'])o[k]=P[k];")

R1("function paintRoad(pts,w=2.4,mea=1.5){const P=","function paintRoad(pts,w=2.4,mea=1.5){w*=1.3;const P=")
