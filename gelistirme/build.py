# Assembles the game: base.html (9.2.0 build) + new modules inserted before the desktop block, version stamp, data scripts.
import sys,re,shutil,os
V=open('/home/claude/src/SURUM').read().strip();SRC='/home/claude/src';OUT=sys.argv[1]
s=open(SRC+'/base.html',encoding='utf-8').read()
mods=[l.strip() for l in open(SRC+'/MODULES').read().split() if l.strip()]
code=''.join(open(os.path.join(SRC,m),encoding='utf-8').read() for m in mods)
mk='// ================= DESKTOP v1'
assert mk in s;s=s.replace(mk,code+mk,1)
a="'seen','story','daily'])o[k]=P[k];"
assert a in s;s=s.replace(a,"'seen','story','daily','look'])o[k]=P[k];")
s=re.sub(r"window\.OTUKEN_SURUM='[0-9.]+'","window.OTUKEN_SURUM='%s'"%V,s)
s=re.sub(r'\?v=[0-9.]+"','?v=%s"'%V,s)
s=s.replace('<script src="veri/hnat.js?v=%s"></script>'%V,'<script src="veri/hnat.js?v=%s"></script>\n<script src="veri/hc.js?v=%s"></script>\n<script src="veri/koy.js?v=%s"></script>\n<script src="veri/mon.js?v=%s"></script>\n<script src="veri/ux.js?v=%s"></script>\n<script src="veri/mx.js?v=%s"></script>'%(V,V,V,V,V,V))
s=s.replace('<script src="veri/sfxb.js?v=%s"></script>'%V,'<script src="veri/sfxb.js?v=%s"></script>\n<script src="veri/sfx2.js?v=%s"></script>'%(V,V))
for p in [f for f in sorted(os.listdir(SRC+'/patches')) if f.endswith('.txt')]:
  for line in open(os.path.join(SRC,'patches',p),encoding='utf-8').read().split('\n=====\n'):
    if not line.strip():continue
    old,new=line.split('\n-----\n');old=old.strip('\n');new=new.strip('\n');assert old in s,(p,old[:80]);s=s.replace(old,new,1)
for p in sorted(os.listdir(SRC+'/patches')):
  if p.endswith('.py'):
    env={'s':s};exec(open(os.path.join(SRC,'patches',p),encoding='utf-8').read(),env);s=env['s']
open(os.path.join(OUT,'index.html'),'w',encoding='utf-8').write(s)
shutil.copy(SRC+'/hc.js',os.path.join(OUT,'veri','hc.js'));shutil.copy(SRC+'/koy.js',os.path.join(OUT,'veri','koy.js'));shutil.copy(SRC+'/mon.js',os.path.join(OUT,'veri','mon.js'));shutil.copy(SRC+'/ux.js',os.path.join(OUT,'veri','ux.js'));shutil.copy(SRC+'/mx.js',os.path.join(OUT,'veri','mx.js'));shutil.copy(SRC+'/sfx2.js',os.path.join(OUT,'veri','sfx2.js'))
import glob as _g
for _f in _g.glob(SRC+'/model/*.glb'):shutil.copy(_f,os.path.join(OUT,'veri',os.path.basename(_f)))
for _f in _g.glob(SRC+'/zt/*.webp'):shutil.copy(_f,os.path.join(OUT,'veri',os.path.basename(_f)))
print('built',V,len(s))
import subprocess
for i,x in enumerate(re.findall(r'<script>(.*?)</script>',s,re.S)):
  open('/tmp/_chk.js','w').write(x);r=subprocess.run(['node','--check','/tmp/_chk.js'],capture_output=True,text=True)
  if r.returncode:print('SYNTAX ERROR in script',i,r.stderr[:600]);sys.exit(1)
print('syntax ok')
# Cinzel display font (SIL OFL 1.1)
fd=os.path.join(OUT,'fonts');css=open(os.path.join(fd,'fonts.css'),encoding='utf-8').read()
for f in os.listdir(SRC+'/fonts_add'):
  if f.endswith('.woff2'):shutil.copy(os.path.join(SRC,'fonts_add',f),os.path.join(fd,f))
if 'Cinzel' not in css:open(os.path.join(fd,'fonts.css'),'w',encoding='utf-8').write(css+'\n'+open(SRC+'/fonts_add/cinzel.css',encoding='utf-8').read())
print('fonts ok')
