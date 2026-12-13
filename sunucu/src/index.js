// ÖTÜKEN oyun sunucusu — Cloudflare Worker + Durable Object
// Tek bir "Dünya" nesnesi bütün bağlantıları tutar: lobi (kanal sayıları, klan sohbeti, duyurular) ve Kanal 1-4.
// Oyuncular aynı kanaldaki diğer oyuncuların konumunu/hareketini (presence) görür, olay yayınlar (sohbet, grup, grup tecrübesi)
// ve küçük bir belge deposunu kullanır (oyuncu listesi, klanlar, arkadaş listeleri).
// WebSocket Hibernation API kullanılır: kimse yokken nesne uyur ve ücret işlemez.

const ROOMS = new Set(['lobby', 'ch1', 'ch2', 'ch3', 'ch4']);
const MAX_MSG = 131072;            // bytes per incoming message (full monster/Metin snapshots & shared drops)
const RATE = 180, BURST = 480;     // messages per second per connection (smooth real-time sync + AoE combat)
const UID_RE = /^[A-Za-z0-9_-]{8,48}$/;
const COLS = { players: 300, clans: 300 };

const getDunya = env => env.DUNYA.get(env.DUNYA.idFromName('dunya-eu'), { locationHint: 'eeur' });

export default {
  async fetch(req, env) {
    const url = new URL(req.url);
    if (url.pathname === '/ping') {
      return new Response('ok', { headers: { 'content-type': 'text/plain', 'access-control-allow-origin': '*', 'cache-control': 'no-store' } });
    }
    if (url.pathname === '/' || url.pathname === '/durum') {
      const r = await getDunya(env).fetch('https://dunya/durum');
      return new Response(await r.text(), { headers: { 'content-type': 'application/json; charset=utf-8', 'access-control-allow-origin': '*' } });
    }
    if (url.pathname.startsWith('/hesap/')) {
      return getDunya(env).fetch(req);
    }
    if (url.pathname === '/ws') {
      if (req.headers.get('Upgrade') !== 'websocket') return new Response('WebSocket bekleniyor', { status: 426 });
      return getDunya(env).fetch(req);
    }
    return new Response('Ötüken sunucusu', { status: 404 });
  }
};

const sha = async s => { const b = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(s)); return [...new Uint8Array(b)].map(x => x.toString(16).padStart(2, '0')).join(''); };
const rid = () => crypto.randomUUID().replace(/-/g, '').slice(0, 20);

export class Dunya {
  constructor(ctx, env) {
    this.ctx = ctx; this.env = env;
    this.conns = new Map();   // peer -> {ws, st}
    this.cache = new Map();   // collection name -> Map(id -> data)
    this.gdrops = new Map();  // room -> Map(gid -> {gid, x, y, it, by, exp})
    this.dirty = new Set(); this.dirtyCol = new Set(); this.flushT = null; this.flushColT = null; this.jseq = Date.now() * 10;
    // wake up after hibernation: restore the connection table from the socket attachments
    for (const ws of ctx.getWebSockets()) { const st = ws.deserializeAttachment(); if (st && st.peer) this.conns.set(st.peer, { ws, st }); }
    ctx.setWebSocketAutoResponse(new WebSocketRequestResponsePair('{"t":"ping"}', '{"t":"pong"}'));
  }

  async ensureMigrated() {
    if (this._migOk) return;
    if (this._migP) return this._migP;
    this._migP = (async () => {
      if (await this.ctx.storage.get('_eu_mig_v1')) { this._migOk = true; return; }
      try {
        const old = this.env.DUNYA.get(this.env.DUNYA.idFromName('dunya'));
        let after = '';
        for (let page = 0; page < 5000; page++) {
          const r = await old.fetch('https://ic/__export?after=' + encodeURIComponent(after));
          if (!r.ok) break;
          const { entries, done } = await r.json();
          if (!entries || !entries.length) break;
          for (let i = 0; i < entries.length; i += 64) {
            const batch = {};
            for (const [k, v] of entries.slice(i, i + 64)) batch[k] = v;
            await this.ctx.storage.put(batch);
          }
          after = entries[entries.length - 1][0];
          if (done) break;
        }
        await this.ctx.storage.put('_eu_mig_v1', Date.now());
        this._migOk = true;
      } catch (e) { this._migP = null; }
    })();
    return this._migP;
  }

