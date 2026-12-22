// ================= PM126 v10.126.0: ÖZEL MESAJ (FISILTI) SİSTEMİ + SOSYAL & GRUP DAVETİ GÜVENCESİ =================
// • Sosyal panelindeki (Oyuncular, Arkadaşlar, Klan) her oyuncuya "✉ Mesaj" düğmesi eklenir.
// • Sohbet kutusundan "/w <OyuncuAdı> <mesaj>" veya "/pm <OyuncuAdı> <mesaj>" komutuyla da anında özel mesaj atılabilir.
// • Metin2 tarzı sürüklenebilir Özel Mesaj (Fısıltı) penceresi + okunmamış yanıp sönen zarf bildirimleri.
(function(){
'use strict';
if(window._PM126_INIT)return;
window._PM126_INIT=1;

const PM={
  threads:new Map(), // key (uid or 'n:'+lowName) -> { uid, name, msgs:[{me,text,ts}], unread:0 }
  active:null,
  open:false,
  el:null,
  dock:null
};
window.PM126=PM;

function pmStyle(){
  if(document.getElementById('pm126Css'))return;
  const st=document.createElement('style');
  st.id='pm126Css';
  st.textContent=`
#pmDock{
  position:fixed;right:14px;bottom:108px;z-index:8800;
  display:flex;flex-direction:column;align-items:flex-end;gap:6px;pointer-events:none;
}
.pm-pill{
  pointer-events:auto;display:flex;align-items:center;gap:7px;padding:6px 12px;border-radius:4px;cursor:pointer;
  background:linear-gradient(180deg,#2c2015,#17100b);border:1.5px solid #c99d52;color:#ffe6aa;
  font:700 12.5px 'Alegreya Sans',sans-serif;box-shadow:0 6px 20px rgba(0,0,0,.78);
  transition:transform .12s,border-color .15s;
}
.pm-pill:hover{transform:translateX(-2px);border-color:#ffe08a;color:#fff}
.pm-pill.unr{border-color:#4ae6c8;box-shadow:0 0 14px rgba(74,230,200,.45),0 6px 20px rgba(0,0,0,.82);animation:pmBlink 1.3s ease-in-out infinite}
.pm-pill .cnt{background:#d9483b;color:#fff;font:800 10.5px sans-serif;padding:1px 6px;border-radius:99px}
@keyframes pmBlink{0%,100%{filter:brightness(1)}50%{filter:brightness(1.25)}}

#pmWin{
  position:fixed;right:22px;bottom:112px;width:340px;max-width:94vw;z-index:9200;
  background:linear-gradient(180deg,#231a12f7,#130e0af7);border:2px solid #9d7c4a;border-radius:6px;
  box-shadow:0 18px 54px rgba(0,0,0,.92),inset 0 0 0 1px rgba(255,224,150,.18);
  display:none;flex-direction:column;overflow:hidden;font-family:'Alegreya Sans',sans-serif;color:#f1e4c9;
}
#pmWin.on{display:flex}
#pmWin .pm-hd{
  display:flex;align-items:center;justify-content:space-between;gap:8px;padding:8px 11px;cursor:move;
  background:linear-gradient(180deg,#352518,#1d140e);border-bottom:1.5px solid #755b38;user-select:none;
}
#pmWin .pm-hd b{font:700 14.5px Cinzel,Georgia,serif;color:#ffe29b;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
#pmWin .pm-hd .pm-acts{display:flex;gap:5px;flex:none}
#pmWin .pm-hd button{
  width:24px;height:24px;border-radius:3px;border:1px solid #7a603c;background:#1a120c;color:#e8d3a8;
  cursor:pointer;font:700 12px sans-serif;display:grid;place-items:center;
}
#pmWin .pm-hd button:hover{border-color:#ffd77a;color:#fff;background:#3a2818}
#pmWin .pm-tabs{
  display:flex;gap:4px;padding:5px 8px;overflow-x:auto;background:#150f0a;border-bottom:1px solid #493824;
}
#pmWin .pm-tab{
  padding:3px 8px;border-radius:3px;border:1px solid #59442b;background:#211710;color:#d6c29d;
  font:700 11.5px 'Alegreya Sans',sans-serif;cursor:pointer;white-space:nowrap;display:flex;align-items:center;gap:5px;
}
#pmWin .pm-tab.on{background:linear-gradient(180deg,#25524d,#14302e);border-color:#5ec9bc;color:#e8fffb}
#pmWin .pm-tab .u{background:#d9483b;color:#fff;font-size:10px;padding:0 5px;border-radius:99px}
#pmWin .pm-body{
  height:215px;overflow-y:auto;padding:9px 10px;display:flex;flex-direction:column;gap:6px;
  background:radial-gradient(ellipse at 50% 0%,rgba(90,62,34,.14),transparent 65%),#0f0b08;
  scrollbar-width:thin;scrollbar-color:#7d623d #140f0a;
}
.pm-m{max-width:86%;padding:6px 9px;border-radius:5px;font:500 13px/1.35 'Alegreya Sans',sans-serif;word-break:break-word}
.pm-m.me{align-self:flex-end;background:linear-gradient(180deg,#264d47,#17312e);border:1px solid #48948a;color:#eafffc}
.pm-m.th{align-self:flex-start;background:linear-gradient(180deg,#2e2319,#1c140e);border:1px solid #755b3a;color:#f7ebd2}
.pm-m.sys{align-self:center;background:none;border:0;color:#b79f78;font-size:11.5px;padding:2px 4px}
.pm-m small{display:block;font-size:10px;opacity:.62;margin-top:2px;text-align:right}
#pmWin form{display:flex;gap:6px;padding:7px 8px;background:#19120c;border-top:1px solid #5e482e}
#pmWin input{
  flex:1;min-width:0;padding:6px 9px;border-radius:4px;border:1px solid #6b5336;background:#0d0907;color:#fff2d6;
  font:500 13px 'Alegreya Sans',sans-serif;outline:none;
}
#pmWin input:focus{border-color:#e8be6a}
#pmWin form button{
  padding:6px 12px;border-radius:4px;border:1px solid #c99d52;background:linear-gradient(180deg,#644722,#35230e);
  color:#ffebb8;font:700 12.5px 'Alegreya Sans',sans-serif;cursor:pointer;
}
#pmWin form button:hover{filter:brightness(1.15)}
.pm-btn-s{
  background:linear-gradient(180deg,#224d4a,#132e2c)!important;border-color:#4fa89f!important;color:#dffef9!important;
}
`;
  document.head.appendChild(st);
}

function pmKey(uid,name){
  return uid?String(uid):('n:'+String(name||'').trim().toLocaleLowerCase('tr'));
}

function pmThread(uid,name){
  const k=pmKey(uid,name);
  let th=PM.threads.get(k);
  if(!th&&uid&&name){
    // Eğer daha önce isimle açılmış bir başlık varsa uid'ye birleştir
    const nk=pmKey('',name);
    if(PM.threads.has(nk)){
      th=PM.threads.get(nk);
      PM.threads.delete(nk);
      th.uid=uid;
      PM.threads.set(k,th);
    }
  }
  if(!th){
    th={key:k,uid:uid||'',name:String(name||'Oyuncu').slice(0,20),msgs:[],unread:0};
    PM.threads.set(k,th);
  }else{
    if(uid&&!th.uid)th.uid=uid;
    if(name&&name!=='Oyuncu')th.name=String(name).slice(0,20);
  }
  return th;
}

function pmEnsureUI(){
  pmStyle();
  if(!PM.dock){
    const d=document.createElement('div');d.id='pmDock';document.body.appendChild(d);PM.dock=d;
    d.addEventListener('click',e=>{
      const b=e.target.closest('[data-pmopen]');if(!b)return;
      const th=PM.threads.get(b.dataset.pmopen);
      if(th)pmOpen(th.uid,th.name);
    });
  }
  if(!PM.el){
    const w=document.createElement('div');w.id='pmWin';
    w.innerHTML=`
      <div class="pm-hd"><b id="pmTitle">✉ Özel Mesaj</b><div class="pm-acts"><button type="button" data-pmmin title="Küçült">—</button><button type="button" data-pmclose title="Kapat">✕</button></div></div>
      <div class="pm-tabs" id="pmTabs"></div>
      <div class="pm-body" id="pmBody"></div>
      <form id="pmForm"><input id="pmIn" maxlength="190" placeholder="Özel mesaj yaz..." autocomplete="off"><button type="submit">Gönder</button></form>
    `;
    document.body.appendChild(w);
    PM.el=w;

    // Sürükleme
    const hd=w.querySelector('.pm-hd');
    hd.addEventListener('pointerdown',e=>{
      if(e.target.closest('button'))return;
      const r=w.getBoundingClientRect(),ox=e.clientX-r.left,oy=e.clientY-r.top;
      w.style.right='auto';w.style.bottom='auto';w.style.left=r.left+'px';w.style.top=r.top+'px';
      const mv=ev=>{
        w.style.left=Math.max(4,Math.min(innerWidth-140,ev.clientX-ox))+'px';
        w.style.top=Math.max(4,Math.min(innerHeight-80,ev.clientY-oy))+'px';
      };
      const up=()=>{removeEventListener('pointermove',mv);removeEventListener('pointerup',up);};
      addEventListener('pointermove',mv);addEventListener('pointerup',up);
    });

    w.addEventListener('click',e=>{
      if(e.target.closest('[data-pmmin]')){PM.open=false;w.classList.remove('on');pmRenderDock();return;}
      if(e.target.closest('[data-pmclose]')){
        if(PM.active)PM.threads.delete(PM.active);
        const next=[...PM.threads.keys()][0]||null;
        PM.active=next;
        if(!next){PM.open=false;w.classList.remove('on');}
        pmRender();return;
      }
      const tb=e.target.closest('[data-pmtab]');
      if(tb){PM.active=tb.dataset.pmtab;const th=PM.threads.get(PM.active);if(th)th.unread=0;pmRender();return;}
    });

    w.querySelector('#pmForm').addEventListener('submit',e=>{
      e.preventDefault();
      const inp=w.querySelector('#pmIn');
      const txt=(inp.value||'').trim();
      if(!txt||!PM.active)return;
      const th=PM.threads.get(PM.active);if(!th)return;
      inp.value='';
      pmSend(th.uid,th.name,txt);
    });
    w.querySelector('#pmIn').addEventListener('keydown',e=>{
      e.stopPropagation();
      if(e.key==='Escape'){PM.open=false;w.classList.remove('on');pmRenderDock();}
    });
  }
}

function pmFmtTime(ts){
  try{return new Date(ts||Date.now()).toLocaleTimeString('tr-TR',{hour:'2-digit',minute:'2-digit'});}catch(_){return '';}
}

function pmRenderDock(){
  pmEnsureUI();
  if(!PM.dock)return;
  let h='';
  for(const [k,th] of PM.threads){
    if(PM.open&&PM.active===k)continue;
    h+=`<button type="button" class="pm-pill${th.unread?' unr':''}" data-pmopen="${esc(k)}"><span>✉ ${esc(th.name)}</span>${th.unread?`<span class="cnt">${th.unread}</span>`:''}</button>`;
  }
  PM.dock.innerHTML=h;
}

function pmRender(){
  pmEnsureUI();
  pmRenderDock();
  if(!PM.open||!PM.active)return;
  const th=PM.threads.get(PM.active);
  if(!th){PM.open=false;PM.el.classList.remove('on');return;}
  th.unread=0;
  PM.el.classList.add('on');
  PM.el.querySelector('#pmTitle').textContent=`✉ ${th.name}`;
  const tabsEl=PM.el.querySelector('#pmTabs');
  if(PM.threads.size>1){
    tabsEl.style.display='flex';
    tabsEl.innerHTML=[...PM.threads.entries()].map(([k,x])=>`<button type="button" class="pm-tab${k===PM.active?' on':''}" data-pmtab="${esc(k)}">${esc(x.name)}${x.unread?`<span class="u">${x.unread}</span>`:''}</button>`).join('');
  }else{
    tabsEl.style.display='none';
  }
  const body=PM.el.querySelector('#pmBody');
  if(!th.msgs.length){
    body.innerHTML=`<div class="pm-m sys">${esc(th.name)} ile özel sohbet başlatıldı.</div>`;
  }else{
    body.innerHTML=th.msgs.map(m=>m.sys
      ?`<div class="pm-m sys">${esc(m.text)}</div>`
      :`<div class="pm-m ${m.me?'me':'th'}">${esc(m.text)}<small>${pmFmtTime(m.ts)}</small></div>`
    ).join('');
    body.scrollTop=body.scrollHeight;
  }
}

function pmOpen(uid,name){
  if(typeof P==='undefined'||!P)return;
  const th=pmThread(uid,name);
  PM.active=th.key;
  th.unread=0;
  PM.open=true;
  pmRender();
  setTimeout(()=>{const i=PM.el&&PM.el.querySelector('#pmIn');if(i)i.focus();},20);
}
window.pmOpen=pmOpen;

function pmSend(toUid,toName,text){
  const clean=String(text||'').trim().slice(0,200);
  if(!clean||typeof P==='undefined'||!P)return;
  const th=pmThread(toUid,toName);
  if(typeof NET==='undefined'||!NET.ready){
    th.msgs.push({sys:1,text:'Sunucuya bağlı değilsin; özel mesaj gönderilemedi.'});
    pmRender();
    return;
  }
  NET.send({t:'pm',toUid:th.uid||'',toName:th.name||'',fromName:P.name||'Oyuncu',text:clean});
}
window.pmSend=pmSend;

// Sunucudan gelen özel mesaj yanıtlarını dinle (NET.hooks üzerinden — TDZ güvenli geç bağlama)
function pmBindNet(){
  try{
    if(typeof NET==='undefined'||!NET)return false;
    NET.hooks=NET.hooks||[];
    if(NET.hooks._pm126)return true;
    NET.hooks._pm126=1;
    NET.hooks.push(m=>{
      if(!m||typeof m!=='object')return false;
      if(m.t==='pmIn'){
        const th=pmThread(m.fromUid,m.fromName);
        th.msgs.push({me:false,text:m.text,ts:m.ts||Date.now()});
        if(th.msgs.length>80)th.msgs.shift();
        if(!(PM.open&&PM.active===th.key))th.unread=(th.unread||0)+1;
        try{AU.play('quest',{v:.55});}catch(_){}
        if(typeof log==='function')log(`[Özel ← ${th.name}]: ${m.text}`,'gold');
        pmRender();
        return true;
      }
      if(m.t==='pmOk'){
        const th=pmThread(m.toUid,m.toName);
        if(PM.active&&PM.active!==th.key&&!PM.threads.has(PM.active))PM.active=th.key;
        th.msgs.push({me:true,text:m.text,ts:m.ts||Date.now()});
        if(th.msgs.length>80)th.msgs.shift();
        if(typeof log==='function')log(`[Özel → ${th.name}]: ${m.text}`,'sys');
        pmRender();
        return true;
      }
      if(m.t==='pmNo'){
        const th=pmThread(m.toUid,m.toName);
        th.msgs.push({sys:1,text:`${th.name} şu an çevrimdışı.`});
        if(typeof log==='function')log(`${th.name} şu an çevrimdışı.`,'bad');
        try{AU.play('err',{v:.4});}catch(_){}
        pmRender();
        return true;
      }
      return false;
    });
    return true;
  }catch(_){return false;}
}
setTimeout(()=>{
  if(!pmBindNet()){
    const _t=setInterval(()=>{if(pmBindNet())clearInterval(_t);},400);
  }
},120);

// 1) Sosyal Paneli (Oyuncular, Arkadaşlar, Klan) Satırlarına "✉ Mesaj" Düğmesi Ekle
if(typeof socRow==='function'&&!socRow._pm126){
  const _sr=socRow;
  socRow=function(uid,p,o,acts){
    let extra=acts||'';
    try{
      if(uid&&typeof SOC!=='undefined'&&uid!==SOC.uid&&o){
        const nm=cleanName((o&&o.n)||(p&&p.n),14)||'Oyuncu';
        extra=`<button type="button" class="btn pm-btn-s" data-pmuid="${esc(uid)}" data-pmname="${esc(nm)}" title="Özel Mesaj Gönder">✉ Mesaj</button>`+extra;
      }
    }catch(_){}
    return _sr.call(this,uid,p,o,extra);
  };
  socRow._pm126=1;
}

// 2) Sohbet Kutusundan "/w <OyuncuAdı> <mesaj>" ve "/pm <OyuncuAdı> <mesaj>" Desteği
if(typeof sendChat==='function'&&!sendChat._pm126){
  const _sc=sendChat;
  sendChat=async function(text,ch){
    const raw=String(text||'').trim();
    const m=raw.match(/^\/(?:w|pm|f|fisilti)\s+(\S+)\s+(.+)$/i);
    if(m){
      const targetName=m[1],msg=m[2].trim();
      let uid='';
      if(typeof SOC!=='undefined'&&SOC.others){
        for(const o of SOC.others.values()){
          if(o&&o.n&&o.n.toLocaleLowerCase('tr')===targetName.toLocaleLowerCase('tr')){uid=o.u||'';break;}
        }
      }
      pmOpen(uid,targetName);
      pmSend(uid,targetName,msg);
      return;
    }
    return _sc.apply(this,arguments);
  };
  sendChat._pm126=1;
}

// 3) Global Tıklama: [data-pmuid] -> Özel Mesaj Penceresini Aç
document.addEventListener('click',e=>{
  const b=e.target&&e.target.closest&&e.target.closest('[data-pmuid]');
  if(!b)return;
  e.stopPropagation();
  pmOpen(b.dataset.pmuid,b.dataset.pmname||'Oyuncu');
},true);

})();
