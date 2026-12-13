// ================= MOVEMENT + FORGE + SKILLS + ENCHANT (9.7.0) =================
// 1) Natural locomotion: class heroes walk, jog and sprint with Quaternius Universal Animation Library loops (full body, arms swinging),
//    blended by ground speed with cadence matched to the speed so the feet don't slide. Attacks and skills still override on top.
const LOCO_IDLE={war:'Sword_Idle',sura:'Sword_Idle',nin:'Idle_Loop',sham:'Idle_Loop'};
function locoBrain(R){if(R.LB)return R.LB;const S=UAL.scene.clone(true),mx=new THREE.AnimationMixer(S),nodes={};for(const [u] of UAL_MAP)nodes[u]=S.getObjectByName(u);
  const mk=n=>{const c=UAL.clips[n];if(!c)return null;const a=mx.clipAction(c);a.play();a.setEffectiveWeight(0);return a;};
  const L={root:S,mixer:mx,nodes,pel:nodes.pelvis,idle:mk('Idle_Loop'),cidle:mk(LOCO_IDLE[R.cls]||'Idle_Loop'),walk:mk('Walk_Loop'),jog:mk('Jog_Fwd_Loop'),sprint:mk('Sprint_Loop'),w:0};
  // all loops share one phase so the feet stay in step through the blend
  R.LB=L;return L;}
const _lq=new THREE.Quaternion(),_lrq=new THREE.Quaternion(),_lv=new THREE.Vector3(),_lv2=new THREE.Vector3();
function locoApply(R,dt){if(!UAL.ready||!R.uh0||!R.CL)return 0;const st=R._st||{};const A=R.rig&&R.rig.A||{};const v=A.v||0;
  const want=st.mount||st.dead?0:1;const L=locoBrain(R);L.w+=(want-L.w)*Math.min(1,dt*8);if(L.w<.01)return 0;
  const S=R.hc&&R.hc.holder?R.hc.holder.scale.x:1;const vs=v/Math.max(.5,S*1.0);
  const jog=clamp((vs-1.7)/1.3,0,1),spr=clamp((vs-6.8)/1.6,0,1),walk=clamp(vs/.8,0,1)*(1-jog),idle=1-clamp(vs/.8,0,1);
  const cb=st.combat||st.swing>0?1:0;L.cb=(L.cb||0)+(cb-(L.cb||0))*Math.min(1,dt*4);if(L.idle)L.idle.setEffectiveWeight(idle*(1-L.cb));if(L.cidle&&L.cidle!==L.idle)L.cidle.setEffectiveWeight(idle*L.cb);if(L.walk){L.walk.setEffectiveWeight(walk);L.walk.timeScale=clamp(vs/1.35,.6,1.5);}
  if(L.jog){L.jog.setEffectiveWeight(jog*(1-spr));L.jog.timeScale=clamp(vs/3.1,.75,1.35);}if(L.sprint){L.sprint.setEffectiveWeight(jog*spr);L.sprint.timeScale=clamp(vs/5.6,.8,1.25);}
  L.mixer.update(dt);L.root.updateMatrixWorld(true);const w=L.w,b=R.bones;R.pose.rotation.x*=1-w;R.pose.rotation.z*=1-w;R.root.updateMatrixWorld(true);R.root.getWorldQuaternion(_lrq);
  for(const [un,hn] of UAL_MAP){const ub=L.nodes[un],hb=hn==='Hips'?b.Hips:b[hn]||R.inner.getObjectByName('mixamorig'+hn);if(!ub||!hb||!R.uh0[hn])continue;
    ub.getWorldQuaternion(_lq).multiply(UAL.q0[un]);_lq.premultiply(UAL.F).multiply(UAL.Fi);_lq.multiply(R.uh0[hn]);_lq.premultiply(_lrq);setWorldQ(hb,_lq,w);}
  // hip bob only (the loops run in place)
  L.pel.getWorldPosition(_lv).sub(UAL.p0);const dy=clamp(_lv.y*(R.uhb.y/UAL.hipH),-.06,.05);_lv2.copy(R.uhb);_lv2.y+=dy;R.root.localToWorld(_lv2);b.Hips.parent.worldToLocal(_lv2);b.Hips.position.lerp(_lv2,w);b.Hips.updateMatrixWorld(true);
  return w;}
{const ud=ualDrive;ualDrive=function(R,st,v){R._st=st;return ud(R,st,v);};}
{const ua=ualApply;ualApply=function(R,dt){let lw=0;if(CFG.loco!==false){try{lw=locoApply(R,dt);}catch(e){console.warn('loco',e);CFG.loco=false;}}const w=ua(R,dt);
  // the blade follows the hand whenever the mocap is driving the arms
  return Math.max(w,lw*.999);};}
