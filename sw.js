// ÖTÜKEN servis çalışanı: yalnızca sayfa açılışlarına dokunur (ağ önce, ağ yoksa son kayıtlı sayfa).
// Oyun dosyaları oyunun kendi sürüm sistemiyle güncellenir; burada önbelleğe alınmaz, güncellemeler bozulmaz.
const C='otuken-sayfa-v2';
self.addEventListener('install',e=>self.skipWaiting());
self.addEventListener('activate',e=>e.waitUntil((async()=>{for(const k of await caches.keys())if(k!==C)await caches.delete(k);await self.clients.claim();})()));
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET'||r.mode!=='navigate')return;
  e.respondWith((async()=>{try{const res=await fetch(new Request(r.url,{cache:'no-cache',credentials:'include'}));if(res&&res.ok){const c=await caches.open(C);c.put(r,res.clone());}return res;}
    catch(err){const c=await caches.open(C);return (await c.match(r,{ignoreSearch:true}))||(await c.match('./oyna.html',{ignoreSearch:true}))||new Response('<meta charset="utf-8"><body style="background:#0b0806;color:#f0dca8;font:18px sans-serif;display:grid;place-items:center;height:100vh;margin:0">ÖTÜKEN için internet bağlantısı gerekiyor.</body>',{headers:{'Content-Type':'text/html; charset=utf-8'}});}})());});
