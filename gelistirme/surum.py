# Writes surum.json (the desktop updater's manifest) for the content in a folder.
import sys,os,json,hashlib,datetime
D,V,NOT=sys.argv[1],sys.argv[2],sys.argv[3]
old=json.load(open(os.path.join(D,'surum.json'))) if os.path.exists(os.path.join(D,'surum.json')) else {}
files=['index.html']+(['oyna.html'] if os.path.exists(os.path.join(D,'oyna.html')) else [])+(['site/'+f for f in sorted(os.listdir(os.path.join(D,'site')))] if os.path.isdir(os.path.join(D,'site')) else [])+['veri/'+f for f in sorted(os.listdir(os.path.join(D,'veri')))]+['three.min.js','LISANSLAR.txt']+['fonts/'+f for f in sorted(os.listdir(os.path.join(D,'fonts')))]+['ses/'+f for f in sorted(os.listdir(os.path.join(D,'ses')))]
ds=[]
for f in files:
  b=open(os.path.join(D,f),'rb').read();ds.append({'yol':f,'boyut':len(b),'sha256':hashlib.sha256(b).hexdigest()})
m={'surum':V,'tarih':datetime.datetime.utcnow().strftime('%Y-%m-%dT%H:%M:%S.000Z'),'notlar':NOT,'minUygulama':old.get('minUygulama','9.0.0'),'indir':old.get('indir',''),'dosyalar':ds}
json.dump(m,open(os.path.join(D,'surum.json'),'w'),ensure_ascii=False,indent=1);print('surum.json',V,len(ds),'files')