  async fetch(req) {
    const url = new URL(req.url);
    if (url.pathname === '/__export') {
      const after = url.searchParams.get('after') || '';
      const l = await this.ctx.storage.list(after ? { startAfter: after, limit: 200 } : { limit: 200 });
      return new Response(JSON.stringify({ entries: [...l.entries()], done: l.size < 200 }), { headers: { 'content-type': 'application/json' } });
    }
    if (url.pathname === '/durum') {
      const ch = { lobby: 0, ch1: 0, ch2: 0, ch3: 0, ch4: 0 };
      for (const { st } of this.conns.values()) for (const r in st.rooms) ch[r] = (ch[r] || 0) + 1;
      return new Response(JSON.stringify({ ok: true, ad: 'Ötüken', baglanti: this.conns.size, kanallar: ch }));
    }
    if (url.pathname.startsWith('/hesap/')) { await this.ensureMigrated(); return this.hesap(req, url); }
    const pair = new WebSocketPair(); const [client, server] = Object.values(pair);
    const st = { peer: rid(), uid: null, name: '', rooms: {}, subs: {}, tk: BURST, tt: Date.now() };
    this.ctx.acceptWebSocket(server);
    server.serializeAttachment(st);
    this.conns.set(st.peer, { ws: server, st });
    return new Response(null, { status: 101, webSocket: client });
  }

  // ---------- accounts (Ötüken hesabı) ----------
  // POST /hesap/kayit {ad,sifre,uid?,key?}  POST /hesap/giris {ad,sifre}  POST /hesap/cikis
  // GET /hesap/ben   GET|PUT /hesap/kayitlar (cloud save bundle)   — auth: "Authorization: Bearer <token>"
  // Passwords: PBKDF2-SHA256 with a per-account salt. Tokens: random, 30 days. Login attempts are rate-limited per IP.
  async hesap(req, url) {
    const H = { 'content-type': 'application/json; charset=utf-8', 'access-control-allow-origin': '*', 'access-control-allow-headers': 'content-type, authorization', 'access-control-allow-methods': 'GET, POST, PUT, OPTIONS', 'cache-control': 'no-store' };
    const J = (o, s = 200) => new Response(JSON.stringify(o), { status: s, headers: H });
    if (req.method === 'OPTIONS') return new Response(null, { headers: H });
    const st = this.ctx.storage, p = url.pathname, now = Date.now();
    const ip = req.headers.get('cf-connecting-ip') || '?';
    this.lim = this.lim || new Map();
    const limited = (w) => { const k = ip + w; let e = this.lim.get(k); if (!e || now - e.t > 600000) { e = { n: 0, t: now }; this.lim.set(k, e); } e.n++; if (this.lim.size > 5000) this.lim.clear(); return e.n > (w === 'k' ? 8 : 25); };
    const body = async () => { try { const t = await req.text(); if (t.length > 700000) return null; return JSON.parse(t); } catch (e) { return null; } };
    const auth = async () => { const h = req.headers.get('authorization') || ''; const t = h.startsWith('Bearer ') ? h.slice(7) : ''; if (!/^[a-f0-9]{40}$/.test(t)) return null;
      const s = await st.get('t:' + t); if (!s || s.exp < now) return null; const a = await st.get('h:' + s.k); return a ? { a, k: s.k, t } : null; };
    const AD_RE = /^[A-Za-z0-9_ÇĞİÖŞÜçğıöşü]{3,16}$/u;
    const pbk = async (pw, salt) => { const key = await crypto.subtle.importKey('raw', new TextEncoder().encode(pw), 'PBKDF2', false, ['deriveBits']);
      const b = await crypto.subtle.deriveBits({ name: 'PBKDF2', hash: 'SHA-256', salt: new TextEncoder().encode(salt), iterations: 60000 }, key, 256); return [...new Uint8Array(b)].map(x => x.toString(16).padStart(2, '0')).join(''); };
    const token = async (k) => { const t = rid() + rid(); await st.put('t:' + t, { k, exp: now + 30 * 864e5 }); return t; };
    const pub = (a, t) => ({ ok: true, token: t, ad: a.ad, uid: a.uid, key: a.key });
    if (p === '/hesap/kayit' && req.method === 'POST') {
      if (limited('k')) return J({ ok: false, code: 'cok_deneme' }, 429);
      const b = await body(); if (!b) return J({ ok: false, code: 'bozuk' }, 400);
      const ad = String(b.ad || '').trim(), pw = String(b.sifre || '');
      if (!AD_RE.test(ad)) return J({ ok: false, code: 'ad_gecersiz' }, 400);
      if (pw.length < 6 || pw.length > 72) return J({ ok: false, code: 'sifre_kisa' }, 400);
      const k = ad.toLocaleLowerCase('tr');
      if (await st.get('h:' + k)) return J({ ok: false, code: 'ad_alinmis' }, 409);
      // keep the player's current online identity (friends, clan) when it is really theirs and not yet bound to an account
      let uid = String(b.uid || ''), key = String(b.key || '');
      let keep = false;
      if (UID_RE.test(uid) && key.length >= 16 && key.length <= 128 && !(await st.get('hu:' + uid))) { const old = await st.get('a:' + uid); keep = !old || old === await sha(key); }
      if (!keep) { uid = 'u' + rid().slice(0, 14); key = rid() + rid(); }
      await st.put('a:' + uid, await sha(key));
      const salt = rid(); const a = { ad, uid, key, salt, h: await pbk(pw, salt), t: now };
      await st.put('h:' + k, a); await st.put('hu:' + uid, k);
      return J(pub(a, await token(k)));
    }
    if (p === '/hesap/giris' && req.method === 'POST') {
      if (limited('g')) return J({ ok: false, code: 'cok_deneme' }, 429);
      const b = await body(); if (!b) return J({ ok: false, code: 'bozuk' }, 400);
      const k = String(b.ad || '').trim().toLocaleLowerCase('tr'); const a = k && await st.get('h:' + k);
      if (!a || await pbk(String(b.sifre || ''), a.salt) !== a.h) return J({ ok: false, code: 'yanlis' }, 401);
      return J(pub(a, await token(k)));
    }
    const me = await auth();
    if (!me) return J({ ok: false, code: 'oturum' }, 401);
    if (p === '/hesap/ben') return J({ ok: true, ad: me.a.ad, uid: me.a.uid });
    if (p === '/hesap/cikis' && req.method === 'POST') { await st.delete('t:' + me.t); return J({ ok: true }); }
    if (p === '/hesap/kayitlar') {
      const base = 's:' + me.k;
      if (req.method === 'GET') { const m = await st.get(base); if (!m) return J({ ok: true, veri: null });
        const parts = await st.get([...Array(m.n).keys()].map(i => base + ':' + i)); let v = ''; for (let i = 0; i < m.n; i++) v += parts.get(base + ':' + i) || '';
        return J({ ok: true, veri: v, t: m.t }); }
      if (req.method === 'PUT') { const t = await req.text(); if (t.length > 600000) return J({ ok: false, code: 'buyuk' }, 413);
        const CH = 60000, n = Math.max(1, Math.ceil(t.length / CH)), o = {}; for (let i = 0; i < n; i++) o[base + ':' + i] = t.slice(i * CH, (i + 1) * CH);
        const m0 = await st.get(base); await st.put(o); await st.put(base, { n, t: now });
        if (m0 && m0.n > n) await st.delete([...Array(m0.n - n).keys()].map(i => base + ':' + (n + i)));
        return J({ ok: true, t: now }); }
    }
    return J({ ok: false, code: 'yok' }, 404);
  }

