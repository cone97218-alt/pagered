// Host window bridge, lifecycle management, and shared utilities

const host = (() => {
  try {
    if (window.parent && window.parent !== window && window.parent.document) {
      return window.parent;
    }
  } catch {}
  return window;
})();

const doc = host.document;

// Execute previous runtime cleanup idempotently before booting
try {
  if (typeof host[RUNTIME_SYMBOL] === 'function') {
    host[RUNTIME_SYMBOL]();
  }
} catch (e) {
  console.warn('[ST-PageRed] Previous cleanup failed:', e);
}

const AbortCtrlCtor = host.AbortController || AbortController;
const abortController = new AbortCtrlCtor();

const lifecycle = {
  disposed: false,
  cleanups: [],
  styleIds: new Set(),
};

function addCleanup(fn) {
  if (typeof fn === 'function') lifecycle.cleanups.push(fn);
}

function onHost(target, event, handler, options = false) {
  if (!target || typeof target.addEventListener !== 'function') return;
  const opts = typeof options === 'boolean'
    ? { capture: options, signal: abortController.signal }
    : Object.assign({}, options, { signal: abortController.signal });
  try {
    target.addEventListener(event, handler, opts);
  } catch {
    // Fallback for environments rejecting signal on cross-realm targets
    const fallbackOpts = typeof options === 'boolean' ? options : Object.assign({}, options);
    if (typeof fallbackOpts === 'object') delete fallbackOpts.signal;
    target.addEventListener(event, handler, fallbackOpts);
    addCleanup(() => {
      try { target.removeEventListener(event, handler, fallbackOpts); } catch {}
    });
  }
}

function trackStyle(id, cssText) {
  let el = doc.getElementById(id);
  if (!cssText) {
    if (el) el.remove();
    return null;
  }
  if (!el) {
    el = doc.createElement('style');
    el.id = id;
    el.setAttribute('data-str-managed', '1');
    (doc.head || doc.documentElement).appendChild(el);
  }
  if (el.textContent !== cssText) {
    el.textContent = cssText;
  }
  lifecycle.styleIds.add(id);
  return el;
}

function disposeRuntime() {
  if (lifecycle.disposed) return;
  lifecycle.disposed = true;
  try { abortController.abort(); } catch {}
  for (let i = lifecycle.cleanups.length - 1; i >= 0; i--) {
    try { lifecycle.cleanups[i](); } catch (e) {
      console.warn('[ST-PageRed] Cleanup error:', e);
    }
  }
  lifecycle.cleanups.length = 0;
  lifecycle.styleIds.forEach((id) => {
    try { doc.getElementById(id)?.remove(); } catch {}
  });
  lifecycle.styleIds.clear();
  if (host[RUNTIME_SYMBOL] === disposeRuntime) {
    try { delete host[RUNTIME_SYMBOL]; } catch {}
  }
}

host[RUNTIME_SYMBOL] = disposeRuntime;
window.addEventListener('pagehide', disposeRuntime, { once: true });
window.addEventListener('unload', disposeRuntime, { once: true });

function notify(type, message) {
  try {
    if (host.toastr && typeof host.toastr[type] === 'function') {
      host.toastr[type](message);
      return;
    }
  } catch {}
  console.log(`[ST-PageRed:${type}]`, message);
}

function escapeHtml(str) {
  return String(str ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function normalizeHex(raw) {
  const cleaned = String(raw || '').trim().replace(/^#+/, '');
  if (/^[0-9a-fA-F]{3}$/.test(cleaned)) {
    return '#' + cleaned.split('').map((c) => c + c).join('').toLowerCase();
  }
  if (/^[0-9a-fA-F]{6}$/.test(cleaned)) {
    return '#' + cleaned.toLowerCase();
  }
  return null;
}

function getSTContext() {
  try {
    if (host.SillyTavern && typeof host.SillyTavern.getContext === 'function') {
      return host.SillyTavern.getContext();
    }
  } catch {}
  return null;
}

function getChatKey() {
  try {
    const ctx = getSTContext();
    if (ctx) {
      if (ctx.groupId && ctx.chatId) return `group:${ctx.groupId}:${ctx.chatId}`;
      if (ctx.characterId != null && ctx.chatId) return `char:${ctx.characterId}:${ctx.chatId}`;
      if (ctx.chatId) return `chat:${ctx.chatId}`;
    }
  } catch {}
  return 'default';
}

function createIDBStore(dbName, storeName, keyPath = null) {
  let dbPromise = null;

  function open() {
    if (dbPromise) return dbPromise;
    dbPromise = new Promise((resolve, reject) => {
      try {
        const idb = host.indexedDB || window.indexedDB;
        if (!idb) return reject(new Error('IndexedDB unavailable'));
        const req = idb.open(dbName, 1);
        req.onupgradeneeded = () => {
          if (!req.result.objectStoreNames.contains(storeName)) {
            if (keyPath) req.result.createObjectStore(storeName, { keyPath });
            else req.result.createObjectStore(storeName);
          }
        };
        req.onsuccess = () => resolve(req.result);
        req.onerror = () => reject(req.error);
      } catch (e) {
        reject(e);
      }
    });
    return dbPromise;
  }

  async function get(key) {
    const db = await open();
    return new Promise((resolve, reject) => {
      const tx = db.transaction(storeName, 'readonly');
      const req = tx.objectStore(storeName).get(key);
      req.onsuccess = () => resolve(req.result ?? null);
      req.onerror = () => reject(req.error);
    });
  }

  async function put(val, key) {
    const db = await open();
    return new Promise((resolve, reject) => {
      const tx = db.transaction(storeName, 'readwrite');
      const os = tx.objectStore(storeName);
      if (keyPath) os.put(val);
      else os.put(val, key);
      tx.oncomplete = () => resolve();
      tx.onerror = () => reject(tx.error);
    });
  }

  async function del(key) {
    const db = await open();
    return new Promise((resolve, reject) => {
      const tx = db.transaction(storeName, 'readwrite');
      tx.objectStore(storeName).delete(key);
      tx.oncomplete = () => resolve();
      tx.onerror = () => reject(tx.error);
    });
  }

  return { get, put, del };
}
