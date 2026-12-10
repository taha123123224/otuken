// ================= EQV v10.28: modüler karakter ekipman ve görünüm sistemi =================
// • Her kuşanılan eşya kendi görünüm tanımına bağlanır: kask / kukuleta, pelerin, kalkan, çizme, eldiven ve kolluk,
//   bacak zırhı, kemer, kolye, küpe ve sırt (sadak). Görünüm eşya kimliğinden ve seviyesinden kurulur; aynı seviyedeki
//   eşyalar farklı model, malzeme ve süsleme alır (yalnızca renk farkı değil).
// • Gerçek modeller: KayKit Adventurers 1.0 ve KayKit Skeletons 1.0 (Kay Lousberg, CC0) paketlerinden ayrıştırılmış
//   miğferler, kukuleta, şapkalar, pelerinler, kalkanlar ve sadak (veri/eqv_*.glb). Dosyalar ilk kullanımda yüklenir;
//   yüklenene kadar ya da yüklenemezse eski yordamsal parçalar gösterilir (güvenli yedek).
// • Parçalar görünür iskeletin kemiklerine bağlanır (baş, göğüs, ön kol, baldır, uyluk, leğen), animasyonla birlikte
//   hareket eder. Kask ölçüsü her karakterin kendi baş ölçüsünden çıkarılır; pelerin harekette geriye açılır.
// • PBR malzemeler: metal (dövme pürüz, çizik, aşınma), deri, kumaş, kemik/boynuz, ahşap; efsanevi eşyalarda ışıyan
//   rün deseni. Malzeme ve geometri paylaşılır, uzaktaki karakterlerde küçük süsler gizlenir.
// • Ağ: diğer oyuncular kuşanılan eşya kimliklerini ve görünüm seçimini görür (presence "ev").
// • Görünüm seçimi (Karakter penceresi → Görünüm): her yuva için otomatik / farklı model / gizle; kayıtla saklanır.
const EQV={src:{},busy:{},fail:{},cb:{},mat:new Map(),geo:{},head:{},ok:0,err:'',stat:{mesh:0,load:0}};
const EQV_F={bas:'eqv_bas.glb',pel:'eqv_pel.glb',kal:'eqv_kal.glb',sirt:'eqv_sirt.glb'};
// görünüm yuvaları (seçim dizisi sırası) ve adları
const EQV_SL=[['helmet','Kask / başlık'],['cape','Pelerin'],['shield','Kalkan'],['shoes','Çizme'],['brace','Eldiven / kolluk'],['neck','Kolye'],['legs','Bacak zırhı'],['back','Sırt']];
// her sınıf için kask modeli havuzu (k: KayKit düğümü, p: yordamsal)
const EQV_HELM={war:['k:h_sovalye','k:h_kemik','k:h_boynuz','p:helm'],sura:['k:h_kemik','k:h_boynuz','k:h_sovalye','p:helm'],
  nin:['k:h_kukuleta','p:helm','k:h_sovalye'],sham:['k:h_sapka','k:h_buyucu','k:h_kukuleta','p:helm']};
const EQV_CAPE=['c_sovalye','c_barbar','c_buyucu','c_haydut','c_kemik'];
const EQV_SHIELD=['s_yuvarlak','s_rozet','s_dortgen','s_diken','s_barbar'];
const EQV_HEADFIT={h_sovalye:{p:[1.1,1.06,1.08]},h_kemik:{p:[1.04,1.04,1.04]},h_boynuz:{p:[1.08,1.05,1.08]},h_buyucu:{p:[.92,1.0,.95],dy:.02},h_sapka:{p:[1,1.02,1],dy:.015},h_kukuleta:{p:[1.1,1.07,1.12]}};
const EQV_HIDEHAIR={h_sovalye:1,h_kemik:1,h_kukuleta:1,h_boynuz:1};
function eqvLoad(k,cb){if(EQV.src[k]){if(cb)cb();return;}if(EQV.fail[k])return;(EQV.cb[k]=EQV.cb[k]||[]).push(cb);if(EQV.busy[k]||typeof GLTFLoader==='undefined')return;EQV.busy[k]=1;
  const t0=performance.now();
  new GLTFLoader().load('veri/'+EQV_F[k]+'?v='+(window.OTUKEN_SURUM||''),g=>{const S={};g.scene.traverse(o=>{if(o.isMesh){const m=o.material;if(m&&m.map){m.map.colorSpace=THREE.SRGBColorSpace;m.map.anisotropy=4;}
      o.geometry.computeBoundingBox();S[o.name]={geo:o.geometry,map:m?m.map:null};}});EQV.src[k]=S;EQV.busy[k]=0;EQV.stat.load+=performance.now()-t0;
      eqvReady();for(const f of EQV.cb[k]||[])try{f&&f();}catch(e){}EQV.cb[k]=[];},undefined,e=>{EQV.fail[k]=1;EQV.busy[k]=0;EQV.err+='yükleme '+k+' ';console.warn('ekipman modeli yüklenemedi',k,e);eqvReady();});}
function eqvReady(){EQV.ok=(EQV.src.bas?1:0)+(EQV.src.pel?2:0)+(EQV.src.kal?4:0)+(EQV.src.sirt?8:0);EQV.done=Object.keys(EQV_F).every(k=>EQV.src[k]||EQV.fail[k])?1:0;}
function eqvPreload(){for(const k in EQV_F)eqvLoad(k);}
function eqvNode(name){for(const k in EQV.src){const S=EQV.src[k];if(S&&S[name])return S[name];}return null;}
// ---- eşya → görünüm: aynı yuva ve seviyede kaçıncı eşya olduğu (aynı seviyedeki eşyalar farklı model alır)
const EQV_RANK={};
function eqvRank(id){if(EQV_RANK[id]!=null)return EQV_RANK[id];const d=ITEMS[id];if(!d)return 0;const ls=Object.values(ITEMS).filter(x=>x.slot===d.slot&&(x.tier|0)===(d.tier|0)).sort((a,b)=>(a.lvl|0)-(b.lvl|0)||String(a.id).localeCompare(String(b.id)));
  for(let i=0;i<ls.length;i++)EQV_RANK[ls[i].id]=i+(arHash(d.slot)%3);return EQV_RANK[id]|0;}
