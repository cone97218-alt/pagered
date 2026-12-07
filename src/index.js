// Application bootstrap & lifecycle orchestration

(function bootstrap() {
  let bootTimer = null;

  function start() {
    if (lifecycle.disposed) return true;
    const chat = doc.getElementById('chat');
    const sheld = doc.getElementById('sheld');
    if (!chat || !sheld) return false;

    trackStyle(STYLE_UI_ID, buildUiCss());
    readerEngine.init();
    ecosystemBridge.init();
    hostEntries.init();

    // Hydrate IndexedDB preferences & wallpapers asynchronously
    store.hydrateFromIDB().catch(() => {});
    wallpaperDB.loadAll().then(() => {
      if (!lifecycle.disposed) {
        readerEngine.applyAppearance();
        readerPanel.syncUI();
      }
    }).catch(() => {});

    // Restore open panel state after hot-reload
    const reopen = host[REOPEN_KEY];
    if (reopen) {
      try { delete host[REOPEN_KEY]; } catch {}
      if (reopen.wasOpen) {
        host.setTimeout(() => {
          if (!lifecycle.disposed) readerPanel.open();
        }, 60);
      }
      if (reopen.prevHash && reopen.nextHash && reopen.prevHash !== reopen.nextHash) {
        notify('success', `翻页阅读已更新 ${reopen.prevHash} -> ${reopen.nextHash}`);
      }
    }

    return true;
  }

  addCleanup(() => {
    if (bootTimer) {
      host.clearInterval(bootTimer);
      bootTimer = null;
    }
  });

  if (!start()) {
    let tries = 0;
    bootTimer = host.setInterval(() => {
      if (lifecycle.disposed || start() || ++tries >= 60) {
        host.clearInterval(bootTimer);
        bootTimer = null;
      }
    }, 400);
  }
})();
