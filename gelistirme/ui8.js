// ================= ARAYÜZ v8 (10.9.0): pencereler ekrana sığar, çanta kaydırılır =================
(()=>{const css=`
.panel{max-height:calc(100vh - 170px)!important}
.panel:not([hidden]){display:flex!important;flex-direction:column!important}
.panel>header{flex:none}
.panel>.body{flex:1 1 auto!important;min-height:0!important;overflow-y:auto!important;overscroll-behavior:contain;scrollbar-width:thin;scrollbar-color:#c4914a #0b0806}
.panel>.body::-webkit-scrollbar,.invgrid::-webkit-scrollbar{width:11px}
.panel>.body::-webkit-scrollbar-track,.invgrid::-webkit-scrollbar-track{background:#0b0806;box-shadow:inset 0 0 0 1px #3a2a18}
.panel>.body::-webkit-scrollbar-thumb,.invgrid::-webkit-scrollbar-thumb{background:linear-gradient(90deg,#8a6430,#e8c46a,#8a6430);border:2px solid #0b0806}
#p-inv>.body{display:flex!important;flex-direction:column!important}
#p-inv .invgrid{flex:1 1 auto;min-height:150px;overflow-y:auto!important;scrollbar-width:thin;scrollbar-color:#c4914a #0b0806}
@media (max-height:820px){#p-inv .eqgrid{transform:scale(.86);transform-origin:top left;margin-bottom:-26px}#p-inv .invstats>div{padding:3px 0!important}}
@media (max-height:700px){#p-inv .eqgrid{transform:scale(.74);margin-bottom:-48px}}
`;const st=document.createElement('style');st.id='ui8';st.textContent=css;document.head.appendChild(st);})();
