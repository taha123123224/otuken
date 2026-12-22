# 10.136.0 arazide geniş ölçekli renk/ton değişimi (tekrar eden doku görünümünü kırar; doku okuması yok, birkaç sinüs)
def R1(a,b):
    global s
    assert s.count(a)==1,a[:70]
    s=s.replace(a,b,1)
R1('Object.assign(sh.uniforms,CLOUDU,{zC:','Object.assign(sh.uniforms,{uGfM:(window.GF136U=window.GF136U||{value:1})},CLOUDU,{zC:')
R1('uniform float uCT,uCS,uXmS,uZDay;','uniform float uCT,uCS,uXmS,uZDay,uGfM;')
R1('diffuseColor.rgb=col;zNrm=nr;zCg=cg;','diffuseColor.rgb=col;zNrm=nr;zCg=cg;if(uGfM>.5){vec2 mq=zWP.xz;float m1=sin(mq.x*.021+sin(mq.y*.017)*1.7)*sin(mq.y*.019+sin(mq.x*.013)*1.3);float m2=sin(mq.x*.073+mq.y*.051)*sin(mq.y*.067-mq.x*.029);float mv=m1*.62+m2*.38;diffuseColor.rgb*=1.+mv*.09;diffuseColor.rgb*=mix(vec3(1.),vec3(1.035,1.,.93),clamp(mv,0.,1.)*.45);diffuseColor.rgb*=mix(vec3(1.),vec3(.95,1.02,1.03),clamp(-mv,0.,1.)*.35);}')
