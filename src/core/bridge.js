// Public window.STReader API & automatic integration with ST-Catalog (menunew)

const ecosystemBridge = (() => {
  let catalogHookTimer = null;
  let catalogHookTries = 0;

  function tryHookCatalog() {
    const cat = host.STCatalog;
    if (!cat || typeof cat !== 'object') return false;

    if (typeof cat.setJumpHandler === 'function') {
      cat.setJumpHandler((mesId, opts) => {
        if (!readerEngine.getStatus().enabled) return false;
        return readerEngine.jumpToMessage(mesId, opts);
      });
    }

    if (typeof cat.setMarkFocusHandler === 'function') {
      cat.setMarkFocusHandler((mesEl, markEl) => {
        if (!readerEngine.getStatus().enabled) return false;
        return readerEngine.focusMark(mesEl, markEl);
      });
    }

    return true;
  }

  function setupCatalogBridge() {
    if (tryHookCatalog()) return;
    catalogHookTries = 0;
    catalogHookTimer = host.setInterval(() => {
      if (lifecycle.disposed || tryHookCatalog() || ++catalogHookTries >= 8) {
        host.clearInterval(catalogHookTimer);
        catalogHookTimer = null;
      }
    }, 1200);
  }

  function exposePublicApi() {
    host.STReader = {
      version: '1.0.0',
      buildHash: BUILD_HASH,
      isEnabled: () => readerEngine.getStatus().enabled,
      getVisualMode: () => store.get().visualMode,
      getPurePalette: () => {
        const p = store.get();
        const eff = store.getEffectivePureColors();
        return { paper: p.purePaper, ink: eff.ink, quote: eff.quote, bgEnabled: Boolean(p.pureBgEnabled) };
      },
      setEnabled: (val) => store.update({ enabled: Boolean(val) }),
      setVisualMode: (mode) => {
        if (mode === 'theme' || mode === 'pure') store.update({ visualMode: mode });
      },
      openSettings: () => readerPanel.open(),
      closeSettings: () => readerPanel.close(),
      toggleSettings: () => readerPanel.toggle(),
      jumpToMessage: (mesId, opts) => readerEngine.jumpToMessage(mesId, opts),
      focusMark: (mesEl, markEl) => readerEngine.focusMark(mesEl, markEl),
      getPosition: () => readerEngine.getReadingPosition(),
      restorePosition: (pos) => readerEngine.restoreReadingPosition(pos),
      turnPage: (dir) => readerEngine.turn(dir > 0 ? 1 : -1, false),
      goEdge: (edge, scope) => readerEngine.goEdge(edge, scope),
      relayout: () => readerEngine.layout(),
      getStatus: () => readerEngine.getStatus(),
      onChange: (fn) => readerEngine.onChange(fn),
      checkUpdate: () => hotReload.checkAndReload({ manual: true }),
    };
  }

  function init() {
    exposePublicApi();
    setupCatalogBridge();
  }

  addCleanup(() => {
    if (catalogHookTimer) {
      host.clearInterval(catalogHookTimer);
      catalogHookTimer = null;
    }
    try {
      if (host.STCatalog && typeof host.STCatalog.setJumpHandler === 'function') {
        host.STCatalog.setJumpHandler(null);
      }
      if (host.STCatalog && typeof host.STCatalog.setMarkFocusHandler === 'function') {
        host.STCatalog.setMarkFocusHandler(null);
      }
    } catch {}
    try {
      if (host.STReader && host.STReader.buildHash === BUILD_HASH) {
        delete host.STReader;
      }
    } catch {}
  });

  return { init };
})();
