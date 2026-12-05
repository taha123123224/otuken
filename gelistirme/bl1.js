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
// ninja backstab: hitting a monster that faces away
{const ch0=calcHit;calcHit=function(m,raw,o){try{if(P.cls==='nin'&&!m.metin&&m.face!=null){const a=Math.atan2(P.y-m.y,P.x-m.x);let d=Math.abs(((a-m.face)%TAU+TAU*1.5)%TAU-Math.PI);if(d<1.0){raw*=1.35;o=Object.assign({},o,{backstab:1});}}}catch(e){}
  const h=ch0(m,raw,o);if(o&&o.backstab&&Math.random()<.5)ftext(m.x,m.y-m.size*2.2,'ARKADAN','#cfe0ff',11);return h;};}
// tougher monsters past the starter fields: more health, harder hits, a few more elites
{const mk0=mkMob;mkMob=function(type,x,y,o){const m=mk0(type,x,y,o);try{const L=m.lvl;const hf=1+clamp((L-4)*.022,0,.55),af=1+clamp((L-4)*.016,0,.4);
  m.hp=m.maxHp=Math.round(m.maxHp*hf);m.atk=[Math.round(m.atk[0]*af),Math.round(m.atk[1]*af)];m.def=Math.round(m.def*(1+clamp((L-4)*.01,0,.25)));
  if(!m.boss&&!m.elite&&!(o&&o.temp)&&L>=8&&Math.random()<.03){m.elite=true;m.hp=m.maxHp=m.maxHp*3;m.atk=m.atk.map(v=>Math.round(v*1.4));m.size*=1.14;m.exp*=3;}}catch(e){}return m;};}
// stricter loot: monsters far below your level give little; common gear and potions drop less often
{const rl0=rollLoot;rollLoot=function(m){let out=rl0(m);try{if(m.ore)return out;const gap=P.lvl-m.lvl,big=m.metin||m.boss;
  if(!big&&gap>=15)return out.filter(o=>o.gold).map(o=>({gold:Math.max(1,Math.round(o.gold*.3))})).filter(()=>Math.random()<.5);
  if(!big&&gap>=10)out=out.filter(o=>o.gold||Math.random()<.4);
  if(!big&&!m.elite)out=out.filter(o=>{if(!o.item)return true;const d=ITEMS[o.item.id];if(!d)return true;if(d.slot&&!d.uq)return Math.random()<.5;if(/^p_(red|blue)/.test(o.item.id))return Math.random()<.7;return true;});}catch(e){}return out;};}
