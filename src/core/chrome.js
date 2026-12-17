// Reader Chrome: Pure Mode header/footer and Theme Mode page badge

const readerChrome = (() => {
  let headerEl = null;
  let headingEl = null;
  let headActionsEl = null;
  let footerEl = null;
  let footLeftEl = null;
  let footRetryEl = null;
  let footRightEl = null;
  let footPageEl = null;
  let footGenEl = null;
  let scrollNavEl = null;
  let scrollPrevBtn = null;
  let scrollNextBtn = null;
  let badgeEl = null;
  let badgeTextEl = null;
  let badgeGenEl = null;
  let retryBadgeEl = null;
  let retryTextEl = null;
  let fallbackEl = null;
  let isGenerating = false;

  function syncGenIndicator(el) {
    if (!el) return;
    const nextState = isGenerating ? 'gen' : 'idle';
    if (el.getAttribute('data-state') === nextState) return;
    el.setAttribute('data-state', nextState);
    el.innerHTML = isGenerating
      ? '<i class="fa-solid fa-circle-notch"></i>'
      : '<i class="fa-solid fa-feather"></i>';
  }

  function setGenerating(val) {
    const next = Boolean(val);
    if (next === isGenerating) return;
    isGenerating = next;
    syncGenIndicator(footGenEl);
    syncGenIndicator(badgeGenEl);
  }

  function setRetryState(state) {
    const src = state && typeof state === 'object' ? state : host.__ST_CTX2TOOL_STATE__;
    const count = Math.max(0, Number(src?.retryDisplayCount ?? src?.retryCount ?? 0) || 0);
    const max = Math.max(1, Number(src?.retryMaxCount ?? 3) || 3);
    const visible = count > 0;
    const txt = visible ? `${count}-${max}` : '';
    if (footRetryEl) {
      if (footRetryEl.textContent !== txt) footRetryEl.textContent = txt;
      footRetryEl.classList.toggle('is-visible', visible);
    }
    if (retryBadgeEl) {
      if (retryTextEl && retryTextEl.textContent !== txt) retryTextEl.textContent = txt;
      retryBadgeEl.classList.toggle('is-visible', visible);
    }
  }

  function builtinMeta(id) {
    return HEADER_BUILTIN_ACTIONS.find((a) => a.id === id) || null;
  }

  // === ST-QuickMenu (消息操作菜单) companion bridge ===
  // We do NOT scan any ST menu ourselves and we deliberately store only an id:
  // labels/icons/availability come live from the menu script, so aliases and custom
  // icons stay in sync and there is exactly one implementation of every action.
  function stqmApi() {
    const api = host.STQuickMenu;
    if (!api) return null;
    const canResolve = typeof api.resolveButtons === 'function' || typeof api.listActions === 'function';
    const canRun = typeof api.runButton === 'function' || typeof api.runAction === 'function';
    return canResolve && canRun ? api : null;
  }

  function buildStqmContext() {
    let mes = null;
    try { mes = readerEngine.getActiveMessage(); } catch {}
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

  // Legacy (menu-only) fallback for an older ST-QuickMenu build: cached for 500ms.
  let stqmCache = { key: '', at: 0, list: [], api: null };
  function legacyMenuActions(api) {
    const mes = (() => { try { return readerEngine.getActiveMessage(); } catch { return null; } })();
    const key = mes ? `${mes.getAttribute('mesid') || ''}|${mes.getAttribute('is_user') || ''}` : '';
    const now = host.performance.now();
    if (stqmCache.api === api && stqmCache.key === key && now - stqmCache.at < 500) return stqmCache.list;
    let list = [];
    try { list = api.listActions(buildStqmContext()) || []; } catch {}
    stqmCache = { key, at: now, list, api };
    return list;
  }

  function resolveStqmEntry(entry) {
    const api = host.STQuickMenu;
    if (!api || !entry?.token) return null;
    // New catalog API: targeted resolution of the one id we need (no full scan).
    if (typeof api.resolveButtons === 'function') {
      let list = [];
      try { list = api.resolveButtons([entry.token], buildStqmContext()) || []; } catch {}
      const hit = Array.isArray(list) ? list[0] : null;
      if (!hit || !hit.label || hit.available === false) return null;
      return hit;
    }
    if (typeof api.listActions === 'function') {
      const hit = legacyMenuActions(api).find((a) => a.token === entry.token);
      if (!hit) return null;
      return { id: entry.token, label: hit.label, icon: hit.icon, danger: Boolean(hit.danger), available: true };
    }
    return null;
  }

  // One batched resolution per header render, cached until st-menu reports a new revision.
  let stqmBatchCache = { key: '', map: new Map() };
  function resolveStqmBatch(entries) {
    const map = new Map();
    const api = host.STQuickMenu;
    const tokens = entries.filter((e) => e.type === 'stqm' && e.token).map((e) => e.token);
    if (!api || !tokens.length) return map;
    if (typeof api.resolveButtons === 'function') {
      const mesId = (() => {
        try { return readerEngine.getActiveMessage()?.getAttribute('mesid') || ''; } catch { return ''; }
      })();
      const revision = typeof api.getRevision === 'function' ? api.getRevision() : null;
      const build = typeof api.version === 'string' ? api.version : '';
      const cacheKey = `${build}|${revision === null ? 'legacy' : revision}|${mesId}|${tokens.join('\u0001')}`;
      if (revision !== null && stqmBatchCache.key === cacheKey) return stqmBatchCache.map;
      let list = [];
      try { list = api.resolveButtons(tokens, buildStqmContext()) || []; } catch {}
      for (const item of list) {
        if (item && item.id) map.set(item.id, item);
      }
      if (revision !== null) stqmBatchCache = { key: cacheKey, map };
      return map;
    }
    if (typeof api.listActions === 'function') {
      const menu = legacyMenuActions(api);
      for (const token of tokens) {
        const hit = menu.find((a) => a.token === token);
        if (hit) map.set(token, { id: token, label: hit.label, icon: hit.icon, danger: hit.danger, available: true });
      }
    }
    return map;
  }

  function glyphOf(label) {
    const chars = Array.from(String(label || '').trim());
    return chars.length ? chars[0] : '?';
  }

  function headerEntryMeta(entry, stqmMap) {
    if (!entry) return { icon: 'fa-solid fa-circle', label: '', visible: false, danger: false };
    if (entry.type === 'stqm') {
      const hit = stqmMap ? stqmMap.get(entry.token) : resolveStqmEntry(entry);
      if (!hit || !hit.label || hit.available === false) {
        return { icon: 'fa-solid fa-ellipsis', label: '菜单操作（不可用）', visible: false, danger: false };
      }
      const icon = hit.icon || '';
      return {
        icon,
        glyph: icon ? '' : glyphOf(hit.label),
        label: hit.label,
        tooltip: hit.label,
        visible: true,
        danger: Boolean(hit.danger),
      };
    }
    const meta = builtinMeta(entry.id);
    if (entry.id === 'hidden_toggle') {
      const showing = Boolean(store.get().showHiddenFloors);
      return {
        icon: showing ? 'fa-solid fa-eye' : 'fa-solid fa-eye-slash',
        glyph: '',
        label: meta?.label || '显示隐藏楼层',
        tooltip: showing ? '隐藏楼层：当前显示（点击跳过）' : '隐藏楼层：当前跳过（点击临时显示）',
        visible: Boolean(meta),
        danger: false,
        active: showing,
      };
    }
    return {
      icon: meta?.icon || 'fa-solid fa-circle',
      glyph: '',
      label: meta?.label || entry.id || '',
      tooltip: meta?.label || '',
      visible: Boolean(meta),
      danger: false,
      active: false,
    };
  }

  function resolveHeaderEntry(entry) {
    return headerEntryMeta(entry, null);
  }

  function runHeaderAction(entry) {
    if (!entry) return;
    if (entry.type === 'stqm') {
      const api = stqmApi();
      if (!api) {
        notify('info', '未检测到「消息操作菜单」脚本');
        return;
      }
      const runner = typeof api.runButton === 'function' ? api.runButton : api.runAction;
      try {
        Promise.resolve(runner.call(api, entry.token, buildStqmContext())).catch(() => {});
      } catch {}
      return;
    }
    switch (entry.id) {
      case 'panel':
        readerPanel.open();
        break;
      case 'bars':
        fullscreenShell.openBars();
        break;
      case 'input':
        readerEngine.setBotBar(true);
        break;
      case 'hidden_toggle': {
        const next = !store.get().showHiddenFloors;
        store.update({ showHiddenFloors: next });
        notify('info', next ? '已临时显示隐藏楼层' : '已隐藏跳过的楼层');
        break;
      }
      default:
        break;
    }
  }

  function makeHeaderButton(entry, meta) {
    const btn = doc.createElement('button');
    btn.type = 'button';
    btn.className = 'str-head-btn';
    btn.setAttribute('data-str-head-action', entry.type === 'stqm' ? 'stqm' : entry.id);
    if (meta.danger) btn.classList.add('is-danger');
    if (meta.active) btn.classList.add('is-active');
    if (meta.glyph) {
      btn.classList.add('is-glyph');
      btn.textContent = meta.glyph;
    } else {
      btn.innerHTML = `<i class="${escapeHtml(meta.icon)}"></i>`;
    }
    btn.title = meta.tooltip || meta.label || '';
    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      runHeaderAction(entry);
    });
    return btn;
  }

  function renderHeaderButtons() {
    if (!headActionsEl) return;
    let list = [];
    try { list = store.get().headerButtons || []; } catch {}
    const stqmMap = resolveStqmBatch(list);
    const parts = [];
    const metas = [];
    const mesId = (() => {
      try { return readerEngine.getActiveMessage()?.getAttribute('mesid') || ''; } catch { return ''; }
    })();
    for (const entry of list) {
      const meta = headerEntryMeta(entry, stqmMap);
      metas.push(meta);
      parts.push(`${entry.type}:${entry.id || entry.token || ''}:${meta.visible ? 1 : 0}:${meta.active ? 1 : 0}:${meta.icon}:${meta.label}`);
    }
    const sig = `${mesId}|${parts.join('|')}`;
    if (headActionsEl.getAttribute('data-sig') === sig) return;
    headActionsEl.setAttribute('data-sig', sig);
    headActionsEl.replaceChildren();
    list.forEach((entry, i) => {
      if (!metas[i].visible) return;
      headActionsEl.appendChild(makeHeaderButton(entry, metas[i]));
    });
  }

  function ensure() {
    if (!headerEl) {
      headerEl = doc.createElement('div');
      headerEl.id = 'str-header';
      headingEl = doc.createElement('div');
      headingEl.id = 'str-heading';
      headActionsEl = doc.createElement('div');
      headActionsEl.id = 'str-head-actions';
      headActionsEl.className = 'str-head-actions';
      headerEl.append(headingEl, headActionsEl);
    }

    if (!footerEl) {
      footerEl = doc.createElement('div');
      footerEl.id = 'str-footer';
      footLeftEl = doc.createElement('span');
      footRetryEl = doc.createElement('span');
      footRetryEl.className = 'str-foot-retry';
      footRetryEl.setAttribute('aria-hidden', 'true');
      scrollNavEl = doc.createElement('span');
      scrollNavEl.id = 'str-scroll-nav';
      scrollPrevBtn = doc.createElement('button');
      scrollPrevBtn.type = 'button';
      scrollPrevBtn.textContent = '上一章';
      scrollNextBtn = doc.createElement('button');
      scrollNextBtn.type = 'button';
      scrollNextBtn.textContent = '下一章';
      scrollPrevBtn.addEventListener('click', (e) => { e.stopPropagation(); readerEngine.turn(-1); });
      scrollNextBtn.addEventListener('click', (e) => { e.stopPropagation(); readerEngine.turn(1); });
      scrollNavEl.append(scrollPrevBtn, scrollNextBtn);
      footRightEl = doc.createElement('span');
      footRightEl.className = 'str-foot-right';
      footGenEl = doc.createElement('span');
      footGenEl.className = 'str-gen-ind';
      footGenEl.setAttribute('aria-hidden', 'true');
      syncGenIndicator(footGenEl);
      footPageEl = doc.createElement('span');
      footRightEl.append(footGenEl, footPageEl);
      footerEl.append(footLeftEl, footRetryEl, scrollNavEl, footRightEl);
      footerEl.addEventListener('click', (e) => {
        if (e.target.closest('button')) return;
        e.stopPropagation();
        fullscreenShell.toggleBotBar();
      });
    }

    if (!badgeEl) {
      badgeEl = doc.createElement('div');
      badgeEl.id = 'str-badge';
      badgeGenEl = doc.createElement('span');
      badgeGenEl.className = 'str-gen-ind';
      badgeGenEl.setAttribute('aria-hidden', 'true');
      syncGenIndicator(badgeGenEl);
      badgeTextEl = doc.createElement('span');
      badgeEl.append(badgeGenEl, badgeTextEl);
      badgeEl.addEventListener('click', (e) => {
        e.stopPropagation();
        readerPanel.open();
      });
    }

    if (!retryBadgeEl) {
      retryBadgeEl = doc.createElement('div');
      retryBadgeEl.id = 'str-retry-badge';
      retryBadgeEl.setAttribute('aria-hidden', 'true');
      retryTextEl = doc.createElement('span');
      retryBadgeEl.appendChild(retryTextEl);
      setRetryState();
    }

    if (!fallbackEl) {
      fallbackEl = doc.createElement('div');
      fallbackEl.id = 'str-all-hidden-fallback';
      fallbackEl.innerHTML = `
        <i class="fa-solid fa-eye-slash str-ahf-icon"></i>
        <div class="str-ahf-title">当前所有楼层均已隐藏</div>
        <div class="str-ahf-desc">可在目录中恢复显示，或临时开启显示隐藏楼层</div>
        <div class="str-ahf-actions">
          <button type="button" class="str-ahf-btn" data-ahf="show">临时显示隐藏楼层</button>
          <button type="button" class="str-ahf-btn" data-ahf="catalog">打开目录</button>
        </div>
      `;
      fallbackEl.addEventListener('click', (e) => {
        const btn = e.target.closest?.('button[data-ahf]');
        if (!btn) return;
        e.stopPropagation();
        const act = btn.getAttribute('data-ahf');
        if (act === 'show') {
          store.update({ showHiddenFloors: true });
        } else if (act === 'catalog') {
          if (typeof host.STCatalog?.open === 'function') {
            try { host.STCatalog.open(); } catch {}
          } else {
            notify('info', '未检测到目录脚本');
          }
        }
      });
    }
  }

  function setAllHiddenFallback(chatEl, show) {
    if (!chatEl) return;
    ensure();
    if (show) {
      const catBtn = fallbackEl.querySelector('button[data-ahf="catalog"]');
      if (catBtn) catBtn.style.display = typeof host.STCatalog?.open === 'function' ? '' : 'none';
      if (!chatEl.contains(fallbackEl)) chatEl.appendChild(fallbackEl);
      fallbackEl.classList.add('is-visible');
    } else if (fallbackEl) {
      fallbackEl.classList.remove('is-visible');
      if (fallbackEl.isConnected) fallbackEl.remove();
    }
  }

  function mount(chatEl, isPure) {
    if (!chatEl) return;
    ensure();
    if (isPure) {
      if (chatEl.firstElementChild !== headerEl) chatEl.prepend(headerEl);
      if (!chatEl.contains(footerEl)) chatEl.appendChild(footerEl);
      if (badgeEl.isConnected) badgeEl.remove();
      if (retryBadgeEl.isConnected) retryBadgeEl.remove();
      renderHeaderButtons();
    } else {
      if (headerEl.isConnected) headerEl.remove();
      if (footerEl.isConnected) footerEl.remove();
      if (!doc.body.contains(badgeEl)) doc.body.appendChild(badgeEl);
      if (!doc.body.contains(retryBadgeEl)) doc.body.appendChild(retryBadgeEl);
    }
  }

  function unmount() {
    headerEl?.remove();
    footerEl?.remove();
    badgeEl?.remove();
    retryBadgeEl?.remove();
    fallbackEl?.remove();
  }

  function setQuickPageText(txt) {
    if (footPageEl && footPageEl.textContent !== txt) {
      footPageEl.textContent = txt;
    }
  }

  function update({ activeMes, isScroll, page, totalPages, words, scrollPct, canPrevChap, canNextChap, badgeStyle }) {
    renderHeaderButtons();
    if (!activeMes) {
      if (headingEl) headingEl.textContent = '翻页阅读';
      if (footLeftEl) footLeftEl.textContent = '';
      if (footPageEl) footPageEl.textContent = '';
      if (badgeTextEl) badgeTextEl.textContent = '';
      return;
    }

    const mesId = activeMes.getAttribute('mesid') || '0';
    const chName = activeMes.getAttribute('ch_name') || activeMes.querySelector('.name_text')?.textContent?.trim() || '';
    const title = `#${mesId} ${chName}`.trim();
    if (headingEl && headingEl.textContent !== title) headingEl.textContent = title;

    const leftTxt = words ? `${words.toLocaleString()} 字` : '';
    if (footLeftEl && footLeftEl.textContent !== leftTxt) footLeftEl.textContent = leftTxt;

    let rightTxt = '';
    if (isScroll) {
      rightTxt = `${scrollPct}%`;
      if (scrollPrevBtn) scrollPrevBtn.disabled = !canPrevChap;
      if (scrollNextBtn) scrollNextBtn.disabled = !canNextChap;
    } else {
      rightTxt = `${page + 1} / ${totalPages}`;
    }

    if (footPageEl && footPageEl.textContent !== rightTxt) footPageEl.textContent = rightTxt;
    if (badgeEl) {
      const bStyle = badgeStyle || 'pill';
      if (badgeEl.getAttribute('data-badge-style') !== bStyle) {
        badgeEl.setAttribute('data-badge-style', bStyle);
      }
      const badgeTxt = bStyle === 'minimal' ? rightTxt : `${mesId} · ${rightTxt}`;
      if (badgeTextEl && badgeTextEl.textContent !== badgeTxt) badgeTextEl.textContent = badgeTxt;
      const pct = isScroll ? rightTxt : `${Math.round(((page + 1) / Math.max(1, totalPages)) * 100)}%`;
      badgeEl.style.setProperty('--str-progress', pct);
    }
  }

  function getElements() {
    return { headerEl, footerEl, badgeEl };
  }

  function isChromeNode(node) {
    if (!node) return false;
    return Boolean(headerEl?.contains(node) || footerEl?.contains(node) || badgeEl?.contains(node) || retryBadgeEl?.contains(node) || fallbackEl?.contains(node));
  }

  addCleanup(unmount);

  return { mount, unmount, update, setQuickPageText, setGenerating, setRetryState, setAllHiddenFallback, getElements, isChromeNode, resolveHeaderEntry };
})();
