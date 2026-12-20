// ================= TR115 v10.115.0: TRIUMPH2 TAM ARAYÜZ PAKETİ =================
// Ayarlar › Grafik › Arayüz teması › Triumph2 seçildiğinde:
// 1. Giriş ekranı (#hsx), 3B Karakter Seçimi (#trCharSel + canlı 3B karakter sahnesi) ve Karakter Oluşturma (#create)
//    tamamen Triumph2 koyu taş/bronz-altın dokusu ve klasik MMORPG yerleşimiyle çalışır.
// 2. Beceriler penceresi (#p-skill) ve hızlı beceri çubuğu (#hotbar) gelişmiş Triumph2 kartları, ustalık çubukları
//    ve seviye rozetleriyle zenginleştirilir.
// 3. Tüm oyun içi HUD (hedef can barı, sohbet, görev takipçi, etkinlik şeridi, üst butonlar, pencereler, HEYBE,
//    demirci, dükkan, ayarlar, ipucu kutusu) sistemleri bozmadan tek tip Triumph2 paketine uyarlanır.
(function(){
'use strict';
if(window._TR115_INIT)return;
window._TR115_INIT=1;

const TR_CSS=`
/* ==================== 1. TRIUMPH2 GİRİŞ & YÜKLEME ==================== */
html.triumph #loading{
  background:radial-gradient(ellipse at 50% 42%,rgba(28,22,16,.78),rgba(8,6,5,.96) 72%),var(--tr-pattern_board_base,#16120e) repeat!important;
}
html.triumph #loading .loadbar{
  border:1px solid #8a6d45!important;background:#0d0907!important;box-shadow:inset 0 2px 6px #000,0 0 12px #000a!important;border-radius:2px!important;
}
html.triumph #loading #loadFill{
  background:var(--tr-pattern_gauge_yellow,linear-gradient(90deg,#9b7230,#e8c26b)) left center/auto 100% repeat-x!important;
}

/* Hesap giriş / kayıt (#hsx) */
html.triumph #hsx{
  background:radial-gradient(ellipse at 65% 45%,rgba(14,12,10,.32),rgba(6,5,4,.76) 78%)!important;
}
html.triumph #hsx .hsx-shade{
  background:linear-gradient(90deg,rgba(8,6,5,.82) 0%,rgba(8,6,5,.45) 48%,rgba(8,6,5,.2) 100%)!important;
}
html.triumph #hsx .hsx-card{
  position:relative!important;
  background:var(--tr-pattern_board_base,#1b1612) repeat!important;
  border:1px solid #6b563c!important;
  border-radius:2px!important;
  box-shadow:0 22px 60px rgba(0,0,0,.92),inset 0 0 28px rgba(0,0,0,.78)!important;
  font-family:Tahoma,Verdana,sans-serif!important;
  color:#eadfcb!important;
  overflow:visible!important;
}
html.triumph #hsx .hsx-card::after{
  content:"";position:absolute;inset:-9px;pointer-events:none;z-index:5;
  background:
    var(--tr-pattern_board_corner_lefttop) left top/32px 32px no-repeat,
    var(--tr-pattern_board_corner_righttop) right top/32px 32px no-repeat,
    var(--tr-pattern_board_corner_leftbottom) left bottom/32px 32px no-repeat,
    var(--tr-pattern_board_corner_rightbottom) right bottom/32px 32px no-repeat,
    var(--tr-pattern_board_line_left) left center/32px calc(100% - 62px) no-repeat,
    var(--tr-pattern_board_line_right) right center/32px calc(100% - 62px) no-repeat,
    var(--tr-pattern_board_line_top) top center/calc(100% - 62px) 32px no-repeat,
    var(--tr-pattern_board_line_bottom) bottom center/calc(100% - 62px) 32px no-repeat;
  filter:drop-shadow(0 3px 6px #000b);
}
html.triumph #hsx .hsx-tabs{
  background:
    var(--tr-pattern_titlebar_left) left center/32px 100% no-repeat,
    var(--tr-pattern_titlebar_right) right center/32px 100% no-repeat,
    var(--tr-pattern_titlebar_center) center/calc(100% - 62px) 100% no-repeat!important;
  border:0!important;border-radius:0!important;padding:4px 8px!important;margin-bottom:14px!important;
}
html.triumph #hsx .hsx-tabs button{
  font:700 13px Tahoma,Verdana,sans-serif!important;color:#bba888!important;text-shadow:1px 1px 1px #000!important;
}
html.triumph #hsx .hsx-tabs button.on{color:#ffebba!important;text-shadow:0 0 8px #d4a44c88,1px 1px 1px #000!important}
html.triumph #hsx .hsx-ind{background:linear-gradient(90deg,transparent,#e0b662,transparent)!important;height:2px!important}
html.triumph #hsx .hsx-in{
  background:#0e0b09!important;border:1px solid #594630!important;border-radius:2px!important;
  box-shadow:inset 0 2px 6px #000!important;
}
html.triumph #hsx .hsx-in:focus-within{border-color:#d4ab62!important;box-shadow:inset 0 2px 6px #000,0 0 8px #c89a4a55!important}
html.triumph #hsx .hsx-in input{background:transparent!important;color:#f3e6cc!important;font-family:Tahoma,Verdana,sans-serif!important}
html.triumph #hsx .hsx-go,
html.triumph #hsx .hsx-guest{
  border:0!important;border-radius:0!important;box-shadow:none!important;
  background:var(--tr-pattern_largeb_button_01) center/100% 100% no-repeat!important;
  color:#f6e8c8!important;font:700 13px Tahoma,Verdana,sans-serif!important;text-shadow:1px 1px 2px #000!important;
  min-height:36px!important;
}
html.triumph #hsx .hsx-go{color:#ffdf94!important;filter:brightness(1.16)}
html.triumph #hsx .hsx-go:hover,html.triumph #hsx .hsx-guest:hover{background-image:var(--tr-pattern_largeb_button_02)!important}
html.triumph #hsx .hsx-go:active,html.triumph #hsx .hsx-guest:active{background-image:var(--tr-pattern_largeb_button_03)!important}
html.triumph #hsx .hsx-logo{
  font-family:'Cinzel','Alegreya SC',serif!important;
  text-shadow:0 3px 12px #000,0 0 24px #d49d4644!important;
}

/* ==================== 2. TRIUMPH2 3B KARAKTER SEÇİM EKRANI (EKRAN GÖRÜNTÜSÜ) ==================== */
html.triumph body #mainmenu{
  background:transparent!important;
}
html.triumph body #mainmenu:not(.tr-show-classic) .mcard,
html.triumph body #mainmenu:not(.tr-show-classic) .lb-news,
html.triumph body #mainmenu:not(.tr-show-classic) .bgimg{
  display:none!important;visibility:hidden!important;pointer-events:none!important;
}
html.triumph body #mainmenu.tr-show-classic .mcard{
  display:flex!important;
  left:24px!important;top:50%!important;bottom:auto!important;transform:translateY(-50%)!important;
  width:min(340px,92vw)!important;padding:18px 20px!important;
  background:var(--tr-pattern_board_base,#1a1511) repeat!important;
  border:1px solid #6b563c!important;
  box-shadow:0 20px 55px #000e,inset 0 0 28px #000b!important;
}
html.triumph body #mainmenu.tr-show-classic .mcard::after{
  content:""!important;position:absolute!important;inset:-9px!important;width:auto!important;right:-9px!important;
  background:
    var(--tr-pattern_board_corner_lefttop) left top/32px 32px no-repeat,
    var(--tr-pattern_board_corner_righttop) right top/32px 32px no-repeat,
    var(--tr-pattern_board_corner_leftbottom) left bottom/32px 32px no-repeat,
    var(--tr-pattern_board_corner_rightbottom) right bottom/32px 32px no-repeat,
    var(--tr-pattern_board_line_left) left center/32px calc(100% - 62px) no-repeat,
    var(--tr-pattern_board_line_right) right center/32px calc(100% - 62px) no-repeat,
    var(--tr-pattern_board_line_top) top center/calc(100% - 62px) 32px no-repeat,
    var(--tr-pattern_board_line_bottom) bottom center/calc(100% - 62px) 32px no-repeat!important;
  -webkit-mask:none!important;mask:none!important;opacity:1!important;
}

#trCharSel{display:none}
html.triumph #mainmenu:not(.tr-show-classic) #trCharSel{
  display:flex;flex-direction:column;
  position:fixed;left:22px;top:50%;transform:translateY(-50%);
  width:286px;max-width:calc(100vw - 32px);max-height:calc(100vh - 36px);
  background:var(--tr-pattern_board_base,#1a1511) repeat;
  border:1px solid #5c4934;
  box-shadow:0 18px 50px rgba(0,0,0,.9),inset 0 0 26px rgba(0,0,0,.78);
  padding:8px 11px 11px;
  font-family:Tahoma,Verdana,sans-serif;color:#e6dac4;
  z-index:20;isolation:isolate;
}
html.triumph #trCharSel::after{
  content:"";position:absolute;inset:-9px;pointer-events:none;z-index:-1;
  background:
    var(--tr-pattern_board_corner_lefttop) left top/32px 32px no-repeat,
    var(--tr-pattern_board_corner_righttop) right top/32px 32px no-repeat,
    var(--tr-pattern_board_corner_leftbottom) left bottom/32px 32px no-repeat,
    var(--tr-pattern_board_corner_rightbottom) right bottom/32px 32px no-repeat,
    var(--tr-pattern_board_line_left) left center/32px calc(100% - 62px) no-repeat,
    var(--tr-pattern_board_line_right) right center/32px calc(100% - 62px) no-repeat,
    var(--tr-pattern_board_line_top) top center/calc(100% - 62px) 32px no-repeat,
    var(--tr-pattern_board_line_bottom) bottom center/calc(100% - 62px) 32px no-repeat;
  filter:drop-shadow(0 4px 10px #000c);
}
.tr-cs-head{
  position:relative;height:26px;display:flex;align-items:center;justify-content:center;
  background:
    var(--tr-pattern_titlebar_left) left center/32px 100% no-repeat,
    var(--tr-pattern_titlebar_right) right center/32px 100% no-repeat,
    var(--tr-pattern_titlebar_center) center/calc(100% - 62px) 100% no-repeat;
  margin-bottom:9px;user-select:none;
}
.tr-cs-head span{
  font:700 12.5px Tahoma,Verdana,sans-serif;color:#f1e3c4;text-shadow:1px 1px 2px #000;letter-spacing:.3px;
}
.tr-cs-head .tr-cs-x{
  position:absolute;right:5px;top:50%;transform:translateY(-50%);
  width:18px;height:18px;border:1px solid #6e583d;background:#241a13;color:#e5d3b0;
  font:700 12px/15px Tahoma,sans-serif;cursor:pointer;padding:0;text-align:center;
}
.tr-cs-head .tr-cs-x:hover{background:#3a291d;color:#fff;border-color:#cfa566}
.tr-cs-list{
  display:flex;flex-direction:column;gap:5px;margin-bottom:9px;
}
.tr-cslot{
  display:flex;align-items:center;gap:9px;padding:6px 8px;
  background:linear-gradient(180deg,rgba(24,18,13,.88),rgba(13,10,7,.92));
  border:1px solid #493928;box-shadow:inset 0 1px 0 rgba(255,220,160,.06),inset 0 0 10px rgba(0,0,0,.65);
  cursor:pointer;text-align:left;width:100%;color:#e8dcc6;transition:border-color .14s,background .14s;
}
.tr-cslot:hover{
  border-color:#94754b;
  background:linear-gradient(180deg,rgba(42,31,21,.92),rgba(21,15,10,.95));
}
.tr-cslot.sel{
  border-color:#d8ad62;
  background:linear-gradient(180deg,rgba(66,48,26,.92),rgba(32,22,12,.96));
  box-shadow:inset 0 0 12px rgba(216,173,98,.22),0 0 8px rgba(216,173,98,.22);
}
.tr-cslot.empty{
  border-style:dashed;border-color:#443527;opacity:.76;
}
.tr-cslot.empty:hover{opacity:1;border-color:#9e7d4e}
.tr-cslot .tr-cav{
  width:38px;height:38px;flex:none;border:1px solid #665138;background:#0d0907;
  box-shadow:inset 0 0 6px #000;overflow:hidden;display:grid;place-items:center;
}
.tr-cslot.sel .tr-cav{border-color:#e2bb74}
.tr-cslot .tr-cav canvas{width:38px;height:38px;display:block;object-fit:cover}
.tr-cslot .tr-cav .tr-plus{font:700 18px Tahoma,sans-serif;color:#7a6549}
.tr-cslot .tr-ci{min-width:0;flex:1}
.tr-cslot .tr-cn{font:700 12.5px Tahoma,Verdana,sans-serif;color:#f6ebd2;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;text-shadow:1px 1px 1px #000}
.tr-cslot .tr-cm{font:11px Tahoma,Verdana,sans-serif;color:#b2a288;margin-top:2px;display:flex;align-items:center;gap:5px;flex-wrap:wrap}
.tr-cslot .tr-ck{font-weight:700}
.tr-cs-det{
  padding:8px 9px;margin-bottom:9px;
  background:rgba(10,7,5,.58);border:1px solid #3c2f21;
  font:11.5px/1.55 Tahoma,Verdana,sans-serif;color:#cfc2aa;
  min-height:70px;
}
.tr-cs-det b{color:#f5e5c2;font-size:12px;display:block;margin-bottom:2px}
.tr-cs-det .tr-dm{color:#b8aa92}
.tr-cs-play{
  width:100%;height:31px;border:0;cursor:pointer;margin-bottom:7px;
  background:var(--tr-pattern_largeb_button_01) center/100% 100% no-repeat;
  color:#f8ebd0;font:700 12.5px Tahoma,Verdana,sans-serif;text-shadow:1px 1px 2px #000;
}
.tr-cs-play:hover{background-image:var(--tr-pattern_largeb_button_02);color:#fff6dc}
.tr-cs-play:active{background-image:var(--tr-pattern_largeb_button_03)}
.tr-cs-play:disabled{opacity:.45;filter:grayscale(1);cursor:not-allowed}
.tr-cs-row{
  display:grid;grid-template-columns:1fr 1fr 1fr;gap:5px;
}
.tr-cs-btn{
  min-height:28px;padding:3px 4px;border:0;cursor:pointer;
  background:var(--tr-pattern_largeb_button_01) center/100% 100% no-repeat;
  color:#e8dbc2;font:700 11px/1.15 Tahoma,Verdana,sans-serif;text-shadow:1px 1px 2px #000;
}
.tr-cs-btn:hover{background-image:var(--tr-pattern_largeb_button_02);color:#fff2d0}
.tr-cs-btn:active{background-image:var(--tr-pattern_largeb_button_03)}
.tr-cs-btn.warn{color:#ff9e8a;filter:sepia(.35) hue-rotate(-25deg) saturate(1.8)}
.tr-cs-sub{
  display:flex;justify-content:space-between;align-items:center;gap:6px;
  margin-top:8px;padding-top:7px;border-top:1px solid #3c2f21;
}
.tr-cs-link{
  background:none;border:0;color:#b8a484;font:11px Tahoma,Verdana,sans-serif;cursor:pointer;padding:2px 4px;
}
.tr-cs-link:hover{color:#ffdf94;text-decoration:underline}

/* Canlı 3B Karakter Seçim Sahnesi (sağ taraf, panelin ve modalların dışında) */
#trStage3d{
  display:none;position:absolute;left:324px;top:0;width:calc(100% - 324px);height:100%;
  z-index:2;pointer-events:none;
}
html.triumph #mainmenu:not(.tr-show-classic) #trStage3d.on{display:block;pointer-events:auto;cursor:grab}
html.triumph #mainmenu:not(.tr-show-classic) #trStage3d.on:active{cursor:grabbing}
#trStageHint{
  display:none;position:absolute;right:26px;bottom:18px;z-index:6;
  padding:5px 11px;background:rgba(16,12,9,.78);border:1px solid #5e4b34;
  color:#d9c8a6;font:11px Tahoma,Verdana,sans-serif;text-shadow:1px 1px 2px #000;
  pointer-events:none;
}
html.triumph #mainmenu:not(.tr-show-classic) #trStageHint.on{display:block}
html.triumph #hsChip{
  background:rgba(20,15,11,.86)!important;border:1px solid #665138!important;border-radius:2px!important;
  font-family:Tahoma,Verdana,sans-serif!important;
}

/* ==================== 3. TRIUMPH2 KARAKTER OLUŞTURMA (#create) ==================== */
html.triumph #create .clist,
html.triumph #create .cinfo{
  background:var(--tr-pattern_board_base,#1a1511) repeat!important;
  border:1px solid #6a553c!important;border-radius:0!important;
  box-shadow:0 18px 46px #000e,inset 0 0 24px #000a!important;
  font-family:Tahoma,Verdana,sans-serif!important;
}
html.triumph #create .ccard{
  background:linear-gradient(180deg,#201812,#120d09)!important;
  border:1px solid #54422e!important;border-radius:2px!important;
}
html.triumph #create .ccard.on{
  border-color:#d8ad62!important;
  background:linear-gradient(180deg,#3d2d1b,#1d140c)!important;
  box-shadow:inset 0 0 12px #d8ad6233,0 0 10px #d8ad6233!important;
}
html.triumph #create .btn{
  border:0!important;border-radius:0!important;
  background:var(--tr-pattern_largeb_button_01) center/100% 100% no-repeat!important;
  color:#f2e6cc!important;font-family:Tahoma,Verdana,sans-serif!important;text-shadow:1px 1px 2px #000!important;
}
html.triumph #create .btn:hover{background-image:var(--tr-pattern_largeb_button_02)!important}
html.triumph #create .btn.pri{color:#ffdf94!important;filter:brightness(1.18)}
html.triumph #create input{
  background:#0e0b09!important;border:1px solid #5e4a33!important;border-radius:2px!important;color:#f3e5c8!important;
}

/* ==================== 4. TRIUMPH2 GELİŞMİŞ BECERİLER (#p-skill & #hotbar) ==================== */
html.triumph #p-skill{
  width:min(450px,94vw)!important;
}
html.triumph #p-skill .tabs{
  display:grid!important;grid-template-columns:repeat(3,1fr)!important;gap:4px!important;margin-bottom:9px!important;
}
html.triumph #p-skill .tabs button{
  height:28px!important;border:1px solid #5b4833!important;border-radius:0!important;
  background:linear-gradient(180deg,#2a2017,#16100b)!important;
  color:#c9b898!important;font:700 12px Tahoma,Verdana,sans-serif!important;text-shadow:1px 1px 1px #000!important;
}
html.triumph #p-skill .tabs button.on{
  border-color:#d8ad62!important;
  background:linear-gradient(180deg,#5b4326,#2d1f11)!important;
  color:#fff0c4!important;box-shadow:inset 0 0 8px #d8ad6244!important;
}
html.triumph #p-skill .sk-head{
  display:flex!important;align-items:center!important;justify-content:space-between!important;
  padding:8px 11px!important;margin-bottom:7px!important;
  background:linear-gradient(180deg,rgba(44,33,22,.9),rgba(18,13,9,.94))!important;
  border:1px solid #6b5438!important;border-radius:2px!important;
  box-shadow:inset 0 0 14px rgba(0,0,0,.75)!important;
}
html.triumph #p-skill .sk-head.on{
  border-color:#e2b763!important;box-shadow:inset 0 0 14px rgba(226,183,99,.18),0 0 10px rgba(226,183,99,.2)!important;
}
html.triumph #p-skill .sk-pts b{
  color:#ffd978!important;font:700 18px Tahoma,sans-serif!important;text-shadow:0 0 8px #e2b76366,1px 1px 2px #000!important;
}
html.triumph #p-skill .sk-inv span{
  background:#110c09!important;border:1px solid #52402c!important;padding:3px 7px!important;border-radius:2px!important;
  font:700 11.5px Tahoma,sans-serif!important;color:#ead9b6!important;
}
html.triumph #p-skill .sk-tip{
  background:rgba(12,9,7,.62)!important;border:1px solid #3c2f21!important;padding:5px 8px!important;
  margin:0 0 8px!important;font:11px/1.45 Tahoma,Verdana,sans-serif!important;color:#b9a98c!important;
}
html.triumph #p-skill .skc,
html.triumph #p-skill .skrow{
  background:linear-gradient(180deg,rgba(31,24,18,.94),rgba(16,12,9,.96))!important;
  border:1px solid #55432f!important;border-radius:2px!important;
  padding:8px 9px!important;margin-bottom:7px!important;
  box-shadow:inset 0 1px 0 rgba(255,224,166,.07),inset 0 0 14px rgba(0,0,0,.68)!important;
  transition:border-color .15s,box-shadow .15s!important;
}
html.triumph #p-skill .skc:hover,
html.triumph #p-skill .skrow:hover{
  border-color:#b78f52!important;
  box-shadow:inset 0 0 16px rgba(210,164,84,.12),0 2px 10px #000a!important;
}
html.triumph #p-skill .skc.st-m{border-color:#4d9478!important}
html.triumph #p-skill .skc.st-g{border-color:#d8ad62!important;box-shadow:inset 0 0 14px rgba(216,173,98,.14)!important}
html.triumph #p-skill .skc-ic{
  width:52px!important;height:52px!important;padding:3px!important;
  background:var(--tr-ingame_taskbar_slot) center/100% 100% no-repeat #0b0806!important;
  border:1px solid #755d3f!important;border-radius:2px!important;position:relative!important;
}
html.triumph #p-skill .skc-ic img{border-radius:1px!important}
html.triumph #p-skill .skc-ic .lvb{
  background:linear-gradient(180deg,#3d2d1a,#19110a)!important;
  border:1px solid #c99d55!important;color:#ffebb5!important;
  font:700 10.5px Tahoma,sans-serif!important;padding:1px 5px!important;border-radius:2px!important;
  text-shadow:1px 1px 1px #000!important;
}
html.triumph #p-skill .skc.st-m .skc-ic .lvb{border-color:#5fd2a2!important;color:#a8ffda!important}
html.triumph #p-skill .skc.st-g .skc-ic .lvb{border-color:#ffd770!important;color:#fff4b8!important;box-shadow:0 0 6px #ffd77066!important}
html.triumph #p-skill .skc-ic kbd{
  background:#120d09!important;border:1px solid #6b553a!important;color:#e7d5b0!important;
  font:700 10px Tahoma,sans-serif!important;border-radius:2px!important;
}
html.triumph #p-skill .skc-b .nm,
html.triumph #p-skill .skrow .nm{
  font:700 13px Tahoma,Verdana,sans-serif!important;color:#f4e3bd!important;text-shadow:1px 1px 1px #000!important;
}
html.triumph #p-skill .skc-b p,
html.triumph #p-skill .skrow p{
  font:11.5px/1.4 Tahoma,Verdana,sans-serif!important;color:#bfb095!important;
}
html.triumph #p-skill .skc-bar{
  background:#0a0705!important;border:1px solid #443525!important;padding:1px!important;border-radius:1px!important;height:7px!important;
}
html.triumph #p-skill .skc-bar span{background:#18120d!important}
html.triumph #p-skill .skc-bar span>i{background:linear-gradient(90deg,#9b7230,#e5bc66)!important}
html.triumph #p-skill .skc-bar span.m>i{background:linear-gradient(90deg,#2c8c69,#6ee2b2)!important}
html.triumph #p-skill .skc-bar span.g>i{background:linear-gradient(90deg,#b86a1e,#ffe074)!important}
html.triumph #p-skill .skc-meta span{
  background:#120d09!important;border:1px solid #423324!important;padding:1px 6px!important;
  color:#d2c2a4!important;font:10.5px Tahoma,sans-serif!important;border-radius:2px!important;
}
html.triumph #p-skill .skc-act .btn,
html.triumph #p-skill .skrow .act .btn{
  min-width:68px!important;height:28px!important;font:700 11.5px Tahoma,sans-serif!important;
}
html.triumph .tr-sk-next{
  display:inline-block;margin-left:6px;font:10.5px Tahoma,sans-serif;color:#d6b26d;opacity:.92;
}

/* Hızlı beceri çubuğu (#hotbar) */
html.triumph #hotbar .slot .k,
html.triumph #hotbar .slot kbd{
  background:rgba(12,9,7,.88)!important;border:1px solid #6b553b!important;color:#f3e1b8!important;
  font:700 10px Tahoma,sans-serif!important;border-radius:1px!important;padding:0 3px!important;
}

/* ==================== 5. TRIUMPH2 OYUN İÇİ TÜM HUD & PENCERELER ==================== */
/* Hedef çerçevesi (#tframe) */
html.triumph #tframe{
  background:var(--tr-pattern_board_base,#1a1511) repeat!important;
  border:1px solid #755d3f!important;border-radius:2px!important;
  box-shadow:0 8px 24px #000c,inset 0 0 14px #0009!important;
  font-family:Tahoma,Verdana,sans-serif!important;
}
html.triumph #tframe .tn{color:#f5e6c5!important;font:700 12.5px Tahoma,sans-serif!important;text-shadow:1px 1px 2px #000!important}
html.triumph #tframe .bar{background:#0c0806!important;border:1px solid #56442f!important;border-radius:1px!important}
html.triumph #tframe .bar.hp>i{background:var(--tr-pattern_hpgauge_01) left center/auto 100% repeat-x!important}

/* Sohbet (#chat) */
html.triumph #chat{
  background:rgba(16,12,9,.82)!important;
  border:1px solid #5c4934!important;border-radius:2px!important;
  box-shadow:0 8px 24px #000a,inset 0 0 16px #0008!important;
  font-family:Tahoma,Verdana,sans-serif!important;
}
html.triumph #chat input{
  background:#0e0b09!important;border:1px solid #5a4732!important;color:#f2e5ca!important;
  font:12px Tahoma,Verdana,sans-serif!important;border-radius:1px!important;
}

/* Görev takipçi & Etkinlik şeridi */
html.triumph #qtrack,
html.triumph .qtrack,
html.triumph #evbar,
html.triumph .evbar{
  background:rgba(20,15,11,.88)!important;
  border:1px solid #665138!important;border-radius:2px!important;
  box-shadow:0 6px 18px #000a,inset 0 0 12px #0008!important;
  font-family:Tahoma,Verdana,sans-serif!important;
}

/* Üst Portal / Market / Kanal butonları */
html.triumph .pt-btn,
html.triumph .mk-btn,
html.triumph #ptBtn,
html.triumph #mkBtn{
  background:var(--tr-pattern_largeb_button_01) center/100% 100% no-repeat!important;
  border:0!important;border-radius:0!important;box-shadow:0 3px 10px #0009!important;
  color:#f5e6c5!important;font-family:Tahoma,Verdana,sans-serif!important;text-shadow:1px 1px 2px #000!important;
}
html.triumph .pt-btn:hover,html.triumph .mk-btn:hover,html.triumph #ptBtn:hover,html.triumph #mkBtn:hover{
  background-image:var(--tr-pattern_largeb_button_02)!important;
}

/* İpucu kutusu (#tip) & Bildirim (#toast) */
html.triumph #tip>div,
html.triumph .tip>div{
  background:var(--tr-pattern_board_base,#17120e) repeat!important;
  border:2px solid #8a6c44!important;border-image:none!important;border-radius:2px!important;
  box-shadow:0 12px 32px #000e,inset 0 0 18px #000a!important;
  font-family:Tahoma,Verdana,sans-serif!important;
}
html.triumph #toast>div{
  background:var(--tr-pattern_board_base,#1a1511) repeat!important;
  border:1px solid #a27f4e!important;border-radius:2px!important;
  font-family:Tahoma,Verdana,sans-serif!important;color:#f4e6c8!important;
}

/* HEYBE (#p-inv) Triumph2 uyumu — v10.114.0 3B önizleme & gerçek ikon yuvaları korunur */
html.triumph #p-inv{
  background:var(--tr-pattern_board_base,#1a1511) repeat!important;
  font-family:Tahoma,Verdana,sans-serif!important;
}
html.triumph #p-inv .bl-eqslot,
html.triumph #p-inv .invgrid .slot{
  background:var(--tr-ingame_taskbar_slot) center/100% 100% no-repeat #0b0806!important;
  border:1px solid #5c4934!important;
}
html.triumph #p-inv .bl-eqslot.has{border-color:#c69c56!important}
html.triumph #p-inv .bl-eqslot:hover,
html.triumph #p-inv .invgrid .slot:hover{border-color:#f0ce7f!important;box-shadow:inset 0 0 8px #d4a44c66!important}

/* Ayarlar modalı & genel girişler */
html.triumph .panel input,
html.triumph .mbox input,
html.triumph .panel select,
html.triumph .mbox select{
  background:#0e0b09!important;border:1px solid #594631!important;color:#f2e4c6!important;
  border-radius:2px!important;font-family:Tahoma,Verdana,sans-serif!important;
}
html.triumph .panel>header .x,
html.triumph .mbox>header .x{
  background:#261c14!important;border:1px solid #755d40!important;border-radius:2px!important;
  color:#eedcb8!important;-webkit-text-fill-color:#eedcb8!important;font:700 13px/18px Tahoma,sans-serif!important;
  width:22px!important;height:22px!important;min-width:22px!important;
}
html.triumph .panel>header .x:hover,
html.triumph .mbox>header .x:hover{background:#3e2d1f!important;color:#fff!important;-webkit-text-fill-color:#fff!important;border-color:#d8ad62!important}
`;

const st=document.createElement('style');
st.id='tr115css';
st.textContent=TR_CSS;
document.head.appendChild(st);

// ---- Yardımcılar ----
const isTr=()=>typeof CFG!=='undefined'&&CFG.uiTema==='triumph';
const CLS_TAG={war:{c:'#e07254',k:'Shinsoo'},nin:{c:'#62c48c',k:'Chunjo'},sura:{c:'#b682f2',k:'Jinno'},sham:{c:'#63b4eb',k:'Jinno'}};
let trSelSlot=0,trDelAsk=-1;

// ---- Canlı 3B Karakter Seçim Sahnesi (Sağ taraf) ----
const TR3={cv:null,ren:null,sc:null,cam:null,rig:null,key:'',raf:0,yaw:-Math.PI/2+0.32,drag:false,dx:0,t:0};

function tr3Stop(){
  if(TR3.raf){cancelAnimationFrame(TR3.raf);TR3.raf=0;}
  if(TR3.cv)TR3.cv.classList.remove('on');
  const h=document.getElementById('trStageHint');if(h)h.classList.remove('on');
}

function tr3Resize(){
  if(!TR3.ren||!TR3.cv)return;
  const w=Math.max(240,TR3.cv.clientWidth||(window.innerWidth-324));
  const h=Math.max(240,TR3.cv.clientHeight||window.innerHeight);
  TR3.ren.setSize(w,h,false);
  TR3.cam.aspect=w/h;TR3.cam.updateProjectionMatrix();
}

function tr3Ensure(){
  if(TR3.cv)return true;
  if(typeof THREE==='undefined')return false;
  const mm=document.getElementById('mainmenu');
  if(!mm)return false;
  const cv=document.createElement('canvas');
  cv.id='trStage3d';
  mm.insertBefore(cv,mm.firstChild);
  const hint=document.createElement('div');
  hint.id='trStageHint';
  hint.textContent='Karakteri döndürmek için sürükle';
  mm.appendChild(hint);
  let ren;
  try{
    ren=new THREE.WebGLRenderer({canvas:cv,alpha:true,antialias:true,powerPreference:'low-power'});
    ren.setPixelRatio(Math.min(window.devicePixelRatio||1,1.75));
    ren.outputColorSpace=THREE.SRGBColorSpace;
  }catch(e){return false;}
  const sc=new THREE.Scene();
  const cam=new THREE.PerspectiveCamera(30,1,0.1,40);
  cam.position.set(0.05,1.26,4.55);
  cam.lookAt(0,0.92,0);
  sc.add(new THREE.HemisphereLight(0xfff1dc,0x2a221c,1.35));
  const kl=new THREE.DirectionalLight(0xfff0d6,2.4);kl.position.set(2.4,4.0,3.2);sc.add(kl);
  const rl=new THREE.DirectionalLight(0xc29e68,1.5);rl.position.set(-2.8,2.2,-2.4);sc.add(rl);
  // Subtle ground shadow disc beneath character feet
  const sh=new THREE.Mesh(
    new THREE.CircleGeometry(0.62,28),
    new THREE.MeshBasicMaterial({color:0x000000,transparent:true,opacity:0.34,depthWrite:false})
  );
  sh.rotation.x=-Math.PI/2;sh.position.set(0,0.01,0);sc.add(sh);

  cv.addEventListener('pointerdown',e=>{
    if(e.button!==0)return;
    TR3.drag=true;TR3.dx=e.clientX;
    try{cv.setPointerCapture(e.pointerId);}catch(_){}
  });
  cv.addEventListener('pointermove',e=>{
    if(!TR3.drag)return;
    TR3.yaw+=(e.clientX-TR3.dx)*0.011;
    TR3.dx=e.clientX;
  });
  const end=()=>{TR3.drag=false;};
  cv.addEventListener('pointerup',end);cv.addEventListener('pointercancel',end);
  window.addEventListener('resize',tr3Resize);

  TR3.cv=cv;TR3.ren=ren;TR3.sc=sc;TR3.cam=cam;
  tr3Resize();
  return true;
}

function tr3LoadChar(sv){
  if(!isTr()||typeof state==='undefined'||state!=='menu'||!sv){tr3Stop();return;}
  const mm=document.getElementById('mainmenu');
  if(!mm||mm.hidden||mm.classList.contains('tr-show-classic')){tr3Stop();return;}
  if(!tr3Ensure())return;
  if(typeof buildHuman!=='function'||typeof appearP!=='function')return;
  const key=JSON.stringify([sv.p.cls,sv.p.look,sv.p.eq&&Object.values(sv.p.eq).map(x=>x&&x.id+(x.plus|0)),typeof HERO!=='undefined'&&HERO.ready,typeof HC!=='undefined'&&HC.ready]);
  if(TR3.key!==key){
    if(TR3.rig&&TR3.rig.root){TR3.sc.remove(TR3.rig.root);TR3.rig=null;}
    const P0=typeof P!=='undefined'?P:null;
    try{
      P=sv.p;P.eq=P.eq||{};
      const ap=Object.assign({},appearP(),{pc:1,aura:null,lk:typeof hcLookStr==='function'?hcLookStr(sv.p.look||{}):''});
      P=P0;
      const R=buildHuman(ap);
      if(R&&R.root){
        R.root.traverse(o=>{if(o.isMesh&&o.material){const ms=Array.isArray(o.material)?o.material:[o.material];ms.forEach(m=>{if(m)m.side=THREE.DoubleSide;});}});
        TR3.sc.add(R.root);
        TR3.rig=R;
        TR3.key=key;
      }
    }catch(e){P=P0;console.warn('tr115 3d',e);}
  }
  TR3.cv.classList.add('on');
  tr3Resize();
  const h=document.getElementById('trStageHint');if(h)h.classList.add('on');
  if(!TR3.raf){
    let lt=performance.now();
    const tick=nowT=>{
      if(!isTr()||typeof state==='undefined'||state!=='menu'||!mm||mm.hidden||mm.classList.contains('tr-show-classic')){tr3Stop();return;}
      const dt=Math.min(0.05,(nowT-lt)/1000);lt=nowT;TR3.t+=dt;
      if(TR3.rig&&TR3.rig.root){
        try{animHuman(TR3.rig,{face:0,walk:0,moving:false,swing:0,combo:0,cast:0,seed:1},dt);}catch(_){}
        TR3.rig.root.rotation.y=TR3.yaw+Math.sin(TR3.t*0.55)*0.04;
        TR3.rig.root.position.set(0,0,0);
      }
      TR3.ren.render(TR3.sc,TR3.cam);
      TR3.raf=requestAnimationFrame(tick);
    };
    TR3.raf=requestAnimationFrame(tick);
  }
}

// ---- Triumph2 Karakter Seçim Paneli (#trCharSel) ----
function trRenderCharSel(){
  const mm=document.getElementById('mainmenu');
  if(!mm)return;
  let box=document.getElementById('trCharSel');
  if(!box){
    box=document.createElement('div');
    box.id='trCharSel';
    mm.appendChild(box);
    box.addEventListener('click',e=>{
      const t=e.target.closest('[data-trcs]');
      if(!t)return;
      const a=t.dataset.trcs,idx=t.dataset.idx!=null?+t.dataset.idx:-1;
      if(a==='sel'){
        const all=listSaves();
        if(all[idx]){trSelSlot=idx;trDelAsk=-1;trRenderCharSel();try{AU.play('click');}catch(_){}}
        else{if(typeof goCreate==='function')goCreate();}
        return;
      }
      if(a==='play'){
        const sv=loadSave(trSelSlot);
        if(!sv){if(typeof goCreate==='function')goCreate();return;}
        CUR_SLOT=trSelSlot;
        tr3Stop();
        if(typeof openChannels==='function')openChannels(()=>startGame(sv));
        else startGame(sv);
        return;
      }
      if(a==='new'){tr3Stop();if(typeof goCreate==='function')goCreate();return;}
      if(a==='del'){
        const sv=loadSave(trSelSlot);if(!sv)return;
        if(trDelAsk!==trSelSlot){trDelAsk=trSelSlot;trRenderCharSel();return;}
        try{store.removeItem(slotKey(trSelSlot));}catch(_){}
        trDelAsk=-1;try{AU.play('close');}catch(_){}
        trRenderCharSel();return;
      }
      if(a==='out'){
        if(typeof hsLogout==='function'&&typeof HS!=='undefined'&&HS.ok)hsLogout(false);
        else if(typeof hsShow==='function')hsShow('giris');
        else{mm.classList.add('tr-show-classic');tr3Stop();}
        return;
      }
      if(a==='menu'){
        mm.classList.toggle('tr-show-classic');
        if(mm.classList.contains('tr-show-classic'))tr3Stop();else trRenderCharSel();
        return;
      }
      if(a==='set'){if(typeof openSettings==='function')openSettings();else if(typeof openModal==='function'){renderSettings();openModal('settings');}return;}
      if(a==='help'){if(typeof openHelp==='function')openHelp();else if(typeof openModal==='function'){document.getElementById('helpBody').innerHTML=helpHtml();openModal('helpM');}return;}
    });
  }
  if(!isTr()||typeof state==='undefined'||state!=='menu'||mm.hidden){tr3Stop();return;}
  if(mm.classList.contains('tr-show-classic')){tr3Stop();return;}

  const all=typeof listSaves==='function'?listSaves():[];
  if(!all[trSelSlot]){
    const ls=typeof lastSlot==='function'?lastSlot():0;
    if(all[ls])trSelSlot=ls;
    else{
      const fi=all.findIndex(Boolean);
      trSelSlot=fi>=0?fi:0;
    }
  }
  const sv=all[trSelSlot]||null;
  let rows='';
  const count=typeof SLOT_COUNT!=='undefined'?SLOT_COUNT:4;
  for(let i=0;i<count;i++){
    const s=all[i];
    if(!s){
      rows+=`<button type="button" class="tr-cslot empty" data-trcs="sel" data-idx="${i}">
        <div class="tr-cav"><span class="tr-plus">+</span></div>
        <div class="tr-ci"><div class="tr-cn">Boş Yuva ${i+1}</div><div class="tr-cm">Yeni karakter oluştur</div></div>
      </button>`;
      continue;
    }
    const p=s.p,cl=(typeof CLS!=='undefined'&&CLS[p.cls])||{n:'Savaşçı'};
    const tag=CLS_TAG[p.cls]||{c:'#d8ad62',k:'Ötüken'};
    rows+=`<button type="button" class="tr-cslot${i===trSelSlot?' sel':''}" data-trcs="sel" data-idx="${i}">
      <div class="tr-cav"><canvas width="48" height="48" data-trav="${i}"></canvas></div>
      <div class="tr-ci">
        <div class="tr-cn">${typeof esc==='function'?esc(p.name):p.name}</div>
        <div class="tr-cm"><span>${cl.n} · Sv.${p.lvl||1}</span><span class="tr-ck" style="color:${tag.c}">${tag.k}</span></div>
      </div>
    </button>`;
  }

  let det='';
  if(sv){
    const p=sv.p,zn=(typeof ZONE_N!=='undefined'&&ZONE_N[p.zone||0])||'Yongan Köyü';
    const kills=(p.kills!=null?p.kills:(p.stat&&p.stat.kills)||0);
    det=`<b>${typeof esc==='function'?esc(p.name):p.name}</b>
      <div class="tr-dm">Seviye ${p.lvl||1} · ${typeof fmt==='function'?fmt(p.gold||0):(p.gold||0)} Yang</div>
      <div class="tr-dm">Konum: ${zn}</div>
      <div class="tr-dm">Öldürülen canavar: ${typeof fmt==='function'?fmt(kills):kills}</div>`;
  }else{
    det=`<b>Henüz karakterin yok</b><div class="tr-dm">Başlamak için aşağıdan Yeni Karakter oluştur.</div>`;
  }

  box.innerHTML=`
    <div class="tr-cs-head"><span>Karakter Seç</span><button type="button" class="tr-cs-x" data-trcs="menu" title="Klasik Menü">×</button></div>
    <div class="tr-cs-list">${rows}</div>
    <div class="tr-cs-det">${det}</div>
    <button type="button" class="tr-cs-play" data-trcs="play" ${sv?'':'disabled'}>Oyna</button>
    <div class="tr-cs-row">
      <button type="button" class="tr-cs-btn" data-trcs="new">Yeni<br>Karakter</button>
      <button type="button" class="tr-cs-btn${trDelAsk===trSelSlot?' warn':''}" data-trcs="del" ${sv?'':'disabled'}>${trDelAsk===trSelSlot?'Eminim<br>Sil':'Sil'}</button>
      <button type="button" class="tr-cs-btn" data-trcs="out">Çıkış</button>
    </div>
    <div class="tr-cs-sub">
      <button type="button" class="tr-cs-link" data-trcs="set">⚙ Ayarlar</button>
      <button type="button" class="tr-cs-link" data-trcs="help">? Yardım</button>
      <button type="button" class="tr-cs-link" data-trcs="menu">☰ Menü</button>
    </div>`;

  // Portre önizlemelerini çiz
  box.querySelectorAll('canvas[data-trav]').forEach(cv=>{
    const i=+cv.dataset.trav,s=all[i];if(!s)return;
    const p=s.p,cl=typeof CLS!=='undefined'&&CLS[p.cls];if(!cl)return;
    const g=cv.getContext('2d');
    const w=p.eq&&p.eq.weapon&&ITEMS[p.eq.weapon.id]?ITEMS[p.eq.weapon.id]:ITEMS[cl.start];
    g.fillStyle='#130e0a';g.fillRect(0,0,48,48);
    g.save();g.scale(1.15,1.15);
    try{drawChar(g,21,44,{s:0.95,face:Math.PI/2,walk:0,moving:false,swing:0,body:cl.body,trim:cl.trim,skin:cl.skin,hair:cl.hair,hs:cl.hs,cape:cl.cape,scarf:cl.scarf,robe:cl.robe,pants:cl.pants,wsub:w?w.sub:'sword',wtier:w&&w.tier||1});}catch(_){}
    g.restore();
  });

  // Sağ tarafta seçili karakteri 3B sahnede göster
  if(sv)tr3LoadChar(sv);else tr3Stop();
}

// ---- Kancalar (Hooks) — Mevcut sistemleri bozmadan ----
if(typeof renderMenu==='function'){
  const _rm=renderMenu;
  renderMenu=function(){const r=_rm.apply(this,arguments);try{trRenderCharSel();}catch(e){console.warn('tr115 rm',e);}return r;};
}
if(typeof show==='function'){
  const _sh=show;
  show=function(id){
    const r=_sh.apply(this,arguments);
    try{
      if(id==='mainmenu'){const mm=document.getElementById('mainmenu');if(mm)mm.classList.remove('tr-show-classic');trRenderCharSel();}
      else tr3Stop();
    }catch(_){}
    return r;
  };
}
if(typeof startGame==='function'){
  const _sg=startGame;
  startGame=function(){tr3Stop();return _sg.apply(this,arguments);};
}
if(typeof utUygula==='function'){
  const _uu=utUygula;
  utUygula=function(){
    const r=_uu.apply(this,arguments);
    try{
      if(typeof state!=='undefined'&&state==='menu')trRenderCharSel();
      if(!isTr())tr3Stop();
    }catch(_){}
    return r;
  };
}
// Beceriler paneli Triumph2 geliştirme kancası
if(typeof renderSkills==='function'){
  const _rsk=renderSkills;
  renderSkills=function(){
    const r=_rsk.apply(this,arguments);
    try{
      if(!isTr()||!P||skTab!=='active')return r;
      const cards=document.querySelectorAll('#b-skill .skc');
      cards.forEach((el,i)=>{
        const lv=(P.skills&&P.skills[i])||0;
        const meta=el.querySelector('.skc-meta');
        if(!meta||meta.querySelector('.tr-sk-next'))return;
        const nx=lv<17?`M1'e ${17-lv} puan`:lv<27?`G1'e ${27-lv} kitap`:lv<37?`P'ye ${37-lv} Ruh Taşı`:'★ Azami Ustalık';
        const sp=document.createElement('span');sp.className='tr-sk-next';sp.textContent=nx;
        meta.appendChild(sp);
      });
    }catch(_){}
    return r;
  };
}

// Ayarlar tema değişikliği ve açılışta HERO/HC hazır olduğunda 3B karakteri yenile
document.addEventListener('click',e=>{
  if(e.target.closest('[data-uitema]')){
    setTimeout(()=>{
      try{
        const mm=document.getElementById('mainmenu');
        if(mm&&isTr())mm.classList.remove('tr-show-classic');
        if(typeof state!=='undefined'&&state==='menu')trRenderCharSel();
        if(typeof state!=='undefined'&&state==='play'&&typeof isOpen==='function'&&isOpen('skill'))renderSkills();
      }catch(_){}
    },40);
  }
});

// HERO/HC modelleri geç yüklendiğinde 3B karakteri bir kez tazele
let _trPoll=0;
const _trInt=setInterval(()=>{
  _trPoll++;
  if(_trPoll>40){clearInterval(_trInt);return;}
  if(isTr()&&typeof state!=='undefined'&&state==='menu'&&typeof HERO!=='undefined'&&HERO.ready){
    TR3.key='';
    trRenderCharSel();
    clearInterval(_trInt);
  }
},500);

// Başlangıçta hemen uygula
setTimeout(()=>{try{if(isTr()&&typeof state!=='undefined'&&state==='menu')trRenderCharSel();}catch(_){}},120);
})();
