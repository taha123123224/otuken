// ================= CS1 v10.31: Yeni Oyun ekranı ve sınıf portreleri Tripo gövdeleriyle =================
// Oluşturma sahnesi, lobi vitrini ve sınıf kartı portreleri artık oyundaki yeni (Tripo) gövdeyi kullanır: her sınıfın
// HD gövdesi (k_<sınıf>) yüklenince sahne ve portreler kendiliğinden yenilenir.
const CS1={g:-1};
function cs1Show(){return state==='create'||state==='menu';}
function cs1Load(){if(typeof tkLoad!=='function'||typeof TK==='undefined')return;for(const c of TK.cls)tkLoad('k_'+c);}
{const bh=buildHuman;buildHuman=function(o){try{if(o&&cs1Show()&&!o.tkf&&!o.monkey&&!o.ghost&&!o.vill&&typeof TK!=='undefined'&&TK.cls.indexOf(o.cls)>=0&&(o.pc||state==='create')){
    const f='k_'+o.cls;if(TK.src[f]){o.pc=1;o.tkf=f;}else tkLoad(f);}}catch(e){}return bh.apply(this,arguments);};}
{const um=useModel;useModel=function(st,key,fn){if(typeof SHOWK!=='undefined'&&st===SHOWK&&typeof key==='string'&&key.slice(0,2)==='S:'&&typeof TK!=='undefined'){
    const c=TK.cls.find(c=>key.indexOf('S:'+c)===0);if(c)key+='|tk'+(TK.src['k_'+c]?1:0);}return um.call(this,st,key,fn);};}
{const gc=goCreate;goCreate=function(){cs1Load();return gc.apply(this,arguments);};}
{const r0=render;render=function(dt){try{if(cs1Show()){if(CS1.g<0)cs1Load();if(typeof PORT!=='undefined'&&state==='create'){
    const n=TK.cls.filter(c=>TK.src['k_'+c]).length;if(n!==CS1.g){CS1.g=n;if(PORT.done&&!PORT.busy){PORT.done=false;PORT.img={};document.querySelectorAll('#clist [data-prev]').forEach(c=>c._port=null);}}}}}catch(e){}return r0.apply(this,arguments);};}

// Karakterlerim açıkken Tripo gövdesi/silahı yüklendikçe kart portreleri yenilenir
{const r0=render;render=function(dt){try{const m=document.getElementById('charsM');if(m&&!m.hidden&&typeof TK!=='undefined'){const g=TK.gen+'/'+(typeof TKW!=='undefined'?TKW.n:0);if(CS1.cg!==g){CS1.cg=g;if(typeof renderChars==='function')renderChars();}}}catch(e){}return r0.apply(this,arguments);};}
