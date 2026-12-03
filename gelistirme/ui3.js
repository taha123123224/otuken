// ================= UI v3 + SMOOTHNESS (9.6.0) =================
// 1) No more hitches: shader programs are never thrown away once built (effects used to dispose their materials, so the next
//    skill had to compile its shaders again mid-fight), and everything in the world is pre-compiled when play starts.
const SMOOTH={held:new Set(),warm:false};
setInterval(()=>{try{const ps=R3.info.programs;if(!ps)return;for(const p of ps)if(!SMOOTH.held.has(p)){p.usedTimes++;SMOOTH.held.add(p);}}catch(e){}},700);
function smoothCompile(){try{if(R3.compileAsync)R3.compileAsync(SC,CAM3).catch(()=>{});else R3.compile(SC,CAM3);}catch(e){}}
function smoothWarm(){if(SMOOTH.warm||!P)return;SMOOTH.warm=true;setTimeout(smoothCompile,120);setTimeout(warmStart,1500);
  // one invisible copy of every skill effect, far below the ground, so their shaders exist before the first real cast
  try{const x=P.x,y=P.y;const save=hW;const deep=-60;fx2Ring(x,y,40,'#ffffff',.05,deep);fx2Flash(x,y,'#ffffff',.1,deep);fx2Sparks(x,y,'#ffffff',2,1,deep);
    if(typeof spawnWave==='function')spawnWave(x,y+9e5,0,1.9,40,'#ffffff',2);if(typeof spawnRunes==='function')spawnRunes(x,y+9e5,40,'#ffffff',1);if(typeof spawnCrack==='function')spawnCrack(x,y+9e5,60,1,'#ffffff');void save;}catch(e){}}
// 3D icons are drawn while the game loads (all items, +0 and +7..9) instead of the first time a bag slot shows them
function iconWarm(){const ids=Object.keys(ITEMS);let i=0;const step=()=>{const t0=performance.now();while(i<ids.length&&performance.now()-t0<6){const d=ITEMS[ids[i]];if(d.type==='weapon')for(const p of [7,8,9])iconCanvas(ids[i],p);i++;}if(i<ids.length)setTimeout(step,40);};setTimeout(step,1500);}
// 2) Status plate: Metin2-style HP / SP / EXP bars under the name
function ui3Plate(){const pi=document.querySelector('#hud .pinfo');if(!pi||pi.querySelector('.pbars'))return;
  pi.insertAdjacentHTML('beforeend','<div class="pbars"><div class="pb hp"><i></i><span></span></div><div class="pb sp"><i></i><span></span></div><div class="pb ex"><i></i></div></div>');}
