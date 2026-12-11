// ================= CH10 v10.33: karakter penceresi =================
// Portre kartı (sınıf rengi ışıklı çerçeve, seviye kalkanı), can / SP / tecrübe barları, ekipman gücü; dört statü ayrı
// çizilmiş simgelerle (kalp, göz, yumruk, kanat), süslü bölüm başlıkları ve simgeli değer satırları.
const C10_IC={
  vit:'<path d="M12 20.5s-7.5-4.6-7.5-10.2A4.3 4.3 0 0 1 12 7.6a4.3 4.3 0 0 1 7.5 2.7c0 5.6-7.5 10.2-7.5 10.2z"/><path d="M8.2 10.4a2 2 0 0 1 2-1.8" fill="none" stroke="#fff" stroke-opacity=".7" stroke-width="1.3"/>',
  int:'<path d="M2.5 12S6 5.8 12 5.8 21.5 12 21.5 12 18 18.2 12 18.2 2.5 12 2.5 12z"/><circle cx="12" cy="12" r="3.6" fill="#0b0604"/><circle cx="12" cy="12" r="1.6" fill="#fff" fill-opacity=".9"/>',
  str:'<path d="M7 11V7.2a1.6 1.6 0 0 1 3.2 0V10V5.8a1.6 1.6 0 0 1 3.2 0V10V6.6a1.6 1.6 0 0 1 3.2 0V11.5V9.4a1.5 1.5 0 0 1 3 0v4.2c0 4.1-3 6.9-7 6.9H11c-3 0-5.4-2-6.3-4.8L4 13.4a1.6 1.6 0 0 1 3-1z"/>',
  dex:'<path d="M20.5 3.5C12 4 6 9.5 4.5 19.5l1.8.4 1.4-3.6C14 15.6 19 10.6 20.5 3.5z"/><path d="M8.3 15.6c2.4-3.8 5.6-6.9 9.4-9" fill="none" stroke="#0b0604" stroke-opacity=".55" stroke-width="1.2"/>',
  atk:'<path d="M14.5 3.5h6v6L10 20l-2.2-.4-.4-2.2z"/><path d="M5 15l4 4-2 2-4-4z"/>',
  def:'<path d="M12 2.8l8 3v6c0 5-3.4 8.6-8 10.4C7.4 20.4 4 16.8 4 11.8v-6z"/>',
  mag:'<path d="M12 2.5l2.4 6.1 6.6.5-5 4.3 1.6 6.4L12 16.3l-5.6 3.5L8 13.4 3 9.1l6.6-.5z"/>',
  bon:'<path d="M12 3l2.5 5.8L21 9.5l-4.9 4.2 1.5 6.3L12 16.8 6.4 20l1.5-6.3L3 9.5l6.5-.7z" fill-opacity=".35"/><circle cx="12" cy="12" r="3.4"/>'};
