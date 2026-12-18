// Kent düzeni ve masaüstü komut çubuğu
{
 const style=document.createElement('style');
 style.id='kent-ui';
 const D='html.uik:not(.mob) body:not(#_u1):not(#_u2) #hud #dock';
 const K='html:not(.uik):not(.mob) body:not(#_u1):not(#_u2) #hud #dock';
 const Pn='html:not(.mob) body:not(#kent1):not(#kent2):not(#kent3):not(#kent4) .panel';
 style.textContent=`
html.uik #ukCer{width:176px!important;height:46px!important;background:none!important;padding-left:44px;box-sizing:border-box}
html.uik #ukCer .lv{left:0!important;right:auto!important;top:5px!important;width:38px;height:38px;border-radius:50%;display:grid;place-items:center;background:radial-gradient(circle at 50% 30%,#5a3a1a,#1a0f06);
  box-shadow:0 0 0 1px var(--ukG),0 0 10px rgba(243,213,142,.25);font:700 13px/1 'Cinzel',serif!important;color:#ffe6a8!important;letter-spacing:0!important}
html.uik #ukCer .b{left:46px!important;width:126px!important;height:7px!important;border-radius:4px!important;background:rgba(0,0,0,.6)!important;box-shadow:inset 0 0 0 1px rgba(216,170,92,.25)!important}
html.uik #ukCer .b i{background-size:126px 7px!important;border-radius:4px}
html.uik #ukCer .b1{top:9px!important}html.uik #ukCer .b2{top:20px!important}html.uik #ukCer .b3{top:31px!important}
html.uik #ukCer .hpN{position:absolute;left:46px;width:126px;top:-3px;font:700 9px 'Alegreya Sans';color:#e8d6b0;text-align:right;text-shadow:0 1px 2px #000}

/* Klasik tema can ve mana kürelerini korur. */
@media(min-width:761px){
 ${K} .dock-in{width:min(1220px,calc(100% - 24px))!important;height:84px!important;box-sizing:border-box!important;
 display:grid!important;grid-template-columns:96px minmax(0,1fr) minmax(0,1.04fr) 96px!important;align-items:center!important;
 gap:14px!important;bottom:8px!important;padding:0 15px!important;border-radius:14px!important;background:linear-gradient(#34291f,#16120f)!important}
 ${K} .dk-drg,${K} .dockart,${K} #hotbar .sep{display:none!important}
 ${K} .globe{height:72px!important;width:72px!important;scale:.85!important;inset:auto!important;transform:none!important;margin:0 auto!important}
 ${K} .xpbar{bottom:87px!important;width:min(960px,75%)!important;height:5px!important}
 ${K} #hotbar,${K} #menu{display:grid!important;grid-template-columns:repeat(10,minmax(0,1fr))!important;align-items:center!important;
  position:relative!important;inset:auto!important;gap:4px!important;background:none!important;box-shadow:none!important;border:0!important;width:100%!important;min-width:0!important;
  height:auto!important;transform:none!important;margin:0!important;padding:0!important}
 ${K} #hotbar .slot,${K} #menu>button{width:100%!important;min-width:0!important;margin:0!important;box-sizing:border-box!important;border-radius:7px!important}
 ${K} #hotbar .slot{aspect-ratio:1;height:auto!important}
 ${K} #hotbar .slot>img{max-width:88%!important;max-height:88%!important;object-fit:contain!important}
 ${K} #menu>button{height:51px!important;display:flex!important;align-items:flex-start!important;justify-content:center!important;padding:4px 0 0!important}
 ${K} #menu>button::before{content:attr(data-kent)!important;position:absolute!important;inset:auto 0 4px!important;
  width:100%!important;height:13px!important;font:600 10px/13px 'Segoe UI',sans-serif!important;display:block!important;
  background:none!important;opacity:1!important;color:#ffe1aa!important;letter-spacing:0!important;text-transform:none!important}
 ${K} #menu>button:is(:focus-visible,.on){outline:1px solid #ffd486!important;background:linear-gradient(#2a584d,#182622)!important}
}
@media(min-width:761px) and (max-width:1050px){
 ${K} .dock-in{grid-template-columns:70px minmax(0,1fr) 214px 70px!important;gap:9px!important;height:88px!important}
 ${K} #menu{grid-template-columns:repeat(5,1fr)!important}
 ${K} #menu>button{height:34px!important}
 ${K} #menu>button::before{display:none!important}
 ${K} .globe{scale:.68!important}
}


 ${D}{
   display:grid!important;grid-template-columns:178px minmax(0,1fr) minmax(0,1.08fr)!important;
   align-items:center!important;column-gap:16px!important;box-sizing:border-box!important;
   width:min(1220px,calc(100% - 24px))!important;height:76px!important;
   left:50%!important;right:auto!important;bottom:10px!important;transform:translateX(-50%)!important;
   padding:0 16px!important;zoom:1!important;scale:none!important;overflow:visible!important;
   background:none!important;border:none!important;box-shadow:none!important;
 }
 ${D}::before,${D}::after,${D} .dock-in::before,${D} .dock-in::after,${D} #ukToplar{display:none!important}
 ${D} #ukBar{position:absolute!important;inset:0!important;height:100%!important;width:100%!important;
   transform:none!important;border-radius:13px!important;backdrop-filter:none!important;
   background:linear-gradient(#302923f7,#161514fa 48%,#100f0efa)!important;
   border:1px solid #997749!important;box-shadow:inset 0 1px #ffffff1c,0 5px 16px #0009!important}
 ${D} #ukExp{top:auto!important;bottom:0!important}
 ${D} .dock-in{display:contents!important}
 ${D} #ukSol,${D} #hotbar,${D} #menu{position:relative!important;inset:auto!important;transform:none!important;scale:none!important;
   width:100%!important;min-width:0!important;zoom:1!important;margin:0!important;padding:0!important;box-sizing:border-box!important}
 ${D} #ukSol{grid-area:1/1;height:52px!important}
 ${D} #ukCer .hpN{top:-6px!important;font:600 11px/13px 'Segoe UI',sans-serif!important}
 ${D} #ukCer .lv{background:radial-gradient(#28484a,#10282d)!important;border:1px solid #e1bd7e!important}
 ${D} #hotbar,${D} #menu{display:grid!important;grid-template-columns:repeat(10,minmax(0,1fr))!important;align-items:center!important;gap:5px!important}
 ${D} #hotbar{grid-area:1/2;height:auto!important}
 ${D} #hotbar .sep{display:none!important}
 ${D} #hotbar button.slot{width:100%!important;height:auto!important;min-width:0!important;aspect-ratio:1!important;
   margin:0!important;border-radius:7px!important;box-sizing:border-box!important;border:1px solid #92734c!important;
   background:linear-gradient(135deg,#33281f,#100e0c)!important;box-shadow:inset 0 0 6px #000a!important}
 ${D} #hotbar button.slot[data-hot^=s]{border-color:#e1b971!important}
 ${D} #hotbar button.slot[data-hot^=f]{border-color:#685643!important}
 ${D} #hotbar button.slot>img{width:calc(100% - 6px)!important;height:calc(100% - 6px)!important;inset:3px!important;animation:none!important}
 ${D} #hotbar button.slot .key{left:0!important;top:-6px!important;font:700 10px/14px 'Segoe UI',sans-serif!important;background:#161411!important;color:#ffe6ae!important;border-radius:4px!important}
 ${D} #menu{grid-area:1/3;height:52px!important}
 ${D} #menu>button{height:50px!important;width:100%!important;min-width:0!important;margin:0!important;
   position:relative!important;border-radius:7px!important;border:1px solid #72583d!important;
   background:linear-gradient(#473729,#211b17)!important;box-shadow:inset 0 1px #fff1,0 2px 3px #0005!important}
 ${D} #menu>button:is(:hover,:focus-visible,.on,.ukAcik){background:linear-gradient(#32504b,#192e2f)!important;border-color:#f6cf88!important;outline:0!important}
 ${D} #menu>button::after,${D} #menu>button:is(.on,.ukAcik)::after{inset:3px 0 auto!important;margin:auto!important;width:26px!important;height:26px!important;background-size:contain!important}
 ${D} #menu button::before{content:attr(data-kent)!important;display:block!important;background:none!important;opacity:1!important;transform:none!important;width:auto!important;height:13px!important;position:absolute!important;inset:auto 0 4px!important;font:600 10.5px/13px 'Segoe UI',sans-serif!important;letter-spacing:0!important;text-transform:none!important;text-align:center;color:#f2dfbe!important;pointer-events:none}
 ${D} #hotbar .slot .cnt{line-height:13px!important;height:13px!important;top:auto!important;bottom:1px!important}
 @media(max-width:1170px){
   ${D}{column-gap:10px!important;padding:0 10px!important;height:68px!important}
   ${D} #menu,${D} #hotbar{gap:3px!important}
   ${D} #menu button::before{font-size:9px!important}
 }
 @media(max-width:1020px){
   ${D}{width:min(700px,calc(100% - 18px))!important;height:116px!important;grid-template-columns:178px minmax(0,1fr)!important;grid-template-rows:58px 50px!important}
   ${D} #menu{grid-area:2/1/3/3;height:48px!important}
   ${D} #menu>button{height:45px!important}
   ${D} #menu button::before{bottom:2px!important;font-size:10px!important}
 }
 @media(max-width:590px){
   ${D}{grid-template-columns:minmax(0,1fr)!important;height:133px!important;grid-template-rows:44px 44px 40px!important}
   ${D} #ukSol{grid-area:1/1;justify-content:center!important;scale:.85!important}
   ${D} #hotbar{grid-area:2/1;max-width:405px!important;justify-self:center}
   ${D} #menu{grid-area:3/1;height:36px!important}
   ${D} #menu>button{height:33px!important}
   ${D} #menu button::before{display:none!important}
 }
 ${Pn}{font-family:'Alegreya Sans','Segoe UI',sans-serif!important;font-size:15px!important;line-height:1.34!important;color:#f2e8d5!important;
   background:linear-gradient(155deg,#30261efc,#161613fc 54%,#121211fc)!important;
   border:1px solid #967647!important;border-radius:12px!important;box-shadow:0 14px 42px #0009,inset 0 1px #ffe4ad26!important;backdrop-filter:none!important}
 ${Pn} header{background:linear-gradient(100deg,#483322,#201c18)!important;border-bottom:1px solid #93734e!important}
 ${Pn} header>span{font:700 17px/1.2 Georgia,serif!important;letter-spacing:.5px!important;color:#ffe0a2!important}
 ${Pn} .body{scrollbar-color:#a48655 #181511;scrollbar-width:thin}
 ${Pn} :is(.btn,.tabs button,.bagtab){font:600 13px/1.15 'Segoe UI',sans-serif!important;letter-spacing:0!important;text-transform:none!important}
 ${Pn} :is(.tabs button.on,.bagtab.on,.btn.pri){background:linear-gradient(#37615b,#1e3938)!important;color:#fff3cd!important;border:1px solid #bb9860!important;box-shadow:none!important}
 ${Pn}#p-inv .invgrid{gap:5px!important;justify-content:center!important;padding:8px 4px!important}
 ${Pn}#p-inv .invgrid .slot{background:linear-gradient(145deg,#2d2822,#141310)!important;border:1px solid #60503d!important;border-radius:6px!important;box-shadow:inset 0 2px 4px #0006!important}
 ${Pn}#p-inv .invgrid .slot:is(.sel,:hover,:focus-visible){border-color:#f2c07a!important;box-shadow:inset 0 0 9px #d08d3f77!important}
 ${Pn}#p-inv .bagtabs{display:grid!important;grid-template-columns:repeat(4,1fr)!important;gap:4px!important}
 ${Pn}#p-inv .bagtab{width:auto!important;height:26px!important;border-radius:6px!important}
 ${Pn}#p-inv .bagtab small{display:inline!important;color:#d9bb87!important;margin-left:5px!important;font-size:11px!important}
 ${Pn}#p-inv .invbar>span{font:600 14px 'Segoe UI',sans-serif!important;color:#f2d39e!important}
 ${Pn}#p-skill .skc{background:linear-gradient(110deg,#372d22,#1d1b18)!important;border:1px solid #63513a!important;border-left:3px solid var(--sc,#a1804d)!important;box-shadow:none!important;border-radius:8px!important;margin:7px 0!important}
 ${Pn}#p-skill .skc-b .nm{font:700 16px/1.3 'Alegreya Sans',sans-serif!important;color:#ffdd9c!important}
 ${Pn}#p-skill .skc-b p,${Pn}#p-skill .sk-tip{font:400 14px/1.32 'Alegreya Sans',sans-serif!important;color:#e1d5c3!important}
 ${Pn}#p-skill .skc-meta span{color:#9cdade!important;font:600 12px 'Segoe UI',sans-serif!important}
 ${Pn}#p-inv .eqgrid .slot{font-size:11px!important;color:#dfc999!important}
 ${Pn}#p-inv .eqgrid{justify-self:center}
 ${Pn}#p-inv .ukYang{box-sizing:border-box!important;margin:3px auto!important;min-height:31px!important;height:31px!important;flex-shrink:0!important}
 @media(min-width:850px){
  ${Pn}#p-inv .invtop{display:grid!important;grid-template-columns:175px minmax(0,1fr)!important;gap:12px!important}
  ${Pn}#p-inv .invstats .isr{display:flex!important;justify-content:space-between!important;margin:0!important;padding:0!important;height:22px!important;min-height:0!important;font:500 13px/20px 'Segoe UI'!important;color:#dfc99f!important}
  ${Pn}#p-inv .invstats .isr.gold{display:none!important}
  ${Pn}#p-inv .invstats .isr b{padding:0 6px!important;height:18px!important;line-height:18px!important}
  ${Pn}#p-inv .invstats .isr b{color:#fff3d6!important}
  html.uik${Pn.replace('html','')}#p-inv{width:436px!important;max-width:calc(100vw - 26px)!important}
  html.uik${Pn.replace('html','')}#p-inv .invgrid{grid-template-columns:repeat(9,38px)!important;gap:4px!important;max-height:none!important;overflow:visible!important}
  html.uik${Pn.replace('html','')}#p-inv .invgrid .slot{width:38px!important;height:38px!important}
  html.uik${Pn.replace('html','')}#p-inv #b-inv{display:block!important;overflow-y:auto!important;padding:8px 12px!important}
  ${Pn}#p-skill .skc{margin:3px 0!important;min-height:78px!important;padding:8px!important}
 }
 ${Pn}#p-skill .skc-act button{min-height:32px!important}
 `;
 document.head.appendChild(style);
 const labels={char:'Karakter',inv:'Çanta',skill:'Beceri',quest:'Görev',social:'Sosyal',map:'Harita',mount:'Binek',chat:'Sohbet',help:'Yardım',pause:'Sistem',settings:'Sistem'};
 for(const b of document.querySelectorAll('#menu>button')){
   const t=labels[b.dataset.open||b.dataset.act];if(!t)continue;
   b.setAttribute('aria-label',b.title||t);
   b.dataset.kent=t;
 }
 const inv=renderInv;
 renderInv=function(){
   const out=inv.apply(this,arguments),el=document.querySelector('#p-inv .invbar>span');
   if(el&&P&&!MB.on)el.textContent='Çanta · '+(invCap()-freeCount())+'/'+invCap();
   return out;
 };
}

