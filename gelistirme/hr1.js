// ================= HR1 v10.18: daha canlı at =================
// Dörtnala: gövde nala göre dalgalanır (ön-arka yalpalama), dönüşlerde içe yatar, durup kalkarken ağırlık öne/arkaya geçer,
// nal vuruşlarında toz kalkar. Tüy rengi parlak ve derin kahve (yeleler koyu), adım hızı yer hızına kilitli (kayma yok).
{const ah=animHorse;animHorse=function(R,st){const r=ah(R,st);try{if(!R||!R.ani||!R.act)return r;const A=R.A,ac=R.act,dt=Math.min(.05,typeof FRAMEDT!=='undefined'&&FRAMEDT>0?FRAMEDT:.016);
  const v=A.v||0,Lr=(R.len||2.25)/1.5;const run=clamp((v-1.6*Lr)/(1.2*Lr),0,1);
  if(ac.run){ac.run.setEffectiveWeight(run);ac.run.timeScale=clamp(v/(3.3*Lr),.85,1.55);}if(ac.walk){const wk=clamp(v/(.5*Lr),0,1)*(1-run);ac.walk.setEffectiveWeight(wk);ac.walk.timeScale=clamp(v/(1.1*Lr),.6,1.6);}
  if(ac.idle)ac.idle.setEffectiveWeight(1-clamp(v/(.5*Lr),0,1));
  // nala göre gövde dalgası ve dönüşte yatma
  const ph=ac.run&&ac.run.getClip()?ac.run.time/ac.run.getClip().duration*Math.PI*2:0;const f=st.face||0;const df=A.lf==null?0:Math.atan2(Math.sin(f-A.lf),Math.cos(f-A.lf));A.lf=f;A.turn=(A.turn||0)+((df/dt)-(A.turn||0))*Math.min(1,dt*5);
  const acc=(v-(A.lv||v))/dt;A.lv=v;A.acc=(A.acc2||0)+(acc-(A.acc2||0))*Math.min(1,dt*4);A.acc2=A.acc;
  if(R.body){R.body.rotation.x=clamp(-A.turn*.06,-.22,.22)*clamp(v/4,0,1);R.body.rotation.z=Math.sin(ph)*.06*run-clamp(A.acc*.012,-.08,.08);R.body.position.y=Math.abs(Math.sin(ph))*.05*run;}
  // toz
  if(run>.4&&typeof parts!=="undefined"&&Math.random()<dt*14*run*(CFG.particles||1)){const px=R.root.position.x/U,py=R.root.position.z/U;parts.push({x:px+rnd(-12,12),y:py+rnd(-6,6),vx:rnd(-30,30),vy:-rnd(10,40),life:.6,max:.6,col:'rgba(150,125,95,.45)',r:rnd(4,8)});}
  // tüy parlaklığı (bir kez)
  if(!R._coat){R._coat=1;R.root.traverse(o=>{if(!o.isMesh||!o.material)return;const ms=Array.isArray(o.material)?o.material:[o.material];for(const m of ms){if(!m.color)continue;const l=m.color.r*.3+m.color.g*.59+m.color.b*.11;
    if(l<.12)m.color.setRGB(.06,.04,.03);else if(l<.75)m.color.setRGB(.38,.21,.1);if('roughness' in m){m.roughness=.48;m.metalness=.02;}if('envMapIntensity' in m)m.envMapIntensity=.9;m.needsUpdate=true;}});}}catch(e){}return r;};}