function eqvGor(o){const s=String(o&&o.gor||'');const r={};EQV_SL.forEach(([k],i)=>{const c=s[i]||'0';r[k]=c==='x'?-1:/[1-9]/.test(c)?+c:0;});return r;}
function eqvPick(pool,id,sel){if(!pool.length)return null;if(sel>0)return pool[(sel-1)%pool.length];const d=ITEMS[id]||{};return pool[((d.tier|0)*2+eqvRank(id))%pool.length];}
// ---- prosedürel PBR dokular (tek seferlik, paylaşılan)
function eqvCanvas(k,draw,n=256){if(EQV.geo['t'+k])return EQV.geo['t'+k];const c=document.createElement('canvas');c.width=c.height=n;const g=c.getContext('2d');draw(g,n);const t=new THREE.CanvasTexture(c);t.wrapS=t.wrapT=THREE.RepeatWrapping;t.anisotropy=4;EQV.geo['t'+k]=t;return t;}
function eqvNoise(g,n,base,amp,count,size){g.fillStyle=base;g.fillRect(0,0,n,n);for(let i=0;i<count;i++){const v=Math.random()*amp|0;g.fillStyle=`rgba(${v},${v},${v},${.05+Math.random()*.12})`;const s=1+Math.random()*size;g.fillRect(Math.random()*n,Math.random()*n,s,s);}}
const EQV_TEX={
  scratch:()=>eqvCanvas('scr',(g,n)=>{eqvNoise(g,n,'#7a7a7a',255,1400,3);g.lineCap='round';for(let i=0;i<160;i++){const x=Math.random()*n,y=Math.random()*n,a=Math.random()*6.3,l=4+Math.random()*26;const v=Math.random()<.5?40:210;g.strokeStyle=`rgba(${v},${v},${v},${.25+Math.random()*.35})`;g.lineWidth=.6+Math.random()*.8;g.beginPath();g.moveTo(x,y);g.lineTo(x+Math.cos(a)*l,y+Math.sin(a)*l);g.stroke();}}),
  grain:()=>eqvCanvas('grn',(g,n)=>{eqvNoise(g,n,'#808080',255,5000,2.2);for(let i=0;i<40;i++){g.strokeStyle=`rgba(40,40,40,${.12+Math.random()*.15})`;g.lineWidth=.7;g.beginPath();let x=Math.random()*n,y=Math.random()*n;g.moveTo(x,y);for(let k=0;k<6;k++){x+=(Math.random()-.5)*18;y+=(Math.random()-.5)*18;g.lineTo(x,y);}g.stroke();}}),
  weave:()=>eqvCanvas('wv',(g,n)=>{g.fillStyle='#808080';g.fillRect(0,0,n,n);const s=8;for(let y=0;y<n;y+=s)for(let x=0;x<n;x+=s){const h=((x/s+y/s)%2)?1:0;const gr=g.createLinearGradient(x,y,h?x+s:x,h?y:y+s);gr.addColorStop(0,'#5a5a5a');gr.addColorStop(.5,'#b0b0b0');gr.addColorStop(1,'#5a5a5a');g.fillStyle=gr;g.fillRect(x+.5,y+.5,s-1,s-1);}eqvNoise(g,0,'#000',0,0,0);}),
  wood:()=>eqvCanvas('wd',(g,n)=>{g.fillStyle='#808080';g.fillRect(0,0,n,n);for(let i=0;i<70;i++){const y=Math.random()*n;g.strokeStyle=`rgba(${Math.random()<.5?50:190},${0},${0},0)`;g.strokeStyle=`rgba(60,60,60,${.15+Math.random()*.25})`;g.lineWidth=.6+Math.random()*1.6;g.beginPath();g.moveTo(0,y);for(let x=0;x<=n;x+=16)g.lineTo(x,y+Math.sin(x*.05+i)*3);g.stroke();}}),
  rune:()=>eqvCanvas('run',(g,n)=>{g.fillStyle='#000';g.fillRect(0,0,n,n);g.strokeStyle='#fff';g.lineWidth=3;g.lineCap='round';const c=8,s=n/c;for(let j=0;j<c;j++)for(let i=0;i<c;i++){if(Math.random()<.45)continue;const x=i*s+s*.2,y=j*s+s*.15,w=s*.6,h=s*.7;g.beginPath();g.moveTo(x+w/2,y);g.lineTo(x+w/2,y+h);
      const k=Math.random()*4|0;if(k===0){g.moveTo(x+w/2,y+h*.3);g.lineTo(x+w,y);}else if(k===1){g.moveTo(x,y+h*.2);g.lineTo(x+w/2,y+h*.5);g.lineTo(x+w,y+h*.2);}else if(k===2){g.moveTo(x+w/2,y+h*.4);g.lineTo(x,y+h*.7);}else{g.moveTo(x,y);g.lineTo(x+w,y+h*.5);}g.stroke();}},128)};
// malzeme: kind = metal | trim | leather | cloth | bone | wood | fur | gem
function eqvMat(kind,col,o={}){const k=kind+'|'+col+'|'+(o.glow||'')+'|'+(o.r||'');let m=EQV.mat.get(k);if(m)return m;
  const env=typeof ENVMAP!=='undefined'?ENVMAP:null;
  const P={metal:{m:.92,r:.34,n:'scratch',ns:.32,rep:2},trim:{m:1,r:.24,n:'scratch',ns:.18,rep:2},leather:{m:0,r:.72,n:'grain',ns:.55,rep:3},cloth:{m:0,r:.9,n:'weave',ns:.5,rep:6,ds:1},
    bone:{m:0,r:.55,n:'grain',ns:.25,rep:2},wood:{m:0,r:.78,n:'wood',ns:.5,rep:2},fur:{m:0,r:1,n:'grain',ns:1,rep:5},gem:{m:.1,r:.08,n:null}}[kind]||{m:.5,r:.5};
  m=new THREE.MeshStandardMaterial({color:col,metalness:P.m,roughness:o.r!=null?o.r:P.r,envMap:env,envMapIntensity:kind==='metal'||kind==='trim'?1.25:.6,side:P.ds?THREE.DoubleSide:THREE.FrontSide});
  if(P.n){const t=EQV_TEX[P.n]();const tt=t.clone();tt.needsUpdate=true;tt.repeat.set(P.rep,P.rep);m.bumpMap=tt;m.bumpScale=P.ns*(kind==='metal'?1.2:1.6);if(kind==='metal'||kind==='trim'){m.roughnessMap=tt;}}
  if(kind==='gem'){m.emissive=new THREE.Color(col);m.emissiveIntensity=.55;m.transparent=false;}
  if(o.glow){const r=EQV_TEX.rune().clone();r.needsUpdate=true;r.repeat.set(2,2);m.emissiveMap=r;m.emissive=new THREE.Color(o.glow);m.emissiveIntensity=1.6;}
  m.userData.eqv=1;EQV.mat.set(k,m);return m;}
