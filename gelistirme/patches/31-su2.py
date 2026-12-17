# 10.24: gerçekçi su — iki katmanlı akan dalga normalleri, Fresnel gök yansıması, güneş parıltısı, derinliğe göre turkuazdan
# laciverte geçen renk, sığlıkta kostik ışık oyunları ve kıyıda köpük; sığ kenarlar saydam, derinlik arttıkça koyulaşır.
a=s.index("sh.fragmentShader='uniform vec3 uSky;uniform float uWT,uDay,uWL;uniform sampler2D uH,uFoam,uFlow;varying vec3 vWP;\\n'+sh.fragmentShader.replace('#include <opaque_fragment>',`{float fr=pow(")
b=s.index("#include <opaque_fragment>`);};",a)
new=r"""sh.fragmentShader='uniform vec3 uSky;uniform float uWT,uDay,uWL;uniform sampler2D uH,uFoam,uFlow;varying vec3 vWP;\n'+sh.fragmentShader.replace('#include <opaque_fragment>',`{vec2 p=vWP.xz;float t=uWT;
      vec2 fl=texture2D(uFlow,p/vec2(MWV.0,MHV.0)).rg*2.-1.;float fs=min(length(fl),1.);
      vec2 o1=vec2(t*.021,t*.013)-fl*t*.09,o2=vec2(-t*.017,t*.026)-fl*t*.16,o3=vec2(t*.05,-t*.035)-fl*t*.3;float e=.012;
      float a1=texture2D(uFoam,p*.16+o1).r,a1x=texture2D(uFoam,p*.16+o1+vec2(e,0.)).r,a1y=texture2D(uFoam,p*.16+o1+vec2(0.,e)).r;
      float a2=texture2D(uFoam,p*.47+o2).r,a2x=texture2D(uFoam,p*.47+o2+vec2(e,0.)).r,a2y=texture2D(uFoam,p*.47+o2+vec2(0.,e)).r;
      float a3=texture2D(uFoam,p*1.35+o3).r,a3x=texture2D(uFoam,p*1.35+o3+vec2(e,0.)).r,a3y=texture2D(uFoam,p*1.35+o3+vec2(0.,e)).r;
      vec3 N=normalize(vec3(-(a1x-a1)*3.9-(a2x-a2)*2.4-(a3x-a3)*1.15,1.,-(a1y-a1)*3.9-(a2y-a2)*2.4-(a3y-a3)*1.15));
      vec3 V=normalize(cameraPosition-vWP);float fr=.04+.96*pow(1.-max(dot(N,V),0.),4.6);
      float th=texture2D(uH,(vWP.xz+.5)/vec2(HWV.0,MH1.0)).r*6.-3.;float dep=max(0.,uWL-th);
      vec3 shallow=vec3(.19,.45,.36),mid=vec3(.054,.255,.255),deep=vec3(.017,.089,.14);
      shallow=mix(shallow,vec3(.31,.33,.21),.52*fs*(1.-smoothstep(.04,.38,dep)));
      vec3 body=mix(shallow,mid,smoothstep(.0,.42,dep));body=mix(body,deep,smoothstep(.42,1.35,dep));
      vec3 R=reflect(-V,N);vec3 sky=mix(vec3(.86,.91,.92),vec3(.28,.58,.92),clamp(R.y*1.48,0.,1.));sky=mix(sky,uSky,.38);
      vec3 shoreRefl=mix(vec3(.24,.34,.22),sky,smoothstep(0.,.52,R.y));sky=mix(shoreRefl,sky,smoothstep(.12,.82,dep));
      vec3 L=normalize(vec3(.42,.78,.3));float sp=pow(max(dot(R,L),0.),360.)*6.5+pow(max(dot(R,L),0.),44.)*.48;
      float ca=pow(texture2D(uFoam,p*.64+o2*1.8).r*texture2D(uFoam,p*.86-o1*1.4).r*2.25,3.2)*(1.-smoothstep(0.,.85,dep));
      float glint=pow(clamp(a2*a3*1.75,0.,1.),9.)*uDay*(.35+fr*.75);
      vec3 col=body*(.56+.44*uDay)+ca*vec3(.86,1.,.96)*.56*uDay;col=mix(col,sky*(.42+.58*uDay),clamp(fr*.92+.08,0.,.92));col+=vec3(1.,.95,.82)*(sp+glint*.65)*uDay;
      float fn=texture2D(uFoam,p*.55+vec2(t*.035,t*.02)).r*.6+texture2D(uFoam,p*1.35-vec2(t*.05,t*.03)).r*.4;
      float foam=smoothstep(.53,.82,(1.-smoothstep(0.,.30,dep))*(.48+fn*.95)+.13*sin(t*1.8+dep*22.)*(1.-smoothstep(0.,.48,dep)));
      foam*=.26+.58*smoothstep(.30,.74,fn)+.16*fs;
      if(fs>.08){float t1=fract(t*.35),t2=fract(t*.35+.5),wA=abs(t1-.5)*2.;float s1=texture2D(uFoam,p*.52-fl*t1*1.9).r,s2=texture2D(uFoam,p*.52-fl*t2*1.9).r;
        float st=smoothstep(.52,.80,mix(s1,s2,wA))*fs;col=mix(col,col*1.20+vec3(.16,.21,.24)*uDay,st*.52);foam=max(foam,st*.32);}
      col=mix(col,vec3(.94,.98,1.)*(.38+uDay*.62),foam*.82);outgoingLight=col;
      diffuseColor.a=clamp(mix(.52,.94,smoothstep(0.,.72,dep))+fr*.35,0.,1.);diffuseColor.a=max(diffuseColor.a,foam*.95);diffuseColor.a*=smoothstep(0.,.06,dep)*.6+.4;}
      """
new=new.replace('MWV',"${MW}").replace('MHV',"${MH}").replace('HWV',"${HW}").replace('MH1',"${MH+1}")
s=s[:a]+new+s[b:]
