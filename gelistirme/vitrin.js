// Dağ geçidi. Sahne ve kayıt portreleri aynı gökyüzü malzemesini kullanır.
function vitUfuk(time,tint,card){
 return new THREE.ShaderMaterial({
   side:THREE.DoubleSide,depthWrite:false,depthTest:false,fog:false,
   uniforms:{uTime:time,uTint:tint,uCard:{value:card?1:0}},
   vertexShader:`varying vec3 vLocal;
   uniform float uCard;
   void main(){
     vLocal=position;
     if(uCard>.5)gl_Position=vec4(position.xy,.999,1.);
     else gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
   }`,
   fragmentShader:`varying vec3 vLocal;
   uniform float uTime,uCard;uniform vec3 uTint;
   float hash2(vec2 p){
     vec3 a=fract(p.xyx*vec3(.1031,.1030,.0973));a+=dot(a,a.yzx+33.33);return fract((a.x+a.y)*a.z);
   }
   float field(vec2 p){
     vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);
     return mix(mix(hash2(i),hash2(i+vec2(1.,0.)),f.x),mix(hash2(i+vec2(0.,1.)),hash2(i+1.),f.x),f.y);
   }
   float hills(vec2 p){
     mat2 r=mat2(1.71,1.22,-1.22,1.71);
     float f=0.,a=.54;
     for(int i=0;i<5;i++){f+=a*field(p);p=r*p+7.5;a*=.48;}
     return f;
   }
   float firs(vec2 p,float freq,float seed){
     float col=floor(p.x*freq);
     float n=hash2(vec2(col,seed));
     float x=abs(fract(p.x*freq)-.5);
     float y=p.y/(.023+.052*n);
     float branch=(1.-y)*(.83-.46*fract(5.5*y+n));
     return (1.-smoothstep(branch-.04,branch+.04,x))*step(0.,y)*(1.-smoothstep(.93,1.,y));
   }
   void main(){
     vec2 p=vec2(atan(vLocal.z,vLocal.x)+1.89,(vLocal.y+12.6)/28.);
     if(uCard>.5)p=vLocal.xy*vec2(.42,.47)+vec2(0.,.04);
     float x=p.x,y=p.y;
     vec2 d=p-vec2(-.186,.153);
     float sun=length(d);
     vec3 top=vec3(.018,.053,.108),edge=vec3(.95,.446,.183);
     vec3 sky=mix(edge,top,smoothstep(-.03,.37,y));
     float cloud=hills(vec2(x*2.7+uTime*.005,y*12.));
     sky=mix(sky,vec3(.15,.105,.156)+vec3(.54,.24,.11)*exp(-sun*3.),smoothstep(.38,.69,cloud)*.83);
     sky+=vec3(1.,.57,.22)*(.46*exp(-sun*5.)+1.1*exp(-sun*29.)+2.6*(1.-smoothstep(.026,.028,sun)));
     float snow=hills(vec2(x*31.+y*18.,y*11.+51.));
     float farR=.01+.19*hills(vec2(x*5.,11.))+.037*sin(x*14.);
     float midR=-.026+.147*hills(vec2(x*6.,26.))-.038*cos(x*10.);
     float nearR=-.093+.11*hills(vec2(x*4.7,31.));
     vec3 col=sky;
     if(y<farR){
       float k=smoothstep(.008,.052,y-farR+.098*snow);
       col=mix(vec3(.143,.137,.186),vec3(.89,.58,.39),k*.82);
       col+=vec3(.47,.24,.14)*exp(-sun*6.);
     }
     if(y<midR)col=mix(vec3(.028,.061,.096),vec3(.203,.227,.26),snow*.63);
     col+=vec3(.34,.188,.101)*exp(-abs(y-.005)*20.);
     if(y<nearR)col=vec3(.024,.048,.063)*(.62+snow);
     col=mix(col,vec3(.018,.037,.05),firs(vec2(x,y-nearR),64.,8.));
     float mist=exp(-abs(y+.095)*16.)*(.32+.68*cloud);
     col+=vec3(.102,.146,.175)*mist;
     col=mix(col,vec3(.009,.018,.026),1.-smoothstep(-.26,-.105,y));
     if(uCard>.5){
       col=col*.36+uTint*(.065+.34*exp(-dot(p,p)*10.));
       col*=1.-.6*smoothstep(.22,.49,length(p));
       vec2 floorUV=vec2(vLocal.x,(vLocal.y+.61)*5.8);
       float rad=length(floorUV);
       col+=vec3(.081,.06,.041)*(1.-smoothstep(.2,.92,rad));
       col+=vec3(.24,.145,.052)*(1.-smoothstep(.003,.022,abs(rad-.855)));
       col*=.36+.64*smoothstep(.02,.58,rad);
     }
     gl_FragColor=vec4(col,1.);
     #include <tonemapping_fragment>
     #include <colorspace_fragment>
   }`
 });
}
const vitBackdrops=new Map();
function vitPortrait(cls){
 if(!vitBackdrops.has(cls)){
   const sky=new THREE.Mesh(new THREE.PlaneGeometry(2,2),vitUfuk({value:0},{value:new THREE.Color(LB3_COL[cls]||'#e1bd75')},true));
   sky.frustumCulled=false;sky.renderOrder=-100;vitBackdrops.set(cls,sky);
 }
 return vitBackdrops.get(cls);
}
{
 const labels={war:'Savaşçı',nin:'Ninja',sura:'Sura',sham:'Şaman'};
 const uc=updateCreate;
 updateCreate=function(){
   const r=uc.apply(this,arguments),el=document.getElementById('create');
   el.style.setProperty('--class',ST_COL[selCls]||'#ecba70');
   for(const btn of el.querySelectorAll('.ccard'))btn.setAttribute('aria-pressed',btn.dataset.cls===selCls?'true':'false');
   return r;
 };
 const cards=renderChars;
 renderChars=function(){
   const r=cards.apply(this,arguments),a=listSaves();
   const box=document.querySelector('#charsM header>span');
   if(box)box.textContent='Karakterlerim';
   const header=document.querySelector('#charsM header');
   if(header)header.dataset.total=a.filter(Boolean).length+' / '+a.length+' YUVA';
   document.querySelectorAll('#charsBody .slotc').forEach((cell,i)=>{
     cell.dataset.index='0'+(i+1);
     const sv=a[i];if(!sv)return;
     const cv=cell.querySelector('canvas'),meta=cell.querySelector('.sm'),tag=cell.querySelector('.lvb');
     if(cv)cv.setAttribute('aria-label',sv.p.name+' · '+(labels[sv.p.cls]||sv.p.cls));
     if(tag)tag.textContent='Sv. '+sv.p.lvl;
     if(meta){
       const parts=meta.textContent.split(' · ');meta.replaceChildren();
       for(const t of parts){const line=document.createElement('span');line.textContent=t;meta.appendChild(line);}
     }
     const danger=cell.querySelector('[data-slotdel]');
     if(danger)danger.setAttribute('aria-label',sv.p.name+' · '+danger.textContent);
   });return r;
 };
}