let _ui3T=0;function ui3Tick(){if(!P||state!=='play')return;const now2=performance.now();if(now2-_ui3T<120)return;_ui3T=now2;ui3Plate();const q=s=>document.querySelector('#hud .pbars '+s);const h=q('.hp'),m=q('.sp'),e=q('.ex');if(!h)return;
  const hp=Math.max(0,P.hp)/Math.max(1,S.maxHp),mp=Math.max(0,P.mp)/Math.max(1,S.maxMp),ex=typeof expNeed==='function'?clamp(P.exp/Math.max(1,expNeed(P.lvl)),0,1):0;
  h.firstChild.style.width=(hp*100).toFixed(1)+'%';h.lastChild.textContent=fmt(Math.round(Math.max(0,P.hp)))+' / '+fmt(S.maxHp);m.firstChild.style.width=(mp*100).toFixed(1)+'%';m.lastChild.textContent=fmt(Math.round(Math.max(0,P.mp)))+' / '+fmt(S.maxMp);e.firstChild.style.width=(ex*100).toFixed(1)+'%';}
{const us=updSkfx;updSkfx=function(dt){us(dt);try{ui3Tick();if(state==='play'&&!SMOOTH.warm&&!SMOOTH.pend){SMOOTH.pend=1;setTimeout(smoothWarm,600);}}catch(e){}};}
iconWarm();
// 3) Class cards: real 3D portraits of each class, rendered once with the game's own renderer
const PORT={img:{},busy:false,done:false};
function portRender(){if(PORT.done||PORT.busy||!HC.ready||!HERO.ready||state!=='create')return;PORT.busy=true;
  try{const PS=new THREE.Scene();PS.background=new THREE.Color('#141c26');PS.add(new THREE.HemisphereLight(0xfff0dc,0x2a3240,1.3));const k=new THREE.DirectionalLight(0xffffff,2.4);k.position.set(1.5,2.5,3);PS.add(k);
    const rim=new THREE.DirectionalLight(0x9cc8ff,2.2);rim.position.set(-2.5,1.5,-2);PS.add(rim);const cam=new THREE.PerspectiveCamera(26,104/120,.05,50);
    const W=208,H=240,c=document.createElement('canvas');c.width=W;c.height=H;const g=c.getContext('2d');
    for(const cls of Object.keys(CLS)){const cl=CLS[cls],w=ITEMS[cl.start.replace('0','5')]||ITEMS[cl.start];const ap={pc:1,lk:hcLookStr({sex:cls==='nin'||cls==='sham'?'f':'m'}),cls,body:cl.body,trim:cl.trim,skin:cl.skin,hair:cl.hair,hs:cl.hs,cape:cl.cape,scarf:cl.scarf,robe:cl.robe,pants:cl.pants,wsub:null,wtier:w.tier,wplus:0,pauld:3,plate:3,aura:null};
      const R=buildHuman(ap);PS.add(R.root);R.root.position.set(0,0,0);for(let f=0;f<3;f++)animHuman(R,{face:Math.PI/2+.42,walk:0,moving:false,swing:0,combo:0,cast:0,seed:1},.016);R.root.updateMatrixWorld(true);
      const hb=R.hc&&R.hc.bones&&R.hc.bones.Head;const hp=hb?hb.getWorldPosition(new THREE.Vector3()):new THREE.Vector3(0,1.5,0);const tgt=hp.clone();tgt.y-=.28;
      cam.position.set(tgt.x+.25,tgt.y+.12,tgt.z+2.1);cam.lookAt(tgt);
      const vp=new THREE.Vector4(),sc=new THREE.Vector4();R3.getViewport(vp);R3.getScissor(sc);const st=R3.getScissorTest();const rt=R3.getRenderTarget();R3.setRenderTarget(null);
      const pr=R3.getPixelRatio();R3.setViewport(0,0,W/pr,H/pr);R3.setScissor(0,0,W/pr,H/pr);R3.setScissorTest(true);R3.render(PS,cam);
      g.clearRect(0,0,W,H);g.drawImage(R3.domElement,0,R3.domElement.height-H,W,H,0,0,W,H);R3.setScissorTest(st);R3.setViewport(vp);R3.setScissor(sc);R3.setRenderTarget(rt);
      const vg=g.createRadialGradient(W/2,H*.4,W*.2,W/2,H*.5,W*.75);vg.addColorStop(0,'rgba(0,0,0,0)');vg.addColorStop(1,'rgba(0,0,0,.6)');g.fillStyle=vg;g.fillRect(0,0,W,H);
      PORT.img[cls]=c.toDataURL('image/jpeg',.9);PS.remove(R.root);}
    PORT.done=true;portApply();}catch(e){console.warn('portrait',e);PORT.done=true;}PORT.busy=false;}
