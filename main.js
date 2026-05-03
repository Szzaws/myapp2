const { app, BrowserWindow, shell } = require('electron');
const path = require('path');

/**
 * إعدادات "ميلو كاشير" الاحترافية
 * تم التعطيل لتجنب المربعات السوداء والوميض في أجهزة الكاشير
 */
app.disableHardwareAcceleration();

function createWindow() {
  // إنشاء نافذة البرنامج الرئيسية
  const win = new BrowserWindow({
    width: 1280,
    height: 800,
    show: false, // لا تظهر النافذة إلا بعد الجاهزية التامة لمنع الوميض الأبيض
    backgroundColor: '#ffffff',
    autoHideMenuBar: true, // إخفاء شريط القوائم العلوي تلقائياً
    icon: path.join(__dirname, 'atr.ico'), // أيقونة البرنامج الرسمية
    webPreferences: {
      nodeIntegration: true,
      contextIsolation: false,
      // تفعيل الميزات الضرورية لدعم الطباعة والمعاينة دون أخطاء
      nativeWindowOpen: true, 
      nodeIntegrationInSubFrames: true,
      spellcheck: false
    }
  });

  // حذف القائمة العلوية نهائياً لضمان مظهر رسمي وفخم (Fakhama)
  win.setMenu(null);

  // تحميل ملف الواجهة الأساسي
  win.loadFile(path.join(__dirname, 'index.html'));

  // إظهار النافذة فقط عندما تكون جاهزة تماماً
  win.once('ready-to-show', () => {
    win.show();
    win.focus();
  });

  /**
   * معالجة فتح نوافذ جديدة (مثل نافذة الطباعة)
   * هذا يضمن أن أوامر الطباعة تفتح في نافذة نظيفة تدعم النظام
   */
  win.webContents.setWindowOpenHandler(({ url }) => {
    return { action: 'allow' };
  });
}

// تشغيل التطبيق عند الجاهزية
app.whenReady().then(() => {
  createWindow();

  app.on('activate', () => {
    if (BrowserWindow.getAllWindows().length === 0) {
      createWindow();
    }
  });
});

// إغلاق البرنامج تماماً عند إغلاق النوافذ (للويندوز)
app.on('window-all-closed', () => {
  if (process.platform !== 'darwin') {
    app.quit();
  }
});