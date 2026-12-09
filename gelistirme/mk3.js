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
{const pb=ptBuy;ptBuy=function(id){const q=Math.max(1,Math.min(99,(PT.mq&&PT.mq[id])||1));const m=MK.find(x=>x.id===id);if(!m||q===1||m.bag||!P)return pb(id);
  const tl=m.tl*q;if(ptTL()<tl){ptToast('Yetersiz Ötüken TL');return;}
  ptModal(`<h3>${m.n} ×${q}</h3><p>${m.d}</p><p><b style="color:#ffe08a">${tlFmt(tl)} TL</b> harcanacak. Kalan: ${tlFmt(ptTL()-tl)} TL</p><div class="row"><button class="pbtn ghost" data-close>Vazgeç</button><button class="pbtn" id="ptOk">Satın al</button></div>`);
  document.getElementById('ptOk').onclick=()=>{document.getElementById('ptModal').classList.remove('on');const need=(m.items||[]).reduce((a,[i2,n])=>a+(ITEMS[i2].stack?1:n*q),0);
    const free=P.inv.slice(0,typeof invCap==='function'?invCap():P.inv.length).filter(x=>!x).length;if(free<need){ptToast('Çantanda yer yok');return;}
    for(const [i2,n] of m.items){if(ITEMS[i2].stack)addItem(mkItem(i2,{count:n*q}));else for(let k=0;k<n*q;k++)addItem(mkItem(i2));}
    P.tl-=tl;P.tlLog=(P.tlLog||[]).concat([[Date.now(),-tl,m.id+'x'+q]]).slice(-50);try{AU.play('coin');}catch(e){}ptToast(m.n+' ×'+q+' çantana eklendi');try{save();}catch(e){}try{if(typeof renderInv==='function')renderInv();}catch(e){}PT.mq[id]=1;ptRender();ptBtns();};};}
// ---- yeni market düzeni
const MK3_CI={one:'★',paket:'❖',guc:'✦',iksir:'⚗',binek:'♞',kolay:'⚙',tas:'◆',new:'✧',deal:'%'};
function mk3List(t){const s=(PT.ms||'').toLocaleLowerCase('tr');let L=t==='one'?MK.filter(m=>m.hot):t==='new'?MK.slice(-10).reverse():t==='deal'?MK.filter(m=>m.tl<=20).sort((a,b)=>a.tl-b.tl):MK.filter(m=>m.c===t);
  if(s)L=MK.filter(m=>(m.n+' '+m.d).toLocaleLowerCase('tr').includes(s));return L;}
function mk3Cards(t){const L=mk3List(t);PT.mq=PT.mq||{};if(!L.length)return '<div class="nm-empty">Aradığın nesne bulunamadı.</div>';
  return L.map(m=>{const col=MK_COL[m.c]||'#e8c063',q=PT.mq[m.id]||1,own=m.bag&&P&&P.bagPages>=m.bag,poor=ptTL()<m.tl*q;
    return `<div class="nm-card" style="--cc:${col}"><div class="nm-pic"><img data-mk="${m.id}" src="${mkArt(m)}" alt="">${m.hot?'<i class="nm-hot">POPÜLER</i>':''}</div>
      <div class="nm-in"><b class="nm-n">${m.n}</b><div class="nm-pr"><i class="nm-coin">TL</i>${tlFmt(m.tl)}${q>1?` <small>× ${q} = ${tlFmt(m.tl*q)}</small>`:''}</div><div class="nm-d">${m.d}</div>
      <div class="nm-buy">${m.bag?'':`<div class="nm-q"><button data-mq="${m.id}" data-d="-1">−</button><span>${q}</span><button data-mq="${m.id}" data-d="1">+</button></div>`}<button class="nm-btn" data-buy="${m.id}" ${poor||own?'disabled':''}>${own?'Sahipsin':'Satın Al'}</button></div></div></div>`;}).join('');}
