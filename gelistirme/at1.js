// ================= AT1 v10.20: güneşli gündüz, sade dünya, geniş şehir ve zindanlar =================
// · Hep gündüz: gece-gündüz döngüsü ve yağmur/sis/kar kapalı; sahne sisi görüş alanının çok dışına itilir, ekran kenarı kararması azaltılır.
// · Gereksiz süs taşları (kristaller, mezarlar, kuru çalılar, yıkık sütun ve heykeller) kaldırılır; ağaçların yarısı seyreltilir.
// · Yongan iki halka daha evle büyür, meydanı genişler; çevre yolu dışarı alınır (patches/29-dunya3.py).
// · Zindanların hepsi 4 kat alan (yarıçap 2 kat) ve daha az iç kaya ile açık, düz mağaralar olur.
// · Zindan kapıları: basamaklı taş kaide üstünde ay kapısı (yontma taş halka, kilit taşları), içte parlayan rün halkası, iki taş fener.
// · Balık tutarken elde kılıç yerine olta görünür. Menüdeki yılbaşı süsleri kaldırıldı (köylerdeki süsler duruyor).
CFG.daynight=false;
setInterval(()=>{try{CFG.daynight=false;if(typeof weather!=='undefined'){weather.type='clear';weather.k=0;}if(typeof WX!=='undefined')WX.snow=false;}catch(e){}},500);
{const ae=applyEnv;applyEnv=function(env,tx,tz){const r=ae.apply(this,arguments);try{const dg=env&&[5,6,8,14,15].includes(env.z);
  if(dg){SC.fog.near=Math.max(SC.fog.near,46);SC.fog.far=Math.max(SC.fog.far,120);}else{SC.fog.near=Math.max(SC.fog.near,92);SC.fog.far=Math.max(SC.fog.far,175);}}catch(e){}return r;};}
{const rf=renderFinal;renderFinal=function(env){const r=rf.apply(this,arguments);try{if(typeof COMP!=='undefined'){COMP.uniforms.uVig.value=Math.min(COMP.uniforms.uVig.value,.16);}}catch(e){}return r;};}
// yılbaşı arayüz süsleri (menü ve alt çubuk)
if(typeof xmUI==='function')xmUI=function(){};
{const st=document.createElement('style');st.textContent='.xm-gar,.xm-rib,#xmSnowC{display:none!important}';document.head.appendChild(st);}
// ---- zindanlar: 2 kat yarıçap
{const S=[['monkey',72,72],['spider',MW-72,MH-72],['temple',72,MH-72],['frost',MW-72,72],['fire',Math.round(MW/2),MH-72]];for(const [k,x,y] of S)if(DG[k]){DG[k].cx=x;DG[k].cy=y;DG[k].r=66;}}
// ---- Yongan: halkalar genişler + iki yeni ev halkası
{for(const h of KOY_HL)h[2]*=1.35;const T2=['ev','kulube','ev','konak','ev','kulube'];let k=0;
  for(let s=0;s<8;s++)for(const o of [-11,11]){KOY_HL.push([T2[k++%T2.length],s*45+22.5+o,36]);}
  for(let s=0;s<8;s++)for(const o of [-14,0,14]){KOY_HL.push([T2[k++%T2.length],s*45+22.5+o,46]);}}
