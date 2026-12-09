// ================= LT1 v10.17: altın saat ışığı (sis değil, güneşin vurduğu canlı bir dünya) =================
// Hacimsel ışık varsayılan olarak kapandı (havaya süt gibi yayılan pus veriyordu). Yerine fotoğraf/sinema aydınlatması:
// · güneş alçakta (en fazla ~38°) → uzun, keskin gölgeler; sıcak altın renk ve daha güçlü doğrudan ışık
// · gökten gelen dolgu ışığı serin ve daha az → gölgeler derin ve mavimsi, güneşli yüzeyler sıcak (yüksek kontrast)
// · yerden yansıyan ılık sekme ışığı, pus/sis uzağa itildi, renk derecelendirmesi daha doygun ve kontrastlı
if(CFG.volLight===undefined)CFG.volLight=false;
{const ae=applyEnv;applyEnv=function(env,tx,tz){ae(env,tx,tz);try{if(!env||env.menu||(typeof DGENV!=='undefined'&&DGENV[env.z])||CFG.lighting===false)return;
  const d=env.dark,day=clamp(1-d*1.6,0,1);if(day<=0)return;const g=env.golden||0;const su=SKY.material.uniforms;
  const sd=su.sunDir.value.clone();if(sd.y>.62){const h=Math.hypot(sd.x,sd.z)||1;sd.x=sd.x/h*.785;sd.z=sd.z/h*.785;sd.y=.62;sd.normalize();}
  SUN.position.set(tx+sd.x*60,sd.y*60,tz+sd.z*60);if(CFG.shadows&&R3.shadowMap.enabled){const ts=52/2048;SUN.position.x=Math.round(SUN.position.x/ts)*ts;SUN.position.z=Math.round(SUN.position.z/ts)*ts;}
  const wk=1-weather.k*.5;
  SUN.color.setRGB(1,lerp(.86,.72,g),lerp(.64,.46,g));SUN.intensity=lerp(SUN.intensity,2.9*wk,day);
  HEMI.color.setRGB(lerp(HEMI.color.r,.52,day),lerp(HEMI.color.g,.66,day),lerp(HEMI.color.b,.98,day));HEMI.groundColor.setRGB(lerp(HEMI.groundColor.r,.36,day),lerp(HEMI.groundColor.g,.26,day),lerp(HEMI.groundColor.b,.14,day));
  HEMI.intensity=lerp(HEMI.intensity,.72,day);AMB.intensity=lerp(AMB.intensity,.08,day);R3.toneMappingExposure=lerp(R3.toneMappingExposure,1.0,day);
  SC.fog.near=lerp(SC.fog.near,Math.max(SC.fog.near,70),day);SC.fog.far=lerp(SC.fog.far,SC.fog.far*1.35,day);const nf=Math.round(SC.fog.far+10);if(CAM3.far<nf){CAM3.far=nf;CAM3.updateProjectionMatrix();}}catch(e){}};}
