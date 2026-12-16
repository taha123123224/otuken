// ================= MT1 v10.20: yeni binekler (Market → Binek) =================
// Ötüken TL ile alınan binek mühürleri: Kaplan, Aslan, Kar Leoparı, Bozkurt, Ruh Kurdu, Ak Geyik, Kara Boğa.
// Hepsi iskeletli ve animasyonlu (yürüyüş, dörtnal, bekleme). İnternette ücretsiz ve indirilebilir animasyonlu aslan/kaplan
// modeli bulunamadığından kedigiller oyundaki kurt iskeleti üstüne kurulur: kaplanda çizgili, leoparda benekli kürk deseni
// gölgelendiricide (pozdan bağımsız, gövdeye yapışık) çizilir, aslana kafa kemiğine bağlı gür yele eklenir.
// Ölçek: her binek, sırt yüksekliği atınkiyle aynı olacak biçimde büyütülür; böylece binici ve eyer doğru oturur.
// Mührü kullanınca binek sahiplenilir ve seçilir; çantadaki mührü tekrar kullanmak o bineğe geçer. Diğer oyuncular da görür.
const MOUNTS={
  kaplan:{n:'Kaplan',base:'Wolf',col:'#d8782a',col2:'#f6ead2',coat:1,bf:.62,rB:.29,sdX:-.03,tl:249,d:'Çizgili kürkü ve güçlü sıçrayışıyla bozkırın kralı.'},
  aslan:{n:'Aslan',base:'Wolf',col:'#c8963e',col2:'#efd9a6',mane:'#6a3a14',bf:.62,rB:.29,sdX:.02,tl:299,d:'Gür yeleli, altın postlu savaş aslanı.'},
  leopar:{n:'Kar Leoparı',base:'Wolf',col:'#d6d6cc',col2:'#ffffff',coat:2,bf:.62,rB:.27,sdX:-.04,tl:229,d:'Buzul Dağları\'nın benekli, sessiz avcısı.'},
  bozkurt:{n:'Bozkurt',base:'Wolf',col:'#7d7f86',col2:'#dcdcdc',bf:.62,rB:.27,sdX:-.04,tl:179,d:'Türklerin atası Bozkurt; yorulmaz, sadık.'},
  ruhkurt:{n:'Ruh Kurdu',base:'Wolf',col:'#3a6aa8',col2:'#cfeeff',glow:'#7fd8ff',bf:.62,rB:.27,sdX:-.04,tl:349,d:'Tengri\'nin gök kurdu; ayak izlerinde ışık bırakır.'},
  akgeyik:{n:'Ak Geyik',base:'Stag',col:'#f0ebe0',col2:'#ffffff',glow:'#fff2c0',bf:.52,rB:.25,sdX:-.06,tl:199,d:'Efsanelerin ak geyiği; boynuzları hafifçe parlar.'},
  kaboga:{n:'Kara Boğa',base:'Bull',col:'#2a201c',col2:'#5a4436',bf:.65,rB:.34,sdX:-.05,tl:159,d:'Taş gibi ağır, durdurulamaz savaş boğası.'}};
for(const k in MOUNTS){const m=MOUNTS[k];defItem('mt_'+k,{name:m.n+' Mührü',type:'mountx',mount:k,stack:1,price:5000,d:m.d+' Kullanınca '+m.n+' bineğin olur ve seçilir; H ile binip inersin.'});
  MK.push({id:'mk_'+k,c:'binek',n:m.n+' Bineği',tl:m.tl,items:[['mt_'+k,1]],d:m.d,hot:k==='aslan'||k==='kaplan'?1:0});}
