# 10.7.0: no needless haze — fog only far away; light mist kept for the swamp
a="const fogK=Math.max(weather.type==='fog'?weather.k:0,zone===2?.25:zone===10?.55:zone===11?.4:zone===13?.35:zone===12?.15:0,weather.type==='rain'?weather.k*.5:0);\n  SC.fog.near=lerp(26,10,fogK);"
assert a in s,'canli fog'
s=s.replace(a,"const fogK=Math.max(zone===10?.3:zone===11?.12:0,weather.type==='rain'?weather.k*.2:0);\n  SC.fog.near=lerp(50,24,fogK);",1)
