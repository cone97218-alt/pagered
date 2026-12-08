// Built-in themed confirmation modal (zero native alert/confirm/prompt)

const readerModals = (() => {
  let root = null;
  let resolveCurrent = null;
  let cancelValue = false;

  function settlePending() {
    if (resolveCurrent) {
      const fn = resolveCurrent;
      const val = cancelValue;
      resolveCurrent = null;
      fn(val);
    }
  }

  function ensureRoot() {
    if (root && root.isConnected) return root;
    root = doc.createElement('div');
    root.id = MODAL_ROOT_ID;
    ['pointerdown', 'mousedown', 'touchstart', 'click'].forEach((evt) => {
      root.addEventListener(evt, (e) => {
        e.stopPropagation();
        if (evt === 'click' && e.target === root) close(cancelValue);
      });
    });
    doc.body.appendChild(root);
    return root;
  }

  function close(result) {
    if (!root) return;
    root.classList.remove('is-open');
    host.setTimeout(() => {
      if (root && !root.classList.contains('is-open')) {
        root.classList.remove('is-visible');
      }
    }, 180);
    const fn = resolveCurrent;
    resolveCurrent = null;
    if (fn) fn(result);
  }

  function resolvePanelSkin() {
    const p = store.get();
    if (p.panelSkin && p.panelSkin !== 'auto') return p.panelSkin;
    return p.visualMode === 'pure' ? 'pure' : 'theme';
  }

  function openConfirm({ title = '确认操作', message = '', confirmText = '确认', cancelText = '取消', danger = false } = {}) {
    settlePending();
    cancelValue = false;
    const el = ensureRoot();
    el.setAttribute('data-str-ui-skin', resolvePanelSkin());
    el.innerHTML = `
      <div class="str-modal-card" role="dialog" aria-modal="true">
        <div class="str-modal-title">${escapeHtml(title)}</div>
        <div class="str-modal-msg">${escapeHtml(message)}</div>
        <div class="str-modal-actions">
          <button type="button" class="str-modal-btn" data-act="cancel">${escapeHtml(cancelText)}</button>
          <button type="button" class="str-modal-btn ${danger ? 'is-danger' : 'is-primary'}" data-act="ok">${escapeHtml(confirmText)}</button>
        </div>
      </div>
    `;
    el.querySelector('[data-act="cancel"]')?.addEventListener('click', () => close(false));
    el.querySelector('[data-act="ok"]')?.addEventListener('click', () => close(true));

    el.classList.add('is-visible');
    void el.offsetWidth;
    el.classList.add('is-open');

    return new Promise((resolve) => {
      resolveCurrent = resolve;
    });
  }

  function openFontImport() {
    settlePending();
    cancelValue = null;
    const el = ensureRoot();
    el.setAttribute('data-str-ui-skin', resolvePanelSkin());
    el.innerHTML = `
      <div class="str-modal-card" role="dialog" aria-modal="true">
        <div class="str-modal-title">导入网络字体</div>
        <div class="str-field-stack">
          <textarea class="str-textarea" data-fi-code placeholder="粘贴字体链接或 CSS 代码"></textarea>
          <input type="text" class="str-text-input" data-fi-name placeholder="显示名称">
          <input type="text" class="str-text-input" data-fi-fam placeholder="字体族名">
        </div>
        <div class="str-modal-actions">
          <button type="button" class="str-modal-btn" data-act="cancel">取消</button>
          <button type="button" class="str-modal-btn is-primary" data-act="ok">导入</button>
        </div>
      </div>
    `;
    const codeInp = el.querySelector('[data-fi-code]');
    const nameInp = el.querySelector('[data-fi-name]');
    const famInp = el.querySelector('[data-fi-fam]');
    codeInp?.addEventListener('input', () => {
      const parsed = fontManager.parseFontSnippet(codeInp.value);
      if (parsed.family) {
        if (!famInp.value) famInp.value = parsed.family;
        if (!nameInp.value) nameInp.value = parsed.family;
      }
    });
    el.querySelector('[data-act="cancel"]')?.addEventListener('click', () => close(null));
    el.querySelector('[data-act="ok"]')?.addEventListener('click', () => {
      const raw = codeInp.value.trim();
      if (!raw) {
        notify('warning', '请粘贴字体链接或代码');
        return;
      }
      close({ raw, name: nameInp.value.trim(), family: famInp.value.trim() });
    });

    el.classList.add('is-visible');
    void el.offsetWidth;
    el.classList.add('is-open');

    return new Promise((resolve) => {
      resolveCurrent = resolve;
    });
  }

  function openFontPicker({ selectedValue = 'inherit', onSelect, onDelete, onImportFile, onImportUrl } = {}) {
    settlePending();
    cancelValue = null;
    const el = ensureRoot();
    el.setAttribute('data-str-ui-skin', resolvePanelSkin());

    let activeCat = 'all';
    let query = '';
    let currentVal = selectedValue || 'inherit';
    let armedKey = null;
    let armTimer = null;

    el.innerHTML = `
      <div class="str-fp-card" role="dialog" aria-modal="true">
        <div class="str-fp-head">
          <div class="str-fp-title-wrap">
            <span class="str-fp-title">选择字体</span>
            <span class="str-fp-count" data-fp-count></span>
          </div>
          <div class="str-head-right">
            <button type="button" class="str-fp-restore" data-fp-restore style="display:none;">恢复内置</button>
            <button type="button" class="str-icon-btn" data-fp-close title="关闭"><i class="fa-solid fa-xmark"></i></button>
          </div>
        </div>
        <div class="str-fp-search">
          <i class="fa-solid fa-magnifying-glass"></i>
          <input type="text" data-fp-search placeholder="搜索字体" autocomplete="off" spellcheck="false">
        </div>
        <div class="str-fp-cats" data-fp-cats>
          ${FONT_CATEGORIES.map((c) => `<button type="button" class="str-fp-cat ${c.id === 'all' ? 'is-active' : ''}" data-fp-cat="${c.id}">${c.label}</button>`).join('')}
        </div>
        <div class="str-fp-scroll">
          <div class="str-fp-grid" data-fp-grid></div>
        </div>
        <div class="str-fp-foot">
          <button type="button" class="str-fp-foot-btn" data-fp-act="file"><i class="fa-solid fa-file-import"></i><span>本地字体</span></button>
          <button type="button" class="str-fp-foot-btn" data-fp-act="url"><i class="fa-solid fa-code"></i><span>网络字体</span></button>
        </div>
      </div>
    `;

    const gridEl = el.querySelector('[data-fp-grid]');
    const countEl = el.querySelector('[data-fp-count]');
    const restoreBtn = el.querySelector('[data-fp-restore]');
    const searchInp = el.querySelector('[data-fp-search]');

    const renderGrid = () => {
      const allOpts = fontManager.getFontOptions();
      if (restoreBtn) {
        const hasHidden = (store.get().hiddenFonts || []).length > 0;
        restoreBtn.style.display = hasHidden ? '' : 'none';
      }
      const q = query.trim().toLowerCase();
      const filtered = allOpts.filter((o) => {
        if (activeCat !== 'all') {
          if (o.value === 'inherit') return false;
          if (o.cat !== activeCat) return false;
        }
        if (q) {
          return o.label.toLowerCase().includes(q)
            || o.value.toLowerCase().includes(q)
            || (o.catLabel && o.catLabel.toLowerCase().includes(q));
        }
        return true;
      });
      if (countEl) countEl.textContent = `${allOpts.length} 款`;
      if (!filtered.length) {
        gridEl.innerHTML = `<div class="str-fp-empty">${activeCat === 'custom' ? '暂无自定义字体' : '未找到匹配字体'}</div>`;
        return;
      }
      gridEl.innerHTML = filtered.map((o) => {
        const isAct = o.value === currentVal;
        const isArmed = o.deletable && armedKey === o.value;
        return `
          <div class="str-fp-item ${isAct ? 'is-active' : ''}" role="button" tabindex="0" data-fp-val="${escapeHtml(o.value)}">
            <div class="str-fp-item-top">
              <span class="str-fp-name">${escapeHtml(o.label)}</span>
              ${isAct ? '<i class="fa-solid fa-check str-fp-check"></i>' : ''}
            </div>
            <div class="str-fp-item-bot">
              <span class="str-fp-tag">${escapeHtml(o.catLabel || '字体')}</span>
              ${o.deletable
                ? `<button type="button" class="str-fp-del ${isArmed ? 'is-armed' : ''}" data-fp-del="${escapeHtml(o.value)}">${isArmed ? '确认' : '<i class="fa-solid fa-trash"></i>'}</button>`
                : ''}
            </div>
          </div>
        `;
      }).join('');
    };

    renderGrid();

    el.querySelector('[data-fp-close]')?.addEventListener('click', () => close(currentVal));
    restoreBtn?.addEventListener('click', () => {
      fontManager.restoreHiddenFonts();
      notify('success', '已恢复全部内置字体');
      renderGrid();
    });
    searchInp?.addEventListener('keydown', (e) => e.stopPropagation());
    searchInp?.addEventListener('input', () => {
      query = searchInp.value;
      renderGrid();
    });

    el.querySelector('[data-fp-cats]')?.addEventListener('click', (e) => {
      const btn = e.target.closest('[data-fp-cat]');
      if (!btn) return;
      activeCat = btn.dataset.fpCat;
      el.querySelectorAll('[data-fp-cat]').forEach((b) => b.classList.toggle('is-active', b === btn));
      renderGrid();
    });

    gridEl?.addEventListener('click', async (e) => {
      const delBtn = e.target.closest('[data-fp-del]');
      if (delBtn) {
        e.stopPropagation();
        const val = delBtn.dataset.fpDel;
        if (armedKey !== val) {
          armedKey = val;
          if (armTimer) host.clearTimeout(armTimer);
          armTimer = host.setTimeout(() => { armedKey = null; renderGrid(); }, 3000);
          renderGrid();
          return;
        }
        armedKey = null;
        if (armTimer) { host.clearTimeout(armTimer); armTimer = null; }
        await onDelete?.(val);
        if (currentVal === val) currentVal = 'inherit';
        renderGrid();
        return;
      }
      const item = e.target.closest('[data-fp-val]');
      if (!item) return;
      currentVal = item.dataset.fpVal;
      onSelect?.(currentVal);
      renderGrid();
    });

    el.querySelector('[data-fp-act="file"]')?.addEventListener('click', () => {
      close(null);
      onImportFile?.();
    });
    el.querySelector('[data-fp-act="url"]')?.addEventListener('click', () => {
      close(null);
      onImportUrl?.();
    });

    el.classList.add('is-visible');
    void el.offsetWidth;
    el.classList.add('is-open');

    return new Promise((resolve) => {
      resolveCurrent = resolve;
    });
  }

  // === Pure header button picker ===
  // Left column: our own reader actions. Right: the full button catalog exposed by
  // ST-QuickMenu — floor bar / wand / hamburger / QR, plus its builtin & custom actions.
  // Nothing is merged: every detected button is listed exactly as it exists.
  const HEADER_SOURCE_LABELS = {
    mesbar: '楼层按钮',
    wand: '魔法棒',
    hamburger: '汉堡菜单',
    qr: 'QR 栏',
    builtin: '消息菜单 · 内置动作',
    custom: '消息菜单 · 自定义动作',
    menu: '消息菜单',
  };
  const HEADER_SOURCE_ORDER = ['mesbar', 'wand', 'hamburger', 'qr', 'builtin', 'custom', 'menu'];

  function pickerContext() {
    const mes = doc.querySelector('#chat .mes[data-str-active="1"]') || doc.querySelector('#chat .mes:last-of-type');
    const parsed = mes ? Number(mes.getAttribute('mesid')) : NaN;
    const mesId = Number.isFinite(parsed) ? parsed : null;
    const isUser = Boolean(mes && mes.getAttribute('is_user') === 'true');
    const isLatest = Boolean(mes && mes.classList.contains('last_mes'));
    return {
      hasMessage: Boolean(mes && mesId != null),
      mesId,
      mesEl: mes,
      isLatest,
      isUser,
      isLatestAi: isLatest && !isUser,
    };
  }

  function collectCatalogEntries() {
    const api = host.STQuickMenu;
    if (!api) return null;
    const ctx = pickerContext();
    if (typeof api.listButtons === 'function') {
      try {
        return (api.listButtons(ctx) || []).map((b) => ({
          token: b.id,
          source: b.source || 'menu',
          label: b.label || b.id,
          icon: b.icon || 'fa-solid fa-circle',
          hidden: Boolean(b.hidden),
          inMenu: Boolean(b.inMenu),
          stable: b.stable !== false,
          external: Boolean(b.external),
        }));
      } catch {
        return [];
      }
    }
    if (typeof api.listActions === 'function') {
      try {
        return (api.listActions(ctx) || []).map((a) => {
          const token = String(a.token || '');
          const source = token.startsWith('builtin:') ? 'builtin' : (token.startsWith('custom:') ? 'custom' : 'menu');
          return {
            token,
            source,
            label: a.label || token,
            icon: a.icon || 'fa-solid fa-circle',
            hidden: false,
            inMenu: true,
            stable: true,
          };
        });
      } catch {
        return [];
      }
    }
    return null;
  }

  function catalogItemHtml(entry) {
    const tags = [];
    if (entry.inMenu) tags.push('<em class="str-hp-tag">菜单</em>');
    if (entry.hidden) tags.push('<em class="str-hp-tag is-hidden">已隐藏</em>');
    if (entry.external) {
      tags.push(`<em class="str-hp-tag is-external">${entry.stable ? '外部' : '外部·按文字'}</em>`);
    }
    const glyph = entry.icon ? '' : (Array.from(String(entry.label || '?'))[0] || '?');
    const iconHtml = entry.icon
      ? `<i class="${escapeHtml(entry.icon)}"></i>`
      : `<span class="str-hp-glyph">${escapeHtml(glyph)}</span>`;
    return `<button type="button" class="str-hp-item" data-hp-token="${escapeHtml(entry.token)}">
      ${iconHtml}
      <span class="str-hp-name">${escapeHtml(entry.label)}</span>
      ${tags.join('')}
    </button>`;
  }

  function openHeaderActionPicker({ existing = [], onPick = null } = {}) {
    settlePending();
    cancelValue = null;
    const el = ensureRoot();
    el.setAttribute('data-str-ui-skin', resolvePanelSkin());
    const catalog = collectCatalogEntries();
    const chosen = Array.isArray(existing) ? existing.slice() : [];
    const max = MAX_HEADER_BUTTONS;
    // 有 onPick 时保持弹窗打开、连续添加；没有则维持旧行为（选中即关闭并返回）
    const continuous = typeof onPick === 'function';

    el.innerHTML = `
      <div class="str-hp-card" role="dialog" aria-modal="true">
        <div class="str-hp-head">
          <span class="str-hp-title">添加顶栏按钮 <span class="str-hp-count" data-hp-count></span></span>
          <button type="button" class="str-icon-btn" data-hp-close title="关闭"><i class="fa-solid fa-xmark"></i></button>
        </div>
        <div class="str-hp-search">
          <i class="fa-solid fa-magnifying-glass"></i>
          <input type="text" data-hp-search placeholder="搜索按钮" autocomplete="off" spellcheck="false">
        </div>
        <div class="str-hp-scroll" data-hp-scroll></div>
        <div class="str-hp-hint">${continuous ? '选中的按钮会立即加入顶栏，弹窗保持打开，可连续添加；点右上角关闭。' : ''}消息菜单按钮直接调用「消息操作菜单」的动作，名称与图标实时读取；「外部」是扩展直接塞进 QR 栏的按钮，稳定身份取自它的 id/data 属性，只有「外部·按文字」才会因改名失效。</div>
      </div>
    `;

    const scroll = el.querySelector('[data-hp-scroll]');
    const search = el.querySelector('[data-hp-search]');
    const countEl = el.querySelector('[data-hp-count]');
    let query = '';

    const render = () => {
      const q = query.trim().toLowerCase();
      const usedBuiltin = new Set(chosen.filter((e) => e.type === 'builtin').map((e) => e.id));
      const usedTokens = new Set(chosen.filter((e) => e.type === 'stqm').map((e) => e.token));
      const builtins = HEADER_BUILTIN_ACTIONS.filter((a) => !usedBuiltin.has(a.id));
      const entries = catalog ? catalog.filter((e) => e.token && !usedTokens.has(e.token)) : [];
      const full = chosen.length >= max;
      const keepTop = scroll.scrollTop;
      const parts = [];

      if (full) {
        parts.push(`<div class="str-hp-empty">已达到 ${max} 个上限，请先在面板里移除一个再继续添加。</div>`);
      }

      if (builtins.length) {
        const shown = builtins.filter((a) => !q || `${a.label} ${a.id}`.toLowerCase().includes(q));
        if (shown.length) {
          parts.push(`<div class="str-hp-group">阅读器内置</div>
            <div class="str-hp-grid">
              ${shown.map((a) => `<button type="button" class="str-hp-item" data-hp-builtin="${a.id}"><i class="${a.icon}"></i><span class="str-hp-name">${escapeHtml(a.label)}</span></button>`).join('')}
            </div>`);
        }
      }

      if (catalog === null) {
        parts.push('<div class="str-hp-empty">未检测到「消息操作菜单」(st-menu) 脚本，只能使用上方内置动作。</div>');
      } else {
        const groups = new Map();
        for (const entry of entries) {
          if (q && !`${entry.label} ${entry.token} ${HEADER_SOURCE_LABELS[entry.source] || entry.source}`.toLowerCase().includes(q)) continue;
          if (!groups.has(entry.source)) groups.set(entry.source, []);
          groups.get(entry.source).push(entry);
        }
        const order = [...HEADER_SOURCE_ORDER, ...[...groups.keys()].filter((s) => !HEADER_SOURCE_ORDER.includes(s))];
        for (const source of order) {
          const list = groups.get(source);
          if (!list || !list.length) continue;
          parts.push(`<div class="str-hp-group">${escapeHtml(HEADER_SOURCE_LABELS[source] || source)}</div>
            <div class="str-hp-grid">${list.map(catalogItemHtml).join('')}</div>`);
        }
        if (!parts.length) parts.push('<div class="str-hp-empty">没有匹配的按钮</div>');
      }

      scroll.innerHTML = parts.join('');
      scroll.scrollTop = keepTop;
      if (countEl) countEl.textContent = `${chosen.length}/${max}`;
    };

    render();

    search?.addEventListener('input', () => {
      query = search.value;
      render();
    });

    const addEntry = (entry) => {
      if (chosen.length >= max) {
        notify('warning', `最多添加 ${max} 个顶栏按钮`);
        return;
      }
      if (!continuous) {
        close(entry);
        return;
      }
      const keyOf = (item) => (item.type === 'builtin' ? `builtin:${item.id}` : `stqm:${item.token}`);
      const nextKey = keyOf(entry);
      if (chosen.some((item) => keyOf(item) === nextKey)) return;
      chosen.push(entry);
      try { onPick(entry); } catch (err) { console.error('[ST-PageRed] onPick failed:', err); }
      render();
    };

    scroll?.addEventListener('click', (e) => {
      const tokenBtn = e.target.closest('[data-hp-token]');
      if (tokenBtn) {
        addEntry({ type: 'stqm', token: tokenBtn.dataset.hpToken });
        return;
      }
      const builtinBtn = e.target.closest('[data-hp-builtin]');
      if (builtinBtn) addEntry({ type: 'builtin', id: builtinBtn.dataset.hpBuiltin });
    });

    el.querySelector('[data-hp-close]')?.addEventListener('click', () => close(null));

    el.classList.add('is-visible');
    void el.offsetWidth;
    el.classList.add('is-open');

    return new Promise((resolve) => {
      resolveCurrent = resolve;
    });
  }

  function isOpen() {
    return Boolean(root && root.classList.contains('is-open'));
  }

  onHost(doc, 'keydown', (e) => {
    if (e.key === 'Escape' && isOpen()) {
      e.preventDefault();
      e.stopPropagation();
      close(cancelValue);
    }
  });

  addCleanup(() => {
    settlePending();
    root?.remove();
    root = null;
  });

  return { openConfirm, openFontImport, openFontPicker, openHeaderActionPicker, isOpen };
})();
