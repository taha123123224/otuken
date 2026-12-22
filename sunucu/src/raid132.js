// Dünya avı • Türkiye saati. Tek Dunya nesnesi tüm kanalların ortak otoritesi.
const HOURS=[13,19,22], DAY=86400000, WINDOW=1800000;
const SPOTS=[
[[514,440],[584,544],[462,510],[417,510],[380,483],[366,440],[328,358],[417,369],[464,365],[499,396]],
[[514,440],[600,556],[487,586],[417,510],[376,485],[366,440],[380,396],[413,358],[462,369],[499,396]],
[[514,440],[590,549],[487,586],[417,510],[380,483],[282,440],[380,396],[412,354],[462,369],[499,396]],
[[514,440],[600,556],[487,586],[417,510],[380,483],[366,440],[380,396],[417,369],[462,369],[499,396]],
[[514,440],[587,546],[487,586],[417,510],[380,483],[282,440],[321,354],[417,369],[462,369],[499,396]]];
const rnd=n=>Math.floor(Math.random()*n);
export function clock(now){
 const day=Math.floor((now+10800000)/DAY)*DAY-10800000;
 const times=HOURS.map(h=>day+h*3600000);
 const id=times.filter(t=>t<=now).pop()??times[2]-DAY;
 return {id,next:times.find(t=>t>now)??times[0]+DAY,end:id+WINDOW};
}
export class Hunt {
 constructor(world){
  this.w=world;this.db=world.ctx.storage;this.last=0;
  this.q('CREATE TABLE IF NOT EXISTS hunt132(id INTEGER PRIMARY KEY, zone INTEGER,x INTEGER,y INTEGER,hp INTEGER,cap INTEGER)');
  this.q("CREATE TABLE IF NOT EXISTS score132(id INTEGER,uid TEXT,n TEXT,g TEXT,gn TEXT,d INTEGER,stamp INTEGER,final INTEGER DEFAULT 0,gold INTEGER DEFAULT 0,tl INTEGER DEFAULT 0,item TEXT DEFAULT '',taken INTEGER DEFAULT 0,lease TEXT DEFAULT '',untilMs INTEGER DEFAULT 0,PRIMARY KEY(id,uid))");
  this.q("CREATE INDEX IF NOT EXISTS hunt_user132 ON score132(uid,taken,id)");
 }
 q(sql,...args){return [...this.db.sql.exec(sql,...args)]}
 event(now){
  const t=clock(now);
  let e=this.q('SELECT * FROM hunt132 WHERE id=?',t.id)[0];
  if(!e&&now<t.end){
   const start=Math.floor((now+10800000)/DAY)*DAY-10800000;
   const used=this.q('SELECT zone FROM hunt132 WHERE id>=?',start).map(a=>a.zone);
   const zones=[1,2,3,4,5].filter(z=>!used.includes(z)),zone=zones[rnd(zones.length)];
   const [x,y]=SPOTS[zone-1][rnd(10)],cap=[0,90000,240000,480000,850000,1400000][zone];
   this.q('INSERT INTO hunt132 VALUES(?,?,?,?,?,?)',t.id,zone,x,y,cap,cap);
   e={zone,x,y,cap,hp:cap};
   this.q('DELETE FROM hunt132 WHERE id<?',now-31*DAY);
   this.q('DELETE FROM score132 WHERE id<? AND (taken=1 OR gold=0)',now-31*DAY);
  }
  return {...t,...e,active:!!e&&e.hp>0&&now<t.end};
 }
 board(e){
  const top=this.q("SELECT n,gn,d,final,gold,tl,item FROM score132 WHERE id=? ORDER BY d DESC,stamp ASC LIMIT 10",e.id);
  const clans=this.q("SELECT g,MIN(gn) n,SUM(d) d,COUNT(*) members FROM score132 WHERE id=? AND g<>'' GROUP BY g ORDER BY MIN(rowid)",e.id);
  const wins=this.q("SELECT n,COUNT(*) kills,SUM(d) d FROM score132 WHERE final=1 AND id>=? GROUP BY uid ORDER BY kills DESC,d DESC LIMIT 10",Date.now()-30*DAY);
  return {top,clans,wins};
 }
 send(c,data){this.w.send(c.ws,{t:'hunt132',now:Date.now(),...data})}
 all(data){for(const c of this.w.conns.values())if(c.st.uid&&c.st.hunt132)this.send(c,data)}
 settle(e){
  const rows=this.q("SELECT * FROM score132 WHERE id=? ORDER BY d DESC,stamp ASC",e.id);
  const clans=this.board(e).clans;
  const champions=new Set();
  for(let j=0;j+1<clans.length;j+=2){
   const a=clans[j],b=clans[j+1];
   if(a.d!==b.d)champions.add(a.d>b.d?a.g:b.g);
  }
  return rows.map(({uid,n,d,final,g},i)=>{
   const eligible=d>=e.cap*.005,bonus=eligible&&champions.has(g);
   const gold=eligible?5000+e.zone*1500+Math.floor(40000*d/e.cap)+(bonus?5000:0):500;
   const tl=eligible?((i===0?2:0)+(final?1:0)+(rnd(10)===0?1:0)):0;
   const item=eligible&&(i<3||rnd(5)===0)?(rnd(20)===0?'e_gokturk':['e_avci','e_zirh','e_buyu'][rnd(3)]):'';
   this.q("UPDATE score132 SET gold=?,tl=?,item=? WHERE id=? AND uid=?",gold,tl,item,e.id,uid);
   return {n,gold,tl,item,final};
  });
 }
 async handle(c,m){
  const uid=c.st.uid, peer=c.st.peer;
  const room=Object.keys(c.st.rooms).find(r=>r.startsWith('ch'));
  const pr=c.st.rooms[room]?.p;
  if(!room||!pr?.n||typeof pr.n!=='string')return;
  const n=String(pr.n).slice(0,20);
  c.st.hunt132=true;
  if(m.a==='hit'){
   if(pr.d||pr.hp===0||!Number.isFinite(m.d)||m.d<1||!Number.isFinite(pr.x)||!Number.isFinite(pr.y))return;
   const g=typeof pr.k==='string'&&/^[a-zA-Z0-9_-]{1,80}$/.test(pr.k)?pr.k:'';
   const clan=g&&(await this.w.getDoc('players/'+uid))?.k===g?await this.w.getDoc('clans/'+g):null;
   const now=Date.now(),e=this.event(now);
   if(c.st.uid!==uid||c.st.rooms[room]?.p!==pr)return;
   if(!e.active||m.id!==e.id||room.slice(3)!==(e.zone===1?'':'b'+e.zone)||Math.hypot(pr.x-e.x*40-20,pr.y-e.y*40-20)>540)return;
   const old=this.q("SELECT stamp,n,d FROM score132 WHERE id=? AND uid=?",e.id,uid)[0];
   if(old&&(now-old.stamp<350||old.n!==n))return;
   
   const d=Math.min(Math.floor(m.d),e.hp,Math.ceil(e.cap/250));
   e.hp-=d;e.active=e.hp>0;
   const loot=this.db.transactionSync(()=>{
    this.q("UPDATE hunt132 SET hp=? WHERE id=?",e.hp,e.id);
    this.q("INSERT INTO score132(id,uid,n,g,gn,d,stamp,final) VALUES(?,?,?,?,?,?,?,?) ON CONFLICT(id,uid) DO UPDATE SET d=d+excluded.d,stamp=excluded.stamp,final=excluded.final",e.id,uid,n,clan?g:'',clan?String(clan.name).slice(0,20):'',d,now,+!e.hp);
    return e.hp?null:this.settle(e);
   });
   this.send(c,{hit:d,total:(old?.d||0)+d,id:e.id});
   if(loot||now-this.last>600){this.last=now;this.all({e,...this.board(e)});}
   if(loot)for(let i=0;i<loot.length;i+=20)this.all({loot:loot.slice(i,i+20),id:e.id});
   return;
  }
  const now=Date.now();
  if(m.a==='ack'&&Number.isSafeInteger(m.id)){
   this.q("UPDATE score132 SET taken=1 WHERE id=? AND uid=? AND n=? AND lease=?",m.id,uid,n,peer);
   return;
  }
  if(m.a==='claim'&&Number.isSafeInteger(m.id)){
   const gift=this.q("UPDATE score132 SET lease=?,untilMs=? WHERE id=? AND uid=? AND n=? AND taken=0 AND gold>0 AND (untilMs<? OR lease=?) RETURNING id,n,gold,tl,item",peer,now+30000,m.id,uid,n,now,peer)[0];
   return this.send(c,gift?{gift}:{err:'Ödül alındı veya başka oturumda işleniyor.'});
  }
  if(m.a!=='sync'||now-(c.huntAt||0)<800)return;
  c.huntAt=now;
  const e=this.event(now),pending=this.q('SELECT id,n,gold,tl,item FROM score132 WHERE uid=? AND taken=0 AND gold>0 AND n=? ORDER BY id LIMIT 10',uid,n);
  const history=e.hp===0&&m.history?this.q('SELECT n,gold,tl,item,final FROM score132 WHERE id=? ORDER BY d DESC,stamp ASC',e.id):undefined;
  const mine=this.q('SELECT d FROM score132 WHERE uid=? AND id=?',uid,e.id)[0];
  this.send(c,{e,pending,history,total:mine?.d||0,...this.board(e)});
 }
}
