// ================= UX3 v10.18: oyuncu künyesi (sol üst) =================
// Cam görünümlü, sınıf rengiyle ışıyan madalyon portre; altıgen seviye rozeti; altın yaldızlı ad, sınıf simgesi,
// Yang satırı sikkeyle. Önceki katmanların tüm kuralları burada tek, temiz bir tasarımla ezilir.
{const st=document.createElement('style');st.textContent=`
#hud .plate{position:relative!important;display:flex!important;width:fit-content!important;max-width:min(470px,calc(100vw - 260px))!important;align-items:center!important;gap:14px!important;min-width:0!important;padding:10px 26px 10px 10px!important;border-radius:0 40px 40px 0!important;
  background:linear-gradient(100deg,#120c08f2 0%,#1a120be6 55%,#1a120b99 85%,transparent 100%)!important;border:0!important;box-shadow:none!important;}
#hud .plate::before{content:""!important;position:absolute!important;left:0;right:20px;top:0;height:1px!important;bottom:auto!important;background:linear-gradient(90deg,#e8c063,#e8c06355 60%,transparent)!important;display:block!important}
#hud .plate::after{content:""!important;display:block!important;position:absolute!important;left:0;right:40px;bottom:0;top:auto;height:1px!important;background:linear-gradient(90deg,var(--cc,#e8c063),transparent)!important;opacity:.9!important}
#hud .portrait{position:relative!important;width:70px!important;height:70px!important;flex:none;border-radius:50%!important;border:0!important;
  background:radial-gradient(circle at 50% 35%,#3a2a1c,#0b0806)!important;box-shadow:0 0 0 2px #0b0806,0 0 0 4px var(--cc,#d8b26a),0 0 0 5px #0b0806,0 0 0 6px #e8c06388,0 0 22px color-mix(in srgb,var(--cc,#d8b26a) 55%,transparent)!important}
#hud .portrait::before{content:""!important;position:absolute!important;inset:-9px!important;border-radius:50%;background:conic-gradient(from 0deg,var(--cc,#e8c063) 0 3deg,transparent 3deg 30deg)!important;
  -webkit-mask:radial-gradient(circle,transparent 40px,#000 41px,#000 43px,transparent 44px)!important;mask:radial-gradient(circle,transparent 40px,#000 41px,#000 43px,transparent 44px)!important;animation:u3spin 30s linear infinite;opacity:.8}
@keyframes u3spin{to{transform:rotate(360deg)}}
#hud .lvbadge{position:absolute!important;left:50%!important;right:auto!important;top:auto!important;bottom:-10px!important;transform:translateX(-50%)!important;min-width:30px;height:24px;padding:0 6px!important;display:grid!important;place-items:center;
  clip-path:polygon(18% 0,82% 0,100% 50%,82% 100%,18% 100%,0 50%);border-radius:0!important;background:linear-gradient(180deg,#fff3c4,#e8c063 45%,#9a6a22)!important;color:#1a0e04!important;
  font:800 13px/1 'Cinzel',serif!important;box-shadow:none!important;border:0!important;filter:drop-shadow(0 2px 3px #000)}
#hud .pinfo{display:flex!important;flex-direction:column;gap:3px;min-width:0}
#hud .pname{display:block!important;font:700 21px/1.05 'Cinzel Decorative','Cinzel',serif!important;letter-spacing:.04em!important}
#hud .pname span{background:linear-gradient(180deg,#fffbe6 0%,#ffe08a 40%,#c8902e 100%)!important;-webkit-background-clip:text!important;background-clip:text!important;-webkit-text-fill-color:transparent!important;
  filter:drop-shadow(0 2px 2px #000) drop-shadow(0 0 8px #e8c06333);font-size:21px!important}
#hud .pclass{display:flex!important;align-items:center;gap:8px;font:700 12px 'Alegreya Sans SC',sans-serif!important;letter-spacing:.18em!important;text-transform:uppercase;color:#e9d9b6!important}
#hud .pclass small{display:inline-flex;align-items:center;gap:6px;font:inherit!important;color:inherit!important;letter-spacing:inherit!important}
#hud .pclass small::before{content:"";width:8px;height:8px;transform:rotate(45deg);background:var(--cc,#e8c063);box-shadow:0 0 8px var(--cc,#e8c063)}
#hud .pclass #pClan:not(:empty){padding:1px 8px;border-radius:8px;background:#ffffff10;border:1px solid #e8c06344;color:#ffd56b;letter-spacing:.06em;text-transform:none}
#hud .yangline{display:inline-flex!important;align-items:center;gap:7px;margin-top:2px;padding:2px 10px 2px 4px;border-radius:12px;background:linear-gradient(90deg,#00000066,#00000022);border:1px solid #e8c06326;width:max-content;font:600 12px 'Alegreya Sans',sans-serif}
#hud .yangline span{font-size:0!important;width:16px;height:16px;border-radius:50%;background:radial-gradient(circle at 35% 30%,#fff3c4,#e8c063 45%,#8a5a12);box-shadow:inset 0 0 0 2px #b8802a55,0 0 6px #e8c06366;position:relative}
#hud .yangline span::after{content:"";position:absolute;inset:5px;border:1.5px solid #7a4a10aa;border-radius:2px}
#hud .yangline b{font:700 14px 'Cinzel',serif!important;color:#ffe08a!important;letter-spacing:.03em;text-shadow:0 1px 2px #000}
`;document.head.appendChild(st);}
