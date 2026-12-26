/* ===== JS Analyze — Electron main ===== */
const { app, BrowserWindow, Menu, dialog, session, shell, ipcMain } = require('electron');
const path = require('path');
const fs = require('fs');

app.setName('Sangbaryar');

function createWindow() {
  const win = new BrowserWindow({
    width: 1380,
    height: 880,
    minWidth: 1000,
    minHeight: 640,
    show: false,
    autoHideMenuBar: true,
    backgroundColor: '#0b0c0e',
    title: 'JS Analyze | آنالیز تولید و انبار',
    icon: path.join(__dirname, '..', 'icons', 'icon.ico'),
    webPreferences: {
      contextIsolation: true,
      nodeIntegration: false,
      preload: path.join(__dirname, 'preload.js'),
      spellcheck: false
    }
  });

  Menu.setApplicationMenu(null);

  // ذخیره مستقیم فایل (PDF گزارش‌ها و پشتیبان) با دیالوگ Save — مسیر مطمئن در ویندوز
  ipcMain.handle('save-file', async (e, name, b64) => {
    // حالت تست خودکار (بدون دیالوگ) برای اعتبارسنجی E2E
    const autoDir = process.env.SANGBARYAR_AUTOSAVE_DIR;
    if (autoDir) {
      const p2 = path.join(autoDir, name);
      fs.writeFileSync(p2, Buffer.from(b64 || '', 'base64'));
      return p2;
    }
    const w = BrowserWindow.fromWebContents(e.sender);
    const isPdf = /\.pdf$/i.test(name || '');
    const r = await dialog.showSaveDialog(w, {
      title: 'ذخیره فایل',
      defaultPath: name,
      filters: isPdf
        ? [{ name: 'PDF', extensions: ['pdf'] }]
        : [{ name: 'JSON', extensions: ['json'] }]
    });
    if (r.canceled || !r.filePath) return '';
    fs.writeFileSync(r.filePath, Buffer.from(b64 || '', 'base64'));
    // PDF گزارش‌ها بلافاصله باز می‌شود تا کاربر از درست ذخیره شدن مطمئن شود
    if (isPdf) shell.openPath(r.filePath).catch(() => {});
    return r.filePath;
  });

  // پشتیبان: هر دانلود دیگری هم با دیالوگ Save ذخیره می‌شود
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
