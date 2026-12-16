// ================= MK3 v10.22: Nesne Market (yeni tasarım) + binek portreleri =================
// Market, oyun içi "Nesne Market" düzeninde: solda simgeli kategori listesi (adetleriyle), üstte renkli sekmeler
// (TL Yükle · Öne Çıkanlar · Yeni · Fırsatlar) ve arama kutusu; ürünler altın çerçeveli kartlar: görsel kare, kategori
// renginde ad, TL fiyatı, açıklama, adet seçici ve Satın Al düğmesi. Binek kartlarında bineğin kendi 3D modeli çizilir.
const MK3={r:null,sc:null,cam:null,busy:new Set()};
// ---- binek portresi: bineğin 3D modeli ayrı bir küçük çiziciyle kart görseline işlenir
function mk3Renderer(){if(MK3.r)return MK3.r;const c=document.createElement('canvas');c.width=480;c.height=270;
  const r=new THREE.WebGLRenderer({canvas:c,alpha:true,antialias:true,preserveDrawingBuffer:true,powerPreference:'low-power'});r.setPixelRatio(1);r.setSize(480,270,false);r.outputColorSpace=THREE.SRGBColorSpace;r.setClearColor(0,0);
  if(THREE.ACESFilmicToneMapping){r.toneMapping=THREE.ACESFilmicToneMapping;r.toneMappingExposure=1.1;}
  const sc=new THREE.Scene();sc.add(new THREE.HemisphereLight(0xfff0d8,0x30261c,1.4));const k=new THREE.DirectionalLight(0xffffff,2.6);k.position.set(3,5,4);sc.add(k);
  const rim=new THREE.DirectionalLight(0xffc070,2.2);rim.position.set(-4,2.5,-3);sc.add(rim);const f=new THREE.DirectionalLight(0x9cc8ff,.6);f.position.set(-2,1,4);sc.add(f);
  MK3.r=r;MK3.sc=sc;MK3.cam=new THREE.PerspectiveCamera(28,480/270,.1,60);return r;}
function mk3Mount(m,base){const it=m.items&&m.items[0]&&ITEMS[m.items[0][0]];const k=it&&it.mount;if(!k||MK3.busy.has(m.id))return;MK3.busy.add(m.id);
  const tryIt=n=>{let R=null;try{const D=typeof MOUNTS!=='undefined'&&MOUNTS[k];if(D&&D.glb&&typeof bnLoad==='function'){bnLoad(D.glb);if(!BN.src[D.glb]){if(n<40)return setTimeout(()=>tryIt(n+1),900);}}R=k==='horse'?buildHorse():buildMount(k);}catch(e){console.warn('mk3',e);}
    if(!R||!R.root){MK3.busy.delete(m.id);return;}
    try{const r=mk3Renderer(),sc=MK3.sc,cam=MK3.cam;const o=R.root;o.position.set(0,0,0);o.rotation.set(0,0,0);if(R.saddle)R.saddle.visible=true;sc.add(o);o.updateMatrixWorld(true);
      const bx=new THREE.Box3().setFromObject(o),c=bx.getCenter(new THREE.Vector3()),s=bx.getSize(new THREE.Vector3());const d=Math.max(s.x*1.05,s.y*1.9,s.z)*2.15;
      cam.position.set(c.x+d*.62,c.y+d*.2,c.z+d*.78);cam.lookAt(c.x,c.y-s.y*.04,c.z);cam.updateProjectionMatrix();r.render(sc,cam);sc.remove(o);const snap=document.createElement('canvas');snap.width=480;snap.height=270;snap.getContext('2d').drawImage(r.domElement,0,0);
      const img=new Image();img.onload=()=>{const cv=document.createElement('canvas');cv.width=480;cv.height=270;const g=cv.getContext('2d');g.drawImage(img,0,0);
        g.save();g.globalAlpha=.55;g.filter='blur(8px)';g.fillStyle='#000';g.beginPath();g.ellipse(240,236,150,18,0,0,TAU);g.fill();g.restore();
        g.drawImage(snap,0,8);const u=cv.toDataURL('image/webp',.9);MKA.set(m.id,u);document.querySelectorAll(`img[data-mk="${m.id}"]`).forEach(e=>e.src=u);};img.src=base;
      o.traverse(x=>{if(x.isMesh&&x.geometry&&!x.geometry.userData.shared){}});}catch(e){console.warn('mk3 render',e);MK3.busy.delete(m.id);}};
  setTimeout(()=>tryIt(0),60);}
{const ma=mkArt;mkArt=function(m){const it=m&&m.items&&m.items[0]&&ITEMS[m.items[0][0]];
  if(it&&it.type==='mountx'){if(MKA.has(m.id)&&!MK3.busy.has(m.id+'#p'))return MKA.get(m.id);const base=ma(Object.assign({},m,{id:m.id+'#bg',items:[]}));if(!MKA.has(m.id))MKA.set(m.id,base);mk3Mount(m,base);return MKA.get(m.id);}
  return ma(m);};}