// ---- süs ve ağaç seyreltme, sur içinde canavar doğmasın, odunlar ve dağınık taş fenerler kaldırılır, uçuşan dikdörtgen kelebek/kağıt parçaları kapatılır
const AT_DROP=new Set(['crystal','icecrys','grave','deadbush','statue','pillar','lava','log','bush','snowbush','snowman']);
{const ul=updLife;updLife=function(env){ul.apply(this,arguments);if(typeof LIFE!=='undefined'&&LIFE.bfly)LIFE.bfly.visible=false;};}
{const gm=genMap;genMap=function(){gm();try{
  for(let k=decos.length-1;k>=0;k--){const d=decos[k];const dropLantern=d.type==='slantern'&&!d.wd;if((!AT_DROP.has(d.type)&&!dropLantern)||d.dg)continue;const i=d.ty*MW+d.tx;if(solid[i]===7)solid[i]=0;decos.splice(k,1);}
  decoB.clear();for(const d of decos){const k=Math.floor(d.tx/CH)+','+Math.floor(d.ty/CH);if(!decoB.has(k))decoB.set(k,[]);decoB.get(k).push(d);}
  for(let i=0;i<MW*MH;i++){if(solid[i]===1&&hash(i%MW*17,(i/MW|0)*29)<.72)solid[i]=0;else if(solid[i]===4&&hash(i%MW*13,(i/MW|0)*23)<.55)solid[i]=0;}
  const Y=WL&&WL.rings&&WL.rings[0];if(Y)for(const z in spawnPts){const L=spawnPts[z];for(let k=L.length-1;k>=0;k--){const p=L[k];if(Math.hypot(p.tx+.5-Y.x,p.ty+.5-Y.y)<Y.r+4)L.splice(k,1);}}
}catch(e){console.warn('at1',e);}};}
// ---- zindan kapısı modeli
function gtModel(g){const col=g.kind==='out'?'#7fd8ff':g.dg==='monkey'?'#ffc050':g.dg==='temple'||g.dg==='fire'?'#ff6a2a':g.dg==='frost'?'#8ff0ff':'#d070ff';
  const G=new THREE.Group(),st=new THREE.MeshStandardMaterial({color:0x9b9384,roughness:.9}),dk=new THREE.MeshStandardMaterial({color:0x6c665c,roughness:.95}),glow=new THREE.MeshBasicMaterial({color:new THREE.Color(col)});
  [[3.3,.3,0],[2.8,.3,.3],[2.35,.3,.6]].forEach(([r,h,y])=>{const c=new THREE.Mesh(new THREE.CylinderGeometry(r,r+.1,h,32),y?st:dk);c.position.y=y+h/2;c.receiveShadow=c.castShadow=true;G.add(c);});
  const ring=new THREE.Mesh(new THREE.TorusGeometry(2.0,.36,14,48),st);ring.position.y=3.45;ring.castShadow=true;G.add(ring);
  for(let k=0;k<14;k++){const a=k/14*TAU,b=new THREE.Mesh(new THREE.BoxGeometry(.6,.42,.9),k%2?st:dk);b.position.set(Math.cos(a)*2.05,3.45+Math.sin(a)*2.05,0);b.rotation.z=a;b.castShadow=true;G.add(b);}
  const ks=new THREE.Mesh(new THREE.BoxGeometry(.7,.8,1.0),dk);ks.position.set(0,5.6,0);G.add(ks);const kg=new THREE.Mesh(new THREE.CircleGeometry(.22,16),glow);kg.position.set(0,5.6,.51);G.add(kg);
  const rn=new THREE.Mesh(new THREE.TorusGeometry(1.7,.04,8,64),glow);rn.position.y=3.45;G.add(rn);
  for(const sx of [-1,1]){const p=new THREE.Mesh(new THREE.BoxGeometry(.7,2.4,.7),st);p.position.set(sx*3.4,1.5,.6);p.castShadow=true;G.add(p);const c=new THREE.Mesh(new THREE.BoxGeometry(.95,.18,.95),dk);c.position.set(sx*3.4,2.8,.6);G.add(c);
    const l=new THREE.Mesh(new THREE.CylinderGeometry(.22,.22,.45,8),glow);l.position.set(sx*3.4,3.15,.6);G.add(l);const r=new THREE.Mesh(new THREE.ConeGeometry(.5,.45,4),dk);r.position.set(sx*3.4,3.6,.6);r.rotation.y=Math.PI/4;G.add(r);}
  const x=g.x*U,z=g.y*U-.1;G.position.set(x,hAt(x,z)-.05,z);return G;}
// ---- balık tutarken olta
{const ap=appearP;appearP=function(){const o=ap.apply(this,arguments);try{if(typeof FISH!=='undefined'&&FISH.on&&o){o.wsub='rod';o.wtier=0;o.wplus=0;}}catch(e){}return o;};}
{const bw=buildWeapon3;buildWeapon3=function(sub,tier,plus){if(sub!=='rod')return bw(sub,tier,plus);const g=new THREE.Group(),tip=new THREE.Object3D(),base=new THREE.Object3D();g.add(tip,base);g.userData={tip,base};
  const wd=mat('#8a5a2e'),bb=mat('#d8b070'),dk=mat('#2a1a10'),mt=mat('#9aa0a8',{metal:1});mesh(TP(.018,.04,8),bb,1,1.9,1,0,.78,0,g);mesh(TP(.034,.034,8),dk,1,.34,1,0,-.08,0,g);
  for(const y of [.3,.75,1.2,1.6])mesh(TP(.02,.02,6),dk,1,.02,1,0,y,0,g,false);const r=mesh(UCYL,mt,.06,.05,.06,.05,.12,0,g);r.rotation.z=Math.PI/2;tip.position.set(0,1.72,0);base.position.set(0,.2,0);for(const c of g.children){c.position.multiplyScalar(1.2);c.scale.multiplyScalar(1.2);}return g;};}
