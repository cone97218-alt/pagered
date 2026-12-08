// Reader Chrome: Pure Mode header/footer and Theme Mode page badge

const readerChrome = (() => {
  let headerEl = null;
  let headingEl = null;
  let headActionsEl = null;
  let footerEl = null;
  let footLeftEl = null;
  let footRightEl = null;
  let scrollNavEl = null;
  let scrollPrevBtn = null;
  let scrollNextBtn = null;
  let badgeEl = null;

  function builtinMeta(id) {
    return HEADER_BUILTIN_ACTIONS.find((a) => a.id === id) || null;
  }

  // === ST-QuickMenu (消息操作菜单) companion bridge ===
  // We do NOT scan .mes_buttons ourselves and we deliberately store only a token:
  // labels/icons/availability come live from the menu script, so aliases and custom
  // icons stay in sync and there is exactly one implementation of every action.
  function stqmApi() {
    const api = host.STQuickMenu;
    return api && typeof api.listActions === 'function' && typeof api.runAction === 'function' ? api : null;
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

  let stqmCache = { key: '', at: 0, list: [], api: null };
  function getStqmActions() {
    const api = stqmApi();
    if (!api) return null;
    const mes = (() => { try { return readerEngine.getActiveMessage(); } catch { return null; } })();
    const key = mes ? `${mes.getAttribute('mesid') || ''}|${mes.getAttribute('is_user') || ''}` : '';
    const now = host.performance.now();
    if (stqmCache.api === api && stqmCache.key === key && now - stqmCache.at < 500) return stqmCache.list;
    let list = [];
    try { list = api.listActions(buildStqmContext()) || []; } catch {}
    stqmCache = { key, at: now, list, api };
    return list;
  }

  function findStqmAction(entry) {
    const list = getStqmActions();
    if (!list || !entry?.token) return null;
    return list.find((a) => a.token === entry.token) || null;
  }

  function resolveHeaderEntry(entry) {
    if (!entry) return { icon: 'fa-solid fa-circle', label: '', visible: false, danger: false };
    if (entry.type === 'stqm') {
      const hit = findStqmAction(entry);
      if (!hit) return { icon: 'fa-solid fa-ellipsis', label: '菜单操作（不可用）', visible: false, danger: false };
      return {
        icon: hit.icon || 'fa-solid fa-ellipsis',
        label: hit.label || hit.token,
        tooltip: hit.tooltip || hit.label || '',
        visible: true,
        danger: Boolean(hit.danger),
      };
    }
    const meta = builtinMeta(entry.id);
    const visible = entry.id === 'catalog'
      ? typeof host.STCatalog?.open === 'function'
      : Boolean(meta);
    return {
      icon: meta?.icon || 'fa-solid fa-circle',
      label: meta?.label || entry.id || '',
      tooltip: meta?.label || '',
      visible,
      danger: false,
    };
  }

  function runHeaderAction(entry) {
    if (!entry) return;
    if (entry.type === 'stqm') {
      const api = stqmApi();
      if (!api) {
        notify('info', '未检测到「消息操作菜单」脚本');
        return;
      }
      Promise.resolve(api.runAction(entry.token, buildStqmContext())).catch(() => {});
      return;
    }
    switch (entry.id) {
      case 'catalog':
        try { host.STCatalog?.open?.(); } catch {}
        break;
      case 'panel':
        readerPanel.open();
        break;
      case 'bars':
        fullscreenShell.openBars();
        break;
      case 'input':
        readerEngine.setBotBar(true);
        break;
      case 'prev':
        readerEngine.turn(-1);
        break;
      case 'next':
        readerEngine.turn(1);
        break;
      default:
        break;
    }
  }

  function makeHeaderButton(entry) {
    const meta = resolveHeaderEntry(entry);
    const btn = doc.createElement('button');
    btn.type = 'button';
    btn.className = 'str-head-btn';
    btn.setAttribute('data-str-head-action', entry.type === 'stqm' ? 'stqm' : entry.id);
    if (meta.danger) btn.classList.add('is-danger');
    btn.innerHTML = `<i class="${escapeHtml(meta.icon)}"></i>`;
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
    const parts = [];
    const mesId = (() => {
      try { return readerEngine.getActiveMessage()?.getAttribute('mesid') || ''; } catch { return ''; }
    })();
    for (const entry of list) {
      const meta = resolveHeaderEntry(entry);
      parts.push(`${entry.type}:${entry.id || entry.token || ''}:${meta.visible ? 1 : 0}:${meta.icon}:${meta.label}`);
    }
    const sig = `${mesId}|${parts.join('|')}`;
    if (headActionsEl.getAttribute('data-sig') === sig) return;
    headActionsEl.setAttribute('data-sig', sig);
    headActionsEl.replaceChildren();
    for (const entry of list) {
      if (!resolveHeaderEntry(entry).visible) continue;
      headActionsEl.appendChild(makeHeaderButton(entry));
    }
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
      footerEl.append(footLeftEl, scrollNavEl, footRightEl);
      footerEl.addEventListener('click', (e) => {
        if (e.target.closest('button')) return;
        e.stopPropagation();
        fullscreenShell.toggleBotBar();
      });
    }

    if (!badgeEl) {
      badgeEl = doc.createElement('div');
      badgeEl.id = 'str-badge';
      badgeEl.addEventListener('click', (e) => {
        e.stopPropagation();
        readerPanel.open();
      });
    }
  }

  function mount(chatEl, isPure) {
    if (!chatEl) return;
    ensure();
    if (isPure) {
      if (chatEl.firstElementChild !== headerEl) chatEl.prepend(headerEl);
      if (!chatEl.contains(footerEl)) chatEl.appendChild(footerEl);
      if (badgeEl.isConnected) badgeEl.remove();
      renderHeaderButtons();
    } else {
      if (headerEl.isConnected) headerEl.remove();
      if (footerEl.isConnected) footerEl.remove();
      if (!doc.body.contains(badgeEl)) doc.body.appendChild(badgeEl);
    }
  }

  function unmount() {
    headerEl?.remove();
    footerEl?.remove();
    badgeEl?.remove();
  }

  function setQuickPageText(txt) {
    if (footRightEl && footRightEl.textContent !== txt) {
      footRightEl.textContent = txt;
    }
  }

  function update({ activeMes, isScroll, page, totalPages, words, scrollPct, canPrevChap, canNextChap, badgeStyle }) {
    renderHeaderButtons();
    if (!activeMes) {
      if (headingEl) headingEl.textContent = '翻页阅读';
      if (footLeftEl) footLeftEl.textContent = '';
      if (footRightEl) footRightEl.textContent = '';
      if (badgeEl) badgeEl.textContent = '';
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

    if (footRightEl && footRightEl.textContent !== rightTxt) footRightEl.textContent = rightTxt;
    if (badgeEl) {
      const bStyle = badgeStyle || 'pill';
      if (badgeEl.getAttribute('data-badge-style') !== bStyle) {
        badgeEl.setAttribute('data-badge-style', bStyle);
      }
      const badgeTxt = bStyle === 'minimal' ? rightTxt : `${mesId} · ${rightTxt}`;
      if (badgeEl.textContent !== badgeTxt) badgeEl.textContent = badgeTxt;
      const pct = isScroll ? rightTxt : `${Math.round(((page + 1) / Math.max(1, totalPages)) * 100)}%`;
      badgeEl.style.setProperty('--str-progress', pct);
    }
  }

  function getElements() {
    return { headerEl, footerEl, badgeEl };
  }

  function isChromeNode(node) {
    if (!node) return false;
    return Boolean(headerEl?.contains(node) || footerEl?.contains(node) || badgeEl?.contains(node));
  }

  addCleanup(unmount);

  return { mount, unmount, update, setQuickPageText, getElements, isChromeNode, resolveHeaderEntry };
})();
