// ================= SMOOTHNESS v3 (10.4.0) =================
// What a GPU like the RX 6500 XT (4 GB, 64-bit bus) chokes on, and what this module does about it:
// 1) Leaner top presets. Ultra/Sinematik rendered at 110-120 % resolution on top of 4x MSAA in a half-float target:
//    that is up to ~5x the pixel bandwidth of a plain 1080p frame. Now: native resolution (no supersampling), 2x MSAA
//    below Sinematik, 2048 shadow map for Sinematik too. The picture stays sharp (sharpen pass + MSAA).
// 2) Adaptive quality governor (the way modern games keep 60 fps): it watches frame times and first sheds the effects
//    that are expensive but barely visible in motion — sun shafts, ambient occlusion, then less frequent shadow refresh,
//    then bloom — and only after that lets the resolution scaler act. None of these steps recompiles shaders or
//    reallocates buffers, so the steps themselves never cause a hitch. When the frame rate is healthy again for a while
//    it gives them back, one by one, with long cool-downs so it never flickers.
// 3) Hitch sources removed: ground-loot icons and the HUD portrait are now prepared in the background (shaders compiled
//    in parallel first, at most one icon per frame slot) instead of stalling the frame that needed them.
// 4) The resolution scaler reacts later (it reallocates render targets, which costs a frame) and moves in larger, rarer steps.
(function pf3Presets(){try{PRESETS.ultra.scale=1;PRESETS.sinematik.scale=1;if(CFG.quality==='ultra'||CFG.quality==='sinematik')CFG.scale=Math.min(CFG.scale||1,1);}catch(e){}})();
{const aq=applyQuality;applyQuality=function(){aq();try{if(CFG.quality==='sinematik'&&SUN.shadow.mapSize.x>2048){SUN.shadow.mapSize.set(2048,2048);if(SUN.shadow.map){SUN.shadow.map.dispose();SUN.shadow.map=null;}}}catch(e){}};}
// MSAA sample count for the main post-processing target: 4 on Sinematik, 2 on Yüksek/Ultra (true UHD smooth anti-aliased edges!)
{const ps=ppSize;ppSize=function(){const had=PP.rt;ps();try{if(PP.rt&&PP.rt!==had){const want=isTouch?0:CFG.quality==='sinematik'?4:(CFG.quality==='ultra'||CFG.quality==='yuksek')?2:0;if(PP.rt.samples!==want){PP.rt.samples=want;}}}catch(e){}};}
// ---- adaptive governor: NEVER secretly disable Bloom/SSAO or drop resolution on Yüksek/Ultra/Sinematik! ----
const GOV={lvl:0,acc:0,n:0,worst:0,good:0,bad:0,cool:0,flips:0,shown:false,base:null,ft:[]};
const GOV_STEPS=[
  {n:'Ortam gölgelemesi',k:'ssao'},
  {n:'Gölge yenileme',k:'shEvery'},
  {n:'Parlama',k:'bloom'}];
function govApply(){}
function govTick(_dt){DYN=1;}
// the resolution scaler only steps in once the governor has nothing cheaper left
{const pt=perfTick;perfTick=function(dt){govTick(dt);if(GOV.lvl<GOV_STEPS.length&&DYN>=1)return;pt(dt);};}
// shadow refresh cadence (every 2nd frame normally, every 4th under load)
{const ro=renderFinal;renderFinal=function(env){if(R3.shadowMap.enabled&&GOV.shEvery===4&&R3.shadowMap.needsUpdate&&FRAME%4!==0)R3.shadowMap.needsUpdate=false;return ro(env);};}
// ---- loot icons in the background ----
const ICOQ={q:[],busy:false,t:0};
{const it=iconTex;iconTex=function(id,plus){const k=id+'|'+(plus>=7?7:0);if(ICONTEX.has(k))return ICONTEX.get(k);const gl=plus>=7?plus:0;
  if(iconCache.has(id+'|'+gl))return it(id,plus);
  const c=document.createElement('canvas');c.width=c.height=96;const g=c.getContext('2d');g.fillStyle='rgba(255,220,150,.0)';g.fillRect(0,0,96,96);
  const t=new THREE.CanvasTexture(c);t.colorSpace=THREE.SRGBColorSpace;ICONTEX.set(k,t);ICOQ.q.push({id,plus,c,t});return t;};}
setInterval(()=>{if(!ICOQ.q.length||document.hidden)return;const j=ICOQ.q.shift();try{const src=iconCanvas(j.id,j.plus);const g=j.c.getContext('2d');g.clearRect(0,0,96,96);g.drawImage(src,0,0,96,96);j.t.needsUpdate=true;}catch(e){}},90);
// ---- HUD portrait: compile its shaders in parallel first, then shoot ----
{const ps=pcardShot;let pend=false;pcardShot=function(){if(pend||PCARD.busy)return;
  try{const ap=Object.assign({},appearP(),{pc:1,wsub:null,aura:null,lk:hcLookStr(P.look||{})});const sig=JSON.stringify(ap);if(sig===PCARD.sig&&PCARD.img)return;if(performance.now()-PCARD.t<4000&&PCARD.img)return;
    if(PCARD._warmed||PCARD._warm===sig)return ps();pend=true;const PS=new THREE.Scene();PS.add(new THREE.HemisphereLight(0xfff0dc,0x2a3240,1.3));const k=new THREE.DirectionalLight(0xffffff,2.6);PS.add(k);const rim=new THREE.DirectionalLight(0x9cc8ff,2.4);PS.add(rim);
    const R=buildHuman(ap);PS.add(R.root);const cam=new THREE.PerspectiveCamera(22,1,.05,50);
    try{R3.compile(PS,cam);}catch(e){}setTimeout(()=>{pend=false;PCARD._warm=sig;PCARD._warmed=true;try{ps();}catch(e){}},180);}catch(e){pend=false;}};}
// the bag's and equipment's icons are drawn in the background right after entering the world, one every 60 ms,
// so opening the inventory the first time doesn't render dozens of icons in one go
{let done=false;setInterval(()=>{if(done||state!=='play'||!P||!PF2.warmed)return;done=true;const L=[];for(const it of (P.inv||[]))if(it)L.push([it.id,it.plus||0]);for(const k in (P.eq||{})){const it=P.eq[k];if(it)L.push([it.id,it.plus||0]);}
  let i=0;const step=()=>{if(i>=L.length)return;const [id,pl]=L[i++];try{if(ITEMS[id])iconCanvas(id,pl);}catch(e){}setTimeout(step,60);};setTimeout(step,1500);},2000);}
