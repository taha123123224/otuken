// ================= GF136 v10.136.0: GÖRÜNTÜ KALİTESİ — KENAR YUMUŞATMA, DERİN IŞIK/GÖLGE, SİNEMATİK RENK =================
// FPS'i korumak için ek çizim çağrısı ya da ek tam ekran geçişi yoktur:
// • FXAA: son birleştirme gölgelendiricisinin (COMP) içinde, yalnız kenar piksellerinde birkaç ek okuma. Görüntü işleme açıkken
//   oyunda hiç kenar yumuşatma yoktu; ağaç dalları, çatılar, zırh kenarları artık testere dişli görünmez.
// • Işık dengesi: gökyüzü/ortam dolgusu biraz kısılır, güneş biraz güçlenir ve ısınır; gölgeler serin-mavi kalır.
//   Sahne düz ve soluk değil, hacimli ve derin görünür. Değerler her karede çizimden hemen önce uygulanıp sonra geri alınır,
//   böylece başka modüllerin ışık hesapları bozulmaz.
// • Renk: hafif S eğrisi, sıcak ışık / serin gölge ayrımı, yumuşak vinyet ve kenar dışında hafif doygunluk.
// Ayarlar › Grafik'te "Sinematik görüntü" anahtarıyla kapatılabilir (CFG.gf136=false).
const GF136={on:()=>CFG.gf136!==false,patched:false};
function gf136Patch(){if(GF136.patched||typeof COMP==='undefined')return;GF136.patched=true;
 let f=COMP.fragmentShader;
 const fx=`
  float gfL(vec3 c){float l=dot(c,vec3(.299,.587,.114));return l/(1.+l);}
  vec3 gfFxaa(vec2 uv){vec3 cM=texture2D(tM,uv).rgb;if(uGf<.5)return cM;
   vec3 cNW=texture2D(tM,uv+vec2(-1.,-1.)*uPx).rgb,cNE=texture2D(tM,uv+vec2(1.,-1.)*uPx).rgb,cSW=texture2D(tM,uv+vec2(-1.,1.)*uPx).rgb,cSE=texture2D(tM,uv+vec2(1.,1.)*uPx).rgb;
   float lM=gfL(cM),lNW=gfL(cNW),lNE=gfL(cNE),lSW=gfL(cSW),lSE=gfL(cSE);
   float lMin=min(lM,min(min(lNW,lNE),min(lSW,lSE))),lMax=max(lM,max(max(lNW,lNE),max(lSW,lSE)));
   if(lMax-lMin<max(.04,lMax*.14))return cM;
   vec2 dir=vec2(-((lNW+lNE)-(lSW+lSE)),((lNW+lSW)-(lNE+lSE)));
   float red=max((lNW+lNE+lSW+lSE)*.03125,.0078125);float rcp=1./(min(abs(dir.x),abs(dir.y))+red);
   dir=clamp(dir*rcp,vec2(-6.),vec2(6.))*uPx;
   vec3 a=.5*(texture2D(tM,uv+dir*(-1./6.)).rgb+texture2D(tM,uv+dir*(1./6.)).rgb);
   vec3 b=a*.5+.25*(texture2D(tM,uv-dir*.5).rgb+texture2D(tM,uv+dir*.5).rgb);
   float lb=gfL(b);return (lb<lMin||lb>lMax)?a:b;}
  void main(){`;
 const A='void main(){vec3 c=texture2D(tM,vUv).rgb;';
 if(f.indexOf(A)<0){console.warn('gf136: COMP main bulunamadı');return;}
 f=f.replace('void main(){vec3 c=texture2D(tM,vUv).rgb;',fx.replace(/void main\(\)\{$/,'')+'void main(){vec3 c=gfFxaa(vUv);');
 f=f.replace('uniform float uGI,','uniform float uGf,uGI,');
 // renk: ACES sonrası hafif S eğrisi + sıcak/serin ayrım + doygunluk (orta tonlarda)
 const B='c=aces(c);';
 if(f.indexOf(B)>=0)f=f.replace(B,`c=aces(c);if(uGf>.5){float gl=dot(c,vec3(.2126,.7152,.0722));
   c*=mix(vec3(.965,.99,1.04),vec3(1.02,1.0,.975),smoothstep(.12,.72,gl));
   c=mix(c,c*c*(3.-2.*c),.16);float gs=dot(c,vec3(.2126,.7152,.0722));c=mix(vec3(gs),c,1.02+.06*(1.-abs(gs*2.-1.)));c=clamp(c,0.,1.);}`);
 COMP.fragmentShader=f;COMP.uniforms.uGf={value:1};COMP.needsUpdate=true;}
// Işık dengesi: çizimden önce uygula, sonra geri al
const GF_TMP={hi:0,si:0,sc:new THREE.Color(),hc:new THREE.Color(),hg:new THREE.Color(),ai:0};
if(typeof renderFinal==='function'){const _rf=renderFinal;renderFinal=function(env){
  try{gf136Patch();if(COMP.uniforms.uGf)COMP.uniforms.uGf.value=GF136.on()?1:0;if(window.GF136U)window.GF136U.value=GF136.on()?1:0;}catch(e){}
  const on=GF136.on()&&CFG.lighting!==false&&typeof SUN!=='undefined'&&typeof HEMI!=='undefined'&&state!=='menu';
  const out=env?(typeof OUTZ==='function'?OUTZ(env.z):true):true;
  let amb=null;if(on){GF_TMP.hi=HEMI.intensity;GF_TMP.si=SUN.intensity;GF_TMP.sc.copy(SUN.color);GF_TMP.hc.copy(HEMI.color);GF_TMP.hg.copy(HEMI.groundColor);
    if(out){HEMI.intensity*=.78;SUN.intensity*=1.1;SUN.color.multiply(_gfW);HEMI.color.multiply(_gfS);HEMI.groundColor.multiply(_gfG);}
    else{HEMI.intensity*=.88;}
    if(typeof SC!=='undefined'&&SC.environmentIntensity!==undefined){amb=SC.environmentIntensity;SC.environmentIntensity=amb*(out?.84:.95);}}
  try{return _rf.apply(this,arguments);}
  finally{if(on){HEMI.intensity=GF_TMP.hi;SUN.intensity=GF_TMP.si;SUN.color.copy(GF_TMP.sc);HEMI.color.copy(GF_TMP.hc);HEMI.groundColor.copy(GF_TMP.hg);if(amb!==null)SC.environmentIntensity=amb;}}};}
const _gfW=new THREE.Color(1.0,.99,.975),_gfS=new THREE.Color(.94,.985,1.05),_gfG=new THREE.Color(.98,.97,.95);
// Ayarlar › Grafik: aç/kapa
if(typeof renderSettings==='function'){const _rs=renderSettings;renderSettings=function(){const r=_rs.apply(this,arguments);try{
  const b=document.getElementById('setBody');if(b&&!b.querySelector('.gf136Row')){const host=b.querySelector('.utRow')||b.querySelector('.row,.srow,label');if(host&&host.parentNode){
   const d=document.createElement('div');d.className='gf136Row';d.style.cssText='display:flex;align-items:center;justify-content:space-between;gap:10px;margin:8px 0;padding:8px 10px;border-radius:8px;background:rgba(0,0,0,.25)';
   d.innerHTML='<span>Sinematik görüntü <small style="opacity:.7">(kenar yumuşatma, derin ışık)</small></span><button class="btn" data-gf136></button>';
   const bt=d.querySelector('button');const up=()=>{bt.textContent=GF136.on()?'Açık':'Kapalı';};up();
   bt.onclick=()=>{CFG.gf136=!GF136.on();try{saveCfg()}catch(e){}up();};host.parentNode.insertBefore(d,host);}}}catch(e){}return r;};}
