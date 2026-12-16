# 9.6.0 bigger world: 352x352 tiles, a full outer ring of regions (zones 11 Ay Ormanı, 12 Kızıl Kanyon, 13 Kara Yayla)
import re
def R(old,new,count=1):
    global s
    assert old in s,('patch05 missing',old[:90])
    s=s.replace(old,new,count)
R("const T=40,MW=288,MH=288,CH=16,VCX=144,VCY=144;","const T=40,MW=352,MH=352,CH=16,VCX=176,VCY=176;")
R("OUTZ=z=>z<5||z===9||z===10;","OUTZ=z=>z<5||z===9||z===10||z>=11;")
R("spawnPts={1:[],2:[],3:[],4:[],5:[],6:[],8:[],9:[],10:[]}","spawnPts={1:[],2:[],3:[],4:[],5:[],6:[],8:[],9:[],10:[],11:[],12:[],13:[]}")
R("""  if(d<139+(vnoise(tx*.13+40,ty*.13)-.5)*7){const a=Math.atan2(ty+.5-VCY,tx+.5-VCX);if(a>-Math.PI/2+.1&&a<-.14)return 9;if(a>.1&&a<.6)return 10;}""",
  """  {const ed=d-(vnoise(tx*.13+40,ty*.13)-.5)*7;if(ed<158){const a=Math.atan2(ty+.5-VCY,tx+.5-VCX);if(a>-Math.PI/2+.1&&a<-.14)return 9;if(a>=-.14&&a<.6)return 10;if(a>=.6&&a<2.35)return 11;if(a>=2.35||a<-2.45)return 12;return 13;}}""")
R("dmin=d-((aa>-Math.PI/2+.1&&aa<-.14)||(aa>.1&&aa<.6)?139:103);","dmin=d-158;")
s=s.replace("for(const z of [1,2,3,4,9,10])","for(const z of [1,2,3,4,9,10,11,12,13])")
s=s.replace("for(const z of [1,2,3,4,5,6,8,9,10])","for(const z of [1,2,3,4,5,6,8,9,10,11,12,13])")
s=s.replace("MP_ZONES=[1,2,3,4,5,6,8,9,10]","MP_ZONES=[1,2,3,4,5,6,8,9,10,11,12,13]")
s=s.replace("const n=z===9||z===10?3:z>=5?4:z>=3?3:4;","const n=z>=9?3:z>=5?4:z>=3?3:4;")
s=s.replace("n=z===9||z===10?3:z>=5?4:z>=3?3:4;","n=z>=9?3:z>=5?4:z>=3?3:4;")
R("const want={1:26,2:32,3:34,4:34,9:26,10:22};","const want={1:26,2:32,3:34,4:34,9:30,10:28,11:30,12:30,13:28};")
R("const dens=z===1?.09:z===2?.15:z===3?.12:z===9?.018:z===10?.13:.1;","const dens=z===1?.09:z===2?.15:z===3?.12:z===9?.018:z===10?.13:z===11?.17:z===12?.012:z===13?.045:.1;")
R("""    else if(z===10){if(q<.04)addDeco('log',x,y);""","""    else if(z===11){if(q<.05)addDeco('bush',x,y);else if(q<.07)addDeco('log',x,y);else if(q<.078)addDeco('crystal',x,y,{solid:1});else if(q<.084)addDeco('statue',x,y,{solid:1});}
    else if(z===12){if(q<.025)addDeco('deadbush',x,y);else if(q<.034)addDeco('pillar',x,y,{solid:1});else if(q<.046)addDeco('lava',x,y);else if(q<.05)addDeco('grave',x,y);}
    else if(z===13){if(q<.03)addDeco('deadbush',x,y);else if(q<.05)addDeco('grave',x,y);else if(q<.058)addDeco('pillar',x,y,{solid:1});else if(q<.064)addDeco('crystal',x,y,{solid:1});else if(q<.07)addDeco('statue',x,y,{solid:1});}
    else if(z===10){if(q<.04)addDeco('log',x,y);""")
R("const GRASS={1:[95,30,26],2:[122,26,19],3:[14,22,19],4:[205,26,86],5:[78,18,16],6:[268,10,13],7:[30,7,24],9:[44,38,40],10:[84,18,17]};",
  "const GRASS={1:[95,30,26],2:[122,26,19],3:[14,22,19],4:[205,26,86],5:[78,18,16],6:[268,10,13],7:[30,7,24],9:[44,38,40],10:[84,18,17],11:[168,24,17],12:[18,46,36],13:[262,12,21]};")
