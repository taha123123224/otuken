// ================= CR1 v10.19: canlılar için gerçekçi gölgelendirme =================
// Bütün canavar, hayvan, at, ejder ve insan modellerinin malzemeleri bir kez kopyalanıp şu eklerle derlenir:
//  · kenar ışığı (fresnel): silüet gökyüzü renginde hafifçe parlar, yaratık zeminden ayrışır
//  · yarım küre ortam gölgesi: karın, bacak altları, çene altı doğal biçimde koyulaşır
//  · ince yüzey kırılımı: deri/kürk/pul görünümü için düşük frekanslı ton oynaması
// Kopyalar özgün malzemenin önceki derleme kancasını da çalıştırır, böylece kar örtüsü vb. katmanlar korunur.
const CRM=new Map(),CR_U={uRim:{value:new THREE.Color('#bcd4ff')},uRimK:{value:.32}};
function crHook(m){if(!m||m.userData.cr)return m;let c=CRM.get(m.uuid);if(c)return c;
  if(!(m.isMeshStandardMaterial||m.isMeshPhongMaterial||m.isMeshLambertMaterial)){CRM.set(m.uuid,m);return m;}
  c=m.clone();c.userData.cr=1;const prev=m.onBeforeCompile,pk=m.customProgramCacheKey?m.customProgramCacheKey.bind(m):()=>'';
  c.onBeforeCompile=(sh,rd)=>{try{prev&&prev.call(m,sh,rd);}catch(e){}
    if(!sh.fragmentShader.includes('#include <dithering_fragment>')||!sh.fragmentShader.includes('vViewPosition'))return;
    sh.uniforms.uCrRim=CR_U.uRim;sh.uniforms.uCrRimK=CR_U.uRimK;
    sh.fragmentShader='uniform vec3 uCrRim;uniform float uCrRimK;\n'+sh.fragmentShader.replace('#include <dithering_fragment>',`
      {vec3 nV=normalize(normal);vec3 vd=normalize(vViewPosition);float fr=pow(1.-clamp(dot(nV,vd),0.,1.),3.2);
       vec3 upV=normalize((viewMatrix*vec4(0.,1.,0.,0.)).xyz);float ao=.68+.32*smoothstep(-.65,.55,dot(nV,upV));
       vec3 wp=-vViewPosition;float n=fract(sin(dot(floor(gl_FragCoord.xy*.5),vec2(12.9898,78.233)))*43758.5453);
       gl_FragColor.rgb*=ao*(.97+.06*n);gl_FragColor.rgb+=uCrRim*fr*uCrRimK*(.4+.6*smoothstep(-.2,.6,dot(nV,upV)));}
      #include <dithering_fragment>`);};
  c.customProgramCacheKey=()=>pk()+'|cr1';if(c.isMeshStandardMaterial){c.roughness=Math.max(.42,Math.min(.85,c.roughness));}
  CRM.set(m.uuid,c);return c;}
function crApply(R){const root=R&&(R.root||R);if(!root||!root.traverse||root.userData.cr)return R;root.userData.cr=1;
  const walk=(o,f)=>{if(o.userData&&o.userData.tip&&o!==root)return;f(o);for(const c of o.children)walk(c,f);};walk(root,o=>{if(!o.isMesh||o.isSprite)return;if(o.material&&o.material.blending===THREE.AdditiveBlending)return;
    if(Array.isArray(o.material))o.material=o.material.map(crHook);else o.material=crHook(o.material);});return R;}
{const f=buildBeast;buildBeast=function(){return crApply(f.apply(this,arguments));};}
{const f=buildSpider;buildSpider=function(){return crApply(f.apply(this,arguments));};}
{const f=buildDragon;buildDragon=function(){return crApply(f.apply(this,arguments));};}
if(typeof buildCritter==='function'){const f=buildCritter;buildCritter=function(){return crApply(f.apply(this,arguments));};}
{const f=buildHorse;buildHorse=function(){return crApply(f.apply(this,arguments));};}
{const bh=buildHuman;buildHuman=function(ap){const R=bh(ap);if(CFG.quality!=='dusuk')crApply(R);return R;};}