// ---- adetli satın alma
{const pb=ptBuy;ptBuy=function(id){const q=Math.max(1,Math.min(99,(PT.mq&&PT.mq[id])||1));const m=MK.find(x=>x.id===id);const uniq=m&&(m.bag||m.cf||id.startsWith('mk_')||id==='m_pet'||id.startsWith('m_pet_'));if(!m||q===1||uniq||!P)return pb(id);
  const tl=m.tl*q;if(ptTL()<tl){ptToast('Yetersiz Ötüken TL');return;}
  ptModal(`<h3>${m.n} ×${q}</h3><p>${m.d}</p><p><b style="color:#ffe08a">${tlFmt(tl)} TL</b> harcanacak. Kalan: ${tlFmt(ptTL()-tl)} TL</p><div class="row"><button class="pbtn ghost" data-close>Vazgeç</button><button class="pbtn" id="ptOk">Satın al</button></div>`);
  document.getElementById('ptOk').onclick=()=>{document.getElementById('ptModal').classList.remove('on');const need=(m.items||[]).reduce((a,[i2,n])=>a+(ITEMS[i2].stack?1:n*q),0);
    const free=P.inv.slice(0,typeof invCap==='function'?invCap():P.inv.length).filter(x=>!x).length;if(free<need){ptToast('Çantanda yer yok');return;}
    for(const [i2,n] of m.items){if(ITEMS[i2].stack)addItem(mkItem(i2,{count:n*q}));else for(let k=0;k<n*q;k++)addItem(mkItem(i2));}
    P.tl-=tl;P.tlLog=(P.tlLog||[]).concat([[Date.now(),-tl,m.id+'x'+q]]).slice(-50);try{AU.play('coin');}catch(e){}ptToast(m.n+' ×'+q+' çantana eklendi');try{save();}catch(e){}try{if(typeof renderInv==='function')renderInv();}catch(e){}PT.mq[id]=1;ptRender();ptBtns();};};}
// ---- Nesne Market düzeni (v10.23): pencere başlığı, turkuaz üst şerit, gruplu kategori listesi, öne çıkan vitrin afişi, kurdeleli ürün kartları
const MK3_GR=[['ÖNE ÇIKANLAR',[['tum','Tümü'],['efsun','Efsun Kağıtları'],['paket','Paketler']]],['GÖRÜNÜM',[['binek','Binek & Yoldaş']]],['GÜÇLENDİRME',[['guc','Güçlendirme'],['tas','Taşlar & Kitaplar']]],['TÜKETİM',[['iksir','İksir & Eliksir']]],['HİZMET',[['kolay','Kolaylık']]]];
const MK3_REP={tum:'box_gold',efsun:'e_gokturk',paket:'box_gold',binek:'x_pet',guc:'s_bless',tas:'b_skill',iksir:'p_red_l',kolay:'s_tele'};
function mk3IsNew(m){return MK.indexOf(m)>=MK.length-10;}
function mk3List(t){const s=(PT.ms||'').toLocaleLowerCase('tr');let L=t==='tum'?MK.slice():t==='one'?MK.filter(m=>m.hot):t==='new'?MK.slice(-10).reverse():t==='deal'?MK.filter(m=>m.tl<=20).sort((a,b)=>a.tl-b.tl):MK.filter(m=>m.c===t);
  if(s)L=MK.filter(m=>(m.n+' '+m.d).toLocaleLowerCase('tr').includes(s));return L;}