function portApply(){document.querySelectorAll('#clist [data-prev]').forEach(cv=>{const u=PORT.img[cv.dataset.prev];if(!u||cv._port===u)return;const im=new Image();im.onload=()=>{const g=cv.getContext('2d');g.setTransform(1,0,0,1,0,0);g.clearRect(0,0,cv.width,cv.height);g.drawImage(im,0,0,cv.width,cv.height);cv._port=u;cv.classList.add('port');};im.src=u;});}
{const cl=document.getElementById('clist');if(cl)new MutationObserver(()=>{if(PORT.done)portApply();}).observe(cl,{childList:true,subtree:true});}
setInterval(()=>{if(typeof state!=='undefined'&&state==='create'){if(!PORT.done)portRender();else portApply();}},500);
// 4) HUD restyle: one coherent dark-steel and gold frame, bigger readable slots
{const st=document.createElement('style');st.textContent=`
#hud .plate{border-radius:16px;background:linear-gradient(180deg,#1a1712f2,#0c0b09f4);border:1px solid #d8b26a55;box-shadow:0 10px 30px #000b,inset 0 1px 0 #ffe7a822,inset 0 0 0 1px #000}
#hud .portrait{border-radius:50%;box-shadow:0 0 0 2px #d8b26a,0 0 0 4px #1a120a,0 0 16px #d8b26a44}
.pbars{display:grid;gap:3px;margin-top:5px;width:190px}
.pb{position:relative;height:12px;border-radius:7px;background:#07080a;border:1px solid #ffffff18;overflow:hidden;box-shadow:inset 0 1px 3px #000}
.pb i{position:absolute;left:0;top:0;bottom:0;border-radius:6px;transition:width .25s}
.pb.hp i{background:linear-gradient(180deg,#ff6a5a,#c01818 55%,#7a0a0a)}
.pb.sp i{background:linear-gradient(180deg,#6ab0ff,#1a5ad0 55%,#0a2a7a)}
.pb.ex{height:6px}.pb.ex i{background:linear-gradient(90deg,#b8862a,#ffd56b)}
.pb span{position:absolute;inset:0;display:flex;align-items:center;justify-content:center;font:800 9px var(--body);color:#fff;text-shadow:0 1px 2px #000;letter-spacing:.04em;font-variant-numeric:tabular-nums}
#hud .mini canvas{box-shadow:0 0 0 2px #d8b26a,0 0 0 5px #120d08,0 0 0 6px #d8b26a66,0 12px 30px #000b}
.dock-in::before{background:linear-gradient(180deg,#1d1914f5,#0b0a08f8)!important;border:1px solid #d8b26a66!important;border-bottom:0!important;border-radius:22px 22px 0 0!important;box-shadow:0 -8px 30px #000a,inset 0 1px 0 #ffe7a833!important}
.hotbar .slot{width:46px!important;height:46px!important}
.hotbar .slot .key{font-size:10px!important}
.xpbar{height:10px!important;border-radius:6px!important;box-shadow:0 0 0 1px #d8b26a55,0 2px 6px #000a}
#clist canvas.port{border-radius:10px;box-shadow:0 0 0 1px #d8b26a77,0 4px 12px #000b}
`;document.head.appendChild(st);}

// models of every monster are built ahead of time, a few per frame, and parked in the model pool: a camp coming into view
// no longer builds 3-4 skinned models (and compiles their shaders) in the same frame
const WARM={q:[],t:0,pool:[]};
function warmStart(){if(WARM.started)return;if(!(ANI.ready&&HERO.ready)){setTimeout(warmStart,1000);return;}WARM.started=1;
  for(const type in MD){const d=MD[type];if(d.kind==='dragon')continue;const n=d.boss?1:2;for(let i=0;i<n;i++)WARM.q.push(type);}
  const step=()=>{if(!WARM.q.length){const idle=WARM.pool.filter(R=>(POOL.get(R._ws)||[]).includes(R));for(const R of idle)R.root.visible=true;smoothCompile();for(const R of idle){R.root.visible=false;R.root.removeFromParent();}return;}
    if(state!=='play'||document.hidden){setTimeout(step,300);return;}const t0=performance.now();
    while(WARM.q.length&&performance.now()-t0<5){const type=WARM.q.shift();try{const m=mkMob(type,P.x,P.y);const d=m.d,k=d.kind;let sig,R;
        if(k==='beast'){sig='b:'+type+(ANI.ready?'#a':'');R=buildBeast(d);R.bs=m.size/d.size;}else if(k==='spider'){sig='sp:'+type;R=buildSpider(d);R.bs=m.size/d.size;}else{sig='h:'+type;R=buildHuman(appearM(m));}
        if(HERO.ready&&CFG.heroes!==false)sig+='#h';compactModel(R);SC.add(R.root);R.root.visible=false;R.root.position.set(P.x*U,-50,P.y*U);if(!POOL.has(sig))POOL.set(sig,[]);R._ws=sig;POOL.get(sig).push(R);WARM.pool.push(R);}catch(e){}}
    setTimeout(step,70);};step();}
