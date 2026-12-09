// ================= UI9 v10.11: alt menü (dock) yeni düzen =================
// · menü düğmeleri dock'un içindeki sıkışık 2x5 ızgaradan çıkıp sağ altta, SP küresinin üstünde tek sıra "mikro menü" olur
// · dock daralır: HP küresi — beceri çubuğu — SP küresi ortada, dengeli; tecrübe çubuğu dock'un üst kenarında ince bir şerit
// · beceri yuvaları büyür, tuş etiketleri okunur, bekleme süresi saydam kapakla gösterilir
{const st=document.createElement('style');st.textContent=`
@media (min-width:900px) and (min-height:560px){
 .dock-in{width:min(860px,100%)!important;gap:14px!important}
 .dock-in::before{left:70px!important;right:70px!important}
 .dock-in::after{left:92px!important;right:92px!important}
 .dmenu{position:fixed!important;right:14px;bottom:calc(var(--sb,0px) + 126px);margin:0!important;display:flex!important;gap:6px!important;padding:7px 9px;z-index:30;
   background:linear-gradient(180deg,#1a1510ee,#0b0907f2);border:1px solid #d8b26a55;border-radius:14px;box-shadow:0 10px 28px #000b,inset 0 1px 0 #ffe7a81c;
   clip-path:none!important}
 .dmenu button{width:38px!important;height:38px!important;border-radius:11px!important;clip-path:none!important;
   background:radial-gradient(120% 100% at 50% 0%,#3d2e1c,#120d08 75%)!important;border:1px solid #f0cf8c33!important;
   box-shadow:inset 0 1px 0 #ffe7a822,inset 0 -6px 10px #0009,0 2px 6px #000a!important;color:#e6d2a6}
 .dmenu button:hover{transform:translateY(-3px)!important;border-color:#f0cf8caa!important;color:#fff4d8!important;
   box-shadow:inset 0 1px 0 #ffe7a855,0 8px 16px #000c,0 0 14px #f0b04a55!important}
 .dmenu button.on{border-color:#6cc4a4cc!important;color:#a6f2d4!important}
 .dmenu svg{width:20px!important;height:20px!important}
 .dmenu span{bottom:calc(100% + 12px)!important}
 .dmenu::before{content:"";position:absolute;left:18px;right:18px;top:-1px;height:1px;background:linear-gradient(90deg,transparent,#f3d58f,transparent);opacity:.7}
 .hotbar .slot{width:50px!important;height:50px!important}
 .hotbar{padding:8px 10px!important;gap:6px!important}
 .xpbar{left:50%!important;right:auto!important;width:min(720px,calc(100% - 260px))!important;transform:translateX(-50%)}
}`;document.head.appendChild(st);}