{const st=document.createElement('style');st.id='vitrin';st.textContent=`
/* Vitrin ve kayıt yuvaları */
html body #create{
 background:linear-gradient(90deg,#070f16ec,rgba(10,18,22,.31) 28%,transparent 45%,transparent 55%,rgba(10,16,20,.25) 70%,#070e15ed),linear-gradient(0deg,#050b10be,transparent 27%)!important;
 color:#f5e8cd;scrollbar-color:#90704a #141413;
}
html body #create .cwrap{max-width:1560px;width:94vw;gap:clamp(12px,2vw,36px)}
html body #create #clist::before{
 content:"SINIF SEÇ";display:block;padding:0 4px 12px;
 color:#f5d297;font:700 14px 'Alegreya Sans',sans-serif;letter-spacing:.27em;border-bottom:1px solid #e6ba705c;
}
html body #create #clist .ccard,html body #create .cwrap .cinfo{
 border:1px solid #9e8057!important;border-radius:5px!important;
 background:linear-gradient(115deg,#243438ef,#10191def 55%,#0d1318f5)!important;
 box-shadow:inset 0 0 0 3px #090e10,inset 0 0 0 4px #c6a87840,0 12px 28px #0006!important;
}
html body #create #clist .ccard{position:relative;transition:background .2s,transform .2s;min-height:78px;padding:9px 14px;gap:14px;}
html body #create #clist .ccard b{color:#ffe6ba!important;font:700 19px Georgia,serif!important}
html body #create #clist .ccard small{display:block;color:#c8cdd1!important;font:500 14px/1.4 'Alegreya Sans',sans-serif}
html body #create #clist .ccard.on{background:linear-gradient(110deg,#245454f7,#172828f5 70%,#182020ed)!important;border-color:#f5cb76!important;box-shadow:inset 3px 0 #f3cd87,inset 0 0 30px #ffc56310,0 6px 20px #05080c66!important}
html body #create #clist .ccard.on::after{content:"";position:absolute;right:-5px;top:calc(50% - 5px);width:9px;height:9px;transform:rotate(45deg);background:#ffda91;box-shadow:0 0 12px #f5bf65;border:1px solid #432709}
html body #create .cwrap .cinfo{padding:18px 21px!important;gap:10px!important;box-sizing:border-box;scrollbar-color:#9b7d55 transparent;scrollbar-width:thin}
html body #create .cinfo .role{font:700 12px/1.3 'Alegreya Sans',sans-serif!important;letter-spacing:.19em!important;color:#8bd0c2!important}
html body #create .cinfo #cTitle{font:500 33px/1.14 Georgia,serif!important;letter-spacing:.03em;margin-top:3px}
html body #create .cinfo #cDesc{font:400 15px/1.36 'Alegreya Sans',sans-serif;color:#e3ded3}
html body #create .cinfo #cBars{gap:5px 14px;color:#d2ccbd;font-size:14px;border-block:1px solid #caac703d;padding:10px 0}
html body #create .cinfo .h3{font:700 12px 'Alegreya Sans',sans-serif!important;letter-spacing:.18em!important;margin:1px 0}
html body #create .cinfo .h3::after{display:none!important}
html body #create .cinfo .lr{display:grid;grid-template-columns:75px minmax(0,1fr);align-items:center;gap:6px;margin:1px 0;font-family:'Alegreya Sans',sans-serif}
html body #create .lr .lb{font-size:14px;color:#d2ccbd}
html body #create .cinfo .clook{gap:5px!important;margin:0!important}
html body #create .lr .seg button{flex:1}
html body #create .lr .sw{width:100%!important;height:auto!important;border:none!important;border-radius:0!important;display:flex;gap:4px;flex-wrap:wrap;align-items:center;min-height:23px}
html body #create .lr .sw button{width:18px;height:18px;flex:none}
html body #create .lr .sw button.on{outline:2px solid #ffdc98;outline-offset:1px}
html body #create .lr .seg button{padding:6px 12px;min-height:29px}
html body #create .lr .arw{font-size:13px;min-width:0}
html body #create .cinfo #cname{font:600 16px 'Alegreya Sans',sans-serif;min-width:0;padding-inline:12px}
html body #create .cinfo #cNote{font-size:13px;color:#dad1b9;line-height:1.3;margin:0}
html body #create #stageName{font:500 clamp(26px,2.4vw,42px)/1.2 Georgia,serif!important;color:#ffdf99!important;-webkit-text-fill-color:#ffdf99!important;letter-spacing:.14em;text-shadow:0 2px 6px black,0 0 24px #000!important;background:none!important;bottom:16px}
html body #create #stageName::after{content:"";display:block;width:142px;height:2px;margin:10px auto 0;background:linear-gradient(90deg,transparent,var(--class),transparent)}
@media(min-width:901px){
 html body #create{padding:0!important;overflow:hidden}
 html body #create .cwrap{grid-template-columns:clamp(212px,19vw,267px) minmax(0,1fr) clamp(328px,25vw,374px);height:min(90vh,810px);align-items:center}
 html body #create #stage{height:100%;min-height:0}
 html body #create #clist{gap:13px;max-height:90vh;justify-content:center}
 html body #create .cwrap .cinfo{max-height:94vh;align-self:center;overflow-y:auto}
 html body #create .cwrap .cinfo>*{flex-shrink:0}
}
@media(min-width:901px) and (max-height:810px){
 html body #create .cwrap .cinfo{padding:13px 17px!important;gap:5px!important}
 html body #create .cinfo #cDesc{font-size:14px}
 html body #create .cinfo #cBars{padding:6px 0;gap:3px 12px}
 html body #create .cinfo .lr{margin:1px 0}
}
@media(max-width:900px){
 html body #create .cwrap{display:flex;flex-direction:column;width:96%;max-width:610px}
 html body #create #clist{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:4px}
 html body #create #clist::before,html body #create #clist .ccard small{display:none}
 html body #create #clist .ccard{display:flex;flex-direction:column;padding:5px;min-width:0;gap:4px;align-items:center}
 html body #create #clist .ccard b{font-size:14px!important}
 html body #create #stage{min-height:46vh}
 html body #create .cwrap .cinfo{max-height:none;overflow:visible}
}
html body #charsM:not([hidden]){background:radial-gradient(ellipse at 50% 42%,#283c44aa,#060e15f5 82%)!important;backdrop-filter:blur(7px)}
html body:not(#a):not(#b):not(#c):not(#d) #charsM .mbox{width:min(1380px,96vw)!important;max-height:94vh!important}
html:not(.uik) body #charsM .mbox{background:linear-gradient(165deg,#172529f7,#0e151bf7)!important;border:1px solid #97774a!important;box-shadow:0 24px 70px #000a,inset 0 0 50px #0004!important}
html body #charsM .mbox header{display:flex;align-items:center;gap:16px;min-height:56px}
html:not(.uik) body #charsM .mbox header{background:linear-gradient(90deg,#101b1f,#304040,#101b1f)!important;border-bottom:1px solid #a18051!important}
html body #charsM .mbox header>span{font:500 25px Georgia,serif!important;color:#ffdfa4!important;letter-spacing:.06em}
html body #charsM .mbox header::before{content:attr(data-total);position:absolute;left:24px;font:700 12px 'Alegreya Sans';letter-spacing:.17em;color:#96c6be;background:none!important;width:auto!important;height:auto!important}
html body #charsM #charsBody{padding:16px!important;overflow-y:auto}
html body #charsM #charsBody .slots{display:grid!important;grid-template-columns:repeat(4,minmax(0,1fr))!important;gap:17px!important;padding:6px!important}
html body #charsM #charsBody .slots .slotc{isolation:isolate;min-width:0;border:1px solid #aa8956!important;background:linear-gradient(#16232b,#111a20 70%,#0e151b)!important;
 box-shadow:inset 0 0 0 3px #0b1013,inset 0 0 0 4px #ba976338,0 7px 17px #0006!important;border-radius:5px!important;padding:6px!important;transition:border-color .18s,box-shadow .18s}
html body #charsM #charsBody .slotc:is(:hover,:focus-within){border-color:#ffdd9b!important;box-shadow:inset 0 1px var(--sc),0 2px 22px var(--sc2)!important}
html body #charsM #charsBody .slots .slotc::after{display:none!important}
html body #charsM #charsBody .slotc .lvb{width:auto!important;height:auto!important;top:15px!important;right:14px!important;padding:5px 10px!important;border-radius:3px!important;font:700 12px 'Segoe UI'!important;color:#ffe5b5!important;background:#0e141acc!important;border:1px solid #d7b67699!important;box-shadow:none!important}
html body #charsM #charsBody .slotc canvas{display:block!important;width:100%!important;height:auto!important;aspect-ratio:9/10;object-fit:contain;margin:0!important;border:0!important;box-shadow:none!important;background:#101c24!important}
html body #charsM #charsBody .slotc .si{padding:10px!important;flex:1}
html body #charsM #charsBody .slotc .si .sn{font:600 23px/1.3 Georgia,serif!important;background:none!important;box-shadow:none!important;border:none!important;color:#ffe6b3!important;white-space:normal;overflow-wrap:anywhere}
html body #charsM #charsBody .slotc .si .sc{letter-spacing:.06em!important;font-size:14px!important;margin:4px 0 11px!important}
html body #charsM #charsBody .slotc .si .sm{display:grid!important;grid-template-columns:1fr auto;gap:5px;align-items:center;text-align:left;line-height:1.25;font:500 14px 'Alegreya Sans'!important;background:none!important;border:none!important;border-block:1px solid #baa7743d!important;box-shadow:none!important;padding:9px 1px!important;color:#d6d7d4!important;margin-bottom:12px}
html body #charsM #charsBody .sm span:nth-child(2){color:#f3ce85}
html body #charsM #charsBody .sm span:last-child:nth-child(3){grid-column:1/-1;color:#99adb3;font-size:12px}
html body #charsM #charsBody .slotc .si .btns{display:flex!important;gap:7px!important;margin-top:auto!important;flex-wrap:wrap}
html body #charsM #charsBody .slotc .btns .btn{height:37px!important;border-radius:4px!important}
html:not(.uik) body #charsM #charsBody .slotc .btns .pri,html:not(.uik) body #create #btnStart:not(:disabled){background:linear-gradient(#35685e,#173c37)!important;border:1px solid #b3c693!important;color:#f7f4d5!important;box-shadow:inset 0 1px #ffffff30!important;flex:2.2!important}
html body #charsM #charsBody .slotc .btns [data-slotdel]:not(.danger){background:#241a18!important;color:#deb7a2!important;border:1px solid #744b3d!important}
html body #charsM #charsBody .slotc.empty{display:flex!important;min-height:290px;justify-content:center;align-items:center!important;gap:16px!important;background:radial-gradient(ellipse at 50% 36%,#203a3d,#0c1418 80%)!important}
html body #charsM #charsBody .slotc.empty::before{content:"+";display:block!important;height:62px!important;width:62px!important;position:static!important;border:1px solid #d4b785;border-radius:50%;color:#e4c27f;font:400 42px/58px Georgia;text-align:center;background:none!important}
@media(max-width:990px){html body #charsM #charsBody .slots{grid-template-columns:repeat(2,minmax(0,1fr))!important}}
@media(max-width:560px){html body #charsM #charsBody .slots{grid-template-columns:1fr!important}html body #charsM .mbox header::before{display:none!important}}

html body #charsM #charsBody .slotc .si .btns .btn{padding:5px 9px!important;min-width:64px!important}
html body #charsM #charsBody .slotc .si .btns:has([data-slotcancel]) .pri{display:none!important}
html body #charsM #charsBody .slotc .si .btns [data-slotdel].danger{background:#682f27!important;color:#ffdfcc!important}
html body #charsM #charsBody .slotc .si .btns [data-slotcancel]{background:#203137!important;color:#ede5ce!important}
html body #charsM #charsBody .slotc .btns button:focus-visible,html body #create button:focus-visible{outline:2px solid #f1d692!important;outline-offset:2px}

html body #charsM #charsBody .slotc.empty .se{color:#b6c7c7!important;font:500 15px 'Alegreya Sans'!important}
html body #charsM #charsBody .slotc.empty .sn{color:#efd5a2!important;font:600 19px Georgia,serif!important}
html body #charsM #charsBody .slotc .si .sc{color:color-mix(in srgb,var(--sc) 70%,white)!important}
html:not(.uik) body #charsM #charsBody .slotc .si .btns button.pri{background:linear-gradient(#386a61,#153b3c)!important;border:1px solid #b0c19b!important;color:#fff0cd!important}
`;document.head.appendChild(st);}
