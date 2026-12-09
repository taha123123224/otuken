// ================= WL3 v10.24: gerçekçi sur taşı =================
// Sur, kule ve pazar duvarları için yontma taş gölgelendiricisi yenilendi: düzensiz boyda bloklar (her sırada farklı
// uzunluk), taş başına renk ve ton farkı, yüzeyde çok katmanlı damar ve gözenek dokusu, kenarlarda kırık/aşınma,
// derin harç çizgileri ve harç gölgesi, dibe doğru yosun ve toprak lekesi, yukarıdan aşağı yağmur izleri.
wlStone=function(col,cx,cy,dark){const m=new THREE.MeshStandardMaterial({color:col,roughness:.94,metalness:0});m.userData.wl=1;
  m.onBeforeCompile=sh=>{sh.uniforms.uC={value:new THREE.Vector2(cx,cy)};sh.uniforms.uD={value:dark?1:0};
    sh.vertexShader='varying vec3 wlP;varying vec3 wlN;\n'+sh.vertexShader.replace('#include <project_vertex>','#include <project_vertex>\nvec4 wlq=vec4(transformed,1.);\n#ifdef USE_INSTANCING\nwlq=instanceMatrix*wlq;\n#endif\nwlP=(modelMatrix*wlq).xyz;wlN=normalize(mat3(modelMatrix)*objectNormal);');
    sh.fragmentShader=`uniform vec2 uC;uniform float uD;varying vec3 wlP;varying vec3 wlN;
float wlh(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}
float wln(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(wlh(i),wlh(i+vec2(1,0)),f.x),mix(wlh(i+vec2(0,1)),wlh(i+vec2(1,1)),f.x),f.y);}
float wlf(vec2 p){return wln(p)*.5+wln(p*2.13)*.27+wln(p*4.7)*.15+wln(p*9.3)*.08;}
`+sh.fragmentShader.replace('#include <color_fragment>',`#include <color_fragment>
      {vec2 d=wlP.xz-uC;float s=atan(d.y,d.x)*length(d);float t=wlP.y;bool top=abs(wlN.y)>.7;if(top){s=wlP.x;t=wlP.z;}
       float rh=.42+.0*uD,row=floor(t/rh);float rr=wlh(vec2(row,3.1));float bw=.7+.55*rr;
       float u=(s+row*.61)/bw,cell=floor(u);float jw=wlh(vec2(cell,row*1.7));u=(s+row*.61+jw*.0)/bw;cell=floor(u);
       vec2 f=vec2(fract(u),fract(t/rh));vec2 id=vec2(cell,row);
       // kenar: kırık ve aşınmış (gürültüyle bozulan sınır)
       float edN=(wln(wlP.xz*7.+wlP.y*5.)-.5)*.07;float e=min(min(f.x,1.-f.x)*bw*2.,min(f.y,1.-f.y)*rh*2.)+edN;
       float mortar=1.-smoothstep(.015,.05,e);float bev=smoothstep(.02,.16,e);
       // taş başına renk: sıcak kum, gri, hafif pembe-kahve tonlar
       float r=wlh(id),r2=wlh(id+7.3);vec3 tone=mix(vec3(.80,.77,.72),vec3(1.1,1.04,.95),r);tone=mix(tone,tone*vec3(1.04,.96,.9),step(.72,r2)*.8);tone=mix(tone,tone*vec3(.9,.93,.98),step(r2,.2));
       // yüzey dokusu: damar, gözenek, çukurlar
       vec2 sp=top?wlP.xz:vec2(s,t);float g=wlf(sp*3.2+id*1.7);float pit=smoothstep(.72,.9,wln(sp*14.+id*3.))*.25;
       tone*=.82+.32*g-pit;
       // dipte yosun/toprak, yukarıdan yağmur izi
       float base=hAtW(wlP);float moss=(1.-smoothstep(.0,1.1,t-base))*smoothstep(.35,.75,wlf(sp*1.6+5.));
       float streak=smoothstep(.55,.9,wln(vec2(s*6.,1.)))*.18*smoothstep(.2,1.5,t-base);
       diffuseColor.rgb*=tone*(.68+.32*bev);diffuseColor.rgb*=1.-streak;
       diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.28,.34,.18)*(.8+.4*g),moss*.55);
       diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.16,.14,.12),mortar*.9);
       diffuseColor.rgb*=1.-.14*uD;}`).replace('#include <roughnessmap_fragment>','#include <roughnessmap_fragment>\nroughnessFactor=clamp(roughnessFactor-.12+.18*wln(wlP.xz*11.+wlP.y*7.),.6,1.);');
    sh.fragmentShader=sh.fragmentShader.replace('float wlf(vec2 p)','float hAtW(vec3 p){return 0.;}\nfloat wlf(vec2 p)');};
  m.customProgramCacheKey=()=>'wlstone3'+(dark?1:0)+cx.toFixed(1)+cy.toFixed(1);return m;};
