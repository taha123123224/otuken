def R1(a,b):
    global s
    assert a in s,('pazar',a[:40]);s=s.replace(a,b,1)
# sunucudan gelen özel mesajlar için kanca (Büyük Pazar çevrimdışı tezgâhları)
R1("function handle(m){\n    if(m.t==='welcome'){","function handle(m){\n    if(NET.hooks){for(const f of NET.hooks)try{if(f(m))return;}catch(_){}}\n    if(m.t==='welcome'){")
# uzaktaki karakter/NPC titremesi: iskelet her karede güncellenir (20 Hz kısma, üstüne her karede binen poz düzeltmeleriyle
# iki poz arasında gidip gelmeye yol açıyordu); yakın/uzak eşiğine tampon payı
R1("const far=CAM3.position.distanceToSquared(R.root.position)>26*26;R._acc=(R._acc||0)+dt;if(!far||R._acc>.05){R.mixer.update(R._acc);R._acc=0;}",
   "const far=R._far=CAM3.position.distanceToSquared(R.root.position)>(R._far?23*23:28*28);R._acc=(R._acc||0)+dt;{R.mixer.update(R._acc);R._acc=0;}")
# yükseltme parıltısı diğer oyunculara da: ekipmanın en yüksek seviyesi varlık bilgisinde (w[4])
R1("w:w?[w.sub,w.tier,P.eq.weapon.plus,a?a.tier:0]:null","w:w?[w.sub,w.tier,P.eq.weapon.plus,a?a.tier:0,typeof eqGp==='function'?eqGp():0]:null")
# isim plakaları (np1.js)
R1("drawLabel(p[0],p[1],`Sv.${o.l||1} ${o.n||'Oyuncu'}`,SOC.friends.has(o.u)?'#8ff0b0':'#8fc8ff',12);if(o.kn)drawLabel(p[0],p[1]-14,`‹${o.kn}›`,o.kc||'#d9a548',11);if(CFG.bubbles&&o.sayT>0&&o.say)drawBubble(p[0],p[1]-(o.kn?28:14),o.say);}",
   "if(typeof npDrawOther==='function')npDrawOther(o,p);else{drawLabel(p[0],p[1],`Sv.${o.l||1} ${o.n||'Oyuncu'}`,'#8fc8ff',12);}}")
R1("if(P.hp<S.maxHp*.999){drawHpBar(p[0],y+4,40,P.hp/S.maxHp,'#5ad07a');}drawLabel(p[0],y-4,`Sv.${P.lvl} ${P.name}`,'#ebe1c8',12);\n      if(P.clan)drawLabel(p[0],y-18,`‹${P.clan.name}›`,P.clan.color||'#d9a548',11);if(CFG.bubbles&&P.sayT>0&&P.say)drawBubble(p[0],y-(P.clan?32:18),P.say);}}",
   "if(typeof npDrawMe==='function')npDrawMe(p);else drawLabel(p[0],y-4,`Sv.${P.lvl} ${P.name}`,'#ebe1c8',12);}}")
# kayıt: çerçeveler ve pazar emaneti
R1("'pzSave','gor'])o[k]=P[k];","'pzSave','gor','cfs','cf','pzBekle','pzPend'])o[k]=P[k];")
# varlık: seçili çerçeve
R1("ev:typeof eqvPres==='function'?eqvPres():null};","ev:typeof eqvPres==='function'?eqvPres():null,cf:P.cf||null};")
R1("o.ev=typeof eqvParse==='function'?eqvParse(p.ev):null;","o.ev=typeof eqvParse==='function'?eqvParse(p.ev):null;o.cf=typeof p.cf==='string'?p.cf.slice(0,12):null;")