  save(c) { try { c.ws.serializeAttachment(c.st); } catch (e) { } }
  send(ws, o) { try { ws.send(typeof o === 'string' ? o : JSON.stringify(o)); } catch (e) { } }
  conn(ws) { const st = ws.deserializeAttachment(); let c = st && this.conns.get(st.peer); if (!c && st) { c = { ws, st }; this.conns.set(st.peer, c); } return c; }
  inRoom(r) { const out = []; for (const c of this.conns.values()) if (c.st.uid && c.st.rooms[r] !== undefined) out.push(c); return out; }
  bcast(r, o, except) { const s = JSON.stringify(o); for (const c of this.inRoom(r)) if (c.st.peer !== except) this.send(c.ws, s); }
  // js = join order; the oldest peer in a channel is the single authoritative host for monsters/Metins/ores
  peerOf(c, r) { return { peer: c.st.peer, by: c.st.uid, pr: c.st.rooms[r] || {}, js: (c.st.js && c.st.js[r]) || 0 }; }
  roomHost(r) {
    if (r === 'lobby') return null;
    let best = null;
    for (const c of this.inRoom(r)) {
      const js = (c.st.js && c.st.js[r]) || 0;
      if (!best || js < best.js || (js === best.js && c.st.peer < best.peer)) best = { peer: c.st.peer, js };
    }
    return best ? best.peer : null;
  }