// KayKit palet dokusunu sınıflandırıp eşyanın kendi malzemelerine boyayan PBR malzeme
function eqvKMat(map,sc){const k='K|'+(map?map.uuid:'')+'|'+JSON.stringify(sc);let m=EQV.mat.get(k);if(m)return m;
  m=new THREE.MeshStandardMaterial({map,metalness:1,roughness:.4,envMap:typeof ENVMAP!=='undefined'?ENVMAP:null,envMapIntensity:1.15});
  const U={uMet:{value:new THREE.Color(sc.met)},uTrim:{value:new THREE.Color(sc.trim)},uCloth:{value:new THREE.Color(sc.cloth)},uBrown:{value:new THREE.Color(sc.brown)},uDark:{value:new THREE.Color(sc.dark)},
    uBM:{value:sc.bm||0},uBR:{value:sc.br||.7},uWear:{value:sc.wear!=null?sc.wear:.5},uGlow:{value:new THREE.Color(sc.glow||'#000')},uAll:{value:sc.all||0}};
  m.onBeforeCompile=sh=>{Object.assign(sh.uniforms,U);
    sh.vertexShader='varying vec3 vEqP;\n'+sh.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\nvEqP=position;');
    sh.fragmentShader='uniform vec3 uMet,uTrim,uCloth,uBrown,uDark,uGlow;uniform float uBM,uBR,uWear,uAll;varying vec3 vEqP;\n'+
      'float eqH(vec3 p){return fract(sin(dot(p,vec3(12.9898,78.233,37.719)))*43758.5453);}\nfloat eqN(vec3 p){vec3 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(mix(eqH(i),eqH(i+vec3(1,0,0)),f.x),mix(eqH(i+vec3(0,1,0)),eqH(i+vec3(1,1,0)),f.x),f.y),mix(mix(eqH(i+vec3(0,0,1)),eqH(i+vec3(1,0,1)),f.x),mix(eqH(i+vec3(0,1,1)),eqH(i+vec3(1,1,1)),f.x),f.y),f.z);}\n'+
      sh.fragmentShader.replace('#include <map_fragment>',`#include <map_fragment>
        float eqM=0.,eqR=.6;vec3 eqE=vec3(0.);
        {vec3 c=diffuseColor.rgb;float l=dot(c,vec3(.299,.587,.114));float mx=max(c.r,max(c.g,c.b)),mn=min(c.r,min(c.g,c.b));float sat=(mx-mn)/max(mx,.001);
         float sh=clamp(l/.42,.55,1.45);float n1=eqN(vEqP*14.),n2=eqN(vEqP*55.);
         vec3 o;
         if(uAll>.5){o=uCloth*clamp(l/.35,.6,1.4);eqM=0.;eqR=.88;}
         else if(l<.14){o=uDark*(.8+n2*.4);eqM=0.;eqR=.85;}
         else if(sat<.17){o=uMet*sh*(.85+n1*.3);eqM=.95;eqR=.22+n2*.25+uWear*.18*n1;o*=1.-uWear*.25*smoothstep(.55,.9,n1);}
         else if(sat>.45&&c.r>c.b&&c.g>c.b*1.2&&l>.28){o=uTrim*sh;eqM=1.;eqR=.2+n2*.12;}
         else if(sat<.5&&c.r>=c.g&&c.g>=c.b){o=uBrown*sh*(.85+n2*.3);eqM=uBM;eqR=uBR+n2*.12;}
         else{o=uCloth*sh*(.9+n2*.15);eqM=0.;eqR=.88;}
         diffuseColor.rgb=o;
         eqE=uGlow*eqM*smoothstep(.62,.7,eqN(vEqP*vec3(30.,6.,30.)))*step(.5,eqM);}`)
      .replace('#include <roughnessmap_fragment>','#include <roughnessmap_fragment>\nroughnessFactor=eqR;')
      .replace('#include <metalnessmap_fragment>','#include <metalnessmap_fragment>\nmetalnessFactor=eqM;')
      .replace('#include <emissivemap_fragment>','#include <emissivemap_fragment>\ntotalEmissiveRadiance+=eqE;');};
  m.customProgramCacheKey=()=>'eqvK';m.userData.eqv=1;EQV.mat.set(k,m);return m;}
// eşyanın malzeme düzeni: seviye metali, efsanevi ışıltı, eşyaya özgü kumaş rengi
function eqvScheme(id,plus){const d=ITEMS[id]||{};const t=Math.min(8,d.tier|0),h=arHash(id||'x'),MT=EQ_MET[t]||EQ_MET[1],pal=AR_PAL[h%AR_PAL.length];
  const leg=t>=7||(plus|0)>=9;return {t,h,leg,met:MT.b,trim:MT.t,cloth:pal[0],lea:pal[1],brown:pal[1],dark:'#1e1a1a',glow:leg?TIER_COL[t]||'#9fe8ff':(plus|0)>=7?'#ffb24a':null,wear:Math.max(0,.7-t*.09)};}
// ---- yerleşim yardımcıları
const _eqW=b=>b.getWorldPosition(new THREE.Vector3());
function eqvInfl(o){try{const lx=arLook(o);return Math.max(0,(AR.inflCls[o.cls]||.015)+(AR.bulk[lx.bulk]||0));}catch(e){return 0;}}
function eqvFrame(R){const B=R.hc.bones;R.root.updateMatrixWorld(true);const pL=_eqW(B.upperarm_l),pR=_eqW(B.upperarm_r),up=new THREE.Vector3(0,1,0);
  const latL=pL.clone().sub(pR).setY(0).normalize(),fwd=new THREE.Vector3().crossVectors(latL,up).normalize();return {pL,pR,up,latL,fwd,sc:pL.distanceTo(pR)/.36,shw:pL.distanceTo(pR)};}
// baş kutusu (headG uzayında, saç ayrı) — her beden/saç için bir kez ölçülür
function eqvHeadBox(R,lk){const H=R.hc,g=H.headG;if(!g)return null;const key=H.sx+'|'+String(lk||'').split('.').slice(0,2).join('.');if(EQV.head[key])return EQV.head[key];
  R.root.updateMatrixWorld(true);const box=new THREE.Box3(),hb=new THREE.Box3(),v=new THREE.Vector3();
  for(const m of H.skinned){const mn=(m.material&&m.material.name)||'';if(/Eye/i.test(mn)||!m.skeleton)continue;const bi=m.skeleton.bones.findIndex(b=>b.name==='Head'||/mixamorig:?Head$/.test(b.name));if(bi<0)continue;
    const G=m.geometry,si=G.attributes.skinIndex,sw=G.attributes.skinWeight;if(!si)continue;const n=si.count,hair=/Hair/i.test(mn)||/hair/i.test(m.name);
    const step=n>8000?2:1;for(let i=0;i<n;i+=step){let w=0;if(si.getX(i)===bi)w+=sw.getX(i);if(si.getY(i)===bi)w+=sw.getY(i);if(si.getZ(i)===bi)w+=sw.getZ(i);if(si.getW(i)===bi)w+=sw.getW(i);if(w<.55)continue;
      v.fromBufferAttribute(G.attributes.position,i);m.applyBoneTransform(i,v);v.applyMatrix4(m.matrixWorld);g.worldToLocal(v);(hair?hb:box).expandByPoint(v);}}
  if(box.isEmpty())return null;const r={c:box.getCenter(new THREE.Vector3()),s:box.getSize(new THREE.Vector3()),hairTop:hb.isEmpty()?box.max.y:hb.max.y};EQV.head[key]=r;return r;}
