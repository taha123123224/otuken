# 10.105.0 -> 10.106.0: Anıt panel fix, Ejderha Anıtı, portal bank temizliği, geçit kapısı oturması, binek inişi, Triumph2 zindan mimarisi
for x103, y103 in [
    (
        "\nboot();\n})();",
        '\nObject.assign(PACK98,{"ikashop_stall":["yapi103_a",0,272501],"ikashop_auc":["yapi103_a",272501,4027],"pshop1":["yapi103_a",276528,129947],"pshop2":["yapi103_a",406475,103276],"pshop3":["yapi103_a",509751,119054],"pshop4":["yapi103_a",628805,106536],"g_forge":["yapi103_a",735341,343714],"g_work":["yapi103_a",1079055,787497],"g_altar":["yapi103_a",1866552,908251],"g_train":["yapi103_a",2774803,1091483],"g_sym":["yapi103_a",3866286,35560],"sand_deco":["yapi103_a",3901846,135411],"n_goldstatue":["yapi103_b",0,377270],"n_haetae":["yapi103_b",377270,287415],"n_dragonst":["yapi103_b",664685,190682],"n_flag_a":["yapi103_b",855367,117498],"n_flag_b":["yapi103_b",972865,121505],"n_flag_c":["yapi103_b",1094370,131281],"n_mailbox":["yapi103_b",1225651,219824],"z_lion":["yapi103_b",1445475,255547],"z_lantern":["yapi103_b",1701022,68383],"z_tent_e1":["yapi103_b",1769405,454435],"z_tent_war":["yapi103_b",2223840,53503],"z_devil_pil":["yapi103_b",2277343,453964],"z_house_a":["yapi103_b",2731307,345925],"z_house_c":["yapi103_b",3077232,375909],"m_wolf":["canavar103_0",0,712042],"m_awolf":["canavar103_0",712042,399169],"m_boar":["canavar103_0",1111211,512207],"m_bear":["canavar103_0",1623418,396524],"m_tiger":["canavar103_0",2019942,717817],"m_orc1":["canavar103_1",0,421670],"m_orc2":["canavar103_1",421670,427756],"m_ent":["canavar103_1",849426,525849],"m_ghost":["canavar103_1",1375275,841588],"m_dog":["canavar103_1",2216863,751159],"m_icewolf":["canavar103_2",0,755656],"m_yeti":["canavar103_2",755656,739020],"m_ninetail":["canavar103_2",1494676,805289],"m_dragonman":["canavar103_2",2299965,337838],"m_skel":["canavar103_3",0,718558],"m_firetiger":["canavar103_3",718558,513608],"m_skipia1":["canavar103_3",1232166,487734],"m_skipia2":["canavar103_3",1719900,930109],"m_barbboss":["canavar103_3",2650009,881669],"wing_dragon":["ekipman103_0",0,729961],"wing_frost":["ekipman103_0",729961,488581],"wing_dark":["ekipman103_0",1218542,277876],"wing_forest":["ekipman103_0",1496418,529677],"wing_fox":["ekipman103_0",2026095,703935],"wing_azola":["ekipman103_0",2730030,473924],"w_arc_sword":["ekipman103_1",0,486776],"w_arc_big":["ekipman103_1",486776,359952],"w_arc_sura":["ekipman103_1",846728,482892],"w_arc_dagger":["ekipman103_1",1329620,940879],"w_arc_fan":["ekipman103_1",2270499,1423277],"w_aa_sword":["ekipman103_1",3693776,335413],"w_aa_big":["ekipman103_1",4029189,442698],"w_aa_dagger":["ekipman103_1",4471887,339640],"w_aa_fan":["ekipman103_1",4811527,172910],"dg_wall1":["zindan106",0,106098],"dg_wall2":["zindan106",106098,106353],"dg_pil1":["zindan106",212451,99282],"dg_pil2":["zindan106",311733,104031],"dg_fence":["zindan106",415764,101172],"dg_arch":["zindan106",516936,454562],"dg_stone":["zindan106",971498,454511]});\nif(typeof tr103RegisterGear==="function")tr103RegisterGear();if(typeof bl113ApplyItemBalance==="function"){bl113ApplyItemBalance();bl113HookCombat();bl113HookInv();bl113HookMarket();}\nboot();\n})();',
    ),
    (
        "if((m.boss||(!m.metin&&DGZ(zoneW(m.x,m.y))))&&syncBoss100(m,dead))continue;",
        "if((m.boss||(!m.metin&&DGZ(zoneW(m.x,m.y))))&&syncBoss100(m,dead))continue;\n    if(typeof syncMob103==='function'&&syncMob103(m,dead))continue;",
    ),
    (
        "if(typeof starTex==='function')starTex();",
        "if(typeof starTex==='function')starTex();\n    if(typeof tr103VfxInit==='function')tr103VfxInit();",
    ),
    (
        " const clips=OBA.motion[R.hc.oba];const clip=(kitKind95(R._wsub)==='big'&&id<3&&clips?.['big'+id])||clips?.['hit'+id];if(!clip)return w;\n",
        " const clips=OBA.motion[R.hc.oba];const clip=(t.anim&&clips?.['sk_'+t.anim.k])||(kitKind95(R._wsub)==='big'&&id<3&&clips?.['big'+id])||clips?.['hit'+id];if(!clip)return w;\n",
    ),
    (
        " const w=(H.W+2.35)*1.06,d=Math.min(H.D+2.1,Math.max(H.D*.9,w*a.dim.z/a.dim.x));\n const height=BI98.height*clamp(w*a.dim.y/a.dim.x*1.43,type==='han'||type==='konak'?7.65:type==='ahir'?4.9:5.75,9.8);\n",
        " const w=(H.W+3.05)*1.24,d=Math.min(H.D+3.5,Math.max(H.D*1.12,w*a.dim.z/a.dim.x));\n const height=BI98.height*clamp(w*a.dim.y/a.dim.x*1.48,type==='han'||type==='konak'?9.2:type==='ahir'?5.9:7.1,11.8);\n",
    ),
    (
        " const mid=(c.hA+c.hB)/2+.1-sy*(p[48]+p[0])/2;\n const tr=new THREE.Matrix4().makeRotationY(-Math.atan2(c.uy,c.ux));\n tr.multiply(new THREE.Matrix4().set(c.Ld/(dim.x*.962),0,0,0,slope,sy,0,0,0,0,1.13*c.W/dim.z,0,0,0,0,1));\n",
        " const mid=(c.hA+c.hB)/2-.06-sy*(p[48]+p[0])/2;\n const tr=new THREE.Matrix4().makeRotationY(-Math.atan2(c.uy,c.ux));\n tr.multiply(new THREE.Matrix4().set((c.Ld+1.35)/(dim.x*.962),0,0,0,slope,sy,0,0,0,0,1.18*c.W/dim.z,0,0,0,0,1));\n",
    ),
    (
        "  P={name,cls,lvl:1,exp:0,str:c.st.str,dex:c.st.dex,vit:c.st.vit,int:c.st.int,statPts:0,skillPts:3,skills:[0,0,0,0],gold:800,",
        "  P={name,cls,lvl:1,exp:0,str:c.st.str,dex:c.st.dex,vit:c.st.vit,int:c.st.int,statPts:0,skillPts:3,skills:[0,0,0,0],gold:2500,starterGuide:1,anitBagis:0,",
    ),
    (
        "  P.eq.weapon=mkItem(c.start,{nsock:3});P.eq.armor=mkItem('armor0',{nsock:3});",
        "  P.eq.weapon=mkItem(c.start,{nsock:3});P.eq.armor=null;",
    ),
    (
        "'seen','story','daily','look'",
        "'seen','story','daily','look','anitBagis','anitBuffUntil','starterGuide','isGM'",
    ),
    # Dağ geçiş kapılarının sol/sağ tabanını eğimli zemine tam oturt (havada kalma biter)
    (
        " dagPlace96(k,x,hAt(x,z)-.36,z,width,yaw);\n",
        " const gh106=Math.min(hAt(x,z),hAt(x-r.dz*width*.46,z+r.dx*width*.46),hAt(x+r.dz*width*.46,z-r.dx*width*.46));\n dagPlace96(k,x,gh106-.78,z,width,yaw);\n",
    ),
    # Binek üstünden vuruş ve yetenek engeli: saldırı/yetenek yapınca her seviyede binekten iner!
    (
        "if(P.mounted&&(P.horseLv||1)<3){P.mounted=false;log('Attan indin.');}",
        "if(P.mounted){P.mounted=false;log('Savaşmak için binekten indin.','sys');}",
    ),
    (
        "function useSkill(i){\n  if(P.dead||state!=='play'||paused)return;",
        "function useSkill(i){\n  if(P.dead||state!=='play'||paused)return;if(P.mounted)dismount();",
    ),
    (
        "x:VCX*T+20,y:(VCY+1.6)*T",
        "x:VCX*T,y:(VCY+4.2)*T",
    ),
]:
    if s.count(x103) != 1:
        raise ValueError("103-triumph-mega.py patch mismatch: " + x103[:80])
    s = s.replace(x103, y103)
