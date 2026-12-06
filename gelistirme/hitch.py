import time,json,sys
from playwright.sync_api import sync_playwright
q=sys.argv[1] if len(sys.argv)>1 else 'orta'; cls=sys.argv[2] if len(sys.argv)>2 else 'war'
CFG="try{localStorage.setItem('ejder-diyari-cfg',JSON.stringify({quality:'%s',zoom:1.8,autoRes:false,pitch:.5}))}catch(e){}"%q
HOOK="""(()=>{Error.stackTraceLimit=60;window.__H=[];window.__CP=0;const C0=R3.compile.bind(R3);R3.compile=function(a,b,c){const p0=(R3.info.programs||[]).length;const r=C0(a,b,c);window.__CP+=(R3.info.programs||[]).length-p0;return r;};
 const fr=frame;frame=function(t){const p0=(R3.info.programs||[]).length,cp0=window.__CP,t0=R3.info.memory.textures,g0=R3.info.memory.geometries,m0=PM.ev.model,j0=performance.now();fr(t);const js=performance.now()-j0;
 const PR=R3.info.programs||[];const dpAll=PR.length-p0,dc=window.__CP-cp0,dp=dpAll-dc,dt=R3.info.memory.textures-t0,dg=R3.info.memory.geometries-g0,dm=PM.ev.model-m0;
 if(dpAll||dt>0||dm||dg>20||js>60)window.__H.push({ph:window.__PH,dp,dc,dt,dg,dm,js:Math.round(js),pn:[]});};window.__OB={};const RB=R3.renderBufferDirect.bind(R3);R3.renderBufferDirect=function(cam,sc,geo,mat,obj,grp){const p0=R3.info.programs.length;RB(cam,sc,geo,mat,obj,grp);if(R3.info.programs.length>p0){let ch=[],o=obj;for(let i=0;i<6&&o;i++){ch.push((o.name||o.type)+(o.userData&&o.userData.noSnow?'*':''));o=o.parent;}const k=window.__PH+' '+mat.type+(mat.normalMap?'+N':'')+(mat.map?'+map':'')+(mat.onBeforeCompile&&mat.onBeforeCompile.toString().length>40?'+obc':'')+(obj.isSkinnedMesh?'+skin':'')+(obj.isInstancedMesh?'+inst':'')+' sh='+(sc===SC?'main':'other')+' rt='+(R3.getRenderTarget()?'rt':'scr')+' | '+ch.join('<');window.__OB[k]=(window.__OB[k]||0)+1;}};return 1})()"""
with sync_playwright() as p:
    b=p.chromium.launch(args=['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader'])
    pg=b.new_page(viewport={'width':960,'height':600});errs=[];pg.on('pageerror',lambda e:errs.append(str(e)));pg.route('**/rest/v1/**',lambda r,q:r.abort());pg.add_init_script(CFG)
    pg.goto('http://localhost:8830/index.html?dbg')
    for i in range(160):
        if pg.evaluate("()=>!!document.querySelector('[data-menu=new]')"):break
        time.sleep(1)
    pg.evaluate("()=>document.querySelector('[data-menu=new]').click()");time.sleep(1)
    pg.evaluate("(c)=>document.querySelector('[data-cls='+c+']').click()",cls);time.sleep(1)
    pg.evaluate("()=>document.querySelector('#btnStart').click()");time.sleep(2)
    pg.evaluate("()=>{const c=document.querySelector('[data-chan=\"1\"]');c&&c.click()}");time.sleep(3)
    pg.evaluate("()=>{const s=document.querySelector('#introSkip');s&&s.click();const o=document.querySelector('#chOk');o&&o.click();const c=document.querySelector('#chapter');if(c){c.hidden=true;c.style.display='none';}}");time.sleep(8)
    t0=time.time()
    for i in range(120):
        if pg.evaluate("()=>{const e=document.getElementById('pfload');return !!e&&e.classList.contains('off')}"):break
        time.sleep(1)
    print('warm secs',round(time.time()-t0))
    pg.evaluate("()=>__g.ev("+json.dumps(HOOK)+")")
    def ph(n):pg.evaluate("(n)=>{window.__PH=n}",n)
    ph('walk-village');pg.keyboard.down('KeyW');time.sleep(6);pg.keyboard.up('KeyW')
    ph('fields');pg.evaluate("()=>__g.tp(212,186)");time.sleep(6)
    ph('forest-fight');pg.evaluate("()=>__g.tp(176,140)");time.sleep(3);pg.keyboard.down('Space');time.sleep(6);pg.keyboard.up('Space')
    ph('skills');
    for k in ['Digit1','Digit2','Digit3','Digit4']:pg.keyboard.press(k);time.sleep(1.5)
    ph('inv');pg.keyboard.press('KeyI');time.sleep(2);pg.keyboard.press('KeyI');pg.keyboard.press('KeyC');time.sleep(2);pg.keyboard.press('KeyC')
    ph('village2');pg.evaluate("()=>__g.tp(221,133)");time.sleep(6)
    ph('zone3');pg.evaluate("()=>__g.tp(240,200)");time.sleep(6)
    ph('mount');pg.evaluate("()=>__g.ev('P.horse=true;P.lvl=20;')");pg.keyboard.press('KeyH');time.sleep(2);pg.keyboard.down('KeyD');time.sleep(5);pg.keyboard.up('KeyD')
    ph('outer');pg.evaluate("()=>__g.tp(296,132)");time.sleep(6)
    H=pg.evaluate("()=>__g.ev('JSON.stringify(window.__H)')")
    H=json.loads(H) if isinstance(H,str) else H
    from collections import defaultdict
    agg=defaultdict(lambda:[0,0,0,0,0,0])
    for h in H:
        a=agg[h['ph']];a[0]+=1;a[1]+=h['dp'];a.append(h.get('dc',0));a[2]+=max(0,h['dt']);a[3]+=h['dm'];a[4]+=max(0,h['dg']);a[5]=max(a[5],h['js'])
    [print('BIG',h['ph'],h['js'],'p',h['dp'],'m',h['dm'],'t',h['dt'],'g',h['dg']) for h in H if h['js']>70]
    [print('  P',n) for h in H if h['ph'] in ('forest-fight','inv') for n in h['pn']]
    print('phase: frames,SYNCprograms,textures,models,geos,maxjs')
    for k,v in agg.items():print(k,v)
    OB=pg.evaluate("()=>__g.ev('JSON.stringify(window.__OB)')");OB=json.loads(OB) if isinstance(OB,str) else OB
    for k,v in sorted(OB.items(),key=lambda x:-x[1]):print('OBJ',v,k[:260])
    LS=pg.evaluate("()=>__g.ev('JSON.stringify(window.__LS)')");LS=json.loads(LS) if isinstance(LS,str) else LS
    import re
    agg={}
    for k,v in LS.items():
        ph=k.split(' ')[0];fr=[m for m in re.findall(r'at (\S+) \(http://localhost:8830/index.html[^:]*:(\d+)',k)][:6]
        key=ph+' '+' < '.join(f+':'+l for f,l in fr);agg[key]=agg.get(key,0)+v
    for k,v in sorted(agg.items(),key=lambda x:-x[1]):print('LINK',v,k[:400])
    print('total programs',pg.evaluate("()=>__g.ev('R3.info.programs.length')"))
    print(errs[:3]);b.close()
