// Ötüken masaüstü başlatıcısı
// - oyun dosyaları uygulamanın içinde gelir; güncellemeler %APPDATA%/Ötüken/oyun klasörüne indirilir (yalnızca değişen dosyalar)
// - oyun "oyun://app/" adresinden açılır (yerel dosya kısıtları olmadan; kayıtlar kalıcı)
// - ekran kartı sürücüsü çökerse oyun bir kez güvenli modda (yazılım çizimi) yeniden açılır
const {app,BrowserWindow,ipcMain,protocol,net,shell,Menu,dialog}=require('electron');
const path=require('path'),fs=require('fs'),crypto=require('crypto'),{pathToFileURL}=require('url');
const SITE=process.env.OTK_SITE||'https://taha123123224.github.io/otuken/';
const GUVENLI=process.argv.includes('--guvenli');
if(GUVENLI)app.disableHardwareAcceleration();
app.commandLine.appendSwitch('ignore-gpu-blocklist');
app.commandLine.appendSwitch('enable-gpu-rasterization');
app.commandLine.appendSwitch('force_high_performance_gpu');
app.commandLine.appendSwitch('disable-background-timer-throttling');
app.commandLine.appendSwitch('disable-renderer-backgrounding');
app.commandLine.appendSwitch('enable-features','ParallelShaderCompile');
protocol.registerSchemesAsPrivileged([{scheme:'oyun',privileges:{standard:true,secure:true,supportFetchAPI:true,corsEnabled:true,stream:true}}]);
if(!app.requestSingleInstanceLock()){app.quit();}
const GOMULU=path.join(__dirname,'oyun');
const YEREL=()=>path.join(app.getPath('userData'),'oyun');
const surumOf=dir=>{try{return JSON.parse(fs.readFileSync(path.join(dir,'surum.json'),'utf8')).surum||'0';}catch(e){return '0';}};
const cmp=(a,b)=>{const x=String(a).split('.').map(Number),y=String(b).split('.').map(Number);for(let i=0;i<Math.max(x.length,y.length);i++){const d=(x[i]||0)-(y[i]||0);if(d)return d>0?1:-1;}return 0;};
const aktifDizin=()=>{const y=YEREL();return fs.existsSync(path.join(y,'index.html'))&&cmp(surumOf(y),surumOf(GOMULU))>=0?y:GOMULU;};
let win=null,kok=null;
function pencere(){kok=aktifDizin();
  win=new BrowserWindow({width:1600,height:900,minWidth:1024,minHeight:640,backgroundColor:'#07080c',show:false,title:'Ötüken',icon:path.join(__dirname,'ikon.png'),autoHideMenuBar:true,
    webPreferences:{preload:path.join(__dirname,'preload.js'),contextIsolation:true,backgroundThrottling:false,spellcheck:false}});
  Menu.setApplicationMenu(null);
  win.once('ready-to-show',()=>{win.maximize();win.show();});
  win.webContents.setWindowOpenHandler(({url})=>{shell.openExternal(url);return {action:'deny'};});
  win.webContents.on('before-input-event',(e,i)=>{if(i.type!=='keyDown')return;if(i.key==='F11'){win.setFullScreen(!win.isFullScreen());e.preventDefault();}
    if(i.key==='F12'&&i.control&&i.shift)win.webContents.toggleDevTools();if(i.key==='F5'&&i.control){win.webContents.reloadIgnoringCache();e.preventDefault();}});
  win.webContents.on('render-process-gone',(e,d)=>{if(d.reason!=='clean-exit')setTimeout(()=>{try{win.reload();}catch(_){}},800);});
  win.loadURL('oyun://app/index.html'+(GUVENLI?'?guvenli=1':''));}
app.on('child-process-gone',(e,d)=>{if(d.type==='GPU'&&d.reason!=='clean-exit'&&!GUVENLI){const r=dialog.showMessageBoxSync({type:'warning',title:'Ötüken',message:'Ekran kartı sürücüsü yanıt vermedi.',detail:'Oyun güvenli modda (yazılım çizimiyle) yeniden açılsın mı? Ekran kartı sürücünü güncellemen önerilir.',buttons:['Güvenli modda aç','Kapat']});
  if(r===0){app.relaunch({args:process.argv.slice(1).concat(['--guvenli'])});}app.exit(0);}});
