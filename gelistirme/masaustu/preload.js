// the game talks to the launcher through window.otukenMasaustu (version check + in-place update)
const {contextBridge,ipcRenderer}=require('electron');
contextBridge.exposeInMainWorld('otukenMasaustu',{
  denetle:()=>ipcRenderer.invoke('otk:denetle'),
  guncelle:()=>ipcRenderer.invoke('otk:guncelle'),
  surum:()=>ipcRenderer.invoke('otk:surum'),
  tamEkran:()=>ipcRenderer.invoke('otk:tamekran'),
  steam:false});