// 2) Real-world weapon size in the hero's hand
{const ha=hcAttach;hcAttach=function(R,o){ha(R,o);if(R.hc&&o.pc)R.wsc=(R.wsc||1.2)*.72;};}
// 3) Forge (Demirci): item on the anvil, next level preview, success gauge, material cards, hammer-strike result
const FORGE={fx:'',t:0};
function fgStat(it,plus){const t={...it,plus};const d=ITEMS[it.id];return d.atk?['Saldırı',itAtk(t)]:d.def?['Savunma',itDef(t)]:['Güç',itPow(t)];}
renderSmith=function(){const list=upgradables();if(smithSel&&!getRef(smithSel))smithSel=null;const it=getRef(smithSel);
  let h=`<div class="forge ${FORGE.fx&&performance.now()-FORGE.t<1400?FORGE.fx:''}"><p class="fg-q">"Her kılıç bir ateşten doğar. +4'ten sonra malzeme isterim, +6'dan sonrası şans işi. Kutsama Kağıdın yoksa eşyan kırılabilir."</p>`;
  if(it){const d=ITEMS[it.id],r=Math.max(0,itRar(it)),rc=RAR[r]?RAR[r].c:'#ebe1c8';
    if(it.plus>=9)h+=`<div class="fg-stage"><div class="fg-item" style="--rc:${rc}"><img src="${iconUrl(it.id,it.plus)}" alt=""><span class="pl">+9</span></div><div class="fg-max">En üst seviye</div></div><div class="fg-name" style="color:${rc}">${itName(it)}</div>`;
    else{const mats=upMats(it.plus,d.lvl),cost=upCost(it),bl=countItem('s_bless'),ma=countItem('s_manual'),useB=bl>0&&smithChk.b,useM=ma>0&&smithChk.m,rate=Math.min(100,UP_RATE[it.plus]+(useM?10:0));
      const okG=P.gold>=cost,okM=!mats||countItem(mats[0])>=mats[1],[sn,s0]=fgStat(it,it.plus),[,s1]=fgStat(it,it.plus+1),rcol=rate>=70?'#6fdc8c':rate>=40?'#ffd56b':'#ff6a55';
      h+=`<div class="fg-stage"><div class="fg-item" style="--rc:${rc}"><img src="${iconUrl(it.id,it.plus)}" alt=""><span class="pl">+${it.plus}</span></div>
        <div class="fg-arrow"><i></i><i></i><i></i></div>
        <div class="fg-item next" style="--rc:${rc}"><img src="${iconUrl(it.id,it.plus+1)}" alt=""><span class="pl">+${it.plus+1}</span></div>
        <div class="fg-gauge" style="--p:${rate};--gc:${rcol}"><div><b>%${rate}</b><small>başarı</small></div></div></div>
        <div class="fg-name" style="color:${rc}">${d.name} <span>+${it.plus} → +${it.plus+1}</span></div>
        <div class="fg-delta">${sn} <b>${fmt(s0)}</b> → <b class="up">${fmt(s1)}</b> <em>(+${fmt(s1-s0)})</em></div>
        <div class="fg-reqs"><div class="fg-req ${okG?'ok':'no'}"><span class="ic coin"></span><div><small>Ücret</small><b>${fmt(cost)} Yang</b></div></div>
          ${mats?`<div class="fg-req ${okM?'ok':'no'}"><img src="${iconUrl(mats[0],0)}" alt=""><div><small>${ITEMS[mats[0]].name}</small><b>${countItem(mats[0])} / ${mats[1]}</b></div></div>`:''}
          <div class="fg-req ${useB?'ok':'warn'}"><span class="ic ${useB?'shield':'skull'}"></span><div><small>Başarısızlıkta</small><b>${useB?'Bir seviye düşer':'Eşya yok olur'}</b></div></div></div>
        <div class="fg-opts"><label class="fg-opt ${useB?'on':''} ${bl?'':'dis'}"><input type="checkbox" id="chkB" ${useB?'checked':''} ${bl?'':'disabled'}><img src="${iconUrl('s_bless',0)}" alt=""><span>Kutsama Kağıdı<small>${bl} adet · eşyayı korur</small></span></label>
          <label class="fg-opt ${useM?'on':''} ${ma?'':'dis'}"><input type="checkbox" id="chkM" ${useM?'checked':''} ${ma?'':'disabled'}><img src="${iconUrl('s_manual',0)}" alt=""><span>Demirci El Kitabı<small>${ma} adet · şans +%10</small></span></label></div>
        <button class="btn pri big fg-go" data-act="upgrade" ${okG&&okM?'':'disabled'}><span class="hm"></span>Yükselt</button>`;}}
  else h+=`<div class="fg-stage empty"><div class="fg-item"><span class="anv"></span></div><div class="fg-max">Aşağıdan bir eşya seç</div></div>`;
  if(smithMsg.t)h+=`<div class="result ${smithMsg.ok?'ok':'no'}">${smithMsg.t}</div>`;
  h+=`<div class="h3">Eşyaların</div><div class="fg-grid">`;
  for(const r of list){const x=getRef(r),on=smithSel&&r.w===smithSel.w&&(r.w==='inv'?r.i===smithSel.i:r.k===smithSel.k),rc=nameCol(x);
    h+=`<button class="fg-tile${on?' on':''}" style="--rc:${rc}" data-smithsel="${r.w==='inv'?'i'+r.i:'e'+r.k}" title="${esc(itName(x))}"><img src="${iconUrl(x.id,x.plus)}" alt="">${x.plus?`<span class="pl">+${x.plus}</span>`:''}${r.w==='eq'?'<span class="eqm">K</span>':''}<span class="rt">${x.plus>=9?'MAX':'%'+UP_RATE[x.plus]}</span></button>`;}
  h+='</div></div>';$('#b-smith').innerHTML=h;};
{const du=doUpgrade;doUpgrade=function(){const it=getRef(smithSel);const p0=it?it.plus:0;du();const it2=getRef(smithSel);FORGE.t=performance.now();FORGE.fx=it2&&it2.plus>p0?'fx-ok':'fx-fail';if(isOpen('smith'))renderSmith();setTimeout(()=>{if(isOpen('smith'))renderSmith();},1450);};}
// 4) Skill book: big icon tiles, level badge, three-stage mastery bar (normal 1–17 · M1–M10 · G1–G10)
{const rs=renderSkills;renderSkills=function(){if(skTab!=='active'){rs();return;}const sks=SKILLS[P.cls],bk=countItem('b_skill'),so=countItem('b_soul');
  let h=`<div class="tabs"><button data-sktab="active" class="on">Aktif</button><button data-sktab="passive">Pasif</button><button data-sktab="ride">Binicilik</button></div>
    <div class="sk-head ${P.skillPts>0?'on':''}"><div class="sk-pts"><span>Dağıtılabilir beceri puanı</span><b>${P.skillPts}</b></div><div class="sk-inv"><span title="Beceri Kitabı"><img src="${iconUrl('b_skill',0)}" alt="">${bk}</span><span title="Ruh Taşı"><img src="${iconUrl('b_soul',0)}" alt="">${so}</span></div></div>
    <p class="sk-tip">Puanla 17'ye kadar · Beceri Kitabı ile M1–M10 · Ruh Taşı ile G1–G10</p>`;
  sks.forEach((sk,i)=>{const lv=P.skills[i],lab=skLabel(lv),st=lv<17?'n':lv<27?'m':'g';let btn;
    if(lv<17)btn=`<button class="btn pri" data-skup="${i}" ${P.skillPts>0?'':'disabled'}>+1</button>`;else if(lv<27)btn=`<button class="btn" data-book="${i}" ${bk?'':'disabled'}><img src="${iconUrl('b_skill',0)}" alt="">Oku</button>`;
    else if(lv<37)btn=`<button class="btn" data-soul="${i}" ${so?'':'disabled'}><img src="${iconUrl('b_soul',0)}" alt="">Oku</button>`;else btn=`<span class="sk-max">Usta</span>`;
    const f1=Math.min(1,lv/17)*100,f2=clamp((lv-17)/10,0,1)*100,f3=clamp((lv-27)/10,0,1)*100;
    h+=`<div class="skc ${lv?'':'off'} st-${st}" style="--sc:${sk.col}"><div class="skc-ic"><img src="${skillIcon(P.cls,i)}" alt=""><span class="lvb">${lab}</span><kbd>${i+1}</kbd></div>
      <div class="skc-b"><div class="nm">${sk.n}</div><p>${sk.d}</p><div class="skc-bar"><span><i style="width:${f1}%"></i></span><span class="m"><i style="width:${f2}%"></i></span><span class="g"><i style="width:${f3}%"></i></span></div>
      <div class="skc-meta"><span>${sk.mp} SP</span><span>${sk.cd} sn</span></div></div><div class="skc-act">${btn}</div></div>`;});
  $('#b-skill').innerHTML=h;};}
