// ================= SK2 v10.9: her sınıfa ve her beceriye ayrı hareket + ayrı efekt =================
// Önceden: savaşçı çevirme ve sura/şaman güçlendirmelerinde hiç klip yoktu, sura ile savaşçının atılımı aynıydı,
// ninja hızlı saldırısı yumruk kombosuydu. Burada 16 becerinin her biri kendi klibini ve kendi efektini alır.
const SK2={done:0};
function sk2Kits(){
  const U=(c,k,n,ts)=>{UAL_SK[c]=UAL_SK[c]||{};if(n.startsWith("mx:")){if(typeof MX!=="undefined"&&MX.clips&&MX.clips[n.slice(3)])UAL_SK[c][k]=[n,ts];}else if(UAL.clips[n])UAL_SK[c][k]=[n,ts];};
  // Savaşçı: ağır, geniş, iki elli
  U('war','tri','Sword_Regular_Combo',1.55);U('war','spin','Sword_Heavy_Combo',1.9);U('war','lunge','Sword_Dash',1.25);U('war','warcry','Sword_GroundPound',1.0);
  // Ninja: hızlı, çevik, sırttan
  U('nin','backstab','NinjaJump_Start',1.5);U('nin','flurry','Sword_Light_Combo',1.75);U('nin','throwU','OverhandThrow',1.2);
  // Sura: karanlık büyülü kılıç
  U('sura','darkslash','Sword_Heavy_C',1.15);U('sura','lunge','Sword_Aerial_A',1.25);U('sura','darkbuff','Spell_Double_Enter',.7);
  U('sura','darkbuff','mx:Standing 2H Magic Area Attack 02',{dur:1.25,full:true});U('sura','orb','mx:Standing 1H Magic Attack 02',{dur:.95});
  // Şaman: iki elli büyüler
  U('sham','cast','Spell_Double_Enter',.85);U('sham','cast','mx:Standing 2H Magic Area Attack 02',{dur:1.15,full:true});
  U('sham','chain','mx:Standing 2H Magic Attack 04',{dur:1.0});U('sham','heal','mx:standing 1H cast spell 01',{dur:1.15,full:true});
  U('sham','bless','Spell_Double_Enter',.7);U('sham','bless','mx:Standing 2H Cast Spell 01',{dur:1.3,full:true});
  Object.assign(ANIM_DUR,{tri:.95,flurry:.8,darkslash:.7,warcry:.95,darkbuff:1.05,bless:1.1,orb:.65,spin:.72,backstab:.55});
  if(!TRAIL_ANIMS.includes('lunge'))TRAIL_ANIMS.push('lunge');
}
{const ud=ualDrive;ualDrive=function(R,st,v){if(UAL.ready){const mx=typeof MX!=='undefined'&&MX.ready&&MX.kits;const st2=mx?2:1;if(SK2.done<st2){try{sk2Kits();}catch(e){console.warn('sk2',e);}SK2.done=st2;}}return ud(R,st,v);};}
// Kılıç çevirme: gövde iki tam tur döner (kasırga)
{const ah=animHuman;animHuman=function(R,st,dt){const r=ah(R,st,dt);try{const a=st&&st.anim;if(a&&a.k==='spin'&&R&&R.root&&!st.mount){const d=ANIM_DUR.spin||.6,p=Math.min(1,a.t/d),e=p<.5?2*p*p:1-Math.pow(-2*p+2,2)/2;R.root.rotation.y-=e*Math.PI*4;}}catch(e){}return r;};}
// sınıfa özgü ek efektler
function sk2Fx(cls,sk){const n=CFG.particles||1,x=P.x,y=P.y,f=P.face,c=sk.col;
  {const S={war:{cone:'wClang',spin:'wSpin',dash:'wHeavy',buff:'gong'},nin:{strike:'nKnife',cone:'nSlash',proj:'nKnife',dot:'whoosh'},sura:{buff:'sDark',cone:'sDark',dash:'sFire',proj:'sDark'},sham:{cone:'shFire',chain:'shZap',heal:'bell',buff:'gong'}}[cls];const k=S&&S[sk.type];if(k)try{AU.play(k,{v:.75});}catch(e){}
   if(cls==='nin'&&sk.type==='cone')for(let h=1;h<sk.hits;h++)later(h*.11,()=>{try{AU.play('nSlash',{v:.5});}catch(e){}});
   if(cls==='war'&&sk.type==='dash')later(.22,()=>{try{AU.play('wHeavy',{v:.9});}catch(e){}});}
  const pc=(k,o)=>{for(let j=0;j<Math.round(k*n);j++)parts.push(o(j));};
  if(cls==='war'){
    if(sk.type==='cone'){fx.push({k:'shock',x:x+Math.cos(f)*sk.r*.55,y:y+Math.sin(f)*sk.r*.28,r:sk.r*.6,t:.4,max:.4,col:'#ffcf7a'});
      pc(18,()=>{const a=f+rnd(-.8,.8),s=rnd(80,220);return {x:x+Math.cos(a)*40,y:y-6,vx:Math.cos(a)*s,vy:Math.sin(a)*s*.5-rnd(40,120),life:.55,max:.55,col:'rgba(150,120,90,.7)',r:rnd(3,6)};});}
    else if(sk.type==='spin'){pc(26,()=>{const a=R()*TAU,s=rnd(160,300);return {x,y:y-24,vx:Math.cos(a)*s,vy:Math.sin(a)*s*.5,life:.45,max:.45,col:pick(['#fff2c0','#ffd27a','#ffffff']),r:rnd(1.5,3),glow:1};});}
    else if(sk.type==='dash'){later(.22,()=>{fx.push({k:'shock',x:P.x,y:P.y,r:95,t:.5,max:.5,col:'#ffb070'});shake(.16);
      pc(22,()=>{const a=R()*TAU,s=rnd(60,180);return {x:P.x,y:P.y,vx:Math.cos(a)*s,vy:Math.sin(a)*s*.4-60,life:.7,max:.7,col:'rgba(140,110,80,.7)',r:rnd(4,8)};});});}
    else if(sk.type==='buff'){later(.45,()=>{fx.push({k:'shock',x:P.x,y:P.y,r:150,t:.6,max:.6,col:'#ff7a5a'});shake(.22);AU.play('impact',{v:.9});
      pc(30,()=>{const a=R()*TAU,s=rnd(100,260);return {x:P.x,y:P.y,vx:Math.cos(a)*s,vy:Math.sin(a)*s*.4-80,life:.8,max:.8,col:pick(['rgba(130,100,70,.8)','#ff9a6a']),r:rnd(3,7)};});});}
  }else if(cls==='nin'){
    if(sk.type==='cone'){for(let h=0;h<sk.hits;h++)later(h*.11,()=>{fx.push({k:'ghost',x:P.x+rnd(-18,18),y:P.y+rnd(-10,10),t:.28,max:.28});
        pc(6,()=>{const a=P.face+rnd(-.7,.7),s=rnd(380,620);return {x:P.x,y:P.y-26,vx:Math.cos(a)*s,vy:Math.sin(a)*s*.5,life:.16,max:.16,col:'#eaf2ff',r:1.4,glow:1};});});}
    else if(sk.type==='strike'){pc(18,()=>({x:x+rnd(-14,14),y:y-rnd(0,44),vx:rnd(-30,30),vy:rnd(-60,-20),life:.8,max:.8,col:'rgba(40,44,60,.8)',r:rnd(6,10)}));}
    else if(sk.type==='dot'){later(.3,()=>{pc(16,()=>{const a=R()*TAU,s=rnd(30,90);return {x:P.x+Math.cos(P.face)*60,y:P.y+Math.sin(P.face)*30-20,vx:Math.cos(a)*s,vy:-rnd(20,60),life:1,max:1,col:'rgba(120,200,90,.55)',r:rnd(6,11)};});});}
    else if(sk.type==='proj'){pc(10,()=>({x:x+Math.cos(f)*20,y:y-24,vx:Math.cos(f+rnd(-.3,.3))*rnd(60,160),vy:-rnd(10,50),life:.4,max:.4,col:pick(['#ffb060','#ff7a2a']),r:2,glow:1}));}
  }else if(cls==='sura'){
    if(sk.type==='cone'){fx.push({k:'runes',x:x+Math.cos(f)*50,y:y+Math.sin(f)*25,r:60,t:.6,max:.6,col:'#9a4aff'});
      pc(24,()=>{const a=f+rnd(-.75,.75),r=sk.r*rnd(.3,.95);return {x:x+Math.cos(a)*r,y:y-10+Math.sin(a)*r*.5,vx:rnd(-15,15),vy:-rnd(50,130),life:.7,max:.7,col:pick(['#b070ff','#5a1a9a','#e0b0ff']),r:rnd(2.5,5),glow:1};});}
    else if(sk.type==='dash'){for(let k=0;k<5;k++)later(k*.045,()=>{fx.push({k:'fire',x:P.x,y:P.y-14,a:P.face+Math.PI,r:60,arc:.9,t:.35,max:.35,col:'#ff6a2a'});});
      later(.24,()=>{fx.push({k:'shock',x:P.x,y:P.y,r:110,t:.5,max:.5,col:'#ff6a2a'});shake(.15);});}
    else if(sk.type==='buff'){fx.push({k:'ring',x,y,r:90,t:1,max:1,col:'#8a3aff'});
      pc(34,()=>{const a=R()*TAU;return {x:x+Math.cos(a)*50,y:y+Math.sin(a)*25,vx:-Math.cos(a)*40,vy:-rnd(60,140),life:1.1,max:1.1,col:pick(['#8a3aff','#c27ae0','#2a0a4a']),r:rnd(3,6),glow:1};});}
    else if(sk.type==='proj'){fx.push({k:'runes',x:x+Math.cos(f)*24,y:y+Math.sin(f)*12,r:36,t:.5,max:.5,col:'#8a3aff'});}
  }else if(cls==='sham'){
    if(sk.type==='cone'){fx.push({k:'runes',x,y,r:70,t:.9,max:.9,col:'#ff7a2a'});}
    else if(sk.type==='chain'){fx.push({k:'skybolt',x,y,t:.35,max:.35,col:'#9fd8ff'});fx.push({k:'runes',x,y,r:64,t:.8,max:.8,col:'#9fd8ff'});}
    else if(sk.type==='heal'){pc(30,()=>{const a=R()*TAU,r=rnd(10,50);return {x:x+Math.cos(a)*r,y:y+Math.sin(a)*r*.5,vx:0,vy:-rnd(40,110),life:1.2,max:1.2,col:pick(['#7ff0a0','#d8ffe0','#40c070']),r:rnd(2,4),glow:1};});}
    else if(sk.type==='buff'){fx.push({k:'ring',x,y,r:110,t:1.2,max:1.2,col:'#ffe58a'});
      pc(26,()=>{const a=R()*TAU;return {x:x+Math.cos(a)*70,y:y+Math.sin(a)*35,vx:0,vy:-rnd(80,160),life:1.2,max:1.2,col:pick(['#ffe58a','#fff8d0']),r:rnd(1.5,3),glow:1};});}
  }}
{const us=useSkill;useSkill=function(i){const s0=P&&P.scd?P.scd[i]:1,m0=P?P.mp:0;const r=us(i);
  try{if(P&&!P.dead&&P.scd[i]>0&&s0<=0&&P.mp<m0){const sk=SKILLS[P.cls][i];if(sk)sk2Fx(P.cls,sk);}}catch(e){console.warn('sk2fx',e);}return r;};}
// silah tutuşu: sura kılıcı başının üstünde çapraz tutuyordu; kılıç artık bileğin doğrultusunda durur
function GRIPW(R,st){return R&&R.cls==='sura'?1:0;}
// yürürken bıçak aşağı indirilir (yere doğru, hafif ileri) - omuzdan sallanan kılıç görüntüsü kalkar
const _gB=new THREE.Vector3(),_gT=new THREE.Vector3(),_gQ=new THREE.Quaternion();
function GRIPQ(R,st,A){if(R&&R.cls==='sham'&&!R._wscF&&R.wpn){R.wsc=(R.wsc||1.2)*.74;R._wscF=1;}if(!R||(R.cls!=='sura'&&R.cls!=='war')||!R.wpn||!A)return;const w=(1-(A.wU||0))*(1-(A.wS||0)*.35);if(w<.02)return;
  _gB.set(0,1,0).applyQuaternion(R.wpn.quaternion);_gT.set(_gB.x*.55,0,_gB.z*.55);_gT.y=-1;_gT.normalize();
  _gQ.setFromUnitVectors(_gB,_gT);_gQ.multiply(R.wpn.quaternion);R.wpn.quaternion.slerp(_gQ,w);}
