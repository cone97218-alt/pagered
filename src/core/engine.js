// Single-Chapter Focus Pagination Engine (supports Theme-Preserving & Pure Book modes)

const readerEngine = (() => {
  let chatEl = null;
  let sheldEl = null;
  let activeMes = null;
  let activeIndex = 0;
  let page = 0;
  let totalPages = 1;
  let colW = 300;
  let isEnabled = false;
  let layoutRaf = 0;
  let pendingSync = false;
  let pendingFollowAfterId = null;
  let pendingFollowUntil = 0;
  let lastBarCloseAt = 0;
  let lockedSheldH = 0;
  let unlockTimer = null;
  let vpRaf = 0;
  let wasKbOpen = false;
  let origThemeColor = null;
  let chatObserver = null;
  let formResizeObserver = null;
  let unbindST = null;

  const wordCountCache = new WeakMap();
  const scrollBoundSet = new WeakSet();
  const changeListeners = new Set();

  // Persistent chrome nodes for Pure Mode & Theme Mode badge
  let headerEl = null;
  let headingEl = null;
  let headGearBtn = null;
  let footerEl = null;
  let footLeftEl = null;
  let footRightEl = null;
  let scrollNavEl = null;
  let scrollPrevBtn = null;
  let scrollNextBtn = null;
  let badgeEl = null;

  function emitChange(reason) {
    const info = getStatus();
    changeListeners.forEach((fn) => {
      try { fn(info, reason); } catch {}
    });
  }

  function onChange(fn) {
    changeListeners.add(fn);
    return () => changeListeners.delete(fn);
  }

  function isToolCallMessage(mes) {
    if (!mes) return false;
    return mes.classList.contains('toolCall') || mes.classList.contains('twt-toolcall-mes');
  }

  function getAllMessages() {
    if (!chatEl) return [];
    return Array.from(chatEl.querySelectorAll(':scope > .mes[mesid]'));
  }

  function getNavigableMessages() {
    const list = getAllMessages();
    if (store.get().toolCallMode === 'skip') {
      const filtered = list.filter((m) => !isToolCallMessage(m));
      if (filtered.length) return filtered;
    }
    return list;
  }

  function getMesText(mes = activeMes) {
    return mes ? mes.querySelector('.mes_text') : null;
  }

  function getWordCount(mes) {
    const t = getMesText(mes);
    if (!t) return 0;
    const raw = t.textContent || '';
    const cached = wordCountCache.get(mes);
    if (cached && cached.rawLen === raw.length) return cached.count;
    const count = raw.replace(/\s+/g, '').length;
    wordCountCache.set(mes, { rawLen: raw.length, count });
    return count;
  }

  function measureMetrics(mes = activeMes) {
    const t = getMesText(mes);
    if (!t) return { w: 300, padL: 0, padR: 0, total: 1 };
    const cs = host.getComputedStyle(t);
    const padL = parseFloat(cs.paddingLeft) || 0;
    const padR = parseFloat(cs.paddingRight) || 0;
    const innerW = Math.floor(t.clientWidth - padL - padR);
    const w = innerW > 40 ? innerW : Math.max(200, Math.floor(t.clientWidth || 300));
    if (store.get().flipMode === 'scroll') {
      return { w, padL, padR, total: 1 };
    }
    const contentScrollW = Math.max(w, t.scrollWidth - padL - padR);
    const total = Math.max(1, Math.ceil((contentScrollW + COL_GAP - 6) / (w + COL_GAP)));
    return { w, padL, padR, total };
  }

  function ensureChrome() {
    if (!headerEl) {
      headerEl = doc.createElement('div');
      headerEl.id = 'str-header';
      headingEl = doc.createElement('div');
      headingEl.id = 'str-heading';
      headGearBtn = doc.createElement('button');
      headGearBtn.id = 'str-head-gear';
      headGearBtn.type = 'button';
      headGearBtn.title = '阅读设置';
      headGearBtn.innerHTML = '<i class="fa-solid fa-sliders"></i>';
      headGearBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        readerPanel.open();
      });
      headerEl.append(headingEl, headGearBtn);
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
      scrollPrevBtn.addEventListener('click', (e) => { e.stopPropagation(); turn(-1); });
      scrollNextBtn.addEventListener('click', (e) => { e.stopPropagation(); turn(1); });
      scrollNavEl.append(scrollPrevBtn, scrollNextBtn);
      footRightEl = doc.createElement('span');
      footerEl.append(footLeftEl, scrollNavEl, footRightEl);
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

  function mountChrome() {
    if (!chatEl) return;
    ensureChrome();
    if (chatEl.firstElementChild !== headerEl) chatEl.prepend(headerEl);
    if (!chatEl.contains(footerEl)) chatEl.appendChild(footerEl);
    if (!chatEl.contains(badgeEl)) chatEl.appendChild(badgeEl);
  }

  function unmountChrome() {
    headerEl?.remove();
    footerEl?.remove();
    badgeEl?.remove();
  }

  function updateIndicators() {
    const prefs = store.get();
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

    const words = getWordCount(activeMes);
    const leftTxt = words ? `${words.toLocaleString()} 字` : '';
    if (footLeftEl && footLeftEl.textContent !== leftTxt) footLeftEl.textContent = leftTxt;

    let rightTxt = '';
    if (prefs.flipMode === 'scroll') {
      const t = getMesText(activeMes);
      const maxSc = t ? Math.max(0, t.scrollHeight - t.clientHeight) : 0;
      const pct = maxSc > 2 ? Math.min(100, Math.max(0, Math.round((t.scrollTop / maxSc) * 100))) : 100;
      rightTxt = `${pct}%`;
      const navList = getNavigableMessages();
      const idx = navList.indexOf(activeMes);
      if (scrollPrevBtn) scrollPrevBtn.disabled = idx <= 0;
      if (scrollNextBtn) scrollNextBtn.disabled = idx < 0 || idx >= navList.length - 1;
    } else {
      rightTxt = `${page + 1} / ${totalPages}`;
    }

    if (footRightEl && footRightEl.textContent !== rightTxt) footRightEl.textContent = rightTxt;
    const badgeTxt = `${mesId} · ${rightTxt}`;
    if (badgeEl && badgeEl.textContent !== badgeTxt) badgeEl.textContent = badgeTxt;
  }

  function getActivePalette() {
    const prefs = store.get();
    if (prefs.pureBgEnabled && prefs.pureBgId) {
      const wp = wallpaperDB.getById(prefs.pureBgId);
      if (wp && wp.palette) return wp.palette;
    }
    return {
      top: prefs.purePaper,
      mid: prefs.purePaper,
      bot: prefs.purePaper,
      topInk: prefs.pureInk,
      botInk: prefs.pureInk,
    };
  }

  function getPureBgCss() {
    const prefs = store.get();
    const pal = getActivePalette();
    if (prefs.pureBgEnabled && prefs.pureBgId) {
      const wp = wallpaperDB.getById(prefs.pureBgId);
      if (wp && wp.url) {
        return `${pal.mid} url("${wp.url}") center / cover no-repeat`;
      }
    }
    return prefs.purePaper;
  }

  function syncStatusBarColor(activePure) {
    let meta = doc.querySelector('meta[name="theme-color"]');
    if (activePure) {
      if (!meta) {
        meta = doc.createElement('meta');
        meta.name = 'theme-color';
        doc.head.appendChild(meta);
        origThemeColor = '';
      } else if (origThemeColor === null) {
        origThemeColor = meta.getAttribute('content') || '';
      }
      const pal = getActivePalette();
      meta.setAttribute('content', pal.top);
    } else if (meta && origThemeColor !== null) {
      if (origThemeColor) meta.setAttribute('content', origThemeColor);
      else meta.remove();
      origThemeColor = null;
    }
  }

  function applyAppearance() {
    const prefs = store.get();
    const body = doc.body;
    const html = doc.documentElement;
    const isPure = prefs.visualMode === 'pure';
    const isFullscreenShell = isEnabled && (isPure || Boolean(prefs.themeFullscreen));

    pageAnimator.invalidateCache();

    html.classList.toggle('str-lock', isFullscreenShell);
    body.classList.toggle('str-reading', isEnabled);
    body.classList.toggle('str-mode-pure', isEnabled && isPure);
    body.classList.toggle('str-mode-theme', isEnabled && !isPure);
    body.classList.toggle('str-fullscreen-shell', isFullscreenShell);
    body.classList.toggle('str-scroll-mode', isEnabled && prefs.flipMode === 'scroll');
    body.classList.toggle('str-show-badge', isEnabled && !isPure && Boolean(prefs.showPageBadge));
    body.classList.toggle('str-tc-compact', isEnabled && prefs.toolCallMode === 'compact');

    const s = body.style;
    const eff = store.getEffectivePureColors();
    const pal = getActivePalette();
    s.setProperty('--str-paper', prefs.purePaper);
    s.setProperty('--str-ink', eff.ink);
    s.setProperty('--str-quote', eff.quote);
    s.setProperty('--str-top-bg', pal.top);
    s.setProperty('--str-mid-bg', pal.mid);
    s.setProperty('--str-bot-bg', pal.bot);
    s.setProperty('--str-top-ink', pal.topInk);
    s.setProperty('--str-bot-ink', pal.botInk);
    s.setProperty('--str-font-size', `${prefs.pureFontSize}px`);
    s.setProperty('--str-line-height', String(prefs.pureLineHeight));
    s.setProperty('--str-para-gap', `${prefs.pureParaGap}em`);
    s.setProperty('--str-text-indent', prefs.pureIndent ? '2em' : '0em');
    s.setProperty('--str-text-align', prefs.pureAlign);
    s.setProperty('--str-pad-x', `${prefs.purePadX}px`);
    s.setProperty('--str-pad-y', `${prefs.purePadY}px`);

    const wp = prefs.pureBgEnabled && prefs.pureBgId ? wallpaperDB.getById(prefs.pureBgId) : null;
    if (wp && wp.url) {
      s.setProperty('--str-bg-img', `url("${wp.url}")`);
    } else {
      s.removeProperty('--str-bg-img');
    }

    syncStatusBarColor(isEnabled && isPure);
    antilag.apply();

    if (isEnabled) {
      layout();
    }
    emitChange('appearance');
  }

  function layout() {
    if (!isEnabled || !chatEl) return;
    if (activeMes) {
      const t = getMesText(activeMes);
      if (t) {
        if (!scrollBoundSet.has(t)) {
          scrollBoundSet.add(t);
          let scRaf = 0;
          onHost(t, 'scroll', () => {
            if (!isEnabled || store.get().flipMode !== 'scroll' || scRaf) return;
            scRaf = host.requestAnimationFrame(() => {
              scRaf = 0;
              updateIndicators();
            });
          }, { passive: true });
        }

        const firstM = measureMetrics(activeMes);
        colW = firstM.w;
        if (store.get().flipMode !== 'scroll') {
          const colStr = `${colW}px`;
          if (t.style.getPropertyValue('--str-col-w') !== colStr) {
            t.style.setProperty('--str-col-w', colStr);
          }
          const secondM = measureMetrics(activeMes);
          totalPages = secondM.total;
          page = Math.max(0, Math.min(page, totalPages - 1));
          t.scrollLeft = page * (colW + COL_GAP);
        } else {
          t.style.removeProperty('--str-col-w');
          t.scrollLeft = 0;
          totalPages = 1;
          page = 0;
        }
      }
      const list = getNavigableMessages();
      const idx = list.indexOf(activeMes);
      if (idx >= 0) activeIndex = idx;
      saveCurrentProgress();
    }
    updateIndicators();
    syncBottomPos();
  }

  function scheduleLayout() {
    if (!isEnabled || layoutRaf) return;
    layoutRaf = host.requestAnimationFrame(() => {
      layoutRaf = 0;
      syncActiveFromDom();
    });
  }

  function saveCurrentProgress() {
    if (!isEnabled || !activeMes) return;
    const mesId = activeMes.getAttribute('mesid');
    if (mesId != null) {
      store.setPosition(getChatKey(), mesId, page);
    }
  }

  function selectMessage(mesEl, goLast = false) {
    if (!mesEl) {
      activeMes = null;
      updateIndicators();
      return;
    }
    const changed = activeMes !== mesEl;
    if (activeMes && changed) {
      activeMes.classList.remove('str-active');
      const oldT = getMesText(activeMes);
      if (oldT) oldT.scrollLeft = 0;
      pageAnimator.invalidateCache();
    }
    activeMes = mesEl;
    activeMes.classList.toggle('str-is-toolcall', isToolCallMessage(activeMes));
    if (changed) page = 0;

    antilag.wakeMessage(activeMes);
    activeMes.classList.add('str-active');
    layout();

    if (store.get().flipMode === 'scroll') {
      const t = getMesText(activeMes);
      if (t && changed) t.scrollTop = goLast ? t.scrollHeight : 0;
    } else if (goLast) {
      page = Math.max(0, totalPages - 1);
      layout();
    }

    antilag.scheduleSweep(600);
    emitChange('chapter');
  }

  function syncActiveFromDom() {
    if (!isEnabled || !chatEl) return;
    mountChrome();
    const list = getNavigableMessages();
    if (!list.length) {
      activeMes = null;
      updateIndicators();
      return;
    }

    // Follow newly sent/received message if armed
    if (pendingFollowAfterId !== null) {
      if (Date.now() > pendingFollowUntil) {
        pendingFollowAfterId = null;
        pendingFollowUntil = 0;
      } else {
        const newest = list[list.length - 1];
        const newestId = Number(newest?.getAttribute('mesid'));
        if (newest && Number.isFinite(newestId) && newestId > pendingFollowAfterId) {
          pageAnimator.cancel();
          selectMessage(newest, false);
          if (newest.getAttribute('is_user') === 'true') {
            pendingFollowAfterId = newestId;
            pendingFollowUntil = Date.now() + 30000;
          } else {
            pendingFollowAfterId = null;
            pendingFollowUntil = 0;
          }
          return;
        }
      }
    }

    if (!activeMes || !list.includes(activeMes)) {
      pageAnimator.cancel();
      const target = list[Math.min(activeIndex, list.length - 1)] || list[list.length - 1];
      selectMessage(target, false);
    } else {
      activeMes.classList.add('str-active');
      layout();
    }
  }

  function restoreOrPickInitialMessage() {
    const list = getNavigableMessages();
    if (!list.length) return;
    const prefs = store.get();
    if (prefs.autoRestorePos) {
      const saved = store.getPosition(getChatKey());
      if (saved && saved.mesId != null) {
        const found = list.find((m) => m.getAttribute('mesid') === String(saved.mesId));
        if (found) {
          selectMessage(found, false);
          if (prefs.flipMode !== 'scroll' && saved.page > 0) {
            page = Math.max(0, Math.min(saved.page, totalPages - 1));
            layout();
          }
          return;
        }
      }
    }
    selectMessage(list[list.length - 1], false);
  }

  // Fullscreen top/bottom bar & visualViewport keyboard handling
  const isFullscreenShell = () => doc.body.classList.contains('str-fullscreen-shell');
  const isTopOpen = () => doc.body.classList.contains('str-top-open');
  const isBotOpen = () => doc.body.classList.contains('str-bot-open');
  const hasOpenDrawer = () => Boolean(doc.querySelector('#top-settings-holder .drawer-content.openDrawer, #rightNavHolder .drawer-content.openDrawer'));

  function lockSheldHeight(lock) {
    if (unlockTimer) { host.clearTimeout(unlockTimer); unlockTimer = null; }
    if (!sheldEl || !isFullscreenShell()) return;
    if (lock) {
      const h = lockedSheldH || sheldEl.clientHeight || host.innerHeight;
      if (h > 200) {
        lockedSheldH = h;
        sheldEl.style.setProperty('height', `${h}px`, 'important');
        sheldEl.style.setProperty('bottom', 'auto', 'important');
      }
    } else {
      sheldEl.style.removeProperty('height');
      sheldEl.style.removeProperty('bottom');
      lockedSheldH = 0;
    }
  }

  function clearBottomInline() {
    const form = doc.getElementById('form_sheld');
    if (!form) return;
    form.style.removeProperty('top');
    form.style.removeProperty('bottom');
  }

  function syncBottomPos() {
    if (!isFullscreenShell() || !isBotOpen()) return;
    const form = doc.getElementById('form_sheld');
    if (!form) return;
    const vv = host.visualViewport;
    const viewTop = vv ? (vv.offsetTop || 0) : 0;
    const viewH = vv ? vv.height : (host.innerHeight || doc.documentElement.clientHeight || 0);
    const formH = form.getBoundingClientRect().height || 52;
    const targetTop = Math.max(viewTop + 48, Math.round(viewTop + viewH - formH));
    form.style.setProperty('bottom', 'auto', 'important');
    form.style.setProperty('top', `${targetTop}px`, 'important');
  }

  function setTopBar(open) {
    if (!isFullscreenShell()) return;
    const show = Boolean(open);
    const was = isTopOpen();
    doc.body.classList.toggle('str-top-open', show);
    if (show) setBotBar(false);
    else if (was) lastBarCloseAt = Date.now();
  }

  function setBotBar(open) {
    if (!isFullscreenShell()) return;
    const show = Boolean(open);
    const was = isBotOpen();
    doc.body.classList.toggle('str-bot-open', show);
    if (show) {
      doc.body.classList.remove('str-top-open');
      lockSheldHeight(true);
      syncBottomPos();
      host.setTimeout(syncBottomPos, 60);
    } else {
      if (was) lastBarCloseAt = Date.now();
      clearBottomInline();
      const form = doc.getElementById('form_sheld');
      if (form && form.contains(doc.activeElement)) {
        try { doc.activeElement.blur(); } catch {}
      }
      if (unlockTimer) host.clearTimeout(unlockTimer);
      unlockTimer = host.setTimeout(() => {
        if (!isBotOpen() && !doc.body.classList.contains('str-kb-open')) {
          lockSheldHeight(false);
          if (isEnabled) layout();
        }
      }, 200);
    }
  }

  function closeBars() {
    lastBarCloseAt = Date.now();
    if (!hasOpenDrawer()) setTopBar(false);
    setBotBar(false);
  }

  function updateViewport() {
    vpRaf = 0;
    if (!isEnabled || !isFullscreenShell()) return;
    const vv = host.visualViewport;
    const ih = host.innerHeight || doc.documentElement.clientHeight || 0;
    const kbOpen = Boolean(vv && ih - vv.height > 100);
    doc.body.classList.toggle('str-kb-open', kbOpen);
    doc.documentElement.style.setProperty('--str-vh', kbOpen ? `${Math.round(vv.height)}px` : '100dvh');
    doc.documentElement.style.setProperty('--str-vtop', kbOpen ? `${Math.max(0, Math.round(vv.offsetTop || 0))}px` : '0px');
    syncBottomPos();
    if (wasKbOpen && !kbOpen && !isBotOpen()) {
      if (unlockTimer) host.clearTimeout(unlockTimer);
      unlockTimer = host.setTimeout(() => {
        if (!isBotOpen() && !doc.body.classList.contains('str-kb-open')) {
          lockSheldHeight(false);
          if (isEnabled) layout();
        }
      }, 180);
    }
    wasKbOpen = kbOpen;
  }

  function scheduleViewport() {
    if (!vpRaf && isEnabled && isFullscreenShell()) {
      vpRaf = host.requestAnimationFrame(updateViewport);
    }
  }

  // Core turn page / chapter
  function turn(dir, interactive = false) {
    if (!isEnabled || !chatEl) return null;
    if (pageAnimator.isTurning()) pageAnimator.finishImmediate();
    if (isTopOpen() || isBotOpen()) {
      closeBars();
      return null;
    }

    const prefs = store.get();
    const mode = prefs.flipMode;
    pendingFollowAfterId = null;
    pendingFollowUntil = 0;

    const navList = getNavigableMessages();
    if (!navList.length) return null;
    if (!activeMes || !navList.includes(activeMes)) {
      selectMessage(navList[navList.length - 1], false);
      return null;
    }

    if (mode === 'scroll') {
      const idx = navList.indexOf(activeMes);
      const next = navList[idx + dir];
      if (!next) {
        if (!interactive) notify('info', dir > 0 ? '已是最新一章' : '已是已加载第一章');
        return null;
      }
      selectMessage(next, false);
      return true;
    }

    const srcText = getMesText(activeMes);
    const curScroll = srcText ? srcText.scrollLeft : 0;
    const curColW = colW;
    const sameChapter = page + dir >= 0 && page + dir < totalPages;
    let nextChap = null;

    if (!sameChapter) {
      const idx = navList.indexOf(activeMes);
      nextChap = navList[idx + dir] || null;
      if (!nextChap) {
        // If turning backwards at first loaded message, try loading earlier messages
        if (dir < 0 && !interactive) {
          const loadMoreBtn = doc.getElementById('show_more_messages');
          if (loadMoreBtn && !loadMoreBtn.disabled) {
            loadMoreBtn.click();
            notify('info', '正在加载更早消息');
            return null;
          }
        }
        if (!interactive) notify('info', dir > 0 ? '已是最后一页' : '已是第一页');
        return null;
      }
    }

    const origMes = activeMes;
    const origPage = page;

    const applyTarget = () => {
      if (sameChapter) {
        page = Math.max(0, Math.min(page + dir, totalPages - 1));
        if (srcText) srcText.scrollLeft = page * (colW + COL_GAP);
        updateIndicators();
        saveCurrentProgress();
        emitChange('page');
      } else if (nextChap) {
        selectMessage(nextChap, dir < 0);
      }
    };

    const rollback = () => {
      if (origMes && origMes.isConnected) {
        selectMessage(origMes, false);
        page = origPage;
        layout();
      }
    };

    return pageAnimator.start({
      mode,
      dir,
      chatEl,
      beforeMes: origMes,
      beforeScrollLeft: curScroll,
      beforeColW: curColW,
      visualMode: prefs.visualMode,
      pureBgCss: getPureBgCss(),
      applyTarget,
      rollback,
      getTargetMes: () => activeMes,
      interactive,
      onDone: () => {
        if (pendingSync) {
          pendingSync = false;
          scheduleLayout();
        }
      },
    });
  }

  function jumpToMessage(mesId, opts = {}) {
    if (!chatEl) return false;
    const target = chatEl.querySelector(`:scope > .mes[mesid="${CSS.escape(String(mesId))}"]`);
    if (!target) return false;
    pageAnimator.cancel();
    closeBars();
    selectMessage(target, false);

    if (store.get().flipMode !== 'scroll' && totalPages > 1) {
      const { charIndex, totalLength } = opts || {};
      if (Number.isFinite(charIndex) && Number.isFinite(totalLength) && totalLength > 0) {
        const ratio = Math.max(0, Math.min(1, charIndex / totalLength));
        page = Math.max(0, Math.min(totalPages - 1, Math.floor(ratio * totalPages)));
        layout();
      }
    }
    return true;
  }

  function focusMark(mesEl, markEl) {
    if (!isEnabled || !mesEl || !markEl) return false;
    pageAnimator.cancel();
    if (activeMes !== mesEl) {
      selectMessage(mesEl, false);
    }
    if (store.get().flipMode === 'scroll') {
      try { markEl.scrollIntoView({ block: 'center', behavior: 'instant' }); } catch {}
      return true;
    }
    const t = getMesText(mesEl);
    if (!t || !colW) return false;
    const tr = t.getBoundingClientRect();
    const mr = markEl.getBoundingClientRect();
    const cs = host.getComputedStyle(t);
    const padL = parseFloat(cs.paddingLeft) || 0;
    const offsetX = (mr.left - tr.left - padL) + t.scrollLeft;
    const targetPage = Math.max(0, Math.min(totalPages - 1, Math.floor((offsetX + 8) / (colW + COL_GAP))));
    if (targetPage !== page) {
      page = targetPage;
      layout();
    }
    return true;
  }

  function goEdge(edge, scope = 'message') {
    if (!isEnabled) return false;
    pageAnimator.cancel();
    if (scope === 'chat') {
      const list = getNavigableMessages();
      if (!list.length) return false;
      selectMessage(edge === 'start' ? list[0] : list[list.length - 1], edge === 'end');
      return true;
    }
    if (!activeMes) return false;
    if (store.get().flipMode === 'scroll') {
      const t = getMesText(activeMes);
      if (t) t.scrollTop = edge === 'start' ? 0 : t.scrollHeight;
      updateIndicators();
      return true;
    }
    page = edge === 'start' ? 0 : Math.max(0, totalPages - 1);
    layout();
    return true;
  }

  function setEnabled(val) {
    const next = Boolean(val);
    if (next === isEnabled && doc.body.classList.contains('str-reading') === next) return;
    pageAnimator.cancel();
    isEnabled = next;

    if (isEnabled) {
      lockSheldHeight(false);
      doc.body.classList.remove('str-top-open', 'str-bot-open', 'str-kb-open');
      mountChrome();
      applyAppearance();
      restoreOrPickInitialMessage();
      host.requestAnimationFrame(layout);
      antilag.scheduleSweep(500);
    } else {
      pendingSync = false;
      lockSheldHeight(false);
      clearBottomInline();
      doc.body.classList.remove('str-top-open', 'str-bot-open', 'str-kb-open');
      unmountChrome();
      if (chatEl) {
        chatEl.querySelectorAll('.mes.str-active').forEach((m) => {
          m.classList.remove('str-active', 'str-is-toolcall');
          const t = getMesText(m);
          if (t) {
            t.style.removeProperty('--str-col-w');
            t.scrollLeft = 0;
          }
        });
      }
      activeMes = null;
      applyAppearance();
      antilag.wakeRecentAndLazyOld();
      // Scroll smoothly to latest message on exit
      host.requestAnimationFrame(() => {
        if (!chatEl || isEnabled) return;
        const list = getAllMessages();
        const last = list[list.length - 1];
        if (last) {
          try { last.scrollIntoView({ block: 'end', behavior: 'instant' }); } catch {}
        }
        chatEl.scrollTop = chatEl.scrollHeight;
      });
    }
    emitChange('toggle');
  }

  // Gesture & click interaction binding
  const BASE_INTERACTIVE = 'a,button,input,textarea,select,summary,label,video,audio,iframe,[role="button"],[onclick],[contenteditable="true"],.rdpc-marker,#str-header,#str-footer,#str-badge';

  function isInteractiveTarget(target) {
    if (!target || typeof target.closest !== 'function') return false;
    if (target.closest(BASE_INTERACTIVE)) return true;
    const custom = (store.get().whitelistSelector || '').trim();
    if (custom) {
      try {
        if (target.closest(custom)) return true;
      } catch {}
    }
    return false;
  }

  function isInsideScrollableSubcard(target) {
    let el = target;
    while (el && el !== chatEl) {
      if (el.classList?.contains('mes_text')) break;
      if (el.scrollHeight > el.clientHeight + 6) {
        const oy = host.getComputedStyle(el).overflowY;
        if (oy === 'auto' || oy === 'scroll') return true;
      }
      el = el.parentElement;
    }
    return false;
  }

  function bindInteractions() {
    let drag = null;
    let suppressTapUntil = 0;

    onHost(chatEl, 'pointerdown', (e) => {
      if (!isEnabled || !store.get().swipeEnabled) return;
      if (!e.isPrimary || (e.pointerType === 'mouse' && e.button !== 0)) return;
      if (store.get().flipMode === 'scroll') return;
      if (isTopOpen() || isBotOpen() || Date.now() - lastBarCloseAt < 350) return;
      if (isInteractiveTarget(e.target) || isInsideScrollableSubcard(e.target)) return;

      const rect = chatEl.getBoundingClientRect();
      if (!rect.width || !rect.height) return;
      const vertical = store.get().flipMode === 'vertical';
      const now = host.performance.now();
      drag = {
        id: e.pointerId,
        x: e.clientX,
        y: e.clientY,
        startTime: now,
        lastPos: vertical ? e.clientY : e.clientX,
        lastTime: now,
        velocity: 0,
        span: vertical ? Math.max(200, rect.height * 0.7) : Math.max(180, rect.width * 0.78),
        vertical,
        val: 0,
        dir: 0,
        turnHandle: null,
        raf: 0,
      };
    });

    onHost(chatEl, 'pointermove', (e) => {
      if (!drag || drag.id !== e.pointerId) return;
      const dx = e.clientX - drag.x;
      const dy = e.clientY - drag.y;
      const primary = drag.vertical ? dy : dx;
      const cross = drag.vertical ? dx : dy;

      if (!drag.dir) {
        if (Math.abs(cross) > Math.abs(primary) * 1.5 && Math.abs(cross) > 18) {
          drag = null;
          return;
        }
        if (Math.abs(primary) < 10) return;
        drag.dir = primary < 0 ? 1 : -1;
        try { host.getSelection?.()?.removeAllRanges(); } catch {}
        if (store.get().flipMode !== 'none') {
          const handle = turn(drag.dir, true);
          if (!handle || !handle.dragTo) {
            drag = null;
            return;
          }
          drag.turnHandle = handle;
        }
      }

      const curPos = drag.vertical ? e.clientY : e.clientX;
      const now = host.performance.now();
      const dt = now - drag.lastTime;
      if (dt > 2) {
        drag.velocity = drag.velocity * 0.3 + (-(curPos - drag.lastPos) * drag.dir / dt) * 0.7;
        drag.lastPos = curPos;
        drag.lastTime = now;
      }
      drag.val = Math.max(0, Math.min(1, (-primary * drag.dir) / drag.span));
      if (drag.turnHandle && !drag.raf) {
        drag.raf = host.requestAnimationFrame(() => {
          if (!drag) return;
          drag.raf = 0;
          drag.turnHandle?.dragTo?.(drag.val);
        });
      }
    });

    const endDrag = (e) => {
      if (!drag || drag.id !== e.pointerId) return;
      if (drag.raf) {
        host.cancelAnimationFrame(drag.raf);
        drag.raf = 0;
      }
      const now = host.performance.now();
      const totalDt = Math.max(1, now - drag.startTime);
      const dx = e.clientX - drag.x;
      const dy = e.clientY - drag.y;
      const primary = drag.vertical ? dy : dx;

      if (drag.dir) {
        suppressTapUntil = now + 240;
        const avgV = (-primary * drag.dir) / totalDt;
        const peakV = Math.max(drag.velocity, avgV);
        const commit = e.type === 'pointerup' && (drag.val >= 0.14 || (peakV >= 0.22 && Math.abs(primary) >= 14));
        if (store.get().flipMode === 'none') {
          if (commit) turn(drag.dir, false);
        } else {
          drag.turnHandle?.finish?.(drag.val, commit, peakV);
        }
      }
      drag = null;
    };

    onHost(chatEl, 'pointerup', endDrag);
    onHost(chatEl, 'pointercancel', endDrag);

    onHost(chatEl, 'click', (e) => {
      if (!isEnabled || host.performance.now() < suppressTapUntil) return;
      if (isInteractiveTarget(e.target)) return;
      try {
        if (host.getSelection?.()?.toString()) return;
      } catch {}

      if (isTopOpen() || isBotOpen()) {
        closeBars();
        return;
      }
      if (Date.now() - lastBarCloseAt < 350) return;

      const rect = chatEl.getBoundingClientRect();
      if (!rect.width || !rect.height) return;
      const py = e.clientY - rect.top;
      const rx = (e.clientX - rect.left) / rect.width;
      const ry = py / rect.height;

      // Fullscreen shell edge reveal for top/bottom ST bars
      if (isFullscreenShell()) {
        if (py <= 52) {
          setTopBar(true);
          return;
        }
        if (py >= rect.height - 68) {
          setBotBar(true);
          return;
        }
      }

      const prefs = store.get();
      if (prefs.flipMode === 'scroll') {
        if (rx >= 0.25 && rx <= 0.75 && ry >= 0.28 && ry <= 0.72) {
          readerPanel.open();
        }
        return;
      }

      if (!prefs.tapFlipEnabled) {
        if (rx >= 0.32 && rx <= 0.68 && ry >= 0.28 && ry <= 0.72) {
          readerPanel.open();
        }
        return;
      }

      if (prefs.flipMode === 'vertical') {
        if (ry < 0.34) turn(-1);
        else if (ry > 0.66) turn(1);
        else readerPanel.open();
      } else {
        if (rx < 0.32) turn(-1);
        else if (rx > 0.68) turn(1);
        else readerPanel.open();
      }
    });

    // Follow newly sent user message
    onHost(doc, 'click', (e) => {
      if (!isEnabled || !store.get().autoFollowNew) return;
      if (e.target?.closest?.('#send_but') && doc.getElementById('send_textarea')?.value?.trim()) {
        const list = getNavigableMessages();
        const maxId = list.reduce((mx, m) => Math.max(mx, Number(m.getAttribute('mesid')) || -1), -1);
        pendingFollowAfterId = maxId;
        pendingFollowUntil = Date.now() + 25000;
        setBotBar(false);
      }
    }, true);

    // Keyboard navigation
    onHost(doc, 'keydown', (e) => {
      if (!isEnabled || readerPanel.isOpen() || readerModals.isOpen()) return;
      if (e.target?.closest?.('input,textarea,select,[contenteditable="true"],dialog,.popup')) return;
      if (e.ctrlKey || e.altKey || e.metaKey) return;
      if (e.key === 'Escape') {
        if (isTopOpen() || isBotOpen()) closeBars();
        return;
      }
      if (isTopOpen() || isBotOpen() || hasOpenDrawer()) return;
      if (e.key === 'ArrowLeft' || e.key === 'PageUp') {
        e.preventDefault();
        turn(-1);
      } else if (e.key === 'ArrowRight' || e.key === 'PageDown' || e.key === ' ') {
        e.preventDefault();
        turn(1);
      }
    });

    // Resize & visualViewport
    onHost(host, 'resize', () => {
      scheduleViewport();
      if (isEnabled && !isBotOpen() && !lockedSheldH) {
        pageAnimator.cancel();
        scheduleLayout();
      }
    }, { passive: true });
    if (host.visualViewport) {
      onHost(host.visualViewport, 'resize', scheduleViewport, { passive: true });
      onHost(host.visualViewport, 'scroll', scheduleViewport, { passive: true });
    }
  }

  function bindObserversAndST() {
    if (typeof host.MutationObserver === 'function') {
      chatObserver = new host.MutationObserver((mutations) => {
        if (!isEnabled || lifecycle.disposed) return;
        let needsLayout = false;
        for (const m of mutations) {
          const t = m.target.nodeType === 1 ? m.target : m.target.parentElement;
          if (!t || headerEl?.contains(t) || footerEl?.contains(t) || badgeEl?.contains(t)) continue;
          if (m.target === chatEl && m.type === 'childList') {
            needsLayout = true;
            continue;
          }
          const mes = t.closest?.('.mes[mesid]');
          if (mes) {
            wordCountCache.delete(mes);
            if (mes === activeMes) {
              pageAnimator.invalidateCache();
              needsLayout = true;
            }
          }
        }
        if (!needsLayout || doc.body.classList.contains('str-kb-open')) return;
        if (pageAnimator.isTurning()) {
          pendingSync = true;
          return;
        }
        scheduleLayout();
      });
      chatObserver.observe(chatEl, { childList: true, subtree: true, characterData: true });
    }

    const formEl = doc.getElementById('form_sheld');
    if (formEl && typeof host.ResizeObserver === 'function') {
      formResizeObserver = new host.ResizeObserver(() => {
        if (isEnabled && isBotOpen()) syncBottomPos();
      });
      formResizeObserver.observe(formEl);
    }

    const ctx = getSTContext();
    const es = ctx?.eventSource;
    const et = ctx?.eventTypes;
    if (es && et) {
      const onChatChanged = () => {
        pageAnimator.cancel();
        closeBars();
        activeMes = null;
        page = 0;
        if (isEnabled) {
          host.setTimeout(() => {
            if (!lifecycle.disposed && isEnabled) {
              restoreOrPickInitialMessage();
              antilag.scheduleSweep(600);
            }
          }, 80);
        }
      };
      const onSwiped = (id) => {
        if (isEnabled && activeMes && Number(activeMes.getAttribute('mesid')) === Number(id)) {
          pageAnimator.cancel();
          page = 0;
          scheduleLayout();
        }
      };
      const onReceived = () => {
        if (!isEnabled) return;
        if (store.get().autoFollowNew) {
          const list = getNavigableMessages();
          const latest = list[list.length - 1];
          if (latest && latest !== activeMes) {
            pageAnimator.cancel();
            selectMessage(latest, false);
            return;
          }
        }
        scheduleLayout();
        antilag.scheduleSweep(700);
      };
      const onUpdated = () => {
        if (isEnabled) {
          scheduleLayout();
          antilag.scheduleSweep(700);
        }
      };

      if (et.CHAT_CHANGED) es.on(et.CHAT_CHANGED, onChatChanged);
      if (et.MESSAGE_SWIPED) es.on(et.MESSAGE_SWIPED, onSwiped);
      if (et.MESSAGE_RECEIVED) es.on(et.MESSAGE_RECEIVED, onReceived);
      if (et.MESSAGE_UPDATED) es.on(et.MESSAGE_UPDATED, onUpdated);
      if (et.GENERATION_ENDED) es.on(et.GENERATION_ENDED, onUpdated);

      unbindST = () => {
        if (et.CHAT_CHANGED) es.removeListener?.(et.CHAT_CHANGED, onChatChanged);
        if (et.MESSAGE_SWIPED) es.removeListener?.(et.MESSAGE_SWIPED, onSwiped);
        if (et.MESSAGE_RECEIVED) es.removeListener?.(et.MESSAGE_RECEIVED, onReceived);
        if (et.MESSAGE_UPDATED) es.removeListener?.(et.MESSAGE_UPDATED, onUpdated);
        if (et.GENERATION_ENDED) es.removeListener?.(et.GENERATION_ENDED, onUpdated);
      };
    }
  }

  function init() {
    chatEl = doc.getElementById('chat');
    sheldEl = doc.getElementById('sheld');
    if (!chatEl || !sheldEl) return false;

    trackStyle(STYLE_READER_ID, buildReaderCss());
    bindInteractions();
    bindObserversAndST();

    store.subscribe((prefs, changedKeys) => {
      if (changedKeys.includes('enabled')) {
        setEnabled(prefs.enabled);
      } else {
        applyAppearance();
      }
    });

    setEnabled(store.get().enabled);
    return true;
  }

  function getStatus() {
    return {
      enabled: isEnabled,
      visualMode: store.get().visualMode,
      flipMode: store.get().flipMode,
      mesId: activeMes ? activeMes.getAttribute('mesid') : null,
      page,
      totalPages,
    };
  }

  function getActiveMessage() {
    return activeMes;
  }

  addCleanup(() => {
    if (layoutRaf) host.cancelAnimationFrame(layoutRaf);
    if (vpRaf) host.cancelAnimationFrame(vpRaf);
    if (unlockTimer) host.clearTimeout(unlockTimer);
    if (chatObserver) { try { chatObserver.disconnect(); } catch {} chatObserver = null; }
    if (formResizeObserver) { try { formResizeObserver.disconnect(); } catch {} formResizeObserver = null; }
    if (unbindST) { try { unbindST(); } catch {} unbindST = null; }
    if (isEnabled) setEnabled(false);
    unmountChrome();
    doc.documentElement.classList.remove('str-lock');
    doc.body.classList.remove(
      'str-reading', 'str-mode-pure', 'str-mode-theme', 'str-fullscreen-shell',
      'str-scroll-mode', 'str-show-badge', 'str-tc-compact',
      'str-top-open', 'str-bot-open', 'str-kb-open', 'str-turning'
    );
    [
      '--str-paper', '--str-ink', '--str-quote', '--str-top-bg', '--str-mid-bg', '--str-bot-bg',
      '--str-top-ink', '--str-bot-ink', '--str-font-size', '--str-line-height', '--str-para-gap',
      '--str-text-indent', '--str-text-align', '--str-pad-x', '--str-pad-y', '--str-bg-img',
    ].forEach((k) => doc.body.style.removeProperty(k));
    ['--str-vh', '--str-vtop'].forEach((k) => doc.documentElement.style.removeProperty(k));
  });

  return {
    init,
    setEnabled,
    applyAppearance,
    layout,
    turn,
    jumpToMessage,
    focusMark,
    goEdge,
    getStatus,
    getActiveMessage,
    onChange,
  };
})();