  async webSocketMessage(ws, msg) {
    const c = this.conn(ws); if (!c) return;
    if (typeof msg !== 'string' || msg.length > MAX_MSG) return;
    // token bucket rate limit
    const now = Date.now(); c.st.tk = Math.min(BURST, c.st.tk + (now - c.st.tt) / 1000 * RATE); c.st.tt = now;
    if (c.st.tk < 1) return; c.st.tk -= 1;
    let m; try { m = JSON.parse(msg); } catch (e) { return; }
    if (!m || typeof m !== 'object') return;
    try { await this.handle(c, m); } catch (e) { if (m.q) this.send(c.ws, { t: 'ack', q: m.q, ok: false, code: 'internal' }); }
  }

  async handle(c, m) {
    const st = c.st;
    if (m.t === 'hello') {
      await this.ensureMigrated();
      const uid = String(m.uid || ''), key = String(m.key || '');
      if (!UID_RE.test(uid) || key.length < 16 || key.length > 128) return this.send(c.ws, { t: 'err', code: 'bad_hello' });
      const h = await sha(key), k = 'a:' + uid, old = await this.ctx.storage.get(k);
      if (old && old !== h) return this.send(c.ws, { t: 'err', code: 'bad_key' });
      if (!old) await this.ctx.storage.put(k, h);
      st.uid = uid; this.save(c);
      return this.send(c.ws, { t: 'welcome', peer: st.peer, uid });
    }
    if (!st.uid) return;
    switch (m.t) {
      case 'join': {
        const r = String(m.r); if (!ROOMS.has(r)) return;
        if (r !== 'lobby') for (const o of Object.keys(st.rooms)) if (o !== 'lobby' && o !== r) this.leaveRoom(c, o);
        const pr = m.pr && typeof m.pr === 'object' ? m.pr : {};
        st.rooms[r] = pr; st.js = st.js || {}; st.js[r] = ++this.jseq; this.save(c);
        const host = this.roomHost(r);
        this.send(c.ws, { t: 'peers', r, host, peers: this.inRoom(r).map(x => this.peerOf(x, r)) });
        if (r !== 'lobby') {
          const gm = this.gdrops.get(r);
          if (gm && gm.size) {
            const now = Date.now(), list = [];
            for (const [gid, gd] of gm) { if (gd.exp > now) list.push(gd); else gm.delete(gid); }
            if (list.length) this.send(c.ws, { t: 'gdl', r, l: list });
          }
        }
        this.bcast(r, { t: 'pj', r, host, ...this.peerOf(c, r) }, st.peer);
        return;
      }
      case 'leave': { const r = String(m.r); if (st.rooms[r] !== undefined) this.leaveRoom(c, r); return; }
      case 'hclaim': {
        const r = String(m.r || ''); if (!ROOMS.has(r) || r === 'lobby' || st.rooms[r] === undefined) return;
        const cur = this.roomHost(r), stale = String(m.stale || '');
        if (!cur || cur !== stale || cur === st.peer) return;
        const now = Date.now(); this._hct = this._hct || {};
        if (now - (this._hct[r] || 0) < 3000) return;
        this._hct[r] = now;
        const old = this.conns.get(cur);
        if (old && old.st.rooms[r] !== undefined) { old.st.js = old.st.js || {}; old.st.js[r] = ++this.jseq; this.save(old); }
        this.bcast(r, { t: 'host', r, host: this.roomHost(r) });
        return;
      }
      case 'pres': {
        const r = String(m.r); if (st.rooms[r] === undefined || !m.pr || typeof m.pr !== 'object') return;
        const cur = st.rooms[r]; for (const k in m.pr) { if (m.pr[k] === null) delete cur[k]; else cur[k] = m.pr[k]; }
        const tNow = Date.now(); if (tNow - (st._sv || 0) > 10000) { st._sv = tNow; this.save(c); }
        this.bcast(r, { t: 'pp', r, peer: st.peer, by: st.uid, pr: cur }, st.peer);
        return;
      }
      case 'emit': {
        const r = String(m.r), ev = String(m.ev || '').slice(0, 24); if (st.rooms[r] === undefined || !ev) return;
        // Direct unicast to a target peer (ph, tailored mn/ms sync replies)
        if ((ev === 'ph' || ev === 'mn' || ev === 'ms') && m.d && m.d.to) {
          const tc = this.conns.get(String(m.d.to));
          if (tc && tc.st.rooms[r] !== undefined) this.send(tc.ws, { t: 'ev', r, ev, d: m.d, peer: st.peer, by: st.uid });
          return;
        }
        // Mirror -> Host unicast (zero wasted fan-out to other mirrors)
        if (ev === 'mq' || ev === 'mh' || ev === 'msync') {
          const hp = this.roomHost(r);
          if (hp && hp !== st.peer) {
            const hc = this.conns.get(hp);
            if (hc && hc.st.rooms[r] !== undefined) this.send(hc.ws, { t: 'ev', r, ev, d: m.d, peer: st.peer, by: st.uid });
          }
          return;
        }
        const noSelf = ev === 'ms' || ev === 'mn' || ev === 'mx' || ev === 'mc' || ev === 'mfx' || ev === 'chat';
        this.bcast(r, { t: 'ev', r, ev, d: m.d, peer: st.peer, by: st.uid }, noSelf ? st.peer : undefined);
        return;
      }
      case 'sub': {
        const id = String(m.id || '').slice(0, 24), path = String(m.path || ''); if (!id || !path) return;
        st.subs[id] = { path, kind: m.kind === 'col' ? 'col' : 'doc', ob: m.ob ? String(m.ob) : null, dir: m.dir === 'asc' ? 'asc' : 'desc', lim: Math.min(500, m.lim | 0 || 300) };
        this.save(c); await this.pushSub(c, id);
        return;
      }
      case 'unsub': { delete st.subs[String(m.id)]; this.save(c); return; }
      case 'set': case 'update': case 'delete': return this.write(c, m);
      case 'nabiz': return this.nabiz(c, m);
      case 'pzAc': return this.pzAc(c, m);
      case 'pzKapat': return this.pzKapat(c, m);
      case 'pzListe': return this.pzListe(c, m);
      case 'pzAl': return this.pzAl(c, m);
      case 'pzTahsil': return this.pzTahsil(c, m);
      case 'fnoti': return this.fnoti(c, m);
      case 'gift': return this.gift(c, m);
      case 'gdrop': return this.gdrop(c, m);
      case 'gpick': return this.gpick(c, m);
    }
  }