R("const base=z===9?['#8a7434','#b49a4a','#d8c070']:","const base=z===11?['#1a3a3a','#2a5450','#3a7068']:z===12?['#6a3a1e','#8a5228','#a86a34']:z===13?['#2e2a36','#423c4c','#5a5068']:z===9?['#8a7434','#b49a4a','#d8c070']:")
R("if(zz<=3||zz===9||zz===10)g.rect(px,py,T,T);","if(zz<=3||zz===9||zz===10||zz===11||zz===13)g.rect(px,py,T,T);")
R("h*=(z===4?1.9:z===3?1.3:z===9?1.6:z===10?.35:1);","h*=(z===4?1.9:z===3?1.3:z===9?1.6:z===10?.35:z===11?1.1:z===12?2.6:z===13?1.9:1);")
R("else (z===2||z===10?T_.pine:z===3?T_.redoak:z===4?T_.snowpine:T_.oak).push(it);","else (z===2||z===10||z===11||z===13?T_.pine:z===3||z===12?T_.redoak:z===4?T_.snowpine:T_.oak).push(it);")
R("if(z===10){dark+=.14;tint=[10,30,22];}","if(z===10){dark+=.14;tint=[10,30,22];}if(z===11){dark+=.2;tint=[8,20,48];}if(z===12){dark=dark*.9;tint=[52,20,8];}if(z===13){dark+=.16;tint=[30,14,44];}")
R("if(zone===10)fog.lerp(ENVC.z10||(ENVC.z10=new THREE.Color('#5e7262')),.55);","if(zone===10)fog.lerp(ENVC.z10||(ENVC.z10=new THREE.Color('#5e7262')),.55);if(zone===11)fog.lerp(ENVC.z11||(ENVC.z11=new THREE.Color('#2c4a66')),.5);if(zone===12)fog.lerp(ENVC.z12||(ENVC.z12=new THREE.Color('#d89060')),.42*(1-d));if(zone===13)fog.lerp(ENVC.z13||(ENVC.z13=new THREE.Color('#4a3a5a')),.5);")
R("const fogK=Math.max(weather.type==='fog'?weather.k:0,zone===2?.25:zone===10?.55:0,","const fogK=Math.max(weather.type==='fog'?weather.k:0,zone===2?.25:zone===10?.55:zone===11?.4:zone===13?.35:zone===12?.15:0,")
R("if(zone===10)HEMI.color.setRGB(.66,.8,.7);","if(zone===10)HEMI.color.setRGB(.66,.8,.7);if(zone===11)HEMI.color.setRGB(.55,.72,1);if(zone===12)HEMI.color.setRGB(1,.78,.6);if(zone===13)HEMI.color.setRGB(.78,.62,.95);")
R("z===10?.62:z===9?.06:.1;","z===10?.62:z===9?.06:z===11?.5:z===12?.12:z===13?.45:.1;")
R("for(const r of [24,40,56,80,103]){","for(const r of [24,40,56,80,103,158]){")
R("const ZONE_THEME=['village','forest','deep','valley','snow','dungeon','dungeon','snow','dungeon','steppe','swamp'];","const ZONE_THEME=['village','forest','deep','valley','snow','dungeon','dungeon','snow','dungeon','steppe','swamp','deep','valley','dungeon'];")
# terrain texture must stay within the GPU's texture limit on the bigger map
R("const PX=CFG.quality==='dusuk'?8:CFG.quality==='orta'?10:CFG.quality==='yuksek'?12:13,S=MW*PX;","const PX0=CFG.quality==='dusuk'?8:CFG.quality==='orta'?10:CFG.quality==='yuksek'?12:13,PX=Math.min(PX0,Math.floor(Math.min(8192,R3.capabilities.maxTextureSize||4096)/MW)),S=MW*PX;")
R("const zc=[[110,104,92],[64,104,56],[40,82,50],[78,46,46],[196,210,222],[86,92,62],[58,48,72],[70,66,62],[70,40,38],[168,146,86],[56,72,52]];","const zc=[[110,104,92],[64,104,56],[40,82,50],[78,46,46],[196,210,222],[86,92,62],[58,48,72],[70,66,62],[70,40,38],[168,146,86],[56,72,52],[38,70,84],[160,84,52],[78,64,96]];")
R("const gcol={1:[.82,1.02,.52],2:[.58,.82,.42],3:[.78,.48,.38],4:[.84,.88,.78],9:[1.02,.90,.54],10:[.54,.68,.40]};","const gcol={1:[.82,1.02,.52],2:[.58,.82,.42],3:[.78,.48,.38],4:[.84,.88,.78],9:[1.02,.90,.54],10:[.54,.68,.40],11:[.44,.72,.68],12:[.95,.64,.40],13:[.62,.54,.66]};")
R("const dens=z===4?.18:z===3?.35:z===9?.85:.6;if(h>dens)continue;","const dens=z===4?.18:z===3?.35:z===9?.85:z===12?.12:z===13?.3:.6;if(h>dens)continue;")
s=s.replace("vec2(${MW/1.5}.0,${MH/1.5}.0)","vec2(${(MW/1.5).toFixed(3)},${(MH/1.5).toFixed(3)})")
assert '${MW/1.5}.0' not in s
R("for(const R of [21,64,88]){","for(const R of [31,64,88,128]){")
R("roadC[k]=[];for(let s=0;s<101;s++){","roadC[k]=[];for(let s=0;s<150;s++){")
# calmer world: trees gather in groves with open clearings between them, fewer scattered rocks and props
R("if(r()<dens*(.18+grove*grove*2.3)*(.6+nz[i]*.8))solid[i]=1;else if(z>=2&&r()<(z===4?.02:.014))solid[i]=4;","if(r()<dens*(.025+grove*grove*1.75)*(.6+nz[i]*.8))solid[i]=1;else if(z>=2&&r()<(z===4?.008:.005))solid[i]=4;")
R("const z=zoneT(x,y);if(z===0||DGZ(z)||z===7)continue;const q=r();","const z=zoneT(x,y);if(z===0||DGZ(z)||z===7)continue;const q=r()*1.8;")
R("const REG=24;","const REG=48;")
