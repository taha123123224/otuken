// ================= YD1 v10.24: yoldaşlar =================
// Yoldaş Mühürleri: Ruh Tilkisi, Bozkurt Yavrusu, Ruh Kurdu Yavrusu, Ak Geyik Yavrusu, Kaplan Yavrusu, Aslan Yavrusu.
// Her yoldaş gerçek iskeletli modelinden (binek modellerinin küçük hâli) kurulur, yürür/koşar, ganimeti toplar ve kendi
// pasif gücünü verir. Birden fazla yoldaşın olabilir; çantadaki mührü kullanınca o yoldaş çağrılır. Simgeleri modelin kendisinden çizilir.
const YD={tilki:{n:'Ruh Tilkisi',m:null,s:1,b:{dropB:.05},bt:'Düşme şansı +%5',c:'#9fe8ff',d:'Ganimetleri senin için toplayan ruh tilkisi.'},
  kurt:{n:'Bozkurt Yavrusu',m:'bozkurt',s:.42,b:{atk:.05},bt:'Saldırı +%5',c:'#c8c8cc',d:'Sadık bozkurt yavrusu; yanında dövüşür gibi koşar.'},
  ruhkurt:{n:'Gök Kurdu Yavrusu',m:'ruhkurt',s:.42,b:{mspd:6},bt:'Hareket hızı +%6',c:'#7fd8ff',d:'Tengri\'nin gök kurdunun yavrusu; ayak izlerinde ışık bırakır.'},
  geyik:{n:'Ak Geyik Yavrusu',m:'akgeyik',s:.45,b:{expB:.08},bt:'Tecrübe +%8',c:'#fff2c0',d:'Efsanelerdeki ak geyiğin yavrusu; yolunu aydınlatır.'},
  kaplan:{n:'Kaplan Yavrusu',m:'kaplan',s:.4,b:{crit:3},bt:'Kritik vuruş +3',c:'#ffa040',d:'Çizgili, oyuncu bir kaplan yavrusu.'},
  aslan:{n:'Aslan Yavrusu',m:'aslan',s:.4,b:{hpP:.06},bt:'Maks. HP +%6',c:'#ffd070',d:'Altın postlu aslan yavrusu; korkusuz ve güçlü.'}};
for(const k in YD){const y=YD[k];const id=k==='tilki'?'x_pet':'x_pet_'+k;if(k==='tilki'){Object.assign(ITEMS.x_pet,{name:'Yoldaş Mührü: Ruh Tilkisi',petK:'tilki',d:y.d+' Pasif: '+y.bt+'. Ganimet toplar.'});}
  else defItem(id,{name:'Yoldaş Mührü: '+y.n,type:'pet',petK:k,stack:1,price:30000,d:y.d+' Pasif: '+y.bt+'. Ganimet toplar.'});y.item=id;}
// market (Binek & Yoldaş) ve patron ganimetleri
try{const hot={kaplan:1};[['kurt',89],['ruhkurt',129],['geyik',119],['kaplan',149],['aslan',159]].forEach(([k,tl])=>{if(!MK.find(m=>m.id==='m_pet_'+k))MK.push({id:'m_pet_'+k,c:'binek',n:YD[k].n,tl,items:[[YD[k].item,1]],d:YD[k].d+' Pasif: '+YD[k].bt+'.',hot:hot[k]?1:0});});
  const m0=MK.find(m=>m.id==='m_pet');if(m0){m0.n='Ruh Tilkisi';m0.d=YD.tilki.d+' Pasif: '+YD.tilki.bt+'.';}}catch(e){}
try{if(typeof WORLD_EXTRA!=='undefined'){WORLD_EXTRA.push(['x_pet_kurt',.0008,15,99],['x_pet_geyik',.0005,25,99],['x_pet_ruhkurt',.0004,40,99]);}}catch(e){}
// model
function ydBuild(k){const Y=YD[k]||YD.tilki;if(!Y.m||typeof ANI==='undefined'||!ANI.ready)return buildPet();let R=null;try{R=buildMount(Y.m);}catch(e){}if(!R)return buildPet();
  const G=new THREE.Group();G.add(R.root);G.scale.setScalar(Y.s);const R0=R;R=Object.assign({},R0,{root:G,_inner:R0.root});R.ydK=k;if(R.saddle)R.saddle.visible=false;R.root.traverse(o=>{if(o.isGroup&&o!==R.root&&Math.abs(o.position.y-1.36)<.05&&o.parent===R.body)o.visible=false;});
  const gs=glowSprite(Y.c,1.3,R.root,.22);gs.position.y=.5/Y.s;R.ydAnim=st=>{R0.A=R0.A||{};const r=animHorse(R0,st);R0.root.rotation.y=0;G.rotation.y=-st.face;return r;};return R;}
