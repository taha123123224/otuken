// ================= HR1 v10.18.1: at koşusu düzeltildi =================
// Eski sürüm A.acc alanını ivme için kullanıyordu; animAnimal aynı alanı iskelet güncelleme süresi olarak okuduğundan
// at animasyonu ileri geri sıçrıyordu. Artık ayrı alanlar kullanılır, yürüyüş/dörtnal geçişi kısa ve temiz bir bantta yapılır
// (iki klip uzun süre karışmaz), adım hızı yer hızına kilitlidir, dönüşlerde hafif içe yatma vardır.
{const ah=animHorse;animHorse=function(R,st){const r=ah(R,st);try{if(!R||!R.ani||!R.act)return r;const A=R.A,ac=R.act;
  const dt=Math.min(.05,typeof FRAMEDT!=='undefined'&&FRAMEDT>0?FRAMEDT:.016),v=A.v||0,Lr=(R.len||2.25)/1.5;
  // durum: 0 dur, 1 yürü, 2 dörtnala — eşiklerde histerezis, ağırlıklar yumuşak geçer
  const g=A.hg||0;let tg=v<.35*Lr?0:v<(g===2?1.5:2.1)*Lr?1:2;if(!st.moving)tg=0;A.hg=tg;
  const k=Math.min(1,dt*7);A.hw=A.hw||[1,0,0];const tw=[tg===0?1:0,tg===1?1:0,tg===2?1:0];for(let i=0;i<3;i++)A.hw[i]+=(tw[i]-A.hw[i])*k;
  if(ac.idle)ac.idle.setEffectiveWeight(A.hw[0]);
  if(ac.walk){ac.walk.setEffectiveWeight(A.hw[1]);ac.walk.timeScale=clamp(v/(1.1*Lr),.7,1.5);}
  if(ac.run){ac.run.setEffectiveWeight(A.hw[2]);ac.run.timeScale=clamp(v/(3.4*Lr),.85,1.35);}
  // dönüşte içe yatma (yalnız küçük bir açı)
  const f=st.face||0,df=A.hlf==null?0:Math.atan2(Math.sin(f-A.hlf),Math.cos(f-A.hlf));A.hlf=f;A.hturn=(A.hturn||0)+(clamp(df/dt,-4,4)-(A.hturn||0))*Math.min(1,dt*6);
  if(R.body){R.body.rotation.x=clamp(-A.hturn*.035,-.1,.1)*A.hw[2];}
  // nal tozu
  if(A.hw[2]>.6&&typeof parts!=='undefined'&&Math.random()<dt*10*(CFG.particles||1)){const px=R.root.position.x/U,py=R.root.position.z/U;parts.push({x:px+rnd(-10,10),y:py+rnd(-5,5),vx:rnd(-25,25),vy:-rnd(8,30),life:.5,max:.5,col:'rgba(150,125,95,.4)',r:rnd(4,7)});}
  if(!R._coat){R._coat=1;R.root.traverse(o=>{if(!o.isMesh||!o.material)return;const ms=Array.isArray(o.material)?o.material:[o.material];for(const m of ms){if(!m.color)continue;const l=m.color.r*.3+m.color.g*.59+m.color.b*.11;
    if(l<.12)m.color.setRGB(.06,.04,.03);else if(l<.75)m.color.setRGB(.38,.21,.1);if('roughness' in m){m.roughness=.5;m.metalness=.02;}m.needsUpdate=true;}});}}catch(e){}return r;};}