ptMarket=function(){mkExtra();const t=PT.mtab||'one';const cnt=k=>MK.filter(m=>m.c===k).length;
  const side=MK_CAT.filter(([k])=>k!=='one').map(([k,n])=>`<button data-mtab="${k}" class="${t===k?'on':''}" style="--cc:${MK_COL[k]||'#e8c063'}"><i>${MK3_CI[k]||'◆'}</i><span>${n}</span><em>${cnt(k)}</em></button>`).join('');
  const tabs=[['tl','TL Yükle','#4caf50'],['one','Öne Çıkanlar','#e8902a'],['new','Yeni','#3a8ee0'],['deal','Fırsatlar','#d8423a']];
  return `<div class="nm"><aside class="nm-side nm-fr"><div class="nm-title"><span>NESNE</span> MARKET</div>${side}<div class="nm-bal"><small>Bakiyen</small><b><i class="nm-coin">TL</i>${tlFmt(ptTL())}</b></div></aside>
    <section class="nm-main"><div class="nm-top nm-fr">${tabs.map(([k,n,c])=>`<button ${k==='tl'?'data-go="tl"':`data-mtab="${k}"`} class="nm-tab${t===k?' on':''}" style="--tc:${c}">${n}</button>`).join('')}
      <label class="nm-s"><input id="mkS" placeholder="Nesne ara…" value="${(PT.ms||'').replace(/"/g,'&quot;')}"><span>⌕</span></label></div>
      <div class="nm-grid" id="mkGrid">${mk3Cards(t)}</div>
      <div class="nm-note">Satın alınanlar anında çantana gelir. Her gün ilk girişte 5 TL hediye. Gerçek para ile TL yükleme, ödeme altyapısı bağlanınca açılacak.</div></section></div>`;};
document.addEventListener('click',e=>{const b=e.target.closest&&e.target.closest('#portal [data-mq]');if(!b)return;e.stopPropagation();PT.mq=PT.mq||{};const id=b.dataset.mq;PT.mq[id]=clamp((PT.mq[id]||1)+(+b.dataset.d),1,99);
  const g=document.getElementById('mkGrid');if(g){const y=document.querySelector('#portal .pt-body');const sy=y&&y.scrollTop;g.innerHTML=mk3Cards(PT.mtab||'one');if(y)y.scrollTop=sy;}},true);