  cleanItem(raw) {
    if (!raw || typeof raw !== 'object') return null;
    const it = { id: String(raw.id || '').slice(0, 40), plus: Math.max(0, Math.min(15, raw.plus | 0)), count: Math.max(1, Math.min(999, raw.count | 0 || 1)) };
    if (Array.isArray(raw.bonus)) it.bonus = raw.bonus.slice(0, 8);
    if (Array.isArray(raw.sock)) it.sock = raw.sock.slice(0, 4);
    if (!it.id || JSON.stringify(it).length > 700) return null;
    return it;
  }
  fnoti(c, m) {
    const toUid = String(m.to || ''); if (!toUid || toUid === c.st.uid) return;
    const fromName = String(m.n || 'Bir oyuncu').slice(0, 20), act = m.act === 'acc' ? 'acc' : 'add';
    for (const tc of this.conns.values()) if (tc.st.uid === toUid) this.send(tc.ws, { t: 'fnoti', from: c.st.uid, n: fromName, act });
  }
  gift(c, m) {
    const q = m.q, toUid = String(m.to || ''), it = this.cleanItem(m.it);
    if (!toUid || toUid === c.st.uid || !it) return this.send(c.ws, { t: 'giftNo', q, code: 'gecersiz' });
    let tc = null;
    for (const x of this.conns.values()) if (x.st.uid === toUid) { tc = x; break; }
    if (!tc) return this.send(c.ws, { t: 'giftNo', q, code: 'cevrimdisi' });
    const fromName = String(m.n || 'Bir oyuncu').slice(0, 20);
    this.send(tc.ws, { t: 'giftIn', from: c.st.uid, n: fromName, it });
    this.send(c.ws, { t: 'giftOk', q, to: toUid });
  }
  gdrop(c, m) {
    const r = String(m.r || ''); if (!ROOMS.has(r) || r === 'lobby' || c.st.rooms[r] === undefined) return;
    const it = this.cleanItem(m.it), x = Math.round(+m.x), y = Math.round(+m.y);
    if (!it || !isFinite(x) || !isFinite(y)) return;
    let gm = this.gdrops.get(r); if (!gm) { gm = new Map(); this.gdrops.set(r, gm); }
    const now = Date.now();
    for (const [k, v] of gm) if (v.exp <= now) gm.delete(k);
    if (gm.size >= 60) { const first = gm.keys().next().value; if (first) { gm.delete(first); this.bcast(r, { t: 'grm', r, gid: first }); } }
    const gid = 'g' + rid().slice(0, 12);
    const gd = { gid, x, y, it, by: c.st.uid, bn: String(m.n || '').slice(0, 20), exp: now + 300000 };
    gm.set(gid, gd);
    this.bcast(r, { t: 'gd', r, d: gd });
  }
  gpick(c, m) {
    const r = String(m.r || ''), gid = String(m.gid || '');
    const gm = this.gdrops.get(r); if (!gm) return this.send(c.ws, { t: 'gpno', gid });
    const gd = gm.get(gid);
    if (!gd || gd.exp <= Date.now()) { gm.delete(gid); return this.send(c.ws, { t: 'gpno', gid }); }
    gm.delete(gid);
    this.send(c.ws, { t: 'gpok', gid, it: gd.it, bn: gd.bn });
    this.bcast(r, { t: 'grm', r, gid }, c.st.peer);
  }

