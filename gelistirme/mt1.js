// ================= MT1 v10.20: yeni binekler (Market → Binek) =================
// Ötüken TL ile alınan binek mühürleri: Kaplan, Aslan, Kar Leoparı, Bozkurt, Ruh Kurdu, Ak Geyik, Kara Boğa.
// Hepsi iskeletli ve animasyonlu (yürüyüş, dörtnal, bekleme). İnternette ücretsiz ve indirilebilir animasyonlu aslan/kaplan
// modeli bulunamadığından kedigiller oyundaki kurt iskeleti üstüne kurulur: kaplanda çizgili, leoparda benekli kürk deseni
// gölgelendiricide (pozdan bağımsız, gövdeye yapışık) çizilir, aslana kafa kemiğine bağlı gür yele eklenir.
// Ölçek: her binek, sırt yüksekliği atınkiyle aynı olacak biçimde büyütülür; böylece binici ve eyer doğru oturur.
// Mührü kullanınca binek sahiplenilir ve seçilir; çantadaki mührü tekrar kullanmak o bineğe geçer. Diğer oyuncular da görür.
const MOUNTS={
  kaplan:{n:'Kaplan',base:'Wolf',col:'#d8782a',col2:'#f6ead2',coat:1,bf:.62,tl:249,d:'Çizgili kürkü ve güçlü sıçrayışıyla bozkırın kralı.'},
  aslan:{n:'Aslan',base:'Wolf',col:'#c8963e',col2:'#efd9a6',mane:'#6a3a14',bf:.62,tl:299,d:'Gür yeleli, altın postlu savaş aslanı.'},
  leopar:{n:'Kar Leoparı',base:'Wolf',col:'#d6d6cc',col2:'#ffffff',coat:2,bf:.62,tl:229,d:'Buzul Dağları\'nın benekli, sessiz avcısı.'},
  bozkurt:{n:'Bozkurt',base:'Wolf',col:'#7d7f86',col2:'#dcdcdc',bf:.62,tl:179,d:'Türklerin atası Bozkurt; yorulmaz, sadık.'},
  ruhkurt:{n:'Ruh Kurdu',base:'Wolf',col:'#3a6aa8',col2:'#cfeeff',glow:'#7fd8ff',bf:.62,tl:349,d:'Tengri\'nin gök kurdu; ayak izlerinde ışık bırakır.'},
  akgeyik:{n:'Ak Geyik',base:'Stag',col:'#f0ebe0',col2:'#ffffff',glow:'#fff2c0',bf:.5,tl:199,d:'Efsanelerin ak geyiği; boynuzları hafifçe parlar.'},
  kaboga:{n:'Kara Boğa',base:'Bull',col:'#2a201c',col2:'#5a4436',bf:.66,tl:159,d:'Taş gibi ağır, durdurulamaz savaş boğası.'}};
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
  // eyer: atınkiyle aynı yükseklikte
  {const sd=new THREE.Group();R.body.add(sd);sd.position.set(-.05,1.36,0);const red=mat('#7a1f1a'),gold=mat('#d2a84a',{metal:1}),lea=mat('#3b2416');
    const bl=new THREE.Mesh(new THREE.BoxGeometry(.7,.04,.8),red);bl.castShadow=true;sd.add(bl);const tr=new THREE.Mesh(new THREE.BoxGeometry(.72,.014,.82),gold);tr.position.y=-.014;sd.add(tr);
    const se=new THREE.Mesh(new THREE.CylinderGeometry(.2,.22,.1,14),lea);se.scale.set(1.2,1,.95);se.position.y=.06;se.castShadow=true;sd.add(se);R.saddle=sd;}
  return R;}
// mühür kullanımı
{const ia=invAction;invAction=function(a){try{if(a==='use'){const it=getRef(sel),d=it&&ITEMS[it.id];if(d&&d.type==='mountx'){const k=d.mount;P.mounts=P.mounts||[];
    if(k!=='horse'&&!P.mounts.includes(k)){P.mounts.push(k);takeItem(it.id,1);log(`${MOUNTS[k].n} bineğin oldu!`,'gold');AU.play('level');}
    P.horse=true;P.mountK=k==='horse'?null:k;if(P.mounted){try{toggleMount();toggleMount();}catch(e){}}lastPres='';toast('Binek seçildi',(k==='horse'?'At':MOUNTS[k].n)+' · H ile bin');refreshUI&&refreshUI();try{save();}catch(e){}return;}}}catch(e){console.warn('mt',e);}return ia.apply(this,arguments);};}
