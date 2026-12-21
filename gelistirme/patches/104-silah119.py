# 104-silah119.py: 28 Triumph2 3B silahı PACK98'e ekler ve gear94 NaN (elde görünmeme) hatasını kökten düzeltir.
for old104, new104 in [
    (
        "const sc=({fan:.78,sword:1.28,big:1.71,dagger:.67})[sub]/Math.max(.001,sz[a]);",
        "const _sub104=/fan|bell/i.test(k)?'fan':/big|twohand|axe|gaxe|scythe/i.test(k)?'big':/dagger|gdag|bow/i.test(k)?'dagger':'sword';const sc=(({fan:.78,sword:1.30,big:1.74,dagger:.68})[_sub104]||1.30)/Math.max(.001,sz[a]);"
    ),
    (
        "\nboot();\n})();",
        '\nObject.assign(PACK98,{"w_ce_sword":["silah119_0",0,175159],"w_ce_big":["silah119_0",175159,351904],"w_ce_dagger":["silah119_0",527063,99573],"w_ce_fan":["silah119_0",626636,200502],"w_dkc_sword":["silah119_0",827138,260201],"w_dkc_big":["silah119_0",1087339,264118],"w_dkc_sura":["silah119_0",1351457,668670],"w_dkc_dagger":["silah119_0",2020127,566991],"w_dkc_fan":["silah119_0",2587118,805102],"w_yyp_sword":["silah119_0",3392220,299756],"w_yyp_big":["silah119_1",0,268519],"w_yyp_scythe":["silah119_1",268519,342548],"w_yyp_dagger":["silah119_1",611067,668970],"w_yyp_fan":["silah119_1",1280037,292145],"w_hw_sword":["silah119_1",1572182,380384],"w_hw_big":["silah119_1",1952566,379537],"w_hw_sura":["silah119_1",2332103,494348],"w_hw_dagger":["silah119_1",2826451,505309],"w_hw_fan":["silah119_2",0,945617],"w_ea_sword":["silah119_2",945617,369555],"w_ea_big":["silah119_2",1315172,681856],"w_ea_sura":["silah119_2",1997028,603215],"w_ea_dagger":["silah119_2",2600243,790384],"w_ea_fan":["silah119_2",3390627,359419],"w_rc_sword":["silah119_2",3750046,271267],"w_rc_dagger":["silah119_2",4021313,259458],"w_rc_big":["silah119_2",4280771,262846],"w_rc_fan":["silah119_2",4543617,286883]});\n\nboot();\n})();'
    )
]:
    if s.count(old104) != 1:
        raise ValueError("104-silah119.py mismatch: " + old104[:70])
    s = s.replace(old104, new104)
