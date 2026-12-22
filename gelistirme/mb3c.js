// ================= MB3 (C): TELEFON ARAYÜZÜ =================
// Masaüstü çubuğu, sohbet penceresi ve üst düğmeler telefonda kaldırılır; yerine dokunmaya uygun, birbirine binmeyen tek düzen gelir.
// Sol üst: portre + can/SP · altında görev ve son iki sohbet satırı · sol alt: analog çubuk · sağ alt: Saldır, 4 beceri, 2 iksir, topla/yuvarlan/binek/hedef
// Sağ üst: mini harita, çanta ve ☰ menü (bütün pencereler buradan). Pencereler tam ekran açılır ve içinde kayar.
if(MB.on){
const B='html.mob body'+':not(#_)'.repeat(48)+' ';
const st=document.createElement('style');st.id='mb3css';st.textContent=`
html.mob{--sal:env(safe-area-inset-left,0px);--sar:env(safe-area-inset-right,0px);--sat:env(safe-area-inset-top,0px);--sab:env(safe-area-inset-bottom,0px);--k:1}
@media (max-height:345px){html.mob{--k:.86}}@media (min-height:520px){html.mob{--k:1.18}}@media (min-height:720px){html.mob{--k:1.35}}
${B}{padding:0!important}
/* masaüstü öğeleri telefonda yok */
${B}#dock,${B}#mbTop,${B}.plate,${B}#ptBtns,${B}#evCalB,${B}#duBtn,${B}#evRib,${B}#evCmp,${B}#log,${B}.cbox,${B}#tracker,${B}#kvTur,${B}#kvRing,${B}#tr103Guide,${B}#mbTalk[hidden],${B}#mbR #hotbar,${B}#ukBar,${B}#ukSol,${B}#bagWarn,${B}#nav128,${B}#touch,${B}#hwBox,${B}.dock,${B}.xpbar{display:none!important}
${B.replace('html.mob','html.mob.m3chat')}.cbox.cbox{display:flex!important;flex-direction:column!important;position:fixed!important;left:calc(var(--sal) + 8px)!important;right:auto!important;top:calc(var(--sat) + 8px)!important;bottom:calc(var(--sab) + 8px)!important;width:min(560px,calc(100vw - 16px))!important;height:auto!important;max-width:none!important;max-height:none!important;transform:none!important;zoom:1!important;z-index:55!important;opacity:1!important;background:#120c08f2!important;border:1px solid #9a7238!important;border-radius:10px!important;overflow:hidden!important;pointer-events:auto!important}
${B.replace('html.mob','html.mob.m3chat')}.cbox.cbox>*{flex:none!important;order:1}${B.replace('html.mob','html.mob.m3chat')}.cbox.cbox>.chatf{order:2!important;margin:4px 8px 6px!important;display:flex!important}${B.replace('html.mob','html.mob.m3chat')}.cbox.cbox>.chatf :is(input,select,button){height:40px!important;font-size:16px!important;min-width:0}${B.replace('html.mob','html.mob.m3chat')}.cbox.cbox>.chatf input{flex:1!important}
${B.replace('html.mob','html.mob.m3chat')}.cbox.cbox>#log{display:block!important;order:3!important;flex:1 1 auto!important;min-height:0!important;height:auto!important;max-height:none!important;width:auto!important;position:static!important;overflow-y:auto!important;touch-action:pan-y!important;pointer-events:auto!important;mask:none!important;-webkit-mask:none!important;padding:4px 8px!important;font-size:13px!important}
/* durum */
#m3S{position:absolute;left:calc(var(--sal) + 8px);top:calc(var(--sat) + 6px);z-index:8;display:flex;align-items:center;gap:7px;transform:scale(var(--k));transform-origin:0 0;pointer-events:auto}
#m3S .av{position:relative;width:50px;height:50px;border-radius:50%;border:2px solid #d2a052;background:#120c07;overflow:visible;flex:none;box-shadow:0 2px 8px #000a}
#m3S .av canvas{width:100%!important;height:100%!important;border-radius:50%;display:block;position:static!important;margin:0!important;transform:none!important}
#m3S .av b{position:absolute;left:50%;bottom:-6px;transform:translateX(-50%);min-width:22px;padding:0 5px;border-radius:9px;background:#1c1209;border:1px solid #d2a052;color:#ffe2a0;font:800 11px/15px var(--body);text-align:center}
#m3S .br{width:150px}
#m3S .nm{display:flex;justify-content:space-between;font:700 12px/14px var(--body);color:#fff1cf;text-shadow:0 1px 2px #000,0 0 4px #000;margin-bottom:2px;white-space:nowrap}
#m3S .nm i{font-style:normal;color:#ffd56a}
#m3S .b{position:relative;height:13px;border-radius:7px;background:#0009;border:1px solid #0009;box-shadow:0 0 0 1px #c99d5866;margin-top:3px;overflow:hidden}
#m3S .b i{position:absolute;inset:0;transform-origin:0 0;background:linear-gradient(#ff6a55,#b3261a)}#m3S .b.sp{height:10px}#m3S .b.sp i{background:linear-gradient(#62a8ff,#1c4fb0)}
#m3S .b span{position:absolute;inset:0;text-align:center;font:700 10px/12px var(--body);color:#fff;text-shadow:0 1px 1px #000}#m3S .b.sp span{font-size:8.5px;line-height:9px}
#m3X{position:absolute;left:0;right:0;bottom:0;height:3px;background:#0007;z-index:8;pointer-events:none}#m3X i{display:block;height:100%;width:100%;transform-origin:0 0;background:linear-gradient(90deg,#c98a2a,#ffe08a)}
/* görev + sohbet */
#m3L{position:absolute;left:calc(var(--sal) + 8px);top:calc(var(--sat) + 6px + 62px*var(--k));width:calc(212px*var(--k));z-index:7;pointer-events:none;font:600 11.5px/1.3 var(--body);color:#f2e6c8;text-shadow:0 1px 2px #000,0 0 3px #000}
#m3Q{pointer-events:auto;padding:4px 8px;border-left:3px solid #ffd56a;background:linear-gradient(90deg,#0d0a0799,#0d0a0700);border-radius:3px;max-height:34px;overflow:hidden}#m3Q b{color:#ffd98a;display:block;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}#m3Q span{display:block;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;font-weight:500}
#m3C{margin-top:4px;padding:2px 8px;pointer-events:auto;max-height:32px;overflow:hidden;font-weight:500;font-size:11px;opacity:.92}#m3C div{white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
/* sağ üst */
${B}.mini{zoom:1!important;position:absolute!important;transform:scale(calc(.62*var(--k)))!important;transform-origin:100% 0!important;right:calc(var(--sar) + 6px)!important;top:calc(var(--sat) + 4px)!important}
#m3T{position:absolute;right:calc(var(--sar) + 104px*var(--k));top:calc(var(--sat) + 8px);display:flex;gap:8px;z-index:8;transform:scale(var(--k));transform-origin:100% 0}
.m3b{position:relative;width:42px;height:42px;border-radius:12px;border:1.5px solid #c99a50;background:linear-gradient(#2c2014e6,#100b07e6);display:grid;place-items:center;color:#ffe0a0;padding:0;box-shadow:0 3px 8px #0009;touch-action:manipulation}
.m3b:active{filter:brightness(1.35);transform:scale(.95)}.m3b svg{width:23px;height:23px;fill:none;stroke:#ffdf9c;stroke-width:1.8;stroke-linecap:round;stroke-linejoin:round}
.m3b em{position:absolute;right:-5px;top:-5px;min-width:17px;height:17px;padding:0 4px;box-sizing:border-box;border-radius:9px;background:#d8392a;color:#fff;font:800 10.5px/17px var(--body);font-style:normal}
${B}#tframe{zoom:1!important;position:absolute!important;left:50%!important;right:auto!important;top:calc(var(--sat) + 6px)!important;transform:translateX(-50%) scale(calc(.82*var(--k)))!important;transform-origin:50% 0!important;width:230px!important;margin:0!important}
${B}#toast,${B}.toast{zoom:1!important;top:calc(var(--sat) + 62px)!important;bottom:auto!important;transform:translateX(-50%) scale(.8)!important;transform-origin:50% 0!important}
${B}#evBan,${B}#blKart{zoom:1!important;transform:translateX(-50%) scale(.62)!important;transform-origin:50% 0!important;left:50%!important;right:auto!important;top:calc(var(--sat) + 50px)!important;pointer-events:none!important}
/* sağ alt: savaş düğmeleri */
#m3R{position:absolute;right:0;bottom:0;width:calc(300px*var(--k));height:calc(232px*var(--k));z-index:7;pointer-events:none}
#m3R>div{position:absolute;right:calc(var(--sar) + 10px);bottom:calc(var(--sab)*.5 + 12px);width:0;height:0;transform:scale(var(--k));transform-origin:100% 100%}
.m3k{position:absolute;width:54px;height:54px;border-radius:50%;border:2px solid #c99a50;background:radial-gradient(circle at 40% 30%,#3b2e20,#100b07 75%);overflow:hidden;padding:0;pointer-events:auto;touch-action:none;display:grid;place-items:center;color:#fff3d6;box-shadow:0 4px 10px #000a,0 0 0 3px #0005}
.m3k img{width:100%;height:100%;object-fit:cover;display:block;pointer-events:none}.m3k svg{width:23px;height:23px;fill:none;stroke:#f6d695;stroke-width:1.8;stroke-linecap:round;stroke-linejoin:round;pointer-events:none}
.m3k.dn{transform:scale(.92);filter:brightness(1.4)}.m3k.off img{filter:grayscale(.9) brightness(.6)}.m3k.kilit{opacity:.5}
.m3k .cd{position:absolute;inset:0;display:grid;place-items:center;background:#000a;font:800 18px var(--body);color:#fff;border-radius:50%}.m3k .cd:empty{display:none}
.m3k .n{position:absolute;right:0;left:0;bottom:1px;text-align:center;font:800 11px var(--body);color:#fff;text-shadow:0 1px 2px #000,0 0 3px #000}
#m3A{width:92px;height:92px;right:0;bottom:0;border:3px solid #f0c878;background:radial-gradient(circle at 40% 28%,#d2654a,#7a2012 58%,#2e0a06)}#m3A svg{width:44px;height:44px;stroke:#fff1cc;stroke-width:1.9}
#m3s0{right:100px;bottom:0}#m3s1{right:98px;bottom:62px}#m3s2{right:58px;bottom:110px}#m3s3{right:-2px;bottom:120px}
#m3red{right:162px;bottom:0;width:46px;height:46px}#m3blue{right:216px;bottom:0;width:46px;height:46px}
#m3pick{right:160px;bottom:56px}#m3roll{right:158px;bottom:104px}#m3mnt{right:118px;bottom:150px}#m3tgt{right:62px;bottom:172px}
#m3pick,#m3roll,#m3mnt,#m3tgt{width:42px;height:42px}
#m3talk{right:212px;bottom:58px;width:auto;height:44px;padding:0 14px 0 10px;border-radius:22px;border-color:#ffd56a;display:flex;align-items:center;gap:6px;font:800 13px var(--body);white-space:nowrap;background:linear-gradient(#5a3c16,#241506);animation:mbPulse 1.3s infinite}#m3talk[hidden]{display:none}
${B}#mbR>.mbB{display:none!important}
${B}#mbL{width:44%!important;height:58%!important}${B}.mbJoy{left:calc(var(--sal) + 84px*var(--k))!important;top:auto;bottom:0;opacity:.55}
${B}.mbJoy:not([style*="top"]){bottom:calc(var(--sab)*.5 + 14px)!important;margin:0 0 0 -62px!important}
/* menü */
#m3M{position:fixed;inset:0;z-index:60;background:#080604e8;display:flex;flex-direction:column;padding:calc(var(--sat) + 8px) calc(var(--sar) + 14px) calc(var(--sab) + 8px) calc(var(--sal) + 14px);box-sizing:border-box}#m3M[hidden]{display:none}
#m3M h3{margin:0 0 8px;display:flex;justify-content:space-between;align-items:center;font:700 19px var(--display);color:#ffe0a0}
#m3M .g{flex:1;display:grid;grid-template-columns:repeat(6,1fr);grid-auto-rows:1fr;gap:9px;min-height:0;overflow:auto}
#m3M .g button{border:1px solid #8a6733;border-radius:12px;background:linear-gradient(#2a1e13,#130d08);color:#f6e6c2;font:700 13px var(--body);display:flex;flex-direction:column;align-items:center;justify-content:center;gap:6px;min-height:66px;position:relative;padding:4px;touch-action:manipulation}
#m3M .g button:active{background:#4a3115}#m3M .g svg{width:28px;height:28px;fill:none;stroke:#ffd98a;stroke-width:1.6;stroke-linecap:round;stroke-linejoin:round}#m3M .g em{position:absolute;right:8px;top:6px;min-width:18px;height:18px;border-radius:9px;background:#d8392a;font:800 11px/18px var(--body);font-style:normal;color:#fff}
@media (orientation:portrait){#m3M .g{grid-template-columns:repeat(3,1fr)}}
.m3x{width:40px;height:40px;border-radius:50%;border:1.5px solid #c99a50;background:#2a1a10;color:#ffe2b0;font:700 20px/1 Arial;padding:0;flex:none}
/* pencereler: tam ekran */
${B}.panel:not([hidden]){zoom:1!important;position:fixed!important;left:0!important;right:0!important;top:0!important;bottom:0!important;width:auto!important;height:auto!important;max-width:none!important;max-height:none!important;min-width:0!important;min-height:0!important;margin:0!important;transform:none!important;border-radius:0!important;border:0!important;
  display:flex!important;flex-direction:column!important;padding:var(--sat) var(--sar) 0 var(--sal)!important;box-sizing:border-box!important;z-index:50!important;overflow:hidden!important;animation:none!important;background:#120d08f7!important;box-shadow:none!important}
${B}.panel::before,${B}.panel::after{display:none!important}
${B}.panel>header{flex:none!important;height:42px!important;min-height:0!important;padding:0 10px 0 16px!important;margin:0!important;display:flex!important;align-items:center!important;justify-content:space-between!important;cursor:default!important;background:linear-gradient(#3a2915,#1a110a)!important;border-bottom:1px solid #8a6733!important}
${B}.panel>header,${B}.mbox>header{position:relative!important}
${B}.panel>header>span{font-size:18px!important;margin:0 auto!important;text-align:center!important}
${B}#p-npc .row{display:flex!important;align-items:center!important}
${B}.panel .row>button,${B}.panel .row>.btn{width:auto!important;flex:none!important;min-width:92px!important;min-height:38px!important}${B}.panel .row>span[style*="flex:1"]{flex:1 1 auto!important;min-width:0!important}
${B}.panel>header>button:not(.x){display:none!important}
${B}.panel>header .x,${B}.mbox>header .x{position:absolute!important;inset:2px 8px auto auto!important;transform:none!important;z-index:5!important;width:38px!important;height:38px!important;min-width:38px!important;margin:0!important;border-radius:50%!important;font-size:22px!important;line-height:1!important;display:grid!important;place-items:center!important}
${B}.panel>.body{flex:1 1 auto!important;min-height:0!important;height:auto!important;max-height:none!important;width:auto!important;overflow:auto!important;-webkit-overflow-scrolling:touch;touch-action:pan-x pan-y!important;padding:10px 12px calc(var(--sab) + 14px)!important;overscroll-behavior:contain;box-sizing:border-box!important}
${B}.panel>.body *{touch-action:inherit}
/* iletişim kutuları */
${B}.modal{padding:0!important}
${B}.modal>.mbox{zoom:1!important;width:min(820px,calc(100vw - var(--sal) - var(--sar) - 16px))!important;max-width:none!important;max-height:calc(100vh - var(--sat) - 10px)!important;max-height:calc(100dvh - var(--sat) - 10px)!important;height:auto!important;display:flex!important;flex-direction:column!important;margin:auto!important;overflow:hidden!important;transform:none!important}
${B}.modal>.mbox.sm{width:min(460px,94vw)!important}
${B}.modal>.mbox>header{flex:none!important;min-height:42px!important;height:42px!important;padding:0 8px 0 14px!important}
${B}.modal>.mbox>.body{flex:1 1 auto!important;min-height:0!important;max-height:none!important;overflow:auto!important;touch-action:pan-y!important;padding:10px 12px 14px!important}
${B}.modal>.mbox>.body *{touch-action:inherit}
/* giriş */
${B}#hsx{overflow:auto!important;touch-action:pan-y!important;display:flex!important;flex-direction:column!important;align-items:center!important;justify-content:safe center!important;padding:calc(var(--sat) + 8px) calc(var(--sar) + 12px) calc(var(--sab) + 8px) calc(var(--sal) + 12px)!important;box-sizing:border-box!important}${B}#hsx[hidden]{display:none!important}
${B}#hsx .hsx-brand,${B}#hsx .hsx-foot,${B}#hsx .hsx-or{display:none!important}
${B}#hsx .hsx-card{position:relative!important;inset:auto!important;transform:none!important;margin:0!important;width:min(640px,100%)!important;max-width:none!important;min-height:0!important;height:auto!important;max-height:none!important;padding:14px 18px!important;box-sizing:border-box!important;zoom:1!important;flex:none!important;overflow:visible!important}
${B}#hsx .hsx-tabs{margin:0 0 10px!important}${B}#hsx .hsx-tabs button{min-height:40px!important;padding:6px!important}
${B}#hsx form{display:grid!important;grid-template-columns:1fr 1fr!important;gap:8px 14px!important;margin:0!important}
${B}#hsx form .hsx-f{margin:0!important}${B}#hsx:not(.kayit) form .hsx-k{display:none!important}
${B}#hsx form input:not([type=checkbox]){font-size:16px!important}${B}#hsx form .hsx-in{height:42px!important;min-height:0!important}
${B}#hsx form .hsx-chk{margin:0!important;align-self:center!important}${B}#hsx form .hsx-err{grid-column:1/-1!important;margin:0!important;min-height:0!important}${B}#hsx form .hsx-err:empty{display:none!important}
${B}#hsx form .hsx-go{margin:0!important;height:44px!important;min-height:0!important;width:100%!important}
${B}#hsx.kayit form .hsx-go{grid-column:1/-1!important}
${B}#hsx .hsx-guest{margin:10px 0 0!important;height:42px!important;min-height:0!important;width:100%!important}${B}#hsx .hsx-note{margin:8px 0 0!important;font-size:12px!important;line-height:1.35!important}
@media (orientation:portrait){${B}#hsx form{grid-template-columns:1fr!important}}
/* karakter oluşturma: solda sınıflar, ortada karakter, sağda bilgi; ad ve başlat düğmesi hep görünür */
${B}#create:not([hidden]){padding:0!important;overflow:hidden!important;display:block!important}
${B}#create .cwrap{position:absolute!important;inset:calc(var(--sat) + 6px) calc(var(--sar) + 10px) calc(var(--sab)*.6 + 6px) calc(var(--sal) + 10px)!important;width:auto!important;max-width:none!important;height:auto!important;margin:0!important;display:grid!important;grid-template-columns:112px minmax(0,1fr) minmax(290px,42%)!important;grid-template-rows:minmax(0,1fr)!important;gap:10px!important;align-items:stretch!important;transform:none!important;zoom:1!important}
${B}#create #clist{display:grid!important;grid-template-columns:1fr!important;grid-auto-rows:minmax(0,1fr)!important;gap:6px!important;max-height:none!important;height:100%!important;min-height:0!important;overflow:hidden!important}
${B}#create #clist .ccard{min-height:0!important;height:auto!important;padding:3px!important;flex-direction:column!important;display:flex!important;align-items:center!important;justify-content:center!important;gap:2px!important;overflow:hidden!important}${B}#create #clist .ccard b{font-size:14px!important;line-height:1.1!important}${B}#create #clist .ccard small,${B}#create #clist::before{display:none!important}
${B}#create #clist .ccard :is(img,canvas,svg){max-height:46px!important;width:auto!important;min-height:0!important;flex:0 1 auto!important}
${B}#create #stage{height:100%!important;min-height:0!important;min-width:0!important}${B}#create #stageName{font-size:20px!important;bottom:2px!important}
${B}#create .cwrap .cinfo{max-height:none!important;height:100%!important;min-height:0!important;overflow-y:auto!important;touch-action:pan-y!important;padding:10px 12px 0!important;gap:7px!important;display:flex!important;flex-direction:column!important;box-sizing:border-box!important;align-self:stretch!important}
${B}#create .cinfo>*{flex:none!important}${B}#create .cinfo #cTitle{font-size:22px!important;margin:0!important}${B}#create .cinfo #cDesc{font-size:13px!important;line-height:1.32!important;margin:0!important}
${B}#create .cinfo #cBars{padding:5px 0!important;font-size:12.5px!important;gap:3px 10px!important}
${B}#create .cinfo .namerow{position:sticky!important;bottom:54px!important;z-index:3!important;background:#0f171b!important;padding:6px 0 4px!important;margin:auto 0 0!important;order:8}${B}#create .cinfo .btns{position:sticky!important;bottom:0!important;z-index:3!important;background:#0f171b!important;padding:2px 0 8px!important;margin:0!important;order:9}
${B}#create .cinfo #cNote:empty{display:none!important}${B}#create .cinfo .btns button{min-height:44px!important;height:44px!important;padding:0 12px!important;font-size:15px!important}${B}#create .cinfo #cname{font-size:16px!important;height:40px!important}
@media (orientation:portrait){${B}#create .cwrap{grid-template-columns:1fr!important;grid-template-rows:84px minmax(0,1fr) minmax(0,46%)!important}${B}#create #clist{grid-template-columns:repeat(4,1fr)!important}}
/* karakter seçimi */
${B}#charsM .mbox{width:calc(100vw - var(--sal) - var(--sar) - 16px)!important;max-height:calc(100dvh - 10px)!important}${B}#charsM #charsBody{padding:8px!important}
${B}#charsM #charsBody .slots{gap:9px!important;padding:2px!important}${B}#charsM #charsBody .slotc canvas{height:min(34vh,150px)!important;aspect-ratio:auto!important}
${B}#charsM #charsBody .slotc .si{padding:5px!important}${B}#charsM #charsBody .slotc .si .sn{font-size:16px!important}${B}#charsM #charsBody .slotc .si .sc{font-size:12px!important;margin:1px 0 4px!important}
@media (orientation:portrait){${B}#charsM #charsBody .slots{grid-template-columns:repeat(2,minmax(0,1fr))!important}}
@media (max-height:500px){${B}#p-shop>.body{zoom:.8}}
/* etkinlik takvimi: ekrana sığar, içinde kayar, dışına dokununca kapanır */
${B}#evCal:not([hidden]){zoom:1!important;left:50%!important;right:auto!important;top:calc(var(--sat) + 8px)!important;transform:translateX(-50%)!important;width:min(460px,94vw)!important;max-height:calc(100dvh - var(--sat) - 18px)!important;overflow-y:auto!important;touch-action:pan-y!important;box-sizing:border-box!important;z-index:57!important}
/* yılbaşı oyunu */
${B}#xmGame:not([hidden]){zoom:1!important;width:min(760px,calc(100vw - 16px))!important;max-height:calc(100dvh - 8px)!important;overflow:auto!important;z-index:58!important}
@media (orientation:landscape){${B}#xmGame .xmh{padding:6px 12px!important}${B}#xmGame .xmh button{width:38px!important;height:38px!important}${B}#xmGame .xmb{display:grid!important;grid-template-columns:minmax(0,1fr) 230px!important;grid-template-rows:auto 1fr auto!important;gap:8px 12px!important;padding:10px!important}${B}#xmGame .xmstage{grid-column:1!important;grid-row:1/4!important;height:min(265px,calc(100dvh - 86px))!important}${B}#xmGame .xmbar{grid-column:2!important;flex-wrap:wrap!important}${B}#xmGame .xmrew,${B}#xmGame .xmfoot{grid-column:2!important}}
/* yükleme kartı */
${B}#dlBox,${B}#pfload .ld-gpu{display:none!important}
/* çanta: solda karakter/para, sağda ızgara */
@media (orientation:landscape){${B}#p-inv>#b-inv{display:grid!important;grid-template-columns:minmax(250px,36%) minmax(0,1fr)!important;grid-auto-rows:max-content!important;gap:6px 14px!important;align-content:start!important}${B}#p-inv>#b-inv>*{grid-column:2!important;margin:0!important}${B}#p-inv>#b-inv>.hb-hero{grid-column:1!important;grid-row:1/span 9!important;align-self:start!important;position:sticky!important;top:0!important}}
${B}#p-inv .invgrid{max-height:calc(100dvh - 196px)!important;height:auto!important;overflow-y:auto!important}
${B}#p-inv .hb-foot-tip{display:none!important}
/* ana ekrana ekle ipucu */
html.mob:not(.m3menu) #mbInst{display:none!important}
${B}#mbInst{left:auto!important;right:calc(var(--sar) + 10px)!important;top:auto!important;bottom:calc(var(--sab) + 10px)!important;transform:none!important;width:min(330px,46vw)!important;padding:8px 10px!important;font-size:12px!important;gap:9px!important}${B}#mbInst img{width:34px!important;height:34px!important}
${B}#mbInst b{font-size:13px!important}
@media (orientation:portrait){${B}#mbInst{width:min(340px,92vw)!important}}
#dbgSafe,#dbgTpForest{display:none!important}
`;document.head.appendChild(st);
const I={bag:'<path d="M5 9h14l-1.2 11.5H6.2z"/><path d="M8.5 9V7a3.5 3.5 0 0 1 7 0v2"/>',menu:'<path d="M4 7h16M4 12h16M4 17h16"/>',char:'<circle cx="12" cy="7" r="3.6"/><path d="M4.5 21c.6-4.6 3.6-7.2 7.5-7.2s6.9 2.6 7.5 7.2"/>',skill:'<path d="M12 3.5 14.3 9l5.7.5-4.3 3.8 1.3 5.7L12 16l-5 3 1.3-5.7L4 9.5 9.7 9z"/>',quest:'<path d="M7 4h11v13a3 3 0 0 1-3 3H6a2 2 0 0 1-2-2v-1h3z"/><path d="M10 9h5M10 12.5h5"/>',social:'<circle cx="8.5" cy="8" r="3"/><circle cx="16.5" cy="9" r="2.5"/><path d="M3 19.5c.4-3.6 2.6-5.6 5.5-5.6s5.1 2 5.5 5.6M14.5 14.2c3.3-.6 5.6 1.2 6 4.6"/>',map:'<path d="M3.5 6.5 9 4.5l6 2 5.5-2v13l-5.5 2-6-2-5.5 2zM9 4.5v13M15 6.5v13"/>',portal:'<path d="M4 20h16M6 20V10a6 6 0 0 1 12 0v10M10 20v-6a2 2 0 0 1 4 0v6"/>',market:'<path d="M6 4h12l3 5-9 11L3 9zM3 9h18M9 9l3 11 3-11"/>',cal:'<rect x="4" y="5" width="16" height="15" rx="2"/><path d="M4 10h16M8.5 3v4M15.5 3v4"/>',duel:'<path d="M5 4l12 12M19 4 7 16M4 17l3 3M20 17l-3 3"/>',chat:'<path d="M4 5h16v11H10l-4.5 3.5V16H4z"/><path d="M8 9.5h8M8 12.5h5"/>',set:'<circle cx="12" cy="12" r="3"/><path d="M12 2.8v2.6M12 18.6v2.6M2.8 12h2.6M18.6 12h2.6M5.5 5.5l1.9 1.9M16.6 16.6l1.9 1.9M5.5 18.5l1.9-1.9M16.6 7.4l1.9-1.9"/>',save:'<path d="M5 4h11l3 3v13H5zM8 4v5h7V4M8 20v-6h8v6"/>',home:'<path d="M4 11l8-7 8 7M6 10v10h12V10"/>',help:'<circle cx="12" cy="12" r="8.5"/><path d="M9.6 9.4a2.5 2.5 0 1 1 3.6 2.3c-.8.4-1.2 1-1.2 1.9M12 17h.01"/>',mount:'<path d="M6.5 20V11a5.5 5.5 0 0 1 11 0v9M4.5 20h4M15.5 20h4"/>',guide:'<path d="M12 6c-2-2-5-2-8-1v14c3-1 6-1 8 1 2-2 5-2 8-1V5c-3-1-6-1-8 1zM12 6v14"/>'};
const svg=k=>`<svg viewBox="0 0 24 24">${I[k]}</svg>`,$i=id=>document.getElementById(id),tikla=(sel)=>{const e=document.querySelector(sel);if(e){e.click();return true;}return false;};
const MENU=[['char','Karakter',()=>openPanel('char')],['inv','Çanta',()=>openPanel('inv'),'bag'],['skill','Beceriler',()=>openPanel('skill')],['quest','Görevler',()=>openPanel('quest')],['social','Arkadaş & Klan',()=>openPanel('social')],['map','Harita',()=>toggleMap()],
  ['portal','Portal',()=>tikla('#ptBtns button:not(.mk)')],['market','Market',()=>tikla('#ptBtns .mk')],['cal','Etkinlikler',()=>tikla('#evCalB')],['duel','Düello',()=>tikla('#duBtn')],['mounts','Binekler',()=>{if(typeof mtOpenStable==='function')mtOpenStable();else toggleMount();},'mount'],['chat','Sohbet',()=>MB.sohbet(true)],
  ['set','Ayarlar',()=>openModal('settings')],['help','Nasıl Oynanır',()=>openModal('helpM')],['guide','Rehber',()=>{const e=document.querySelector('#kvBtn,[data-act="kilavuz"],[data-kv]');if(e)e.click();else if(typeof kvAc==='function')kvAc();else openModal('helpM');}],['save','Kaydet',()=>{save();toast2('Kaydedildi');}],['home','Ana Menü',()=>tikla('[data-act="tomenu"]')]];
const toast2=t=>{try{toast(t);}catch(e){try{log(t,'sys');}catch(_){}}};
MB.sohbet=function(ac){const h=document.documentElement;h.classList.toggle('m3chat',ac===undefined?undefined:ac);if(h.classList.contains('m3chat')){const f=$i('chatForm');if(f)f.hidden=false;}};
MB.npc=()=>{let b=null,bd=105;try{for(const n of NPCS.concat(GATES)){if(/an[ıi]t/i.test(n.name||''))continue;const d=hyp(n.x-P.x,n.y-P.y);if(d<bd){bd=d;b=n;}}}catch(e){}return b;};
function kur(){if(MB.m3||!$i('hud'))return;MB.m3=1;const hud=$i('hud');const el=(id,html,p=hud)=>{const d=document.createElement('div');d.id=id;d.innerHTML=html;p.appendChild(d);return d;};
  const S=el('m3S','<div class="av"><b>1</b></div><div class="br"><div class="nm"><span></span><i></i></div><div class="b hp"><i></i><span></span></div><div class="b sp"><i></i><span></span></div></div>');
  const pc=$i('portrait');if(pc)S.querySelector('.av').prepend(pc);S.addEventListener('click',()=>openPanel('char'));
  el('m3X','<i></i>');const L=el('m3L','<div id="m3Q" hidden></div><div id="m3C"></div>');L.querySelector('#m3Q').onclick=()=>openPanel('quest');L.querySelector('#m3C').onclick=()=>MB.sohbet(true);
  const T=el('m3T',`<button class="m3b" data-m="bag" aria-label="Çanta">${svg('bag')}</button><button class="m3b" data-m="menu" aria-label="Menü">${svg('menu')}</button>`);
  T.addEventListener('click',e=>{const b=e.target.closest('[data-m]');if(!b)return;if(b.dataset.m==='bag')openPanel('inv');else menu(true);});
  const k=(id,ic,lb)=>`<button class="m3k" id="m3${id}" aria-label="${lb}">${ic}<span class="cd"></span><span class="n"></span></button>`;
  const R=el('m3R','<div>'+k('A',MB_IC.atk,'Saldır')+[0,1,2,3].map(i=>k('s'+i,'<img alt="">','Beceri '+(i+1))).join('')+k('red','<img alt="">','Can iksiri')+k('blue','<img alt="">','SP iksiri')+k('pick',MB_IC.pick,'Topla')+k('roll',MB_IC.roll,'Yuvarlan')+k('mnt',MB_IC.mount,'Binek')+k('tgt',MB_IC.tgt,'Hedef')+`<button class="m3k" id="m3talk" hidden>${MB_IC.talk}<b></b></button></div>`);
  const ok=()=>state==='play'&&P&&!paused&&!P.dead;
  const bas=(id,f)=>{const b=$i('m3'+id);b.addEventListener('pointerdown',e=>{e.preventDefault();e.stopPropagation();b.classList.add('dn');setTimeout(()=>b.classList.remove('dn'),130);if(ok()){try{f();}catch(er){console.warn('m3',er);}try{navigator.vibrate&&MB.and&&navigator.vibrate(8);}catch(_){}}});};
  const A=$i('m3A');A.addEventListener('pointerdown',e=>{e.preventDefault();e.stopPropagation();try{A.setPointerCapture(e.pointerId);}catch(_){}keys.Space=true;A.classList.add('dn');});for(const v of ['pointerup','pointercancel','lostpointercapture'])A.addEventListener(v,()=>{keys.Space=false;A.classList.remove('dn');});
  addEventListener('blur',()=>{keys.Space=false;});
  for(let i=0;i<4;i++)bas('s'+i,()=>useSkill(i));bas('red',()=>usePotion('red'));bas('blue',()=>usePotion('blue'));
  bas('pick',()=>{if(!pickupNear(130))log('Yakında toplanacak bir şey yok.');});bas('roll',()=>{P.wantRoll=true;});bas('mnt',()=>toggleMount());bas('tgt',()=>{const m=mbNearMob();if(m){P.target=m;P.auto=true;P.moveTo=null;}else log('Yakında saldırılacak yaratık yok.');});bas('talk',()=>{const n=MB.npc();if(n)openNpc(n);});
  const M=el('m3M',`<h3><span>Menü</span><button class="m3x" aria-label="Kapat">×</button></h3><div class="g">${MENU.map((m,i)=>`<button data-i="${i}">${svg(m[3]||m[0])}<span>${m[1]}</span></button>`).join('')}</div>`,document.getElementById('game'));M.hidden=true;
  M.addEventListener('click',e=>{const b=e.target.closest('[data-i]');if(b){menu(false);try{MENU[+b.dataset.i][2]();}catch(er){console.warn('m3 menü',er);}}else if(e.target.closest('.m3x')||e.target===M)menu(false);});
  // tek pencere: yenisi açılınca eskisi kapanır
  {const op=openPanel;openPanel=function(id){try{for(const p of PANELS)if(p!==id&&!$i('p-'+p).hidden&&!(p==='shop'&&id==='inv'))closePanel(p);}catch(e){}return op.apply(this,arguments);};}
  document.addEventListener('pointerdown',e=>{const ev=$i('evCal');if(ev&&!ev.hidden&&!e.target.closest('#evCal')){ev.hidden=true;e.stopPropagation();e.preventDefault();return;}if(document.documentElement.classList.contains('m3chat')&&!e.target.closest('.cbox,#m3C,#m3M'))MB.sohbet(false);},true);
  setInterval(tik,150);setInterval(()=>{const h=document.documentElement,m=document.getElementById('menu'),x=document.getElementById('hsx');h.classList.toggle('m3menu',!!(m&&!m.hidden&&!(x&&!x.hidden)&&!document.querySelector('.modal:not([hidden])')&&state==='menu'));},400);}
function menu(v){const M=$i('m3M');M.hidden=!v;}
let n=0;const yaz=(e,t)=>{if(e&&e._t!==t){e._t=t;e.textContent=t;}},kis=v=>v>=1e6?(v/1e6).toFixed(1)+'M':v>=1e4?Math.round(v/1e3)+'B':String(Math.round(v));
function tik(){if(state!=='play'||!P)return;n++;const S0=$i('m3S'),mh=S.maxHp||1,mm=S.maxMp||S.maxSp||1;
  const bar=(q,v,m)=>{const e=S0.querySelector(q),f=Math.max(0,Math.min(1,v/m)).toFixed(3);if(e._f!==f){e._f=f;e.firstChild.style.transform='scaleX('+f+')';}yaz(e.lastChild,kis(v)+' / '+kis(m));};bar('.hp',P.hp,mh);bar('.sp',P.mp||0,mm);
  yaz(S0.querySelector('.av b'),String(P.lvl));yaz(S0.querySelector('.nm span'),P.name);yaz(S0.querySelector('.nm i'),kis(P.gold)+' ₺'.replace('₺','Y'));
  const xf=Math.max(0,Math.min(1,P.exp/Math.max(1,expNeed(P.lvl)))).toFixed(3),X=$i('m3X').firstChild;if(X._f!==xf){X._f=xf;X.style.transform='scaleX('+xf+')';}
  for(const id of ['s0','s1','s2','s3','red','blue']){const s=document.querySelector('#hotbar [data-hot="'+id+'"]'),b=$i('m3'+id);if(!s)continue;const im=s.querySelector('img'),bi=b.firstChild;if(im&&im.src&&bi.src!==im.src)bi.src=im.src;const cd=s.querySelector('.cd');yaz(b.querySelector('.cd'),cd&&!cd.hidden&&getComputedStyle(cd).display!=='none'?cd.textContent.trim():'');
    const c=s.querySelector('.cnt,.n,small');yaz(b.querySelector('.n'),id[0]==='s'?'':(c?c.textContent.trim():''));b.classList.toggle('off',s.classList.contains('off'));}
  if(n%3===0){const t=$i('m3talk'),q=MB.npc();t.hidden=!q;if(q)yaz(t.lastChild,(q.name||q.n||'Konuş').split('·')[0].trim().slice(0,16));}
  if(n%5===0){const lg=$i('log');if(lg){const L=[...lg.children].slice(-2).map(e=>[...e.childNodes].map(c=>c.textContent.trim()).filter(Boolean).join(' ').replace(/^\s*\d\d:\d\d\s*/,''));const k=L.join('|');const C=$i('m3C');if(C._k!==k){C._k=k;C.innerHTML='';for(const x of L){const d=document.createElement('div');d.textContent=x;C.appendChild(d);}}}
    const tr=$i('tracker'),Q=$i('m3Q');if(tr){const x=[...tr.querySelectorAll('*')].filter(e=>!e.children.length&&e.textContent.trim()).map(e=>e.textContent.trim());const k=x.join('|');if(Q._k!==k){Q._k=k;Q.hidden=!x.length;Q.innerHTML='<b></b><span></span>';Q.firstChild.textContent=x[0]||'';Q.lastChild.textContent=x.slice(1).join(' ');}}}}
const bas0=()=>{try{kur();}catch(e){console.warn('m3',e);}};if(document.readyState==='loading')addEventListener('DOMContentLoaded',()=>setTimeout(bas0,30));else setTimeout(bas0,30);
}
