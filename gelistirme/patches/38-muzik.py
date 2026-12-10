def R1(a,b):
    global s
    assert a in s,('muzik',a[:40]);s=s.replace(a,b,1)
# 10.35.5: "Ötüken - Bozkırın Huzuru" ana tema: menüde, köyde, bozkırda, vadide ve ormanda ilk çalan parça
R1("const MUSL={menu:['menu1'],village:['village1','village2','village3'],forest:['forest1','forest2'],deep:['deep1','forest2'],valley:['valley1','valley2'],",
   "const MUSL={menu:['bozkir1','menu1'],village:['bozkir1','village1','village2','village3'],forest:['forest1','bozkir1','forest2'],deep:['deep1','forest2'],valley:['bozkir1','valley1','valley2'],")
R1("steppe:['valley2','valley1']","steppe:['bozkir1','valley2','valley1']")
R1("this.pos[this.theme]==null?Math.floor(R()*L.length):","this.pos[this.theme]==null?0:")