defItem('mt_horse',{name:'At Seçimi',type:'mountx',mount:'horse',stack:1,price:1,d:'Bineğini yeniden at yapar.'});
function mtCoat(m,kind,ax,len){const c=m.clone();c.onBeforeCompile=sh=>{sh.uniforms.uAx={value:ax};sh.uniforms.uL={value:len};sh.uniforms.uK={value:kind};
    sh.vertexShader='varying vec3 vCP;\n'+sh.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\nvCP=position;');
    sh.fragmentShader='uniform vec3 uAx;uniform float uL,uK;varying vec3 vCP;\nfloat mth(vec3 p){return fract(sin(dot(p,vec3(12.9898,78.233,37.719)))*43758.5453);}\n'+sh.fragmentShader.replace('#include <color_fragment>',`#include <color_fragment>
      {vec3 p=vCP/uL;float a=p.x*.8+p.z*.8+p.y*.35+dot(p,uAx)*.4;float wob=sin(p.y*23.+p.z*17.)*.05+sin(p.x*31.-p.y*13.)*.03;
       if(uK<1.5){float w1=sin(p.y*14.+p.z*6.)*1.6,w2=sin(p.y*12.+p.x*7.)*1.6;float st=max(sin(p.x*46.+w1),sin(p.z*46.+w2));float m=smoothstep(.62,.86,st);diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.05,.035,.025),m*.95);}
       else{vec3 q=p*26.;vec3 i=floor(q),f=fract(q);float d=9.;for(int x=-1;x<=1;x++)for(int y=-1;y<=1;y++)for(int z=-1;z<=1;z++){vec3 o=vec3(x,y,z);vec3 r=o+vec3(mth(i+o),mth(i+o+3.1),mth(i+o+7.7))-f;d=min(d,dot(r,r));}
         float ring=smoothstep(.08,.04,abs(sqrt(d)-.22));diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.12,.1,.09),ring*.85);}}`);};
  c.customProgramCacheKey=()=>'mtcoat'+kind;return c;}
function buildMount(k){const D=MOUNTS[k];if(!D||!ANI.ready||!ANI.src[D.base])return buildHorse();
  const bx=ANI.box[D.base],sz=bx.getSize(new THREE.Vector3()),L0=Math.max(sz.x,sz.z),H0=sz.y;const want=Math.min(3.6,1.36/(D.bf*H0)*L0);
  const R=buildAnimal(D.base,{size:16,col:D.col,col2:D.col2},{len:want});if(!R)return buildHorse();R._coat=1;R.mountK=k;
  const sc=want/L0;
  if(D.coat){R.inner.traverse(o=>{if(!o.isMesh)return;o.geometry.computeBoundingBox();const gs=o.geometry.boundingBox.getSize(new THREE.Vector3());const gl=Math.max(gs.x,gs.y,gs.z)||1;const ax=gs.x>=gs.z&&gs.x>=gs.y?new THREE.Vector3(1,0,0):gs.z>=gs.y?new THREE.Vector3(0,0,1):new THREE.Vector3(0,1,0);const ms=Array.isArray(o.material)?o.material:[o.material];const out=ms.map(m=>mtCoat(m,D.coat,ax,gl));o.material=Array.isArray(o.material)?out:out[0];});}
  if(D.mane){let head=null;R.inner.traverse(o=>{if(!head&&o.isBone&&/head/i.test(o.name))head=o;});let neck=null;R.inner.traverse(o=>{if(!neck&&o.isBone&&/neck/i.test(o.name))neck=o;});
    const host=head||neck;if(host){const ws=new THREE.Vector3();host.getWorldScale(ws);const u=(1/Math.max(ws.x,1e-4))*sc;const mm=new THREE.MeshStandardMaterial({color:D.mane,roughness:.95});const G=new THREE.Group();
      const rr=.32*1.36/(D.bf*H0)*H0/u/ (1/sc);const base=.44/ws.x;
      for(let i=0;i<110;i++){const a=i/70*TAU*3.1,b=(i%7)/7;const c=new THREE.Mesh(new THREE.ConeGeometry(.1/ws.x,.5/ws.x,6),mm);const th=a,ph=-.4+b*1.5;
        c.position.set(Math.cos(ph)*Math.cos(th)*base*.75,Math.sin(ph)*base*.7,Math.cos(ph)*Math.sin(th)*base*.75);c.lookAt(c.position.clone().multiplyScalar(3));c.rotateX(Math.PI/2);c.castShadow=true;G.add(c);}
      const core=new THREE.Mesh(new THREE.SphereGeometry(base*.72,14,10),mm);G.add(core);host.add(G);G.position.set(0,0,-base*.25);R.mane=G;}}
  if(D.glow){const s=glowSprite(D.glow,2.4,R.root,.35);s.position.y=.9;R.mglow=s;R.inner.traverse(o=>{if(o.isMesh){const ms=Array.isArray(o.material)?o.material:[o.material];for(const m of ms)if(m.emissive){m.emissive=new THREE.Color(D.glow).multiplyScalar(.18);}}});}
  // eyer: tüm bineklerde kavisli Osmanlı eyeri (bnMakeSaddle)
  if(typeof bnMakeSaddle==='function')bnMakeSaddle(R.body,R,D.rB||.28,D.sdX||-.04);
  else{const sd=new THREE.Group();R.body.add(sd);sd.position.set(-.05,1.36,0);const red=mat('#7a1f1a'),gold=mat('#d2a84a',{metal:1}),lea=mat('#3b2416');
    const bl=new THREE.Mesh(new THREE.BoxGeometry(.7,.04,.8),red);bl.castShadow=true;sd.add(bl);const tr=new THREE.Mesh(new THREE.BoxGeometry(.72,.014,.82),gold);tr.position.y=-.014;sd.add(tr);
    const se=new THREE.Mesh(new THREE.CylinderGeometry(.2,.22,.1,14),lea);se.scale.set(1.2,1,.95);se.position.y=.06;se.castShadow=true;sd.add(se);R.saddle=sd;}
  return R;}