const TUR_={'.html':'text/html; charset=utf-8','.js':'text/javascript; charset=utf-8','.json':'application/json','.css':'text/css','.png':'image/png','.jpg':'image/jpeg','.webp':'image/webp','.svg':'image/svg+xml','.ogg':'audio/ogg','.mp3':'audio/mpeg','.wav':'audio/wav','.woff2':'font/woff2','.woff':'font/woff','.ttf':'font/ttf','.glb':'model/gltf-binary','.txt':'text/plain; charset=utf-8'};
app.whenReady().then(()=>{
  // file protocol (the newer protocol.handle path rejects some renderer request headers with non-Latin characters)
  protocol.registerFileProtocol('oyun',(req,cb)=>{try{const u=new URL(req.url);let p=decodeURIComponent(u.pathname);if(p==='/'||!p)p='/index.html';
      const k=path.normalize(kok||aktifDizin());let f=path.normalize(path.join(k,p));if(!f.startsWith(k))return cb({statusCode:403});
      if(!fs.existsSync(f)){const g=path.normalize(path.join(GOMULU,p));if(g.startsWith(path.normalize(GOMULU))&&fs.existsSync(g))f=g;else return cb({statusCode:404});}
      cb({path:f,headers:{'Cache-Control':'no-cache'}});}catch(e){cb({statusCode:500});}});
  pencere();});
app.on('second-instance',()=>{if(win){if(win.isMinimized())win.restore();win.focus();}});
app.on('window-all-closed',()=>app.quit());
// ---- güncelleme ----
async function uzakManifest(){const r=await net.fetch(SITE+'surum.json?t='+Date.now(),{cache:'no-store'});if(!r.ok)throw new Error('sunucu '+r.status);return r.json();}
ipcMain.handle('otk:surum',()=>surumOf(kok||aktifDizin()));
ipcMain.handle('otk:tamekran',()=>{if(win)win.setFullScreen(!win.isFullScreen());});
ipcMain.handle('otk:denetle',async()=>{try{const m=await uzakManifest();if(cmp(m.surum,surumOf(kok||aktifDizin()))>0)return {surum:m.surum,notlar:m.notlar||'',zorunlu:!!m.zorunlu};}catch(e){}return null;});
let guncelleniyor=false;
ipcMain.handle('otk:guncelle',async()=>{if(guncelleniyor)return {hata:'zaten güncelleniyor'};guncelleniyor=true;
  try{const m=await uzakManifest();const hedef=YEREL(),gecici=hedef+'.yeni';fs.rmSync(gecici,{recursive:true,force:true});fs.mkdirSync(gecici,{recursive:true});const eski=kok||aktifDizin();
    for(const d of m.dosyalar||[]){const rel=d.yol.replace(/\\/g,'/');if(rel.includes('..'))continue;const out=path.join(gecici,rel);fs.mkdirSync(path.dirname(out),{recursive:true});
      const mevcut=path.join(eski,rel);let ayni=false;if(fs.existsSync(mevcut)){const h=crypto.createHash('sha256').update(fs.readFileSync(mevcut)).digest('hex');ayni=h===d.sha256;}
      if(ayni){fs.copyFileSync(mevcut,out);continue;}
      const r=await net.fetch(SITE+rel.split('/').map(encodeURIComponent).join('/')+'?v='+encodeURIComponent(m.surum),{cache:'no-store'});if(!r.ok)throw new Error(rel+' indirilemedi ('+r.status+')');
      const buf=Buffer.from(await r.arrayBuffer());const h=crypto.createHash('sha256').update(buf).digest('hex');if(d.sha256&&h!==d.sha256)throw new Error(rel+' bozuk indi');fs.writeFileSync(out,buf);}
    fs.writeFileSync(path.join(gecici,'surum.json'),JSON.stringify(m,null,1));
    // diğer küçük dosyalar (manifestte olmayanlar) eski kopyadan taşınır
    const kopyala=(a,b)=>{for(const n of fs.readdirSync(a,{withFileTypes:true})){const s=path.join(a,n.name),t=path.join(b,n.name);if(fs.existsSync(t))continue;if(n.isDirectory()){fs.mkdirSync(t,{recursive:true});kopyala(s,t);}else fs.copyFileSync(s,t);}};kopyala(eski,gecici);
    fs.rmSync(hedef,{recursive:true,force:true});fs.renameSync(gecici,hedef);kok=hedef;guncelleniyor=false;setTimeout(()=>win&&win.webContents.reloadIgnoringCache(),300);return {ok:true};}
  catch(e){guncelleniyor=false;return {hata:String(e.message||e)};}});