  // ---------- Büyük Pazar: 24 saat açık kalan çevrimdışı tezgâhlar ----------
  // Tezgâh açılınca eşyalar satıcının çantasından çıkıp burada emanette durur. Alıcı sunucudan satın alır; Yang satıcının
  // kasasında birikir, satıcı oyuna girince kasasını tahsil eder (Yang + 24 saat dolunca ya da kapatınca satılmayan eşyalar).
  async pzAll() {
    if (!this.pzc) { this.pzc = new Map(); const l = await this.ctx.storage.list({ prefix: 'pz:' }); for (const [k, v] of l) this.pzc.set(k.slice(3), v); }
    const now = Date.now(); for (const [u, s] of [...this.pzc]) if (!(s.exp > now)) await this.pzBitir(u, s);
    return this.pzc;
  }
  async pzKasa(u) { return (await this.ctx.storage.get('pzk:' + u)) || { g: 0, iade: [], satis: [] }; }
  async pzBitir(u, s) {
    const ks = await this.pzKasa(u); for (const e of s.items || []) ks.iade.push(e.it); if (ks.iade.length > 200) ks.iade = ks.iade.slice(-200);
    await this.ctx.storage.put('pzk:' + u, ks); await this.ctx.storage.delete('pz:' + u); this.pzc.delete(u);
    this.bcast(s.r, { t: 'pzD', uid: u }); this.pzHaber(u);
  }
  pzPub(s) { return { uid: s.uid, n: s.n, ti: s.ti, x: s.x, y: s.y, a: s.a, r: s.r, exp: s.exp, items: s.items.map(e => ({ u: e.u, it: e.it, price: e.price })) }; }
  pzHaber(u) { for (const c of this.conns.values()) if (c.st.uid === u) this.send(c.ws, { t: 'pzHaber' }); }
  async pzAc(c, m) {
    const st = c.st, a = m.st, all = await this.pzAll();
    const no = code => this.send(c.ws, { t: 'pzRed', code });
    if (!a || typeof a !== 'object' || !Array.isArray(a.items) || !a.items.length || a.items.length > 24) return no('gecersiz');
    const r = String(m.r || ''); if (!ROOMS.has(r) || r === 'lobby' || st.rooms[r] === undefined) return no('kanal');
    if (all.has(st.uid)) return no('zaten');
    const items = []; for (const e of a.items) {
      const price = Math.floor(+e.price); if (!(price > 0 && price < 1e12) || !e.it || typeof e.it !== 'object') return no('gecersiz');
      const it = { id: String(e.it.id || '').slice(0, 40), plus: Math.max(0, Math.min(15, e.it.plus | 0)), count: Math.max(1, Math.min(999, e.it.count | 0 || 1)), bonus: Array.isArray(e.it.bonus) ? e.it.bonus.slice(0, 8) : [] };
      if (!it.id || JSON.stringify(it).length > 600) return no('gecersiz'); items.push({ u: items.length + 1, it, price });
    }
    const s = { uid: st.uid, n: String(a.n || '').slice(0, 20), ti: String(a.ti || '').slice(0, 32), x: +a.x || 0, y: +a.y || 0, a: +a.a || 0, r, exp: Date.now() + 86400000, items };
    await this.ctx.storage.put('pz:' + st.uid, s); all.set(st.uid, s);
    this.send(c.ws, { t: 'pzAcildi', s: this.pzPub(s) }); this.bcast(r, { t: 'pzS', s: this.pzPub(s) }, st.peer);
  }
  async pzKapat(c, m) { const all = await this.pzAll(), s = all.get(c.st.uid); if (s) await this.pzBitir(c.st.uid, s); return this.pzTahsil(c, m); }
  async pzListe(c, m) { const r = String(m.r || ''), all = await this.pzAll(); this.send(c.ws, { t: 'pzL', r, l: [...all.values()].filter(s => s.r === r).map(s => this.pzPub(s)) }); }
  async pzAl(c, m) {
    const all = await this.pzAll(), o = String(m.o || ''), s = all.get(o), u = m.u | 0, price = Math.floor(+m.price);
    if (!s || o === c.st.uid) return this.send(c.ws, { t: 'pzNo', o, u });
    const k = s.items.findIndex(e => e.u === u && e.price === price); if (k < 0) return this.send(c.ws, { t: 'pzNo', o, u });
    const [e] = s.items.splice(k, 1); const ks = await this.pzKasa(o); ks.g = (ks.g || 0) + e.price; ks.satis.push({ id: e.it.id, plus: e.it.plus, count: e.it.count, price: e.price, kime: String(c.st.name || m.n || '').slice(0, 20), t: Date.now() }); if (ks.satis.length > 100) ks.satis = ks.satis.slice(-100);
    await this.ctx.storage.put('pzk:' + o, ks);
    if (s.items.length) { await this.ctx.storage.put('pz:' + o, s); this.bcast(s.r, { t: 'pzS', s: this.pzPub(s) }); }
    else { await this.ctx.storage.delete('pz:' + o); all.delete(o); this.bcast(s.r, { t: 'pzD', uid: o }); }
    this.send(c.ws, { t: 'pzOk', o, it: e.it, price: e.price }); this.pzHaber(o);
  }
  async pzTahsil(c, m) {
    await this.pzAll(); const u = c.st.uid, ks = await this.ctx.storage.get('pzk:' + u);
    const mine = this.pzc.get(u);
    this.send(c.ws, { t: 'pzKasa', g: ks ? ks.g || 0 : 0, iade: ks ? ks.iade || [] : [], satis: ks ? ks.satis || [] : [], acik: mine ? this.pzPub(mine) : null });
    if (ks) await this.ctx.storage.delete('pzk:' + u);
  }

