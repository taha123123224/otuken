// ================= CR1 v10.60: canlılar için gerçekçi 3B dokulu PBR gölgelendirme =================
// Bütün canavar, boss, hayvan, at, ejder ve insan modellerinin malzemeleri tek kez kopyalanır:
//  · nesne-uzayı 3B organik mikro-doku (kürk, deri, pul, zırh kırılımı — canlı hareket ettikçe üstünde sabit kalır!)
//  · doğal karın/eklem ortam gölgesi (hemisphere AO) + sıcak üst yansıma
//  · gökyüzü kenar ışığı (Fresnel rim) ile zeminden keskin silüet ayrımı
const CRM=new Map(),CR_U={uRim:{value:new THREE.Color('#c8deff')},uRimK:{value:.38}};
function crHook(m){if(!m||m.userData.cr)return m;let c=CRM.get(m.uuid);if(c)return c;
  if(!(m.isMeshStandardMaterial||m.isMeshPhongMaterial||m.isMeshLambertMaterial)){CRM.set(m.uuid,m);return m;}
  c=m.clone();c.userData.cr=1;const prev=m.onBeforeCompile,pk=m.customProgramCacheKey?m.customProgramCacheKey.bind(m):()=>'';
  c.onBeforeCompile=(sh,rd)=>{try{prev&&prev.call(m,sh,rd);}catch(e){}
    if(!sh.fragmentShader.includes('#include <dithering_fragment>')||!sh.fragmentShader.includes('vViewPosition'))return;
    sh.uniforms.uCrRim=CR_U.uRim;sh.uniforms.uCrRimK=CR_U.uRimK;
    sh.vertexShader='varying vec3 vCrP;\n'+sh.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\nvCrP=position;');
    sh.fragmentShader=`uniform vec3 uCrRim;uniform float uCrRimK;varying vec3 vCrP;
float crH3(vec3 p){p=fract(p*.3183099+.1);p*=17.;return fract(p.x*p.y*p.z*(p.x+p.y+p.z));}
float crN3(vec3 x){vec3 i=floor(x),f=fract(x);f=f*f*(3.-2.*f);
  return mix(mix(mix(crH3(i+vec3(0,0,0)),crH3(i+vec3(1,0,0)),f.x),mix(crH3(i+vec3(0,1,0)),crH3(i+vec3(1,1,0)),f.x),f.y),
             mix(mix(crH3(i+vec3(0,0,1)),crH3(i+vec3(1,0,1)),f.x),mix(crH3(i+vec3(0,1,1)),crH3(i+vec3(1,1,1)),f.x),f.y),f.z);}
`+sh.fragmentShader.replace('#include <dithering_fragment>',`
      {vec3 nV=normalize(normal);vec3 vd=normalize(vViewPosition);float fr=pow(1.-clamp(dot(nV,vd),0.,1.),2.9);
       vec3 upV=normalize((viewMatrix*vec4(0.,1.,0.,0.)).xyz);float up=dot(nV,upV);
       float ao=.64+.36*smoothstep(-.72,.52,up);
       // 3B nesne-uzayı organik kürk/deri/pul mikro-dokusu (ekranda kaymaz, canlıya yapışır)
       float g1=crN3(vCrP*14.5),g2=crN3(vCrP*38.0+vec3(4.1,7.3,2.9));
       float grain=.86+.19*g1+.11*g2;
       gl_FragColor.rgb*=ao*grain;
       // Üst yüzeylere sıcak güneş dokunuşu + silüet kenar parıltısı
       gl_FragColor.rgb+=gl_FragColor.rgb*vec3(.12,.09,.04)*smoothstep(.15,.85,up);
       gl_FragColor.rgb+=uCrRim*fr*uCrRimK*(.38+.62*smoothstep(-.25,.65,up));}
      #include <dithering_fragment>`);};
  c.customProgramCacheKey=()=>pk()+'|cr2';if(c.isMeshStandardMaterial){c.roughness=Math.max(.38,Math.min(.84,c.roughness));}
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
