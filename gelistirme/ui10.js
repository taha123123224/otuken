// ================= UI10 v10.32: klasik MMO pencere teması =================
// Bütün pencereler tek tasarım dilinde: koyu deri-kömür zemin, ince bronz kenar + siyah iç çizgi, dört köşede bronz süs
// (ortası taşlı madalyon, dışa kıvrılan pençe uçları ve kıvrımlar; üst köşeler daha büyük), ortalı başlık çubuğu ve sağda
// küçült (–) / kapat (×) kare düğmeleri, gömme bölüm başlıkları, kabartmalı koyu düğmeler, gömme eşya yuvaları.
// Süsler bu oyun için çizilmiş SVG'lerdir (dış dosya yok).
const UI10={};
{const gold=`<defs><linearGradient id='g' x1='0' y1='0' x2='1' y2='1'><stop offset='0' stop-color='%23fff6d4'/><stop offset='.32' stop-color='%23dfb464'/><stop offset='.68' stop-color='%238d5f26'/><stop offset='1' stop-color='%233d240b'/></linearGradient>
<linearGradient id='g2' x1='0' y1='0' x2='0' y2='1'><stop offset='0' stop-color='%23fff0bc'/><stop offset='.5' stop-color='%23c49442'/><stop offset='1' stop-color='%23462a0d'/></linearGradient>
<linearGradient id='dk' x1='0' y1='0' x2='1' y2='1'><stop offset='0' stop-color='%2336281c'/><stop offset='.5' stop-color='%2316100a'/><stop offset='1' stop-color='%23281d13'/></linearGradient>
<radialGradient id='r' cx='.4' cy='.35' r='.7'><stop offset='0' stop-color='%23ffcf88'/><stop offset='.5' stop-color='%23b86e24'/><stop offset='1' stop-color='%23381806'/></radialGradient></defs>`;
  const o=`stroke='%230a0603' stroke-width='1.2' stroke-linejoin='round'`;
  // 10.55.5 keskin gotik ejderha kanadı / pençe köşeleri (korundu!)
  const TL=`<svg xmlns='http://www.w3.org/2000/svg' width='92' height='92' viewBox='0 0 92 92'>${gold}
<path d='M24 19h68v6H29v67h-6V22a3 3 0 0 1 1-3z' fill='url(%23g)' ${o}/>
<path d='M31 21.2h59M25.2 31v59' stroke='%23fff4cc' stroke-opacity='.55' stroke-width='.75'/>
<path d='M22 20L3 5c7 1 15 4 21 11z' fill='url(%23g)' ${o}/>
<path d='M24 19L11 1c8 3 15 8 19 16z' fill='url(%23g2)' ${o}/>
<path d='M20 24L1 11c3 8 8 15 16 19z' fill='url(%23g2)' ${o}/>
<path d='M30 18L24 3c7 4 12 9 15 15zM18 30L3 24c4 7 9 12 15 15z' fill='url(%23g)' ${o}/>
<path d='M42 19c4-7 12-10 19-7-5 1-8 3-9 7zM19 42c-7 4-10 12-7 19 1-5 3-8 7-9z' fill='url(%23g)' ${o}/>
<path d='M58 19c4-5 10-6 15-3-4 0-7 1-8 3zM19 58c-5 4-6 10-3 15 0-4 1-7 3-8z' fill='url(%23g)' ${o}/>
<path d='M24 11l10 10-10 10-10-10z' fill='url(%23g)' ${o}/>
<path d='M24 15.2l5.8 5.8-5.8 5.8-5.8-5.8z' fill='%231c1108' stroke='%23f5d488' stroke-width='.9'/>
<path d='M24 17.8l3.2 3.2-3.2 3.2-3.2-3.2z' fill='url(%23g)'/>
<path d='M34 30l4-4 4 4-4 4z' fill='url(%23g)' ${o}/></svg>`;
  const BL=`<svg xmlns='http://www.w3.org/2000/svg' width='66' height='66' viewBox='0 0 66 66'>${gold}
<path d='M18 13h48v5H22v48h-5V16a3 3 0 0 1 1-3z' fill='url(%23g)' ${o}/>
<path d='M17 15L2 3c6 1 13 4 18 10z' fill='url(%23g)' ${o}/>
<path d='M21 13L11 1c6 2 11 6 14 12zM13 21L1 11c2 6 6 11 12 14z' fill='url(%23g2)' ${o}/>
<path d='M32 13c3-5 9-7 14-4-4 0-6 2-7 4zM13 32c-5 3-7 9-4 14 0-4 2-6 4-7z' fill='url(%23g)' ${o}/>
<path d='M18 8l7 7-7 7-7-7z' fill='url(%23g)' ${o}/><path d='M18 11.8l3.2 3.2-3.2 3.2-3.2-3.2z' fill='%231c1108' stroke='%23f2cf84' stroke-width='.7'/></svg>`;
  const FLAME=`<svg xmlns='http://www.w3.org/2000/svg' width='124' height='124' viewBox='0 0 124 124'>${gold}
<defs><linearGradient id='fl' x1='0' y1='1' x2='1' y2='0'><stop offset='0' stop-color='%23ff5a08'/><stop offset='.45' stop-color='%23ffaa1e'/><stop offset='1' stop-color='%23fff4a8'/></linearGradient></defs>
<path d='M62 8c22 0 42 13 50 34 5 14 4 30-3 43-6 12-17 21-31 26-14 5-31 4-44-4C20 99 10 84 8 68c-2-17 4-35 16-47C35 11 48 7 62 8z' fill='none' stroke='url(%23fl)' stroke-width='3.5' stroke-opacity='.75'/>
<path d='M22 92C8 78 6 54 15 36c2 8 6 13 11 16-5-14 0-30 13-39-2 7 1 13 6 16-3-9 2-18 11-22-1 6 3 10 9 11 14-6 31-2 41 11-6-2-12 0-16 4 12 1 22 10 25 22-4-4-10-5-15-3 10 7 14 21 9 33-4-5-10-7-16-6 6 9 4 21-5 28-4-5-11-7-17-5 3 8-4 15-13 16-14 2-27-4-36-15z' fill='url(%23fl)' fill-opacity='.34'/>
<path d='M16 78c-7-16-3-36 10-49-2 8 2 14 7 18-3-11 2-23 13-29-1 6 3 11 8 13-2-6 2-12 9-15M106 46c7 16 3 36-10 49 2-8-2-14-7-18 3 11-2 23-13 29 1-6-3-11-8-13' fill='none' stroke='%23ffcf54' stroke-width='2.2' stroke-linecap='round' stroke-opacity='.85'/></svg>`;
  // 10.55.6: alt çubuk sol/sağ modern dövme-altın mimari uç çerçeve konsolu (76x92)
  const DOCKL=`<svg xmlns='http://www.w3.org/2000/svg' width='76' height='92' viewBox='0 0 76 92'>${gold}
<path d='M74 10H28L10 28v48l12 10h52v-8H26l-8-7V31l14-14h42z' fill='url(%23g)' ${o}/>
<path d='M74 17H32L18 31v40l8 7h48V17z' fill='url(%23dk)' stroke='%23090503' stroke-width='1.1'/>
<path d='M74 22H35L23 34v34l6 5h45' fill='none' stroke='%23c89c52' stroke-opacity='.55' stroke-width='1'/>
<path d='M30 13.5h42M14.5 31v42' stroke='%23fff4cc' stroke-opacity='.55' stroke-width='.9'/>
<polygon points='16,26 24,34 16,42 8,34' fill='url(%23g)' ${o}/>
<polygon points='16,29.5 20.5,34 16,38.5 11.5,34' fill='url(%23r)' stroke='%23180c04' stroke-width='.7'/>
<polygon points='28,7 34,13 28,19 22,13' fill='url(%23g2)' ${o}/>
<circle cx='15' cy='58' r='2.3' fill='url(%23g)' ${o}/><circle cx='15' cy='70' r='2.1' fill='url(%23g)' ${o}/>
<circle cx='46' cy='13.5' r='2' fill='url(%23g)' ${o}/><circle cx='60' cy='13.5' r='2' fill='url(%23g)' ${o}/></svg>`;
  // 10.55.6: HP/SP bar sağ ucu modern pahlı metalik çerçeve başlığı (24x44)
  const BARCAP=`<svg xmlns='http://www.w3.org/2000/svg' width='24' height='44' viewBox='0 0 24 44'>${gold}
<path d='M2 3h11l8 8v22l-8 8H2v-4h9.5l5.5-5.5v-19L11.5 7H2z' fill='url(%23g)' ${o}/>
<path d='M4 7h7.5l5.5 5.5v19L11.5 37H4z' fill='url(%23dk)' stroke='%23b88c46' stroke-opacity='.45' stroke-width='.8'/>
<polygon points='18,16 23,22 18,28 13,22' fill='url(%23g)' ${o}/>
<polygon points='18,18.8 20.8,22 18,25.2 15.2,22' fill='url(%23r)'/>
<path d='M6 5h5.5l6.5 6.5' fill='none' stroke='%23fff4cc' stroke-opacity='.6' stroke-width='.8'/></svg>`;
  const flip=(svg,sx,sy,w,h)=>svg.replace(/<svg ([^>]*)>/,(m,a)=>`<svg ${a}><g transform='translate(${sx<0?w:0} ${sy<0?(h||w):0}) scale(${sx} ${sy})'>`).replace(/<\/svg>$/,'</g></svg>');
  const u=s=>`url("data:image/svg+xml,${s.replace(/\n/g,'').replace(/#/g,'%23').replace(/"/g,"'")}")`;
  UI10.tl=u(TL);UI10.tr=u(flip(TL,-1,1,92,92));UI10.bl=u(flip(BL,1,-1,66,66));UI10.br=u(flip(BL,-1,-1,66,66));
  UI10.dockL=u(DOCKL);UI10.dockR=u(flip(DOCKL,-1,1,76,92));
  UI10.barCap=u(BARCAP);UI10.flame=u(FLAME);
  // 10.60: Modern dövme altın Yang para birimi simgesi (çift pahlı sikke, oyma kare orta boşluk, 4 yön yıldız çentiği ve parlak yansıma)
  const YANG_COIN=`<svg xmlns='http://www.w3.org/2000/svg' width='32' height='32' viewBox='0 0 32 32'><defs>
<radialGradient id='yg1' cx='.32' cy='.28' r='.75'><stop offset='0' stop-color='#fffbe0'/><stop offset='.36' stop-color='#f6ca52'/><stop offset='.76' stop-color='#b8781c'/><stop offset='1' stop-color='#6a3b08'/></radialGradient>
<linearGradient id='yg2' x1='0' y1='0' x2='1' y2='1'><stop offset='0' stop-color='#fff4be'/><stop offset='.5' stop-color='#d89c32'/><stop offset='1' stop-color='#6e3f08'/></linearGradient>
<linearGradient id='yg3' x1='0' y1='1' x2='1' y2='0'><stop offset='0' stop-color='#5e3406'/><stop offset='.5' stop-color='#e4b044'/><stop offset='1' stop-color='#fff7d2'/></linearGradient></defs>
<circle cx='16' cy='16' r='14.5' fill='url(%23yg1)' stroke='#241202' stroke-width='1.5'/>
<circle cx='16' cy='16' r='11.6' fill='none' stroke='url(%23yg3)' stroke-width='1.4'/>
<circle cx='16' cy='16' r='9.8' fill='none' stroke='#5e3406' stroke-opacity='.55' stroke-width='.8'/>
<path d='M16 4.6v2.1M16 25.3v2.1M4.6 16h2.1M25.3 16h2.1' stroke='#fff6cc' stroke-opacity='.82' stroke-width='1.35' stroke-linecap='round'/>
<path d='M8.5 8.5l1.3 1.3M22.2 22.2l1.3 1.3M23.5 8.5l-1.3 1.3M9.8 22.2l-1.3 1.3' stroke='#7a4408' stroke-opacity='.65' stroke-width='1.1' stroke-linecap='round'/>
<rect x='11.6' y='11.6' width='8.8' height='8.8' rx='1.4' transform='rotate(45 16 16)' fill='#241305' stroke='url(%23yg2)' stroke-width='1.5'/>
<rect x='13.6' y='13.6' width='4.8' height='4.8' rx='.6' transform='rotate(45 16 16)' fill='#140a02' stroke='#f5ce6c' stroke-opacity='.5' stroke-width='.7'/>
<path d='M7.2 12.2A9.8 9.8 0 0 1 13.8 6.4' fill='none' stroke='#ffffff' stroke-opacity='.65' stroke-width='1.5' stroke-linecap='round'/></svg>`;
  UI10.yang=u(YANG_COIN);
  UI10.band=u(`<svg xmlns='http://www.w3.org/2000/svg' width='24' height='20' viewBox='0 0 24 20'>${gold}<path d='M2 10l10-8 10 8-10 8z' fill='url(%23g)' ${o}/><path d='M8 10l4-3.5 4 3.5-4 3.5z' fill='%23160d07' stroke='%23f5d488' stroke-width='.8'/></svg>`);
  UI10.noise=u(`<svg xmlns='http://www.w3.org/2000/svg' width='160' height='160'><filter id='n'><feTurbulence type='fractalNoise' baseFrequency='.9' numOctaves='2' stitchTiles='stitch'/><feColorMatrix values='0 0 0 0 .45  0 0 0 0 .35  0 0 0 0 .25  0 0 0 .08 0'/></filter><rect width='160' height='160' filter='url(%23n)'/></svg>`);
  UI10.grid=u(`<svg xmlns='http://www.w3.org/2000/svg' width='4' height='4'><rect width='4' height='4' fill='%23000' fill-opacity='0'/><rect width='1' height='1' fill='%23fff' fill-opacity='.022'/></svg>`);
  // portre madalyonu — koyu dövme bronz/altın hassas halka + 4 yön elmas başlığı
  const ticks=Array.from({length:24},(_,i)=>{const a=i*15*Math.PI/180,c=Math.cos(a),s=Math.sin(a),r1=i%6===0?42.5:43.6,r2=i%6===0?48.5:47.4;return `<line x1='${(58+c*r1).toFixed(1)}' y1='${(58+s*r1).toFixed(1)}' x2='${(58+c*r2).toFixed(1)}' y2='${(58+s*r2).toFixed(1)}' stroke='%23f5d58e' stroke-opacity='${i%2?.32:.62}' stroke-width='${i%6===0?1.3:.8}'/>`;}).join('');
  const studs=[45,135,225,315].map(d=>{const a=d*Math.PI/180,x=(58+Math.cos(a)*45.5).toFixed(1),y=(58+Math.sin(a)*45.5).toFixed(1);return `<circle cx='${x}' cy='${y}' r='2.4' fill='url(%23g)' stroke='%230c0704' stroke-width='.9'/>`;}).join('');
  const gems=[0,90,270].map(d=>`<g transform='rotate(${d} 58 58)'><polygon points='58,3 63,9.5 58,16 53,9.5' fill='url(%23g)' ${o}/><polygon points='58,6 60.6,9.5 58,13 55.4,9.5' fill='url(%23r)'/></g>`).join('');
  UI10.ring=u(`<svg xmlns='http://www.w3.org/2000/svg' width='116' height='116' viewBox='0 0 116 116'>${gold}
<defs><linearGradient id='ir' x1='0' y1='0' x2='1' y2='1'><stop offset='0' stop-color='%232e2116'/><stop offset='.5' stop-color='%23120c08'/><stop offset='1' stop-color='%23281c11'/></linearGradient>
<mask id='hm'><rect width='116' height='116' fill='%23fff'/><circle cx='58' cy='58' r='38.5' fill='%23000'/></mask></defs>
<g mask='url(%23hm)'>
<circle cx='58' cy='58' r='52.5' fill='url(%23g)' stroke='%230a0603' stroke-width='1.8'/>
<circle cx='58' cy='58' r='50.2' fill='none' stroke='%23fff4c8' stroke-opacity='.5' stroke-width='.9'/>
<circle cx='58' cy='58' r='48.2' fill='url(%23ir)' stroke='%23080503' stroke-width='1.2'/>
${ticks}
<circle cx='58' cy='58' r='41.6' fill='url(%23g)' stroke='%23100804' stroke-width='1.1'/>
<circle cx='58' cy='58' r='39.6' fill='none' stroke='%23ffe9ad' stroke-opacity='.65' stroke-width='.9'/>
</g>${studs}${gems}</svg>`);
  UI10.lv=u(`<svg xmlns='http://www.w3.org/2000/svg' width='48' height='26' viewBox='0 0 48 26' preserveAspectRatio='none'>${gold}
<polygon points='8,1.5 40,1.5 46.5,13 40,24.5 8,24.5 1.5,13' fill='url(%23g)' stroke='%230c0603' stroke-width='1.5' stroke-linejoin='round'/>
<polygon points='9.6,3.8 38.4,3.8 43.8,13 38.4,22.2 9.6,22.2 4.2,13' fill='%2324120a' stroke='%23c89848' stroke-width='.8'/></svg>`);
}
{const W='html body ';const P=`${W}.panel,${W}.mbox,${W}#pzP,${W}#pzHud,${W}.efs-card,${W}#charsBody .slotc:not(.empty)`;
const css=`
:root{--u10b:#765a3a;--u10t:#ebd9b4;--u10d:#0d0a08;--u10f:'Alegreya SC','Cinzel',serif}
${P}{background:${UI10.grid},${UI10.noise},linear-gradient(180deg,#1c1611 0%,#130f0b 55%,#0e0b08 100%)!important;border:1px solid var(--u10b)!important;border-radius:3px!important;
  box-shadow:0 0 0 1px #000,inset 0 0 0 1px #000,inset 0 0 0 2px #3d2e1f,inset 0 1px 0 #ffe8b016,inset 0 0 32px #000b,0 20px 50px #000e!important;overflow:visible!important}
html body #p-inv,html body #p-char,html body #p-skill,html body #p-quest,html body #p-smith,html body #p-shop,html body #p-social,html body #p-npc,html body #pzP,html body .efs-card{overflow:visible!important}
${W}.panel::after,html body #p-inv::after,html body #p-char::after,html body #p-skill::after,html body #p-quest::after,html body #p-smith::after,html body #p-shop::after,html body #p-social::after,html body #p-npc::after,${W}.mbox::after,${W}#pzP::after,${W}.efs-card::after{content:""!important;position:absolute!important;inset:-18px!important;pointer-events:none!important;z-index:6!important;display:block!important;opacity:1!important;
  background:${UI10.tl} left top/80px 80px no-repeat,${UI10.tr} right top/80px 80px no-repeat,${UI10.bl} left bottom/54px 54px no-repeat,${UI10.br} right bottom/54px 54px no-repeat!important;border:0!important;box-shadow:none!important;-webkit-mask:none!important;mask:none!important;filter:drop-shadow(0 2px 3px #000d)}
${W}#pzHud::after{content:""!important;position:absolute!important;inset:-10px!important;pointer-events:none!important;z-index:6!important;display:block!important;
  background:${UI10.tl} left top/40px 40px no-repeat,${UI10.tr} right top/40px 40px no-repeat,${UI10.bl} left bottom/28px 28px no-repeat,${UI10.br} right bottom/28px 28px no-repeat!important}
${W}.panel::before,${W}.mbox::before,${W}#pzP::before{display:none!important}
${W}.panel>.body,${W}.mbox>.body,${W}#pzP>.pzb{overflow:auto!important;border-radius:0 0 3px 3px;padding:12px 14px 14px!important;scrollbar-width:thin;scrollbar-color:#7a5c3a #0b0907}
${W}.panel>header,${W}.mbox>header,${W}.modal .mbox>header,${W}#pzP>.pzh,${W}.efs-card>header{position:relative!important;height:36px!important;min-height:36px!important;padding:0 66px!important;margin:3px 3px 0!important;display:flex!important;align-items:center!important;justify-content:center!important;gap:8px!important;
  background:radial-gradient(ellipse at 50% 0%,#6a4c2a66,transparent 68%),linear-gradient(180deg,#33271c 0%,#1d150f 56%,#120d09 100%)!important;border:1px solid #000!important;border-bottom:1px solid #5e472f!important;border-radius:2px 2px 0 0!important;box-shadow:inset 0 1px 0 #fff0c824,inset 0 -1px 0 #000a,0 2px 6px #0008!important}
${W}.panel>header::after,${W}.mbox>header::after{display:none!important}
${W}.panel>header::before,${W}.mbox>header::before,${W}#pzP>.pzh::before,${W}.efs-card>header::before{content:""!important;position:absolute!important;left:16px!important;right:16px!important;bottom:-1px!important;height:1px!important;background:linear-gradient(90deg,transparent,#e6ba6ccc 50%,transparent)!important;display:block!important}
${W}.panel>header .hd-ic,${W}.mbox>header .hd-ic{width:22px!important;height:22px!important;flex:none!important;display:block!important;pointer-events:none!important;filter:drop-shadow(0 1px 3px #000e) drop-shadow(0 0 6px #d8a65644)!important}
${W}.panel>header span,${W}.mbox>header span,${W}.mbox>header h2,${W}#pzP>.pzh b,${W}.efs-card>header span{font:700 15px/1 'Cinzel Decorative','Cinzel','Alegreya SC',serif!important;letter-spacing:.09em!important;color:#f6e3bc!important;-webkit-text-fill-color:#f6e3bc!important;background:none!important;text-shadow:0 1px 0 #000,0 2px 6px #000c,0 0 12px #d8a65644!important;margin:0!important;padding:0!important;text-transform:uppercase!important}
${W}#pzP>.pzh>div{display:flex;align-items:center;gap:8px}${W}#pzP>.pzh small,${W}#pzP>.pzh br,${W}.efs-card>header img{display:none!important}
html body #p-inv>header>button.x,html body #p-char>header>button.x,html body #p-skill>header>button.x,html body #p-quest>header>button.x,html body #p-smith>header>button.x,html body #p-shop>header>button.x,html body #p-social>header>button.x,html body #p-npc>header>button.x,html body .modal .mbox>header>button.x,${W}.panel>header .x,${W}.mbox>header .x,${W}#pzP .pzx,${W}.efs-card>header .x,${W}.u10min{position:absolute!important;top:7px!important;right:7px!important;width:22px!important;height:21px!important;min-width:0!important;padding:0!important;margin:0!important;display:grid!important;place-items:center!important;border-radius:2px!important;clip-path:none!important;
  background:linear-gradient(180deg,#443426,#1e1610)!important;border:1px solid #96744c!important;box-shadow:0 0 0 1px #000,inset 0 1px 0 #ffeec428!important;color:#f4e4c2!important;font:700 14px/1 Arial,sans-serif!important;cursor:pointer;opacity:1!important;transform:none!important;left:auto!important;bottom:auto!important;line-height:19px!important;text-indent:0!important}
${W}.u10min{right:33px!important;font-size:12px!important}
html body #p-inv>header>button.x:hover,html body #p-char>header>button.x:hover,html body #p-skill>header>button.x:hover,html body #p-quest>header>button.x:hover,html body #p-smith>header>button.x:hover,html body #p-shop>header>button.x:hover,html body #p-social>header>button.x:hover,html body #p-npc>header>button.x:hover,${W}.panel>header .x:hover,${W}.mbox>header .x:hover,${W}#pzP .pzx:hover,${W}.efs-card>header .x:hover,${W}.u10min:hover{background:linear-gradient(180deg,#883622,#44170c)!important;border-color:#e4a264!important;color:#fff!important}
${W}.panel.u10m>.body{display:none!important}${W}.panel.u10m{max-height:none!important}
/* ---- standart pencere yerleşimi ve boyutları (tüm pencereler tek dengeli ölçü ailesinde) ---- */
@media (min-width:781px){
  html body #hud #p-char,html body #hud #p-skill,html body #hud #p-quest,html body #hud #p-smith,html body #hud #p-shop,html body #hud #p-npc{left:26px;top:128px;right:auto}
  html body #hud #p-inv,html body #hud #p-social{right:26px;top:128px;left:auto}
}
${W}.panel{max-height:calc(100vh - 246px)!important}
${W}#p-char,${W}#p-inv,${W}#p-skill,${W}#p-smith{width:min(500px,95vw)!important}
${W}#p-quest,${W}#p-npc,${W}#p-social{width:min(480px,95vw)!important}
${W}#p-shop{width:min(820px,95vw)!important}
/* ---- bölüm başlıkları (Karakter c10-sec standardı) ---- */
${W}.panel .h3,${W}.mbox .h3,${W}.panel h3,${W}.mbox h3,${W}#pzP h4,${W}.eqv-h,${W}#p-inv .invbar{position:relative;display:flex!important;align-items:center;justify-content:space-between;gap:10px;height:auto!important;min-height:22px;margin:10px 0 6px!important;padding:0 2px!important;font:700 12.5px var(--u10f)!important;letter-spacing:.16em!important;text-transform:uppercase!important;color:#e8d09e!important;-webkit-text-fill-color:#e8d09e!important;
  background:none!important;border:0!important;box-shadow:none!important;text-shadow:0 1px 2px #000!important}
${W}.panel .h3::before,${W}.mbox .h3::before,${W}#pzP h4::before,${W}.eqv-h::before,${W}#p-inv .invbar>span::before{content:"◆";font-size:9px;color:#c99a52;margin-right:4px;filter:drop-shadow(0 0 4px #c99a5266)}
${W}.panel .h3::after,${W}.mbox .h3::after,${W}.panel h3::after,${W}.mbox h3::after,${W}#pzP h4::after,${W}.eqv-h::after{content:""!important;display:block!important;flex:1;height:1px!important;background:linear-gradient(90deg,#c99a5288,transparent)!important;margin:0!important;opacity:1!important}
${W}#p-inv .invbar small{font:500 11.5px 'Alegreya Sans',sans-serif!important;letter-spacing:.02em!important;text-transform:none!important;color:#9b8b70!important}
/* ---- tüm düğmeler (Karakter c10 dövme bronz & kızıl-altın standardı, sıfır yamuk kesim) ---- */
${W}.btn,${W}.mbox button.btn,${W}.panel button.btn,${W}.m2 .sbtn,${W}.m2 .gbtn,${W}#pzP .pzbt,${W}#pzHud button,${W}.eqv-c button{clip-path:none!important;border-radius:3px!important;padding:6px 13px;min-height:30px;
  background:linear-gradient(180deg,#362a20 0%,#231b14 50%,#18120d 100%)!important;background-image:linear-gradient(180deg,#362a20 0%,#231b14 50%,#18120d 100%)!important;
  border:1px solid #73583a!important;color:#efe0c2!important;-webkit-text-fill-color:#efe0c2!important;
  box-shadow:0 0 0 1px #000,inset 0 1px 0 #ffe9b822,inset 0 -1px 0 #000a,0 2px 6px #0008!important;
  font:700 12.5px/1.1 var(--u10f)!important;letter-spacing:.06em!important;text-shadow:0 1px 1px #000!important;cursor:pointer;transition:filter .12s,border-color .12s,box-shadow .12s!important}
${W}.eqv-c button{min-height:24px!important;padding:2px 8px!important;font-size:12px!important}
${W}.btn:hover:not(:disabled),${W}.m2 .sbtn:hover:not(:disabled),${W}.m2 .gbtn:hover:not(:disabled),${W}#pzP .pzbt:hover:not(:disabled),${W}.eqv-c button:hover{border-color:#c99c5c!important;filter:brightness(1.16)!important}
${W}.btn:active:not(:disabled),${W}.m2 .gbtn:active:not(:disabled),${W}#pzP .pzbt:active:not(:disabled){filter:brightness(.92)!important;box-shadow:0 0 0 1px #000,inset 0 2px 5px #000c!important}
${W}.btn.pri,${W}.panel button.btn.pri,${W}.mbox button.btn.pri,${W}.m2 .gbtn,${W}#pzP .pzbt:not(.g):not(.r),${W}#pzHud button{background:linear-gradient(180deg,#943722 0%,#6c2213 50%,#4b150a 100%)!important;background-image:linear-gradient(180deg,#943722 0%,#6c2213 50%,#4b150a 100%)!important;
  border-color:#cd8c52!important;color:#fff4dc!important;-webkit-text-fill-color:#fff4dc!important;box-shadow:0 0 0 1px #000,inset 0 1px 0 #ffe6be3a,0 3px 9px #000a!important}
${W}.btn.danger,${W}.panel button.btn.danger,${W}.mbox button.btn.danger,${W}#pzP .pzbt.r{background:linear-gradient(180deg,#5c1e1a 0%,#3b110f 52%,#280a09 100%)!important;background-image:linear-gradient(180deg,#5c1e1a 0%,#3b110f 52%,#280a09 100%)!important;border-color:#9e463a!important;color:#ffe2dc!important}
${W}.btn:disabled,${W}.m2 .gbtn:disabled,${W}#pzP .pzbt:disabled{filter:grayscale(.75) brightness(.65)!important;cursor:default!important;opacity:.75!important}
/* ---- sekmeler (Beceriler, Topluluk, Dükkân, Çanta sayfaları) ---- */
${W}.panel .tabs,${W}.mbox:not(#settings .mbox) .tabs,${W}#p-inv .bagtabs,${W}.m2 .cats{display:flex!important;flex-wrap:wrap;gap:4px!important;padding:4px!important;margin:0 0 10px!important;
  background:#0b0907!important;border:1px solid #000!important;border-radius:3px!important;box-shadow:inset 0 0 0 1px #35281b,inset 0 2px 6px #000b!important}
${W}.panel .tabs button,${W}.panel .tabs .tab,${W}#p-inv .bagtab,${W}.m2 .cats .sbtn{flex:1 1 auto;min-height:29px!important;padding:5px 11px!important;clip-path:none!important;border-radius:2px!important;
  background:linear-gradient(180deg,#231b14,#140f0b)!important;border:1px solid #453423!important;color:#bfa982!important;-webkit-text-fill-color:#bfa982!important;
  box-shadow:inset 0 1px 0 #ffffff10!important;font:700 12.5px var(--u10f)!important;letter-spacing:.07em!important;text-align:center}
${W}.m2 .cats .sbtn{flex:0 1 auto}
${W}.panel .tabs button:hover,${W}#p-inv .bagtab:hover,${W}.m2 .cats .sbtn:hover{color:#f0dfc0!important;-webkit-text-fill-color:#f0dfc0!important;border-color:#7d603e!important}
${W}.panel .tabs button.on,${W}.panel .tabs .tab.on,${W}#p-inv .bagtab.on,${W}.m2 .cats .sbtn.on{background:linear-gradient(180deg,#7a2e1c 0%,#46170d 100%)!important;border-color:#c98f52!important;
  color:#fff3d6!important;-webkit-text-fill-color:#fff3d6!important;box-shadow:0 0 0 1px #000,inset 0 1px 0 #ffe8be33,inset 0 -2px 0 #f0c878,0 0 12px #c98a4a33!important}
/* ---- eşya yuvaları ve giriş kutuları ---- */
${W}.slot,${W}.qs,${W}.m2 .sl,${W}.fg-tile,${W}#pzP .pzs{clip-path:none!important;border-radius:3px!important;border:1px solid #433322!important;
  background:radial-gradient(circle at 50% 38%,#221b14,#0b0907 78%)!important;box-shadow:inset 0 0 0 1px #000,inset 0 2px 7px #000d,0 1px 0 #ffffff0a!important;transform:none!important}
${W}.slot.rar{background:radial-gradient(circle at 50% 38%,color-mix(in srgb,var(--rc) 34%,#201811),#0b0907 78%)!important;border-color:color-mix(in srgb,var(--rc) 55%,#433322)!important}
${W}.slot:hover,${W}.m2 .sl:hover,${W}.fg-tile:hover,${W}#pzP .pzs:hover{border-color:#b88e54!important;filter:brightness(1.08)}
${W}.slot.sel,${W}.m2 .sl.on,${W}.fg-tile.on,${W}#pzP .pzs.on{border-color:#f0c874!important;box-shadow:0 0 0 1px #000,inset 0 0 0 1px #ffe8a8,0 0 14px #e8b85855!important}
@keyframes slotNewGlow{0%,100%{box-shadow:0 0 0 1px #000,inset 0 0 14px #ffcf40aa,0 0 14px #ffb820cc;border-color:#ffe45e}50%{box-shadow:0 0 0 1px #000,inset 0 0 22px #fff298ee,0 0 22px #ffe048ff;border-color:#fff8c8}}
@keyframes slotNewSweep{0%{transform:translateX(-150%) skewX(-24deg);opacity:0}16%{opacity:.98}46%{transform:translateX(200%) skewX(-24deg);opacity:0}100%{transform:translateX(200%) skewX(-24deg);opacity:0}}
${W}.slot.isnew{position:relative!important;overflow:hidden!important;border:2px solid #ffe45e!important;background:radial-gradient(circle at 50% 42%,rgba(255,212,72,.38),rgba(48,32,12,.92) 78%)!important;animation:slotNewGlow 1.35s ease-in-out infinite!important}
${W}.slot.isnew::after{content:""!important;position:absolute!important;inset:-2px!important;width:72%!important;pointer-events:none!important;z-index:2!important;background:linear-gradient(90deg,transparent,rgba(255,250,205,.92),transparent)!important;animation:slotNewSweep 1.75s ease-in-out infinite!important}
${W}.slot.isnew .newdot{position:absolute!important;left:1px!important;top:1px!important;z-index:4!important;padding:1px 3px!important;border-radius:2px!important;background:linear-gradient(180deg,#ffe054,#c97a0e)!important;border:1px solid #fff4b8!important;font:900 7.5px/1 'Alegreya Sans',sans-serif!important;letter-spacing:.03em!important;color:#1b0e02!important;text-shadow:none!important;box-shadow:0 1px 4px #000c!important;pointer-events:none!important}
${W}#p-inv .bagtab.hasnew,${W}[data-open="inv"].hasnew{position:relative!important;border-color:#ffe054!important;box-shadow:0 0 0 1px #000,0 0 14px #ffc430bb!important;animation:slotNewGlow 1.35s ease-in-out infinite!important}
${W}#p-inv .bagtab.hasnew::after,${W}[data-open="inv"].hasnew::after{content:""!important;position:absolute!important;right:3px!important;top:3px!important;width:8px!important;height:8px!important;border-radius:50%!important;background:#fff080!important;box-shadow:0 0 9px #ffb820,0 0 0 1.5px #000!important}
${W}input:not([type=range]):not([type=checkbox]):not([type=radio]),${W}select,${W}textarea,${W}#pzP input{background:#0a0806!important;border:1px solid #4a3927!important;border-radius:2px!important;color:#efe2c6!important;padding:7px 10px!important;box-shadow:0 0 0 1px #000,inset 0 2px 5px #000d!important;font-family:'Alegreya Sans',sans-serif!important}
${W}input:focus,${W}textarea:focus,${W}#pzP input:focus{border-color:#c99a52!important;outline:none!important;box-shadow:0 0 0 1px #000,0 0 10px #c99a5233!important}
/* ---- KARAKTER (c10 v2 rötuş + Görünüm tablosu) ---- */
${W}.eqv-box{margin-top:8px!important;padding-top:2px!important;border-top:0!important}
${W}.eqv-r{padding:5px 10px!important;background:#0c0a08!important;border:1px solid #000!important;border-bottom:0!important;box-shadow:inset 0 0 0 1px #2e2318!important;font-size:13px!important;color:#cbb998!important}
${W}.eqv-r:first-of-type{border-radius:2px 2px 0 0}${W}.eqv-r:last-of-type{border-bottom:1px solid #000!important;border-radius:0 0 2px 2px}
/* ---- BECERİLER (Aktif · Pasif · Binicilik — Karakter c10 kart mimarisi) ---- */
${W}#b-skill{display:flex;flex-direction:column;gap:8px}
${W}#b-skill .sk-head,${W}#b-skill .pts{display:flex!important;align-items:center;justify-content:space-between;gap:10px;padding:8px 12px!important;margin:0!important;border-radius:3px!important;border:1px solid #000!important;border-image:none!important;
  background:linear-gradient(180deg,#17120d,#0d0a08)!important;box-shadow:inset 0 0 0 1px #3d2e1f,inset 0 2px 6px #000a!important}
${W}#b-skill .sk-head.on{background:linear-gradient(90deg,#2a1c0d,#130e09)!important;box-shadow:inset 0 0 0 1px #c99a52,0 0 14px #e8a84433!important}
${W}#b-skill .sk-pts{display:flex;align-items:center;gap:10px}${W}#b-skill .sk-pts span,${W}#b-skill .pts span{font:600 13px var(--u10f)!important;letter-spacing:.06em;color:#cab692!important;text-transform:none}
${W}#b-skill .sk-pts b,${W}#b-skill .pts b{font:800 20px 'Alegreya Sans',sans-serif!important;color:#ffd87a!important;text-shadow:0 0 10px #ffb04a55}
${W}#b-skill .sk-inv{display:flex;gap:6px}${W}#b-skill .sk-inv span{display:inline-flex;align-items:center;gap:5px;padding:3px 8px;border-radius:2px;background:#0a0806;border:1px solid #000;box-shadow:inset 0 0 0 1px #3d2f20;font:700 12.5px 'Alegreya Sans',sans-serif;color:#f0dfc0}
${W}#b-skill .sk-inv img{width:20px;height:20px}
${W}#b-skill .sk-tip,${W}#b-skill>p.muted{margin:0 0 2px!important;padding:5px 9px;border-radius:2px;background:#0b0907;border:1px solid #281e14;font-size:12px!important;color:#a89678!important}
${W}#b-skill .skc,${W}#b-skill .skrow{display:grid!important;grid-template-columns:58px 1fr auto!important;gap:11px!important;align-items:center!important;padding:9px 10px!important;margin:0!important;border-radius:3px!important;
  background:radial-gradient(110% 140% at 0% 50%,color-mix(in srgb,var(--sc,#c99a52) 15%,transparent),transparent 55%),linear-gradient(180deg,#1c1611,#100c09)!important;
  border:1px solid #000!important;box-shadow:inset 0 0 0 1px #3d2f20,inset 3px 0 0 color-mix(in srgb,var(--sc,#c99a52) 75%,transparent),0 4px 10px #0006!important}
${W}#b-skill .skc.off{filter:saturate(.45) brightness(.86)!important;opacity:.92!important}
${W}#b-skill .skc-ic{position:relative;width:58px!important;height:58px!important}
${W}#b-skill .skc-ic img,${W}#b-skill .skrow>img{width:58px!important;height:58px!important;border-radius:3px!important;border:1px solid #7c5f3d!important;background:#0a0806;box-shadow:0 0 0 1px #000,inset 0 0 10px #000c,0 0 12px -4px var(--sc,#c99a52)!important;object-fit:cover}
${W}#b-skill .skc-ic kbd{position:absolute;left:-4px;top:-4px;padding:1px 5px!important;border-radius:2px!important;background:linear-gradient(180deg,#2e2318,#140f0a)!important;border:1px solid #9e7a4c!important;box-shadow:0 0 0 1px #000!important;font:700 10px var(--u10f)!important;color:#ffe6ad!important}
${W}#b-skill .skc-ic .lvb{position:absolute;right:-4px;bottom:-5px;min-width:26px;padding:1px 6px!important;clip-path:none!important;border-radius:2px!important;
  background:linear-gradient(180deg,#6e2214,#2e0b05)!important;border:1px solid #deb068!important;box-shadow:0 0 0 1px #000,0 2px 4px #000c!important;font:800 11px 'Alegreya Sans',sans-serif!important;color:#fff3d6!important}
${W}#b-skill .skc.st-m .lvb{background:linear-gradient(180deg,#1a4d8f,#0b2248)!important;border-color:#88c4ff!important;color:#e6f4ff!important}
${W}#b-skill .skc.st-g .lvb{background:linear-gradient(180deg,#5c248f,#260b42)!important;border-color:#d49eff!important;color:#f6e8ff!important}
${W}#b-skill .skc-b .nm,${W}#b-skill .skrow .nm{display:flex;align-items:center;gap:7px;font:700 15px var(--u10f)!important;color:#f3dfb6!important;letter-spacing:.04em}
${W}#b-skill .skrow .nm em{font:700 11px 'Alegreya Sans',sans-serif;font-style:normal;padding:1px 7px;border-radius:2px;background:#0b0907;border:1px solid #6e5436;color:#ffd87a}
${W}#b-skill .skc-b p,${W}#b-skill .skrow p{margin:2px 0 6px!important;font-size:12.5px!important;color:#b8a78a!important;line-height:1.35}
${W}#b-skill .skc-bar{display:grid;grid-template-columns:17fr 10fr 10fr;gap:4px}
${W}#b-skill .skc-bar span{height:7px!important;clip-path:none!important;border-radius:2px!important;background:#070505!important;border:1px solid #000!important;box-shadow:0 0 0 1px #3a2c1e,inset 0 1px 3px #000!important;overflow:hidden}
${W}#b-skill .skc-bar i{background:linear-gradient(180deg,#fff0a8,#dca028 50%,#7a4a0a)!important}
${W}#b-skill .skc-bar .m i{background:linear-gradient(180deg,#9ad0ff,#2468dc 50%,#0c2a6a)!important}
${W}#b-skill .skc-bar .g i{background:linear-gradient(180deg,#e4b8ff,#8438d8 50%,#3a1068)!important}
${W}#b-skill .skc-meta,${W}#b-skill .skrow .meta{display:flex;gap:5px;margin-top:6px!important;font:600 11px 'Alegreya Sans',sans-serif!important;color:#a89678!important}
${W}#b-skill .skc-meta span{padding:1px 7px!important;border-radius:2px!important;background:#0b0907!important;border:1px solid #000!important;box-shadow:inset 0 0 0 1px #33261a!important;color:#cbb894!important}
${W}#b-skill .sk-max{padding:4px 9px;border-radius:2px;background:#241336;border:1px solid #b482e8;font:700 11.5px var(--u10f);color:#f0dcff}
/* ---- DEMİRCİ (c10 ocağı, gereksinim ve parşömen kartları) ---- */
${W}.forge{gap:9px!important}
${W}.fg-q,${W}.panel p.say,${W}.mbox p.say{margin:0!important;padding:9px 12px!important;border-radius:3px!important;background:linear-gradient(180deg,#16110c,#0c0a08)!important;
  border:1px solid #000!important;box-shadow:inset 0 0 0 1px #3a2c1e,inset 3px 0 0 #c99a52!important;color:#d9c7a3!important;font:italic 13.5px/1.45 'Alegreya Sans',Georgia,serif!important}
${W}.fg-stage{padding:18px 14px!important;border-radius:4px!important;border:1px solid #000!important;
  background:radial-gradient(ellipse at 50% 115%,#ff6a1a38,transparent 62%),linear-gradient(180deg,#201812,#0e0b08)!important;
  box-shadow:inset 0 0 0 1px #5a4630,inset 0 1px 0 #ffffff12,inset 0 -18px 36px #000a!important}
${W}.fg-item{width:76px!important;height:76px!important;border-radius:3px!important;background:radial-gradient(circle at 50% 35%,#2b2118,#0a0806 78%)!important;
  border:1px solid color-mix(in srgb,var(--rc,#c99a52) 75%,#6e5436)!important;box-shadow:0 0 0 1px #000,inset 0 0 14px #000d,0 0 16px -5px var(--rc,#c99a52)!important}
${W}.fg-gauge{right:12px!important;top:50%!important;transform:translateY(-50%);width:62px!important;height:62px!important;box-shadow:0 0 0 1px #000,0 0 0 2px #6e5436,0 4px 10px #000b!important}
${W}.fg-gauge>div{width:50px!important;height:50px!important;background:#100c09!important;box-shadow:inset 0 0 0 1px #3a2c1e}
${W}.fg-name{font:700 17px var(--u10f)!important;letter-spacing:.04em}
${W}.fg-delta{padding:5px 10px;border-radius:2px;background:#0c0a08;border:1px solid #000;box-shadow:inset 0 0 0 1px #2e2318}
${W}.fg-req,${W}.fg-opt{border-radius:3px!important;background:linear-gradient(180deg,#1a140f,#0f0c09)!important;border:1px solid #000!important;box-shadow:inset 0 0 0 1px #3b2d1f!important;padding:7px 9px!important}
${W}.fg-opt:hover:not(.dis){box-shadow:inset 0 0 0 1px #8a6a42!important}
${W}.fg-opt.on{background:linear-gradient(180deg,#2c1f11,#161009)!important;box-shadow:inset 0 0 0 1px #d8a85c,inset 3px 0 0 #f0c874,0 0 12px #c99a522a!important;border-color:#000!important}
${W}.fg-go{height:38px!important;font-size:15px!important}
/* ---- DÜKKÂNLAR (Silahçı · Bakkal · Kütüphaneci · Balıkçı — Karakter c10 standardı) ---- */
${W}.m2 .hd{margin:0 0 10px!important;padding:12px 14px!important;border-radius:4px!important;border:1px solid #000!important;
  background:radial-gradient(120% 150% at 0% 50%,#c99a5226,transparent 55%),linear-gradient(180deg,#221b14,#120e0a)!important;
  box-shadow:inset 0 0 0 1px #5a4630,inset 0 1px 0 #ffffff14!important}
${W}.m2 .por{width:68px!important;height:68px!important;box-shadow:0 0 0 2px #000,0 0 0 4px #c99a52,0 0 0 5px #000,0 6px 14px #000c!important}
${W}.m2 .nm{font:700 20px var(--u10f)!important;color:#ffe9b8!important}
${W}.m2 .yang,${W}#p-inv .yang{display:inline-flex!important;align-items:center!important;gap:7px!important;padding:6px 12px 6px 8px;border-radius:3px;background:linear-gradient(180deg,#261d15,#110d09);border:1px solid #000;box-shadow:inset 0 0 0 1px #6a5032;font:700 15px 'Cinzel',serif!important;color:#ffe084!important}
${W}.m2 .yang::before,${W}#p-inv .yang::before,${W}#p-inv .isr.gold b::before,${W}#pzP .pr::before,${W}.tp-foot b::before{content:"";display:inline-block;width:18px;height:18px;flex:0 0 18px;vertical-align:-3px;margin-right:5px;background:${UI10.yang} center/contain no-repeat;filter:drop-shadow(0 1px 2px #000c)}
${W}#p-inv .isr.gold b{display:inline-flex;align-items:center;color:#ffe28a!important}
${W}.m2 .yang::before,${W}#p-inv .yang::before{margin-right:0}
${W}.ic.coin{background:${UI10.yang} center/contain no-repeat!important;border-radius:50%;filter:drop-shadow(0 1px 3px #000c)}
${W}.yang-ic{display:inline-block;width:16px;height:16px;vertical-align:-3px;margin-right:4px;background:${UI10.yang} center/contain no-repeat;filter:drop-shadow(0 1px 2px #000c)}
${W}.m2 .sg,${W}.m2 .det{border-radius:3px!important;border:1px solid #000!important;background:#0c0a08!important;box-shadow:inset 0 0 0 1px #332619,inset 0 2px 10px #000c!important}
${W}.m2 .det{background:linear-gradient(180deg,#18130e,#0d0a08)!important;box-shadow:inset 0 0 0 1px #3d2f20!important}
${W}.m2 .det .big{width:84px!important;height:84px!important;border-radius:3px!important;border:1px solid #7c5f3d!important;box-shadow:0 0 0 1px #000,inset 0 0 14px #000d!important}
${W}.m2 .tot{border-radius:2px!important;background:#0b0907!important;border:1px solid #000!important;box-shadow:inset 0 0 0 1px #3a2c1e!important;padding:7px 10px!important}
/* ---- BÜYÜK PAZAR & OYUNCU TEZGÂHLARI (#pzP & #pzHud) ---- */
${W}#pzP .pzr,${W}#pzHud .pzst{border-radius:3px!important;padding:8px 10px!important;background:linear-gradient(180deg,#1b1510,#100c09)!important;border:1px solid #000!important;box-shadow:inset 0 0 0 1px #3d2f20!important}
${W}#pzP .pzr img{width:42px!important;height:42px!important;border-radius:2px;border:1px solid #5e472e;background:#0a0806;padding:2px}
${W}#pzP .pzm{padding:8px 11px;border-radius:2px;background:#0c0a08;border:1px solid #000;box-shadow:inset 0 0 0 1px #2e2318;color:#bfae8e!important}
${W}#pzHud{padding:10px 12px!important}${W}#pzHud>b{font:700 13.5px var(--u10f)!important;letter-spacing:.1em;color:#f0dbb2!important;text-align:center;padding-bottom:6px;margin-bottom:4px;border-bottom:1px solid #4a3826}
/* ---- ENVANTER & EFSUN (#p-inv, .efs-card) ---- */
${W}#p-inv .eqgrid,${W}#p-inv .invstats,${W}#p-inv .invgrid,${W}#p-inv .baglock{border-radius:3px!important;border:1px solid #000!important;
  background:linear-gradient(180deg,#16110c,#0c0907)!important;box-shadow:inset 0 0 0 1px #3b2d1e,inset 0 2px 12px #000c!important}
${W}#p-inv .invgrid{background:#0b0907!important;padding:7px!important}
${W}#p-inv .invstats{padding:8px 10px!important;display:flex;flex-direction:column;gap:2px}
${W}#p-inv .isr{display:flex;justify-content:space-between;align-items:center;padding:4px 2px!important;border-bottom:1px solid #ffffff08;font-size:13px}
${W}#p-inv .isr:last-of-type{border-bottom:0;margin-bottom:4px}
${W}#p-inv .isr span{color:#a8977a}${W}#p-inv .isr b{color:#f6e6c0;font-weight:700}${W}#p-inv .isr.gold b{color:#ffd878}
${W}#p-inv .eqmid{font:700 11.5px/1.3 var(--u10f)!important;color:#cbb894!important;letter-spacing:.06em}
${W}.efs-card{padding:0 0 12px!important}${W}.efs-card>*:not(header){margin-left:14px!important;margin-right:14px!important}
${W}.efs-item{margin-top:12px!important;padding:10px 12px!important;border-radius:3px!important;background:linear-gradient(180deg,#201912,#110d09)!important;border:1px solid #000!important;box-shadow:inset 0 0 0 1px #4d3a26!important}
${W}.efs-cols>div:not(.efs-to){padding:8px 10px;border-radius:3px;background:#0c0a08;border:1px solid #000;box-shadow:inset 0 0 0 1px #2e2318}
${W}.efs-r{border-radius:2px!important;background:#17120d!important;border:1px solid #2e2318;color:#d6c6a5!important}
${W}.efs-r.nw{background:linear-gradient(90deg,#3d2a12,#19130d)!important;border-color:#c99a52!important;color:#ffe8b0!important;box-shadow:inset 2px 0 0 #f0c874!important}
/* ---- TOPLULUK / SOSYAL, GÖREVLER, NPC, KANAL & AYARLAR ---- */
${W}#b-social,${W}#b-quest,${W}#b-npc{display:flex;flex-direction:column;gap:8px}
${W}.clanhead,${W}.qbox{padding:12px 14px!important;border-radius:4px!important;border:1px solid #000!important;
  background:radial-gradient(120% 150% at 0% 50%,color-mix(in srgb,var(--cc,#c99a52) 18%,transparent),transparent 58%),linear-gradient(180deg,#221b14,#120e0a)!important;
  box-shadow:inset 0 0 0 1px #523f2b,inset 0 1px 0 #ffffff12!important}
${W}.qn,${W}.cn2{font:700 18px var(--u10f)!important;color:#ffe6b0!important;letter-spacing:.05em;margin-bottom:4px}
${W}.clanhead .emb,${W}.row .emb{border-radius:3px!important;background:radial-gradient(circle at 35% 30%,color-mix(in srgb,var(--cc,#c99a52) 65%,#2a1e14),#100c08)!important;
  border:1px solid #d4a65a!important;box-shadow:0 0 0 1px #000,0 3px 8px #000a!important;font-family:var(--u10f)!important;color:#fff5dc!important}
${W}.prog{height:11px!important;border-radius:2px!important;background:#070505!important;border:1px solid #000!important;box-shadow:0 0 0 1px #463625,inset 0 2px 4px #000!important;overflow:hidden}
${W}.prog i{background:linear-gradient(180deg,#fff0a8,#dca028 50%,#7a4a0a)!important;border-radius:1px!important}
${W}.panel .list,${W}.mbox .list{display:flex;flex-direction:column;gap:5px!important}
${W}.panel .row,${W}.mbox .row,${W}#chanBody .chan{border-radius:3px!important;padding:8px 10px!important;background:linear-gradient(180deg,#1b1510,#100c09)!important;
  border:1px solid #000!important;box-shadow:inset 0 0 0 1px #3b2d1e!important;transition:filter .12s,box-shadow .12s}
${W}.panel button.row:hover,${W}#chanBody .chan:hover{filter:brightness(1.1);box-shadow:inset 0 0 0 1px #8a6a42!important}
${W}.panel .row.sel,${W}#chanBody .chan.on{background:linear-gradient(180deg,#2c1e12,#160f09)!important;box-shadow:inset 0 0 0 1px #d8a85c,inset 3px 0 0 #f0c874,0 0 12px #c99a522a!important}
${W}.panel .req{display:flex;justify-content:space-between;align-items:center;padding:6px 10px!important;border-radius:2px!important;background:#0c0a08!important;border:1px solid #000!important;box-shadow:inset 0 0 0 1px #2e2318!important;font-size:13px}
${W}.note,${W}.result{border-radius:3px!important;padding:7px 10px!important;background:#120e0a!important;border:1px solid #000!important;box-shadow:inset 0 0 0 1px #3d2f20!important}
${W}.result.ok{box-shadow:inset 0 0 0 1px #4d8a5a,inset 3px 0 0 #6fdc8c!important;color:#b8f5c8!important}
${W}.result.no{box-shadow:inset 0 0 0 1px #8a3a30,inset 3px 0 0 #ff6a55!important;color:#ffc4ba!important}
${W}.swatches .sw{border-radius:2px!important;border:1px solid #000!important;box-shadow:0 0 0 1px #5a4630!important}
${W}.swatches .sw.on{box-shadow:0 0 0 1px #000,0 0 0 2px #ffd878,0 0 10px #ffd87888!important}
/* ayarlar: yamuk kesimleri kaldır, c10 kartlarına hizala */
${W}#setBody>.tabs button{border-radius:3px!important;border:1px solid #000!important;box-shadow:inset 0 0 0 1px #3b2d1e!important;font-family:var(--u10f)!important}
${W}#setBody>.tabs button.on{background:linear-gradient(90deg,#5e2315,#24110a)!important;box-shadow:inset 0 0 0 1px #c98f52,inset 3px 0 0 #f0c878!important}
${W}.qcards button{border-radius:3px!important;border:1px solid #000!important;box-shadow:inset 0 0 0 1px #3b2d1e!important;font-family:var(--u10f)!important}
${W}.qcards button.on{background:linear-gradient(180deg,#4a2014,#1a0d08)!important;box-shadow:inset 0 0 0 1px #d8a25e,inset 0 -2px 0 #f0c878!important}
${W}.tog span{clip-path:none!important;border-radius:3px!important;background:#0a0806!important;border:1px solid #000!important;box-shadow:inset 0 0 0 1px #4a3826!important}
${W}.tog span::after{clip-path:none!important;transform:none!important;border-radius:2px!important;width:15px!important;height:15px!important;left:4px!important;top:4px!important;background:linear-gradient(180deg,#cbb894,#7a6448)!important}
${W}.tog input:checked+span{background:linear-gradient(90deg,#6e2415,#983822)!important;box-shadow:inset 0 0 0 1px #d49658!important}
${W}.tog input:checked+span::after{transform:translateX(20px)!important;background:linear-gradient(180deg,#fff4d4,#deb062)!important;box-shadow:0 0 6px #ffd87888!important}
${W}.rng input{accent-color:#c9944c!important}
${W}details.adv{border-radius:3px!important;border:1px solid #000!important;box-shadow:inset 0 0 0 1px #332619!important;background:#0c0a08!important}
/* ---- 10.55.3: MMORPG bilgi kutucuğu, yan yana kıyaslama ve envanter alt işlem şeridi ---- */
${W}#tip{background:none!important;border:0!important;box-shadow:none!important;padding:0!important;width:auto!important;max-width:calc(100vw - 20px)!important;overflow:visible!important}
${W}#tip::after,${W}#tip::before{display:none!important;content:none!important}
${W}#tip .tip-pair{display:flex;flex-direction:row-reverse;align-items:flex-start;gap:12px}
${W}#tip .tip-col{width:292px;max-width:calc(100vw - 24px);position:relative}
${W}#tip .tip-col.tip-eq{width:274px;opacity:.96}
${W}#tip .tip-eqtag{margin:0 0 5px;padding:3px 10px;text-align:center;font:700 10.5px/1.2 'Alegreya SC','Cinzel',serif;letter-spacing:.18em;color:#f4d694;
  background:linear-gradient(90deg,transparent,#2c2013ee 20%,#2c2013ee 80%,transparent);border-top:1px solid #8c6a3e88;border-bottom:1px solid #8c6a3e88;text-shadow:0 1px 2px #000}
@media (max-width:880px){${W}#tip .tip-pair{flex-direction:column;gap:8px}${W}#tip .tip-col,${W}#tip .tip-col.tip-eq{width:min(292px,calc(100vw - 20px))}}
${W}#hvTip{background:none!important;border:0!important;box-shadow:none!important;padding:0!important;overflow:visible!important;max-width:316px!important}
${W}#hvTip .tx{position:relative;border-radius:4px!important;padding:10px 14px!important;
  background:${UI10.grid},${UI10.noise},linear-gradient(180deg,#211912f7,#120d09fa 65%,#0b0806fc)!important;
  border:1px solid #8c6b42!important;box-shadow:0 0 0 1px #000,inset 0 0 0 1px #000,inset 0 0 0 2px #443220,0 14px 32px #000e!important;
  font:500 13.5px/1.45 'Alegreya Sans',Georgia,serif!important;color:#efe2c6!important}
${W}#hvTip .tx b{font:700 14.5px/1.25 'Cinzel Decorative','Cinzel','Alegreya SC',serif!important;color:#ffe29a!important;letter-spacing:.03em;text-shadow:0 1px 4px #000}
${W}#tip .card,${W}.card.tpc,${W}#hvTip .card{--rc:#c8a464;position:relative!important;width:292px;max-width:100%;border-radius:4px!important;overflow:visible!important;padding:0 0 11px!important;margin:0!important;
  background:${UI10.grid},${UI10.noise},radial-gradient(130% 55% at 50% 0%,color-mix(in srgb,var(--rc) 22%,transparent),transparent 60%),linear-gradient(180deg,#1e1711f8 0%,#120d09fb 58%,#0b0806fd 100%)!important;
  border:1px solid color-mix(in srgb,var(--rc) 52%,#85653d)!important;
  box-shadow:0 0 0 1px #000,inset 0 0 0 1px #000,inset 0 0 0 2px color-mix(in srgb,var(--rc) 28%,#3b2c1d),inset 0 1px 0 #fff1c81a,0 0 26px -6px color-mix(in srgb,var(--rc) 42%,transparent),0 18px 42px #000e!important;
  font:500 13.5px/1.45 'Alegreya Sans',Georgia,serif!important;color:#efe3c8!important;font-variant-numeric:tabular-nums}
${W}#tip .tip-eq .card{width:100%!important}
${W}#tip .card::after,${W}#hvTip .card::after{content:""!important;position:absolute!important;inset:-7px!important;pointer-events:none!important;z-index:5!important;display:block!important;
  background:${UI10.tl} left top/28px 28px no-repeat,${UI10.tr} right top/28px 28px no-repeat,${UI10.bl} left bottom/20px 20px no-repeat,${UI10.br} right bottom/20px 20px no-repeat!important;filter:drop-shadow(0 2px 3px #000c)}
${W}.card.tpc>*:not(.tp-hd),${W}#tip .card>*:not(.tp-hd){margin-left:0!important;margin-right:0!important;padding-left:14px!important;padding-right:14px!important}
${W}.card .tp-hd{position:relative;display:flex;align-items:center;gap:11px;padding:12px 14px 10px!important;margin:0 0 7px!important;
  background:radial-gradient(100% 130% at 12% 50%,color-mix(in srgb,var(--rc) 26%,transparent),transparent 65%),linear-gradient(180deg,#2a1f16cc,#140f0a88)!important;
  border-bottom:1px solid color-mix(in srgb,var(--rc) 42%,#4e3b26)!important;border-radius:3px 3px 0 0}
${W}.card .tp-hd::after{content:""!important;position:absolute!important;left:14px!important;right:14px!important;bottom:-1px!important;height:1px!important;
  background:linear-gradient(90deg,transparent,color-mix(in srgb,var(--rc) 75%,#d8b068),transparent)!important;opacity:.95!important}
${W}.card .tp-ic{flex:none;width:52px!important;height:52px!important;display:grid;place-items:center;clip-path:none!important;border-radius:4px!important;
  background:radial-gradient(circle at 50% 35%,color-mix(in srgb,var(--rc) 34%,#2a2016),#090705 78%)!important;
  border:1px solid color-mix(in srgb,var(--rc) 65%,#7a5c38)!important;
  box-shadow:0 0 0 1px #000,inset 0 0 14px color-mix(in srgb,var(--rc) 32%,#000),0 4px 12px #000b!important}
${W}.card .tp-ic img{width:46px!important;height:46px!important;filter:drop-shadow(0 2px 3px #000c)}
${W}.card .tp-nm{min-width:0;flex:1}
${W}.card .cn{font:700 16px/1.22 'Cinzel Decorative','Cinzel','Alegreya SC',Georgia,serif!important;letter-spacing:.025em!important;
  text-shadow:0 1px 0 #000,0 2px 6px #000d,0 0 14px color-mix(in srgb,var(--rc) 48%,transparent)!important}
${W}.card .tp-skh{display:flex;align-items:center;justify-content:space-between;gap:8px;padding:11px 14px 8px!important;margin-bottom:6px;
  border-bottom:1px solid color-mix(in srgb,var(--rc) 40%,#4c3824);background:linear-gradient(180deg,#2a1f16bb,transparent)}
${W}.card .tp-sklv{font:700 11.5px 'Alegreya SC','Cinzel',serif;letter-spacing:.08em;color:#7ef0c4;padding:1px 8px;border-radius:2px;background:#0c221b;border:1px solid #3c9c7c88}
${W}.card .ct{font:700 11.5px/1.35 'Alegreya SC','Marcellus SC',Georgia,serif!important;letter-spacing:.07em!important;color:#bda986!important;margin-bottom:4px}
${W}.card .rarline{display:flex;align-items:center;gap:7px;margin:2px 0 6px!important;flex-wrap:wrap}
${W}.card .rchip{padding:1px 8px!important;border-radius:2px!important;clip-path:none!important;
  border:1px solid color-mix(in srgb,var(--rc) 70%,#6e5230)!important;background:linear-gradient(180deg,color-mix(in srgb,var(--rc) 24%,#1a130c),#0d0906)!important;
  color:var(--rc)!important;font:700 10.5px/1.3 'Alegreya SC','Cinzel',serif!important;letter-spacing:.12em!important;text-transform:uppercase;text-shadow:0 1px 2px #000}
${W}.card .rarline .pow{font:600 12.5px 'Alegreya Sans',sans-serif!important;color:#bfa982!important}
${W}.card .rarline .pow b{color:#ffe6a8!important;font:700 13.5px 'Cinzel',serif!important}
${W}.card .rarline .lkc{font:700 11px 'Alegreya SC',serif;color:#f4cf7a}
${W}.card .tp-stats{display:flex;flex-direction:column;gap:2px;margin:4px 0 2px;padding-top:5px!important;padding-bottom:5px!important;
  background:linear-gradient(90deg,#00000044,#1b140d55 50%,#00000044);border-top:1px solid #3c2d1d88;border-bottom:1px solid #3c2d1d88}
${W}.card .tp-row{display:flex;align-items:baseline;justify-content:space-between;gap:10px;font-size:13.5px}
${W}.card .tp-row span{color:#c4b290;font-weight:500}
${W}.card .tp-row b{color:#fff2d0;font-weight:700;letter-spacing:.02em;text-shadow:0 1px 2px #000}
${W}.card .tp-row:first-child b{color:#ffd97c;font-size:14px}
${W}.card .tp-uq{margin-top:5px;font:700 12.5px 'Alegreya SC','Cinzel',serif;letter-spacing:.07em;color:#ffba60;text-shadow:0 1px 4px #000}
${W}.card .tp-fix{font:600 13px 'Alegreya Sans',sans-serif;color:#ffd48f;padding-left:18px!important}
${W}.card hr{border:0!important;height:1px!important;margin:6px 14px!important;width:auto!important;
  background:linear-gradient(90deg,transparent,#85643c88 20%,#d8b068aa 50%,#85643c88 80%,transparent)!important}
${W}.card .tp-sec{font:700 10.5px/1.2 'Alegreya SC','Cinzel',serif;letter-spacing:.16em;text-transform:uppercase;color:#a8916b;margin:0 0 3px}
${W}.card .bo{position:relative;color:#7cf2ca!important;font:600 13.5px/1.45 'Alegreya Sans',sans-serif!important;text-shadow:0 1px 2px #000;
  padding-left:24px!important;margin:1px 0}
${W}.card .bo::before{content:"◆";position:absolute;left:12px;top:1px;font-size:9px;color:#4fdcb2;text-shadow:0 0 6px #4fdcb288}
${W}.card .so{color:#f2c972!important;font:600 13px/1.42 'Alegreya Sans',sans-serif!important;text-shadow:0 1px 2px #000}
${W}.card .so.so-e{color:#86765f!important;font-style:italic;font-weight:500}
${W}.card .ds{color:#d8cbb0!important;font:italic 500 13px/1.45 'Alegreya Sans',Georgia,serif!important;margin:3px 0 4px}
${W}.card .tp-req{margin:5px 12px 0!important;padding:4px 8px!important;border-radius:2px;background:#3a1210aa;border:1px solid #a83c3088;color:#ff9486;font:700 12px 'Alegreya Sans',sans-serif}
${W}.card .cmp{margin:5px 12px 4px!important;padding:6px 10px!important;border-radius:3px!important;background:#0a0806cc!important;
  border:1px solid #3b2d1d!important;box-shadow:inset 2px 0 0 #48cfb8!important;font-size:12.5px!important}
${W}.card .cmp .cmph{font:700 10.5px 'Alegreya SC','Cinzel',serif!important;letter-spacing:.1em!important;color:#b29c76!important;margin-bottom:3px}
${W}.card .cmp b.up{color:#74ec90!important}${W}.card .cmp b.dn{color:#ff7868!important}
${W}.card .tp-foot{display:flex;align-items:center;justify-content:space-between;margin-top:7px;padding-top:6px!important;
  border-top:1px solid #3a2b1c88;font:600 12px 'Alegreya SC','Alegreya Sans',serif;color:#9d8b6b}
${W}.card .tp-foot b{color:#f0ca72;font:700 13px 'Cinzel',serif;letter-spacing:.02em;text-shadow:0 1px 2px #000}
${W}.m2 .det .card.tpc{width:100%!important;box-shadow:none!important;border:0!important;background:none!important}
${W}.m2 .det .card.tpc::after{display:none!important}
${W}.m2 .det .tp-ic{display:none!important}${W}.m2 .det .tp-hd{justify-content:center;text-align:center;padding:4px 6px 8px!important}
/* ---- envanter alt seçili eşya işlem şeridi (asla bilgi kutucuğunu kapatmaz) ---- */
${W}#p-inv .inv-selbar{flex:none;margin-top:8px;padding:8px 10px 9px;border-radius:3px;
  background:radial-gradient(110% 140% at 0% 0%,color-mix(in srgb,var(--rc,#c99a52) 18%,transparent),transparent 58%),linear-gradient(180deg,#201811,#100c08);
  border:1px solid #000;box-shadow:inset 0 0 0 1px color-mix(in srgb,var(--rc,#c99a52) 48%,#4c3926),inset 0 2px 0 color-mix(in srgb,var(--rc,#c99a52) 65%,transparent),0 4px 12px #000a}
${W}#p-inv .inv-selbar .sb-top{display:flex;align-items:center;gap:9px;margin-bottom:7px}
${W}#p-inv .inv-selbar .sb-ic{flex:none;width:36px;height:36px;display:grid;place-items:center;border-radius:3px;
  background:radial-gradient(circle at 50% 38%,color-mix(in srgb,var(--rc) 32%,#221a12),#090705 78%);
  border:1px solid color-mix(in srgb,var(--rc) 62%,#6e5436);box-shadow:0 0 0 1px #000}
${W}#p-inv .inv-selbar .sb-ic img{width:32px;height:32px}
${W}#p-inv .inv-selbar .sb-info{min-width:0;flex:1}
${W}#p-inv .inv-selbar .sb-nm{font:700 14px/1.18 'Cinzel Decorative','Cinzel','Alegreya SC',serif;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;text-shadow:0 1px 3px #000}
${W}#p-inv .inv-selbar .sb-nm small{font:700 12px 'Alegreya Sans',sans-serif;color:#cbb894}
${W}#p-inv .inv-selbar .sb-sub{font:600 11px/1.25 'Alegreya SC','Alegreya Sans',serif;letter-spacing:.06em;color:#b29f7e;margin-top:1px}
${W}#p-inv .inv-selbar .sb-x{flex:none;width:22px;height:22px;display:grid;place-items:center;padding:0;border-radius:2px;cursor:pointer;
  background:linear-gradient(180deg,#3a2d22,#1a130e);border:1px solid #7c5f3d;color:#efe0be;font:700 14px/1 Arial,sans-serif;box-shadow:0 0 0 1px #000}
${W}#p-inv .inv-selbar .sb-x:hover{background:linear-gradient(180deg,#7a3220,#3e160c);border-color:#d8965e;color:#fff}
${W}#p-inv .inv-selbar .sb-acts .btns{display:flex;flex-wrap:wrap;gap:5px;margin:0!important}
${W}#p-inv .inv-selbar .sb-acts .btn{padding:5px 9px!important;font-size:12px!important;line-height:1.15!important}
${W}.efs-item b{font:700 15.5px/1.2 'Cinzel Decorative','Cinzel',serif!important}
${W}.efs-r{font:600 13px/1.4 'Alegreya Sans',sans-serif!important}
${W}.efs-btns{flex-wrap:wrap!important}
/* modal arka planı */
${W}.modal{background:radial-gradient(ellipse at center,#0006,#000a)!important}
/* ---- 10.55.4: TEK TİP ÜST SEVİYE SAYFA İÇERİKLERİ & ALT MENÜ / DOCK TASARIMI ---- */
/* Karakter, Beceriler, Görevler, Destan, Demirci, Dükkânlar, Sosyal, Yardım tek tip başlık ve kart hiyerarşisi */
${W}.c10-nm,${W}.qn,${W}.cn2,${W}.fg-name,${W}.m2 .nm,${W}#b-skill .skc-b .nm,${W}#b-skill .skrow .nm{font-family:'Cinzel Decorative','Cinzel','Alegreya SC',Georgia,serif!important;letter-spacing:.035em!important}
${W}.c10-card,${W}.qbox,${W}.clanhead,${W}.m2 .hd,${W}.fg-stage,${W}#b-skill .sk-head{box-shadow:inset 0 0 0 1px #5c462e,inset 0 1px 0 #fff0c81c,0 4px 14px #0008!important}
${W}.c10-st:hover,${W}#b-skill .skc:hover,${W}#b-skill .skrow:hover,${W}.dch:hover{box-shadow:inset 0 0 0 1px #8c6a42,inset 3px 0 0 color-mix(in srgb,var(--sc,#d8a85c) 85%,transparent),0 6px 14px #000a!important}
${W}.destan{display:flex;flex-direction:column;gap:8px}
${W}.dch{padding:10px 12px!important;border-radius:3px!important;background:linear-gradient(180deg,#1b1510,#0f0b08)!important;border:1px solid #000!important;box-shadow:inset 0 0 0 1px #3d2e1f,inset 3px 0 0 #c99a5288!important;transition:box-shadow .14s}
${W}.dch-r{display:inline-block;padding:1px 8px;margin-bottom:4px;border-radius:2px;background:#261a0e;border:1px solid #7d5d38;font:700 10px 'Alegreya SC','Cinzel',serif!important;letter-spacing:.18em;color:#f0cf88!important}
${W}.dch-n{font:700 15px/1.25 'Cinzel Decorative','Cinzel',serif!important;color:#ffe7b2!important;margin-bottom:4px;text-shadow:0 1px 3px #000}
${W}.dch p{margin:0;font:500 13px/1.48 'Alegreya Sans',Georgia,serif;color:#cbbba0}
${W}#b-quest .qbox{display:flex;flex-direction:column;gap:8px}
${W}#b-npc .btns,${W}#b-social .btns{display:flex;flex-wrap:wrap;gap:6px;margin-top:4px}
${W}#b-social .row{display:flex!important;align-items:center!important;gap:6px 10px!important;flex-wrap:wrap!important}
${W}#b-social .row .nm,${W}#b-smith .row .nm{font:700 14px 'Alegreya SC','Cinzel',serif!important;color:#f3dfb6!important}
${W}#b-social .row .sub,${W}#b-smith .row .sub{font:500 12px 'Alegreya Sans',sans-serif;color:#a89678}
${W}#b-social .row .btn{padding:4px 9px!important;min-height:26px!important;font-size:11.5px!important}
${W}.c10-bar.xp{height:13px!important}
${W}.guide{margin:0 0 12px;padding:0;list-style:none;counter-reset:gd;display:flex;flex-direction:column;gap:6px}
${W}.guide li{counter-increment:gd;position:relative;padding:8px 11px 8px 36px;border-radius:3px;background:linear-gradient(180deg,#1a140f,#0f0c08);border:1px solid #000;box-shadow:inset 0 0 0 1px #382a1c;font:500 13px/1.45 'Alegreya Sans',sans-serif;color:#dcd0b6}
${W}.guide li::before{content:counter(gd);position:absolute;left:9px;top:9px;width:20px;height:20px;display:grid;place-items:center;border-radius:2px;background:linear-gradient(180deg,#6e2616,#360f08);border:1px solid #d49c56;font:700 11px 'Cinzel',serif;color:#fff0c8;box-shadow:0 0 0 1px #000}
${W}.guide li b{color:#ffd97c}
${W}.help{display:grid;grid-template-columns:auto 1fr;gap:6px 10px;align-items:center;padding:10px 12px;border-radius:3px;background:#0c0907;border:1px solid #000;box-shadow:inset 0 0 0 1px #342619}
${W}.help kbd{display:inline-block;padding:2px 8px;border-radius:2px;background:linear-gradient(180deg,#34281e,#18120c);border:1px solid #8a6a42;box-shadow:0 0 0 1px #000,inset 0 1px 0 #ffe9b828;font:700 11px 'Alegreya SC','Cinzel',serif;color:#ffe6aa;text-align:center;white-space:nowrap}
${W}.help span{font:500 12.5px 'Alegreya Sans',sans-serif;color:#cbbba0}
/* ---- ALT MENÜ / DOCK (üst seviye dövme bronz konsol, kabartma yuva ve 128px simgeler) ---- */
${W}#hud .xpbar{height:12px!important;border-radius:2px!important;background:linear-gradient(180deg,#080604,#140f0b)!important;border:1px solid #82623c!important;
  box-shadow:0 0 0 1px #000,inset 0 1px 4px #000f,0 2px 10px #000c!important;overflow:hidden!important}
${W}#hud .xpbar i{background:linear-gradient(180deg,#fff4b0 0%,#e5ab2a 48%,#9a620a 100%)!important;box-shadow:inset 0 1px 0 #fff8d6bb,0 0 12px #f0b83a88!important}
${W}#hud .xpbar .xpseg{background:repeating-linear-gradient(90deg,transparent 0 calc(10% - 1px),#000b calc(10% - 1px) 10%)!important}
${W}#hud .xpbar b{font:700 9.5px/1 'Cinzel',serif!important;letter-spacing:.08em!important;color:#fff4d4!important;text-shadow:0 1px 2px #000,0 0 4px #000!important}
${W}#hud .dock{overflow:visible!important}
${W}#hud .dock-in{background:${UI10.grid},${UI10.noise},radial-gradient(ellipse at 50% 0%,#4e372055,transparent 65%),linear-gradient(180deg,#1f1711 0%,#120d09 58%,#090705 100%)!important;
  border:1px solid #967448!important;box-shadow:0 0 0 1px #000,inset 0 0 0 1px #000,inset 0 0 0 2px #443321,inset 0 1px 0 #ffeec424,0 -10px 32px #000e!important;border-radius:3px!important;position:relative!important;overflow:visible!important}
${W}#hud .dock-in::before,${W}#hud .dock-in::after{display:none!important;content:none!important}
/* 10.55.6: alt çubuk iki yanında modern pahlı bronz-altın çerçeve uç başlıkları */
${W}#hud .dk-drg{position:absolute;bottom:-2px;width:62px;height:76px;pointer-events:none;z-index:2;background-size:100% 100%;background-repeat:no-repeat;filter:drop-shadow(0 4px 10px #000e)}
${W}#hud .dk-drg.L{left:-34px;background-image:${UI10.dockL}}
${W}#hud .dk-drg.R{right:-34px;background-image:${UI10.dockR}}
@media (max-width:1040px){${W}#hud .dk-drg{width:46px;height:62px}${W}#hud .dk-drg.L{left:-22px}${W}#hud .dk-drg.R{right:-22px}}
@media (max-width:760px){${W}#hud .dk-drg{display:none!important}}
${W}#hud .hotbar{padding:6px 8px!important;gap:4px!important;align-items:center!important}
${W}#hud .hotbar .slot,${W}#hud .hotbar .qs{width:44px!important;height:44px!important;border-radius:2px!important;border:1px solid #7d5f3c!important;
  background:linear-gradient(145deg,#241b13 0%,#120d09 48%,#090705 100%)!important;
  box-shadow:0 0 0 1px #000,inset 0 0 0 1px #000,inset 0 1px 0 #ffeec41e,inset 0 2px 9px #000e!important;transition:border-color .14s,box-shadow .14s,transform .14s!important}
${W}#hud .hotbar .slot:hover{border-color:#f0c472!important;box-shadow:0 0 0 1px #000,inset 0 0 0 1px #ffe29c55,0 0 14px #e8b04866!important;transform:translateY(-1px)}
${W}#hud .hotbar .slot .key{left:2px!important;top:2px!important;padding:0 3px!important;border-radius:1px!important;background:#0a0705cc!important;
  border:0!important;font:700 9.5px/1.15 'Cinzel',serif!important;color:#dfd0ae!important;text-shadow:0 1px 2px #000!important;box-shadow:none!important}
${W}#hud .hotbar .slot .lv{right:2px!important;bottom:2px!important;padding:0 4px!important;border-radius:1px!important;background:#1a0d07e8!important;border:1px solid #8c663888!important;font:700 9px/1.2 'Alegreya Sans',sans-serif!important;color:#ffd87c!important}
${W}#hud .hotbar .slot .cnt{right:3px!important;bottom:1px!important;font:800 11px/1 'Alegreya Sans',sans-serif!important;color:#fff6dc!important;text-shadow:0 1px 2px #000,0 0 3px #000!important}
${W}#hud .hotbar .sep{width:4px!important;height:36px!important;margin:0 3px!important;border:1px solid #000!important;border-radius:2px!important;
  background:linear-gradient(180deg,#52381c,#e5ba68 50%,#52381c)!important;box-shadow:inset 0 0 0 1px #ffe8a833,0 0 6px #d8a65644!important}
${W}#hud .dmenu{display:grid!important;grid-template-columns:repeat(5,38px)!important;gap:4px!important;margin:0 4px 8px!important;padding:4px 5px!important;position:relative!important;z-index:20!important;overflow:visible!important;
  background:#090705!important;border:1px solid #5c452c!important;border-radius:2px!important;
  box-shadow:0 0 0 1px #000,inset 0 2px 8px #000f!important}
${W}#hud .dmenu::before{display:none!important}
${W}#hud .dmenu button{position:relative!important;width:38px!important;height:32px!important;border-radius:2px!important;clip-path:none!important;overflow:visible!important;padding:0!important;
  background:linear-gradient(155deg,#251b13 0%,#140f0a 58%,#0b0806 100%)!important;
  border:1px solid #7d5f3c!important;box-shadow:0 0 0 1px #000,inset 0 0 0 1px #000,inset 0 1px 0 #ffedc024,0 2px 5px #000b!important;
  transition:border-color .14s,box-shadow .14s,transform .14s!important}
${W}#hud .dmenu button:hover,${W}#hud .dmenu button:focus-visible{border-color:#f2c674!important;
  background:linear-gradient(155deg,#382819 0%,#1e150d 62%,#100b07 100%)!important;
  box-shadow:0 0 0 1px #000,inset 0 0 0 1px #ffe8a844,0 0 14px #e8b04866,0 4px 10px #000c!important;transform:translateY(-1px)!important;filter:none!important}
${W}#hud .dmenu button.on{background:linear-gradient(180deg,#6e2414 0%,#3c1108 65%,#220804 100%)!important;
  border-color:#ebb864!important;box-shadow:0 0 0 1px #000,inset 0 1px 0 #ffeac044,inset 0 -2px 0 #ffd878,0 0 14px #e0782877!important}
${W}#hud .dmenu button span{bottom:calc(100% + 9px)!important;z-index:40!important;padding:4px 10px!important;border-radius:2px!important;
  background:linear-gradient(180deg,#201710fa,#0d0906fc)!important;border:1px solid #9e7848!important;
  box-shadow:0 0 0 1px #000,0 6px 16px #000e!important;font:700 11px/1.2 'Alegreya SC','Cinzel',serif!important;letter-spacing:.08em!important;color:#ffeab8!important;pointer-events:none!important}
${W}#hud .dmenu button .dot{right:2px!important;top:2px!important;width:7px!important;height:7px!important;background:#ffcf40!important;box-shadow:0 0 8px #ff8a18,0 0 0 1px #000!important}
@media (max-width:760px){${W}#hud .dmenu{position:fixed!important;left:50%!important;transform:translateX(-50%)!important;bottom:calc(var(--sb,0px) + 150px)!important;grid-template-columns:repeat(5,52px)!important}${W}#hud .dmenu button{width:52px!important;height:46px!important}}
/* ---- 10.55.5: referans tarzı gömme değer kutuları & yuvarlak (+) statü düğmeleri ---- */
${W}.c10-dv b,${W}#p-inv .invstats .isr b{display:inline-block;min-width:54px;padding:1px 7px;text-align:center;border-radius:2px;
  background:linear-gradient(180deg,#080604,#120d09);border:1px solid #4d3926;box-shadow:inset 0 1px 4px #000e;color:#efe0c2!important;font-variant-numeric:tabular-nums}
${W}#p-inv .invstats .isr.gold b{color:#ffd878!important;border-color:#7d5e36}
${W}.c10-v{min-width:40px!important;padding:3px 6px;text-align:center!important;border-radius:2px;background:#080604;border:1px solid #4d3926;box-shadow:inset 0 1px 4px #000e;font-size:16px!important}
${W}.c10-plus{width:26px!important;height:26px!important;border-radius:50%!important;background:radial-gradient(circle at 38% 32%,#ffe8a8,#c8923a 58%,#5a3610)!important;
  border:1.5px solid #f0cf80!important;box-shadow:0 0 0 1px #000,0 2px 6px #000c!important;color:#1a0d04!important}
${W}.c10-plus:disabled{background:radial-gradient(circle at 38% 32%,#34281e,#16110c)!important;border-color:#4c3926!important;color:#62503c!important}
/* ---- 10.55.7: alev halkalı sol üst portre + modern pahlı HP/SP bar ucu ---- */
@keyframes u10Flame{0%,100%{transform:scale(1) rotate(0deg);opacity:.92}50%{transform:scale(1.04) rotate(2deg);opacity:1}}
${W}#hud .plate{position:absolute!important;left:14px!important;top:12px!important;display:flex!important;align-items:center!important;gap:0!important;padding:4px 8px 6px 4px!important;min-width:0!important;width:fit-content!important;
  background:none!important;border:0!important;border-image:none!important;border-radius:0!important;box-shadow:none!important;overflow:visible!important}
${W}#hud .plate::before,${W}#hud .plate::after{display:none!important;content:none!important}
${W}#hud .portrait{position:relative!important;z-index:3!important;width:76px!important;height:76px!important;margin:9px!important;flex:none!important;border-radius:50%!important;border:0!important;cursor:pointer;
  background:radial-gradient(circle at 50% 38%,#2e2116,#0c0806 78%)!important;box-shadow:inset 0 0 12px #000e,0 0 22px #ff6e1a66,0 6px 18px #000c!important;transition:filter .15s,transform .15s}
${W}#hud .portrait:hover{filter:brightness(1.1)}
${W}#hud .portrait canvas{width:76px!important;height:76px!important;border-radius:50%!important;display:block!important;box-shadow:inset 0 2px 8px #000c}
${W}#hud .portrait::before{content:""!important;display:block!important;position:absolute!important;inset:-21px!important;pointer-events:none!important;z-index:3!important;
  background:${UI10.flame} center/100% 100% no-repeat!important;animation:u10Flame 2.8s ease-in-out infinite!important;filter:drop-shadow(0 0 8px #ff6e1488)}
${W}#hud .portrait::after{content:""!important;position:absolute!important;inset:-14px!important;pointer-events:none!important;z-index:4!important;display:block!important;
  background:${UI10.ring} center/100% 100% no-repeat!important;filter:drop-shadow(0 3px 6px #000d)}
${W}#hud .pbars{position:relative!important;grid-area:bars!important;display:flex!important;flex-direction:column!important;gap:5px!important;width:auto!important;margin:2px 0 1px!important}
${W}#hud .pbars::after{display:none!important;content:none!important}
${W}#hud .pb.ex i{background:linear-gradient(180deg,#b8f09c 0%,#46a84c 48%,#1e5c24 100%)!important;box-shadow:inset 0 1px 0 #e6ffd688,0 0 8px #48b85066!important}
${W}#hud .lvbadge{position:absolute!important;z-index:6!important;left:50%!important;right:auto!important;top:auto!important;bottom:-14px!important;transform:translateX(-50%)!important;
  min-width:38px!important;height:22px!important;padding:0 10px!important;display:inline-flex!important;align-items:center!important;justify-content:center!important;
  clip-path:none!important;border-radius:0!important;background:${UI10.lv} center/100% 100% no-repeat!important;color:#fff6dc!important;
  font:800 12px/1 'Cinzel',serif!important;letter-spacing:.03em!important;border:0!important;box-shadow:none!important;
  text-shadow:0 1px 2px #000,0 0 4px #000!important;filter:drop-shadow(0 2px 4px #000e)}
${W}#hud .pinfo{position:relative!important;z-index:2!important;display:grid!important;grid-template-columns:auto 1fr!important;
  grid-template-areas:"name class" "bars bars" "yang yang"!important;align-items:center!important;column-gap:8px!important;row-gap:3px!important;
  margin-left:-17px!important;padding-top:1px!important;min-width:0!important}
${W}#hud .pname{grid-area:name!important;margin-left:23px!important;line-height:1!important;font:700 17px/1 'Cinzel',serif!important;letter-spacing:.04em!important}
${W}#hud .pname span{font-size:17px!important;background:linear-gradient(180deg,#ffffff 0%,#ffe7a4 48%,#cfa04c 100%)!important;-webkit-background-clip:text!important;background-clip:text!important;-webkit-text-fill-color:transparent!important;
  filter:drop-shadow(0 1px 1px #000) drop-shadow(0 0 4px #000) drop-shadow(0 2px 5px #000c)!important}
${W}#hud .pclass{grid-area:class!important;display:inline-flex!important;align-items:center!important;gap:6px!important;font:700 10.5px/1 'Alegreya Sans SC',sans-serif!important;letter-spacing:.14em!important;color:#ead8b4!important;
  text-shadow:0 1px 2px #000,0 0 5px #000,0 0 8px #000!important}
${W}#hud .pclass small{display:inline-flex!important;align-items:center!important;gap:5px!important;color:#f0dfc0!important}
${W}#hud .pclass small::before{content:""!important;width:6px!important;height:6px!important;transform:rotate(45deg)!important;background:var(--cc,#e8c063)!important;box-shadow:0 0 0 1px #000,0 0 6px var(--cc,#e8c063)!important}
${W}#hud .pclass #pClan:not(:empty){padding:1px 6px!important;border-radius:3px!important;background:#120d09cc!important;border:1px solid #c99a5266!important;color:#ffd978!important;font-size:10px!important;letter-spacing:.05em!important;box-shadow:0 1px 3px #000a}
${W}#hud .pb{position:relative!important;clip-path:none!important;overflow:hidden!important;
  border-radius:0 9px 9px 0!important;border:1.5px solid #9c7648!important;border-left:0!important;
  background:linear-gradient(180deg,#070504 0%,#17110c 55%,#090705 100%)!important;
  box-shadow:0 0 0 1px #080503,0 0 0 2.5px #3d2c1b,0 0 0 3.5px #080503,inset 0 1px 3px #000f,0 4px 9px #000b!important}
${W}#hud .pb::after{content:""!important;position:absolute!important;left:0;right:2px;top:1px;height:42%;border-radius:0 7px 4px 0;
  background:linear-gradient(180deg,#ffffff38,#ffffff06)!important;pointer-events:none!important;z-index:2}
${W}#hud .pb.hp{width:228px!important;height:15px!important;border-color:#876640!important}
${W}#hud .pb.sp{width:218px!important;height:14px!important;border-color:#7c5e3b!important}
${W}#hud .pb.ex{width:194px!important;height:11px!important;border-radius:0 7px 7px 0!important;border-color:#735636!important}
${W}#hud .pb i{position:absolute!important;left:0;top:0;bottom:0;clip-path:none!important;border-radius:0 7px 7px 0!important;transition:width .22s ease-out}
${W}#hud .pb.hp i{background:linear-gradient(180deg,#ff9a88 0%,#dc2418 42%,#9e1008 78%,#620704 100%)!important;box-shadow:inset 0 1px 0 #ffd8ce88,0 0 8px #d8201466!important}
${W}#hud .pb.sp i{background:linear-gradient(180deg,#92d0ff 0%,#1f68dc 42%,#10429e 78%,#09225c 100%)!important;box-shadow:inset 0 1px 0 #d6eeff88,0 0 8px #1e68dc66!important}
${W}#hud .pb.ex i{background:linear-gradient(180deg,#b8f09c 0%,#46a84c 48%,#1e5c24 100%)!important;box-shadow:inset 0 1px 0 #e6ffd688,0 0 8px #48b85066!important}
${W}#hud .pb span,${W}#hud .pb .pexp{position:absolute!important;inset:0 0 0 12px!important;z-index:3!important;display:flex!important;align-items:center!important;justify-content:center!important;
  font:800 9.5px/1 var(--body),sans-serif!important;color:#fff8ea!important;letter-spacing:.04em!important;font-variant-numeric:tabular-nums!important;
  text-shadow:0 1px 2px #000,0 0 4px #000,0 0 2px #000!important;margin:0!important;text-align:center!important}
${W}#hud .pb .pexp{font-size:8.5px!important;color:#fff3d0!important;opacity:.92}
${W}#hud .yangline{grid-area:yang!important;margin:2px 0 0 22px!important;display:inline-flex!important;align-items:center!important;gap:6px!important;
  padding:2px 10px 2px 4px!important;height:22px!important;width:max-content!important;border-radius:11px!important;
  background:linear-gradient(180deg,#221a12e6,#0d0a07f2)!important;border:1px solid #8c6a3e!important;
  box-shadow:0 0 0 1px #000c,inset 0 1px 0 #ffe6a822,0 3px 9px #000b!important}
${W}#hud .yangline span{font-size:0!important;width:18px!important;height:18px!important;border-radius:50%!important;flex:0 0 18px!important;
  background:${UI10.yang} center/contain no-repeat!important;box-shadow:none!important;filter:drop-shadow(0 1px 2px #000c)!important}
${W}#hud .yangline span::before,${W}#hud .yangline span::after{display:none!important;content:none!important}
${W}#hud .yangline b{font:700 12.5px/1 'Cinzel',serif!important;color:#ffe694!important;letter-spacing:.04em!important;text-shadow:0 1px 2px #000!important}
${W}#hud .buffs{top:114px!important;left:22px!important;gap:6px!important}
${W}#hud .buffs .buff{width:32px!important;height:32px!important;border-radius:50%!important;overflow:hidden!important;border:1.5px solid #b88a4a!important;
  background:radial-gradient(circle,#261b12,#0c0907)!important;box-shadow:0 0 0 1px #000,0 4px 10px #000c!important}
${W}#hud .buffs .buff img{border-radius:50%!important}
${W}#hud .party{top:154px!important}
${W}#hud .mini{border-radius:50%!important;position:absolute!important;right:var(--sr,14px)!important;top:var(--st,12px)!important;width:auto!important;overflow:visible!important}
${W}#hud .mini::after{display:none!important;content:none!important}
${W}#hud .mini canvas#mini{border-radius:50%!important;box-shadow:0 0 0 2px #000,0 0 0 5px #b8874a,0 0 0 6px #000,0 0 0 10px #241911,0 0 0 11px #7c5f3d,0 0 0 12px #000,0 8px 24px #000d!important}
${W}#hud .mini .zone,${W}#hud .mini .clock{background:linear-gradient(180deg,#3d1a11,#1e0b06)!important;border:1px solid #967042!important;box-shadow:0 0 0 1px #000,inset 0 0 0 1px #000,inset 0 1px 0 #ffe9b81e,0 4px 10px #000c!important;color:#f3e1bc!important;font-family:var(--u10f)!important;border-radius:2px!important}
${W}#hud .tframe{background:linear-gradient(180deg,#1d1813,#100c09)!important;border:1px solid var(--u10b)!important;box-shadow:0 0 0 1px #000,inset 0 0 0 1px #000,inset 0 0 0 2px #3a2c1e!important;border-radius:3px!important}
${W}#hud .bar{border:1px solid #000!important;box-shadow:0 0 0 1px #5a4430,inset 0 1px 3px #000!important;border-radius:2px!important;background:#0a0807!important}
${W}#hud .chatf,${W}#hud .log{background:linear-gradient(180deg,#14100ccc,#0c0a08dd)!important;border:1px solid #4a3826!important;box-shadow:0 0 0 1px #000!important;border-radius:3px!important}
/* üst şerit: etkinlik, takvim, hazine, Portal, Market — site/pencere çerçevesi */
${W}#evRib,${W}#evCmp,${W}#evCalB,${W}#ptBtns button{position:relative;border-radius:2px!important;border:1px solid #826444!important;color:#f0dfb8!important;
  background:${UI10.noise},linear-gradient(180deg,#2e241c,#17120d 55%,#100c09)!important;box-shadow:0 0 0 1px #000,inset 0 0 0 1px #000,inset 0 0 0 2px #3a2c1e,inset 0 1px 0 #ffffff14,0 6px 16px #000a!important;
  font-family:var(--u10f)!important;letter-spacing:.06em;text-shadow:0 1px 0 #000!important;overflow:visible!important}
${W}#evRib::after,${W}#evCmp::after,${W}#evCalB::after,${W}#ptBtns button::after{content:""!important;position:absolute!important;inset:-7px!important;pointer-events:none!important;display:block!important;border:0!important;background:${UI10.tl} left top/24px 24px no-repeat,${UI10.tr} right top/24px 24px no-repeat,${UI10.bl} left bottom/16px 16px no-repeat,${UI10.br} right bottom/16px 16px no-repeat!important;filter:drop-shadow(0 1px 1px #000)}
${W}#evRib{position:fixed!important;left:398px!important;top:14px!important;transform:none!important;max-width:min(215px,18vw)!important;height:28px!important;padding:0 11px!important;gap:6px!important;font-size:11.5px!important;box-sizing:border-box!important}
${W}#evCmp{position:fixed!important;left:398px!important;top:50px!important;transform:none!important;max-width:min(215px,18vw)!important;height:28px!important;padding:0 11px!important;gap:6px!important;font-size:11.5px!important;box-sizing:border-box!important}
${W}#evCalB{position:fixed!important;left:358px!important;top:12px!important;display:inline-flex!important;align-items:center!important;justify-content:center!important}
${W}#evCal{left:358px!important;top:50px!important;transform:none!important}
${W}#hud .tracker{top:calc(var(--st,12px) + 252px)!important}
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
/* sohbet — taşma yapmayan modern bronz-altın çerçeveli sohbet kutusu */
${W}#hud .log{overflow:hidden!important;max-height:178px!important;-webkit-mask-image:none!important;mask-image:none!important;padding:28px 11px 9px!important;border:1px solid #8a6a42!important;border-radius:3px!important;
  background:${UI10.tl} left top/28px 28px no-repeat,${UI10.tr} right top/28px 28px no-repeat,${UI10.bl} left bottom/22px 22px no-repeat,${UI10.br} right bottom/22px 22px no-repeat,${UI10.noise},linear-gradient(180deg,#140f0bee,#090705f4)!important;
  box-shadow:0 0 0 1px #000,inset 0 0 0 1px #000,inset 0 0 0 2px #36281a,0 12px 28px #000c!important;backdrop-filter:blur(3px);justify-content:flex-end!important}
${W}#hud .log::before{content:"Sohbet";position:absolute;left:2px;right:2px;top:2px;height:22px;display:flex;align-items:center;justify-content:center;font:700 11.5px 'Cinzel Decorative','Cinzel',serif;letter-spacing:.14em;color:#f2ddba;
  background:linear-gradient(180deg,#2e2218,#16100b);border-bottom:1px solid #5c452c;box-shadow:inset 0 1px 0 #ffe9b81e;border-radius:1px 1px 0 0;pointer-events:none;text-shadow:0 1px 2px #000;z-index:2}
${W}#hud .log::after{display:none!important;content:none!important}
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
// alt çubuk: Tecrübe çubuğu title temizliği + sol/sağ modern pahlı bronz-altın uç çerçeve başlıkları + takvim simgesi
{const xp=document.querySelector('#hud .xpbar');if(xp)xp.removeAttribute('title');
  const di=document.querySelector('#hud .dock-in');if(di&&!di.querySelector('.dk-drg')){
    for(const s of ['L','R']){const d=document.createElement('div');d.className='dk-drg '+s;d.setAttribute('aria-hidden','true');di.appendChild(d);}}
  const calFix=()=>{const cb=document.getElementById('evCalB');if(cb&&!cb.dataset.gsvg){cb.dataset.gsvg=1;cb.innerHTML='<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="#f0d494" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="4.5" width="18" height="16" rx="2"/><path d="M3 9.5h18M8 2.5v4M16 2.5v4M8 14h2M14 14h2M8 17.5h2M14 17.5h2"/></svg>';}};
  calFix();setTimeout(calFix,800);setTimeout(calFix,2000);}
// portre madalyonuna tıklayınca Karakter (C) penceresi açılır/kapanır
{const pt=document.querySelector('#hud .portrait');if(pt){pt.title='Karakter (C)';pt.addEventListener('click',()=>{if(typeof togglePanel==='function')togglePanel('char');});}}
// pencere açıldığında küçült düğmesi ve başlık simgesi eklenir; NPC penceresi açılınca kalabalık yapmaması için diğer sol pencereler kapanır
{const LEFT=['char','skill','quest','smith','shop','npc'],RIGHT=['inv','social'];
  const op=openPanel;openPanel=function(id){
    if(!narrow()){
      if(['smith','shop','npc'].includes(id))LEFT.forEach(k=>{if(k!==id&&isOpen(k))closePanel(k);});
      else if(RIGHT.includes(id))RIGHT.forEach(k=>{if(k!==id&&isOpen(k))closePanel(k);});
    }
    const r=op.apply(this,arguments);setTimeout(()=>{ui10Min();try{if(typeof ic2Menu==='function')ic2Menu();}catch(e){}},0);return r;};}
