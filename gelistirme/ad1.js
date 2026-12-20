// ================= AD1 v10.61: Yönetim Paneli Canlı Alıcı (Ödül/Yang/TL/Hediye, Anlık Duyuru, Yasaklama & Atma) =================
const ADM_C={hooked:false,queue:[],banned:false,checked:false};
function admShowOverlay(title,sub,reason,ban){
  let el=document.getElementById('admOv');
  if(!el){
    const st=document.createElement('style');st.textContent=`
#admOv{position:fixed;inset:0;z-index:2147483500;display:grid;place-items:center;background:rgba(5,4,6,.88);backdrop-filter:blur(6px)}
#admOv .box{width:min(480px,92vw);border-radius:14px;padding:24px 26px;background:linear-gradient(180deg,#221614,#100a08);border:1px solid #c94a3a99;
  box-shadow:0 0 0 1px #000,0 0 0 5px #140b09,0 24px 70px #000e;color:#f4e6ca;font:500 14px/1.55 'Alegreya Sans',system-ui,sans-serif;text-align:center}
#admOv .ic{font-size:42px;margin-bottom:8px}#admOv h2{margin:0 0 6px;font:700 22px Cinzel,serif;color:#ff8a7a;letter-spacing:.05em}
#admOv .sub{color:#c9b492;font-size:13px;margin-bottom:14px}#admOv .rs{background:#0007;border:1px solid #c94a3a44;border-radius:9px;padding:12px 14px;color:#ffe4d6;font-size:14px;margin-bottom:16px}
#admOv button{cursor:pointer;border:1px solid #d4a652;border-radius:8px;padding:9px 20px;font:700 13px Cinzel,serif;color:#1a0e04;background:linear-gradient(180deg,#ffe6a0,#d49830)}`;
    document.head.appendChild(st);
    el=document.createElement('div');el.id='admOv';document.body.appendChild(el);
  }
  el.innerHTML=`<div class="box"><div class="ic">${ban?'🚫':'⚡'}</div><h2>${esc(title)}</h2><div class="sub">${esc(sub)}</div><div class="rs">${esc(reason)}</div>${ban?'':'<button id="admOvOk">Tamam</button>'}</div>`;
  el.hidden=false;
  const ok=el.querySelector('#admOvOk');if(ok)ok.onclick=()=>{el.hidden=true;};
}
function admFlushGrants(){
  if(!P||state!=='play'||!ADM_C.queue.length)return;
  const ackIds=[];
  const done=[];
  for(const g of ADM_C.queue){
    const parts=[];
    const yang=Math.max(0,Math.floor(+g.yang||0));
    const tl=Math.max(0,Math.floor(+g.tl||0));
    const sev=Math.max(0,Math.min(100,Math.floor(+g.seviye||0)));
    const sevAdd=Math.max(0,Math.min(99,Math.floor(+g.seviyeArtir||0)));
    if(yang>0){P.gold=(P.gold||0)+yang;parts.push(`${fmt(yang)} Yang`);}
    if(tl>0){P.tl=(P.tl||0)+tl;parts.push(`${fmt(tl)} TL`);}
    if(sev>0||sevAdd>0){
      const cur=P.lvl||1;
      const tgt=clamp(sev>0?sev:cur+sevAdd,1,100);
      if(tgt>cur){
        const diff=tgt-cur;
        P.lvl=tgt;P.exp=0;P.statPts=(P.statPts||0)+diff*3;P.skillPts=(P.skillPts||0)+diff;
        if(typeof maxHp==='function')P.hp=maxHp();
        if(typeof maxMp==='function')P.mp=maxMp();
      }else if(tgt<cur){
        P.lvl=tgt;P.exp=0;
        if(typeof maxHp==='function')P.hp=Math.min(P.hp,maxHp());
        if(typeof maxMp==='function')P.mp=Math.min(P.mp,maxMp());
      }
      parts.push(`⭐ Seviye ${tgt}`);
    }
    const pending=[];
    for(const raw of (g.esya||[])){
      if(!raw||!ITEMS[raw.id])continue;
      const it=mkItem(raw.id,{count:clamp(raw.count|0||1,1,999)});
      if(raw.plus)it.plus=clamp(raw.plus|0,0,15);
      if(Array.isArray(raw.bonus)&&raw.bonus.length)it.bonus=raw.bonus.slice(0,8);
      if(addItem(it))parts.push(itName(it)+(it.count>1?' ×'+it.count:''));
      else pending.push(raw);
    }
    if(pending.length){P.admWait=(P.admWait||[]).concat(pending).slice(-100);log(`Çantan dolu: ${pending.length} yönetici hediyesi bekliyor, yer açınca eklenecek.`,'bad');}
    if(parts.length){
      const msg=parts.join(' · ')+(g.not?' — '+g.not:'');
      try{AU.play('upOk');burst(P.x,P.y-28,'#ffd86b',28,180,.95,3.2);fx.push({k:'pillar',x:P.x,y:P.y,t:1.1,max:1.1,col:'#ffd86b'});}catch(e){}
      try{toast('Yönetici Hediyesi!',msg);}catch(e){}
      try{log('🎁 Yönetici Hediyesi: '+msg,'gold');}catch(e){}
      try{if(typeof duyuruGoster==='function'&&g.not)duyuruGoster('🎁 Hediye: '+msg);}catch(e){}
    }
    if(g.id)ackIds.push(g.id);
    done.push(g);
  }
  ADM_C.queue=ADM_C.queue.filter(x=>!done.includes(x));
  try{if(typeof refreshUI==='function')refreshUI();if(typeof ptBtns==='function')ptBtns();if(typeof renderInv==='function')renderInv();save();if(typeof hsPush==='function'&&HS.ok)hsPush(true).catch(()=>{});}catch(e){}
  if(ackIds.length&&typeof NET!=='undefined'&&NET.ready&&NET.send)NET.send({t:'admAck',ids:ackIds});
}
function admHook(m){
  if(!m||typeof m!=='object')return false;
  if(m.t==='welcome'){
    if(!ADM_C.banned&&typeof NET!=='undefined'&&NET.send)setTimeout(()=>{try{if(NET.ready)NET.send({t:'admCheck'});}catch(e){}},600);
    return false;
  }
  if(m.t==='admGrant'&&Array.isArray(m.list)){
    for(const g of m.list)if(g&&!ADM_C.queue.some(x=>x.id&&x.id===g.id))ADM_C.queue.push(g);
    admFlushGrants();
    return true;
  }
  if(m.t==='admDuyuru'&&m.metin){
    let seen='';try{seen=localStorage.getItem('otk_duyuru')||'';}catch(e){}
    if(!m.id||String(m.id)!==seen){
      if(m.id)try{localStorage.setItem('otk_duyuru',String(m.id));}catch(e){}
      if(typeof duyuruGoster==='function')duyuruGoster(m.metin);
    }
    return true;
  }
  if(m.t==='admBan'){
    ADM_C.banned=true;
    const bit=m.bitis>0?('Bitiş: '+new Date(m.bitis).toLocaleString('tr-TR')):'Kalıcı Yasak';
    admShowOverlay('Hesabın Yasaklandı',bit,m.neden||'Yönetici tarafından yasaklandı.',true);
    try{if(typeof NET!=='undefined'&&NET){NET.dead=1;if(NET.ws)NET.ws.close();}}catch(e){}
    return true;
  }
  if(m.t==='admGm'){
    if(P){
      const was=!!P.isGM;P.isGM=!!m.gm;
      try{lastPres='';save();}catch(e){}
      if(was!==P.isGM){
        try{log(P.isGM?'👑 Yönetici (GM) amblemi hesabına tanımlandı!':'GM amblemi hesabından kaldırıldı.','gold');}catch(e){}
        try{if(P.isGM)toast('👑 GM Amblemi!','Karakterinin üstünde artık GM amblemi görünüyor.');}catch(e){}
      }
    }
    return true;
  }
  if(m.t==='admKick'){
    admShowOverlay('Sunucudan Çıkarıldın','Yönetici İşlemi',m.neden||'Yönetici tarafından kanaldan çıkarıldın.',false);
    return true;
  }
  return false;
}
setInterval(()=>{
  try{
    if(typeof NET!=='undefined'&&NET&&!ADM_C.hooked){NET.hooks=NET.hooks||[];NET.hooks.push(admHook);ADM_C.hooked=true;if(NET.ready&&!ADM_C.banned)NET.send({t:'admCheck'});}
    if(P&&state==='play'){
      if(ADM_C.queue.length)admFlushGrants();
      if(P.admWait&&P.admWait.length&&typeof freeCount==='function'&&freeCount()>0){
        const left=[];for(const raw of P.admWait){const it=ITEMS[raw.id]?mkItem(raw.id,{count:clamp(raw.count|0||1,1,999)}):null;if(it&&raw.plus)it.plus=clamp(raw.plus|0,0,15);if(it&&addItem(it))log('🎁 Bekleyen hediye eklendi: '+itName(it),'gold');else left.push(raw);}
        P.admWait=left;try{refreshUI();save();}catch(e){}
      }
    }
  }catch(e){}
},1500);
