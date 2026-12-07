// Host entry points: #extensionsMenu (default) and optional #qr--bar button (no floating ball)

const hostEntries = (() => {
  let entryObserver = null;

  function syncExtMenu() {
    const menu = doc.getElementById('extensionsMenu');
    if (!menu) return;
    const existing = doc.getElementById(EXT_MENU_ITEM_ID);
    if (existing && menu.contains(existing)) return;
    if (existing) existing.remove();

    const item = doc.createElement('div');
    item.id = EXT_MENU_ITEM_ID;
    item.className = 'list-group-item flex-container flexGap5 interactable';
    item.tabIndex = 0;
    item.setAttribute('role', 'button');
    item.innerHTML = `
      <i class="fa-solid fa-book-open-reader extensionsMenuExtensionButton"></i>
      <span>翻页阅读</span>
    `;
    item.addEventListener('click', (e) => {
      e.preventDefault();
      e.stopPropagation();
      try {
        const extMenuBtn = doc.getElementById('extensionsMenuButton');
        if (extMenuBtn && menu.style.display !== 'none') extMenuBtn.click();
      } catch {}
      readerPanel.open();
    });
    menu.appendChild(item);
  }

  function syncQrButton() {
    const show = Boolean(store.get().showQrEntry);
    const existing = doc.getElementById(QR_BTN_ID);
    if (!show) {
      if (existing) existing.remove();
      return;
    }
    const container = doc.querySelector('#qr--bar .qr--buttons') || doc.getElementById('qr--bar');
    if (!container) return;
    if (existing && container.contains(existing)) return;
    if (existing) existing.remove();

    const btn = doc.createElement('div');
    btn.id = QR_BTN_ID;
    btn.className = 'qr--button menu_button interactable';
    btn.tabIndex = 0;
    btn.setAttribute('role', 'button');
    btn.title = '翻页阅读';
    btn.innerHTML = '<i class="fa-solid fa-book-open-reader"></i>';
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      e.stopPropagation();
      readerPanel.toggle();
    });
    container.prepend(btn);
  }

  function syncAll() {
    syncExtMenu();
    syncQrButton();
  }

  function init() {
    syncAll();
    const target = doc.getElementById('send_form') || doc.body;
    if (target && typeof host.MutationObserver === 'function') {
      let scheduled = false;
      entryObserver = new host.MutationObserver(() => {
        if (scheduled || lifecycle.disposed) return;
        scheduled = true;
        host.setTimeout(() => {
          scheduled = false;
          if (!lifecycle.disposed) syncAll();
        }, 180);
      });
      entryObserver.observe(target, { childList: true, subtree: true });
    }
    store.subscribe((_s, keys) => {
      if (keys.includes('showQrEntry')) {
        syncQrButton();
        if (store.get().showQrEntry && !doc.getElementById(QR_BTN_ID)) {
          notify('info', '当前界面未开启快捷回复栏');
        }
      }
    });
  }

  addCleanup(() => {
    if (entryObserver) {
      try { entryObserver.disconnect(); } catch {}
      entryObserver = null;
    }
    doc.getElementById(EXT_MENU_ITEM_ID)?.remove();
    doc.getElementById(QR_BTN_ID)?.remove();
  });

  return { init, syncAll };
})();