// 5) Enchant bench: every efsun shows the old and new bonuses side by side, with a quick "again" button
const EFS={el:null};
function efsActId(a){if(a==='efsun')return 'e_change';if(a==='efsunR')return 'e_rare';if(a==='takviye')return 'e_add';if(a&&a.startsWith('efsun:'))return a.slice(6);return null;}
function efsShow(it,before,a){if(typeof hideTip==='function')hideTip();
  if(!EFS.el){EFS.el=document.createElement('div');EFS.el.className='efs-m';EFS.el.hidden=true;document.getElementById('game').appendChild(EFS.el);
    EFS.el.addEventListener('click',e=>{if(e.target===EFS.el){EFS.el.hidden=true;return;}const b=e.target.closest('[data-efs]');if(!b)return;const k=b.dataset.efs;if(k==='close'){EFS.el.hidden=true;return;}invAction(k);});}
  const r=Math.max(0,itRar(it)),rc=RAR[r]?RAR[r].c:'#ebe1c8';
  const eid=efsActId(a)||'e_change',ed=ITEMS[eid]||{name:'Efsun'};
  const row=(b,i,isNew)=>{const locked=eid==='e_kilit'&&i===0;
    const isNw=isNew&&!before.some(o=>o.k===b.k&&o.v===b.v);
    const upVal=isNew&&before.some(o=>o.k===b.k&&b.v>o.v);
    return `<div class="efs-r${isNw?' nw':''}${upVal?' upv':''}">${locked?'🔒 ':''}${bonusTxt(b)}${upVal?' ▲':''}</div>`;};
  const btns=[];
  const ids=typeof EFSUN_IDS!=='undefined'?EFSUN_IDS:['e_change','e_rare','e_add'];
  for(const id of ids){const cnt=countItem(id);const cur=id===eid;
    if(!cur&&!cnt)continue;
    const can=typeof efsunCanUse==='function'?efsunCanUse(it,id):true;
    if(!cur&&!can)continue;
    btns.push(`<button class="btn${cur?' pri':''}" data-efs="efsun:${id}" ${cnt&&can?'':'disabled'}><img src="${iconUrl(id,0)}" alt="" style="width:16px;height:16px;vertical-align:-3px;margin-right:4px">${ITEMS[id].name} (${cnt})</button>`);}
  btns.push(`<button class="btn" data-efs="close">Tamam</button>`);
  EFS.el.innerHTML=`<div class="efs-card" style="--rc:${rc}"><header><img src="${iconUrl(eid,0)}" alt=""><span>${ed.name}</span><button class="x" data-efs="close" aria-label="Kapat">×</button></header>
    <div class="efs-item"><img src="${iconUrl(it.id,it.plus)}" alt=""><div><b style="color:${rc}">${itName(it)}</b><small>${RAR[r]?RAR[r].n:''} · Güç ${fmt(itPow(it))} · ${it.bonus.length}/5 Efsun</small></div></div>
    <div class="efs-cols"><div><h4>Önce</h4>${before.length?before.map((b,i)=>row(b,i,false)).join(''):'<div class="efs-r none">Efsun yok</div>'}</div><div class="efs-to">➜</div><div class="new"><h4>Şimdi</h4>${it.bonus.length?it.bonus.map((b,i)=>row(b,i,true)).join(''):'<div class="efs-r none">Efsun yok</div>'}</div></div>
    <div class="efs-btns">${btns.join('')}</div></div>`;
  EFS.el.hidden=false;EFS.el.firstChild.classList.remove('flash');void EFS.el.firstChild.offsetWidth;EFS.el.firstChild.classList.add('flash');}
{const ia=invAction;invAction=function(a){if(efsActId(a)){const it=getRef(sel);const before=it?it.bonus.map(b=>({...b})):[];const r=ia(a);const it2=getRef(sel);
    if(it2&&JSON.stringify(before)!==JSON.stringify(it2.bonus))efsShow(it2,before,a);return r;}return ia(a);};}