// ---- 10.62: Binek Seçme, Mühür Kullanımı, Market Entegrasyonu & Binek Değiştirme Ahırı (B Tuşu) ----
function mtOwnedList(){const out=[];if(!P)return out;
  if(P.horse)out.push('horse');
  for(const k of (P.mounts||[]))if(MOUNTS[k]&&!out.includes(k))out.push(k);
  if(P.mountK&&MOUNTS[P.mountK]&&!out.includes(P.mountK))out.push(P.mountK);
  return out;}
function mtName(k){return !k||k==='horse'?'Akhal-Teke Atı':(MOUNTS[k]?MOUNTS[k].n:k);}
function mtSelect(k,mountNow){
  if(!P)return;
  P.mounts=P.mounts||[];
  if(k!=='horse'&&!P.mounts.includes(k)){toast('Bu bineğe sahip değilsin','Market → Binek sekmesinden alabilirsin');return;}
  if(k==='horse'&&!P.horse&&!P.mounts.length){toast('Henüz atın yok','Seyis\'ten At Mührü alabilirsin');return;}
  P.horse=true;P.mountK=k==='horse'?null:k;
  if(k!=='horse'&&MOUNTS[k]&&MOUNTS[k].glb&&typeof bnLoad==='function')bnLoad(MOUNTS[k].glb);
  if(k==='horse'&&typeof bnLoad==='function')bnLoad('horse');
  if(mountNow){if(!P.mounted)toggleMount();else{P.mounted=false;toggleMount();}}
  else if(P.mounted){try{if(typeof relModel==='function'&&typeof HORSEK!=='undefined')relModel(HORSEK);}catch(e){}}
  lastPres='';if(typeof socPushPresNow==='function')socPushPresNow();
  toast('Binek Seçildi',mtName(k)+(P.mounted?' · Biniyorsun!':' · H tuşuyla bin'));
  try{if(typeof refreshUI==='function')refreshUI();if(typeof mtRenderStable==='function')mtRenderStable();save();}catch(e){}
}
// mühür kullanımı (Envanter Kullan & Bin, Sağ Tık, Çift Tık)
{const ia=invAction;invAction=function(a){try{if(a==='use'){const it=getRef(sel),d=it&&ITEMS[it.id];if(d&&d.type==='mountx'){const k=d.mount;P.mounts=P.mounts||[];
    const had=k==='horse'?P.horse:P.mounts.includes(k);
    if(k!=='horse'&&!had){P.mounts.push(k);log(`${MOUNTS[k].n} bineğin oldu! B tuşuyla istediğin zaman binek değiştirebilirsin.`,'gold');AU.play('level');}
    takeItem(it.id,1);sel=null;
    mtSelect(k,true);return;}}}catch(e){console.warn('mt',e);}return ia.apply(this,arguments);};}