function eqvKMesh(name,sc){const n=eqvNode(name);if(!n)return null;const m=new THREE.Mesh(n.geo,eqvKMat(n.map,sc));m.castShadow=true;m.frustumCulled=false;EQV.stat.mesh++;return m;}
const eqvG=(k,f)=>EQV.geo[k]||(EQV.geo[k]=f());
// ---- yuvalar
function eqvHelmet(R,o,gor,E){const id=o.hel;if(!id||gor.helmet<0)return;const pool=EQV_HELM[o.cls]||EQV_HELM.war;const pk=eqvPick(pool,id,gor.helmet);if(!pk||pk==='p:helm')return;
  const nm=pk.slice(2);const sc=eqvScheme(id,o.hplus);const box=eqvHeadBox(R,o.lk);if(!box)return;
  const mesh=eqvKMesh(nm,{met:sc.met,trim:sc.trim,cloth:sc.cloth,brown:nm==='h_boynuz'?'#e8dcc0':sc.lea,bm:0,br:nm==='h_boynuz'?.5:.7,dark:nm==='h_boynuz'?'#3a2a20':sc.dark,glow:sc.glow,wear:sc.wear});if(!mesh)return;
  const F=EQV_HEADFIT[nm]||{p:[1.06,1.05,1.06]};const G=new THREE.Group();G.position.copy(box.c);G.position.y+=(F.dy||0)*box.s.y;G.scale.set(box.s.x*F.p[0],box.s.y*F.p[1],box.s.z*F.p[2]);G.add(mesh);
  // efsanevi / yüksek seviye süsleri: tepe tüyü, taç dikenleri
  if(sc.t>=5&&nm!=='h_buyucu'&&nm!=='h_sapka'){const pl=eqvMat(sc.leg?'cloth':'cloth',sc.leg?'#d8302a':sc.cloth);const crest=new THREE.Group();crest.position.set(0,.58,-.05);G.add(crest);
    for(let i=0;i<7;i++){const f=new THREE.Mesh(eqvG('plume',()=>new THREE.ConeGeometry(.05,.42,6)),pl);f.position.set(0,.06,-.06*i);f.rotation.x=-.9-i*.12;f.scale.set(.6,1,1.4);crest.add(f);}E.detail.push(crest);}
  if(sc.leg){const tm=eqvMat('trim',sc.trim,{glow:sc.glow});for(let i=0;i<5;i++){const a=(i-2)*.32;const sp=new THREE.Mesh(eqvG('crn',()=>new THREE.ConeGeometry(.035,.26,6)),tm);sp.position.set(Math.sin(a)*.5,.42,Math.cos(a)*.5);sp.rotation.set(Math.cos(a)*.35,0,-Math.sin(a)*.35);G.add(sp);}}
  R.hc.headG.add(G);E.parts.push(G);E.helm=nm;
  // eski yordamsal kask/boynuz/tüy gizlenir; saç kaskın içinde kalırsa gizlenir
  for(const c of R.hc.headG.children)if(c!==G&&!c.userData.eqv&&!(c.material&&c.material.isMeshBasicMaterial))c.visible=false;G.userData.eqv=1;
  {const Hb=R.hc.bones.Head;if(Hb)for(const c of Hb.children)if(c!==R.hc.headG&&!c.isBone&&!c.userData.eqv)c.visible=false;}
  if(EQV_HIDEHAIR[nm])for(const m of R.hc.skinned){if(/Hair/i.test((m.material&&m.material.name)||'')||/hair/i.test(m.name)){if(!/beard/i.test(m.name))m.visible=false;}}
  if(o.cls==='nin')for(const m of R.hc.skinned)if(/hood/i.test(m.name))m.visible=false;}
function eqvCape(R,o,gor,E,F){const id=o.arm;if(!id||gor.cape<0)return;const d=ITEMS[id]||{};const sc=eqvScheme(id,o.aplus);
  if(gor.cape===0&&(sc.t<2||R.hc.tk))return;// pelerin ikinci seviye zırhla gelir (istenirse görünümden açılır)
  const nm=eqvPick(EQV_CAPE,id,gor.cape);const mesh=eqvKMesh(nm,{met:sc.met,trim:sc.trim,cloth:sc.cloth,brown:sc.cloth,dark:sc.dark,all:1});if(!mesh)return;
  const B=R.hc.bones;if(!B.spine_03||!B.calf_l)return;const ch=_eqW(B.spine_03),kn=_eqW(B.calf_l),nk0=B.neck_01?_eqW(B.neck_01):ch;const L=Math.max(.5,nk0.y-kn.y);
  const sx=F.shw*1.3/2.29,sy=L/2.69,sz=sx*.55;const G=new THREE.Group(),piv=new THREE.Group();G.add(piv);
  mesh.scale.set(sx,sy,sz);mesh.position.set(0,-.62*sy,0);piv.add(mesh);piv.position.set(0,.05*F.sc,-.075*F.sc+.103*sz);
  // yaka tokaları
  const tm=eqvMat('trim',sc.trim);for(const s of [-1,1]){const b=new THREE.Mesh(eqvG('clasp',()=>new THREE.CylinderGeometry(.022,.022,.012,12)),tm);b.rotation.x=Math.PI/2;b.position.set(s*F.shw*.36,.05*F.sc,.03*F.sc);G.add(b);E.detail.push(b);}
  const nk=B.neck_01?_eqW(B.neck_01):ch.clone().add(F.up.clone().multiplyScalar(.15*F.sc));arAttach(R,B.spine_03,G,new THREE.Vector3(ch.x,nk.y-.1*F.sc,ch.z),[F.latL,F.up,F.fwd]);E.parts.push(G);E.cape=piv;}
function eqvShield(R,o,gor,E,F){const id=o.shd;if(!id||gor.shield<0)return;const B=R.hc.bones;const sc=eqvScheme(id,o.splus);const nm=eqvPick(EQV_SHIELD,id,gor.shield);
  const mesh=eqvKMesh(nm,{met:sc.met,trim:sc.trim,cloth:sc.cloth,brown:sc.t>=4?'#3a2418':'#6a4a2a',bm:0,br:.75,dark:sc.dark,glow:sc.glow,wear:sc.wear});if(!mesh)return;
  const G=new THREE.Group();const S=(o.cls==='war'?.56:.48)*F.sc;mesh.scale.setScalar(S);G.add(mesh);
  // kalkan göbeği ve efsanevi amblem
  const boss=new THREE.Mesh(eqvG('boss',()=>new THREE.SphereGeometry(.05,16,10,0,Math.PI*2,0,Math.PI/2)),eqvMat('trim',sc.trim,{glow:sc.leg?sc.glow:null}));boss.rotation.x=Math.PI/2;boss.position.z=.2*S;boss.scale.setScalar(F.sc*(sc.t>=3?1.2:.9));G.add(boss);E.detail.push(boss);
  const two=new Set(['big','gaxe']).has(o.wsub);
  if((two||o.mounted)&&R.hc.tk)return;// Tripo gövdesinde sırta asılı kalkan gösterilmez
  if(two||o.mounted){const ch=_eqW(B.spine_03);G.rotation.z=.25;arAttach(R,B.spine_03,G,ch.clone().add(F.fwd.clone().multiplyScalar(-.2*F.sc)).add(F.up.clone().multiplyScalar(-.02)),[F.latL.clone().negate(),F.up,F.fwd.clone().negate()]);}
  else{if(!B.lowerarm_l||!B.hand_l)return;const a=_eqW(B.lowerarm_l),b=_eqW(B.hand_l);const dir=b.clone().sub(a).normalize();const y=dir.clone().negate();
    let z=F.up.clone().sub(dir.clone().multiplyScalar(F.up.dot(dir)));if(z.lengthSq()<1e-4)z=F.latL.clone();z.normalize();const x=new THREE.Vector3().crossVectors(y,z).normalize();
    arAttach(R,B.lowerarm_l,G,a.clone().lerp(b,.5).add(z.clone().multiplyScalar(.075*F.sc)),[x,y,z]);}
  E.parts.push(G);}