  // heartbeat for the admin panel, relayed to Supabase (the desktop app runs from file:// where direct calls can be blocked)
  async nabiz(c, m) {
    const now = Date.now(); if (now - (c.st.nb || 0) < 20000 || !this.env.SUPA_URL || !this.env.SUPA_KEY) return; c.st.nb = now;
    const b = m.b && typeof m.b === 'object' ? m.b : null; if (!b) return;
    const body = {}; for (const k of ['p_id', 'p_oturum', 'p_ad', 'p_sinif', 'p_sv', 'p_bolge', 'p_durum', 'p_surum', 'p_platform', 'p_sure']) if (b[k] !== undefined) body[k] = b[k];
    try {
      const r = await fetch(this.env.SUPA_URL.replace(/\/$/, '') + '/rest/v1/rpc/nabiz', { method: 'POST', headers: { 'Content-Type': 'application/json', apikey: this.env.SUPA_KEY }, body: JSON.stringify(body) });
      const j = r.ok ? await r.json() : null; this.send(c.ws, { t: 'nabiz', j });
    } catch (e) { this.send(c.ws, { t: 'nabiz', j: null }); }
  }

  leaveRoom(c, r) { delete c.st.rooms[r]; if (c.st.js) delete c.st.js[r]; this.save(c); this.bcast(r, { t: 'pl', r, host: this.roomHost(r), peer: c.st.peer }); }

  async webSocketClose(ws) { this.drop(ws); }
  async webSocketError(ws) { this.drop(ws); }
  drop(ws) {
    let st; try { st = ws.deserializeAttachment(); } catch (e) { }
    if (!st) return; this.conns.delete(st.peer);
    for (const r of Object.keys(st.rooms || {})) { delete st.rooms[r]; this.bcast(r, { t: 'pl', r, host: this.roomHost(r), peer: st.peer }); }
    try { ws.close(1000, 'bye'); } catch (e) { }
  }