addEventListener('keydown',e=>{if(e.code==='Escape'&&EFS.el&&!EFS.el.hidden){EFS.el.hidden=true;e.stopPropagation();}},true);
{const st=document.createElement('style');st.textContent=`
.forge{display:flex;flex-direction:column;gap:10px}
.fg-q{margin:0;font-style:italic;color:#cdbf9c;font-size:12.5px;line-height:1.5;padding:8px 10px;border-left:2px solid #d8b26a77;background:#0004;border-radius:0 8px 8px 0}
.fg-stage{position:relative;display:flex;align-items:center;justify-content:center;gap:14px;padding:22px 10px 18px;border-radius:14px;overflow:hidden;
  background:radial-gradient(ellipse at 50% 120%,#ff8a2a55,transparent 60%),radial-gradient(circle at 50% 50%,#2a2018,#0b0907 75%);border:1px solid #d8b26a44;box-shadow:inset 0 0 40px #000c}
.fg-stage::after{content:"";position:absolute;left:10%;right:10%;bottom:6px;height:14px;border-radius:50%;background:radial-gradient(#ffb24a66,transparent 70%);filter:blur(3px)}
.fg-item{position:relative;width:78px;height:78px;border-radius:16px;display:grid;place-items:center;background:radial-gradient(circle at 50% 35%,#2a323a,#0a0d10 75%);border:1px solid var(--rc,#d8b26a);box-shadow:0 0 18px -4px var(--rc,#d8b26a),inset 0 0 18px #000c}
.fg-item img{width:70px;height:70px}.fg-item.next{opacity:.55;filter:saturate(.7)}.fg-item .pl{position:absolute;right:4px;bottom:2px;font:800 13px var(--body);color:#ffd56b;text-shadow:0 1px 2px #000}
.fg-arrow{display:flex;gap:3px}.fg-arrow i{width:9px;height:9px;border-top:3px solid #ffb24a;border-right:3px solid #ffb24a;transform:rotate(45deg);opacity:.3;animation:fgar 1.2s infinite}.fg-arrow i:nth-child(2){animation-delay:.2s}.fg-arrow i:nth-child(3){animation-delay:.4s}
@keyframes fgar{40%{opacity:1}}
.fg-gauge{position:absolute;right:12px;top:12px;width:64px;height:64px;border-radius:50%;background:conic-gradient(var(--gc) calc(var(--p)*1%),#ffffff14 0);display:grid;place-items:center}
.fg-gauge>div{width:50px;height:50px;border-radius:50%;background:#0c0a08;display:grid;place-items:center;align-content:center;line-height:1}.fg-gauge b{font:800 15px var(--body);color:var(--gc)}.fg-gauge small{font-size:9px;color:#9a8f78;letter-spacing:.08em;text-transform:uppercase}
.fg-max{font:700 13px var(--body);color:#cdbf9c}.fg-stage.empty .anv{width:46px;height:30px;background:#5a5048;clip-path:polygon(0 0,100% 0,80% 45%,70% 100%,30% 100%,20% 45%)}
.fg-name{text-align:center;font:700 16px var(--display)}.fg-name span{color:#ffd56b;font-family:var(--body);font-weight:800}
.fg-delta{text-align:center;font-size:13px;color:#cdbf9c}.fg-delta b{color:#fff1d0}.fg-delta b.up{color:#6fdc8c}.fg-delta em{color:#6fdc8c;font-style:normal}
.fg-reqs{display:grid;grid-template-columns:repeat(auto-fit,minmax(120px,1fr));gap:6px}
.fg-req{display:flex;gap:8px;align-items:center;padding:7px 9px;border-radius:10px;background:#0006;border:1px solid #ffffff14}.fg-req img,.fg-req .ic{width:30px;height:30px;flex:none}
.fg-req small{display:block;font-size:10px;color:#9a8f78;text-transform:uppercase;letter-spacing:.06em}.fg-req b{font-size:13px}.fg-req.ok b{color:#6fdc8c}.fg-req.no b{color:#ff6a55}.fg-req.warn b{color:#ffb24a}
.fg-req .ic{border-radius:50%}.ic.coin{background:radial-gradient(circle at 35% 30%,#fff4c0,#e8b03a 45%,#8a5a10)}.ic.shield{background:radial-gradient(circle,#6fdc8c,#1a5a30);clip-path:polygon(50% 0,100% 18%,90% 70%,50% 100%,10% 70%,0 18%)}.ic.skull{background:radial-gradient(circle,#ff8a6a,#7a1a10);clip-path:circle(50%)}
.fg-opts{display:grid;grid-template-columns:1fr 1fr;gap:6px}.fg-opt{display:flex;gap:8px;align-items:center;padding:6px 8px;border-radius:10px;border:1px solid #ffffff18;background:#0005;cursor:pointer;font-size:12.5px}
.fg-opt input{display:none}.fg-opt img{width:30px;height:30px}.fg-opt small{display:block;font-size:10.5px;color:#9a8f78}.fg-opt.on{border-color:#6fdc8c;box-shadow:0 0 12px -3px #6fdc8c;background:#0f2a1a99}.fg-opt.dis{opacity:.45;cursor:default}
.fg-go{position:relative;font-size:16px!important;letter-spacing:.12em}.fg-go .hm{display:inline-block;width:16px;height:16px;margin-right:8px;vertical-align:-2px;background:currentColor;clip-path:polygon(0 15%,70% 15%,70% 0,100% 0,100% 45%,70% 45%,70% 30%,45% 30%,45% 100%,25% 100%,25% 30%,0 30%)}
.fg-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(52px,1fr));gap:6px}
.fg-tile{position:relative;aspect-ratio:1;border-radius:10px;border:1px solid var(--rc,#ffffff22);background:radial-gradient(circle at 50% 35%,#1c242c,#08090b 75%);padding:0;cursor:pointer}.fg-tile img{width:100%;height:100%}
.fg-tile.on{box-shadow:0 0 0 2px #ffd56b,0 0 14px #ffd56b88}.fg-tile .pl{position:absolute;left:3px;bottom:1px;font:800 10px var(--body);color:#ffd56b;text-shadow:0 1px 1px #000}
.fg-tile .rt{position:absolute;right:2px;top:1px;font:800 9px var(--body);color:#cfe8ff;text-shadow:0 1px 1px #000}.fg-tile .eqm{position:absolute;left:3px;top:1px;font:800 9px var(--body);color:#6fdc8c}
.forge.fx-ok .fg-stage{animation:fgok 1.3s ease-out}.forge.fx-fail .fg-stage{animation:fgno .9s ease-out}
@keyframes fgok{0%{box-shadow:inset 0 0 40px #000c,0 0 0 #ffd56b}15%{box-shadow:inset 0 0 80px #ffd56baa,0 0 40px #ffd56b;filter:brightness(1.8)}100%{box-shadow:inset 0 0 40px #000c}}
@keyframes fgno{0%,100%{transform:none}15%{transform:translateX(-6px);box-shadow:inset 0 0 70px #ff3a2a99}30%{transform:translateX(6px)}45%{transform:translateX(-4px)}60%{transform:translateX(3px)}}
.sk-head{display:flex;align-items:center;justify-content:space-between;padding:10px 12px;border-radius:12px;background:linear-gradient(90deg,#2a1e0e,#120d08);border:1px solid #d8b26a55}
.sk-pts{display:flex;align-items:baseline;gap:8px}.sk-pts b{font:800 26px var(--display);color:#ffd56b;text-shadow:0 0 12px #ffd56b66}.sk-pts span{font-size:12px;color:#cdbf9c;text-transform:uppercase;letter-spacing:.1em}
.sk-inv{display:flex;gap:10px}.sk-inv span{display:flex;align-items:center;gap:3px;font:800 13px var(--body)}.sk-inv img{width:26px;height:26px}
.sk-tip{margin:2px 0;font-size:11.5px;color:#9a8f78}
.skc{display:grid;grid-template-columns:64px 1fr auto;gap:12px;align-items:center;padding:10px;border-radius:14px;border:1px solid #ffffff14;background:linear-gradient(90deg,color-mix(in srgb,var(--sc) 14%,#0c0e10),#0a0b0d 60%);box-shadow:inset 0 1px 0 #ffffff0d}
.skc.off{filter:grayscale(.8);opacity:.75}.skc-ic{position:relative;width:64px;height:64px}.skc-ic img{width:64px;height:64px;border-radius:12px;border:1px solid var(--sc);box-shadow:0 0 16px -4px var(--sc)}
.skc-ic .lvb{position:absolute;right:-6px;bottom:-6px;min-width:26px;padding:1px 6px;border-radius:999px;background:#0c0a08;border:1px solid #d8b26a;font:800 12px var(--body);color:#ffd56b;text-align:center}
.skc.st-m .lvb{border-color:#5fb2ff;color:#9fd0ff}.skc.st-g .lvb{border-color:#c08cff;color:#e0c0ff}
.skc-ic kbd{position:absolute;left:-5px;top:-5px;padding:0 5px;border-radius:5px;background:#000c;border:1px solid #6f5733;font:800 10px var(--body);color:#f0cf8c}
.skc-b .nm{font:700 15px var(--display);color:#fff1d0}.skc-b p{margin:2px 0 6px;font-size:12.5px;color:#cfc5ab;line-height:1.4}
.skc-bar{display:grid;grid-template-columns:17fr 10fr 10fr;gap:3px}.skc-bar span{height:6px;border-radius:4px;background:#ffffff12;overflow:hidden}.skc-bar i{display:block;height:100%;background:linear-gradient(90deg,#b8862a,#ffd56b)}
.skc-bar .m i{background:linear-gradient(90deg,#2a6ad8,#9fd0ff)}.skc-bar .g i{background:linear-gradient(90deg,#7a3ad8,#e0c0ff)}
.skc-meta{display:flex;gap:6px;margin-top:6px}.skc-meta span{font:700 10.5px var(--body);color:#cdbf9c;padding:1px 7px;border-radius:999px;background:#ffffff0d}
.skc-act .btn{display:flex;align-items:center;gap:4px;min-width:62px;justify-content:center}.skc-act img{width:20px;height:20px}.sk-max{font:800 12px var(--body);color:#e0c0ff}
.efs-m{position:fixed;inset:0;z-index:100020;display:grid;place-items:center;background:#0009;backdrop-filter:blur(3px)}
.efs-card{width:min(460px,92vw);border-radius:18px;padding:14px;background:linear-gradient(180deg,#16141aF5,#0a090cF8);border:1px solid var(--rc);box-shadow:0 0 40px -8px var(--rc),0 20px 60px #000c}
.efs-card.flash{animation:efsf .9s ease-out}@keyframes efsf{0%{box-shadow:0 0 120px 10px var(--rc)}100%{box-shadow:0 0 40px -8px var(--rc),0 20px 60px #000c}}
.efs-card header{display:flex;align-items:center;gap:8px;font:700 17px var(--display);color:#fff1d0;margin-bottom:10px}.efs-card header img{width:34px;height:34px}.efs-card header .x{margin-left:auto}
.efs-item{display:flex;gap:10px;align-items:center;padding:8px;border-radius:12px;background:#0006;margin-bottom:10px}.efs-item img{width:52px;height:52px}.efs-item b{display:block;font:700 15px var(--display)}.efs-item small{color:#9a8f78}
.efs-cols{display:grid;grid-template-columns:1fr auto 1fr;gap:8px;align-items:center}.efs-cols h4{margin:0 0 4px;font:800 10px var(--body);letter-spacing:.12em;text-transform:uppercase;color:#9a8f78}
.efs-to{color:#ffd56b;font-size:20px}.efs-r{padding:5px 8px;margin-bottom:4px;border-radius:8px;background:#ffffff0a;font-size:12.5px;color:#9fd0ff}.efs-r.none{color:#7a7468}
.efs-cols .new .efs-r{color:#cfe8ff}.efs-r.nw{background:linear-gradient(90deg,#2a6ad844,#ffffff08);color:#fff;box-shadow:inset 2px 0 0 #9fd0ff;animation:efsn .6s ease-out both}
.efs-r.upv{background:linear-gradient(90deg,#2a8a4844,#ffffff08);color:#b8ffcf;box-shadow:inset 2px 0 0 #5ad07a}
@keyframes efsn{from{opacity:0;transform:translateX(10px)}}
.efs-btns{display:flex;gap:6px;flex-wrap:wrap;justify-content:flex-end;margin-top:12px}
`;document.head.appendChild(st);}
// 6) Player card (top-left): the real 3D face of your hero in a class-coloured ring, level crest, gradient name, HP/SP/EXP bars
const PCARD={img:null,sig:'',t:0,busy:false};
function pcardShot(){if(PCARD.busy||!HC.ready||!HERO.ready||!P||state!=='play')return;const ap=Object.assign({},appearP(),{pc:1,wsub:null,aura:null,lk:hcLookStr(P.look||{})});const sig=JSON.stringify(ap);
  if(sig===PCARD.sig&&PCARD.img)return;if(performance.now()-PCARD.t<4000&&PCARD.img)return;PCARD.busy=true;PCARD.t=performance.now();
  try{const PS=new THREE.Scene();PS.background=new THREE.Color('#18120d');PS.add(new THREE.HemisphereLight(0xfff0d8,0x2a1d14,1.35));const k=new THREE.DirectionalLight(0xfff4e0,2.9);k.position.set(1.3,2.1,2.8);PS.add(k);
    const rim=new THREE.DirectionalLight(0xffb468,2.6);rim.position.set(-2.4,1.6,-1.8);PS.add(rim);const cam=new THREE.PerspectiveCamera(21,1,.05,50);const R=buildHuman(ap);PS.add(R.root);
    for(let f=0;f<3;f++)animHuman(R,{face:Math.PI/2+.32,walk:0,moving:false,swing:0,combo:0,cast:0,seed:1},.016);R.root.updateMatrixWorld(true);
    const hb=R.hc&&R.hc.bones&&R.hc.bones.Head;const hp=hb?hb.getWorldPosition(new THREE.Vector3()):new THREE.Vector3(0,1.5,0);const tg=hp.clone();tg.y+=.022;cam.position.set(tg.x+.19,tg.y+.035,tg.z+1.12);cam.lookAt(tg);
    const S=192,vp=new THREE.Vector4(),sc=new THREE.Vector4();R3.getViewport(vp);R3.getScissor(sc);const st=R3.getScissorTest(),rt=R3.getRenderTarget(),pr=R3.getPixelRatio();R3.setRenderTarget(null);
    R3.setViewport(0,0,S/pr,S/pr);R3.setScissor(0,0,S/pr,S/pr);R3.setScissorTest(true);R3.render(PS,cam);const c=document.createElement('canvas');c.width=c.height=S;const cg=c.getContext('2d');
    cg.drawImage(R3.domElement,0,R3.domElement.height-S,S,S,0,0,S,S);
    const vg=cg.createRadialGradient(S*.5,S*.46,S*.22,S*.5,S*.5,S*.52);vg.addColorStop(0,'rgba(255,190,110,0)');vg.addColorStop(.72,'rgba(12,8,5,.18)');vg.addColorStop(1,'rgba(6,4,3,.72)');cg.fillStyle=vg;cg.fillRect(0,0,S,S);
    R3.setScissorTest(st);R3.setViewport(vp);R3.setScissor(sc);R3.setRenderTarget(rt);PCARD.img=c;PCARD.sig=sig;PS.remove(R.root);PCARD.busy=false;try{drawPortrait();}catch(e){}return;}catch(e){console.warn('pcard',e);}PCARD.busy=false;}
{const dp=drawPortrait;drawPortrait=function(){if(!PCARD.img){dp();setTimeout(pcardShot,50);return;}const c=$('#portrait'),g=c.getContext('2d');g.setTransform(1,0,0,1,0,0);g.clearRect(0,0,c.width,c.height);
  g.save();g.beginPath();g.arc(c.width/2,c.height/2,c.width/2,0,TAU);g.clip();g.drawImage(PCARD.img,0,0,c.width,c.height);g.restore();};}