document.addEventListener('input',e=>{if(e.target&&e.target.id==='mkS'){PT.ms=e.target.value;const g=document.getElementById('mkGrid');if(g)g.innerHTML=mk3Cards(PT.mtab||'one');}});
// ---- Bozkurt tarzı altın çerçeveler: market, portal ve oyun pencereleri
{const st=document.createElement('style');st.textContent=`
:root{--fr1:#f3d48a;--fr2:#a8752c;--fr3:#4a3014;--frbg:#120d09}
.nm-fr,#portal .pcard,.panel,.modal .mbox,#ptModal .box{position:relative;border:1px solid #c9a24f!important;box-shadow:0 0 0 1px #000,0 0 0 3px #5a3d1a,0 0 0 4px #c9a24f88,0 14px 34px #000c,inset 0 0 28px #00000099!important;
  background-image:linear-gradient(180deg,#1d150dF2,#0e0a07F5),repeating-linear-gradient(45deg,#ffffff04 0 2px,transparent 2px 7px)!important}
.nm-fr::before,.nm-fr::after,#portal .pcard::before,#portal .pcard::after,.panel::before,.panel::after{content:"";position:absolute;width:18px;height:18px;pointer-events:none;z-index:2;
  background:linear-gradient(45deg,transparent 42%,var(--fr1) 42%,var(--fr1) 58%,transparent 58%),radial-gradient(circle at 50% 50%,var(--fr1) 0 3px,var(--fr2) 3px 5px,transparent 5px)}
.nm-fr::before,#portal .pcard::before,.panel::before{left:-7px;top:-7px}.nm-fr::after,#portal .pcard::after,.panel::after{right:-7px;bottom:-7px}
#portal .pcard.nm-card::before,#portal .pcard.nm-card::after{display:none}
.nm{display:grid;grid-template-columns:232px 1fr;gap:18px;align-items:start}
.nm-side{border-radius:6px;padding:14px 10px;display:flex;flex-direction:column;gap:4px;position:sticky;top:0}
.nm-title{font:700 19px Cinzel,serif;letter-spacing:.12em;text-align:center;color:#f3d48a;padding:4px 0 12px;margin-bottom:6px;border-bottom:1px solid #c9a24f55;text-shadow:0 2px 6px #000}
.nm-title span{color:#fff2c8}
.nm-side button{display:flex;align-items:center;gap:10px;padding:9px 10px;border-radius:4px;border:1px solid transparent;background:none;color:#d8c49a;font:600 14px/1.2 "Alegreya Sans SC",system-ui,sans-serif;cursor:pointer;text-align:left}
.nm-side button i{width:28px;height:28px;display:grid;place-items:center;border-radius:4px;font-style:normal;font-size:15px;color:var(--cc);background:radial-gradient(circle at 40% 35%,#ffffff18,#00000080);border:1px solid #c9a24f66;box-shadow:inset 0 0 8px #000}
.nm-side button span{flex:1}.nm-side button em{font:700 11px system-ui;font-style:normal;color:#e8d6a8;background:#00000080;border:1px solid #c9a24f55;border-radius:9px;padding:1px 7px}
.nm-side button:hover{background:#ffffff08;border-color:#c9a24f44}.nm-side button.on{background:linear-gradient(90deg,#c9a24f33,#c9a24f08);border-color:#c9a24f99;color:#fff2c8;box-shadow:inset 3px 0 0 var(--cc)}
.nm-bal{margin-top:10px;padding:10px;border-top:1px solid #c9a24f55;text-align:center}.nm-bal small{display:block;color:#9a8c70;font-size:12px}.nm-bal b{display:inline-flex;align-items:center;gap:6px;font:800 20px system-ui;color:#ffe08a}
.nm-coin{display:inline-grid;place-items:center;width:20px;height:20px;border-radius:50%;font:800 8.5px system-ui;font-style:normal;color:#3a2208;background:radial-gradient(circle at 35% 30%,#fff4b8,#e0a83a 55%,#7a4a12);box-shadow:0 0 6px #e0a83a88;vertical-align:middle}
.nm-top{display:flex;align-items:center;gap:8px;padding:10px;border-radius:6px;margin-bottom:14px;flex-wrap:wrap}
.nm-tab{border:1px solid #000;border-radius:4px;padding:8px 16px;font:700 13.5px "Alegreya Sans SC",system-ui,sans-serif;letter-spacing:.03em;color:#fff;cursor:pointer;text-shadow:0 1px 2px #000;
  background:linear-gradient(180deg,color-mix(in srgb,var(--tc) 85%,#fff),var(--tc) 45%,color-mix(in srgb,var(--tc) 55%,#000));box-shadow:inset 0 1px 0 #ffffff55,0 0 0 1px #c9a24f66,0 4px 10px #0008;opacity:.82}
.nm-tab:hover,.nm-tab.on{opacity:1;filter:brightness(1.12)}.nm-tab.on{box-shadow:inset 0 1px 0 #ffffff77,0 0 0 2px #f3d48a,0 0 14px color-mix(in srgb,var(--tc) 70%,transparent)}
.nm-s{margin-left:auto;display:flex;align-items:center;gap:6px;background:#00000099;border:1px solid #c9a24f77;border-radius:4px;padding:0 10px;box-shadow:inset 0 2px 6px #000}
.nm-s input{background:none;border:0;outline:0;color:#f0dcae;font:14px system-ui;width:190px;padding:8px 0}.nm-s span{color:#c9a24f;font-size:18px}
.nm-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(400px,1fr));gap:14px}
.nm-card{display:flex;gap:14px;padding:12px;border-radius:5px;background:linear-gradient(180deg,#1c140c,#0e0a07);border:1px solid #c9a24f88;box-shadow:0 0 0 1px #000,0 0 0 3px #3a2810,0 8px 20px #000a,inset 0 0 20px #000a;position:relative;transition:transform .15s,box-shadow .15s}
.nm-card:hover{transform:translateY(-2px);box-shadow:0 0 0 1px #000,0 0 0 3px #6a4a1c,0 0 18px color-mix(in srgb,var(--cc) 40%,transparent),0 12px 26px #000c}
.nm-pic{flex:none;width:128px;height:128px;border-radius:4px;overflow:hidden;position:relative;border:2px solid #c9a24f;box-shadow:0 0 0 2px #000,inset 0 0 14px #000,0 0 14px color-mix(in srgb,var(--cc) 30%,transparent);background:#0b0806}
.nm-pic img{width:100%;height:100%;object-fit:cover;display:block;transform:scale(1.3);transition:transform .3s}.nm-card:hover .nm-pic img{transform:scale(1.4)}
.nm-hot{position:absolute;left:0;right:0;bottom:0;font:800 9.5px system-ui;font-style:normal;letter-spacing:.1em;text-align:center;padding:2px 0;background:linear-gradient(180deg,#d8423acc,#8a1a12ee);color:#fff}
.nm-in{flex:1;display:flex;flex-direction:column;gap:4px;min-width:0}
.nm-n{font:700 16px "Alegreya Sans SC",system-ui,sans-serif;color:var(--cc);text-shadow:0 1px 3px #000;letter-spacing:.02em}
.nm-pr{display:flex;align-items:center;gap:6px;font:800 16px system-ui;color:#ffe08a}.nm-pr small{font:600 12px system-ui;color:#c9b88c}
.nm-d{color:#a89a7c;font-size:12.5px;line-height:1.4;flex:1}
.nm-buy{display:flex;align-items:center;gap:8px;justify-content:flex-end}
.nm-q{display:flex;align-items:center;border:1px solid #c9a24f77;border-radius:4px;overflow:hidden;background:#00000099}.nm-q button{width:28px;height:30px;border:0;background:linear-gradient(180deg,#3a2a18,#1a120a);color:#f3d48a;font:700 16px system-ui;cursor:pointer}
.nm-q button:hover{filter:brightness(1.3)}.nm-q span{min-width:30px;text-align:center;font:700 14px system-ui;color:#fff}
.nm-btn{border:1px solid #000;border-radius:4px;padding:7px 16px;font:700 13.5px "Alegreya Sans SC",system-ui,sans-serif;color:#1a1006;cursor:pointer;background:linear-gradient(180deg,#ffe6a0,#e0a83a 50%,#a8701e);box-shadow:inset 0 1px 0 #fff8,0 0 0 1px #c9a24f,0 4px 10px #0009}
.nm-btn:hover{filter:brightness(1.12)}.nm-btn:disabled{filter:grayscale(.8) brightness(.6);cursor:not-allowed}
.nm-note{margin-top:16px;padding:10px 14px;border:1px solid #c9a24f44;border-radius:4px;background:#00000066;color:#bfae88;font-size:12.5px}
.nm-empty{padding:40px;text-align:center;color:#9a8c70}
@media (max-width:900px){.nm{grid-template-columns:1fr}.nm-side{position:static;flex-direction:row;flex-wrap:wrap}.nm-title,.nm-bal{display:none}.nm-grid{grid-template-columns:1fr}.nm-s{margin-left:0;width:100%}.nm-s input{width:100%}}
#portal .pt-top{border-bottom:2px solid #c9a24f!important;box-shadow:0 1px 0 #000,0 3px 0 #5a3d1a,0 8px 24px #000a!important;background:linear-gradient(180deg,#22180e,#100b07)!important}
#portal nav button{font-family:"Alegreya Sans SC",system-ui,sans-serif!important;font-size:15px!important}
#portal nav button.on{background:linear-gradient(180deg,#c9a24f40,#c9a24f10)!important;box-shadow:inset 0 0 0 1px #c9a24f99,inset 0 -2px 0 #f3d48a!important;border-radius:4px!important}
#portal{background:radial-gradient(ellipse at 50% 0,#2a1e12,#0b0806 60%)!important}`;document.head.appendChild(st);}
