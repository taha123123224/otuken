def R1(a,b):
    global s
    assert a in s,('tekmuzik',a[:50]);s=s.replace(a,b,1)
# 10.35.6: yalnızca "Ötüken - Bozkırın Huzuru" çalar (her bölgede, menüde dahil); eski sentez müziği kapalı; iki parçanın üst üste çalması düzeltildi
R1("const MUSL={menu:","const MUSL0={menu:")
R1("const MUSX={on:false","const MUSL={};for(const k in MUSL0)MUSL[k]=['bozkir1'];\nconst MUSX={on:false")
# aynı parça zaten çalıyorsa bölge değişince baştan başlatma; bekleyen eski kanalı iptal et
R1("next(ended){const L=MUSL[this.theme]||MUSL.village;","next(ended){const L=MUSL[this.theme]||MUSL.village;{const cc=this.ch[this.cur];if(!ended&&cc&&(cc.tv>0||cc.pending)&&cc.a.src&&L.length===1&&cc.a.src.indexOf('/'+L[0]+'.ogg')>=0)return;}")
R1("const old=this.ch[this.cur];if(old)old.tv=0;","const old=this.ch[this.cur];if(old){old.tv=0;old.pending=false;}")
R1("AU.setTheme0=AU.setTheme;","AU.setTheme0=function(){};")