// çizim (oyuncunun yoldaşı)
function ydDraw(){const k=P.petK||'tilki';const PR=useModel(PET,'pet:'+k+'#'+(typeof BN!=='undefined'?BN.v:0)+(ANI.ready?'a':''),()=>ydBuild(k));place3(PR,PET.x,PET.y);
  if(PR.ydK){const mv=Math.hypot(PET.x-(PET._px||PET.x),PET.y-(PET._py||PET.y))>.3;PET._walk=(PET._walk||0)+(mv?FRAMEDT*9:0);try{PR.ydAnim({face:PET.face,walk:PET._walk,moving:mv});}catch(e){}}else animPet(PR,{face:PET.face});
  PET._px=PET.x;PET._py=PET.y;}
// çizim (diğer çevrimiçi oyuncuların yoldaşları)
function ydDrawOther(o){if(!o||!o.pet||o.d||typeof OPET==='undefined')return;const k=(o.pk&&YD[o.pk])?o.pk:'tilki';
  let pk=OPET.get(o);if(!pk){pk={};OPET.set(o,pk);}
  const PR=useModel(pk,'pet:'+k+'#'+(typeof BN!=='undefined'?BN.v:0)+(ANI.ready?'a':''),()=>ydBuild(k));
  const px=o.px!=null?o.px:o.x-30,py=o.py!=null?o.py:o.y;place3(PR,px,py);
  if(PR.ydK){try{PR.ydAnim({face:o.pface!=null?o.pface:(o.f||0),walk:o.pwalk||0,moving:!!o.pmv});}catch(e){}}else animPet(PR,{face:o.pface!=null?o.pface:(o.f||0)});}
// yön: hareket yönüne döner
{const up=updatePet;updatePet=function(dt){const x0=PET.x,y0=PET.y;up(dt);const dx=PET.x-x0,dy=PET.y-y0;if(Math.hypot(dx,dy)>.4)PET.face=Math.atan2(dy,dx);};}
// pasif güçler
{const c0=calc;calc=function(){c0();try{if(!P||!P.pet||!S)return;const b=(YD[P.petK||'tilki']||YD.tilki).b;
  if(b.dropB)S.dropB=(S.dropB||0)+b.dropB;if(b.expB)S.expB=(S.expB||0)+b.expB;if(b.atk){S.atkMin=Math.round(S.atkMin*(1+b.atk));S.atkMax=Math.round(S.atkMax*(1+b.atk));S.matk=Math.round(S.matk*(1+b.atk));}
  if(b.mspd)S.mspd+=b.mspd/100;if(b.crit)S.crit=Math.min(70,S.crit+b.crit);if(b.hpP){S.maxHp=Math.round(S.maxHp*(1+b.hpP));}}catch(e){}};}
// mühür kullanımı: yoldaşı çağırır / değiştirir
{const ia=invAction;invAction=function(a){try{if(a==='use'){const it=getRef(sel),d=it&&ITEMS[it.id];if(d&&d.type==='pet'){const k=d.petK||'tilki';P.pets=P.pets||[];
      if(!P.pets.includes(k))P.pets.push(k);
      takeItem(it.id,1);sel=null;
      P.pet=true;P.petK=k;PET.x=P.x-30;PET.y=P.y;calc();toast(YD[k].n+' seninle',YD[k].bt+' · ganimetleri toplar');AU.play('heal');lastPres='';if(typeof socPushPresNow==='function')socPushPresNow();try{save();}catch(e){}try{renderInv();}catch(e){}return;}}}catch(e){console.warn('yd',e);}return ia(a);};}
// Market: yoldaş satın alınınca hemen açılır ve çağrılır; sahip olunan yoldaşlar "Çağır / Aktif" gösterir
{const pb=ptBuy;ptBuy=function(id){const m=MK.find(x=>x.id===id);
  if(!m||!(id==='m_pet'||id.startsWith('m_pet_'))||!P)return pb.apply(this,arguments);
  const k=id==='m_pet'?'tilki':id.slice(6);if(!YD[k])return pb.apply(this,arguments);
  P.pets=P.pets||[];if(P.pet&&!P.pets.includes(P.petK||'tilki'))P.pets.push(P.petK||'tilki');
  if(P.pets.includes(k)){ydSwitch(k);if(typeof ptClose==='function')ptClose();return;}
  if(ptTL()<m.tl){ptToast('Yetersiz Ötüken TL');return;}
  ptModal(`<h3>${m.n}</h3><p>${m.d}</p><p><b style="color:#ffe08a">${tlFmt(m.tl)} TL</b> harcanacak. Kalan: ${tlFmt(ptTL()-m.tl)} TL</p>
    <div class="row"><button class="pbtn ghost" data-close>Vazgeç</button><button class="pbtn" id="ptOk">Satın Al ve Çağır</button></div>`);
  document.getElementById('ptOk').onclick=()=>{document.getElementById('ptModal').classList.remove('on');
    if(P.pets.includes(k))return;
    P.tl-=m.tl;P.tlLog=(P.tlLog||[]).concat([[Date.now(),-m.tl,m.id]]).slice(-50);
    P.pets.push(k);P.pet=true;P.petK=k;PET.x=P.x-30;PET.y=P.y;calc();
    try{AU.play('heal');}catch(e){}
    ptToast(YD[k].n+' alındı ve çağrıldı! ('+YD[k].bt+')');
    log(`${YD[k].n} yoldaşın oldu! B veya Y tuşuyla yoldaş değiştirebilirsin.`,'gold');
    lastPres='';if(typeof socPushPresNow==='function')socPushPresNow();
    try{save();ptRender();ptBtns();if(typeof refreshUI==='function')refreshUI();}catch(e){}};};}