// ---- F8: stutter monitor. Shows frame-time spikes and what happened in that frame (new shaders, models, textures, resolution changes, saves)
const PM={on:false,ev:{model:0,resize:0,save:0},spikes:[],last:0,el:null,acc:0,n:0,fps:0};
{const cm=compactModel;compactModel=function(R){PM.ev.model++;return cm(R);};}
{const rs=resize;resize=function(){PM.ev.resize++;return rs.apply(this,arguments);};}
{const sv=save;save=function(){PM.ev.save++;return sv.apply(this,arguments);};}
{const fr=frame;let pp=0,pt=0,lt=0;frame=function(t){const j0=performance.now();const gap=lt?t-lt:16;lt=t;
  const p0=(R3.info.programs||[]).length,t0=R3.info.memory.textures,g0=R3.info.memory.geometries,e0={...PM.ev};fr(t);const js=performance.now()-j0;
  if(state!=='play')return;PM.acc+=gap;PM.n++;if(PM.acc>500){PM.fps=Math.round(PM.n*1000/PM.acc);PM.acc=0;PM.n=0;}
  const dp=(R3.info.programs||[]).length-p0,dt2=R3.info.memory.textures-t0,dg=R3.info.memory.geometries-g0;
  if(gap>45||js>30){const tags=[];if(dp>0)tags.push('+'+dp+' gölgelendirici');if(PM.ev.model>e0.model)tags.push('+'+(PM.ev.model-e0.model)+' model');if(dt2>0)tags.push('+'+dt2+' doku');if(dg>3)tags.push('+'+dg+' geometri');
    if(PM.ev.resize>e0.resize)tags.push('çözünürlük');if(PM.ev.save>e0.save)tags.push('kayıt');PM.spikes.unshift({gap:Math.round(gap),js:Math.round(js),tags:tags.join(', ')||'—',z:ZONE_N[zoneW(P.x,P.y)]||''});PM.spikes.length=Math.min(PM.spikes.length,12);
    if(PM.on)console.log('[takılma]',Math.round(gap)+'ms','js '+Math.round(js)+'ms',tags.join(', '));}
  if(PM.on&&(t-PM.last>250)){PM.last=t;if(!PM.el){PM.el=document.createElement('div');PM.el.className='pmon';document.getElementById('game').appendChild(PM.el);}
    PM.el.innerHTML=`<b>${PM.fps} FPS</b> · çözünürlük ×${(typeof DYN!=='undefined'?DYN:1).toFixed(2)} · ${CFG.quality} · ${R3.info.render.calls} çizim · ${Math.round(R3.info.render.triangles/1000)}k üçgen<br><small>${typeof PF!=='undefined'?PF.gpu:''}</small><br><small>Son takılmalar (kare süresi · JS · sebep):</small>`+PM.spikes.map(s=>`<div>${s.gap} ms · ${s.js} ms · ${s.tags} <i>${s.z}</i></div>`).join('')+(PM.spikes.length?'':'<div>Henüz takılma yok</div>');}};}
addEventListener('keydown',e=>{if(e.code==='F8'){PM.on=!PM.on;if(PM.el)PM.el.hidden=!PM.on;e.preventDefault();}});
{const st=document.createElement('style');st.textContent='.pmon{position:absolute;left:12px;top:150px;z-index:60;min-width:300px;padding:8px 10px;border-radius:10px;background:#000c;border:1px solid #d8b26a66;color:#eee;font:12px/1.45 var(--body);pointer-events:none}.pmon i{color:#9a8f78;font-style:normal}.pmon small{color:#cdbf9c}';document.head.appendChild(st);}

// pooled (off-screen) models leave the scene graph, so the per-frame matrix update no longer walks thousands of hidden bones
{const rm=relModel;relModel=function(obj){const L=LIVE.get(obj);rm(obj);if(L&&L.R&&L.R.root&&!L.R.root.visible)L.R.root.removeFromParent();};}
{const um=useModel;useModel=function(obj,sig,build){const R=um(obj,sig,build);if(R&&R.root&&!R.root.parent)SC.add(R.root);return R;};}
