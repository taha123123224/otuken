// ================= IT5 v10.24: yeni eşyalar ve simge çerçeveleri =================
// • Her silah türüne üç yeni üst seviye (Sv. 68 / 76 / 85).
// • Her sınıfa kendi takımı (zırh, miğfer, kalkan, çizme, kolye), giyilen parça sayısına göre takım bonusu:
//   Savaşçı "Alp Takımı", Ninja "Bars Takımı", Sura "Erlik Takımı", Şaman "Kam Takımı". Canavar ve patronlardan düşer.
// • Envanter simgeleri: eşyanın seviyesine göre renkli, ışıklı yuvarlak zemin, ince parıltı halkası ve köşe parlaması;
//   +7 ve üstünde simgede ışıma artar.
const IT5_W={sword:['Börü Kağan Kılıcı','Ay Tanrısı Kılıcı','Tengri Hükmü'],big:['Dağ Yaran','Yer Titreten','Ergenekon Demiri'],dagger:['Gece Pençesi','Kızıl Diş','Kaderin Dişi'],
  fan:['Umay Kanadı','Kut Yelpazesi','Gök Ana Yelpazesi'],saber:['Bozkır Palası','Kızıl Pala','Alp Er Tunga Palası'],axe:['Oba Baltası','Kartal Baltası','Kağan Baltası'],
  gaxe:['Kaya Baltası','Ejder Kesen','Tamu Baltası'],gdag:['Bars Hançeri','Ay Hançeri','Erlik Kaması']};
for(const sub in IT5_W){const s=W_SETS[sub];if(!s)continue;IT5_W[sub].forEach((n,i)=>{const L=[68,76,85][i];defItem(sub+'z'+i,{name:n,type:'weapon',slot:'weapon',sub,cls:s.cls,lvl:L,tier:Math.min(8,tierOfL(L)+(i?1:0)),atk:[Math.round((10+L*2.6)*s.m*1.06),Math.round((15+L*3.3)*s.m*1.06)],price:priceFor(L)});});}
const IT5_SETS={alp:{n:'Alp Takımı',cls:['war'],L:52,names:['Alp Zırhı','Alp Miğferi','Alp Kalkanı','Alp Çizmesi','Alp Muskası'],b:[[2,{k:'hp',v:900}],[3,{k:'defb',v:14}],[5,{k:'str',v:12}]]},
  bars:{n:'Bars Takımı',cls:['nin'],L:52,names:['Bars Postu','Bars Başlığı','Bars Kalkanı','Bars Çizmesi','Bars Dişi Kolye'],b:[[2,{k:'dodge',v:6}],[3,{k:'crit',v:8}],[5,{k:'dex',v:12}]]},
  erlik:{n:'Erlik Takımı',cls:['sura'],L:52,names:['Erlik Zırhı','Erlik Tacı','Erlik Kalkanı','Erlik Çizmesi','Erlik Mühürü'],b:[[2,{k:'magatk',v:10}],[3,{k:'pen',v:8}],[5,{k:'steal',v:6}]]},
  kam:{n:'Kam Takımı',cls:['sham'],L:52,names:['Kam Cübbesi','Kam Börkü','Kam Davulu','Kam Çarığı','Kam Tılsımı'],b:[[2,{k:'sp',v:600}],[3,{k:'magatk',v:12}],[5,{k:'int',v:12}]]}};
{const SL=['armor','helmet','shield','shoes','neck'];for(const k in IT5_SETS){const S5=IT5_SETS[k],ids=[];SL.forEach((slot,i)=>{const A=A_SETS[slot],L=S5.L+i;const id=slot+'_'+k;ids.push(id);
    defItem(id,{name:S5.names[i],type:'equip',slot,idx:4,lvl:L,tier:7,cls:S5.cls,def:A.def?Math.round(A.def(L)*1.12):0,base:A.base?A.base(L,4):null,price:priceFor(L),d:S5.n+' parçası.'});});
  ITEM_SETS[k]={n:S5.n,items:ids,b:S5.b};WORLD_EXTRA.push(...ids.map(id=>[id,.0016,45,99]));}}
// patronlar ve zindan sandıkları yeni silahları da düşürür
try{for(const k in DG_DROPS){const L=DG_DROPS[k];if(!Array.isArray(L))continue;L.push(['swordz0',.0015,.05],['bigz0',.0015,.04],['daggerz0',.0015,.05],['fanz0',.0015,.05]);}}catch(e){}
// ---- simge zemini (çantada, kuşanımda, markette)
const IT5_TC=['#9aa0a6','#7fe07a','#5fb2ff','#5fb2ff','#c08cff','#c08cff','#ffa640','#ffa640','#ff6a55','#ff4a8a'];
{const di=drawIcon;drawIcon=function(g,d,plus){if(!d||!(d.slot||d.type==='pet'||d.type==='mountx'||d.type==='box'))return di(g,d,plus);
  const t=Math.max(0,Math.min(8,d.tier|0)),c=d.uq?'#ffb45a':IT5_TC[t];g.save();
  const rg=g.createRadialGradient(32,30,2,32,32,36);rg.addColorStop(0,c+'55');rg.addColorStop(.55,c+'18');rg.addColorStop(1,'#00000000');g.fillStyle=rg;g.fillRect(0,0,64,64);
  g.strokeStyle=c+'66';g.lineWidth=1;g.beginPath();g.arc(32,32,27,0,Math.PI*2);g.stroke();g.strokeStyle=c+'22';g.lineWidth=4;g.beginPath();g.arc(32,32,24,0,Math.PI*2);g.stroke();
  if(t>=6||d.uq){g.fillStyle=c+'aa';for(let i=0;i<4;i++){const a=i*Math.PI/2+.6,x=32+Math.cos(a)*28,y=32+Math.sin(a)*28;g.beginPath();g.moveTo(x,y-3);g.lineTo(x+1,y);g.lineTo(x,y+3);g.lineTo(x-1,y);g.fill();}}
  g.restore();const r=di(g,d,plus);
  g.save();const sh=g.createLinearGradient(0,0,64,64);sh.addColorStop(0,'#ffffff22');sh.addColorStop(.35,'#ffffff00');g.fillStyle=sh;g.fillRect(0,0,64,64);g.restore();return r;};}
