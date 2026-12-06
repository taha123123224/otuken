import * as ResEdit from 'resedit';import * as PE from 'pe-library';import fs from 'fs';
const [exe,ico]=process.argv.slice(2);const data=fs.readFileSync(exe);const e=PE.NtExecutable.from(data,{ignoreCert:true});const res=PE.NtExecutableResource.from(e);
const iconFile=ResEdit.Data.IconFile.from(fs.readFileSync(ico));
ResEdit.Resource.IconGroupEntry.replaceIconsForResource(res.entries,1,1033,iconFile.icons.map(i=>i.data));
const vi=ResEdit.Resource.VersionInfo.fromEntries(res.entries)[0];
vi.setStringValues({lang:1033,codepage:1200},{ProductName:'Ötüken',FileDescription:'Ötüken',CompanyName:'Taha Aydoğdu',OriginalFilename:'Otuken.exe',InternalName:'Otuken',LegalCopyright:'Taha Aydoğdu'});
vi.setFileVersion(2,0,0,0,1033);vi.setProductVersion(2,0,0,0,1033);vi.outputToResourceEntries(res.entries);
res.outputResource(e);fs.writeFileSync(exe,Buffer.from(e.generate()));console.log('ok');