// Market: binek satın alınınca doğrudan açılır + seçilir, sahip olunan binekler "Seç & Bin" düğmesi gösterir
{const pb=ptBuy;ptBuy=function(id){const m=MK.find(x=>x.id===id);
  if(!m||!id.startsWith('mk_')||!P)return pb.apply(this,arguments);
  const k=id.slice(3);if(!MOUNTS[k])return pb.apply(this,arguments);
  P.mounts=P.mounts||[];
  if(P.mounts.includes(k)){mtSelect(k,true);if(typeof ptClose==='function')ptClose();return;}
  if(ptTL()<m.tl){ptToast('Yetersiz Ötüken TL');return;}
  ptModal(`<h3>${m.n}</h3><p>${m.d}</p><p><b style="color:#ffe08a">${tlFmt(m.tl)} TL</b> harcanacak. Kalan: ${tlFmt(ptTL()-m.tl)} TL</p>
    <div class="row"><button class="pbtn ghost" data-close>Vazgeç</button><button class="pbtn" id="ptOk">Satın Al ve Bin</button></div>`);
  document.getElementById('ptOk').onclick=()=>{document.getElementById('ptModal').classList.remove('on');
    if(P.mounts.includes(k))return;
    P.tl-=m.tl;P.tlLog=(P.tlLog||[]).concat([[Date.now(),-m.tl,m.id]]).slice(-50);
    P.mounts.push(k);P.horse=true;P.mountK=k;
    if(MOUNTS[k].glb&&typeof bnLoad==='function')bnLoad(MOUNTS[k].glb);
    try{AU.play('level');}catch(e){}
    ptToast(m.n+' açıldı ve seçildi! H ile bin, B ile değiştir.');
    log(`${MOUNTS[k].n} bineğin oldu! B tuşuyla binek değiştirebilir, H ile binebilirsin.`,'gold');
    if(!P.mounted)try{toggleMount();}catch(e){}
    lastPres='';if(typeof socPushPresNow==='function')socPushPresNow();
    try{save();ptRender();ptBtns();if(typeof refreshUI==='function')refreshUI();}catch(e){}};};}

// ---- Binek & Yoldaş Ahırı (Binek Değiştirme Paneli — B Tuşu) ----
function mtEnsureStable(){
  let el=document.getElementById('mtStable');if(el)return el;
  const st=document.createElement('style');st.textContent=`
#mtStable{position:fixed;left:50%;top:50%;transform:translate(-50%,-50%);z-index:46;width:min(740px,95vw);max-height:86vh;display:flex;flex-direction:column;
  border-radius:12px;overflow:hidden;background:linear-gradient(180deg,#1e1711f8,#0e0b08fa);border:1px solid #b58d5288;
  box-shadow:0 0 0 1px #000,0 0 0 4px #150f0a,0 0 0 5px #8a693866,0 26px 76px #000e;color:#f0e0be;font:500 13px 'Alegreya Sans',system-ui,sans-serif}
#mtStable[hidden]{display:none}
#mtStable .mth{display:flex;align-items:center;gap:10px;padding:12px 16px;background:linear-gradient(90deg,#6e401644,#1b140e 55%,#14110e);border-bottom:1px solid #9c794444}
#mtStable .mth b{font:700 18px Cinzel,serif;color:#ffe49c;letter-spacing:.05em}
#mtStable .mth small{color:#b39f7c;font-size:12px}
#mtStable .mth .mtx{margin-left:auto;width:30px;height:30px;border-radius:6px;border:1px solid #9c794455;background:#120d09;color:#f0d8a8;cursor:pointer;font-size:15px}
#mtStable .mtb{padding:14px 16px;overflow:auto;display:flex;flex-direction:column;gap:14px}
#mtStable .mtsec{font:700 12.5px Cinzel,serif;color:#e6bc66;letter-spacing:.1em;text-transform:uppercase;display:flex;align-items:center;justify-content:space-between;border-bottom:1px solid #7d613b44;padding-bottom:6px}
#mtStable .mtgrid{display:grid;grid-template-columns:repeat(auto-fill,minmax(160px,1fr));gap:10px}
#mtStable .mtc{position:relative;display:flex;flex-direction:column;gap:6px;padding:10px;border-radius:10px;background:linear-gradient(180deg,#1c1610,#110d09);border:1px solid #5e472c88;transition:all .15s}
#mtStable .mtc.own{border-color:#9e7b45}#mtStable .mtc.act{border-color:#ffd978;box-shadow:0 0 0 1px #ffd97866,0 0 18px #e0a83a33;background:linear-gradient(180deg,#2a1f12,#140f0a)}
#mtStable .mtc.lock{opacity:.62}
#mtStable .mtc .mtic{width:64px;height:64px;margin:2px auto;border-radius:10px;background:radial-gradient(circle at 50% 40%,#2a2015,#0a0806);border:1px solid #7c5e3655;display:grid;place-items:center;overflow:hidden}
#mtStable .mtc .mtic img{width:58px;height:58px;object-fit:contain}
#mtStable .mtc .mtn{font:700 14px Cinzel,serif;color:#fff0cc;text-align:center}
#mtStable .mtc .mtd{font-size:11.5px;color:#b2a080;text-align:center;line-height:1.35;min-height:30px}
#mtStable .mtc .mtbdg{position:absolute;top:7px;right:7px;padding:2px 7px;border-radius:999px;font:700 10px system-ui;letter-spacing:.04em}
#mtStable .mtc .mtbdg.a{background:#3aa86e33;border:1px solid #5ee09a88;color:#8ef8be}
#mtStable .mtc .mtbdg.o{background:#d8a95622;border:1px solid #d8a95666;color:#ffe294}
#mtStable .mtc .mtbdg.l{background:#0008;border:1px solid #ffffff22;color:#998e7a}
#mtStable .mtbtn{cursor:pointer;border:1px solid #c99a4a;border-radius:7px;padding:6px 10px;font:700 12px Cinzel,serif;color:#1b1004;background:linear-gradient(180deg,#ffe8a4,#d49830);width:100%;margin-top:auto}
#mtStable .mtbtn.g{background:#ffffff10;border-color:#7d613b88;color:#ead9b4}
#mtStable .mtbtn:hover{filter:brightness(1.1)}`;document.head.appendChild(st);
  el=document.createElement('div');el.id='mtStable';el.hidden=true;document.body.appendChild(el);
  el.addEventListener('click',e=>{
    const b=e.target.closest('[data-mt]');if(!b)return;const a=b.dataset.mt;
    if(a==='x'){el.hidden=true;return;}
    if(a==='tog'){toggleMount();mtRenderStable();return;}
    if(a==='sel'){mtSelect(b.dataset.k,true);return;}
    if(a==='pet'){if(typeof ydSwitch==='function')ydSwitch(b.dataset.k);mtRenderStable();return;}
    if(a==='shop'){el.hidden=true;if(typeof ptOpen==='function'){PT.mtab='binek';ptOpen('market');}}
  });
  return el;}