// ön kol ve baldır parçaları (kemik yönünde silindir aileleri)
function eqvLimb(R,b0,b1,F,build,t0=.5){if(!b0||!b1)return null;const a=_eqW(b0),b=_eqW(b1);const dir=b.clone().sub(a);const L=dir.length();dir.normalize();const G=new THREE.Group();build(G,L);
  const x=new THREE.Vector3().crossVectors(dir,F.fwd).normalize(),z=new THREE.Vector3().crossVectors(x,dir).normalize();arAttach(R,b0,G,a.clone().lerp(b,t0),[x,dir,z]);return G;}
function eqvShoes(R,o,gor,E,F){const id=o.sho;if(!id||gor.shoes<0)return;const B=R.hc.bones;const sc=eqvScheme(id,o.shplus);const v=gor.shoes>0?(gor.shoes-1)%5:(sc.t+eqvRank(id))%5;
  const lea=eqvMat('leather',sc.lea),met=eqvMat('metal',sc.met),tr=eqvMat('trim',sc.trim,{glow:sc.leg?sc.glow:null}),fur=eqvMat('fur','#7a6248');const r=.064*F.sc+eqvInfl(o)*1.15;
  for(const s of ['l','r']){const G=eqvLimb(R,B['calf_'+s],B['foot_'+s],F,(G,L)=>{
      const shaft=new THREE.Mesh(eqvG('bsh'+v,()=>new THREE.CylinderGeometry(1.06,.92,1,16,1,true)),v>=2?met:lea);shaft.material.side=THREE.DoubleSide;shaft.scale.set(r,L*.62,r*1.08);shaft.position.y=L*.12;G.add(shaft);
      if(v===0){for(let i=0;i<4;i++){const st=new THREE.Mesh(eqvG('strap',()=>new THREE.TorusGeometry(1,.06,5,18)),eqvMat('leather','#2a1a10'));st.rotation.x=Math.PI/2;st.scale.set(r*1.08,r*1.15,r);st.position.y=-L*.16+i*L*.13;G.add(st);E.detail.push(st);}}
      if(v===1){const cuff=new THREE.Mesh(eqvG('fcuff',()=>new THREE.TorusGeometry(1,.32,8,18)),fur);cuff.rotation.x=Math.PI/2;cuff.scale.set(r*1.08,r*1.15,r*1.2);cuff.position.y=L*.43;G.add(cuff);}
      if(v>=2){const knee=new THREE.Mesh(eqvG('knee',()=>new THREE.SphereGeometry(1,14,10,0,Math.PI*2,0,Math.PI*.5)),met);knee.rotation.x=Math.PI/2;knee.scale.set(r*1.05,r*1.2,r*.9);knee.position.set(0,L*.46,r*.75);G.add(knee);
        const rim=new THREE.Mesh(eqvG('brim',()=>new THREE.TorusGeometry(1,.05,6,20)),tr);rim.rotation.x=Math.PI/2;rim.scale.set(r*1.08,r*1.16,r);rim.position.y=L*.43;G.add(rim);}
      if(v===3){for(let i=0;i<3;i++){const sp=new THREE.Mesh(eqvG('bspk',()=>new THREE.ConeGeometry(.012,.05,6)),tr);sp.position.set(0,L*(.3-i*.14),r*1.05);sp.rotation.x=Math.PI/2.4;G.add(sp);E.detail.push(sp);}}
      if(v===4){const w=new THREE.Mesh(eqvG('bwing',()=>{const sh=new THREE.Shape();sh.moveTo(0,0);sh.quadraticCurveTo(.05,.07,.015,.13);sh.quadraticCurveTo(-.01,.07,-.02,.01);return new THREE.ExtrudeGeometry(sh,{depth:.006,bevelEnabled:false});}),tr);w.position.set(s==='l'?r:-r,L*.3,0);w.rotation.y=s==='l'?Math.PI/2:-Math.PI/2;G.add(w);}
    },.62);if(G)E.parts.push(G);
    // ayak burnu kaplaması
    if(B['ball_'+s]||B['foot_'+s]){const ft=B['foot_'+s],bl=B['ball_'+s];if(ft&&bl&&v>=2){const T=eqvLimb(R,ft,bl,F,(G,L)=>{const c=new THREE.Mesh(eqvG('toe',()=>new THREE.SphereGeometry(1,12,8,0,Math.PI*2,0,Math.PI*.55)),met);c.scale.set(r*.95,L*.8,r*.8);c.position.y=0;c.rotation.x=0;G.add(c);},.4);if(T)E.parts.push(T);}}}
  E.noCalf=1;}