// yoldaş değiştirme: karakter penceresinde küçük liste (sahip olunanlar)
function ydSwitch(k){if(!P.pets||!P.pets.includes(k))return;P.petK=k;P.pet=true;calc();toast(YD[k].n+' çağrıldı',YD[k].bt);lastPres='';if(typeof socPushPresNow==='function')socPushPresNow();try{save();}catch(e){}}
addEventListener('keydown',e=>{if(e.code!=='KeyY'||!P||state!=='play'||(e.target&&/INPUT|TEXTAREA/.test(e.target.tagName)))return;const L=P.pets&&P.pets.length?P.pets:(P.pet?['tilki']:[]);if(L.length<2)return;
  const i=L.indexOf(P.petK||'tilki');ydSwitch(L[(i+1)%L.length]);});
// eski kayıtlar: yoldaşı olan herkes Ruh Tilkisi'ne sahip
{const t=setInterval(()=>{if(typeof P!=='undefined'&&P&&state==='play'){if(P.pet){P.pets=P.pets||[];if(!P.pets.includes(P.petK||'tilki'))P.pets.push(P.petK||'tilki');}clearInterval(t);}},1500);}
// ---- simgeler: yoldaş ve binek mühürleri için modelin kendisinden çizilen portre
const YDI={c:new Map(),busy:new Set()};
function ydPortrait(key,build){if(YDI.c.has(key))return YDI.c.get(key);if(YDI.busy.has(key)||typeof mk3Renderer!=='function')return null;YDI.busy.add(key);
  setTimeout(()=>{try{const R=build();if(!R||!R.root){YDI.busy.delete(key);return;}const r=mk3Renderer(),sc=MK3.sc,cam=MK3.cam;const o=R.root;o.position.set(0,0,0);o.rotation.set(0,-.5,0);o.scale.setScalar(1);sc.add(o);o.updateMatrixWorld(true);
      const bx=new THREE.Box3().setFromObject(o),c=bx.getCenter(new THREE.Vector3()),s=bx.getSize(new THREE.Vector3());const d=Math.max(s.x,s.y*1.6,s.z)*1.9;
      cam.position.set(c.x+d*.55,c.y+d*.22,c.z+d*.8);cam.lookAt(c.x,c.y,c.z);r.render(sc,cam);sc.remove(o);
      const cv=document.createElement('canvas');cv.width=cv.height=192;cv.getContext('2d').drawImage(r.domElement,105,0,270,270,-8,-8,208,208);YDI.c.set(key,cv);YDI.busy.delete(key);
      for(const [k2] of [...iconCache])if(k2.startsWith(key+'|'))iconCache.delete(k2);
      try{if(typeof refreshUI==='function'&&P)refreshUI();const stEl=document.getElementById('mtStable');if(stEl&&!stEl.hidden&&typeof mtRenderStable==='function')mtRenderStable();}catch(e){}}catch(e){console.warn('yd ikon',e);YDI.busy.delete(key);}},120);return null;}
{const di=drawIcon;drawIcon=function(g,d,gl){if(d&&(d.type==='pet'||d.type==='mountx'||d.type==='horse')){const k=d.type==='pet'?d.petK||'tilki':(d.type==='horse'?'horse':d.mount);const key=d.id;
    const cv=ydPortrait(key,()=>d.type==='pet'?ydBuild(k):(k==='horse'?buildHorse():buildMount(k)));
    if(cv){const col=d.type==='pet'?(YD[k]||YD.tilki).c:'#ffb040';const rg=g.createRadialGradient(32,36,4,32,36,34);rg.addColorStop(0,col+'88');rg.addColorStop(.6,col+'22');rg.addColorStop(1,'#0000');g.fillStyle=rg;g.fillRect(0,0,64,64);
      g.drawImage(cv,0,0,64,64);g.strokeStyle=col;g.lineWidth=1.4;g.beginPath();g.arc(52,52,7,0,TAU);g.fillStyle='#120c07';g.fill();g.stroke();g.fillStyle=col;g.font='800 9px system-ui';g.textAlign='center';g.fillText(d.type==='pet'?'Y':'B',52,55.5);return;}
    ICO_TMP=true;}
  return di(g,d,gl);};}