function mtRenderStable(){
  const el=document.getElementById('mtStable');if(!el||el.hidden||!P)return;
  const owned=mtOwnedList(),cur=P.mountK||'horse';
  const allM=[{k:'horse',n:'Akhal-Teke Atı',d:'Bozkırın hızlı ve sadık savaş atı. Seyis\'ten (Sv. 10) alınır.',ic:'x_horse',tl:0}]
    .concat(Object.keys(MOUNTS).map(k=>({k,n:MOUNTS[k].n,d:MOUNTS[k].d,ic:'mt_'+k,tl:MOUNTS[k].tl})));
  const petsOwned=(P.pets&&P.pets.length)?P.pets:(P.pet?['tilki']:[]);
  const curPet=P.pet?(P.petK||'tilki'):null;
  const allP=typeof YD!=='undefined'?Object.keys(YD).map(k=>({k,n:YD[k].n,bt:YD[k].bt,ic:YD[k].item,tl:k==='tilki'?79:({kurt:89,ruhkurt:129,geyik:119,kaplan:149,aslan:159}[k]||99)})):[];
  el.innerHTML=`
    <div class="mth"><b>🐎 Binek & Yoldaş Ahırı</b><small>Aktif: ${mtName(P.mountK)} · Kısayol: B (Ahır) · H (Bin / İn)</small><button class="mtx" data-mt="x">✕</button></div>
    <div class="mtb">
      <div class="mtsec"><span>Bineklerim (${owned.length}/${allM.length})</span><button class="mtbtn ${P.mounted?'g':''}" style="width:auto;padding:4px 12px" data-mt="tog">${P.mounted?'Binekten İn (H)':'Aktif Bineğe Bin (H)'}</button></div>
      <div class="mtgrid">
        ${allM.map(m=>{const own=owned.includes(m.k),act=own&&cur===m.k;
          return `<div class="mtc ${act?'act':own?'own':'lock'}">
            <span class="mtbdg ${act?'a':own?'o':'l'}">${act?'AKTİF':own?'SAHİPSİN':'KİLİTLİ'}</span>
            <div class="mtic"><img src="${iconUrl(m.ic,0)}" alt=""></div>
            <div class="mtn">${m.n}</div>
            <div class="mtd">${m.d}</div>
            ${own?`<button class="mtbtn ${act?'g':''}" data-mt="sel" data-k="${m.k}">${act?(P.mounted?'Biniyorsun':'Hemen Bin'):'Seç & Bin'}</button>`
                 :(m.tl?`<button class="mtbtn g" data-mt="shop">Market (${m.tl} TL)</button>`:`<button class="mtbtn g" disabled>Seyis (Sv. 10)</button>`)}
          </div>`;}).join('')}
      </div>
      ${allP.length?`<div class="mtsec"><span>Yoldaşlarım (${petsOwned.length}/${allP.length}) · Kısayol: Y</span></div>
      <div class="mtgrid">
        ${allP.map(pt=>{const own=petsOwned.includes(pt.k),act=own&&curPet===pt.k;
          return `<div class="mtc ${act?'act':own?'own':'lock'}">
            <span class="mtbdg ${act?'a':own?'o':'l'}">${act?'AKTİF':own?'SAHİPSİN':'KİLİTLİ'}</span>
            <div class="mtic"><img src="${iconUrl(pt.ic,0)}" alt=""></div>
            <div class="mtn">${pt.n}</div>
            <div class="mtd">${pt.bt}</div>
            ${own?`<button class="mtbtn ${act?'g':''}" data-mt="pet" data-k="${pt.k}">${act?'Yanında':'Çağır'}</button>`
                 :`<button class="mtbtn g" data-mt="shop">Market (${pt.tl} TL)</button>`}
          </div>`;}).join('')}
      </div>`:''}
    </div>`;
}
function mtOpenStable(){const el=mtEnsureStable();el.hidden=!el.hidden;if(!el.hidden){if(typeof bnLoad==='function'){bnLoad('horse');bnLoad('kaplan');bnLoad('aslan');}mtRenderStable();try{AU.play('open');}catch(e){}}}
addEventListener('keydown',e=>{
  if(e.target&&/INPUT|TEXTAREA/.test(e.target.tagName))return;
  const el=document.getElementById('mtStable');
  if(e.code==='Escape'&&el&&!el.hidden){el.hidden=true;e.stopPropagation();return;}
  if(e.code==='KeyB'&&P&&state==='play'&&!paused){e.preventDefault();mtOpenStable();}
});
// Karakter (C), Beceriler -> Binicilik (K) ve Seyis penceresine tek tıkla "Binek Değiştir" bağlantısı
{const rc=renderChar;renderChar=function(){rc();try{const b=document.getElementById('b-char');if(!b||!P)return;
  const own=mtOwnedList();const cur=P.horse||own.length?mtName(P.mountK):'Yok';
  b.insertAdjacentHTML('beforeend',`<div style="margin-top:10px;padding:9px 11px;border-radius:6px;background:#ffffff08;border:1px solid #8a6a3c55;display:flex;align-items:center;justify-content:space-between;gap:8px">
    <div><div style="font-size:11px;color:#b2a080;text-transform:uppercase;letter-spacing:.06em">Aktif Binek (${own.length})</div><b style="color:#ffe28a">${cur}</b></div>
    <button class="btn pri" data-act="mounts" style="padding:5px 11px;font-size:12px">🐎 Binek Değiştir (B)</button></div>`);}catch(e){}};}
{const rs=renderSkills;renderSkills=function(){rs();try{if(skTab!=='ride'||!P)return;const b=document.getElementById('b-skill');if(!b)return;
  const own=mtOwnedList();
  b.insertAdjacentHTML('beforeend',`<div style="margin-top:10px;padding:10px 12px;border-radius:6px;background:#ffffff08;border:1px solid #8a6a3c55">
    <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:8px"><b style="color:#ffe28a">🐎 Sahip Olduğun Binekler (${own.length})</b><button class="btn pri" data-act="mounts" style="padding:4px 10px;font-size:12px">Ahırı Aç (B)</button></div>
    <div style="display:flex;gap:6px;flex-wrap:wrap">${own.length?own.map(k=>`<button class="btn ${(P.mountK||'horse')===k?'pri':''}" data-mtsw="${k}" style="padding:5px 10px;font-size:12px">${mtName(k)}</button>`).join(''):'<span class="muted" style="font-size:12px">Henüz bineğin yok.</span>'}</div></div>`);
  b.querySelectorAll('[data-mtsw]').forEach(btn=>btn.onclick=()=>mtSelect(btn.dataset.mtsw,true));}catch(e){}};}
{const rn=renderNpc;renderNpc=function(){rn();try{if(!curNpc||curNpc.id!=='stable'||!P)return;const b=document.getElementById('b-npc');if(!b)return;
  if(mtOwnedList().length)b.insertAdjacentHTML('beforeend',`<div class="btns" style="margin-top:8px"><button class="btn pri" data-act="mounts">🐎 Binek Değiştir (${mtOwnedList().length} binek)</button></div>`);}catch(e){}};}
