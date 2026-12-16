// ================= TM1 v10.23: Bozkurt tarzı arayüz teması =================
// Başlıklar Alegreya SC (oymalı, küçük büyük harf), metin Alegreya Sans; bronz-tunç çerçeveler, köşe perçinleri, koyu ahşap
// zemin, turkuaz vurgular. Oyun pencereleri, portal ve Nesne Market aynı dili konuşur. Çerçeve ve simgeler oyuna özgü,
// CSS ile çizilir (başka oyunun görselleri kullanılmaz); yalnızca yazı tipi ailesi ve renk dili benzetildi.
{const L='U+0000-00FF,U+0131,U+0152-0153,U+02BB-02BC,U+02C6,U+02DA,U+02DC,U+0304,U+0308,U+0329,U+2000-206F,U+20AC,U+2122,U+2191,U+2193,U+2212,U+2215,U+FEFF,U+FFFD',
  X='U+0100-02BA,U+02BD-02C5,U+02C7-02CC,U+02CE-02D7,U+02DD-02FF,U+0304,U+0308,U+0329,U+1D00-1DBF,U+1E00-1E9F,U+1EF2-1EFF,U+2020,U+20A0-20AB,U+20AD-20C0,U+2113,U+2C60-2C7F,U+A720-A7FF';
  const ff=w=>`@font-face{font-family:'Alegreya SC';font-weight:${w};font-display:swap;src:url(fonts/alegreya-sc-latin-${w}-normal.woff2) format('woff2');unicode-range:${L}}
@font-face{font-family:'Alegreya SC';font-weight:${w};font-display:swap;src:url(fonts/alegreya-sc-latin-ext-${w}-normal.woff2) format('woff2');unicode-range:${X}}`;
  const st=document.createElement('style');st.id='ui5';st.textContent=ff(500)+ff(700)+`
:root{--deri:rgba(27,19,14,.94);--kenar:#8a6a45;--bronz:#cfa865;--bronz-acik:#f3dca4;--bronz-koyu:#573c1e;--altin-yazi:#f3d28a;--firuze:#3cc0b0;--firuze-koyu:#1d7c73;--kizil:#c8423a;--kece:#f1e6cf;--soluk:#b7a68a;
  --disp:'Alegreya SC','Cinzel',Georgia,serif;--lab:'Alegreya SC','Alegreya Sans SC',serif;
  --perc:radial-gradient(circle at 50% 50%,#f6e2ae 0 1.2px,#b8904e 1.6px 3px,#3a2610 3.4px,transparent 4px);
  --ahsap:linear-gradient(180deg,#221810f5,#140d08f8),repeating-linear-gradient(90deg,#ffffff03 0 3px,transparent 3px 11px),repeating-linear-gradient(0deg,#00000014 0 1px,transparent 1px 5px)}
.panel,.modal .mbox,#ptModal .box,.nm-fr{background:var(--perc) 5px 5px/9px 9px no-repeat,var(--perc) calc(100% - 5px) 5px/9px 9px no-repeat,var(--perc) 5px calc(100% - 5px)/9px 9px no-repeat,var(--perc) calc(100% - 5px) calc(100% - 5px)/9px 9px no-repeat,var(--ahsap)!important;
  border:2px solid var(--kenar)!important;border-radius:6px!important;box-shadow:0 0 0 1px #0b0704,0 0 0 3px #3a2812,0 0 0 4px #b8904e66,inset 0 0 0 1px #f3dca422,inset 0 0 30px #000a,0 18px 40px #000c!important}
.panel::before,.panel::after,.nm-fr::before,.nm-fr::after,#portal .pcard::before,#portal .pcard::after{display:none!important}
.panel>header,.modal header{background:linear-gradient(180deg,#3b2a17,#1d140b 70%,#150e08)!important;border-bottom:1px solid var(--kenar)!important;box-shadow:inset 0 -1px 0 #f3dca41f,0 2px 6px #0008!important;justify-content:center!important;position:relative}
.panel>header>span:first-child,.panel>header h2,.panel>header .t,.modal header h2,.modal header h3{font-family:var(--disp)!important;color:var(--altin-yazi)!important;font-weight:700!important;letter-spacing:.06em!important;text-shadow:0 1px 0 #000,0 0 10px #f3d28a33!important;
  padding:0 34px;background:linear-gradient(90deg,transparent,var(--bronz) 0) left center/22px 1px no-repeat,linear-gradient(90deg,var(--bronz),transparent) right center/22px 1px no-repeat}
.panel>header .x,.panel>header button.x,.modal .x{position:absolute!important;right:8px;top:50%;transform:translateY(-50%);width:24px!important;height:24px!important;border-radius:50%!important;border:1px solid var(--bronz)!important;
  background:radial-gradient(circle at 40% 35%,#5a4026,#1a120a)!important;color:var(--altin-yazi)!important;box-shadow:0 0 0 1px #000,inset 0 1px 0 #ffffff22!important}
.btn,button.btn{font-family:var(--lab)!important;border:1px solid #0b0704!important;border-radius:4px!important;background:linear-gradient(180deg,#4a3720,#2a1d10 55%,#1d140b)!important;color:var(--kece)!important;
  box-shadow:inset 0 1px 0 #f3dca433,0 0 0 1px var(--kenar),0 3px 8px #0009!important;text-shadow:0 1px 0 #000}
.btn:hover{filter:brightness(1.18)}.btn.pri{background:linear-gradient(180deg,#2bb3a4,#1d7c73 55%,#135650)!important;color:#fff!important;box-shadow:inset 0 1px 0 #ffffff55,0 0 0 1px #6fe0d2aa,0 3px 8px #0009!important}
.btn.danger{background:linear-gradient(180deg,#d8544a,#9a2a22 55%,#6a1a14)!important;color:#fff!important}
.panel .tabs button{font-family:var(--lab)!important;border-radius:4px 4px 0 0!important;border:1px solid #3a2812!important;background:linear-gradient(180deg,#2a1e12,#171009)!important;color:var(--soluk)!important}
.panel .tabs button.on{background:linear-gradient(180deg,#1f8a80,#145c55)!important;color:#fff!important;border-color:var(--firuze)!important;box-shadow:inset 0 1px 0 #ffffff44,0 0 10px #3cc0b055!important}
.panel ::-webkit-scrollbar,#portal ::-webkit-scrollbar{width:9px}.panel ::-webkit-scrollbar-thumb,#portal ::-webkit-scrollbar-thumb{background:linear-gradient(90deg,#8a6a45,#573c1e);border-radius:5px;border:1px solid #0b0704}
.panel ::-webkit-scrollbar-track,#portal ::-webkit-scrollbar-track{background:#0b0704}
#tip,#hvTip{border:1px solid var(--kenar)!important;box-shadow:0 0 0 1px #000,0 0 0 3px #2a1d10,0 10px 24px #000c!important;background:linear-gradient(180deg,#201710f7,#120c07f9)!important;border-radius:5px!important}
/* ---- portal üst çubuğu */
#portal{background:radial-gradient(ellipse at 50% 0,#2a1e12,#0b0806 62%)!important}
#portal .pt-top{border-bottom:2px solid var(--kenar)!important;box-shadow:0 1px 0 #000,0 3px 0 #3a2812,0 8px 24px #000a!important;background:linear-gradient(180deg,#2a1d10,#120c07)!important}
#portal nav button{font-family:var(--lab)!important;font-size:15px!important;color:var(--soluk)!important}
#portal nav button.on{color:var(--altin-yazi)!important;background:linear-gradient(180deg,#cfa86533,#cfa86508)!important;box-shadow:inset 0 0 0 1px #cfa86588,inset 0 -2px 0 var(--altin-yazi)!important;border-radius:4px!important}
#portal h2,#portal h3,#portal .pt-logo{font-family:var(--disp)!important}
#portal .pcard{background:var(--ahsap)!important;border:1px solid var(--kenar)!important;border-radius:5px!important;box-shadow:0 0 0 1px #000,0 0 0 3px #2a1d10,0 8px 20px #000a!important}
/* ---- Nesne Market */
.nm-win{border-radius:6px;padding:0 14px 14px}
.nm-tb{display:flex;align-items:center;justify-content:center;gap:14px;height:46px;margin:0 -14px 12px;border-bottom:1px solid var(--kenar);background:linear-gradient(180deg,#3b2a17,#1d140b);box-shadow:inset 0 -1px 0 #f3dca41f}
.nm-tb b{font:700 22px var(--disp);color:var(--altin-yazi);letter-spacing:.08em;text-shadow:0 1px 0 #000,0 0 12px #f3d28a33}
.nm-orn{width:90px;height:10px;background:radial-gradient(circle,var(--bronz) 0 2.5px,transparent 3px) right center/10px 10px no-repeat,linear-gradient(90deg,transparent,var(--bronz)) left center/80px 1px no-repeat}.nm-orn.r{transform:scaleX(-1)}
.nm-top{display:flex;align-items:center;gap:8px;padding:10px 12px;border-radius:5px;margin-bottom:12px;flex-wrap:wrap;background:linear-gradient(180deg,#14403c,#0c2826);border:1px solid #2a7c73;box-shadow:inset 0 1px 0 #6fe0d233,inset 0 0 20px #0008}
.nm-bal{display:flex;align-items:center;gap:8px;margin-right:8px;padding-right:12px;border-right:1px solid #2a7c73}.nm-bal b{display:block;font:800 18px var(--body);color:#fff}.nm-bal small{color:#9fd8cf;font-size:11px}
.nm-coin{display:inline-grid;place-items:center;width:20px;height:20px;border-radius:50%;font:800 8.5px system-ui;font-style:normal;color:#3a2208;background:radial-gradient(circle at 35% 30%,#fff4b8,#e0a83a 55%,#7a4a12);box-shadow:0 0 6px #e0a83a88;vertical-align:middle}
.nm-coin.big{width:30px!important;height:30px!important;font-size:11px!important;flex:none}
.nm-tab{border:1px solid #000;border-radius:5px;padding:8px 16px;font:700 14px var(--lab);color:#fff;cursor:pointer;text-shadow:0 1px 2px #000;
  background:linear-gradient(180deg,color-mix(in srgb,var(--tc) 70%,#fff),var(--tc) 40%,color-mix(in srgb,var(--tc) 55%,#000));box-shadow:inset 0 1px 0 #ffffff55,0 0 0 1px #00000066,0 3px 8px #0008;opacity:.88}
.nm-tab:hover,.nm-tab.on{opacity:1;filter:brightness(1.12)}.nm-tab.on{box-shadow:inset 0 1px 0 #ffffff77,0 0 0 2px var(--altin-yazi),0 0 14px color-mix(in srgb,var(--tc) 70%,transparent)}
.nm-s{margin-left:auto;display:flex;align-items:center;gap:8px;background:#06110fcc;border:1px solid var(--kenar);border-radius:4px;padding:0 10px;box-shadow:inset 0 2px 6px #000}
.nm-s input{background:none;border:0;outline:0;color:var(--kece);font:14px var(--body);width:230px;padding:8px 0}.nm-s span{color:var(--bronz);font-size:18px}
.nm{display:grid;grid-template-columns:210px 1fr;gap:14px;align-items:start}
.nm-side{display:flex;flex-direction:column;gap:3px;padding:8px;border:1px solid #3a2812;border-radius:5px;background:#0b0704aa;position:sticky;top:0}
.nm-gh{font:700 12px var(--lab);letter-spacing:.12em;color:var(--soluk);padding:10px 4px 3px;border-bottom:1px solid #3a2812;margin-bottom:2px}
.nm-side button{display:flex;align-items:center;gap:9px;padding:5px 8px;border-radius:4px;border:1px solid #3a2812;background:linear-gradient(180deg,#22180ff0,#150e08f0);color:var(--kece);font:600 14px var(--body);cursor:pointer;text-align:left}
.nm-side button img{width:30px;height:30px;border-radius:4px;border:1px solid var(--kenar);background:#000;box-shadow:inset 0 0 6px #000}
.nm-side button span{flex:1}.nm-side button em{font:700 11px var(--body);font-style:normal;color:var(--kece);background:#000a;border:1px solid #573c1e;border-radius:9px;padding:0 7px}
.nm-side button:hover{border-color:var(--kenar);filter:brightness(1.15)}.nm-side button.on{border-color:var(--firuze);box-shadow:inset 0 0 0 1px #3cc0b066,0 0 10px #3cc0b044;background:linear-gradient(180deg,#145c55,#0c3a36)}
.nm-ban{position:relative;display:grid;grid-template-columns:1fr 280px;gap:14px;padding:18px 20px;border-radius:6px;margin-bottom:12px;min-height:250px;overflow:hidden;
  background:radial-gradient(ellipse at 78% 50%,color-mix(in srgb,var(--cc) 30%,transparent),transparent 60%),var(--ahsap)!important}
.nm-ban-k{font:700 13px var(--lab);letter-spacing:.14em;color:var(--soluk)}.nm-ban-k em{font-style:normal;margin-left:8px;font-size:11px;color:#fff;background:var(--kizil);border-radius:9px;padding:1px 8px;letter-spacing:.06em}
.nm-ban h3{margin:6px 0 12px!important;font:700 36px var(--disp)!important;color:var(--altin-yazi)!important;text-shadow:0 2px 0 #000,0 0 18px #f3d28a44}
.nm-ban-p{display:flex;align-items:center;gap:8px;font:800 24px var(--body);color:#fff;margin:12px 0}
.nm-ban-art{border:2px solid var(--kenar);border-radius:6px;overflow:hidden;box-shadow:0 0 0 1px #000,0 0 24px color-mix(in srgb,var(--cc) 40%,transparent);background:#0b0806;align-self:center;aspect-ratio:1}
.nm-ban-art img{width:100%;height:100%;object-fit:cover;transform:scale(1.25)}
.nm-dots{position:absolute;right:20px;bottom:10px;display:flex;gap:6px}.nm-dots i{width:9px;height:9px;border-radius:50%;background:#3a2812;border:1px solid var(--kenar);cursor:pointer}.nm-dots i.on{background:var(--altin-yazi);box-shadow:0 0 6px var(--altin-yazi)}
.nm-vh{display:flex;align-items:center;gap:10px;font:700 19px var(--disp);color:var(--altin-yazi);margin:6px 0 10px}.nm-star{color:var(--firuze);font-size:16px}.nm-vl{flex:1;height:1px;background:linear-gradient(90deg,var(--kenar),transparent)}
.nm-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(190px,1fr));gap:12px}
.nm-card{position:relative;display:flex;flex-direction:column;align-items:center;text-align:center;gap:5px;padding:12px 10px 10px;border-radius:5px;background:var(--ahsap);border:1px solid #573c1e;
  box-shadow:0 0 0 1px #000,0 6px 16px #000a,inset 0 0 20px #0009;overflow:hidden;transition:transform .15s,box-shadow .15s}
.nm-card:hover{transform:translateY(-2px);border-color:var(--kenar);box-shadow:0 0 0 1px #000,0 0 16px color-mix(in srgb,var(--cc) 35%,transparent),0 10px 22px #000c}
.nm-rib{position:absolute;left:-30px;top:14px;width:110px;transform:rotate(-45deg);background:var(--rc);text-align:center;box-shadow:0 2px 6px #0009;z-index:2;border-top:1px solid #ffffff55;border-bottom:1px solid #0006}
.nm-rib b{font:800 10px var(--body);color:#fff;letter-spacing:.1em;line-height:18px}
.nm-pic{width:128px;height:128px;border-radius:5px;overflow:hidden;border:2px solid var(--kenar);box-shadow:0 0 0 1px #000,inset 0 0 14px #000,0 0 12px color-mix(in srgb,var(--cc) 28%,transparent);background:#0b0806}
.nm-pic img{width:100%;height:100%;object-fit:cover;display:block;transform:scale(1.3);transition:transform .3s}.nm-card:hover .nm-pic img{transform:scale(1.42)}
.nm-n{font:700 16px var(--lab);color:var(--cc);text-shadow:0 1px 3px #000;margin-top:4px}
.nm-pr{display:flex;align-items:center;gap:6px;font:800 16px var(--body);color:#fff}.nm-pr small{font:600 12px var(--body);color:var(--soluk)}
.nm-chips{display:flex;gap:4px;flex-wrap:wrap;justify-content:center}.nm-chip{position:relative;width:34px;height:34px;border:1px solid var(--kenar);border-radius:4px;background:#000;box-shadow:inset 0 0 6px #000}
.nm-chip img{width:100%;height:100%}.nm-chip small{position:absolute;left:0;right:0;bottom:-1px;font:800 9px var(--body);color:#fff;text-shadow:0 1px 2px #000}
.nm-chips.big .nm-chip{width:46px;height:46px}.nm-chips.big{justify-content:flex-start}
.nm-d{color:var(--soluk);font-size:12.5px;line-height:1.35;flex:1}
.nm-buy{display:flex;align-items:center;gap:6px;justify-content:center;margin-top:4px}
.nm-q{display:flex;align-items:center;border:1px solid var(--kenar);border-radius:4px;overflow:hidden;background:#000a}.nm-q button{width:24px;height:28px;border:0;background:linear-gradient(180deg,#3a2a18,#1a120a);color:var(--altin-yazi);font:700 15px system-ui;cursor:pointer}
.nm-q span{min-width:24px;text-align:center;font:700 13px var(--body);color:#fff}
.nm-btn{border:1px solid #000;border-radius:4px;padding:6px 13px;font:700 13.5px var(--lab);color:#fff;cursor:pointer;background:linear-gradient(180deg,#2bb3a4,#1d7c73 55%,#135650);box-shadow:inset 0 1px 0 #ffffff55,0 0 0 1px #6fe0d277,0 3px 8px #0009;text-shadow:0 1px 1px #000}
.nm-btn.red{background:linear-gradient(180deg,#d8544a,#9a2a22 55%,#6a1a14);box-shadow:inset 0 1px 0 #ffffff55,0 0 0 1px #ff8a7a77,0 3px 8px #0009;padding:9px 22px;font-size:15px}
.nm-btn:hover{filter:brightness(1.12)}.nm-btn:disabled{filter:grayscale(.8) brightness(.6);cursor:not-allowed}
.nm-note{margin-top:14px;padding:10px 14px;border:1px solid #3a2812;border-radius:4px;background:#00000066;color:var(--soluk);font-size:12.5px}
.nm-empty{padding:40px;text-align:center;color:var(--soluk)}
@media (max-width:900px){.nm{grid-template-columns:1fr}.nm-side{position:static;flex-direction:row;flex-wrap:wrap}.nm-gh{display:none}.nm-ban{grid-template-columns:1fr}.nm-ban-art{display:none}.nm-s{margin-left:0;width:100%}.nm-s input{width:100%}}`;
  document.head.appendChild(st);}
