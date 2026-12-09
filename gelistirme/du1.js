// ================= DU1 v10.19: düello =================
// Aynı kanaldaki bir oyuncuya düello isteği gönderilir (⚔ düğmesi ya da yakındaki oyuncu listesi). Kabul edilince iki oyuncunun
// ortasında ışıklı bir düello alanı çizilir, 3-2-1 geri sayım başlar ve her iki tarafın canı dolar.
// Rakip, oyunun kendi dövüş sistemine görünmez bir "vekil" hedef olarak eklenir: normal vuruşlar ve bütün beceriler ona işler,
// verilen hasar rakibe iletilir; rakip kendi canından düşer ve kalan canını geri bildirir. Canı biten (1'e inen), alandan çıkan
// ya da 3 dakika dolduğunda düello biter; kimse ölmez, can düello öncesine döner. Kazanma/kaybetme sayıları tutulur.
const duPlay=n=>{try{AU.play(n);}catch(e){}};
const DU={st:null,inv:null,reg:null,wins:0,loss:0};
const duMe=()=>SOC.myPeer||(typeof NET!=='undefined'?NET.peer:null);
function duSend(d){const r=typeof CR==='function'?CR():null;if(!r)return Promise.reject(new Error('oda yok'));return r.emit('duel',d);}
function duNear(){if(typeof SOC==='undefined'||!P)return [];return [...SOC.others.values()].filter(o=>o.show!==false&&!o.d&&Math.hypot(o.x-P.x,o.y-P.y)<26*T).sort((a,b)=>Math.hypot(a.x-P.x,a.y-P.y)-Math.hypot(b.x-P.x,b.y-P.y));}
function duAsk(peer){const o=SOC.others.get(peer);if(!o)return;if(DU.st){log('Zaten bir düellodasın.','bad');return;}if(P.dead)return;
  duSend({t:'req',to:peer,n:P.name,l:P.lvl,c:P.cls}).then(()=>{log(`${o.n} adlı oyuncuya düello isteği gönderildi.`,'sys');DU.ask={peer,t:performance.now()};}).catch(()=>log('Düello isteği gönderilemedi (kanala bağlı değilsin).','bad'));duPanel(false);}
function duIn(m){const d=m&&m.data;if(!d||m.isMe||!P)return;if(d.to&&d.to!==duMe())return;const peer=m.peer;
  if(d.t==='req'){if(DU.st||P.dead||state!=='play'){duSend({t:'no',to:peer,why:'busy'}).catch(()=>{});return;}DU.inv={peer,n:cleanName(d.n,14)||'Oyuncu',l:d.l|0,c:d.c,t:performance.now()};duInvUI();duPlay('quest');}
  else if(d.t==='no'){log('Düello isteğin reddedildi.','bad');DU.ask=null;}
  else if(d.t==='acc'&&DU.ask&&DU.ask.peer===peer){DU.ask=null;const cx=(P.x+(+d.x||P.x))/2,cy=(P.y+(+d.y||P.y))/2;duSend({t:'go',to:peer,hp:S.maxHp,def:S.def|0,l:P.lvl,cx,cy}).catch(()=>{});duStart(peer,d,cx,cy);}
  else if(d.t==='go'&&DU.wait===peer){DU.wait=null;duStart(peer,d,+d.cx,+d.cy);}
  else if(!DU.st||DU.st.peer!==peer)return;
  else if(d.t==='hit'){const dmg=Math.max(1,Math.round((+d.d||0)*.55));if(!DU.st.live)return;P.hp=Math.max(1,P.hp-dmg);P.hurtF=.15;ftext(P.x,P.y-62,dmg,d.c?'#ffb43a':'#ff6a5a',d.c?22:16,{force:1});sfxAt(d.c?'crit':'hit',P.x,P.y,{v:.8});
    duSend({t:'hp',to:peer,hp:Math.round(P.hp),max:Math.round(S.maxHp)}).catch(()=>{});if(P.hp<=1)duEnd(false,'Canın tükendi.');}
  else if(d.t==='hp'){const q=DU.st.proxy;q.maxHp=Math.max(1,+d.max||q.maxHp);q.hp=clamp(+d.hp||1,1,q.maxHp);}
  else if(d.t==='end'){duEnd(!!d.youWin,d.why||'',true);}}