const mk3Chip=(id,n)=>ITEMS[id]?`<span class="nm-chip" title="${ITEMS[id].name}"><img src="${iconUrl(id,0)}" alt=""><small>${n>1?'×'+n:''}</small></span>`:'';
function mk3Col(m){const it0=m&&m.items&&m.items[0]&&ITEMS[m.items[0][0]];return (m&&m.c==='efsun'&&it0&&it0.col)||MK_COL[m&&m.c]||'#e8c063';}
function mk3Cards(t){const L=mk3List(t);PT.mq=PT.mq||{};if(!L.length)return '<div class="nm-empty">Aradığın nesne bulunamadı.</div>';
  return L.map(m=>{const col=mk3Col(m),uniq=!!(m.bag||m.cf||m.id.startsWith('mk_')||m.id==='m_pet'||m.id.startsWith('m_pet_')),q=uniq?1:(PT.mq[m.id]||1);
    const ownBag=m.bag&&P&&P.bagPages>=m.bag;
    const mkKey=m.id.startsWith('mk_')?m.id.slice(3):null,ownMt=!!(mkKey&&P&&P.mounts&&P.mounts.includes(mkKey));
    const petKey=m.id==='m_pet'?'tilki':(m.id.startsWith('m_pet_')?m.id.slice(6):null),ownPet=!!(petKey&&P&&((P.pets&&P.pets.includes(petKey))||(P.pet&&(P.petK||'tilki')===petKey)));
    const ownCf=!!(m.cf&&P&&P.cfs&&P.cfs.includes(m.cf));
    const canSwitch=ownMt||ownPet||ownCf,poor=!canSwitch&&ptTL()<m.tl*q;
    const btnTxt=ownBag?'Sahipsin':ownMt?(P.mountK===mkKey?'Aktif · Bin':'Seç & Bin'):ownPet?(P.pet&&(P.petK||'tilki')===petKey?'Aktif':'Çağır'):ownCf?(P.cf===m.cf?'Takılı':'Kullan'):'Satın Al';
    const rib=m.id==='m_egokturk'||m.id==='pk_efs_tengri'?['EFSANEVİ','#b88218']:m.tl<=20?['FIRSAT','#c8423a']:m.hot?['POPÜLER','#c9902a']:mk3IsNew(m)?['YENİ','#1d9c8f']:null;
    const tags=(m.tags||[]).slice(0,2).map(x=>`<span>${x}</span>`).join('');
    return `<div class="nm-card" style="--cc:${col}">${rib?`<i class="nm-rib" style="--rc:${rib[1]}"><b>${rib[0]}</b></i>`:''}<div class="nm-pic"><img data-mk="${m.id}" src="${mkArt(m)}" alt=""></div>
      <b class="nm-n">${m.n}</b>${tags?`<div class="nm-tags">${tags}</div>`:''}<div class="nm-pr"><i class="nm-coin">TL</i><b>${tlFmt(m.tl)}</b><span>TL</span>${q>1?` <small>× ${q} = ${tlFmt(m.tl*q)} TL</small>`:''}</div>
      ${m.items&&m.items.length>1?`<div class="nm-chips">${m.items.slice(0,5).map(([id,n])=>mk3Chip(id,n)).join('')}</div>`:''}<div class="nm-d">${m.d}</div>
      <div class="nm-buy">${uniq?'':`<div class="nm-q"><button data-mq="${m.id}" data-d="-1">−</button><span>${q}</span><button data-mq="${m.id}" data-d="1">+</button></div>`}<button class="nm-btn" data-buy="${m.id}" ${poor||ownBag?'disabled':''}>${btnTxt}</button></div></div>`;}).join('');}
function mk3Banner(){const H=MK.filter(m=>m.hot);if(!H.length)return '';const i=((PT.bi||0)%H.length+H.length)%H.length,m=H[i],cat=(MK_CAT.find(c=>c[0]===m.c)||['',''])[1],col=mk3Col(m);
  const tags=(m.tags||[]).map(x=>`<span>${x}</span>`).join('');
  return `<div class="nm-ban nm-fr" id="mkBan" style="--cc:${col}"><div class="nm-ban-in"><div class="nm-ban-k">${cat}${m.tl>=99?' <em>EFSANEVİ</em>':' <em>ÖNE ÇIKAN</em>'}</div><h3>${m.n}</h3>
    ${tags?`<div class="nm-tags left">${tags}</div>`:''}<p class="nm-ban-d">${m.d}</p>
    <div class="nm-chips big">${(m.bag?[['box_gold',1]]:m.items||[]).slice(0,6).map(([id,n])=>mk3Chip(id,n)).join('')}</div>
    <div class="nm-ban-foot"><div class="nm-ban-p"><i class="nm-coin big">TL</i><b>${tlFmt(m.tl)}</b><small>TL</small></div>
    <button class="nm-btn red" data-buy="${m.id}" ${ptTL()<m.tl?'disabled':''}>İncele ve Al</button></div></div><div class="nm-ban-art"><img data-mk="${m.id}" src="${mkArt(m)}" alt=""></div>
    <div class="nm-dots">${H.map((_,k)=>`<i data-bi="${k}" class="${k===i?'on':''}"></i>`).join('')}</div></div>`;}