setInterval(()=>{try{if(state==='play'&&P)pcardShot();}catch(e){}},3000);
{let lt=0;const up=()=>{if(P&&state==='play'){const pl=document.querySelector('#hud .plate');if(pl){pl.style.setProperty('--cc',{war:'#e0604a',nin:'#6fdcae',sura:'#b07aff',sham:'#ffd56b'}[P.cls]||'#d8b26a');
    let ex=pl.querySelector('.pexp');if(!ex){const pb=pl.querySelector('.pb.ex');if(pb){pb.insertAdjacentHTML('beforeend','<span class="pexp"></span>');ex=pb.querySelector('.pexp');}}
    if(ex&&typeof expNeed==='function'){const pc=clamp(P.exp/Math.max(1,expNeed(P.lvl)),0,1)*100;ex.textContent='EXP %'+pc.toFixed(1);}}}};setInterval(up,500);}
{const st=document.createElement('style');st.textContent=`
#hud .plate{--cc:#d8b26a;padding:10px 18px 10px 12px!important;gap:14px!important;border-radius:22px!important;min-width:330px;
  background:linear-gradient(135deg,color-mix(in srgb,var(--cc) 12%,#14110d) 0%,#0c0a08 55%) padding-box,linear-gradient(135deg,#f3d58f,#6a4a1c 35%,#2a1a0a 60%,#c9a15a) border-box!important;
  border:1.5px solid transparent!important;box-shadow:0 14px 36px #000c,inset 0 1px 0 #ffe7a826!important}
#hud .plate::after{display:none!important}
#hud .portrait{width:78px!important;height:78px!important;border-radius:50%;padding:0;background:#0b0e12!important;
  box-shadow:0 0 0 3px #0c0a08,0 0 0 5px var(--cc),0 0 0 7px #0c0a08,0 0 0 8px #d8b26a88,0 0 22px color-mix(in srgb,var(--cc) 55%,transparent)!important}
#hud .portrait canvas{width:78px!important;height:78px!important;border-radius:50%}
#hud .lvbadge{position:absolute;left:50%!important;right:auto!important;bottom:-10px!important;top:auto!important;transform:translateX(-50%);min-width:30px;height:22px;line-height:22px;text-align:center;
  clip-path:polygon(12% 0,88% 0,100% 50%,88% 100%,12% 100%,0 50%);border-radius:0!important;padding:0 10px!important;font:800 13px var(--body)!important;background:linear-gradient(180deg,#ffe9a8,#d0a24a 55%,#8a5a1e)!important;color:#1a0e04!important}
#hud .pname{font:700 19px var(--display)!important;letter-spacing:.05em}#hud .pname span{background:linear-gradient(180deg,#fff4d6,#e8c46a 70%,#b88a3a);-webkit-background-clip:text;background-clip:text;color:transparent;filter:drop-shadow(0 1px 1px #000)}
#hud .pclass{color:var(--cc)!important;font-weight:800!important;letter-spacing:.16em!important}
#hud .yangline{align-items:center;gap:6px;justify-content:flex-start!important}#hud .yangline span{display:flex;align-items:center;gap:5px}#hud .yangline span::before{content:"";width:12px;height:12px;border-radius:50%;background:radial-gradient(circle at 35% 30%,#fff4c0,#e8b03a 45%,#8a5a10)}
#hud .yangline b{color:#ffd56b;font-variant-numeric:tabular-nums}
#hud .pbars{width:210px!important;gap:4px!important}
#hud .pb{height:14px!important;border-radius:8px!important;border:1px solid #000!important;box-shadow:0 0 0 1px #ffffff14,inset 0 2px 4px #000c!important}
#hud .pb i{border-radius:7px!important;box-shadow:inset 0 1px 0 #ffffff55,inset 0 -3px 5px #0006}
#hud .pb.ex{height:7px!important}#hud .pb.ex i{background:linear-gradient(90deg,#8a5aff,#c8a0ff)!important}
#hud .pexp{font:700 9.5px var(--body);color:#b8a8e0;letter-spacing:.08em;text-align:right;margin-top:-1px}
`;document.head.appendChild(st);}
// 7) Character sheet: hero card, glowing stat cards, grouped attribute tiles
renderChar=function(){const c=CLS[P.cls],need=expNeed(P.lvl),ep=clamp(P.exp/Math.max(1,need),0,1)*100;let pw=0;for(const k in P.eq)if(P.eq[k])pw+=itPow(P.eq[k]);
  const cc={war:'#e0604a',nin:'#6fdcae',sura:'#b07aff',sham:'#ffd56b'}[P.cls]||'#d8b26a';
  const st=[['vit','Canlılık','Can ve savunma','#ff6a5a','♥'],['int','Zeka','SP ve büyü gücü','#6ab0ff','✦'],['str','Güç','Fiziksel saldırı','#ffa040','⚔'],['dex','Çeviklik','Kritik, hız, isabet','#6fdc8c','➶']];
  let h=`<div class="cs" style="--cc:${cc}"><div class="cs-hero"><div class="cs-pt">${PCARD.img?`<img src="${PCARD.img.toDataURL('image/jpeg',.9)}" alt="">`:''}</div><div class="cs-id"><b>${esc(P.name)}</b><span>${c.n} · Seviye ${P.lvl}</span>
    <div class="cs-xp"><i style="width:${ep.toFixed(1)}%"></i></div><small>${fmt(P.exp)} / ${fmt(need)} tecrübe · %${ep.toFixed(1)}</small></div><div class="cs-pow"><small>Ekipman gücü</small><b>${fmt(pw)}</b></div></div>
    <div class="cs-pts ${P.statPts>0?'on':''}"><span>Statü puanı</span><b>${P.statPts}</b></div><div class="cs-stats">`;
  for(const [k,n,ds,col,ic] of st){const bonus=S[k]-P[k];h+=`<div class="cs-st" style="--sc:${col}"><div class="ic">${ic}</div><div class="tx"><b>${n}</b><small>${ds}</small><div class="bar"><i style="width:${Math.min(100,P[k]/90*100)}%"></i></div></div>
    <div class="val">${P[k]}${bonus?`<em>+${bonus}</em>`:''}</div><button class="btn" data-stat="${k}" ${P.statPts>0&&P[k]<90?'':'disabled'} aria-label="${n} artır">+</button></div>`;}
  const tile=(n,v,cl)=>`<div class="cs-t ${cl||''}"><small>${n}</small><b>${v}</b></div>`;
  h+=`</div><div class="cs-h">Saldırı</div><div class="cs-grid">${tile('Saldırı',S.atkMin+' – '+S.atkMax,'big')}${tile('Büyü Saldırısı',S.matk)}${tile('Kritik',`%${S.crit.toFixed(1)}`)}${tile('Delici',`%${S.pen.toFixed(0)}`)}${tile('Saldırı Hızı',`%${Math.round(S.aspd*100)}`)}${tile('Beceri Hasarı',`%${S.skill}`)}</div>
    <div class="cs-h">Dayanıklılık</div><div class="cs-grid">${tile('Max. HP',fmt(S.maxHp),'hp')}${tile('Max. SP',fmt(S.maxMp),'sp')}${tile('Savunma',S.def)}${tile('HP Emme',`%${S.steal}`)}</div>
    <div class="cs-h">Av ve hareket</div><div class="cs-grid">${tile('Canavarlara',`%${S.mon}`)}${tile('Metinlere',`%${S.metin}`)}${tile('EXP Bonusu',`%${Math.round((S.expB||0)*100)}`)}${tile('Düşme Bonusu',`%${Math.round((S.dropB||0)*100)}`)}${tile('Hareket Hızı',`%${Math.round(S.mspd*100*(P.mounted?1.65+((P.horseLv||1)-1)*.08:1))}`)}</div></div>`;
  $('#b-char').innerHTML=h;};
{const st=document.createElement('style');st.textContent=`
.cs{display:flex;flex-direction:column;gap:9px}
.cs-hero{display:grid;grid-template-columns:72px 1fr auto;gap:12px;align-items:center;padding:10px;border-radius:14px;background:linear-gradient(120deg,color-mix(in srgb,var(--cc) 18%,#120f0c),#0a0908 70%);border:1px solid color-mix(in srgb,var(--cc) 45%,#3a2a14)}
.cs-pt{width:72px;height:72px;border-radius:50%;overflow:hidden;background:#0b0e12;box-shadow:0 0 0 2px #0c0a08,0 0 0 4px var(--cc),0 0 18px color-mix(in srgb,var(--cc) 50%,transparent)}.cs-pt img{width:100%;height:100%}
.cs-id b{display:block;font:700 18px var(--display);color:#fff1d0}.cs-id span{font:800 11px var(--body);letter-spacing:.14em;text-transform:uppercase;color:var(--cc)}
.cs-xp{height:6px;border-radius:4px;background:#ffffff14;margin:6px 0 3px;overflow:hidden}.cs-xp i{display:block;height:100%;background:linear-gradient(90deg,#8a5aff,#c8a0ff)}.cs-id small{font-size:10.5px;color:#9a8f78}
.cs-pow{text-align:right}.cs-pow small{display:block;font:800 9.5px var(--body);letter-spacing:.1em;text-transform:uppercase;color:#9a8f78}.cs-pow b{font:800 20px var(--display);color:#ffd56b}
.cs-pts{display:flex;justify-content:space-between;align-items:center;padding:8px 12px;border-radius:10px;background:#0006;border:1px solid #ffffff14;font:700 13px var(--body);color:#cdbf9c}
.cs-pts b{font:800 20px var(--display);color:#7a7468}.cs-pts.on{border-color:#ffd56b88;box-shadow:0 0 16px -4px #ffd56b}.cs-pts.on b{color:#ffd56b;animation:rqpulse 2s infinite}
.cs-stats{display:grid;gap:6px}.cs-st{display:grid;grid-template-columns:36px 1fr auto auto;gap:10px;align-items:center;padding:8px 10px;border-radius:12px;background:linear-gradient(90deg,color-mix(in srgb,var(--sc) 12%,#0c0d0f),#0a0b0c 70%);border:1px solid #ffffff12}
.cs-st .ic{width:36px;height:36px;border-radius:10px;display:grid;place-items:center;font-size:18px;color:#fff;background:radial-gradient(circle at 35% 30%,color-mix(in srgb,var(--sc) 80%,#fff),var(--sc) 50%,color-mix(in srgb,var(--sc) 40%,#000));box-shadow:0 0 12px -3px var(--sc)}
.cs-st .tx b{font:700 14px var(--display);color:#fff1d0}.cs-st .tx small{display:block;font-size:11px;color:#9a8f78}.cs-st .bar{height:4px;border-radius:3px;background:#ffffff12;margin-top:4px;overflow:hidden}.cs-st .bar i{display:block;height:100%;background:var(--sc)}
.cs-st .val{font:800 20px var(--display);color:#fff;min-width:46px;text-align:right}.cs-st .val em{display:block;font:700 10.5px var(--body);color:#6fdc8c;font-style:normal}.cs-st .btn{width:32px;height:32px;padding:0;font-size:18px}
.cs-h{font:800 10px var(--body);letter-spacing:.16em;text-transform:uppercase;color:#9a8f78;margin-top:2px}
.cs-grid{display:grid;grid-template-columns:repeat(3,1fr);gap:5px}.cs-t{padding:6px 8px;border-radius:9px;background:#0006;border:1px solid #ffffff10}.cs-t small{display:block;font-size:10px;color:#9a8f78}.cs-t b{font:800 14px var(--body);color:#fff1d0;font-variant-numeric:tabular-nums}
.cs-t.big{grid-column:span 1}.cs-t.hp b{color:#ff8a7a}.cs-t.sp b{color:#8ac0ff}
`;document.head.appendChild(st);}
