/* ===== سنگبریار — Electron preload (پل امن ذخیره فایل) ===== */
const { contextBridge, ipcRenderer } = require('electron');

contextBridge.exposeInMainWorld('ElectronBridge', {
  saveFile: (name, base64) => ipcRenderer.invoke('save-file', name, base64)
});