PT.mtab='tum';
ptMarket=function(){mkExtra();const t=PT.mtab||'tum';const cnt=k=>k==='tum'?MK.length:MK.filter(m=>m.c===k).length;
  const side=`<button data-mtab="tum" class="${t==='tum'?'on':''}"><img src="${iconUrl('box_gold',0)}" alt=""><span>Tümü</span><em>${cnt('tum')}</em></button>`+MK3_GR.map(([g,L])=>`<div class="nm-gh">${g}</div>`+L.filter(([k])=>k!=='tum').map(([k,n])=>`<button data-mtab="${k}" class="${t===k?'on':''}" style="--cc:${MK_COL[k]||'#e8c063'}"><img src="${ITEMS[MK3_REP[k]]?iconUrl(MK3_REP[k],0):''}" alt=""><span>${n}</span><em>${cnt(k)}</em></button>`).join('')).join('');
  const tabs=[['tl','TL Yükle','#3f9a46'],['one','Öne Çıkanlar','#b8342c'],['efsun','Efsunlar','#9a48c8'],['new','Yeni','#1d8a80'],['deal','Fırsatlar','#c98a1e']];
  return `<div class="nm-win nm-fr"><div class="nm-tb"><span class="nm-orn"></span><b>ÖTÜKEN NESNE MARKETİ</b><span class="nm-orn r"></span></div>
    <div class="nm-top"><div class="nm-bal"><i class="nm-coin big">TL</i><div><b>${tlFmt(ptTL())} TL</b><small>Mevcut Bakiyen</small></div></div>${tabs.map(([k,n,c])=>`<button ${k==='tl'?'data-go="tl"':`data-mtab="${k}"`} class="nm-tab${t===k?' on':''}" style="--tc:${c}">${n}</button>`).join('')}
      <label class="nm-s"><span>⌕</span><input id="mkS" placeholder="Eşya, efsun veya paket ara…" value="${(PT.ms||'').replace(/"/g,'&quot;')}"></label></div>
    <div class="nm"><aside class="nm-side">${side}</aside><section class="nm-main">${t==='tum'||t==='one'?mk3Banner():''}<div class="nm-vh"><span class="nm-star">✦</span>${t==='tum'?'Tüm Vitrin':(MK_CAT.find(c=>c[0]===t)||[0,{new:'Yeni Gelenler',deal:'Fırsatlar'}[t]||'Vitrin'])[1]}<small class="nm-cnt">${mk3List(t).length} ürün</small><span class="nm-vl"></span></div>
      <div class="nm-grid" id="mkGrid">${mk3Cards(t)}</div>
      <div class="nm-note">✦ Satın alınan eşyalar anında çantana eklenir. Her gün ilk girişte <b>+5 TL</b> hediye kazanırsın.</div></section></div></div>`;};
setInterval(()=>{try{const b=document.getElementById('mkBan');if(!b||!PT.open||b.matches(':hover'))return;PT.bi=(PT.bi||0)+1;b.outerHTML=mk3Banner();}catch(e){}},5500);
document.addEventListener('click',e=>{const d=e.target.closest&&e.target.closest('#portal [data-bi]');if(d){e.stopPropagation();PT.bi=+d.dataset.bi;const b=document.getElementById('mkBan');if(b)b.outerHTML=mk3Banner();return;}
  const b=e.target.closest&&e.target.closest('#portal [data-mq]');if(!b)return;e.stopPropagation();PT.mq=PT.mq||{};const id=b.dataset.mq;PT.mq[id]=clamp((PT.mq[id]||1)+(+b.dataset.d),1,99);
  const g=document.getElementById('mkGrid');if(g){const y=document.querySelector('#portal .pt-body');const sy=y&&y.scrollTop;g.innerHTML=mk3Cards(PT.mtab||'tum');if(y)y.scrollTop=sy;}},true);
document.addEventListener('input',e=>{if(e.target&&e.target.id==='mkS'){PT.ms=e.target.value;const g=document.getElementById('mkGrid');if(g)g.innerHTML=mk3Cards(PT.mtab||'tum');}});
