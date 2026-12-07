// IndexedDB local wallpaper storage for Pure Book Mode (max 6 wallpapers, smart compression)

const wallpaperDB = (() => {
  let dbPromise = null;
  let list = [];
  const activeUrls = new Set();

  function openDB() {
    if (dbPromise) return dbPromise;
    dbPromise = new Promise((resolve, reject) => {
      try {
        const idb = host.indexedDB || window.indexedDB;
        if (!idb) return reject(new Error('IndexedDB unavailable'));
        const req = idb.open(ASSET_DB_NAME, 1);
        req.onupgradeneeded = () => {
          if (!req.result.objectStoreNames.contains(ASSET_DB_STORE)) {
            req.result.createObjectStore(ASSET_DB_STORE);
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

  async function dbGet(key) {
    const db = await openDB();
    return new Promise((resolve, reject) => {
      const tx = db.transaction(ASSET_DB_STORE, 'readonly');
      const req = tx.objectStore(ASSET_DB_STORE).get(key);
      req.onsuccess = () => resolve(req.result || null);
      req.onerror = () => reject(req.error);
    });
  }

  async function dbPut(key, val) {
    const db = await openDB();
    return new Promise((resolve, reject) => {
      const tx = db.transaction(ASSET_DB_STORE, 'readwrite');
      tx.objectStore(ASSET_DB_STORE).put(val, key);
      tx.oncomplete = () => resolve();
      tx.onerror = () => reject(tx.error);
    });
  }

  function extractPalette(img) {
    try {
      const w = 32;
      const h = 44;
      const cvs = doc.createElement('canvas');
      cvs.width = w;
      cvs.height = h;
      const ctx = cvs.getContext('2d', { willReadFrequently: true });
      if (!ctx) return null;
      ctx.drawImage(img, 0, 0, w, h);
      const sample = (y0, y1) => {
        const data = ctx.getImageData(0, y0, w, Math.max(1, y1 - y0)).data;
        let r = 0, g = 0, b = 0, c = 0;
        for (let i = 0; i < data.length; i += 4) {
          if (data[i + 3] < 20) continue;
          r += data[i]; g += data[i + 1]; b += data[i + 2]; c++;
        }
        if (!c) return { hex: '#e8edf2', lum: 220 };
        r = Math.round(r / c); g = Math.round(g / c); b = Math.round(b / c);
        return {
          hex: '#' + [r, g, b].map((v) => v.toString(16).padStart(2, '0')).join(''),
          lum: (r * 299 + g * 587 + b * 114) / 1000,
        };
      };
      const topS = sample(0, 6);
      const botS = sample(h - 6, h);
      const midS = sample(6, h - 6);
      return {
        top: topS.hex,
        bot: botS.hex,
        mid: midS.hex,
        topInk: topS.lum < 128 ? '#e6ebf2' : '#2d3540',
        botInk: botS.lum < 128 ? '#e6ebf2' : '#2d3540',
      };
    } catch {
      return null;
    }
  }

  async function prepareEntry(item) {
    const rawUrl = host.URL.createObjectURL(item.blob);
    const img = new host.Image();
    img.src = rawUrl;
    try {
      await img.decode();
    } catch {
      try { host.URL.revokeObjectURL(rawUrl); } catch {}
      throw new Error('图片解码失败');
    }
    const palette = extractPalette(img);
    let finalBlob = item.blob;
    let renderUrl = rawUrl;
    let imgEl = img;
    const nw = img.naturalWidth || 0;
    const nh = img.naturalHeight || 0;
    const maxDim = 1280;
    // Compress only oversized images (> 2MB or > 1280px) to protect mobile WebView VRAM
    if ((item.blob.size > 2 * 1024 * 1024 || nw > maxDim || nh > maxDim) && nw > 0 && nh > 0) {
      try {
        const scale = Math.min(1, maxDim / Math.max(nw, nh));
        const cvs = doc.createElement('canvas');
        cvs.width = Math.max(1, Math.round(nw * scale));
        cvs.height = Math.max(1, Math.round(nh * scale));
        const c2d = cvs.getContext('2d');
        if (c2d) {
          c2d.drawImage(img, 0, 0, cvs.width, cvs.height);
          imgEl = cvs;
          const blob = await new Promise((res) => cvs.toBlob(res, 'image/webp', 0.9));
          if (blob && blob.size < item.blob.size) {
            finalBlob = blob;
            const nextUrl = host.URL.createObjectURL(blob);
            try { host.URL.revokeObjectURL(rawUrl); } catch {}
            renderUrl = nextUrl;
          }
        }
      } catch {}
    }
    activeUrls.add(renderUrl);
    return {
      id: item.id,
      name: item.name || '壁纸',
      blob: finalBlob,
      url: renderUrl,
      imgEl,
      palette,
    };
  }

  async function loadAll() {
    try {
      const saved = await dbGet('list');
      if (!Array.isArray(saved) || !saved.length || lifecycle.disposed) return [];
      const next = [];
      for (const item of saved.slice(0, MAX_WALLPAPERS)) {
        if (lifecycle.disposed) break;
        if (!item || !item.blob) continue;
        try {
          next.push(await prepareEntry(item));
        } catch {}
      }
      if (lifecycle.disposed) {
        revokeAll();
        return [];
      }
      list = next;
      return list;
    } catch {
      return [];
    }
  }

  async function addFile(file) {
    if (list.length >= MAX_WALLPAPERS) throw new Error(`最多保存 ${MAX_WALLPAPERS} 张壁纸`);
    if (file.size > 15 * 1024 * 1024) throw new Error('图片不能超过 15MB');
    const id = (host.crypto && host.crypto.randomUUID) ? host.crypto.randomUUID() : `bg_${Date.now()}`;
    const entry = await prepareEntry({ id, name: file.name, blob: file });
    const next = [...list, entry];
    await dbPut('list', next.map(({ id: i, name: n, blob: b }) => ({ id: i, name: n, blob: b })));
    list = next;
    return entry;
  }

  async function removeById(id) {
    const target = list.find((b) => b.id === id);
    const next = list.filter((b) => b.id !== id);
    await dbPut('list', next.map(({ id: i, name: n, blob: b }) => ({ id: i, name: n, blob: b })));
    if (target) {
      try { host.URL.revokeObjectURL(target.url); } catch {}
      activeUrls.delete(target.url);
    }
    list = next;
    return list;
  }

  function getList() {
    return list;
  }

  function getById(id) {
    return list.find((b) => b.id === id) || null;
  }

  function revokeAll() {
    activeUrls.forEach((u) => {
      try { host.URL.revokeObjectURL(u); } catch {}
    });
    activeUrls.clear();
    list = [];
  }

  addCleanup(revokeAll);

  return { loadAll, addFile, removeById, getList, getById };
})();
