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
  // Sources: our own navigation actions + every action exposed by ST-QuickMenu
  // (消息操作菜单: builtin / native menubar / wand / custom slash / custom JS / recorded steps).
  // Only the token is stored — labels and icons are read live from the menu script.
  function collectMenuScriptActions() {
    const api = host.STQuickMenu;
    if (!api || typeof api.listActions !== 'function') return null;
    const mes = doc.querySelector('#chat .mes[data-str-active="1"]') || doc.querySelector('#chat .mes:last-of-type');
    const parsed = mes ? Number(mes.getAttribute('mesid')) : NaN;
    const mesId = Number.isFinite(parsed) ? parsed : null;
    const isUser = Boolean(mes && mes.getAttribute('is_user') === 'true');
    const isLatest = Boolean(mes && mes.classList.contains('last_mes'));
    try {
      return api.listActions({
        hasMessage: Boolean(mes && mesId != null),
        mesId,
        mesEl: mes,
        isLatest,
        isUser,
        isLatestAi: isLatest && !isUser,
      }) || [];
    } catch {
      return [];
    }
  }

  function groupMenuActions(list) {
    const groups = [
      { id: 'builtin', label: '消息菜单 · 内置动作', items: [] },
      { id: 'native', label: '消息菜单 · 原生与扩展按钮', items: [] },
      { id: 'custom', label: '消息菜单 · 自定义动作', items: [] },
    ];
    for (const item of list) {
      if (!item || !item.token) continue;
      const token = String(item.token);
      const group = token.startsWith('builtin:') ? groups[0] : (token.startsWith('custom:') ? groups[2] : groups[1]);
      group.items.push(item);
    }
    return groups.filter((g) => g.items.length);
  }

  function openHeaderActionPicker({ existing = [] } = {}) {
    settlePending();
    cancelValue = null;
    const el = ensureRoot();
    el.setAttribute('data-str-ui-skin', resolvePanelSkin());
    const usedBuiltin = new Set(existing.filter((e) => e.type === 'builtin').map((e) => e.id));
    const usedTokens = new Set(existing.filter((e) => e.type === 'stqm').map((e) => e.token));
    const builtins = HEADER_BUILTIN_ACTIONS.filter((a) => !usedBuiltin.has(a.id));
    const menuList = collectMenuScriptActions();
    const menuGroups = menuList
      ? groupMenuActions(menuList.filter((a) => !usedTokens.has(a.token)))
      : [];

    const menuHtml = menuList === null
      ? '<div class="str-hp-empty">未检测到「消息操作菜单」(st-menu) 脚本，只能使用上方内置动作。</div>'
      : (menuGroups.length
        ? menuGroups.map((g) => `
            <div class="str-hp-group">${escapeHtml(g.label)}</div>
            <div class="str-hp-grid">
              ${g.items.map((a) => `<button type="button" class="str-hp-item" data-hp-token="${escapeHtml(a.token)}"><i class="${escapeHtml(a.icon || 'fa-solid fa-circle')}"></i><span>${escapeHtml(a.label || a.token)}</span></button>`).join('')}
            </div>`).join('')
        : '<div class="str-hp-empty">消息菜单当前没有可添加的条目（可在 st-menu 设置里先把动作加进菜单）。</div>');

    el.innerHTML = `
      <div class="str-hp-card" role="dialog" aria-modal="true">
        <div class="str-hp-head">
          <span class="str-hp-title">添加顶栏按钮</span>
          <button type="button" class="str-icon-btn" data-hp-close title="关闭"><i class="fa-solid fa-xmark"></i></button>
        </div>
        <div class="str-hp-scroll">
          ${builtins.length ? `
            <div class="str-hp-group">阅读器内置</div>
            <div class="str-hp-grid">
              ${builtins.map((a) => `<button type="button" class="str-hp-item" data-hp-builtin="${a.id}"><i class="${a.icon}"></i><span>${escapeHtml(a.label)}</span></button>`).join('')}
            </div>` : ''}
          ${menuHtml}
        </div>
        <div class="str-hp-hint">消息菜单按钮直接调用「消息操作菜单」的动作，名称与图标实时读取；弹窗类动作可能定位到屏幕左上角。</div>
      </div>
    `;

    el.querySelector('[data-hp-close]')?.addEventListener('click', () => close(null));
    el.querySelectorAll('[data-hp-builtin]').forEach((btn) => {
      btn.addEventListener('click', () => close({ type: 'builtin', id: btn.dataset.hpBuiltin }));
    });
    el.querySelectorAll('[data-hp-token]').forEach((btn) => {
      btn.addEventListener('click', () => close({ type: 'stqm', token: btn.dataset.hpToken }));
    });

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
