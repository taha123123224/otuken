// ================= VL2 v10.14: hacimsel ışık (volumetric light scattering) =================
// Gerçek oyunlardaki yöntem: her piksel için kameradan yüzeye uzanan ışın boyunca güneşin gölge haritası örneklenir;
// gölgede olmayan noktalarda havadaki ince sis güneş ışığını kameraya saçar (Henyey-Greenstein faz fonksiyonu, yere yakın yoğunlaşan sis).
// Böylece ışık huzmeleri ağaç tepelerinin, çatıların, kayaların arasından gerçekten süzülür; gölgenin şekli huzmenin şeklidir.
// Çeyrek çözünürlükte, 20 adım + titreşimli başlangıç + iki geçişli bulanıklaştırma; düşük kalitede kapalı.
const VOL=SM({tD:{value:null},tS:{value:null},uPI:{value:new THREE.Matrix4()},uCW:{value:new THREE.Matrix4()},uSM:{value:new THREE.Matrix4()},uCP:{value:new THREE.Vector3()},uSD:{value:new THREE.Vector3(0,1,0)},uI:{value:0},uT:{value:0},uG:{value:.55},uY:{value:0}},
 '#include <packing>\n'+DEPTHFN+`uniform sampler2D tS;uniform mat4 uCW,uSM;uniform vec3 uCP,uSD;uniform float uI,uT,uG,uY;varying vec2 vUv;
  float hg(float c){float g=uG;return (1.-g*g)/pow(1.+g*g-2.*g*c,1.5)*.08;}
  float ign(vec2 p){return fract(52.9829189*fract(dot(p,vec2(.06711056,.00583715))));}
  void main(){if(uI<=0.){gl_FragColor=vec4(0.);return;}
    vec3 vp=vpos(vUv);vec3 wp=(uCW*vec4(vp,1.)).xyz;vec3 rd=wp-uCP;float L=min(length(rd),46.);rd=normalize(rd);
    const int N=20;float st=L/float(N),j=ign(gl_FragCoord.xy+uT*61.);float acc=0.;
    for(int i=0;i<N;i++){vec3 p=uCP+rd*(st*(float(i)+j));vec4 sc=uSM*vec4(p,1.);sc.xyz/=sc.w;float lit=1.;
      if(sc.x>0.&&sc.x<1.&&sc.y>0.&&sc.y<1.&&sc.z<1.){float d=unpackRGBAToDepth(texture2D(tS,sc.xy));lit=step(sc.z-.003,d);}
      float dens=exp(-max(p.y-uY,0.)*.32)*.9+.1;acc+=lit*dens;}
    float f=acc/float(N)*hg(dot(rd,uSD))*uI*(L/46.);gl_FragColor=vec4(vec3(f),1.);}`);
let _volT=0;
function volPass(env,dtex){if(CFG.volLight===false||CFG.quality==='dusuk'||!env||!OUTZ(env.z)||env.dark>.6||!SUN.castShadow||!SUN.shadow.map)return 0;
  const day=clamp(1-env.dark*1.7,0,1);const k=day*(1-weather.k*.8)*(env.z===2||env.z===1||env.z===11?1.25:1)*(.75+(env.golden||0)*.9);if(k<.02)return 0;
  const u=VOL.uniforms;u.tD.value=dtex;u.tS.value=SUN.shadow.map.texture;u.uPI.value.copy(CAM3.projectionMatrixInverse);u.uCW.value.copy(CAM3.matrixWorld);u.uSM.value.copy(SUN.shadow.matrix);
  const qm=CFG.quality==='sinematik'?1.3:CFG.quality==='ultra'?1.05:CFG.quality==='yuksek'?.78:.4;
  CAM3.getWorldPosition(u.uCP.value);u.uSD.value.copy(SUN.position).sub(SUN.target.position).normalize();u.uI.value=k*10.5*qm*(CFG.volDbg||1);u.uT.value=(_volT=(_volT+1)%64);u.uY.value=typeof tgX!=='undefined'?hW(tgX/U,tgZ/U):0;
  pass(VOL,PP.gr);const qw=PP.gr.width,qh=PP.gr.height;BLUR.uniforms.t.value=PP.gr.texture;BLUR.uniforms.d.value.set(1.5/qw,0);pass(BLUR,PP.q2);BLUR.uniforms.t.value=PP.q2.texture;BLUR.uniforms.d.value.set(0,1.5/qh);pass(BLUR,PP.gr);
  return .9;}
