const { app, BrowserWindow } = require('electron');
const path = require('path');
const isDev = process.env.NODE_ENV === 'development';

function createWindow() {
  const win = new BrowserWindow({
    width: 1200,
    height: 800,
    webPreferences: {
      nodeIntegration: true,
      contextIsolation: false,
    },
    title: "Easy Return",
    icon: path.join(__dirname, 'dist/favicon.ico')
  });

  const isDevMode = process.env.NODE_ENV && process.env.NODE_ENV.trim() === 'development';

  if (isDevMode) {
    win.loadURL('http://localhost:5173').catch(() => {
      // If server isn't running yet, wait and try once more
      setTimeout(() => win.loadURL('http://localhost:5173'), 2000);
    });
    win.webContents.openDevTools();
  } else {
    win.loadFile(path.join(__dirname, 'dist/index.html'));
  }
  
  win.setMenuBarVisibility(false);
}

app.whenReady().then(() => {
  createWindow();

  app.on('activate', () => {
    if (BrowserWindow.getAllWindows().length === 0) {
      createWindow();
    }
  });
});

app.on('window-all-closed', () => {
  if (process.platform !== 'darwin') {
    app.quit();
  }
});
