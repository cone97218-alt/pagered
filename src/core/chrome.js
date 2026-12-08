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

  function resolveMesButton(entry) {
    let mes = null;
    try { mes = readerEngine.getActiveMessage(); } catch { return null; }
    if (!mes || !entry?.sel) return null;
    try { return mes.querySelector(entry.sel); } catch { return null; }
  }

  function isEntryVisible(entry) {
    if (!entry) return false;
    if (entry.type === 'builtin') {
      if (entry.id === 'catalog') return typeof host.STCatalog?.open === 'function';
      return Boolean(builtinMeta(entry.id));
    }
    if (entry.type === 'mes') {
      const btn = resolveMesButton(entry);
      if (!btn) return false;
      if (btn.hidden || btn.getAttribute('aria-hidden') === 'true') return false;
      const cs = host.getComputedStyle?.(btn);
      return !cs || cs.display !== 'none';
    }
    return false;
  }

  function runHeaderAction(entry) {
    if (!entry) return;
    if (entry.type === 'mes') {
      const btn = resolveMesButton(entry);
      if (!btn) {
        notify('info', '当前楼层没有这个按钮');
        return;
      }
      try { btn.click(); } catch {}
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
    const btn = doc.createElement('button');
    btn.type = 'button';
    btn.className = 'str-head-btn';
    btn.setAttribute('data-str-head-action', entry.type === 'mes' ? 'mes' : entry.id);
    const meta = entry.type === 'builtin' ? builtinMeta(entry.id) : null;
    const icon = entry.type === 'mes' ? (entry.icon || 'fa-solid fa-ellipsis') : (meta?.icon || 'fa-solid fa-circle');
    btn.innerHTML = `<i class="${escapeHtml(icon)}"></i>`;
    btn.title = entry.type === 'mes' ? (entry.label || '楼层按钮') : (meta?.label || '');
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
      parts.push(`${entry.type}:${entry.id || ''}:${entry.sel || ''}:${isEntryVisible(entry) ? 1 : 0}`);
    }
    const sig = `${mesId}|${parts.join('|')}`;
    if (headActionsEl.getAttribute('data-sig') === sig) return;
    headActionsEl.setAttribute('data-sig', sig);
    headActionsEl.replaceChildren();
    for (const entry of list) {
      if (!isEntryVisible(entry)) continue;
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

  return { mount, unmount, update, setQuickPageText, getElements, isChromeNode };
})();
