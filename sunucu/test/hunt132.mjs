import {DatabaseSync} from 'node:sqlite';
import assert from 'node:assert/strict';
import {Hunt,clock} from '../src/raid132.js';
const sql=new DatabaseSync(':memory:');
const ctx={storage:{sql:{exec:(s,...a)=>sql.prepare(s).all(...a)},transactionSync(f){sql.exec('BEGIN');try{let r=f();sql.exec('COMMIT');return r}catch(e){sql.exec('ROLLBACK');throw e}}}};
const w={ctx,conns:new Map(),send:(ws,d)=>ws.push(d),getDoc:async k=>k.startsWith('players')?{k:k.split('/')[1]}:{name:k}};
let now=Date.parse('2026-12-22T13:00:00+03:00');Date.now=()=>now;
let h=new Hunt(w);const e=h.event(now);assert(e.active);assert(!h.event(now-1).active);
const room='ch1'+(e.zone===1?'':'b'+e.zone);
function player(n){let c={ws:[],st:{uid:n,peer:'p'+n,rooms:{[room]:{p:{n,k:n,x:e.x*40+20,y:e.y*40+20}}}}};w.conns.set(n,c);return c}
let a=player('Taha'),b=player('Alp'),p=b.st.rooms[room].p;
const hit=c=>h.handle(c,{a:'hit',d:1e7,id:e.id});
p.d=1;await hit(b);p.d=0;p.x+=900;await hit(b);p.x-=900;assert.equal(e.hp,h.event(now).hp);
for(let i=0;i<249;i++){now+=500;await hit(i%3?a:b);if(!i){await hit(b);assert.equal(h.event(now).hp,e.hp-e.hp/250)}}
h=new Hunt(w);now+=500;await Promise.all([hit(a),hit(b)]);
const stats=h.board(e);console.log(stats);assert.equal(stats.wins.length,1);assert.equal(stats.clans.length,2);assert.equal(stats.top[0].d+stats.top[1].d,e.hp);
assert.equal(stats.top[0].gold,10000+1500*e.zone+Math.floor(40000*stats.top[0].d/e.hp));
assert.equal(b.ws.at(-1).loot.length,2);
const claim={a:'claim',id:e.id};await h.handle(a,claim);assert(a.ws.at(-1).gift);
const copy=player('Taha');copy.st.peer='copy';await h.handle(copy,claim);assert(copy.ws.at(-1).err);
now+=31000;await h.handle(copy,claim);assert(copy.ws.at(-1).gift);
await h.handle(copy,{...claim,a:'ack'});await h.handle(a,claim);assert(a.ws.at(-1).err);
assert.equal(new Set([e.zone,h.event(e.next).zone,h.event(clock(e.next).next).zone]).size,3);
assert(!h.event(e.next+1800000).active);const {Dunya}=await import('../src/index.js');
globalThis.WebSocketRequestResponsePair=class {};
const w2=new Dunya({...ctx,getWebSockets:()=>[],setWebSocketAutoResponse(){}},{});
let packet;
const c={st:{uid:'sample132',rooms:{},peer:'a'},ws:{send:s=>packet=JSON.parse(s),serializeAttachment(){}}};
w2.conns.set('a',c);
now=e.next;
await w2.handle(c,{t:'join',r:'ch1',pr:{}});
await w2.handle(c,{t:'pres',r:'ch1',pr:{p:{n:'Deneme'}}});
await w2.handle(c,{t:'hunt132',a:'sync'});
assert(packet.e.active);
assert.equal(packet.t,'hunt132');
console.log('PASS')