function duAccept(yes){const v=DU.inv;DU.inv=null;duInvUI();if(!v)return;if(!yes){duSend({t:'no',to:v.peer}).catch(()=>{});return;}
  DU.wait=v.peer;duSend({t:'acc',to:v.peer,hp:S.maxHp,def:S.def|0,l:P.lvl,x:Math.round(P.x),y:Math.round(P.y)}).catch(()=>log('Yanıt gönderilemedi.','bad'));setTimeout(()=>{if(DU.wait===v.peer){DU.wait=null;log('Düello başlatılamadı.','bad');}},8000);}
function duStart(peer,d,cx,cy){const o=SOC.others.get(peer);if(!o)return;const q=mkMob('wolf',o.x,o.y,{temp:1});
  Object.assign(q,{duel:peer,d:Object.assign({},MD.wolf,{n:o.n,kind:'hum'}),lvl:clamp(d.l|0,1,99),def:clamp(d.def|0,0,9999),maxHp:Math.max(50,+d.hp||1000),boss:true,elite:false,aggro:false,exp:0,temp:1,spd:0,atk:[0,0],size:18,spawnT:0});q.hp=q.maxHp;
  mobs.push(q);DU.st={peer,proxy:q,cx,cy,r:9*T,t0:performance.now(),live:false,hp0:P.hp,n:o.n};P.hp=S.maxHp;duRing(true);
  let k=3;const tick=()=>{if(!DU.st)return;if(k>0){duBig(String(k),'#ffe08a');duPlay('tick');k--;setTimeout(tick,1000);}else{duBig('BAŞLA!','#ff7a5a');duPlay('gong');DU.st.live=true;P.target=q;}};tick();
  log(`${o.n} ile düello başladı! Alanın dışına çıkma.`,'gold');}
function duEnd(win,why,remote){const s=DU.st;if(!s)return;DU.st=null;const i=mobs.indexOf(s.proxy);if(i>=0)mobs.splice(i,1);if(P.target===s.proxy)P.target=null;duRing(false);
  if(!remote)duSend({t:'end',to:s.peer,youWin:!win,why}).catch(()=>{});P.hp=Math.max(P.hp,s.hp0,1);if(win)DU.wins++;else if(win===false)DU.loss++;
  duBig(win?'ZAFER':win===false?'YENİLGİ':'BERABERE',win?'#ffd56b':'#ff6a5a',win?(s.n+' yenildi'):(why||s.n+' kazandı'));log(win?`Düelloyu kazandın! (${DU.wins}G/${DU.loss}M)`:`Düelloyu kaybettin. ${why||''}`,win?'gold':'bad');duPlay(win?'level':'err');refreshUI&&refreshUI();}
{const hm=hurtMob;hurtMob=function(m,d,crit,pen,o){if(m&&m.duel){if(!DU.st||!DU.st.live||m!==DU.st.proxy)return;const keep=m.hp;hm(m,d,crit,pen,Object.assign({},o||{},{kb:0}));m.hp=Math.max(1,keep);m.dead=false;
    duSend({t:'hit',to:m.duel,d:Math.round(d),c:crit?1:0}).catch(()=>{});return;}return hm(m,d,crit,pen,o);};}
{const km=killMob;killMob=function(m){if(m&&m.duel){m.dead=false;m.hp=Math.max(1,m.hp);return;}return km(m);};}
{const um=updateMobs;updateMobs=function(dt){const px=mobs.filter(m=>m.duel);if(px.length)for(const q of px)mobs.splice(mobs.indexOf(q),1);try{um(dt);}finally{for(const q of px){mobs.push(q);const o=SOC.others.get(q.duel);if(o){q.x=o.x;q.y=o.y;q.face=o.f||0;}}}};}
// alan + kontroller
function duRing(on){if(!on){if(DU.ring){SC.remove(DU.ring);DU.ring=null;}return;}const s=DU.st,g=new THREE.Group(),x=s.cx/T,y=s.cy/T;g.position.set(x,hAt(x,y)+.05,y);
  const m=new THREE.Mesh(new THREE.RingGeometry(s.r/T-.25,s.r/T,72),new THREE.MeshBasicMaterial({color:0xff5a3a,transparent:true,opacity:.65,side:THREE.DoubleSide,depthWrite:false,blending:THREE.AdditiveBlending}));m.rotation.x=-Math.PI/2;g.add(m);
  const w=new THREE.Mesh(new THREE.CylinderGeometry(s.r/T,s.r/T,2.2,72,1,true),new THREE.ShaderMaterial({transparent:true,depthWrite:false,side:THREE.DoubleSide,blending:THREE.AdditiveBlending,uniforms:{uT:{value:0}},
    vertexShader:'varying vec2 vU;void main(){vU=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',fragmentShader:'uniform float uT;varying vec2 vU;void main(){float a=(1.-vU.y)*(.35+.15*sin(vU.x*80.+uT*3.));gl_FragColor=vec4(vec3(1.,.4,.2)*a,1.);}'}));w.position.y=1.1;g.add(w);DU.ring=g;SC.add(g);}
