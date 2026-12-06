// ================= STUTTER FIX v2 (10.2.1) =================
// Measured causes of the freezes when entering a new area: 11-15 monster/NPC models built in the same frame (100-240 ms of
// script), and shaders compiled synchronously the first time a new kind of model is drawn (very slow on Windows/ANGLE).
// 1) at most two fresh models are set up per frame; the rest appear over the next frames (a few hundredths of a second)
// 2) a freshly built model stays hidden until its shaders have compiled in parallel (KHR_parallel_shader_compile)
// 3) once the monster pool is pre-built, one hidden shadow pass compiles the shadow (depth) shaders up front; the horse is pre-built too
const PF2={f:-1,n:0,warmed:false};
// compile an object's shaders exactly as the main frame will draw it: same fog/environment, the scene's lights, and the
// same output target (post-processing buffer or screen) — otherwise the frame still compiles its own variant and stalls
function pfCompile(obj){const tmp=new THREE.Scene();tmp.fog=SC.fog;tmp.environment=SC.environment;const par=obj.parent,prev=R3.getRenderTarget();
  try{tmp.add(obj);R3.setRenderTarget(postOn()&&PP.ok&&PP.rt?PP.rt:null);R3.compile(tmp,CAM3,SC);}catch(e){}
  try{R3.setRenderTarget(prev);}catch(e){}if(par)par.add(obj);else tmp.remove(obj);}
function pfBudget(){if(PF2.f!==FRAME){PF2.f=FRAME;PF2.n=0;}if(PF2.n>=2)return false;PF2.n++;return true;}
{const cm=compactModel;compactModel=function(R){const r=cm(R);try{if(state==='play'&&R&&R.root&&CFG.asyncShaders!==false){R._pend=1;const done=()=>{R._pend=0;};
  pfCompile(R.root);setTimeout(done,140);}}catch(e){R._pend=0;}return r;};}
{const p3=place3;place3=function(R,x,y,lift){p3(R,x,y,lift);if(R._pend){R.root.visible=false;R._hid=1;}else if(R._hid){R._hid=0;R.root.visible=true;}};}
// one short loading card at the start of play: every monster model is built into the pool, its shaders and shadow shaders are
// compiled, the horse is readied — then the card fades and the world runs without first-time compile freezes
function pfLoadCard(on,pct,txt){let el=document.getElementById('pfload');if(!el){el=document.createElement('div');el.id='pfload';
  el.innerHTML='<div class="pfl-c"><div class="pfl-t">Dünya hazırlanıyor</div><div class="pfl-b"><i></i></div><div class="pfl-s"></div></div>';document.body.appendChild(el);
  const st=document.createElement('style');st.textContent='#pfload{position:fixed;inset:0;z-index:9000;display:flex;align-items:center;justify-content:center;background:radial-gradient(ellipse at center,rgba(12,14,20,.86),rgba(4,5,8,.96));transition:opacity .5s}#pfload.off{opacity:0;pointer-events:none}.pfl-c{width:min(420px,80vw);text-align:center;font-family:Cinzel,serif;color:#e8d6a8}.pfl-t{font-size:22px;letter-spacing:.08em;margin-bottom:14px}.pfl-b{height:6px;border-radius:4px;background:#ffffff14;overflow:hidden;border:1px solid #c9a24f55}.pfl-b i{display:block;height:100%;width:0;background:linear-gradient(90deg,#8a6a2a,#e8c063);transition:width .2s}.pfl-s{margin-top:10px;font:12px/1.4 system-ui,sans-serif;color:#b9b0a0}';document.head.appendChild(st);}
  el.classList.toggle('off',!on);if(pct!=null)el.querySelector('i').style.width=Math.round(pct*100)+'%';if(txt)el.querySelector('.pfl-s').textContent=txt;if(!on)setTimeout(()=>{if(el.classList.contains('off'))el.style.display='none';},600);else el.style.display='flex';}
