/* ===== سنگبریار — Electron main ===== */
const { app, BrowserWindow, Menu, dialog, session, shell } = require('electron');
const path = require('path');

app.setName('Sangbaryar');

function createWindow() {
  const win = new BrowserWindow({
    width: 1380,
    height: 880,
    minWidth: 1000,
    minHeight: 640,
    show: false,
    autoHideMenuBar: true,
    backgroundColor: '#eef2f8',
    title: 'سنگبریار | مدیریت کارخانه سنگبری',
    icon: path.join(__dirname, '..', 'icons', 'icon.ico'),
    webPreferences: {
      contextIsolation: true,
      nodeIntegration: false,
      spellcheck: false
    }
  });

  Menu.setApplicationMenu(null);

  // ذخیره گزارش‌های PDF و فایل‌های پشتیبان با دیالوگ Save
  win.webContents.session.on('will-download', (event, item) => {
    event.preventDefault();
    const mime = item.getMimeType() || '';
    const isPdf = mime.indexOf('pdf') >= 0;
    dialog.showSaveDialog(win, {
      title: 'ذخیره فایل',
      defaultPath: item.getFilename(),
      filters: isPdf
        ? [{ name: 'PDF', extensions: ['pdf'] }]
        : [{ name: 'JSON', extensions: ['json'] }]
    }).then(r => {
      if (!r.canceled && r.filePath) item.setSavePath(r.filePath);
    });
  });

  // باز کردن لینک‌های خارجی در مرورگر (در صورت وجود)
  win.webContents.setWindowOpenHandler(({ url }) => {
    shell.openExternal(url);
    return { action: 'deny' };
  });

  win.loadFile(path.join(__dirname, '..', 'index.html'));
  win.once('ready-to-show', () => win.show());
}

app.whenReady().then(() => {
  createWindow();
  app.on('activate', () => {
    if (BrowserWindow.getAllWindows().length === 0) createWindow();
  });
});

app.on('window-all-closed', () => {
  app.quit();
});