function eqvBrace(R,o,gor,E,F){const id=o.brc;if(!id||gor.brace<0)return;const B=R.hc.bones;const sc=eqvScheme(id,o.bplus);const v=gor.brace>0?(gor.brace-1)%5:(sc.t+eqvRank(id)+1)%5;
  const lea=eqvMat('leather',sc.lea),met=eqvMat('metal',sc.met),tr=eqvMat('trim',sc.trim,{glow:sc.leg?sc.glow:null}),gem=eqvMat('gem',TIER_COL[sc.t]||'#9fe8ff');const r=.046*F.sc;
  for(const s of ['l','r']){if(s==='l'&&o.shd&&gor.shield>=0&&!new Set(['big','gaxe']).has(o.wsub)&&v<2)continue;
    const G=eqvLimb(R,B['lowerarm_'+s],B['hand_'+s],F,(G,L)=>{const body=new THREE.Mesh(eqvG('vb'+(v>=2?1:0),()=>new THREE.CylinderGeometry(1.1,.92,1,14,1,true)),v>=2?met:lea);body.material.side=THREE.DoubleSide;body.scale.set(r,L*.6,r*1.05);G.add(body);
      if(v===0){for(let i=0;i<5;i++){const x=new THREE.Mesh(eqvG('lace',()=>new THREE.BoxGeometry(1,.15,.15)),eqvMat('leather','#1e140c'));x.scale.set(r*.9,r,r);x.position.set(0,-L*.22+i*L*.11,r*1.02);x.rotation.z=i%2?.5:-.5;G.add(x);E.detail.push(x);}}
      if(v>=1){const cf=new THREE.Mesh(eqvG('gcuff',()=>new THREE.CylinderGeometry(1.35,1.05,1,14,1,true)),v>=2?met:lea);cf.material.side=THREE.DoubleSide;cf.scale.set(r,L*.14,r*1.05);cf.position.y=L*.37;G.add(cf);}
      if(v>=2){for(const y of [-.3,.3]){const rg=new THREE.Mesh(eqvG('vrg',()=>new THREE.TorusGeometry(1,.06,6,18)),tr);rg.rotation.x=Math.PI/2;rg.scale.set(r*1.12,r*1.17,r);rg.position.y=y*L*.6;G.add(rg);}}
      if(v===3){for(let i=0;i<3;i++){const sp=new THREE.Mesh(eqvG('vspk',()=>new THREE.ConeGeometry(.01,.045,6)),tr);sp.position.set(r*1.05,-L*.15+i*L*.15,0);sp.rotation.z=-Math.PI/2;G.add(sp);E.detail.push(sp);}}
      if(v===4||sc.leg){const gm=new THREE.Mesh(eqvG('vgem',()=>new THREE.OctahedronGeometry(.018,0)),gem);gm.position.set(0,0,r*1.12);G.add(gm);}
    },.55);if(G)E.parts.push(G);}
  E.noFore=1;}
function eqvLegs(R,o,gor,E,F){const id=o.arm;if(!id||gor.legs<0)return;const sc=eqvScheme(id,o.aplus);if(gor.legs===0&&(sc.t<2||o.cls==='sham'))return;const B=R.hc.bones;
  const plate=o.cls==='war'||o.cls==='sura';const met=eqvMat(plate?'metal':'leather',plate?sc.met:sc.lea),tr=eqvMat('trim',sc.trim);const r=.09*F.sc+eqvInfl(o)*1.15;const v=gor.legs>0?(gor.legs-1)%3:(sc.h+sc.t)%3;
  for(const s of ['l','r']){const G=eqvLimb(R,B['thigh_'+s],B['calf_'+s],F,(G,L)=>{
      const N=v===0?3:v===1?4:2;for(let i=0;i<N;i++){const p=new THREE.Mesh(eqvG('cuis'+N,()=>new THREE.CylinderGeometry(1,1,1,14,1,true,-Math.PI*.42,Math.PI*.84)),met);p.material.side=THREE.DoubleSide;
        p.scale.set(r*(1.08-i*.02),L*(.6/N)*1.15,r*1.12);p.position.y=L*(.28-i*(.6/N));G.add(p);if(sc.t>=4){for(const a of [-.9,0,.9]){const rv=new THREE.Mesh(eqvG('rivet',()=>new THREE.SphereGeometry(1,6,4)),tr);rv.scale.setScalar(r*.07);rv.position.set(Math.sin(a)*r*1.13,p.position.y,Math.cos(a)*r*1.2);G.add(rv);E.detail.push(rv);}}}
    },.42);if(G)E.parts.push(G);}}
function eqvNeck(R,o,gor,E,F){const id=o.nck;if(!id||gor.neck<0)return;const B=R.hc.bones;if(!B.spine_03)return;const sc=eqvScheme(id,o.nplus);const v=gor.neck>0?(gor.neck-1)%5:(sc.t+eqvRank(id))%5;
  const tr=eqvMat('trim',sc.trim),gem=eqvMat('gem',TIER_COL[sc.t]||'#9fe8ff');const G=new THREE.Group();const s=F.sc;
  const ch=new THREE.Mesh(eqvG('chain',()=>new THREE.TorusGeometry(.085,.004,5,32)),tr);ch.rotation.x=Math.PI/2-.55;ch.scale.set(s,s*1.1,s);G.add(ch);
  const pd=new THREE.Group();pd.position.set(0,-.07*s,.085*s);G.add(pd);
  if(v===0){const t=new THREE.Mesh(eqvG('tooth',()=>new THREE.ConeGeometry(.012,.05,8)),eqvMat('bone','#e8dcc0'));t.rotation.x=Math.PI;t.scale.setScalar(s);pd.add(t);}
  else if(v===1){const d=new THREE.Mesh(eqvG('sun',()=>new THREE.CylinderGeometry(.026,.026,.006,16)),tr);d.rotation.x=Math.PI/2;d.scale.setScalar(s);pd.add(d);for(let i=0;i<8;i++){const ry=new THREE.Mesh(eqvG('ray',()=>new THREE.ConeGeometry(.005,.018,4)),tr);const a=i/8*Math.PI*2;ry.position.set(Math.cos(a)*.034*s,Math.sin(a)*.034*s,0);ry.rotation.z=a-Math.PI/2;ry.scale.setScalar(s);pd.add(ry);}}
  else if(v===2){const m=new THREE.Mesh(eqvG('wolf',()=>new THREE.ConeGeometry(.022,.045,3)),tr);m.rotation.set(Math.PI,0,0);m.scale.setScalar(s);pd.add(m);const e=new THREE.Mesh(eqvG('vgem',()=>new THREE.OctahedronGeometry(.018,0)),gem);e.scale.setScalar(.5*s);e.position.z=.008*s;pd.add(e);}
  else if(v===3){const g=new THREE.Mesh(eqvG('vgem',()=>new THREE.OctahedronGeometry(.018,0)),gem);g.scale.set(s,1.5*s,s);pd.add(g);const f=new THREE.Mesh(eqvG('setr',()=>new THREE.TorusGeometry(.02,.004,5,16)),tr);f.scale.setScalar(s);pd.add(f);}
  else{const k=new THREE.Mesh(eqvG('knot',()=>new THREE.TorusKnotGeometry(.016,.005,40,6)),eqvMat('trim',sc.trim,{glow:sc.glow||'#ffb24a'}));k.scale.setScalar(s);pd.add(k);}
  const c=_eqW(B.spine_03);arAttach(R,B.spine_03,G,c.clone().add(F.up.clone().multiplyScalar(.15*s)).add(F.fwd.clone().multiplyScalar(.01*s)),[F.latL,F.up,F.fwd]);E.parts.push(G);E.detail.push(pd);}
function eqvEar(R,o,gor,E){const id=o.ear;if(!id||!R.hc.headG||E.helm)return;const sc=eqvScheme(id,0);const box=eqvHeadBox(R,o.lk);if(!box)return;const tr=eqvMat('trim',sc.trim);
  for(const s of [-1,1]){const r=new THREE.Mesh(eqvG('earr',()=>new THREE.TorusGeometry(.009,.0022,5,14)),tr);r.position.set(box.c.x+s*box.s.x*.5,box.c.y-box.s.y*.12,box.c.z+box.s.z*.02);r.rotation.y=Math.PI/2;R.hc.headG.add(r);r.userData.eqv=1;E.parts.push(r);E.detail.push(r);}}
