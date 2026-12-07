// On-demand Font Manager (Builtin ZeoSeven fonts + IndexedDB local fonts + Custom URL/@font-face)

const fontManager = (() => {
  const fontStore = createIDBStore(FONT_DB_NAME, FONT_DB_STORE, 'id');
  let applySeq = 0;
  let lastAppliedSig = null;
  const activeBlobUrls = new Map();

  async function saveLocalFont(id, arrayBuffer, mime = 'font/ttf') {
    await fontStore.put({ id, data: arrayBuffer, mime, updatedAt: Date.now() });
    if (activeBlobUrls.has(id)) {
      try { host.URL.revokeObjectURL(activeBlobUrls.get(id)); } catch {}
      activeBlobUrls.delete(id);
    }
    return true;
  }

  async function getLocalFontBlobUrl(id) {
    if (activeBlobUrls.has(id)) return activeBlobUrls.get(id);
    try {
      const record = await fontStore.get(id);
      if (!record || !record.data) return null;
      const blob = record.data instanceof Blob
        ? record.data
        : new host.Blob([record.data], { type: record.mime || 'font/ttf' });
      const url = host.URL.createObjectURL(blob);
      activeBlobUrls.set(id, url);
      return url;
    } catch {
      return null;
    }
  }

  async function deleteLocalFont(id) {
    if (activeBlobUrls.has(id)) {
      try { host.URL.revokeObjectURL(activeBlobUrls.get(id)); } catch {}
      activeBlobUrls.delete(id);
    }
    try { await fontStore.del(id); } catch {}
  }

  function parseFontSnippet(raw) {
    const input = String(raw || '').trim();
    let url = '';
    let family = '';
    let fontFaceCss = '';

    const linkMatch = input.match(/<link[^>]+href=["']([^"']+)["'][^>]*>/i);
    if (linkMatch) url = linkMatch[1].trim();

    if (!url) {
      const impMatch = input.match(/@import\s+(?:url\(['"]?([^"')]+)['"]?\)|['"]([^'"]+)['"]);?/i);
      if (impMatch) url = (impMatch[1] || impMatch[2]).trim();
    }
    if (!url && /^https?:\/\/\S+$/i.test(input)) url = input;

    const famMatch = input.match(/font-family\s*:\s*([^;}\r\n]+)/i);
    if (famMatch) family = famMatch[1].split(',')[0].replace(/['"]/g, '').trim();

    if (/@font-face/i.test(input)) {
      const faces = input.match(/@font-face\s*\{[\s\S]*?\}/gi);
      if (faces && faces.length) {
        fontFaceCss = faces.join('\n\n');
        if (!family) {
          const sub = fontFaceCss.match(/font-family\s*:\s*([^;}\r\n]+)/i);
          if (sub) family = sub[1].split(',')[0].replace(/['"]/g, '').trim();
        }
      }
    }

    if (!family && url) {
      const gMatch = url.match(/[?&]family=([^&:+]+)/i);
      if (gMatch) family = decodeURIComponent(gMatch[1]).replace(/\+/g, ' ').trim();
    }

    return { url, family, fontFaceCss };
  }

  function buildFontStack(familyVal) {
    if (!familyVal || familyVal === 'inherit') return '';
    const clean = String(familyVal).replace(/['"]/g, '').trim();
    const isSerif = /mincho|serif|song|ming|kai|fangsong|oldsong|wenkai|扁舟|明朝|宋体|楷体|仿宋/i.test(clean);
    const fb = isSerif
      ? '"Noto Serif SC", "Source Han Serif SC", "Songti SC", "SimSun", serif'
      : '-apple-system, BlinkMacSystemFont, "PingFang SC", "Microsoft YaHei", sans-serif';
    return `"${clean}", ${fb}`;
  }

  function getFontOptions() {
    const opts = [{ value: 'inherit', label: '系统默认', cat: 'default', catLabel: '默认', deletable: false }];
    const catMap = Object.fromEntries(FONT_CATEGORIES.map((c) => [c.id, c.label]));
    const hiddenSet = new Set(store.get().hiddenFonts || []);
    Object.values(BUILTIN_FONTS).forEach((f) => {
      if (hiddenSet.has(f.family)) return;
      opts.push({
        value: f.family,
        label: f.name,
        cat: f.cat || 'serif',
        catLabel: catMap[f.cat] || '字体',
        deletable: true,
        isBuiltin: true,
      });
    });
    const custom = store.get().customFonts || {};
    Object.entries(custom).forEach(([key, data]) => {
      if (!data || typeof data !== 'object') return;
      opts.push({
        value: data.family || key,
        label: data.name || key,
        cat: 'custom',
        catLabel: data.storage === 'idb' ? '本地' : '网络',
        key,
        deletable: true,
        isBuiltin: false,
      });
    });
    return opts;
  }

  function getFontDisplayMeta(familyVal) {
    if (!familyVal || familyVal === 'inherit') return { label: '系统默认', catLabel: '默认' };
    const found = getFontOptions().find((o) => o.value === familyVal);
    if (found) return { label: found.label, catLabel: found.catLabel };
    return { label: String(familyVal), catLabel: '自定' };
  }

  const NOT_ICON = ':not([class*="fa-"]):not(.fa):not(.fas):not(.far):not(.fab):not(.fal):not(.fad):not(.material-icons):not([class*="material-symbols"]):not(.glyphicon)';

  function buildFontOverrideCss(_isPure, fontStack) {
    if (!fontStack) return '';
    // Apply globally (including Welcome Page, chat, status cards, menus, panels) while strictly preserving icon fonts
    return `
html, body {
  --mainFontFamily: ${fontStack} !important;
}
html body,
html body ${NOT_ICON},
html body #sheld,
html body #sheld #chat,
html body #sheld #chat ${NOT_ICON},
html body #sheld .str-chat-clone,
html body #sheld .str-chat-clone ${NOT_ICON},
html body #sheld .str-turn-layer ${NOT_ICON},
html body #str-badge {
  font-family: ${fontStack} !important;
}
`;
  }

  async function applyActiveFont() {
    const seq = ++applySeq;
    const prefs = store.get();
    const isPure = prefs.visualMode === 'pure';
    const activeFamily = isPure ? prefs.pureFontFamily : prefs.themeFontFamily;
    const fontStack = buildFontStack(activeFamily);
    const custom = prefs.customFonts || {};

    let remoteUrl = '';
    let inlineCss = '';

    if (activeFamily && activeFamily !== 'inherit') {
      if (BUILTIN_FONTS[activeFamily]) {
        remoteUrl = BUILTIN_FONTS[activeFamily].url;
      } else {
        const entry = Object.entries(custom).find(([k, v]) => k === activeFamily || v?.family === activeFamily);
        if (entry) {
          const [key, data] = entry;
          if (data.storage === 'idb') {
            const blobUrl = await getLocalFontBlobUrl(key);
            if (blobUrl) {
              const ext = (data.ext || 'ttf').toLowerCase();
              const fmt = ext === 'woff2' ? 'woff2' : (ext === 'woff' ? 'woff' : (ext === 'otf' ? 'opentype' : 'truetype'));
              inlineCss = `@font-face {\n  font-family: "${data.family || key}";\n  src: url("${blobUrl}") format("${fmt}");\n  font-display: swap;\n}`;
            }
          } else if (data.url) {
            remoteUrl = data.url;
          } else if (data.css) {
            inlineCss = data.css;
          }
        }
      }
    }

    if (lifecycle.disposed || seq !== applySeq) return;

    const sig = `${remoteUrl}\0${inlineCss}\0${fontStack}`;
    if (sig === lastAppliedSig && (!fontStack || doc.getElementById(STYLE_FONT_ID))) {
      return;
    }
    lastAppliedSig = sig;

    let linkEl = doc.getElementById(LINK_FONT_ID);
    if (remoteUrl) {
      if (!linkEl) {
        linkEl = doc.createElement('link');
        linkEl.id = LINK_FONT_ID;
        linkEl.rel = 'stylesheet';
        (doc.head || doc.documentElement).appendChild(linkEl);
      }
      if (linkEl.getAttribute('href') !== remoteUrl) linkEl.href = remoteUrl;
    } else if (linkEl) {
      linkEl.remove();
    }

    const overrideCss = buildFontOverrideCss(isPure, fontStack);
    const finalCss = [inlineCss, overrideCss].filter(Boolean).join('\n');
    const styleEl = trackStyle(STYLE_FONT_ID, finalCss);
    // Keep font override stylesheet at the very end of <head> so it always wins cascade order
    if (styleEl && doc.head && doc.head.lastElementChild !== styleEl) {
      doc.head.appendChild(styleEl);
    }
  }

  async function importFile(file, displayName) {
    if (file.size > 50 * 1024 * 1024) throw new Error('字体文件不能超过 50MB');
    const name = String(displayName || file.name.replace(/\.[^/.]+$/, '')).trim();
    if (!name) throw new Error('请输入字体名称');
    const ext = (file.name.split('.').pop() || 'ttf').toLowerCase();
    const mimeMap = { ttf: 'font/ttf', otf: 'font/otf', woff: 'font/woff', woff2: 'font/woff2' };
    const buf = await file.arrayBuffer();
    await saveLocalFont(name, buf, mimeMap[ext] || 'font/ttf');

    const nextFonts = Object.assign({}, store.get().customFonts, {
      [name]: { name, family: name, storage: 'idb', ext },
    });
    const isPure = store.get().visualMode === 'pure';
    store.update(Object.assign(
      { customFonts: nextFonts },
      isPure ? { pureFontFamily: name } : { themeFontFamily: name }
    ));
    await applyActiveFont();
    return name;
  }

  async function importSnippet(rawCode, displayName, familyName) {
    const parsed = parseFontSnippet(rawCode);
    const name = String(displayName || parsed.family || '').trim();
    const family = String(familyName || parsed.family || name).replace(/['"]/g, '').trim();
    if (!name || !family) throw new Error('请填写字体名称与字族');

    const entry = {
      name,
      family,
      url: parsed.url || undefined,
      css: parsed.fontFaceCss || (parsed.url ? '' : String(rawCode).trim()),
    };
    const nextFonts = Object.assign({}, store.get().customFonts, { [name]: entry });
    const isPure = store.get().visualMode === 'pure';
    store.update(Object.assign(
      { customFonts: nextFonts },
      isPure ? { pureFontFamily: family } : { themeFontFamily: family }
    ));
    await applyActiveFont();
    return name;
  }

  async function removeFont(familyVal) {
    if (!familyVal || familyVal === 'inherit') return false;
    if (BUILTIN_FONTS[familyVal]) {
      const hidden = Array.from(new Set([...(store.get().hiddenFonts || []), familyVal]));
      const patch = { hiddenFonts: hidden };
      if (store.get().pureFontFamily === familyVal) patch.pureFontFamily = 'inherit';
      if (store.get().themeFontFamily === familyVal) patch.themeFontFamily = 'inherit';
      store.update(patch);
      await applyActiveFont();
      return true;
    }
    const custom = Object.assign({}, store.get().customFonts);
    const found = Object.entries(custom).find(([k, v]) => k === familyVal || v?.family === familyVal);
    if (!found) return false;
    const [key, data] = found;
    if (data?.storage === 'idb') await deleteLocalFont(key);
    delete custom[key];
    const patch = { customFonts: custom };
    if (store.get().pureFontFamily === familyVal || store.get().pureFontFamily === key) patch.pureFontFamily = 'inherit';
    if (store.get().themeFontFamily === familyVal || store.get().themeFontFamily === key) patch.themeFontFamily = 'inherit';
    store.update(patch);
    await applyActiveFont();
    return true;
  }

  function restoreHiddenFonts() {
    store.update({ hiddenFonts: [] });
  }

  addCleanup(() => {
    doc.getElementById(LINK_FONT_ID)?.remove();
    activeBlobUrls.forEach((url) => {
      try { host.URL.revokeObjectURL(url); } catch {}
    });
    activeBlobUrls.clear();
  });

  return {
    getFontOptions,
    getFontDisplayMeta,
    buildFontStack,
    parseFontSnippet,
    applyActiveFont,
    importFile,
    importSnippet,
    removeFont,
    restoreHiddenFonts,
  };
})();