const c10Svg=(k,c)=>`<svg viewBox="0 0 24 24" fill="${c||'currentColor'}" aria-hidden="true">${C10_IC[k]}</svg>`;
renderChar=function(){const c=CLS[P.cls],need=expNeed(P.lvl),pc=Math.min(100,P.exp/Math.max(1,need)*100);
  const cc={war:'#ff6a4a',nin:'#5fe0a8',sura:'#b783ff',sham:'#5fc0ff'}[P.cls]||'#e0b060';
  let pw=0;try{for(const k in P.eq)if(P.eq[k]&&typeof itPow==='function')pw+=itPow(P.eq[k]);}catch(e){}
  const hpP=clamp((P.hp||0)/Math.max(1,S.maxHp)*100,0,100),mpP=clamp((P.mp||0)/Math.max(1,S.maxMp)*100,0,100);
  const st=[['vit','Canlılık','Can ve savunma','#ff6b6b'],['int','Zekâ','SP ve büyü gücü','#62b8ff'],['str','Güç','Fiziksel saldırı','#ffad4a'],['dex','Çeviklik','Kritik, hız, isabet','#7fe07a']];
  const port=typeof m2Port==='function'?m2Port():'';
  let h=`<div class="c10" style="--cc:${cc}">
  <div class="c10-card"><div class="c10-por"><div class="c10-ring">${port}</div><div class="c10-lv"><span>SV</span><b>${P.lvl}</b></div></div>
    <div class="c10-id"><div class="c10-nm">${esc(P.name)}</div><div class="c10-cl">${c.n}${P.clan?` <i>·</i> ${esc(P.clan.n||P.clan.name||'')}`:''}</div>
      <div class="c10-bar hp"><i style="width:${hpP.toFixed(1)}%"></i><span>Can</span><em>${fmt(Math.round(P.hp||0))} / ${fmt(S.maxHp)}</em></div>
      <div class="c10-bar sp"><i style="width:${mpP.toFixed(1)}%"></i><span>SP</span><em>${fmt(Math.round(P.mp||0))} / ${fmt(S.maxMp)}</em></div>
      <div class="c10-bar xp"><i style="width:${pc.toFixed(2)}%"></i><s></s><span>Tecrübe</span><em>%${pc.toFixed(2)}</em></div></div>
    <div class="c10-pw"><small>Güç</small><b>${fmt(pw)}</b></div></div>
  <div class="c10-pts ${P.statPts>0?'on':''}"><span>Dağıtılabilir statü puanı</span><b>${P.statPts}</b></div><div class="c10-stats">`;
  for(const [k,n,ds,col] of st){const bo=S[k]-P[k];h+=`<div class="c10-st" style="--sc:${col}"><div class="c10-ic">${c10Svg(k,col)}</div><div class="c10-t"><b>${n}</b><small>${ds}</small></div>
    <div class="c10-v">${P[k]}${bo?`<small>+${bo}</small>`:''}</div><button class="c10-plus" data-stat="${k}" ${P.statPts>0&&P[k]<90?'':'disabled'} aria-label="${n} artır">+</button></div>`;}
  const row=(a,b)=>`<div><span>${a}</span><b>${b}</b></div>`;const sec=(ic,t,col)=>`<div class="c10-sec">${c10Svg(ic,col)}<span>${t}</span></div>`;
  h+=`</div>${sec('atk','Saldırı','#ffad4a')}<div class="c10-dv">${row('Saldırı Değeri',S.atkMin+' – '+S.atkMax)}${row('Büyü Saldırısı',S.matk)}${row('Kritik Vuruş','%'+S.crit.toFixed(1))}${row('Delici Vuruş','%'+S.pen.toFixed(0))}${row('Saldırı Hızı','%'+Math.round(S.aspd*100))}${row('Beceri Hasarı','%'+S.skill)}</div>
   ${sec('def','Savunma','#62b8ff')}<div class="c10-dv">${row('Max. HP',fmt(S.maxHp))}${row('Max. SP',fmt(S.maxMp))}${row('Savunma',S.def)}${row('HP Emme','%'+S.steal)}${row('Hareket Hızı','%'+Math.round(S.mspd*100*(P.mounted?1.65+((P.horseLv||1)-1)*.08:1)))}${row('Binek Seviyesi',P.horse?(P.horseLv||1):'—')}</div>
   ${sec('bon','Bonuslar','#f0c860')}<div class="c10-dv">${row('Canavarlara Karşı','%'+S.mon)}${row('Metinlere Karşı','%'+S.metin)}${row('EXP Bonusu','%'+Math.round((S.expB||0)*100))}${row('Düşme Bonusu','%'+Math.round((S.dropB||0)*100))}</div></div>`;
  $('#b-char').innerHTML=h;};
{const st=document.createElement('style');st.textContent=`
#p-char{width:min(500px,96vw)!important}
.c10{display:flex;flex-direction:column;gap:10px;padding:2px;color:#e8dcc2;font:14px/1.4 'Alegreya Sans',sans-serif}
.c10-card{position:relative;display:grid;grid-template-columns:auto 1fr auto;gap:14px;align-items:center;padding:14px 14px 14px 12px;border-radius:4px;
  background:radial-gradient(120% 160% at 0% 50%,color-mix(in srgb,var(--cc) 22%,transparent),transparent 55%),linear-gradient(180deg,#221b14,#120e0a);
  border:1px solid #000;box-shadow:inset 0 0 0 1px #5a4630,inset 0 1px 0 #ffffff14,inset 0 -20px 40px #0006}
.c10-card::after{content:"";position:absolute;left:10px;right:10px;bottom:0;height:1px;background:linear-gradient(90deg,transparent,var(--cc),transparent);opacity:.7}
.c10-por{position:relative;width:96px;height:96px}
.c10-ring{width:96px;height:96px;border-radius:50%;overflow:hidden;background:#000;
  box-shadow:0 0 0 2px #000,0 0 0 4px #d6a95e,0 0 0 5px #000,0 0 0 7px color-mix(in srgb,var(--cc) 70%,#000),0 0 0 8px #000,0 0 22px color-mix(in srgb,var(--cc) 60%,transparent)}
.c10-ring img,.c10-ring canvas{width:100%;height:100%;object-fit:cover;display:block}
.c10-lv{position:absolute;left:50%;bottom:-13px;transform:translateX(-50%);width:46px;height:31px;display:flex;flex-direction:column;align-items:center;justify-content:center;
  background:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 46 31'%3E%3Cdefs%3E%3ClinearGradient id='g' x1='0' y1='0' x2='1' y2='1'%3E%3Cstop offset='0' stop-color='%23fbe7b0'/%3E%3Cstop offset='.5' stop-color='%23c99548'/%3E%3Cstop offset='1' stop-color='%235a3614'/%3E%3C/linearGradient%3E%3ClinearGradient id='r' x1='0' y1='0' x2='0' y2='1'%3E%3Cstop offset='0' stop-color='%239a321c'/%3E%3Cstop offset='1' stop-color='%23340c05'/%3E%3C/linearGradient%3E%3C/defs%3E%3Cpolygon points='2,1.5 44,1.5 44,19 23,29.5 2,19' fill='url(%23g)' stroke='%230c0603' stroke-width='1.5' stroke-linejoin='round'/%3E%3Cpolygon points='4.2,3.6 41.8,3.6 41.8,17.8 23,27.1 4.2,17.8' fill='url(%23r)' stroke='%231c0803' stroke-width='.9'/%3E%3C/svg%3E") center/100% 100% no-repeat;filter:drop-shadow(0 2px 4px #000c)}
.c10-lv::before{display:none}
.c10-lv span{font:700 7px 'Alegreya SC',serif;letter-spacing:.2em;color:#f0c890;margin-top:-4px}.c10-lv b{font:800 14px/1 'Alegreya Sans',sans-serif;color:#fff4dc;text-shadow:0 1px 2px #000}
.c10-id{min-width:0;display:flex;flex-direction:column;gap:5px}
.c10-nm{font:700 23px/1.05 'Alegreya SC','Cinzel',serif;color:#ffe9b8;letter-spacing:.04em;text-shadow:0 2px 6px #000;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.c10-cl{font:600 12px 'Alegreya SC',serif;letter-spacing:.14em;color:var(--cc);text-transform:uppercase;margin-bottom:2px}.c10-cl i{color:#8a7a60;font-style:normal}
.c10-bar{position:relative;height:15px;border-radius:2px;background:#070505;border:1px solid #000;box-shadow:0 0 0 1px #4a3a28,inset 0 2px 4px #000;overflow:hidden}
.c10-bar i{position:absolute;left:0;top:0;bottom:0;border-radius:1px}
.c10-bar.hp i{background:linear-gradient(180deg,#ff8a7a,#d82a1e 45%,#7a0c06);box-shadow:0 0 10px #ff3a2a88}
.c10-bar.sp i{background:linear-gradient(180deg,#8ac8ff,#2a6ade 45%,#0c2a6a);box-shadow:0 0 10px #3a8aff88}
.c10-bar.xp{height:10px}.c10-bar.xp i{background:linear-gradient(180deg,#fff0a8,#e0a630 50%,#7a4a0a);box-shadow:0 0 8px #ffc04a88}
.c10-bar.xp s{position:absolute;inset:0;background:repeating-linear-gradient(90deg,transparent 0 calc(10% - 1px),#000c calc(10% - 1px) 10%)}
.c10-bar span{position:absolute;left:6px;top:50%;transform:translateY(-50%);font:700 9.5px 'Alegreya SC',serif;letter-spacing:.12em;color:#ffffffd0;text-shadow:0 1px 2px #000}
.c10-bar em{position:absolute;right:6px;top:50%;transform:translateY(-50%);font:700 10.5px 'Alegreya Sans',sans-serif;font-style:normal;color:#fff;text-shadow:0 1px 2px #000,0 0 4px #000}
.c10-bar.xp span,.c10-bar.xp em{font-size:8.5px}
.c10-pw{align-self:start;text-align:center;padding:6px 10px;border:1px solid #000;box-shadow:inset 0 0 0 1px #5a4630;background:linear-gradient(180deg,#2a2018,#120d09);border-radius:2px}
.c10-pw small{display:block;font:600 9px 'Alegreya SC',serif;letter-spacing:.2em;color:#b8a07a}.c10-pw b{font:800 17px 'Alegreya Sans',sans-serif;color:#ffd87a;text-shadow:0 0 8px #ffb04a66}
.c10-pts{display:flex;justify-content:space-between;align-items:center;padding:7px 12px;border:1px solid #000;box-shadow:inset 0 0 0 1px #3a2c1e;background:#0d0a08;border-radius:2px;font:600 13px 'Alegreya SC',serif;letter-spacing:.05em;color:#bfae8c}
.c10-pts b{font:800 19px 'Alegreya Sans',sans-serif;color:#7a6a52}
.c10-pts.on{box-shadow:inset 0 0 0 1px #c99a52,0 0 14px #f0b04a44;background:linear-gradient(90deg,#2a1c0c,#140e08);color:#ffe2a0;animation:c10p 1.6s ease-in-out infinite}.c10-pts.on b{color:#ffd060}
@keyframes c10p{50%{box-shadow:inset 0 0 0 1px #f0c070,0 0 22px #f0b04a77}}
.c10-stats{display:grid;grid-template-columns:1fr 1fr;gap:8px}
.c10-st{display:flex;align-items:center;gap:9px;padding:8px 8px 8px 7px;border-radius:3px;background:linear-gradient(180deg,#1c1611,#100c09);border:1px solid #000;box-shadow:inset 0 0 0 1px #3d2f20,inset 3px 0 0 color-mix(in srgb,var(--sc) 60%,transparent)}
.c10-ic{width:38px;height:38px;flex:none;display:grid;place-items:center;clip-path:polygon(25% 3%,75% 3%,100% 50%,75% 97%,25% 97%,0 50%);
  background:radial-gradient(circle at 50% 35%,color-mix(in srgb,var(--sc) 30%,#2a2018),#0c0907 80%);position:relative}
.c10-ic::before{content:"";position:absolute;inset:0;clip-path:inherit;background:linear-gradient(180deg,#e8c27a,#6a4418);z-index:0}
.c10-ic::after{content:"";position:absolute;inset:2px;clip-path:polygon(25% 3%,75% 3%,100% 50%,75% 97%,25% 97%,0 50%);background:radial-gradient(circle at 50% 35%,color-mix(in srgb,var(--sc) 28%,#241a12),#0a0806 80%);z-index:0}
.c10-ic svg{position:relative;z-index:1;width:21px;height:21px;filter:drop-shadow(0 0 5px color-mix(in srgb,var(--sc) 70%,transparent)) drop-shadow(0 1px 0 #000)}
.c10-t{flex:1;min-width:0}.c10-t b{display:block;font:700 14px 'Alegreya SC',serif;color:#f0deb4;letter-spacing:.03em}.c10-t small{display:block;font-size:11px;color:#8f8068;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.c10-v{font:800 19px 'Alegreya Sans',sans-serif;color:#ffe08a;text-align:right;min-width:30px;line-height:1}.c10-v small{display:block;font-size:10.5px;color:#7fe0a0;font-weight:700}
.c10-plus{width:26px;height:26px;flex:none;border-radius:2px;cursor:pointer;font:800 16px/1 Arial,sans-serif;color:#2a1606;border:1px solid #000;
  background:linear-gradient(180deg,#ffe8a8,#d8a040 55%,#8a5a18);box-shadow:inset 0 1px 0 #fff8,0 0 0 1px #6a4a20}
.c10-plus:hover:not(:disabled){filter:brightness(1.15)}.c10-plus:disabled{background:linear-gradient(180deg,#3a3028,#1c1612);color:#5a4c3c;box-shadow:inset 0 0 0 1px #2a2018;cursor:default}
.c10-sec{display:flex;align-items:center;gap:8px;margin:6px 0 -2px;font:700 12.5px 'Alegreya SC',serif;letter-spacing:.18em;color:#e6cf9e;text-transform:uppercase}
.c10-sec svg{width:16px;height:16px;filter:drop-shadow(0 0 4px #0008)}
.c10-sec::after{content:"";flex:1;height:1px;background:linear-gradient(90deg,#c99a5288,transparent)}
.c10-dv{display:grid;grid-template-columns:1fr 1fr;gap:0 14px;padding:6px 10px;border:1px solid #000;box-shadow:inset 0 0 0 1px #2e2318,inset 0 2px 8px #000a;background:#0c0a08;border-radius:2px}
.c10-dv div{display:flex;justify-content:space-between;gap:8px;padding:5px 0;border-bottom:1px solid #ffffff08;font-size:13px}.c10-dv div:nth-last-child(-n+2){border-bottom:0}
.c10-dv span{color:#a8977a}.c10-dv b{color:#f6e6c0;font-weight:700}
@media (max-width:520px){.c10-stats{grid-template-columns:1fr}.c10-card{grid-template-columns:auto 1fr}.c10-pw{display:none}}
`;document.head.appendChild(st);}
