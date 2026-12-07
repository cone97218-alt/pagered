// Persistent preferences & per-chat reading positions (IndexedDB primary + localStorage sync)

const store = (() => {
  let dbPromise = null;
  let state = Object.assign({}, DEFAULT_PREFS);
  let positions = {};
  let hasLocalMutation = false;
  const listeners = new Set();

  function clampNum(val, min, max, fallback) {
    if (val === null || val === undefined || val === '') return fallback;
    const n = Number(val);
    return Number.isFinite(n) ? Math.min(max, Math.max(min, n)) : fallback;
  }

  function openKV() {
    if (dbPromise) return dbPromise;
    dbPromise = new Promise((resolve, reject) => {
      try {
        const idb = host.indexedDB || window.indexedDB;
        if (!idb) return reject(new Error('No IDB'));
        const req = idb.open(IDB_NAME, 1);
        req.onupgradeneeded = () => {
          if (!req.result.objectStoreNames.contains(IDB_STORE)) {
            req.result.createObjectStore(IDB_STORE);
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

  async function idbGet(key) {
    try {
      const db = await openKV();
      return await new Promise((resolve, reject) => {
        const tx = db.transaction(IDB_STORE, 'readonly');
        const req = tx.objectStore(IDB_STORE).get(key);
        req.onsuccess = () => resolve(req.result ?? null);
        req.onerror = () => reject(req.error);
      });
    } catch {
      return null;
    }
  }

  async function idbSet(key, val) {
    try {
      const db = await openKV();
      await new Promise((resolve, reject) => {
        const tx = db.transaction(IDB_STORE, 'readwrite');
        tx.objectStore(IDB_STORE).put(val, key);
        tx.oncomplete = () => resolve();
        tx.onerror = () => reject(tx.error);
      });
    } catch {}
  }

  function sanitizePrefs(raw) {
    const out = Object.assign({}, DEFAULT_PREFS);
    if (!raw || typeof raw !== 'object') return out;
    for (const k of PERSIST_KEYS) {
      if (raw[k] !== undefined) out[k] = raw[k];
    }
    if (out.visualMode !== 'theme' && out.visualMode !== 'pure') out.visualMode = 'theme';
    if (!THEME_FLIP_MODES.some((m) => m.id === out.themeFlipMode)) out.themeFlipMode = 'slide';
    if (!PURE_FLIP_MODES.some((m) => m.id === out.pureFlipMode)) out.pureFlipMode = 'curl';
    if (!ALIGN_MODES.some((m) => m.id === out.pureAlign)) out.pureAlign = 'justify';
    if (!ALIGN_MODES.some((m) => m.id === out.themeAlign)) out.themeAlign = 'left';
    if (!TOOL_CALL_MODES.some((m) => m.id === out.toolCallMode)) out.toolCallMode = 'skip';
    if (!BADGE_STYLES.some((m) => m.id === out.themeBadgeStyle)) out.themeBadgeStyle = 'pill';
    if (!CENTER_TAP_ACTIONS.some((m) => m.id === out.centerTapAction)) out.centerTapAction = 'panel';

    out.purePaper = normalizeHex(out.purePaper) || DEFAULT_PREFS.purePaper;
    out.pureInk = normalizeHex(out.pureInk) || DEFAULT_PREFS.pureInk;
    out.pureQuote = normalizeHex(out.pureQuote) || DEFAULT_PREFS.pureQuote;
    out.pureFontSize = clampNum(out.pureFontSize, 12, 32, DEFAULT_PREFS.pureFontSize);
    out.pureLineHeight = clampNum(out.pureLineHeight, 1.2, 2.6, DEFAULT_PREFS.pureLineHeight);
    out.pureParaGap = clampNum(out.pureParaGap, 0, 2.4, DEFAULT_PREFS.pureParaGap);
    out.pureLetterSpacing = clampNum(out.pureLetterSpacing, -1, 6, DEFAULT_PREFS.pureLetterSpacing);
    if (!FONT_WEIGHTS.some((w) => w.id === out.pureFontWeight)) out.pureFontWeight = 'normal';
    out.purePadX = clampNum(out.purePadX, 8, 64, DEFAULT_PREFS.purePadX);
    out.purePadY = clampNum(out.purePadY, 0, 64, DEFAULT_PREFS.purePadY);

    out.themeFontSize = clampNum(out.themeFontSize, 12, 32, DEFAULT_PREFS.themeFontSize);
    out.themeLineHeight = clampNum(out.themeLineHeight, 1.2, 2.6, DEFAULT_PREFS.themeLineHeight);
    out.themeParaGap = clampNum(out.themeParaGap, 0, 2.4, DEFAULT_PREFS.themeParaGap);
    out.themeLetterSpacing = clampNum(out.themeLetterSpacing, -1, 6, DEFAULT_PREFS.themeLetterSpacing);
    if (!FONT_WEIGHTS.some((w) => w.id === out.themeFontWeight)) out.themeFontWeight = 'normal';
    out.themePadTop = clampNum(out.themePadTop, 0, 120, DEFAULT_PREFS.themePadTop);
    out.themePadBottom = clampNum(out.themePadBottom, 0, 120, DEFAULT_PREFS.themePadBottom);
    out.themePadLeft = clampNum(out.themePadLeft, -24, 48, DEFAULT_PREFS.themePadLeft);
    out.themePadRight = clampNum(out.themePadRight, -24, 48, DEFAULT_PREFS.themePadRight);
    out.statusScale = clampNum(out.statusScale, 0.35, 1, DEFAULT_PREFS.statusScale);
    if (!out.customFonts || typeof out.customFonts !== 'object' || Array.isArray(out.customFonts)) {
      out.customFonts = {};
    }

    if (!out.pureBgColors || typeof out.pureBgColors !== 'object' || Array.isArray(out.pureBgColors)) {
      out.pureBgColors = {};
    }
    return out;
  }

  // Synchronous hydrate from localStorage so boot has zero flash
  try {
    const rawPrefs = host.localStorage?.getItem(LS_PREFS_KEY);
    if (rawPrefs) state = sanitizePrefs(JSON.parse(rawPrefs));
  } catch {}
  try {
    const rawPos = host.localStorage?.getItem(LS_POS_KEY);
    if (rawPos) {
      const parsed = JSON.parse(rawPos);
      if (parsed && typeof parsed === 'object') positions = parsed;
    }
  } catch {}

  function persistPrefs() {
    const payload = {};
    for (const k of PERSIST_KEYS) payload[k] = state[k];
    idbSet(KEY_PREFS, payload).catch(() => {});
    try { host.localStorage?.setItem(LS_PREFS_KEY, JSON.stringify(payload)); } catch {}
  }

  let posSaveTimer = null;
  function persistPositions() {
    if (posSaveTimer) host.clearTimeout(posSaveTimer);
    posSaveTimer = host.setTimeout(() => {
      posSaveTimer = null;
      const entries = Object.entries(positions);
      if (entries.length > MAX_SAVED_CHATS) {
        entries.sort((a, b) => (b[1]?.updatedAt || 0) - (a[1]?.updatedAt || 0));
        positions = Object.fromEntries(entries.slice(0, MAX_SAVED_CHATS));
      }
      idbSet(KEY_POSITIONS, positions).catch(() => {});
      try { host.localStorage?.setItem(LS_POS_KEY, JSON.stringify(positions)); } catch {}
    }, 300);
  }

  addCleanup(() => {
    if (posSaveTimer) {
      host.clearTimeout(posSaveTimer);
      posSaveTimer = null;
    }
  });

  async function hydrateFromIDB() {
    const [savedPrefs, savedPos] = await Promise.all([
      idbGet(KEY_PREFS),
      idbGet(KEY_POSITIONS),
    ]);
    if (lifecycle.disposed) return;
    let changed = false;
    if (!hasLocalMutation && savedPrefs && typeof savedPrefs === 'object') {
      const next = sanitizePrefs(savedPrefs);
      if (JSON.stringify(next) !== JSON.stringify(state)) {
        state = next;
        changed = true;
      }
    }
    if (savedPos && typeof savedPos === 'object') {
      positions = Object.assign({}, savedPos, positions);
    }
    if (changed) emit(PERSIST_KEYS);
  }

  function emit(changedKeys) {
    listeners.forEach((fn) => {
      try { fn(state, changedKeys); } catch (e) {
        console.warn('[ST-PageRed] Store listener error:', e);
      }
    });
  }

  function get() {
    return state;
  }

  function update(patch) {
    if (!patch || typeof patch !== 'object') return;
    const changedKeys = [];
    for (const key of Object.keys(patch)) {
      if (!PERSIST_KEYS.includes(key)) continue;
      if (state[key] !== patch[key]) {
        state[key] = patch[key];
        changedKeys.push(key);
      }
    }
    if (!changedKeys.length) return;
    hasLocalMutation = true;
    state = sanitizePrefs(state);
    persistPrefs();
    emit(changedKeys);
  }

  function getEffectivePureColors() {
    if (state.pureBgEnabled && state.pureBgId) {
      const pair = state.pureBgColors?.[state.pureBgId];
      if (pair) {
        return {
          ink: normalizeHex(pair.ink) || state.pureInk,
          quote: normalizeHex(pair.quote) || state.pureQuote,
        };
      }
    }
    return { ink: state.pureInk, quote: state.pureQuote };
  }

  function setEffectivePureColor(key, hex) {
    const norm = normalizeHex(hex);
    if (!norm) return;
    if (key === 'paper') {
      update({ purePaper: norm });
      return;
    }
    if (key === 'ink' || key === 'quote') {
      if (state.pureBgEnabled && state.pureBgId) {
        const map = Object.assign({}, state.pureBgColors);
        const cur = Object.assign({ ink: state.pureInk, quote: state.pureQuote }, map[state.pureBgId]);
        cur[key] = norm;
        map[state.pureBgId] = cur;
        update({ pureBgColors: map });
      } else {
        update(key === 'ink' ? { pureInk: norm } : { pureQuote: norm });
      }
    }
  }

  function getPosition(chatKey) {
    return positions[chatKey] || null;
  }

  function setPosition(chatKey, mesId, page, extra = null) {
    if (!chatKey) return;
    positions[chatKey] = {
      mesId: String(mesId),
      page: Math.max(0, Number(page) || 0),
      ratio: Number.isFinite(extra?.ratio) ? Math.max(0, Math.min(1, extra.ratio)) : 0,
      scrollTop: Number.isFinite(extra?.scrollTop) ? Math.max(0, Math.round(extra.scrollTop)) : 0,
      updatedAt: Date.now(),
    };
    persistPositions();
  }

  function subscribe(fn) {
    listeners.add(fn);
    return () => listeners.delete(fn);
  }

  return {
    get,
    update,
    subscribe,
    hydrateFromIDB,
    getEffectivePureColors,
    setEffectivePureColor,
    getPosition,
    setPosition,
    idbGet,
    idbSet,
  };
})();
