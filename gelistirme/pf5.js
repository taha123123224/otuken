// ================= PF5 v10.26: donma azaltma =================
// Oyun açıldıktan sonra boşta kalan zamanlarda (requestIdleCallback) ağır işler önceden ve parça parça yapılır, böylece
// oynarken ilk kez görülen şeyler donma yaratmaz:
// • Şehir ve köy NPC'lerinin 3D modelleri tek tek kurulur ve havuza konur (yanlarına gelince hazır gelir).
// • Çanta, kuşanım ve dükkân simgeleri önceden çizilir (envanteri ilk açışta takılma olmaz).
// • Yoldaş ve binek modelleri önceden hazırlanır.
const PF5={q:[],on:false,done:0};
const pf5Idle=f=>typeof requestIdleCallback==='function'?requestIdleCallback(f,{timeout:600}):setTimeout(()=>f({timeRemaining:()=>8}),60);
function pf5Run(){if(!PF5.q.length){PF5.on=false;return;}pf5Idle(dl=>{const t0=performance.now();while(PF5.q.length&&performance.now()-t0<12&&(!dl||dl.timeRemaining()>2||performance.now()-t0<4)){const f=PF5.q.shift();try{f();PF5.done++;}catch(e){}if(performance.now()-t0>6)break;}setTimeout(pf5Run,state==='play'?90:30);});}
function pf5Push(f){PF5.q.push(f);if(!PF5.on){PF5.on=true;setTimeout(pf5Run,200);}}
let PF5_STARTED=false;
setInterval(()=>{if(PF5_STARTED||typeof state==='undefined'||state!=='play'||!P)return;if(typeof PF2!=='undefined'&&!PF2.warmed)return;const pl=document.getElementById('pfload');if(pl&&!pl.classList.contains('off'))return;PF5_STARTED=true;
  // simgeler
  const ids=new Set();for(const it of P.inv||[])if(it)ids.add(it.id+'|'+(it.plus|0));for(const k in P.eq){const it=P.eq[k];if(it)ids.add(it.id+'|'+(it.plus|0));}
  try{for(const k in SHOPS){const L=typeof SHOPS[k].items==='function'?SHOPS[k].items():SHOPS[k].items;if(Array.isArray(L))for(const id of L)ids.add(id+'|0');}}catch(e){}
  for(const s of ids){const [id,pl2]=s.split('|');if(ITEMS[id])pf5Push(()=>{iconCanvas(id,+pl2);});}
  // NPC modelleri
  for(const n of NPCS){if(Math.hypot(n.x-P.x,n.y-P.y)>60*T)continue;pf5Push(()=>{if(LIVE.has(n))return;const R=useModel(n,'npc:'+n.id,()=>buildHuman({npcRole:n.id,body:n.body,trim:n.trim,skin:n.skin,hair:n.hair,hs:n.hs,helm:n.helm||0,helmCol:'#c9a24f',cape:n.cape,apron:n.apron,robe:n.robe,wsub:n.id==='guard'?'sword':null,wtier:2}));
      if(R&&R.root)R.root.visible=false;relModel(n);});}
},1500);
