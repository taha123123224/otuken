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
/* ---- portal üst çubuğu ve genel görünüm (v10.57 AAA dövme bronz/altın tema) */
#portal{background:radial-gradient(1200px 620px at 50% -10%,#382412 0%,#120c08 48%,#080605 100%)!important}
#portal .pt-top{height:68px!important;border-bottom:2px solid var(--kenar)!important;box-shadow:0 1px 0 #000,0 3px 0 #3a2812,0 10px 30px #000c!important;background:linear-gradient(180deg,#291c10f5,#130c07f8)!important}
#portal nav button{font-family:var(--lab)!important;font-size:14.5px!important;letter-spacing:.08em!important;color:var(--soluk)!important;border-radius:6px!important;padding:9px 15px!important;transition:all .16s}
#portal nav button:hover{color:#fff3d2!important;background:#cfa86518!important}
#portal nav button.on{color:#ffe49a!important;background:linear-gradient(180deg,#cfa86538,#cfa8650c)!important;box-shadow:inset 0 0 0 1px #cfa86599,0 0 14px #cfa86526!important}
#portal nav button.on::after{display:none!important}
#portal .pt-tl{background:linear-gradient(180deg,#2a1e10,#140d07)!important;border:1px solid #d8b26a77!important;box-shadow:inset 0 1px 0 #fff2c022,0 4px 12px #0009;padding:6px 14px 6px 8px!important}
#portal .pt-x{border-radius:8px!important;border:1px solid var(--kenar)!important;background:linear-gradient(180deg,#3a2614,#1a1008)!important;color:#ffe29a!important}
#portal .pt-x:hover{filter:brightness(1.2)}
#portal h2,#portal h3,#portal .pt-logo{font-family:var(--disp)!important}
#portal .pcard{background:var(--ahsap)!important;border:1px solid var(--kenar)!important;border-radius:8px!important;box-shadow:0 0 0 1px #000,inset 0 1px 0 #f3dca418,0 10px 26px #000a!important}
#portal .pt-hd{display:flex;align-items:flex-end;justify-content:space-between;gap:16px;flex-wrap:wrap;margin:4px 0 18px;padding-bottom:14px;border-bottom:1px solid #cfa86533}
#portal .pt-hd h2{margin:0!important;font-size:30px!important;background:linear-gradient(180deg,#fff4d2,#e4b85e 65%,#9e6f28);-webkit-background-clip:text;background-clip:text;color:transparent;filter:drop-shadow(0 2px 6px #000)}
#portal .pt-hd-st{display:flex;gap:10px}#portal .pt-hd-st span{padding:6px 13px;border-radius:8px;background:#120c08;border:1px solid #cfa86544;color:#cbb88c;font:600 13px var(--body)}#portal .pt-hd-st b{color:#ffe29a;margin-right:4px}
/* ---- Ana Sayfa */
#portal .phero{border-bottom:2px solid #cfa86555!important;box-shadow:inset 0 -30px 60px #080605,0 14px 36px #000b}
#portal .ph-pill{display:inline-flex;align-items:center;gap:8px;padding:5px 12px;border-radius:20px;background:#140e09cc;border:1px solid #cfa86555;margin-bottom:14px;font:700 11.5px var(--lab);letter-spacing:.1em;color:#f3dca4}
#portal .ph-pill i{width:8px;height:8px;border-radius:50%;background:#5ad07a;box-shadow:0 0 10px #5ad07a}
#portal .ph-pill span{color:#9a8c70;border-left:1px solid #cfa86533;padding-left:8px}
#portal .ph-acts{display:flex;gap:10px;flex-wrap:wrap}
#portal .strip{border-block:1px solid #cfa86544!important;background:#cfa86522!important;margin-bottom:28px!important;box-shadow:0 12px 26px #0009}
#portal .st-it{background:linear-gradient(180deg,#1a120b,#0f0a07)!important;padding:18px 22px!important;display:flex;align-items:center;gap:14px}
#portal .st-ic{width:42px;height:42px;border-radius:10px;display:grid;place-items:center;font-size:18px;color:#ffe29a;background:radial-gradient(circle at 35% 30%,#382716,#120c07);border:1px solid #cfa86555;box-shadow:inset 0 1px 0 #fff2c022}
#portal .st-ic.live i{width:13px;height:13px;border-radius:50%;background:#5ad07a;box-shadow:0 0 12px #5ad07a}
#portal .sh-s{color:var(--firuze);margin-right:6px}
#portal .nw.go{cursor:pointer}#portal .nw{border:1px solid #cfa86544!important;min-height:230px!important}
#portal .nw .img img{width:42%!important;max-width:170px!important;filter:drop-shadow(0 12px 24px #000)!important;transition:transform .25s}
#portal .nw:hover .img img{transform:scale(1.07)}
#portal .cl{padding:20px 16px 18px!important;min-height:255px!important;align-items:center;text-align:center;justify-content:flex-start!important;gap:12px;border:1px solid #cfa86544!important;transition:transform .2s,border-color .2s}
#portal .cl:hover{transform:translateY(-4px);border-color:#ffe29a99!important}
#portal .cl-ring{position:relative;width:116px;height:116px;border-radius:50%;padding:4px;background:conic-gradient(from 0deg,#ffe49a,#8a5418,#ffe49a,#5a3210,#ffe49a);box-shadow:0 0 28px color-mix(in srgb,var(--cc) 65%,transparent),0 10px 20px #000c}
#portal .cl-ring img{position:static!important;transform:none!important;width:100%!important;height:100%!important;border-radius:50%;object-fit:cover;box-shadow:none!important;border:2px solid #120c07}
#portal .cl-bd{display:flex;flex-direction:column;align-items:center;gap:6px}
#portal .cl-role{font:600 12px var(--body);color:#d8c49a;opacity:.9}
#portal .cl-sks{display:flex;flex-wrap:wrap;gap:4px;justify-content:center;margin-top:2px}
#portal .cl-sks span{font:600 11px var(--body);padding:2px 8px;border-radius:10px;background:#0a0705bb;border:1px solid #cfa86538;color:#e8dcc0}
/* ---- Sıralama */
#portal .pseg{gap:8px!important;margin:0 0 20px!important}
#portal .pseg button{display:inline-flex;align-items:center;gap:7px;padding:7px 14px!important;border-radius:8px!important;border:1px solid #cfa86544!important;background:linear-gradient(180deg,#20160e,#120c08)!important;font:700 13.5px var(--lab)!important}
#portal .pseg button em{font-style:normal;font:700 11px var(--body);padding:1px 7px;border-radius:10px;background:#0009;color:#cbb88c}
#portal .pseg button.on{border-color:#ffe29a!important;background:linear-gradient(180deg,#3d2b16,#1e140a)!important;color:#ffe49a!important;box-shadow:0 0 16px #e8c06333}
#portal .pseg button.on em{background:#e8c06333;color:#ffe49a}
#portal .pod{display:grid;grid-template-columns:1fr 1.18fr 1fr;gap:16px;align-items:end;margin:6px 0 22px}
#portal .pd{position:relative;border-radius:12px!important;padding:20px 16px 18px!important;text-align:center;border:1px solid #cfa86555!important;background:radial-gradient(100% 70% at 50% 0%,color-mix(in srgb,var(--pc,#e8c063) 26%,transparent),transparent 70%),var(--ahsap)!important;box-shadow:0 16px 34px #000b,inset 0 1px 0 #fff2c022}
#portal .pd.p1{padding-top:28px!important;border-color:#ffe29abb!important;box-shadow:0 0 42px #e8c06330,0 20px 40px #000c,inset 0 1px 0 #fff8d044}
#portal .pd-cr{font-size:20px;line-height:1;margin-bottom:6px;color:#ffe29a;filter:drop-shadow(0 0 8px #e8c063aa)}
#portal .pd-av{position:relative;width:78px;height:78px;margin:0 auto 10px}
#portal .pd-av img{width:78px;height:78px;border-radius:50%;object-fit:cover;border:2px solid var(--pc,#e8c063);box-shadow:0 0 20px color-mix(in srgb,var(--pc,#e8c063) 45%,transparent)}
#portal .pd-av .md{position:absolute!important;right:-6px;bottom:-4px;width:30px!important;height:30px!important;margin:0!important;font-size:14px!important;border:2px solid #120c08;color:#1a1004;box-shadow:0 3px 8px #000}
#portal .pd .md{color:#1a1004;box-shadow:0 4px 12px #0008}
#portal .pd-meta{display:flex;gap:6px;justify-content:center;align-items:center;flex-wrap:wrap;margin:6px 0 8px}
#portal .pd .lv{font:800 26px var(--body)!important;color:#ffe49a;text-shadow:0 2px 8px #000}
#portal .rk-wrap{padding:6px 10px!important;overflow-x:auto}
#portal .rk-tbl th{color:#b7a68a!important;font:700 12px var(--lab)!important;letter-spacing:.1em;padding:11px 12px!important;border-bottom:1px solid #cfa86544!important}
#portal .rk-tbl td{padding:11px 12px!important;border-bottom:1px solid #ffffff0c!important;font-size:14.5px}
#portal .rk-tbl tr:hover td{background:#cfa8650c}
#portal .rk-tbl tr.me td{background:linear-gradient(90deg,#cfa86526,#cfa86508)!important}
#portal .rk-cls{display:inline-flex;align-items:center;gap:5px;padding:2px 9px;border-radius:10px;font:700 12px var(--body);color:var(--cc);background:color-mix(in srgb,var(--cc) 14%,#0a0705);border:1px solid color-mix(in srgb,var(--cc) 42%,transparent)}
#portal .rk-cl{font:700 13px var(--body)}
#portal .rk-lv{display:inline-block;padding:2px 10px;border-radius:8px;background:#1a120a;border:1px solid #cfa86555;color:#ffe49a;font:800 14px var(--body)}
#portal .rk-me{font:800 10px var(--lab);padding:2px 6px;border-radius:6px;background:#e8c063;color:#1a1004;margin-left:6px;vertical-align:1px}
/* ---- Etkinlikler */
#portal .ev-hero{display:flex;align-items:center;gap:18px;padding:20px 24px;border-radius:12px;margin-bottom:22px;border:1px solid color-mix(in srgb,var(--ec,#e8c063) 65%,#573c1e);background:radial-gradient(90% 120% at 15% 50%,color-mix(in srgb,var(--ec,#e8c063) 26%,transparent),transparent 65%),var(--ahsap);box-shadow:0 16px 34px #000b,0 0 28px color-mix(in srgb,var(--ec,#e8c063) 20%,transparent)}
#portal .ev-hero.live{border-color:var(--ec,#5ad07a)}
#portal .ev-h-ic{width:64px;height:64px;flex:none;border-radius:14px;display:grid;place-items:center;font-size:30px;color:var(--ec);background:#0c0806cc;border:2px solid var(--ec);box-shadow:0 0 22px color-mix(in srgb,var(--ec) 40%,transparent)}
#portal .ev-h-bd{flex:1}#portal .ev-h-bd h3{margin:6px 0 4px!important;font-size:24px!important;color:#fff4d2!important}#portal .ev-h-bd p{margin:0;color:#d8c8a8;font-size:14.5px}
#portal .ev-badge{display:inline-block;font:800 11px var(--lab);letter-spacing:.12em;padding:3px 10px;border-radius:12px;background:#cfa86522;border:1px solid #cfa86566;color:#ffe29a}
#portal .ev-badge.live{background:#5ad07a24;border-color:#5ad07a99;color:#9effb8}
#portal .ev-h-tm{text-align:center;padding:10px 18px;border-radius:10px;background:#0a0705cc;border:1px solid #cfa86544}#portal .ev-h-tm b{display:block;font:800 22px var(--body);color:#ffe29a}#portal .ev-h-tm span{font:700 10.5px var(--lab);letter-spacing:.12em;color:#9a8c70}
#portal .ev-day{display:flex;align-items:center;gap:10px;margin:22px 0 10px;font:700 17px var(--disp);color:#ffe29a;text-transform:capitalize}#portal .ev-day span{color:var(--firuze)}#portal .ev-day i{flex:1;height:1px;background:linear-gradient(90deg,#cfa86555,transparent)}
#portal .ev-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(340px,1fr));gap:10px}
#portal .pev{border-left:3px solid var(--ec,#cfa865)!important;padding:13px 15px!important}#portal .pev .t{width:62px!important;text-align:center}#portal .pev .t small{display:block;font:600 10.5px var(--body);color:#9a8c70}
#portal .ev-nowtag{font:800 10px var(--lab);padding:1px 7px;border-radius:8px;background:#5ad07a;color:#0a1c0e;margin-left:6px;vertical-align:1px}
/* ---- TL Yükle */
#portal .tl-hero{display:flex;align-items:center;justify-content:space-between;gap:20px;flex-wrap:wrap;padding:22px 24px;border-radius:12px;margin-bottom:22px;border:1px solid #cfa86566;background:radial-gradient(80% 130% at 85% 50%,#e8c06326,transparent 60%),var(--ahsap);box-shadow:0 16px 34px #000b}
#portal .tl-k{display:inline-block;font:800 11px var(--lab);letter-spacing:.16em;color:#ffe29a;margin-bottom:4px}
#portal .tl-hero h2{margin:0 0 6px!important;font-size:30px!important}
#portal .tl-hero p{margin:0;max-width:560px}
#portal .tl-bal-box{display:flex;align-items:center;gap:14px;padding:14px 18px;border-radius:12px;background:#0b0806dd;border:1px solid #cfa86566;box-shadow:inset 0 1px 0 #fff2c022}
#portal .tl-bal-box small{display:block;font:700 10.5px var(--lab);letter-spacing:.12em;color:#9a8c70}#portal .tl-bal-box b{font:800 24px var(--body);color:#ffe49a}
#portal .tl-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(270px,1fr));gap:16px}
#portal .tl-card{position:relative;display:flex;flex-direction:column;align-items:center;text-align:center;padding:24px 18px 18px!important;overflow:hidden;border:1px solid color-mix(in srgb,var(--tc,#cfa865) 50%,#3a2812)!important;background:radial-gradient(100% 65% at 50% 0%,color-mix(in srgb,var(--tc,#cfa865) 26%,transparent),transparent 65%),var(--ahsap)!important;transition:transform .18s,box-shadow .18s}
#portal .tl-card:hover{transform:translateY(-4px);box-shadow:0 0 28px color-mix(in srgb,var(--tc) 34%,transparent),0 18px 34px #000c!important}
#portal .tl-card.best{border-color:#ff7a55aa!important}#portal .tl-card.king{border-color:#ffe478cc!important;box-shadow:0 0 32px #ffe47824,0 16px 30px #000c!important}
#portal .tl-rib{position:absolute;top:12px;right:12px;font:800 10px var(--lab);letter-spacing:.08em;padding:3px 9px;border-radius:10px;background:var(--tc);color:#120a04;box-shadow:0 3px 10px #0009}
#portal .tl-art{width:86px;height:86px;border-radius:50%;display:grid;place-items:center;margin-bottom:10px;background:radial-gradient(circle,color-mix(in srgb,var(--tc) 36%,#1c130c),#0b0805 72%);border:2px solid color-mix(in srgb,var(--tc) 70%,#573c1e);box-shadow:0 0 24px color-mix(in srgb,var(--tc) 38%,transparent)}
#portal .tl-art img{width:64px;height:64px;filter:drop-shadow(0 6px 10px #000)}
#portal .tl-nm{font:700 16px var(--disp);color:#fff2d0;letter-spacing:.04em}
#portal .tl-val{display:flex;align-items:baseline;justify-content:center;gap:6px;margin:8px 0 4px}#portal .tl-val b{font:800 32px var(--body);color:#ffe49a;line-height:1}#portal .tl-val span{font:700 14px var(--lab);color:#cbb88c}
#portal .tl-bon{min-height:24px;font:700 12.5px var(--body);color:#7ef09a;margin-bottom:10px}
#portal .tl-pr{font:800 18px var(--body);color:#f3e6cc;margin-bottom:12px}
#portal .tl-btn{width:100%;justify-content:center;padding:10px 16px!important;font-size:14.5px!important}
#portal .tl-safe{display:flex;gap:14px;align-items:flex-start;margin-top:22px;padding:16px 20px;border-radius:10px;background:linear-gradient(180deg,#1a140e,#100b08);border:1px solid #cfa86544;color:#d6c6a4;font-size:13.5px}
#portal .tl-safe span{font-size:26px;line-height:1}#portal .tl-safe b{color:#ffe29a;display:block;margin-bottom:3px;font:700 15px var(--disp)}#portal .tl-safe p{margin:0}
/* ---- Nesne Market (AAA dövme bronz/altın vitrin) */
.nm-win{border-radius:10px!important;padding:0 16px 16px!important}
.nm-tb{display:flex;align-items:center;justify-content:center;gap:14px;height:52px;margin:0 -16px 14px;border-bottom:1px solid var(--kenar);background:linear-gradient(180deg,#3d2b18,#1c130b);box-shadow:inset 0 -1px 0 #f3dca422,0 6px 18px #0008}
.nm-tb b{font:700 23px var(--disp);letter-spacing:.12em;background:linear-gradient(180deg,#fff4d2,#e4b85e 65%,#9e6f28);-webkit-background-clip:text;background-clip:text;color:transparent;filter:drop-shadow(0 2px 4px #000)}
.nm-orn{width:110px;height:10px;background:radial-gradient(circle,var(--bronz) 0 2.5px,transparent 3px) right center/10px 10px no-repeat,linear-gradient(90deg,transparent,var(--bronz)) left center/100px 1px no-repeat}.nm-orn.r{transform:scaleX(-1)}
.nm-top{display:flex;align-items:center;gap:8px;padding:11px 14px;border-radius:8px;margin-bottom:14px;flex-wrap:wrap;background:linear-gradient(180deg,#24190f,#120c08);border:1px solid #cfa86555;box-shadow:inset 0 1px 0 #fff2c022,0 6px 16px #0009}
.nm-bal{display:flex;align-items:center;gap:9px;margin-right:8px;padding-right:14px;border-right:1px solid #cfa86538}.nm-bal b{display:block;font:800 18px var(--body);color:#ffe49a}.nm-bal small{color:#a89676;font-size:11px}
.nm-coin{display:inline-grid!important;place-items:center;width:20px!important;height:20px!important;min-width:20px!important;max-width:20px!important;padding:0!important;border-radius:50%!important;font:800 8.5px system-ui;font-style:normal;color:#3a2208;background:radial-gradient(circle at 35% 30%,#fff6c4,#e0a83a 55%,#7a4a12);box-shadow:0 0 8px #e0a83a99;vertical-align:middle;flex:none!important}
.nm-coin.big{width:34px!important;height:34px!important;min-width:34px!important;max-width:34px!important;font-size:11.5px!important;flex:none!important}
.nm-tab{border:1px solid #000;border-radius:6px;padding:8px 15px;font:700 13.5px var(--lab);letter-spacing:.04em;color:#fff;cursor:pointer;text-shadow:0 1px 2px #000;
  background:linear-gradient(180deg,color-mix(in srgb,var(--tc) 72%,#fff),var(--tc) 42%,color-mix(in srgb,var(--tc) 52%,#000));box-shadow:inset 0 1px 0 #ffffff55,0 0 0 1px #00000066,0 3px 8px #0008;opacity:.9;transition:all .15s}
.nm-tab:hover,.nm-tab.on{opacity:1;filter:brightness(1.14);transform:translateY(-1px)}.nm-tab.on{box-shadow:inset 0 1px 0 #ffffff77,0 0 0 2px var(--altin-yazi),0 0 16px color-mix(in srgb,var(--tc) 70%,transparent)}
.nm-s{margin-left:auto;display:flex;align-items:center;gap:8px;background:#0a0705dd;border:1px solid #cfa86555;border-radius:6px;padding:0 12px;box-shadow:inset 0 2px 6px #000}
.nm-s input{background:transparent!important;border:0!important;outline:0!important;box-shadow:none!important;color:var(--kece);font:14px var(--body);width:230px;padding:8px 0!important}.nm-s span{color:var(--bronz);font-size:18px}
.nm{display:grid;grid-template-columns:224px 1fr;gap:16px;align-items:start}
.nm-side{display:flex;flex-direction:column;gap:4px;padding:10px;border:1px solid #573c1e;border-radius:8px;background:linear-gradient(180deg,#160f0a,#0c0806);position:sticky;top:0;box-shadow:inset 0 0 20px #000a}
.nm-gh{font:700 11.5px var(--lab);letter-spacing:.14em;color:#9a8a6c;padding:10px 4px 4px;border-bottom:1px solid #3a2812;margin-bottom:2px}
.nm-side button{display:flex;align-items:center;gap:10px;padding:6px 9px;border-radius:6px;border:1px solid #3a2812;background:linear-gradient(180deg,#23180ff0,#150e08f0);color:var(--kece);font:600 14px var(--body);cursor:pointer;text-align:left;transition:all .14s}
.nm-side button img{width:32px;height:32px;border-radius:6px;border:1px solid #8a6a45;background:#090604;box-shadow:inset 0 0 6px #000}
.nm-side button span{flex:1}.nm-side button em{font:700 11px var(--body);font-style:normal;color:#e8d8b4;background:#000b;border:1px solid #6a4c28;border-radius:10px;padding:1px 7px}
.nm-side button:hover{border-color:#cfa865;filter:brightness(1.14)}.nm-side button.on{border-color:#ffe29a;box-shadow:inset 0 0 0 1px #ffe29a55,0 0 14px color-mix(in srgb,var(--cc,#e8c063) 38%,transparent);background:linear-gradient(90deg,color-mix(in srgb,var(--cc,#e8c063) 28%,#24180c),#171009);color:#fff5d6}
.nm-ban{position:relative;display:grid;grid-template-columns:1fr 310px;gap:18px;padding:22px 24px;border-radius:10px!important;margin-bottom:16px;min-height:260px;overflow:hidden;
  background:radial-gradient(ellipse at 76% 50%,color-mix(in srgb,var(--cc) 34%,transparent),transparent 62%),var(--ahsap)!important}
.nm-ban-k{font:700 12.5px var(--lab);letter-spacing:.14em;color:#cbb88c}.nm-ban-k em{font-style:normal;margin-left:8px;font-size:10.5px;color:#fff;background:var(--kizil);border-radius:10px;padding:2px 9px;letter-spacing:.06em}
.nm-ban h3{margin:6px 0 8px!important;font:700 32px/1.15 var(--disp)!important;color:#fff2cc!important;text-shadow:0 2px 4px #000,0 0 18px color-mix(in srgb,var(--cc) 45%,transparent)}
.nm-ban-d{margin:8px 0 12px;color:#dcd0b4;font:14px/1.45 var(--body);max-width:520px}
.nm-ban-foot{display:flex;align-items:center;gap:18px;margin-top:14px;flex-wrap:wrap}
.nm-ban-p{display:flex;align-items:baseline;gap:7px}.nm-ban-p b{font:800 28px var(--body);color:#ffe49a;line-height:1}.nm-ban-p small{font:700 14px var(--lab);color:#cbb88c}
.nm-ban-art{border:2px solid color-mix(in srgb,var(--cc) 75%,#8a6a45);border-radius:10px;overflow:hidden;box-shadow:0 0 0 1px #000,0 0 30px color-mix(in srgb,var(--cc) 45%,transparent);background:#0b0806;align-self:center;aspect-ratio:16/11}
.nm-ban-art img{width:100%;height:100%;object-fit:cover;transform:scale(1.06)}
.nm-dots{position:absolute;right:24px;bottom:12px;display:flex;gap:6px}.nm-dots i{width:9px;height:9px;border-radius:50%;background:#3a2812;border:1px solid var(--kenar);cursor:pointer}.nm-dots i.on{background:var(--altin-yazi);box-shadow:0 0 8px var(--altin-yazi)}
.nm-vh{display:flex;align-items:center;gap:10px;font:700 20px var(--disp);color:var(--altin-yazi);margin:6px 0 12px}.nm-star{color:var(--firuze);font-size:16px}.nm-cnt{font:600 12px var(--body);color:#9a8a6c;padding:2px 9px;border-radius:10px;background:#120c08;border:1px solid #3a2812}.nm-vl{flex:1;height:1px;background:linear-gradient(90deg,var(--kenar),transparent)}
.nm-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(215px,1fr));gap:14px}
.nm-card{position:relative;display:flex;flex-direction:column;align-items:center;text-align:center;gap:6px;padding:14px 12px 12px;border-radius:8px;
  background:radial-gradient(120% 55% at 50% 0%,color-mix(in srgb,var(--cc) 16%,transparent),transparent 65%),var(--ahsap);
  border:1px solid color-mix(in srgb,var(--cc) 36%,#4a321a);border-top:2px solid color-mix(in srgb,var(--cc) 75%,#8a6a45);
  box-shadow:0 0 0 1px #000,0 8px 18px #000a,inset 0 1px 0 #ffffff12;overflow:hidden;transition:transform .16s,box-shadow .16s,border-color .16s}
.nm-card:hover{transform:translateY(-3px);border-color:color-mix(in srgb,var(--cc) 85%,#ffe29a);box-shadow:0 0 0 1px #000,0 0 22px color-mix(in srgb,var(--cc) 40%,transparent),0 14px 28px #000c}
.nm-rib{position:absolute;left:-30px;top:14px;width:112px;transform:rotate(-45deg);background:var(--rc);text-align:center;box-shadow:0 2px 8px #000b;z-index:2;border-top:1px solid #ffffff66;border-bottom:1px solid #0006}
.nm-rib b{font:800 9.5px var(--body);color:#fff;letter-spacing:.1em;line-height:18px}
.nm-pic{width:100%;aspect-ratio:16/10;border-radius:6px;overflow:hidden;border:1.5px solid color-mix(in srgb,var(--cc) 55%,#6a4c28);box-shadow:0 0 0 1px #000,inset 0 0 16px #000,0 0 16px color-mix(in srgb,var(--cc) 28%,transparent);background:#090604}
.nm-pic img{width:100%;height:100%;object-fit:cover;display:block;transition:transform .32s}.nm-card:hover .nm-pic img{transform:scale(1.08)}
.nm-n{font:700 16px/1.2 var(--disp);color:#fff3d2;text-shadow:0 1px 4px #000,0 0 12px color-mix(in srgb,var(--cc) 45%,transparent);margin-top:4px}
.nm-tags{display:flex;gap:5px;flex-wrap:wrap;justify-content:center;margin:1px 0}.nm-tags.left{justify-content:flex-start}
.nm-tags span{font:700 10.5px var(--lab);letter-spacing:.04em;padding:2px 8px;border-radius:10px;color:color-mix(in srgb,var(--cc) 75%,#fff);background:color-mix(in srgb,var(--cc) 14%,#0a0705);border:1px solid color-mix(in srgb,var(--cc) 42%,transparent)}
.nm-pr{display:flex;align-items:baseline;gap:5px;margin:2px 0}.nm-pr b{font:800 20px var(--body);color:#ffe49a}.nm-pr span{font:700 12px var(--lab);color:#cbb88c}.nm-pr small{font:600 11.5px var(--body);color:var(--soluk)}
.nm-chips{display:flex;gap:5px;flex-wrap:wrap;justify-content:center;margin:2px 0}.nm-chip{position:relative;width:36px;height:36px;border:1px solid #8a6a45;border-radius:6px;background:radial-gradient(circle,#221810,#090604);box-shadow:inset 0 0 6px #000}
.nm-chip img{width:100%;height:100%}.nm-chip small{position:absolute;right:2px;bottom:0;font:800 9.5px var(--body);color:#ffe8a8;text-shadow:0 1px 2px #000,0 0 3px #000}
.nm-chips.big .nm-chip{width:46px;height:46px}.nm-chips.big{justify-content:flex-start}
.nm-d{color:#cfc0a0;font-size:12.5px;line-height:1.42;flex:1;padding:0 2px}
.nm-buy{display:flex;align-items:center;gap:6px;justify-content:center;width:100%;margin-top:6px;padding-top:8px;border-top:1px solid #cfa86522}
.nm-q{display:flex;align-items:center;border:1px solid var(--kenar);border-radius:5px;overflow:hidden;background:#0a0705}.nm-q button{width:26px;height:30px;border:0;background:linear-gradient(180deg,#3a2a18,#1a120a);color:var(--altin-yazi);font:700 15px system-ui;cursor:pointer}
.nm-q span{min-width:26px;text-align:center;font:700 13px var(--body);color:#fff}
.nm-btn{flex:1;border:1px solid #000;border-radius:5px;padding:7px 14px;font:700 13.5px var(--lab);letter-spacing:.05em;color:#1a0f04;cursor:pointer;background:linear-gradient(180deg,#f5d68a,#cc9738 58%,#8d5e18);box-shadow:inset 0 1px 0 #fff7d4aa,0 0 0 1px #f3dca488,0 3px 10px #000a;text-shadow:0 1px 0 #fff5cc66}
.nm-btn.red{flex:none;color:#fff;background:linear-gradient(180deg,#e0584a,#a22a22 55%,#6c1812);box-shadow:inset 0 1px 0 #ffffff55,0 0 0 1px #ff8a7a88,0 4px 12px #000a;padding:10px 24px;font-size:15px;text-shadow:0 1px 2px #000}
.nm-btn:hover{filter:brightness(1.12)}.nm-btn:disabled{filter:grayscale(.85) brightness(.55);color:#ddd;text-shadow:none;cursor:not-allowed}
.nm-note{margin-top:14px;padding:11px 15px;border:1px solid #573c1e;border-radius:6px;background:#0d0906aa;color:#cbb88c;font-size:12.5px}
.nm-empty{padding:44px;text-align:center;color:var(--soluk);font-size:15px}
@media (max-width:900px){.nm{grid-template-columns:1fr}.nm-side{position:static;flex-direction:row;flex-wrap:wrap}.nm-gh{display:none}.nm-ban{grid-template-columns:1fr}.nm-ban-art{display:none}.nm-s{margin-left:0;width:100%}.nm-s input{width:100%}#portal .pod{grid-template-columns:1fr}}`;
  document.head.appendChild(st);}
