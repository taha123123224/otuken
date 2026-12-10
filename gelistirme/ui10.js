// ================= UI10 v10.32: klasik MMO pencere teması =================
// Bütün pencereler tek tasarım dilinde: koyu deri-kömür zemin, ince bronz kenar + siyah iç çizgi, dört köşede bronz süs
// (ortası taşlı madalyon, dışa kıvrılan pençe uçları ve kıvrımlar; üst köşeler daha büyük), ortalı başlık çubuğu ve sağda
// küçült (–) / kapat (×) kare düğmeleri, gömme bölüm başlıkları, kabartmalı koyu düğmeler, gömme eşya yuvaları.
// Süsler bu oyun için çizilmiş SVG'lerdir (dış dosya yok).
const UI10={};
{const gold=`<defs><linearGradient id='g' x1='0' y1='0' x2='1' y2='1'><stop offset='0' stop-color='%23fbe7b0'/><stop offset='.35' stop-color='%23d9a75a'/><stop offset='.7' stop-color='%238a5a24'/><stop offset='1' stop-color='%234a2c10'/></linearGradient>
<linearGradient id='h' x1='0' y1='0' x2='0' y2='1'><stop offset='0' stop-color='%23f6dca0'/><stop offset='1' stop-color='%236a4418'/></linearGradient>
<radialGradient id='r' cx='.4' cy='.35' r='.7'><stop offset='0' stop-color='%23ff8a6a'/><stop offset='.45' stop-color='%23a01c10'/><stop offset='1' stop-color='%23300604'/></radialGradient></defs>`;
  const o=`stroke='%23170c04' stroke-width='1.2' stroke-linejoin='round'`;
  // üst sol köşe, 84×84; pencere köşesi (22,22)
  const TL=`<svg xmlns='http://www.w3.org/2000/svg' width='84' height='84' viewBox='0 0 84 84'>${gold}
<path d='M22 16h62v10H28v58H18V22a6 6 0 0 1 4-6z' fill='url(%23g)' ${o}/>
<path d='M30 19.5h54M21.5 30v54' stroke='%23fff3c8' stroke-opacity='.55' stroke-width='.9'/><path d='M30 23h54M25 30v54' stroke='%23000' stroke-opacity='.45' stroke-width='1.2'/>
<path d='M40 17c2-7 9-9 13-6-3 0-6 2-6 6M17 40c-7 2-9 9-6 13 0-3 2-6 6-6' fill='url(%23g)' ${o}/>
<path d='M56 17c3-5 9-6 12-3-3 0-5 1-6 3M17 56c-5 3-6 9-3 12 0-3 1-5 3-6' fill='url(%23g)' ${o}/>
<path d='M14 14C10 6 4 4 1 5c5 2 7 6 8 12zM14 14C6 10 4 4 5 1c2 5 6 7 12 8z' fill='url(%23g)' ${o}/>
<path d='M16 9C17 3 21 0 26 0c-4 3-5 6-4 11zM9 16C3 17 0 21 0 26c3-4 6-5 11-4z' fill='url(%23g)' ${o}/>
<circle cx='20' cy='20' r='11' fill='url(%23g)' ${o}/><circle cx='20' cy='20' r='7.6' fill='%23251406' stroke='%23f3d28a' stroke-opacity='.55' stroke-width='.8'/>
<path d='M20 13.5l5.5 6.5-5.5 6.5-5.5-6.5z' fill='url(%23r)' stroke='%23170c04' stroke-width='.8'/><path d='M18.4 16.8l1.6-2 1.2 1.6' stroke='%23fff' stroke-opacity='.7' stroke-width='.8' fill='none'/>
<circle cx='31' cy='31' r='2.2' fill='url(%23g)' ${o}/></svg>`;
  // alt köşe (daha sade), 60×60; pencere köşesi (16,16)
  const BL=`<svg xmlns='http://www.w3.org/2000/svg' width='60' height='60' viewBox='0 0 60 60'>${gold}
<path d='M16 11h44v9H21v40h-9V16a5 5 0 0 1 4-5z' fill='url(%23g)' ${o}/><path d='M23 14h37M15 23v37' stroke='%23fff3c8' stroke-opacity='.5' stroke-width='.8'/>
<path d='M32 12c2-5 7-7 10-4-2 0-4 1-4 4M12 32c-5 2-7 7-4 10 0-2 1-4 4-4' fill='url(%23g)' ${o}/>
<path d='M11 11C7 6 3 5 1 6c4 1 5 4 6 8zM11 11C6 7 5 3 6 1c1 4 4 5 8 6z' fill='url(%23g)' ${o}/>
<circle cx='15' cy='15' r='8' fill='url(%23g)' ${o}/><circle cx='15' cy='15' r='4.8' fill='url(%23r)' stroke='%23170c04' stroke-width='.8'/><circle cx='13.6' cy='13.4' r='1.2' fill='%23fff' fill-opacity='.7'/></svg>`;
  const flip=(svg,sx,sy,w)=>svg.replace(/<svg ([^>]*)>/,(m,a)=>`<svg ${a}><g transform='translate(${sx<0?w:0} ${sy<0?w:0}) scale(${sx} ${sy})'>`).replace(/<\/svg>$/,'</g></svg>');
  const u=s=>`url("data:image/svg+xml,${s.replace(/\n/g,'').replace(/#/g,'%23').replace(/"/g,"'")}")`;
  UI10.tl=u(TL);UI10.tr=u(flip(TL,-1,1,84));UI10.bl=u(flip(BL,1,-1,60));UI10.br=u(flip(BL,-1,-1,60));
  // bölüm başlığı uç süsü
  UI10.band=u(`<svg xmlns='http://www.w3.org/2000/svg' width='24' height='22' viewBox='0 0 24 22'>${gold}<path d='M2 11l9-8 9 8-9 8z' fill='url(%23g)' ${o}/><path d='M11 6l5 5-5 5-5-5z' fill='url(%23r)' stroke='%23170c04' stroke-width='.7'/></svg>`);
  UI10.noise=u(`<svg xmlns='http://www.w3.org/2000/svg' width='160' height='160'><filter id='n'><feTurbulence type='fractalNoise' baseFrequency='.9' numOctaves='2' stitchTiles='stitch'/><feColorMatrix values='0 0 0 0 .5  0 0 0 0 .42  0 0 0 0 .32  0 0 0 .09 0'/></filter><rect width='160' height='160' filter='url(%23n)'/></svg>`);
  UI10.grid=u(`<svg xmlns='http://www.w3.org/2000/svg' width='4' height='4'><rect width='4' height='4' fill='%23000' fill-opacity='0'/><rect width='1' height='1' fill='%23fff' fill-opacity='.025'/></svg>`);
}
{const W='html body ';const P=`${W}.panel,${W}.mbox,${W}#tip,${W}#charsBody .slotc:not(.empty)`;
const css=`
:root{--u10b:#6e5436;--u10t:#e2d3b2;--u10d:#0d0a08;--u10f:'Alegreya SC','Cinzel',serif}
${P}{background:${UI10.grid},${UI10.noise},linear-gradient(180deg,#1d1813 0%,#14100c 55%,#100c09 100%)!important;border:1px solid var(--u10b)!important;border-radius:3px!important;
  box-shadow:0 0 0 1px #000,inset 0 0 0 1px #000,inset 0 0 0 2px #3a2c1e,inset 0 0 0 3px #000,inset 0 0 30px #000b,0 18px 46px #000d!important;overflow:visible!important}
html body #p-inv,html body #p-char,html body #p-skill,html body #p-quest,html body #p-smith,html body #p-shop,html body #p-social,html body #p-npc{overflow:visible!important}
${W}.panel::after,html body #p-inv::after,html body #p-char::after,html body #p-skill::after,html body #p-quest::after,html body #p-smith::after,html body #p-shop::after,html body #p-social::after,html body #p-npc::after,${W}.mbox::after{content:""!important;position:absolute!important;inset:-18px!important;pointer-events:none!important;z-index:6!important;display:block!important;opacity:1!important;
  background:${UI10.tl} left top/80px 80px no-repeat,${UI10.tr} right top/80px 80px no-repeat,${UI10.bl} left bottom/54px 54px no-repeat,${UI10.br} right bottom/54px 54px no-repeat!important;border:0!important;box-shadow:none!important;-webkit-mask:none!important;mask:none!important;filter:drop-shadow(0 2px 2px #000c)}
${W}.panel::before,${W}.mbox::before{display:none!important}
${W}.panel>.body,${W}.mbox>.body{overflow:auto!important;border-radius:0 0 3px 3px}
${W}.panel>header,${W}.mbox>header,${W}.modal .mbox>header{position:relative!important;height:28px!important;min-height:28px!important;padding:0 64px!important;margin:3px 3px 0!important;display:flex!important;align-items:center!important;justify-content:center!important;
  background:linear-gradient(180deg,#2c231b,#1a140f 60%,#120e0a)!important;border:1px solid #000!important;border-bottom:1px solid #4a3826!important;border-radius:2px 2px 0 0!important;box-shadow:inset 0 1px 0 #ffffff12,0 1px 0 #000!important}
${W}.panel>header::after,${W}.mbox>header::after{display:none!important}
${W}.panel>header::before,${W}.mbox>header::before{content:""!important;position:absolute!important;left:6px!important;right:6px!important;bottom:-1px!important;height:1px!important;background:linear-gradient(90deg,transparent,#c99a52aa,transparent)!important;display:block!important}
${W}.panel>header span,${W}.mbox>header span,${W}.mbox>header h2{font:600 13.5px var(--u10f)!important;letter-spacing:.08em!important;color:var(--u10t)!important;-webkit-text-fill-color:var(--u10t)!important;background:none!important;text-shadow:0 1px 0 #000,0 0 8px #000!important;margin:0!important;text-transform:none!important}
html body #p-inv>header>button.x,html body #p-char>header>button.x,html body #p-skill>header>button.x,html body #p-quest>header>button.x,html body #p-smith>header>button.x,html body #p-shop>header>button.x,html body #p-social>header>button.x,html body #p-npc>header>button.x,html body .modal .mbox>header>button.x,${W}.panel>header .x,${W}.mbox>header .x,${W}.u10min{position:absolute!important;top:4px!important;right:6px!important;width:20px!important;height:19px!important;min-width:0!important;padding:0!important;margin:0!important;display:grid!important;place-items:center!important;border-radius:2px!important;
  background:linear-gradient(180deg,#3d3026,#1e1712)!important;border:1px solid #826444!important;box-shadow:0 0 0 1px #000,inset 0 1px 0 #ffffff1c!important;color:#ead9b6!important;font:700 14px/1 Arial,sans-serif!important;cursor:pointer;opacity:1!important;transform:none!important;left:auto!important;bottom:auto!important;line-height:17px!important;text-indent:0!important}
${W}.u10min{right:30px!important;font-size:12px!important}
html body #p-inv>header>button.x:hover,html body #p-char>header>button.x:hover,html body #p-skill>header>button.x:hover,html body #p-quest>header>button.x:hover,html body #p-smith>header>button.x:hover,html body #p-shop>header>button.x:hover,html body #p-social>header>button.x:hover,html body #p-npc>header>button.x:hover,${W}.panel>header .x:hover,${W}.mbox>header .x:hover,${W}.u10min:hover{background:linear-gradient(180deg,#6a3020,#3a170e)!important;border-color:#c98a5a!important;color:#fff!important}
${W}.panel.u10m>.body{display:none!important}${W}.panel.u10m{max-height:none!important}
/* bölüm başlıkları */
${W}.panel .h3,${W}.mbox .h3,${W}.panel h3,${W}.mbox h3{position:relative;display:flex!important;align-items:center;justify-content:center;height:24px;margin:8px 2px 6px!important;padding:0 26px!important;font:600 12.5px var(--u10f)!important;letter-spacing:.07em;color:#e6d4ae!important;-webkit-text-fill-color:#e6d4ae!important;
  background:${UI10.band} left center/22px 20px no-repeat,${UI10.band} right center/22px 20px no-repeat,linear-gradient(180deg,#2a2018,#17110c)!important;border:1px solid #000!important;box-shadow:inset 0 0 0 1px #4d3a26,inset 0 1px 0 #ffffff10!important;border-radius:1px!important;text-shadow:0 1px 0 #000}
${W}.panel .h3::after,${W}.mbox .h3::after,${W}.panel .h3::before,${W}.mbox .h3::before{display:none!important}
/* düğmeler */
${W}.btn,${W}.mbox button.btn,${W}.panel button.btn{background:linear-gradient(180deg,#3e3027 0%,#2a2019 48%,#1d1611 52%,#241b14 100%)!important;border:1px solid #6e5538!important;border-radius:2px!important;color:#e9dcc2!important;-webkit-text-fill-color:#e9dcc2!important;
  box-shadow:0 0 0 1px #000,inset 0 1px 0 #ffffff1e,inset 0 -1px 0 #0008!important;font-family:var(--u10f)!important;letter-spacing:.04em;text-shadow:0 1px 0 #000!important;transition:filter .12s,border-color .12s!important;background-image:linear-gradient(180deg,#3e3027 0%,#2a2019 48%,#1d1611 52%,#241b14 100%)!important}
${W}.btn:hover:not(:disabled){border-color:#b58b56!important;filter:brightness(1.18)}
${W}.btn:active:not(:disabled){filter:brightness(.9);box-shadow:0 0 0 1px #000,inset 0 2px 4px #000a!important}
${W}.btn.pri{background-image:linear-gradient(180deg,#8a3422 0%,#6a2416 48%,#561a10 52%,#6a2214 100%)!important;border-color:#c07448!important}
${W}.btn.danger{background-image:linear-gradient(180deg,#4a1a18 0%,#341010 50%,#280c0c 100%)!important;border-color:#8a3a30!important}
${W}.btn:disabled{filter:grayscale(.7) brightness(.7)}
${W}.tabs button,${W}.tabs .tab{background:linear-gradient(180deg,#2a2119,#17120d)!important;border:1px solid #4e3c28!important;color:#cbb994!important;border-radius:2px 2px 0 0!important;font-family:var(--u10f)!important}
${W}.tabs button.on,${W}.tabs .tab.on{background:linear-gradient(180deg,#6a2a1a,#3a140c)!important;border-color:#b07a4a!important;color:#fff0d0!important}
/* yuvalar */
${W}.slot,${W}.qs{background:radial-gradient(circle at 50% 40%,#1c1712,#0b0907 75%)!important;border:1px solid #3b2e20!important;border-radius:4px!important;box-shadow:inset 0 0 0 1px #000,inset 0 2px 6px #000c,0 1px 0 #ffffff0a!important}
${W}.slot:hover{border-color:#9a7a4e!important}
${W}input:not([type=range]):not([type=checkbox]):not([type=radio]),${W}select,${W}textarea{background:#0c0a08!important;border:1px solid #47382a!important;border-radius:2px!important;color:#e6dccb!important;box-shadow:inset 0 1px 3px #000c!important}
/* ipucu */
${W}#tip{border-radius:3px!important;padding:10px 12px!important}
${W}#tip::after{content:"";position:absolute;inset:-7px;pointer-events:none;background:${UI10.tl} left top/30px 30px no-repeat,${UI10.tr} right top/30px 30px no-repeat,${UI10.bl} left bottom/22px 22px no-repeat,${UI10.br} right bottom/22px 22px no-repeat}
/* modal arka planı */
${W}.modal{background:radial-gradient(ellipse at center,#0006,#000a)!important}
/* alt çubuk, portre, mini harita */
${W}#hud .dock-in{background:linear-gradient(180deg,#1f1914,#0f0c09)!important;border:1px solid var(--u10b)!important;box-shadow:0 0 0 1px #000,inset 0 0 0 1px #000,inset 0 0 0 2px #3a2c1e,0 -6px 24px #000a!important;border-radius:4px!important;position:relative}
${W}#hud .dock-in::after{content:"";position:absolute;inset:-12px -12px -6px;pointer-events:none;background:${UI10.tl} left top/52px 52px no-repeat,${UI10.tr} right top/52px 52px no-repeat}
${W}#hud .hotbar>*,${W}#hud .hotbar .hk{border-radius:4px!important;border:1px solid #3b2e20!important;background:radial-gradient(circle at 50% 40%,#1c1712,#0b0907 75%)!important;box-shadow:inset 0 0 0 1px #000,inset 0 2px 6px #000c!important}
${W}#hud .dmenu button{border-radius:3px!important;background:linear-gradient(180deg,#2e241c,#17120d)!important;border:1px solid #5e4830!important;box-shadow:0 0 0 1px #000,inset 0 1px 0 #ffffff14!important}
${W}#hud .dmenu button:hover{border-color:#c99a5a!important;filter:brightness(1.2)}
${W}#hud .plate{background:linear-gradient(90deg,#1d1813ee,#100c09cc 80%,#100c0900)!important;border:0!important;box-shadow:none!important}
${W}#hud .portrait{border-radius:50%!important;box-shadow:0 0 0 2px #000,0 0 0 4px #c99a52,0 0 0 5px #000,0 0 0 8px #5a2c12,0 0 0 9px #000,0 0 18px #ff7a2a88,0 0 32px #ff4a1a44!important}
${W}#hud .lvbadge{background:radial-gradient(circle at 40% 35%,#a83a22,#3a0e06)!important;border:1px solid #e8c07a!important;box-shadow:0 0 0 1px #000!important;color:#fff3d6!important}
${W}#hud .mini{border-radius:50%!important}
${W}#hud .mini canvas#mini{border-radius:50%!important;box-shadow:0 0 0 2px #000,0 0 0 5px #b8874a,0 0 0 6px #000,0 0 0 10px #2a1e14,0 0 0 11px #6e5436,0 0 0 12px #000,0 8px 24px #000c!important}
${W}#hud .mini .zone,${W}#hud .mini .clock{background:linear-gradient(180deg,#4a1e14,#2a0e08)!important;border:1px solid #9a6a40!important;box-shadow:0 0 0 1px #000,inset 0 1px 0 #ffffff18!important;color:#f0e0c0!important;font-family:var(--u10f)!important;border-radius:2px!important}
${W}#hud .tframe{background:linear-gradient(180deg,#1d1813,#100c09)!important;border:1px solid var(--u10b)!important;box-shadow:0 0 0 1px #000,inset 0 0 0 1px #000,inset 0 0 0 2px #3a2c1e!important;border-radius:3px!important}
${W}#hud .bar{border:1px solid #000!important;box-shadow:0 0 0 1px #5a4430,inset 0 1px 3px #000!important;border-radius:2px!important;background:#0a0807!important}
${W}#hud .chatf,${W}#hud .log{background:linear-gradient(180deg,#14100ccc,#0c0a08dd)!important;border:1px solid #4a3826!important;box-shadow:0 0 0 1px #000!important;border-radius:3px!important}
/* üst şerit: etkinlik, takvim, hazine, Portal, Market — site/pencere çerçevesi */
${W}#evRib,${W}#evCmp,${W}#evCalB,${W}#ptBtns button{position:relative;border-radius:2px!important;border:1px solid #826444!important;color:#f0dfb8!important;
  background:${UI10.noise},linear-gradient(180deg,#2e241c,#17120d 55%,#100c09)!important;box-shadow:0 0 0 1px #000,inset 0 0 0 1px #000,inset 0 0 0 2px #3a2c1e,inset 0 1px 0 #ffffff14,0 6px 16px #000a!important;
  font-family:var(--u10f)!important;letter-spacing:.06em;text-shadow:0 1px 0 #000!important;overflow:visible!important}
${W}#evRib::after,${W}#evCmp::after,${W}#evCalB::after,${W}#ptBtns button::after{content:""!important;position:absolute!important;inset:-7px!important;pointer-events:none!important;display:block!important;border:0!important;background:${UI10.tl} left top/24px 24px no-repeat,${UI10.tr} right top/24px 24px no-repeat,${UI10.bl} left bottom/16px 16px no-repeat,${UI10.br} right bottom/16px 16px no-repeat!important;filter:drop-shadow(0 1px 1px #000)}
${W}#evRib,${W}#evCmp{max-width:min(280px,30vw)!important;height:26px!important;padding:0 12px!important;gap:6px!important;font-size:11.5px!important;box-sizing:border-box!important}
${W}#evRib::after,${W}#evCmp::after{inset:-5px!important;background:${UI10.tl} left top/16px 16px no-repeat,${UI10.tr} right top/16px 16px no-repeat,${UI10.bl} left bottom/11px 11px no-repeat,${UI10.br} right bottom/11px 11px no-repeat!important}
${W}#evRib b{font-size:12px!important;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
${W}#evRib small,${W}#evRib i{flex:none;font-size:11px!important}${W}#evRib:not(.on) small:first-child{display:none!important}
${W}#evCmp *{white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
${W}#ptBtns{gap:14px!important}
${W}#ptBtns button{height:32px!important;padding:0 14px!important;font-weight:700!important}
${W}#ptBtns button.mk{background:${UI10.noise},linear-gradient(180deg,#8a3422,#5a1a0e 55%,#3e1008)!important;border-color:#d08a52!important;color:#fff0d0!important}
${W}#ptBtns button.mk b,${W}#ptBtnTL{color:#ffd870!important;-webkit-text-fill-color:#ffd870!important}
${W}#ptBtns button:hover,${W}#evCalB:hover{border-color:#e0b070!important;filter:brightness(1.18)!important}
${W}#evCalB{width:34px!important;height:32px!important}
/* sohbet */
${W}#hud .log{padding:24px 10px 8px!important;border:1px solid #000!important;border-radius:3px!important;background:${UI10.noise},linear-gradient(180deg,#17120ee6,#0c0a08ee)!important;
  box-shadow:0 0 0 1px #5e4830,inset 0 0 0 1px #000,inset 0 0 0 2px #2e2318,0 10px 26px #000a!important;backdrop-filter:blur(3px)}
${W}#hud .log::before{content:"Sohbet";position:absolute;left:0;right:0;top:0;height:19px;display:flex;align-items:center;justify-content:center;font:600 11px var(--u10f);letter-spacing:.14em;color:#d9c49a;
  background:linear-gradient(180deg,#2c231b,#16110c);border-bottom:1px solid #4a3826;box-shadow:inset 0 1px 0 #ffffff12;border-radius:3px 3px 0 0;pointer-events:none}
${W}#hud .log>div{padding:2px 6px!important;margin:1px 0!important;border-radius:2px;text-shadow:0 1px 2px #000,0 0 4px #000!important;font-size:12.5px!important;line-height:1.45!important}
${W}#hud .log>div:nth-child(odd){background:#ffffff05}
${W}#hud .chatf{padding:4px!important;gap:4px!important;border:1px solid #000!important;border-radius:3px!important;background:linear-gradient(180deg,#1d1813,#0f0c09)!important;box-shadow:0 0 0 1px #5e4830,inset 0 1px 0 #ffffff10!important}
${W}#hud .chatf select{background:linear-gradient(180deg,#5a2216,#341008)!important;border:1px solid #a8704a!important;color:#ffe6c0!important;font:600 12px var(--u10f)!important;border-radius:2px!important}
${W}#hud .chatf input{background:#090706!important;border:1px solid #3d3022!important;color:#f0e6d2!important;font-size:13px!important}
${W}#hud .chatf input:focus{border-color:#b08a52!important;outline:none!important;box-shadow:0 0 0 1px #000,0 0 10px #c99a5244!important}
/* Karakterlerim */
${W}#charsM .mbox{width:min(1000px,96vw)!important}
${W}#charsBody .slots{grid-template-columns:repeat(auto-fill,minmax(280px,1fr))!important;gap:26px!important;padding:16px 12px!important}
${W}#charsBody .slotc{border-radius:3px!important;overflow:visible!important;transform:none!important}
${W}#charsBody .slotc:not(.empty)::after{content:"";position:absolute;inset:-12px;pointer-events:none;z-index:3;background:${UI10.tl} left top/50px 50px no-repeat,${UI10.tr} right top/50px 50px no-repeat,${UI10.bl} left bottom/34px 34px no-repeat,${UI10.br} right bottom/34px 34px no-repeat}
${W}#charsBody .slotc::before{height:0!important;display:none!important}
${W}#charsBody .slotc:hover{box-shadow:0 0 0 1px #000,inset 0 0 0 1px #000,inset 0 0 0 2px #3a2c1e,0 0 0 1px var(--sc,#c99a52),0 0 26px var(--sc2,#c99a5244),0 18px 40px #000d!important}
${W}#charsBody .slotc canvas{margin:6px 6px 0!important;width:calc(100% - 12px)!important;height:230px!important;border:1px solid #000!important;box-shadow:inset 0 0 0 1px #3a2c1e,inset 0 0 40px #000c!important;border-radius:2px;
  background:radial-gradient(ellipse at 50% 92%,var(--sc2,#c99a5233),transparent 62%),radial-gradient(ellipse at 50% 30%,#2a2118,#0c0908 75%)!important}
${W}#charsBody .slotc .si{padding:0 10px 12px!important;display:flex;flex-direction:column}
${W}#charsM #charsBody .slotc .si .sn{order:0;display:flex;align-items:center;justify-content:center;height:30px;margin:8px 0 2px;font:700 19px var(--u10f)!important;color:#f3d9a0!important;-webkit-text-fill-color:#f3d9a0!important;
  background:${UI10.band} left center/22px 20px no-repeat,${UI10.band} right center/22px 20px no-repeat,linear-gradient(180deg,#2a2018,#17110c)!important;border:1px solid #000;box-shadow:inset 0 0 0 1px #4d3a26}
${W}#charsBody .slotc .sc{text-align:center;font:600 12.5px var(--u10f)!important;margin:6px 0 8px!important;letter-spacing:.1em}
${W}#charsBody .slotc .sm{display:block;padding:7px 10px!important;background:#0b0907;border:1px solid #000;box-shadow:inset 0 0 0 1px #2e2318,inset 0 2px 6px #000a;border-radius:2px;font:500 12.5px 'Alegreya Sans',sans-serif!important;color:#cdbb98!important;line-height:1.7!important}
${W}#charsBody .slotc .btns{margin-top:10px!important}${W}#charsBody .slotc .btns .btn{height:32px}
${W}#charsBody .slotc .lvb{right:16px!important;top:16px!important;border-radius:3px!important;width:46px!important;height:30px!important;font:700 14px var(--u10f)!important;background:linear-gradient(180deg,#4a1e14,#2a0e08)!important;border:1px solid #c99a52!important;box-shadow:0 0 0 1px #000,0 0 12px var(--sc,#c99a52)!important}
${W}#charsBody .slotc.empty{min-height:400px;border:1px solid #3a2c1e!important;background:${UI10.grid},linear-gradient(180deg,#14100cc0,#0c0908c0)!important;box-shadow:inset 0 0 0 1px #000,inset 0 0 40px #000c!important}
`;const st=document.createElement('style');st.id='ui10';st.textContent=css;
  const put=()=>{document.head.appendChild(st);};put();setTimeout(put,0);addEventListener('load',()=>setTimeout(put,50));
  // diğer modüller sonradan stil eklerse tema en sonda kalsın
  new MutationObserver(()=>{if(document.head.lastElementChild!==st&&!UI10.q){UI10.q=1;requestAnimationFrame(()=>{UI10.q=0;if(document.head.lastElementChild!==st)document.head.appendChild(st);});}}).observe(document.head,{childList:true});}
// küçült düğmesi: pencerenin gövdesini katlar
function ui10Min(){document.querySelectorAll('.panel>header').forEach(h=>{if(h.querySelector('.u10min'))return;const b=document.createElement('button');b.className='u10min';b.type='button';b.title='Küçült';b.setAttribute('aria-label','Küçült');b.textContent='–';
  b.addEventListener('pointerdown',e=>e.stopPropagation());b.addEventListener('click',e=>{e.stopPropagation();h.parentElement.classList.toggle('u10m');});h.appendChild(b);});}
ui10Min();setTimeout(ui10Min,1500);