setInterval(()=>{try{if(!P||state!=='play')return;const r=typeof CR==='function'?CR():null;if(r&&DU.reg!==r){DU.reg=r;r.on('duel',duIn,()=>{});}
  duBtn();if(DU.inv&&performance.now()-DU.inv.t>20000){duSend({t:'no',to:DU.inv.peer}).catch(()=>{});DU.inv=null;duInvUI();}
  const s=DU.st;if(s){if(DU.ring)DU.ring.children[1].material.uniforms.uT.value=performance.now()/1000;if(!SOC.others.get(s.peer)){duEnd(null,'Rakip ayrıldı.');return;}
    if(s.live&&Math.hypot(P.x-s.cx,P.y-s.cy)>s.r+T*.5){duEnd(false,'Alanın dışına çıktın.');return;}if(performance.now()-s.t0>183000)duEnd(null,'Süre doldu.');if(P.dead)duEnd(false,'');}}catch(e){}},250);
function duBig(t,c,sub){let el=document.getElementById('duBig');if(!el){el=document.createElement('div');el.id='duBig';document.body.appendChild(el);const st=document.createElement('style');st.textContent=`
  #duBig{position:fixed;left:50%;top:34%;transform:translate(-50%,-50%) scale(.6);opacity:0;z-index:44;pointer-events:none;text-align:center;transition:opacity .25s,transform .35s cubic-bezier(.2,1.6,.4,1)}
  #duBig.on{opacity:1;transform:translate(-50%,-50%) scale(1)}#duBig b{display:block;font:700 86px/1 'Cinzel Decorative',Cinzel,serif;letter-spacing:.06em;-webkit-text-stroke:2px #1a0a04;filter:drop-shadow(0 6px 18px #000) drop-shadow(0 0 26px var(--c))}
  #duBig small{display:block;margin-top:8px;font:700 16px 'Alegreya Sans SC',sans-serif;letter-spacing:.2em;color:#f0e2c0;text-shadow:0 2px 6px #000}
  #duBtn{position:fixed;right:182px;top:52px;z-index:19;width:40px;height:40px;border-radius:12px;border:1px solid #d8b26a66;background:linear-gradient(180deg,#2a1a10ee,#120b07ee);color:#ffe08a;font-size:19px;cursor:pointer;box-shadow:0 6px 16px #000a}
  #duBtn:hover{border-color:#ffd56b;box-shadow:0 0 14px #ffd56b55}body:not(.inplay) #duBtn,body:not(.inplay) #duP,body:not(.inplay) #duInv{display:none}
  #duP,#duInv{position:fixed;right:182px;top:100px;z-index:30;width:270px;padding:12px;border-radius:14px;background:linear-gradient(180deg,#1d1610f4,#0d0a07f6);border:1px solid #d8b26a66;color:#ecdcb8;font:500 13px 'Alegreya Sans',sans-serif;box-shadow:0 18px 40px #000c}
  #duP[hidden],#duInv[hidden]{display:none}#duP h5,#duInv h5{margin:0 0 8px;font:700 14px Cinzel,serif;letter-spacing:.12em;color:#e8c063}#duP .r{display:flex;align-items:center;gap:8px;padding:7px 8px;border-radius:9px;background:#ffffff08;margin-top:5px}
  #duP .r b{flex:1}#duP button,#duInv button{cursor:pointer;border:0;border-radius:9px;padding:6px 12px;font:700 12px 'Alegreya Sans SC',sans-serif;letter-spacing:.06em;color:#1a0e04;background:linear-gradient(180deg,#ffe9a8,#e0a83a)}
  #duInv{top:120px;right:50%;transform:translateX(50%);width:330px;text-align:center;border-color:#ff7a5a;box-shadow:0 0 30px #ff5a3a55,0 18px 40px #000c}#duInv .n{font:700 22px 'Cinzel Decorative',Cinzel,serif;color:#ffd56b;margin:6px 0}#duInv .no{background:#ffffff18;color:#ecdcb8;margin-left:8px}`;document.head.appendChild(st);}
  el.style.setProperty('--c',c);el.innerHTML=`<b style="color:${c}">${t}</b>${sub?`<small>${sub}</small>`:''}`;el.classList.add('on');clearTimeout(DU.bt);DU.bt=setTimeout(()=>el.classList.remove('on'),sub?3200:800);}