  // ---------- document store ----------
  split(path) { const p = String(path).split('/').filter(Boolean); if (!p.length || p.some(s => s.length > 64 || !/^[A-Za-z0-9_-]+$/.test(s))) return null; return p; }
  async col(name) {
    if (this.cache.has(name)) return this.cache.get(name);
    const m = new Map(); const l = await this.ctx.storage.list({ prefix: 'd:' + name + '/' });
    for (const [k, v] of l) { const rest = k.slice(name.length + 3); if (!rest.includes('/')) m.set(rest, v); }
    this.cache.set(name, m); return m;
  }
  async getDoc(path) {
    const p = this.split(path); if (!p) return undefined;
    if (p.length === 2) return (await this.col(p[0])).get(p[1]);
    return this.ctx.storage.get('d:' + p.join('/'));
  }
  allowed(uid, p, before, after) {
    if (p[0] === 'players' && p.length === 2) return p[1] === uid;
    if (p[0] === 'data' && p[1] === 'users' && p.length === 4) return p[2] === uid;
    if (p[0] === 'clans' && p.length === 2) { if (!before) return !!after && after.leader === uid; return before.leader === uid; }
    return false;
  }
  async write(c, m) {
    const ack = (ok, code) => m.q && this.send(c.ws, { t: 'ack', q: m.q, ok, code });
    const p = this.split(m.path); if (!p) return ack(false, 'invalid_argument');
    const before = await this.getDoc(m.path);
    let after = null;
    if (m.t === 'set') after = m.data;
    else if (m.t === 'update') { if (!before) return ack(false, 'not_found'); after = Object.assign({}, before, m.data); }
    if (after !== null && (typeof after !== 'object' || Array.isArray(after) || JSON.stringify(after).length > 2048)) return ack(false, 'invalid_argument');
    if (!this.allowed(c.st.uid, p, before, after)) return ack(false, 'not_permitted');
    if (p.length === 2 && COLS[p[0]] && !before && after) { const col = await this.col(p[0]); if (col.size >= COLS[p[0]] * 3) return ack(false, 'quota_exceeded'); }
    const key = 'd:' + p.join('/');
    if (after) await this.ctx.storage.put(key, after); else await this.ctx.storage.delete(key);
    if (p.length === 2) { const col = await this.col(p[0]); if (after) col.set(p[1], after); else col.delete(p[1]); this.dirtyCol.add('col:' + p[0]); }
    this.dirty.add('doc:' + p.join('/'));
    ack(true);
    if (!this.flushT) this.flushT = setTimeout(() => { this.flushT = null; this.flush().catch(() => { }); }, 300);
    if (this.dirtyCol.size && !this.flushColT) this.flushColT = setTimeout(() => { this.flushColT = null; this.flushCols().catch(() => { }); }, 3500);
  }
  async flush() {
    const d = this.dirty; this.dirty = new Set();
    for (const c of this.conns.values()) for (const id in c.st.subs) { const s = c.st.subs[id]; if (s.kind === 'doc' && d.has('doc:' + s.path.split('/').filter(Boolean).join('/'))) await this.pushSub(c, id); }
  }
  async flushCols() {
    const d = this.dirtyCol; this.dirtyCol = new Set();
    const memo = new Map();
    for (const c of this.conns.values()) for (const id in c.st.subs) {
      const s = c.st.subs[id]; if (s.kind !== 'col') continue;
      const colName = s.path.split('/').filter(Boolean)[0]; if (!colName || !d.has('col:' + colName)) continue;
      const mk = `${colName}|${s.ob || ''}|${s.dir}|${s.lim}`;
      let docs = memo.get(mk);
      if (!docs) {
        docs = [...(await this.col(colName)).entries()].map(([di, data]) => ({ id: di, data }));
        if (s.ob) docs.sort((a, b) => { const x = a.data[s.ob] ?? 0, y = b.data[s.ob] ?? 0; return s.dir === 'asc' ? (x > y ? 1 : x < y ? -1 : 0) : (x < y ? 1 : x > y ? -1 : 0); });
        docs = docs.slice(0, s.lim);
        memo.set(mk, docs);
      }
      this.send(c.ws, { t: 'snap', id, docs });
    }
  }
  async pushSub(c, id) {
    const s = c.st.subs[id]; if (!s) return; const p = this.split(s.path); if (!p) return;
    if (s.kind === 'col') {
      if (p.length !== 1) return;
      let docs = [...(await this.col(p[0])).entries()].map(([id, data]) => ({ id, data }));
      if (s.ob) docs.sort((a, b) => { const x = a.data[s.ob] ?? 0, y = b.data[s.ob] ?? 0; return s.dir === 'asc' ? (x > y ? 1 : x < y ? -1 : 0) : (x < y ? 1 : x > y ? -1 : 0); });
      this.send(c.ws, { t: 'snap', id, docs: docs.slice(0, s.lim) });
    } else {
      const v = await this.getDoc(s.path); this.send(c.ws, { t: 'snap', id, exists: v !== undefined && v !== null, data: v ?? null });
    }
  }
}