// Statik kent mobilyalarını yerleşim başına tek renkli geometride birleştir.
function kentKur(){
 const hi=zmQ()>=2&&!MB.on;
 const sites=[{x:VCX,y:VCY,n:'Yongan',face:0,id:'merkez'},...VK];
 const colors=[0x236463,0x78402a,0x883632,0x394e77];
 const trees={},boards=new Map(),small=new THREE.BoxGeometry(),stone=new THREE.CylinderGeometry(1,1,1,10);
 const metal=0xc69752,wood=0x60402a,base=0x86796a;
 const mat=new THREE.MeshLambertMaterial({vertexColors:true});
 const glow=new THREE.MeshStandardMaterial({color:0xf3bd64,emissive:0xff872a,emissiveIntensity:1.4,roughness:.62});
 const glass=new THREE.CylinderGeometry(.127,.115,.32,8);
 const plate=new THREE.PlaneGeometry(3.32,.77);
 function board(title,accent){
   if(boards.has(title))return boards.get(title);
   const canvas=document.createElement('canvas');canvas.width=512;canvas.height=128;
   const ctx=canvas.getContext('2d');
   ctx.fillStyle='#'+accent.toString(16).padStart(6,'0');ctx.fillRect(0,0,512,128);
   const shade=ctx.createLinearGradient(0,0,0,128);
   shade.addColorStop(0,'#ffffff17');shade.addColorStop(1,'#00000082');
   ctx.fillStyle=shade;ctx.fillRect(0,0,512,128);
   ctx.strokeStyle='#f4c57b';ctx.lineWidth=4;ctx.strokeRect(6,6,500,116);
   ctx.lineWidth=1;ctx.strokeRect(13,13,486,102);
   ctx.fillStyle='#f2d38c';
   for(const x of [37,475]){ctx.save();ctx.translate(x,64);ctx.rotate(Math.PI/4);ctx.fillRect(-9,-9,18,18);ctx.restore();}
   ctx.font='bold 52px Georgia,serif';ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillStyle='#fff1c7';ctx.fillText(title,256,66,394);
   const map=new THREE.CanvasTexture(canvas);map.colorSpace=THREE.SRGBColorSpace;map.anisotropy=Math.min(4,R3.capabilities.getMaxAnisotropy());
   const m=new THREE.MeshBasicMaterial({map,toneMapped:false});boards.set(title,m);return m;
 }
 for(const [idx,v] of sites.entries()){
   const group=new THREE.Group(),pos=[],colorsOut=[],normals=[];
   group.name='Kent';group.position.set(v.x,0,v.y);SC.add(group);
   const accent=colors[idx],occupied=[];
   const local=(x,z)=>vkRot(v,x,z);
   const clear=(x,z,r)=>x>2&&z>2&&x<MW-2&&z<MH-2&&ground[Math.floor(z)*MW+Math.floor(x)]===2&&
     !solid[Math.floor(z)*MW+Math.floor(x)]&&!NPCS.some(n=>Math.hypot(n.x/T-x,n.y/T-z)<r+1.8)&&
     !houses.some(h=>Math.hypot(h.x-x,h.y-z)<Math.hypot(h.hw||2,h.hd||2)+r)&&
     !occupied.some(p=>Math.hypot(p[0]-x,p[1]-z)<p[2]+r);
   const color=new THREE.Color();
   function block(geo,x,y,z,w,h,d,yaw,c){
     const C=Math.cos(yaw),S=Math.sin(yaw),p=geo.attributes.position,n=geo.attributes.normal;
     color.setHex(c);
     for(let i=0;i<geo.index.count;i++){
       const k=geo.index.getX(i),dx=p.getX(k)*w,dz=p.getZ(k)*d;
       pos.push(x-v.x+C*dx+S*dz,y+p.getY(k)*h,z-v.y-S*dx+C*dz);
       normals.push(C*n.getX(k)+S*n.getZ(k),n.getY(k),-S*n.getX(k)+C*n.getZ(k));
       colorsOut.push(color.r,color.g,color.b);
     }
   }
   function sign(x,z,title,ang){
     const y=hAt(x,z),ca=Math.cos(ang),sa=Math.sin(ang);
     occupied.push([x,z,1.8]);
     for(const side of [-1,1]){
       const px=x+ca*side*1.82,pz=z-sa*side*1.82;
       block(stone,px,y+.22,pz,.24,.54,.24,ang,base);
       block(small,px,y+1.67,pz,.155,3.1,.155,ang,wood);
       for(const h of [.54,2.23,3.13])block(small,px,y+h,pz,.2,.09,.2,ang,metal);
     }
     block(small,x,y+2.68,z,3.55,.94,.18,ang,wood);
     block(small,x,y+3.23,z,4.17,.16,.62,ang,0x332d29);
     block(small,x,y+3.34,z,3.87,.1,.37,ang,accent);
     for(const side of [1,-1]){
       const face=new THREE.Mesh(plate,board(title,accent));
       face.rotation.y=ang+(side===1?0:Math.PI);
       face.position.set(x-v.x+side*sa*.1,y+2.68,z-v.y+side*ca*.1);group.add(face);
     }
     const lx=x+sa*.46+ca*1.76,lz=z+ca*.46-sa*1.76;
     block(small,lx-sa*.22,y+3.36,lz-ca*.22,.09,.085,.66,ang,wood);
     block(stone,lx,y+3.21,lz,.029,.26,.029,ang,metal);
     for(const h of [2.76,3.10])block(stone,lx,y+h,lz,.16,.055,.16,ang,wood);
     const lamp=new THREE.Mesh(glass,glow);lamp.position.set(lx-v.x,y+2.93,lz-v.y);group.add(lamp);
     LIGHTSRC.push({x:lx,y:y+2.93,z:lz,c:0xffba68,i:1.35,night:1});
   }
   const [gx,gz]=local(idx?15:35,idx?4.9:6);
   if(clear(gx,gz,1.6))sign(gx,gz,v.n,Math.PI/2-v.face);
   const names={smith:'Demirci',shop:'Pazar',arms:'Silahçı',books:'Kitapçı',stable:'Seyis',tele:'Geçit'};
   for(const n of NPCS){
     const title=names[n.id],nx=n.x/T,nz=n.y/T;
     if(!title||Math.hypot(nx-v.x,nz-v.y)>(idx?14:38))continue;
     const angle=koyFace(nx-v.x,nz-v.y);
     for(const offset of [3.7,-3.7,5,-5]){
       const x=nx+Math.cos(angle)*offset-Math.sin(angle)*1.6;
       const z=nz-Math.sin(angle)*offset-Math.cos(angle)*1.6;
       if(!clear(x,z,1.55))continue;
       sign(x,z,title,angle);break;
     }
   }
   // İki taraflı ağaçlı yaya aksı. Kapılar, geçiş şeritleri ve NPC çevresi boş kalır.
   const count=idx?4:8;
   for(let k=0;k<count;k++)for(const side of [-1,1]){
     const a=v.face+k*Math.PI*2/count,along=idx?12.4:33.9,across=side*(idx?4.35:5.4);
     const x=v.x+along*Math.cos(a)-across*Math.sin(a),z=v.y+along*Math.sin(a)+across*Math.cos(a);
     if(!clear(x,z,1.35))continue;
     const y=hAt(x,z),seed=hash(Math.floor(x),Math.floor(z)),ang=koyFace(x-v.x,z-v.y);
     occupied.push([x,z,1.35]);
     const type=BMAP===4?'snowpine':idx===3?'pine':idx===2?'redoak':idx===1?'sakura':'oak';
     const size=(idx?1.05:1.32)+.19*seed;
     (trees[type]??=[]).push({x,y:y+.16,z,s:size,sy:size*(.95+seed*.19),r:seed*6.28,c:[.85+seed*.17,.88+seed*.15,.8+seed*.13]});
     block(stone,x,y+.08,z,1.16,.24,1.16,ang,base);
     block(stone,x,y+.22,z,1.2,.105,1.2,ang,0xb8a68a);
     block(stone,x,y+.28,z,1.04,.04,1.04,ang,0x4c3928);
     if(hi){
       for(let i=0;i<7;i++){
         const r=i*Math.PI*2/7;
         (trees.bush??=[]).push({x:x+.77*Math.cos(r),y:y+.28,z:z+.77*Math.sin(r),s:.45,r,c:[.8,1,.75]});
       }
       const bx=x+Math.sin(ang)*1.65,bz=z+Math.cos(ang)*1.65;
       for(const side2 of [-1,1])block(small,bx+Math.cos(ang)*side2*.63,y+.23,bz-Math.sin(ang)*side2*.63,.18,.48,.42,ang,base);
       for(const i of [-1,0,1])block(small,bx+Math.sin(ang)*i*.18,y+.51,bz+Math.cos(ang)*i*.18,1.98,.11,.156,ang,i?wood:0x906039);
       block(small,bx-Math.sin(ang)*.25,y+.84,bz-Math.cos(ang)*.25,1.98,.29,.09,ang,wood);
       for(const j of [-1,1])block(small,bx+Math.cos(ang)*j*.75-Math.sin(ang)*.25,y+.65,bz-Math.sin(ang)*j*.75-Math.cos(ang)*.25,.07,.66,.07,ang,0x362b1d);
     }
   }
   if(pos.length){
     const geo=new THREE.BufferGeometry();
     for(const [name,data] of [['position',pos],['color',colorsOut],['normal',normals]])geo.setAttribute(name,new THREE.Float32BufferAttribute(data,3));
     geo.computeBoundingSphere();
     const mesh=new THREE.Mesh(geo,mat);mesh.castShadow=hi;mesh.receiveShadow=true;group.add(mesh);
   }
   if(typeof pfRegGroup==='function')pfRegGroup(group,idx?24:42);
 }
 for(const [key,list] of Object.entries(trees))if(PROTO[key])instGroup(key,PROTO[key],folMat(),list,{tint:true,cast:key!=='bush',recv:true});
 small.dispose();stone.dispose();
}
{
 const build=koyBuild;
 koyBuild=function(){
   const was=KOY.built,result=build.apply(this,arguments);
   if(!was&&KOY.built)try{kentKur();}catch(e){console.warn('Kent kurulumu',e);}
   return result;
 };
}