function pfWarmAll(){if(PF2.warmed)return;PF2.warmed=true;WARM.started=1;const T0=performance.now();pfLoadCard(true,0,'Canavarlar hazırlanıyor…');
  const wait=()=>{if(!(ANI.ready&&HERO.ready)&&performance.now()-T0<15000){setTimeout(wait,250);return;}build();};
  const q=[];for(const type in MD){const d=MD[type];if(d.kind==='dragon')continue;const n=d.boss?1:2;for(let i=0;i<n;i++)q.push(type);}const N=q.length;
  const build=()=>{const t0=performance.now();while(q.length&&performance.now()-t0<40){const type=q.shift();try{const m=mkMob(type,P.x,P.y);const d=m.d,k=d.kind;let sig,R;
      if(k==='beast'){sig='b:'+type+(ANI.ready?'#a':'');R=buildBeast(d);R.bs=m.size/d.size;}else if(k==='spider'){sig='sp:'+type;R=buildSpider(d);R.bs=m.size/d.size;}else{sig='h:'+type;R=buildHuman(appearM(m));}
      if(HERO.ready&&CFG.heroes!==false)sig+='#h';compactModel(R);R._pend=0;SC.add(R.root);R.root.visible=false;R.root.position.set(P.x*U,-50,P.y*U);if(!POOL.has(sig))POOL.set(sig,[]);R._ws=sig;POOL.get(sig).push(R);WARM.pool.push(R);}catch(e){}}
    pfLoadCard(true,.6*(1-q.length/Math.max(1,N)),'Canavarlar hazırlanıyor…');if(q.length)setTimeout(build,0);else{horse();setTimeout(shade,0);}};
  const horse=()=>{try{const sig='horse'+(ANI.ready?'#a':'')+(HERO.ready&&CFG.heroes!==false?'#h':'');if(!(POOL.get(sig)||[]).length){const H=buildHorse();compactModel(H);H._pend=0;SC.add(H.root);H.root.visible=false;H._ws=sig;if(!POOL.has(sig))POOL.set(sig,[]);POOL.get(sig).push(H);WARM.pool.push(H);}}catch(e){}};
  const idle=()=>WARM.pool.filter(R=>R._ws?(POOL.get(R._ws)||[]).includes(R):true);let i=0,L=null;const vp=new THREE.Vector4(),sc=new THREE.Vector4();
  const shade=()=>{if(!L)L=idle();const batch=L.slice(i,i+8);i+=8;pfLoadCard(true,.6+.38*Math.min(1,i/Math.max(1,L.length)),'Gölgelendiriciler derleniyor…');
    if(!batch.length||performance.now()-T0>25000){finish();return;}const saved=[];
    batch.forEach((R,k)=>{if(!R.root.parent)SC.add(R.root);saved.push([R,R.root.position.clone()]);const a=k*.785;R.root.position.set(P.x*U+Math.cos(a)*2,hW(P.x,P.y),P.y*U+Math.sin(a)*2);R.root.visible=true;R.root.updateMatrixWorld(true);});
    try{R3.getViewport(vp);R3.getScissor(sc);const st=R3.getScissorTest();R3.setRenderTarget(null);R3.setViewport(0,0,1,1);R3.setScissor(0,0,1,1);R3.setScissorTest(true);R3.shadowMap.needsUpdate=true;R3.render(SC,CAM3);R3.setViewport(vp);R3.setScissor(sc);R3.setScissorTest(st);}catch(e){}
    for(const [R,pos] of saved){R.root.position.copy(pos);R.root.visible=false;if(R._ws)R.root.removeFromParent();}setTimeout(shade,0);};
  const finish=()=>{pfLoadCard(true,1,'Hazır');try{smoothCompile();}catch(e){}setTimeout(()=>pfLoadCard(false),250);};
  wait();}
// replaces the old trickle warm-up (which built the pool during play)
warmStart=function(){if(!PF2.warmed&&state==='play'&&P)pfWarmAll();};
