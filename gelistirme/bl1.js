// ================= CLASS IDENTITY + CHALLENGE (10.1.0) =================
// Class passives in the Metin2 spirit, a slower climb past the first levels, tougher monsters, and a stricter loot table.
const CLS_PAS={
  war:{n:'Demir Beden',d:'Can +%12, savunma +%10, %6 bloklama. Canı %30\'un altındayken saldırısı %15 artar.'},
  nin:{n:'Gölge Adım',d:'Hareket hızı +%8, %6 kaçınma. Düşmana arkadan vurunca hasar +%35.'},
  sura:{n:'Kara Kan',d:'Vurduğu hasarın %4\'ünü can olarak emer, büyü saldırısı +%12.'},
  sham:{n:'Ruh Bağı',d:'SP +%15, can yenilenmesi +%30. Tedavi ve kutsama daha güçlü.'}};
for(const c in CLS_PAS)if(CLS[c]&&!CLS[c].d.includes('Pasif'))CLS[c].d+=` Pasif — ${CLS_PAS[c].n}: ${CLS_PAS[c].d}`;
{const c0=calc;calc=function(){c0();try{const c=P.cls;if(!S)return;
  if(c==='war'){S.maxHp=Math.round(S.maxHp*1.12);S.def=Math.round(S.def*1.1);S.block=Math.min(40,(S.block||0)+6);if(P.hp<S.maxHp*.3){S.atkMin=Math.round(S.atkMin*1.15);S.atkMax=Math.round(S.atkMax*1.15);}}
  else if(c==='nin'){S.dodge=Math.min(40,(S.dodge||0)+6);}
  else if(c==='sura'){S.steal=(S.steal||0)+4*3.33;S.matk=Math.round(S.matk*1.12);}
  else if(c==='sham'){S.maxMp=Math.round(S.maxMp*1.15);S.regen=(S.regen||0)+30;}
  S.mspd*=(typeof CLS_MSPD!=='undefined'&&CLS_MSPD[c])||1;
  if(P.hp>S.maxHp)P.hp=S.maxHp;if(P.mp>S.maxMp)P.mp=S.maxMp;}catch(e){console.warn('pas',e);}};}
// ninja backstab + high-level monster resistance (fighting mobs >4 levels above you deals reduced damage so high-level zones require gear & upgrades!)
{const ch0=calcHit;calcHit=function(m,raw,o){try{if(P.cls==='nin'&&!m.metin&&m.face!=null){const a=Math.atan2(P.y-m.y,P.x-m.x);let d=Math.abs(((a-m.face)%TAU+TAU*1.5)%TAU-Math.PI);if(d<1.0){raw*=1.35;o=Object.assign({},o,{backstab:1});}}}catch(e){}
  const h=ch0(m,raw,o);
  try{if(P&&m&&m.lvl>P.lvl+4){const over=m.lvl-(P.lvl+4);const mul=Math.max(.16,1-over*.065);h.d=Math.max(1,Math.round(h.d*mul));}}catch(e){}
  if(o&&o.backstab&&Math.random()<.5)ftext(m.x,m.y-m.size*2.2,'ARKADAN','#cfe0ff',11);return h;};}
// higher-level monsters hit harder when you are underleveled
{const hp0=hurtPlayer;hurtPlayer=function(raw,m){try{if(P&&m&&m.lvl>P.lvl+4){const over=m.lvl-(P.lvl+4);raw=Math.round(raw*(1+Math.min(1.25,over*.06)));}}catch(e){}return hp0(raw,m);};}
// slower, earned leveling across all EXP sources (classic Metin2 progression pace)
{const ge0=gainExp;gainExp=function(n){return ge0(Math.max(1,Math.round(n*.65)));};}
// tougher monsters — especially high-level zones (20+, 40+, 60+), elites, and bosses!
{const mk0=mkMob;mkMob=function(type,x,y,o){const m=mk0(type,x,y,o);try{const L=m.lvl;
  const hf=L<=6?1.15:L<=20?1.15+(L-6)*.065:L<=45?2.06+(L-20)*.075:3.93+(L-45)*.065;
  const af=L<=6?1.08:L<=20?1.08+(L-6)*.042:L<=45?1.67+(L-20)*.045:2.80+(L-45)*.035;
  const df=L<=6?1.10:L<=20?1.10+(L-6)*.038:L<=45?1.63+(L-20)*.042:2.68+(L-45)*.035;
  const bm=m.boss?1.45:1,ba=m.boss?1.25:1;
  m.hp=m.maxHp=Math.round(m.maxHp*hf*bm);m.atk=[Math.round(m.atk[0]*af*ba),Math.round(m.atk[1]*af*ba)];m.def=Math.round(m.def*df*(m.boss?1.35:1));
  if(!m.boss&&!m.elite&&!(o&&o.temp)&&L>=10&&Math.random()<.035){m.elite=true;m.hp=m.maxHp=Math.round(m.maxHp*2.8);m.atk=m.atk.map(v=>Math.round(v*1.38));m.size*=1.14;m.exp=Math.round(m.exp*2.4);}}catch(e){}return m;};}
// stricter loot: regular monsters drop very few items, valuable items are genuinely rare, and normal mobs cap at 1 item drop
{const rl0=rollLoot;rollLoot=function(m){let out=rl0(m);try{if(m.ore)return out;const gap=P.lvl-m.lvl,big=m.metin||m.boss;
  if(!big&&gap>=12)return out.filter(o=>o.gold).map(o=>({gold:Math.max(1,Math.round(o.gold*.25))})).filter(()=>Math.random()<.35);
  if(!big&&gap>=7)out=out.filter(o=>o.gold||Math.random()<.28);
  if(!big&&!m.elite){
    out=out.filter(o=>{if(!o.item)return true;const d=ITEMS[o.item.id];if(!d)return true;
      if(d.uq)return Math.random()<.45;
      if(d.slot)return Math.random()<.30;
      if(/^p_(red|blue)/.test(o.item.id))return Math.random()<.45;
      return Math.random()<.55;});
    // cap regular non-elite mob drops to at most 1 item (+ optional gold) so ground never floods
    let keptItem=false;out=out.filter(o=>{if(!o.item)return true;if(keptItem)return false;keptItem=true;return true;});
  }}catch(e){}return out;};}