function duBtn(){if(document.getElementById('duBtn'))return;duBig('','#fff');document.getElementById('duBig').classList.remove('on');const b=document.createElement('button');b.id='duBtn';b.title='Düello (yakındaki oyuncular)';b.textContent='⚔';document.body.appendChild(b);b.onclick=()=>duPanel();}
function duPanel(show){let el=document.getElementById('duP');if(!el){el=document.createElement('div');el.id='duP';el.hidden=true;document.body.appendChild(el);el.addEventListener('click',e=>{const t=e.target.closest('[data-du]');if(!t)return;if(t.dataset.du==='x')el.hidden=true;else duAsk(t.dataset.du);});}
  el.hidden=show==null?!el.hidden:!show;if(el.hidden)return;const L=duNear();
  el.innerHTML=`<h5>⚔ DÜELLO</h5><div style="color:#a8977a;font-size:12px">Galibiyet ${DU.wins} · Mağlubiyet ${DU.loss}${DU.st?' · Şu an düellodasın':''}</div>
    ${L.length?L.slice(0,8).map(o=>`<div class="r"><b>${o.n}</b><span style="color:#cbb88c">Sv.${o.l}</span><button data-du="${o.peer}" ${DU.st?'disabled':''}>Davet et</button></div>`).join(''):'<div class="r" style="color:#a8977a">Yakında oyuncu yok. Düello için aynı kanalda ve yakın olmalısınız.</div>'}
    <div style="text-align:right;margin-top:8px"><button data-du="x" style="background:#ffffff18;color:#ecdcb8">Kapat</button></div>`;}
function duInvUI(){let el=document.getElementById('duInv');const v=DU.inv;if(!v){if(el)el.hidden=true;return;}if(!el){el=document.createElement('div');el.id='duInv';document.body.appendChild(el);el.addEventListener('click',e=>{const t=e.target.closest('[data-da]');if(t)duAccept(t.dataset.da==='y');});}
  el.hidden=false;el.innerHTML=`<h5>DÜELLO DAVETİ</h5><div class="n">${v.n}</div><div style="color:#cbb88c">Sv. ${v.l} ${CLS[v.c]?CLS[v.c].n:''} seni düelloya çağırıyor!</div><div style="margin-top:12px"><button data-da="y">Kabul et</button><button class="no" data-da="n">Reddet</button></div>`;}
