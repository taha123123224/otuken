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
      vec3 N=normalize(vec3(-(a1x-a1)*3.4-(a2x-a2)*2.0-(a3x-a3)*.9,1.,-(a1y-a1)*3.4-(a2y-a2)*2.0-(a3y-a3)*.9));
      vec3 V=normalize(cameraPosition-vWP);float fr=.03+.97*pow(1.-max(dot(N,V),0.),5.);
      float th=texture2D(uH,(vWP.xz+.5)/vec2(HWV.0,MH1.0)).r*6.-3.;float dep=max(0.,uWL-th);
      vec3 shallow=vec3(.36,.78,.76),mid=vec3(.13,.52,.66),deep=vec3(.05,.27,.45);
      vec3 body=mix(shallow,mid,smoothstep(.0,.45,dep));body=mix(body,deep,smoothstep(.45,1.4,dep));
      vec3 R=reflect(-V,N);vec3 sky=mix(vec3(.84,.88,.86),vec3(.32,.56,.88),clamp(R.y*1.45,0.,1.));sky=mix(sky,uSky,.4);
      vec3 shoreRefl=mix(vec3(.26,.34,.22),sky,smoothstep(0.,.55,R.y));sky=mix(shoreRefl,sky,smoothstep(.15,.85,dep));
      vec3 L=normalize(vec3(.42,.78,.3));float sp=pow(max(dot(R,L),0.),320.)*5.5+pow(max(dot(R,L),0.),42.)*.38;
      float ca=pow(texture2D(uFoam,p*.62+o2*1.7).r*texture2D(uFoam,p*.81-o1*1.3).r*2.1,3.5)*(1.-smoothstep(0.,.75,dep));
      vec3 col=body*(.58+.42*uDay)+ca*vec3(.92,1.,.94)*.42*uDay;col=mix(col,sky*(.42+.58*uDay),clamp(fr*.94+.08,0.,.94));col+=vec3(1.,.93,.78)*sp*uDay;
      float fn=texture2D(uFoam,p*.55+vec2(t*.035,t*.02)).r*.6+texture2D(uFoam,p*1.3-vec2(t*.05,t*.03)).r*.4;
      float foam=smoothstep(.55,.8,(1.-smoothstep(0.,.28,dep))*(.45+fn*.95)+.12*sin(t*1.6+dep*22.)*(1.-smoothstep(0.,.45,dep)));
      if(fs>.08){float t1=fract(t*.32),t2=fract(t*.32+.5),wA=abs(t1-.5)*2.;float s1=texture2D(uFoam,p*.5-fl*t1*1.8).r,s2=texture2D(uFoam,p*.5-fl*t2*1.8).r;
        float st=smoothstep(.56,.82,mix(s1,s2,wA))*fs;col=mix(col,col*1.15+vec3(.12,.15,.16)*uDay,st*.45);foam=max(foam,st*.25);}
      col=mix(col,vec3(.93,.97,.98)*(.35+uDay*.65),foam*.8);outgoingLight=col;
      diffuseColor.a=clamp(mix(.5,.93,smoothstep(0.,.75,dep))+fr*.35,0.,1.);diffuseColor.a=max(diffuseColor.a,foam*.95);diffuseColor.a*=smoothstep(0.,.06,dep)*.6+.4;}
      """
new=new.replace('MWV',"${MW}").replace('MHV',"${MH}").replace('HWV',"${HW}").replace('MH1',"${MH+1}")
s=s[:a]+new+s[b:]
