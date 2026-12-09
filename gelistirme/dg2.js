// ================= DG2 v10.19: iki yeni zindan =================
// · Buzul Mağarası (kuzeydoğu köşe, Sv. 60+): Ayaz Dişi kurtları, Buz Devleri, Kırağı Cadıları; patron: Buz Azdahası (yeni ejder modeli).
// · Ateş Kalesi (güney uç, Sv. 70+): Kor Tazıları, Lav İblisleri, Ateş Rahipleri; patron: Kızıl Ejder.
// Kapıları Buzul Dağları'nda (kuzeydoğu) ve güneyde. Mağara üretimi, meşaleler, kamp noktaları mevcut zindan sistemiyle aynıdır;
// bölge 14 Örümcek Mağarası'nın, bölge 15 Kara Tapınak'ın ışık ve zemin görünümünü kullanır (patches/27-zindan2.py).
DG.frost={z:14,cx:MW-40,cy:40,r:34,lv:60,n:'Buzul Mağarası',boss:'buzazdaha',gate:[VCX+152,VCY-150]};
DG.fire={z:15,cx:Math.round(MW/2),cy:MH-40,r:34,lv:70,n:'Ateş Kalesi',boss:'kizilejder',gate:[VCX-30,VCY+236]};
ZONE_N[14]='Buzul Mağarası';ZONE_N[15]='Ateş Kalesi';spawnPts[14]=[];spawnPts[15]=[];
const dgC=(base,o)=>Object.assign({},MD[base],o);
MD.ayazdis=dgC('icewolf',{n:'Ayaz Dişi',lvl:62,size:19,col:'#6f9ab5',col2:'#f4fbff',dg:'frost'});
MD.buzdev=dgC('yeti',{n:'Buz Devi',lvl:66,size:29,col:'#a8c8dc',dg:'frost'});
MD.kiragicadi=dgC('icewitch',{n:'Kırağı Cadısı',lvl:69,body:'#1a3a5a',trim:'#c8f4ff',cape:'#0e2236',dg:'frost'});
MD.buzazdaha={n:'Buz Azdahası',lvl:74,kind:'dragon',col:'#5f9fc4',col2:'#eaf8ff',eye:'#8ff6ff',horn:'#f0faff',size:48,spd:100,boss:1,aggro:1,mat:'m_ice',dg:'frost'};
MD.kortazi=dgC('hellhound',{n:'Kor Tazısı',lvl:72,size:21,col:'#3a0e06',col2:'#ffa040',dg:'fire'});
MD.laviblis=dgC('demon',{n:'Lav İblisi',lvl:76,size:22,skin:'#d8482a',body:'#1a0806',trim:'#ffb040',cape:'#6a1606',dg:'fire'});
MD.atesrahip=dgC('darkmonk',{n:'Ateş Rahibi',lvl:79,trim:'#ff7a2a',cape:'#5a1206',dg:'fire'});
MD.kizilejder={n:'Kızıl Ejder',lvl:86,kind:'dragon',col:'#8a1e12',col2:'#ffb868',eye:'#ffd040',horn:'#2a1a14',size:56,spd:104,boss:1,aggro:1,mat:'m_erlik',dg:'fire'};
{const tf=typeFor;typeFor=function(z,d){if(z===14)return d<14?'ayazdis':d<26?'buzdev':'kiragicadi';if(z===15)return d<14?'kortazi':d<26?'laviblis':'atesrahip';return tf(z,d);};}
defItem('box_fr',{name:'Buz Azdahası Sandığı',type:'box',dg:'frost',stack:1,price:16000,col:'#9fe8ff',d:'Aç: Buzul Mağarası benzersiz eşyaları, Ejderha Efsunu, kitaplar ve Yang çıkabilir.'});
defItem('box_fi',{name:'Kızıl Ejder Sandığı',type:'box',dg:'fire',stack:1,price:24000,col:'#ff8a3a',d:'Aç: Ateş Kalesi benzersiz eşyaları, Ejderha Efsunu, kitaplar ve Yang çıkabilir.'});
DG_DROPS.frost=[['u_fr_saber',.003,.22],['u_fr_gdag',.003,.22],['m_ice',.14,1],['e_add',.03,.6],['e_rare',.008,.35],['st_boss',.01,.35],['st_skill',.01,.3],['b_soul',.008,.4],['s_tele',.04,.5],['box_fr',0,1]];
DG_DROPS.fire=[['u_fi_gaxe',.003,.2],['u_fi_axe',.003,.22],['m_erlik',.14,1],['e_add',.03,.6],['e_rare',.01,.4],['st_boss',.012,.4],['st_hp',.01,.35],['b_soul',.01,.45],['s_tele',.04,.5],['box_fi',0,1]];
for(const k of ['st_boss','st_skill','st_hp','b_soul','m_erlik'])if(!ITEMS[k])for(const L of [DG_DROPS.frost,DG_DROPS.fire]){const i=L.findIndex(x=>x[0]===k);if(i>=0)L.splice(i,1);}
