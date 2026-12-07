// ================= ARAYÜZ v5 (10.6.0): Ötüken süsleme dili =================
// Koçboynuzu köşeli bronz çerçeveler, firuze kakmalar, keçe dokulu koyu zemin, pahlı köşeler, alt şeritte motif bordür.
// Tüm süsler bu dosyada SVG olarak çizilir (dış görsel yok).
(()=>{const enc=s=>'url("data:image/svg+xml,'+encodeURIComponent(s).replace(/'/g,'%27')+'")';
  const G=`<defs><linearGradient id='g' x1='0' y1='0' x2='1' y2='1'><stop offset='0' stop-color='#f8e2a4'/><stop offset='.42' stop-color='#c4914a'/><stop offset='.75' stop-color='#7a5220'/><stop offset='1' stop-color='#b8863e'/></linearGradient>
    <radialGradient id='t' cx='.35' cy='.3' r='.8'><stop offset='0' stop-color='#c8fff4'/><stop offset='.4' stop-color='#3fcfb8'/><stop offset='1' stop-color='#0d5a50'/></radialGradient></defs>`;
  // one corner (top-left) of a 96×96 frame; the others are mirrored copies
  const corner=`<path d='M1 1h31v7H8v24H1z' fill='#0b0806'/><path d='M2.5 2.5h27v3.2H7.6q-1.9 0-1.9 1.9v22.1H2.5z' fill='url(#g)'/>
    <path d='M11 27c0-9 3.5-14.5 10-14.5 5.4 0 6.6 6.3 2.4 7.4-3.2.9-4.7-2.4-2.6-3.6' fill='none' stroke='#0b0806' stroke-width='3.6' stroke-linecap='round'/>
    <path d='M11 27c0-9 3.5-14.5 10-14.5 5.4 0 6.6 6.3 2.4 7.4-3.2.9-4.7-2.4-2.6-3.6' fill='none' stroke='url(#g)' stroke-width='1.8' stroke-linecap='round'/>
    <path d='M27 11c-9 0-14.5 3.5-14.5 10 0 5.4 6.3 6.6 7.4 2.4.9-3.2-2.4-4.7-3.6-2.6' fill='none' stroke='#0b0806' stroke-width='3.6' stroke-linecap='round'/>
    <path d='M27 11c-9 0-14.5 3.5-14.5 10 0 5.4 6.3 6.6 7.4 2.4.9-3.2-2.4-4.7-3.6-2.6' fill='none' stroke='url(#g)' stroke-width='1.8' stroke-linecap='round'/>
    <rect x='2.2' y='2.2' width='7.6' height='7.6' rx='1' transform='rotate(45 6 6)' fill='#0b0806'/><rect x='3.6' y='3.6' width='4.8' height='4.8' transform='rotate(45 6 6)' fill='url(#t)'/>`;
  const frame=(edge=1)=>`<svg xmlns='http://www.w3.org/2000/svg' width='96' height='96' viewBox='0 0 96 96'>${G}
    <rect x='4' y='4' width='88' height='88' fill='none' stroke='#0b0806' stroke-width='5'/><rect x='4' y='4' width='88' height='88' fill='none' stroke='url(#g)' stroke-width='${2*edge}'/>
    <rect x='8.5' y='8.5' width='79' height='79' fill='none' stroke='#d8b26a' stroke-opacity='.35' stroke-width='.9'/>
    <g>${corner}</g><g transform='translate(96 0) scale(-1 1)'>${corner}</g><g transform='translate(0 96) scale(1 -1)'>${corner}</g><g transform='translate(96 96) scale(-1 -1)'>${corner}</g></svg>`;
  // light frame: thin bronze line with small turquoise studs (chat, tracker, plates)
  const lite=`<svg xmlns='http://www.w3.org/2000/svg' width='48' height='48' viewBox='0 0 48 48'>${G}<rect x='2' y='2' width='44' height='44' fill='none' stroke='#0b0806' stroke-width='3'/><rect x='2' y='2' width='44' height='44' fill='none' stroke='url(#g)' stroke-width='1.3'/>
    ${[[2,2],[46,2],[2,46],[46,46]].map(([x,y])=>`<rect x='${x-3.2}' y='${y-3.2}' width='6.4' height='6.4' transform='rotate(45 ${x} ${y})' fill='#0b0806'/><rect x='${x-2}' y='${y-2}' width='4' height='4' transform='rotate(45 ${x} ${y})' fill='url(#t)'/>`).join('')}</svg>`;
  const felt=`<svg xmlns='http://www.w3.org/2000/svg' width='180' height='180'><filter id='n'><feTurbulence type='fractalNoise' baseFrequency='.85' numOctaves='3' stitchTiles='stitch'/><feColorMatrix values='0 0 0 0 .62  0 0 0 0 .5  0 0 0 0 .36  0 0 0 .11 0'/></filter><rect width='100%' height='100%' filter='url(#n)'/></svg>`;
  // running ram-horn band (Türk motifi) for header rules and the dock's upper edge
  const band=`<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 40 14'>${G}<path d='M0 7h40' stroke='#0b0806' stroke-width='5'/><path d='M0 7h40' stroke='url(#g)' stroke-width='.9' stroke-opacity='.6'/>
    <path d='M8 7c0-4 3-5.6 5.6-5.6 2.4 0 3 2.8 1 3.3-1.4.4-2.1-1-1.2-1.6M32 7c0 4-3 5.6-5.6 5.6-2.4 0-3-2.8-1-3.3 1.4-.4 2.1 1 1.2 1.6' fill='none' stroke='url(#g)' stroke-width='1.25' stroke-linecap='round'/>
    <rect x='18' y='5' width='4' height='4' transform='rotate(45 20 7)' fill='url(#t)'/></svg>`;
  const ring=`<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 200 200'>${G}
    <circle cx='100' cy='100' r='91' fill='none' stroke='#0b0806' stroke-width='12'/><circle cx='100' cy='100' r='91' fill='none' stroke='url(#g)' stroke-width='6'/>
    <circle cx='100' cy='100' r='86.5' fill='none' stroke='#0b0806' stroke-width='1.6'/><circle cx='100' cy='100' r='95.5' fill='none' stroke='#f3d58f' stroke-opacity='.5' stroke-width='.8'/>
    ${Array.from({length:24},(_,i)=>{const a=i/24*Math.PI*2,c=Math.cos(a),s=Math.sin(a);return i%6===0?'':`<line x1='${100+c*88.5}' y1='${100+s*88.5}' x2='${100+c*93.5}' y2='${100+s*93.5}' stroke='#0b0806' stroke-width='1.2'/>`;}).join('')}
    ${[0,90,180,270].map(d=>`<g transform='rotate(${d} 100 100)'><path d='M100 2l7 7-7 7-7-7z' fill='#0b0806'/><path d='M100 4.5l4.5 4.5-4.5 4.5-4.5-4.5z' fill='url(#t)'/></g>`).join('')}
    ${[45,135,225,315].map(d=>`<g transform='rotate(${d} 100 100)'><circle cx='100' cy='9' r='3.6' fill='#0b0806'/><circle cx='100' cy='9' r='2.3' fill='url(#g)'/></g>`).join('')}</svg>`;
  const F=enc(frame()),FL=enc(lite),FT=enc(felt),B=enc(band),RG=enc(ring);
  const css=`
:root{--fr:${F};--frl:${FL};--felt:${FT};--band:${B};--tq:#3fcfb8;--fbg:#120e0a}
.o5f{border:10px solid transparent!important;border-image:var(--fr) 32 / 24px / 3px stretch!important;border-radius:0!important;
  background:var(--felt),radial-gradient(ellipse at 50% 0%,#3a2a1a66,transparent 65%),linear-gradient(180deg,#1c1510f6,#0e0b08f8) padding-box!important;background-clip:border-box!important}
.o5l{border:5px solid transparent!important;border-image:var(--frl) 8 / 8px / 3px stretch!important;border-radius:0!important}
/* oyuncu levhası */
#hud .plate{border:10px solid transparent!important;border-image:var(--fr) 32 / 24px / 3px stretch!important;border-radius:0!important;
  background:var(--felt),radial-gradient(ellipse at 18% 50%,color-mix(in srgb,var(--cc,#d8b26a) 16%,transparent),transparent 60%),linear-gradient(180deg,#1c1510f2,#0d0a07f5) padding-box!important;background-clip:border-box!important;
  padding:6px 14px 6px 6px!important;box-shadow:0 14px 32px #000b!important}
#hud .portrait{box-shadow:0 0 0 2px #0b0806,0 0 0 4.5px #c4914a,0 0 0 6px #0b0806,0 0 0 7px #f3d58f88,0 0 0 9px #0b0806aa,0 0 20px color-mix(in srgb,var(--cc,#d8b26a) 50%,transparent)!important}
#hud .lvbadge{clip-path:polygon(50% 0,100% 50%,50% 100%,0 50%)!important;min-width:34px!important;height:28px!important;line-height:28px!important;padding:0 8px!important;bottom:-14px!important;
  background:radial-gradient(circle at 50% 35%,#8af3e2,#21a592 45%,#0c4a42)!important;color:#fff!important;text-shadow:0 1px 2px #000!important;font:800 13px var(--body)!important}
#hud .pb{border-radius:2px!important;height:13px!important;border:1px solid #0b0806!important;box-shadow:0 0 0 1px #c4914a88,inset 0 2px 4px #000c!important;background:#0a0806!important}
#hud .pb i{border-radius:1px!important}
#hud .pb.hp i{background:linear-gradient(180deg,#ff8a6e,#d42a1c 45%,#7e0d08)!important}
#hud .pb.sp i{background:linear-gradient(180deg,#7ec0ff,#2266d8 45%,#0c2c78)!important}
#hud .pb.ex{height:6px!important}
/* mini harita halkası ve bölge levhası */
#hud .mini{position:absolute}
#hud .mini::before{content:"";position:absolute;left:50%;top:-14px;width:178px;height:178px;transform:translateX(-50%);background:${RG} center/contain no-repeat;pointer-events:none;z-index:2;filter:drop-shadow(0 6px 12px #000b)}
#hud .mini canvas{box-shadow:none!important;border:0!important}
#hud .zone{position:relative;z-index:3;margin-top:12px!important;padding:3px 18px;font:700 14px var(--display)!important;letter-spacing:.08em;color:#f6e6c0!important;
  background:linear-gradient(180deg,#2a1e12,#120c07);border:4px solid transparent;border-image:var(--frl) 8 / 8px / 2px stretch;clip-path:polygon(10px 0,calc(100% - 10px) 0,100% 50%,calc(100% - 10px) 100%,10px 100%,0 50%)}
#hud .clock{margin-top:2px}
/* görev izleyici */
#hud .tracker{text-align:left!important;padding:8px 12px 9px!important;border:5px solid transparent;border-image:var(--frl) 8 / 8px / 2px stretch;
  background:var(--felt),linear-gradient(180deg,#1a130dd8,#0c0906d8) padding-box!important;background-clip:border-box!important;box-shadow:0 8px 22px #0009}
#hud .tracker .qn{display:flex;align-items:center;gap:7px;color:#f3d58f!important}
#hud .tracker .qn::before{content:"";width:9px;height:9px;flex:none;transform:rotate(45deg);background:radial-gradient(circle at 35% 30%,#c8fff4,#3fcfb8 45%,#0d5a50);box-shadow:0 0 0 1.5px #0b0806,0 0 8px #3fcfb888}
/* sohbet */
.cbox:hover,.cbox.act{border-radius:0!important;border:5px solid transparent!important;border-image:var(--frl) 8 / 8px / 2px stretch!important;background:var(--felt),linear-gradient(180deg,#140f0ae8,#0a0806d8) padding-box!important;background-clip:border-box!important}
/* alt şerit */
.dock-in::before{border-radius:0!important;border:0!important;background:var(--felt),linear-gradient(180deg,#1e1610f6,#0a0806fa)!important;
  clip-path:polygon(26px 0,calc(100% - 26px) 0,100% 26px,100% 100%,0 100%,0 26px);box-shadow:none!important}
.dock-in::after{content:"";position:absolute;left:74px;right:74px;bottom:calc(72px + var(--sb) - 8px);height:16px;background:var(--band) center/40px 14px repeat-x;pointer-events:none;filter:drop-shadow(0 2px 2px #000)}
.hotbar{border-radius:0!important;border:1px solid #0b0806!important;background:linear-gradient(180deg,#070504,#140e09)!important;box-shadow:0 0 0 1px #c4914a66,inset 0 2px 10px #000!important;
  clip-path:polygon(8px 0,calc(100% - 8px) 0,100% 8px,100% calc(100% - 8px),calc(100% - 8px) 100%,8px 100%,0 calc(100% - 8px),0 8px)}
.hotbar .slot,.slot{border-radius:0!important;clip-path:polygon(6px 0,calc(100% - 6px) 0,100% 6px,100% calc(100% - 6px),calc(100% - 6px) 100%,6px 100%,0 calc(100% - 6px),0 6px);
  border:0!important;box-shadow:inset 0 0 0 1px #0b0806,inset 0 0 0 2.5px #8a6430,inset 0 0 0 3.5px #0b0806,inset 0 -10px 16px -8px #000!important}
.slot:not(.rar){background:radial-gradient(circle at 50% 30%,#2a2219,#0b0806 78%)!important}
.slot.rar{box-shadow:inset 0 0 0 1px #0b0806,inset 0 0 0 2.5px var(--rc),inset 0 0 0 3.5px #0b0806,inset 0 -12px 16px -6px var(--rc)!important}
.slot .key{left:5px!important;top:3px!important;color:#f3d58f!important}
.menu button,.dmenu button{border-radius:0!important;clip-path:polygon(6px 0,calc(100% - 6px) 0,100% 6px,100% calc(100% - 6px),calc(100% - 6px) 100%,6px 100%,0 calc(100% - 6px),0 6px);
  background:radial-gradient(circle at 50% 30%,#2e241a,#0e0a07 80%)!important;box-shadow:inset 0 0 0 1px #0b0806,inset 0 0 0 2.5px #8a6430,inset 0 0 0 3.5px #0b0806!important;border:0!important}
.menu button:hover,.dmenu button:hover{background:radial-gradient(circle at 50% 30%,#4a3622,#140e08 80%)!important;box-shadow:inset 0 0 0 1px #0b0806,inset 0 0 0 2.5px #f3d58f,inset 0 0 0 3.5px #0b0806,inset 0 0 14px #f3d58f33!important}
/* pencereler */
.panel,.modal .card,.modal>section{border:10px solid transparent!important;border-image:var(--fr) 32 / 24px / 3px stretch!important;border-radius:0!important;
  background:var(--felt),radial-gradient(ellipse at 50% 0%,#3a2a1a55,transparent 60%),linear-gradient(180deg,#1b1510f8,#0d0a07fa) padding-box!important;background-clip:border-box!important;box-shadow:0 24px 60px #000d!important}
#p-inv{background:var(--felt),radial-gradient(ellipse at 50% 0%,#3a2a1a55,transparent 60%),linear-gradient(180deg,#1b1510f8,#0d0a07fa) padding-box!important;background-clip:border-box!important}
.panel>header,.modal header{position:relative;background:linear-gradient(180deg,#2c2014,#160f09)!important;border-bottom:0!important;padding-bottom:12px!important}
.panel>header::after,.modal header::after{content:"";position:absolute;left:8px;right:8px;bottom:-5px;height:12px;background:var(--band) center/34px 12px repeat-x;pointer-events:none}
.panel>header span,.modal header span,.modal header h2{-webkit-text-fill-color:#f3d58f!important;background:none!important;font-family:var(--display)!important;letter-spacing:.1em;color:#f3d58f!important;text-shadow:0 1px 0 #000,0 0 12px #f3d58f33}
.panel .x,.modal .x{width:26px;height:26px;border:0!important;border-radius:0!important;clip-path:polygon(50% 0,100% 50%,50% 100%,0 50%);background:radial-gradient(circle at 50% 35%,#a8382c,#5a120c)!important;color:#ffe6c8!important;font-weight:800}
.panel .x:hover,.modal .x:hover{background:radial-gradient(circle at 50% 35%,#e0503c,#7a1810)!important}
.btn{border-radius:0!important;border:1px solid #0b0806!important;box-shadow:inset 0 0 0 1px #8a6430,inset 0 1px 0 #f3d58f33!important;background:linear-gradient(180deg,#30261b,#16100b)!important;
  clip-path:polygon(5px 0,calc(100% - 5px) 0,100% 5px,100% calc(100% - 5px),calc(100% - 5px) 100%,5px 100%,0 calc(100% - 5px),0 5px)}
.btn:hover{box-shadow:inset 0 0 0 1px #f3d58f,inset 0 0 12px #f3d58f33!important}
.btn.pri{background:linear-gradient(180deg,#b3382a,#7a1a12 55%,#4e0e09)!important;box-shadow:inset 0 0 0 1px #f3d58f,inset 0 1px 0 #ffd0a866!important;color:#fff1dc!important;text-shadow:0 1px 1px #000}
.btn.pri:hover{background:linear-gradient(180deg,#d04432,#8e2016 55%,#5a100a)!important}
/* giriş ekranı */
.hsx-card{border-radius:0!important;border:10px solid transparent!important;border-image:var(--fr) 32 / 26px / 4px stretch!important;
  background:var(--felt),radial-gradient(ellipse at 50% 0%,#4a321c55,transparent 60%),linear-gradient(180deg,#1c1510f2,#0c0906f6) padding-box!important;background-clip:border-box!important;box-shadow:0 30px 80px #000d!important;backdrop-filter:blur(4px)}
.hsx-tabs{border-radius:0!important;background:#0a0705!important;box-shadow:inset 0 0 0 1px #8a643088!important}
.hsx-tabs button{border-radius:0!important}
.hsx-tabs button.on,.hsx-tabs .on{background:linear-gradient(180deg,#3a2a18,#1a120a)!important;color:#f3d58f!important;box-shadow:inset 0 -2px 0 #3fcfb8,inset 0 0 0 1px #c4914a!important}
.hsx-in{border-radius:0!important;background:#0a0705!important;box-shadow:inset 0 0 0 1px #6a4a22,inset 0 2px 6px #000!important}
.hsx-in:focus-within{box-shadow:inset 0 0 0 1px #f3d58f,0 0 0 3px #3fcfb833!important}
.hsx-go{border-radius:0!important;clip-path:polygon(10px 0,calc(100% - 10px) 0,100% 50%,calc(100% - 10px) 100%,10px 100%,0 50%);
  background:linear-gradient(180deg,#c8402e,#8a1e14 55%,#561009)!important;color:#fff1dc!important;box-shadow:inset 0 0 0 1px #f3d58f,inset 0 2px 0 #ffd0a866!important;text-shadow:0 1px 2px #000}
.hsx-go:hover{background:linear-gradient(180deg,#e04e38,#a0261a 55%,#62120a)!important}
.hsx-guest{border-radius:0!important;clip-path:polygon(8px 0,calc(100% - 8px) 0,100% 50%,calc(100% - 8px) 100%,8px 100%,0 50%);background:linear-gradient(180deg,#241a10,#110b07)!important;box-shadow:inset 0 0 0 1px #8a6430!important}
.hsx-feat .hsx-ind,.hsx-feat b{border-radius:0!important}
.hsx-sigil{filter:drop-shadow(0 0 18px #3fcfb855)}

#hud .zone{-webkit-text-fill-color:#f6e6c0!important;color:#f6e6c0!important;text-shadow:0 1px 2px #000,0 0 10px #f3d58f44!important;background:linear-gradient(180deg,#3a2a18,#160f08)!important;font-size:13px!important}
.hsx-card:before{display:none!important}
#p-inv .eqgrid{background:radial-gradient(ellipse at 50% 45%,#4a362055,transparent 70%),linear-gradient(180deg,#140f0aee,#0a0705dd)!important;border:0!important;border-radius:0!important;box-shadow:inset 0 0 0 1px #6a4a22,inset 0 0 30px #000a!important}
#p-inv .invgrid,#p-inv .invstats{background:linear-gradient(180deg,#120d09,#0a0705)!important;border:0!important;border-radius:0!important;box-shadow:inset 0 0 0 1px #6a4a22,inset 0 2px 14px #000c!important}
#p-inv .invgrid .slot:not(:has(img)){background:radial-gradient(circle at 50% 30%,#241c14,#0b0806 78%)!important;opacity:1!important}
#p-inv .bagtab{border-radius:0!important;clip-path:polygon(10px 0,calc(100% - 10px) 0,100% 50%,calc(100% - 10px) 100%,10px 100%,0 50%);border:0!important;background:linear-gradient(180deg,#241a10,#110b07)!important;box-shadow:inset 0 0 0 1px #8a6430!important}
#p-inv .bagtab.on{background:linear-gradient(180deg,#f0cf8c,#a87434)!important;color:#1a0f04!important}
`;
  const st=document.createElement('style');st.id='ui5';st.textContent=css;document.head.appendChild(st);})();