function eqvBack(R,o,gor,E,F){if(gor.back<0)return;if(!(o.cls==='nin'||gor.back>0))return;const B=R.hc.bones;if(!B.spine_03)return;const q=eqvKMesh(gor.back===2?'b_ok':'b_sadak',{met:'#8a8f96',trim:'#c9a24a',cloth:'#3a2a1e',brown:'#5a3a22',bm:0,br:.7,dark:'#1e1a18'});if(!q)return;
  const G=new THREE.Group();q.scale.setScalar(.6*F.sc);q.rotation.z=-.45;G.add(q);const c=_eqW(B.spine_03);arAttach(R,B.spine_03,G,c.clone().add(F.fwd.clone().multiplyScalar(-.17*F.sc)).add(F.up.clone().multiplyScalar(-.02)),[F.latL,F.up,F.fwd]);E.parts.push(G);}
// ---- ana uygulama
function eqvApply(R,o){if(!R||!R.hc||!o||!o.pc)return;const H=R.hc;const B=H.bones;if(!B.upperarm_l||!B.upperarm_r)return;
  const E=R.eqv={parts:[],detail:[],helm:null,cape:null,lod:1,t:0};const gor=eqvGor(o);const F=eqvFrame(R);
  for(const f of (H.tk?[eqvHelmet,eqvCape,eqvShield,eqvNeck]:[eqvHelmet,eqvCape,eqvShield,eqvShoes,eqvBrace,eqvLegs,eqvNeck,eqvEar,eqvBack]))try{f(R,o,gor,E,F);}catch(e){console.warn('ekipman',f.name,e);EQV.err=(EQV.err||'')+f.name+':'+e.message+' ';}
  for(const p of E.parts)p.traverse(k=>{if(k.isMesh){k.castShadow=true;k.frustumCulled=false;}});}
// her kare: pelerin hareketi, uzaklığa göre ayrıntı (LOD)
const _eqvP=new THREE.Vector3();
{const hp=hcPose;hcPose=function(R){hp(R);const E=R.eqv;if(!E)return;const now=performance.now();if(E.t&&now-E.t<4)return;
  if(E.cape){R.root.getWorldPosition(_eqvP);const dt=Math.min(.1,Math.max(.001,(now-(E.t||now))/1000))||.016;let v=0;if(E.lp)v=Math.hypot(_eqvP.x-E.lp.x,_eqvP.z-E.lp.z)/dt;E.lp=E.lp||new THREE.Vector3();E.lp.copy(_eqvP);
    const tgt=.02+Math.min(.75,v*.075)+Math.sin(now*.0021+(R.root.id||0))*.025;E.ca=(E.ca==null?tgt:E.ca+(tgt-E.ca)*Math.min(1,dt*5));E.cape.rotation.x=E.ca;}
  E.t=now;if(((E.n=(E.n||0)+1)&15)===0&&typeof CAM3!=='undefined'){R.root.getWorldPosition(_eqvP);const far=_eqvP.distanceTo(CAM3.position)>34;if(far!==!E.lod){E.lod=far?0:1;for(const d of E.detail)d.visible=!far;}}};}
{const bh=buildHero;buildHero=function(o){let o2=o;try{if(o&&o.pc&&o.hel&&EQV.src.bas){const g=eqvGor(o);const pk=eqvPick(EQV_HELM[o.cls]||EQV_HELM.war,o.hel,g.helmet);if(g.helmet<0||(pk&&pk!=='p:helm'))o2=Object.assign({},o,{helm:0});}
    if(o&&o.pc&&(o.sho||o.brc))o2=Object.assign({},o2,{_noCalf:o.sho&&eqvGor(o).shoes>=0?1:0,_noFore:o.brc&&eqvGor(o).brace>=0?1:0});}catch(e){}
  const R=bh(o2);try{if(R&&R.hc&&o&&o.pc){if(!EQV.done)eqvPreload();eqvApply(R,o);}}catch(e){console.warn('ekipman',e);EQV.err+=e.message+' ';}return R;};}
// ---- görünüm verisi: oyuncu, ağ, kayıt
function eqvMine(){const e=P.eq||{},g=k=>e[k]?e[k].id:null,p=k=>e[k]?e[k].plus|0:0;return {hel:g('helmet'),shd:g('shield'),sho:g('shoes'),brc:g('brace'),nck:g('neck'),ear:g('ear'),hplus:p('helmet'),splus:p('shield'),shplus:p('shoes'),bplus:p('brace'),nplus:p('neck'),gor:typeof P.gor==='string'?P.gor:'',eqv:EQV.done?EQV.ok:0,mounted:P.mounted?1:0};}
{const ap=appearP;appearP=function(){const o=ap.apply(this,arguments);try{Object.assign(o,eqvMine());}catch(e){}return o;};}
function eqvPres(){try{const e=P.eq||{},g=k=>e[k]?e[k].id:0;return [g('armor'),g('helmet'),g('shield'),g('shoes'),g('brace'),g('neck'),g('ear'),String(P.gor||'').slice(0,8)];}catch(e){return null;}}
const EQV_PSLOT=['armor','helmet','shield','shoes','brace','neck','ear'];
function eqvParse(a){if(!Array.isArray(a))return null;const r=[];for(let i=0;i<7;i++){const id=typeof a[i]==='string'?a[i].slice(0,24):0;r.push(id&&ITEMS[id]&&ITEMS[id].slot===EQV_PSLOT[i]?id:0);}r.push(typeof a[7]==='string'?a[7].replace(/[^0-9x]/g,'').slice(0,8):'');return r;}
{const ao=appearO;appearO=function(x){const o=ao(x);try{const e=x&&x.ev;if(e){o.arm=e[0]||null;o.hel=e[1]||null;o.shd=e[2]||null;o.sho=e[3]||null;o.brc=e[4]||null;o.nck=e[5]||null;o.ear=e[6]||null;o.gor=e[7]||'';o.eqv=EQV.done?EQV.ok:0;o.mounted=x.mt?1:0;
      if(o.hel){const h=ITEMS[o.hel];o.helm=h?(h.tier>=2?2:1):0;o.helmCol=h?TIER_COL[h.tier]:null;}}}catch(err){}return o;};}
