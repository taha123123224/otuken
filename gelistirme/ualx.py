# Mesh-less GLB with chosen animation clips (rotation channels; pelvis translation), CC0 Quaternius UAL
import json,struct,sys,re
src,out,*keep=sys.argv[1:]
d=open(src,'rb').read();l=struct.unpack('<I',d[12:16])[0];J=json.loads(d[20:20+l]);bo=20+l;bl=struct.unpack('<I',d[bo:bo+4])[0];BIN=d[bo+8:bo+8+bl]
CS={5126:4,5123:2,5121:1,5125:4};NC={'SCALAR':1,'VEC3':3,'VEC4':4}
nb=bytearray();acc=[];bvs=[];amap={}
def cp(i):
  if i in amap:return amap[i]
  a=J['accessors'][i];bv=J['bufferViews'][a['bufferView']];n=a['count']*NC[a['type']]*CS[a['componentType']]
  st=bv.get('byteOffset',0)+a.get('byteOffset',0);raw=BIN[st:st+n]
  while len(nb)%4:nb.append(0)
  bvs.append({'buffer':0,'byteOffset':len(nb),'byteLength':n});nb.extend(raw)
  na={k:v for k,v in a.items() if k not in('bufferView','byteOffset')};na['bufferView']=len(bvs)-1;acc.append(na);amap[i]=len(acc)-1;return amap[i]
nodes=[{k:v for k,v in n.items() if k not in('mesh','skin')} for n in J['nodes']]
anims=[]
for A in J['animations']:
  if A['name'] not in keep:continue
  S=[];C=[]
  for c in A['channels']:
    nm=J['nodes'][c['target']['node']].get('name','');p=c['target']['path']
    if re.search(r'_0[1234]_[lr]$|leaf',nm) or p=='scale' or (p=='translation' and nm not in('pelvis','root')):continue
    s=A['samplers'][c['sampler']];S.append({'input':cp(s['input']),'output':cp(s['output']),'interpolation':s.get('interpolation','LINEAR')});C.append({'sampler':len(S)-1,'target':c['target']})
  anims.append({'name':A['name'],'samplers':S,'channels':C})
while len(nb)%4:nb.append(0)
N={'asset':{'version':'2.0','generator':'otuken ualx'},'scene':0,'scenes':J['scenes'],'nodes':nodes,'animations':anims,'accessors':acc,'bufferViews':bvs,'buffers':[{'byteLength':len(nb)}]}
js=json.dumps(N,separators=(',',':')).encode();js+=b' '*((4-len(js)%4)%4)
o=struct.pack('<III',0x46546C67,2,12+8+len(js)+8+len(nb))+struct.pack('<II',len(js),0x4E4F534A)+js+struct.pack('<II',len(nb),0x004E4942)+bytes(nb)
open(out,'wb').write(o);print(out,len(o),[a['name'] for a in anims])