// ---- Görünüm penceresi (Karakter penceresinin altında)
function eqvGorSet(i,c){let s=String(P.gor||'');while(s.length<EQV_SL.length)s+='0';s=s.slice(0,i)+c+s.slice(i+1);P.gor=s.replace(/0+$/,'');try{save();}catch(e){}}
function eqvPool(k){const c=P.cls;return k==='helmet'?(EQV_HELM[c]||EQV_HELM.war).length:k==='cape'?EQV_CAPE.length:k==='shield'?EQV_SHIELD.length:k==='legs'?3:k==='back'?2:5;}
function eqvSlotItem(k){const e=P.eq||{};return k==='cape'||k==='legs'?e.armor:k==='back'?{id:'-'}:e[k];}
{const rc=renderChar;renderChar=function(){rc.apply(this,arguments);try{const el=document.getElementById('b-char');if(!el)return;const g=eqvGor({gor:P.gor});
  let h='<div class="eqv-box"><div class="eqv-h">Görünüm</div>';
  EQV_SL.forEach(([k,n],i)=>{const it=eqvSlotItem(k);const v=g[k];const lab=v<0?'Gizli':v===0?'Otomatik':'Model '+v;const dis=!it&&k!=='back'?' dis':'';
    h+=`<div class="eqv-r${dis}"><span>${n}</span><div class="eqv-c"><button data-eqv="${i}" data-d="-1" aria-label="Önceki">‹</button><b>${lab}</b><button data-eqv="${i}" data-d="1" aria-label="Sonraki">›</button><button data-eqv="${i}" data-d="x" class="eqv-x" title="Gizle / göster">${v<0?'Göster':'Gizle'}</button></div></div>`;});
  h+=`<div class="eqv-n">Seçimler kaydedilir ve diğer oyuncular da görür. ${EQV.done?'':'Modeller yükleniyor…'}</div></div>`;el.insertAdjacentHTML('beforeend',h);
  if(!el._eqv){el._eqv=1;el.addEventListener('click',ev=>{const b=ev.target.closest('[data-eqv]');if(!b)return;ev.stopPropagation();const i=+b.dataset.eqv,k=EQV_SL[i][0];const g=eqvGor({gor:P.gor});let v=g[k];const n=eqvPool(k);
    if(b.dataset.d==='x')v=v<0?0:-1;else{v=v<0?0:v+(+b.dataset.d);if(v>n)v=0;if(v<0)v=n;}eqvGorSet(i,v<0?'x':String(v));try{AU.play('click');}catch(_){}try{renderChar();}catch(_){}},true);}}catch(e){console.warn('görünüm',e);}};}
{const st=document.createElement('style');st.textContent=`.eqv-box{margin-top:10px;border-top:1px solid rgba(201,162,74,.35);padding-top:8px}.eqv-h{font:700 13px 'Alegreya SC',serif;color:#e8c77a;letter-spacing:.04em;margin-bottom:6px}
.eqv-r{display:flex;align-items:center;justify-content:space-between;gap:6px;padding:3px 0;font-size:12px;color:#d8ccb4}.eqv-r.dis{opacity:.45}.eqv-c{display:flex;align-items:center;gap:4px}
.eqv-c b{min-width:70px;text-align:center;font-weight:600;color:#f2e6c8}.eqv-c button{background:linear-gradient(#3a2e22,#241b14);border:1px solid #6a5232;color:#e8d4a0;border-radius:4px;padding:1px 7px;cursor:pointer;font-size:12px}
.eqv-c button:hover{border-color:#c9a24a}.eqv-c .eqv-x{font-size:11px;padding:1px 6px}.eqv-n{font-size:11px;color:#a8987a;margin-top:6px}`;document.head.appendChild(st);}
// oyuna girerken modeller önden yüklenir
{const hi=heroInit;heroInit=function(){const r=hi.apply(this,arguments);try{eqvPreload();}catch(e){}return r;};}
// geliştirici denetimi (?dbg): oyuncunun ekipmanlı modelini yakın plan ayrı bir tuvale çizer
function eqvDbgShot(face,camY,dist,lookY,ap2){try{const ap=Object.assign({},appearP(),{aura:null,pc:1},ap2||{});if(ap2&&typeof tkPick==='function')ap.tkf=tkPick(ap);const PS=new THREE.Scene();PS.background=new THREE.Color('#1a1410');PS.add(new THREE.HemisphereLight(0xfff0dc,0x2a2018,1.3));const k=new THREE.DirectionalLight(0xfff2e0,2.6);k.position.set(1.4,2.6,3);PS.add(k);const k2=new THREE.DirectionalLight(0xbfd0ff,1.4);k2.position.set(-2,1.5,-2.5);PS.add(k2);
  const R=buildHuman(ap);PS.add(R.root);if(camY==='hand')R.root.position.copy(CAM3.position).add(new THREE.Vector3(0,-1,0));const wk=ap2&&ap2._walk;const p00=R.root.position.clone();for(let f=0;f<(wk?wk:6);f++){if(wk){R.root.position.x+=Math.cos(face)*.07;R.root.position.z+=Math.sin(face)*.07;R.root.updateMatrixWorld(true);}animHuman(R,{face:face,walk:wk?f*.25:0,moving:!!wk,swing:0,combo:0,cast:0,seed:1},.016);if(R.hc)hcPose(R);}R.root.position.copy(p00);R.root.updateMatrixWorld(true);
  const W=600,H=700,cam=new THREE.PerspectiveCamera(30,W/H,.05,50);const hb=R.hc&&R.hc.bones.Head;const hy=hb?hb.getWorldPosition(new THREE.Vector3()).y:1.6;const md={full:[.62,2.55,.5],head:[1.07,1.05,1.03],torso:[.75,1.25,.7],legs:[.35,1.25,.3]}[camY]||[.62,2.55,.5];cam.position.set(Math.sin(dist||0)*hy*md[1],hy*md[0],Math.cos(dist||0)*hy*md[1]);cam.lookAt(0,hy*md[2],0);if(camY==='hand'&&R.hR&&R.hR.H){const hp=R.hR.H.getWorldPosition(new THREE.Vector3());cam.position.set(hp.x+Math.sin(dist||0)*.75,hp.y+.15,hp.z+Math.cos(dist||0)*.75);cam.lookAt(hp);}
  const vp=new THREE.Vector4(),sc=new THREE.Vector4();R3.getViewport(vp);R3.getScissor(sc);const st=R3.getScissorTest(),rt=R3.getRenderTarget(),pr=R3.getPixelRatio();R3.setRenderTarget(null);R3.setViewport(0,0,W/pr,H/pr);R3.setScissor(0,0,W/pr,H/pr);R3.setScissorTest(true);R3.render(PS,cam);
  let c=document.getElementById('eqvDbg');if(!c){c=document.createElement('canvas');c.id='eqvDbg';c.style.cssText='position:fixed;left:0;top:0;z-index:999999;border:2px solid #c9a24a';document.body.appendChild(c);}c.width=W;c.height=H;c.getContext('2d').drawImage(R3.domElement,0,R3.domElement.height-H,W,H,0,0,W,H);
  R3.setScissorTest(st);R3.setViewport(vp);R3.setScissor(sc);R3.setRenderTarget(rt);PS.remove(R.root);return 'ok '+(R.eqv?R.eqv.parts.length+' '+R.eqv.helm:'-');}catch(e){return 'ERR '+e.message+' '+e.stack.slice(0,300);}}
