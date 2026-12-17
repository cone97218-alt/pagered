// Single-Chapter Focus Pagination Core Engine
// Theme Mode: #chat multi-column viewport (gap 0, exact 100% width)
// Pure Mode:  .mes_block scroll viewport + .mes_text multi-column (gap COL_GAP)

const readerEngine = (() => {
  let chatEl = null;
  let sheldEl = null;
  let activeMes = null;
  let lastActiveMesId = null;
  let page = 0;
  let totalPages = 1;
  let colW = 300;
  let isEnabled = false;
  let layoutRaf = 0;
  let pendingSync = false;
  let pendingFollowAfterId = null;
  let pendingFollowUntil = 0;
  let origThemeColor = null;
  let chatObserver = null;
  let stopBtnObserver = null;
  let unbindST = null;
  let unbindCtx2Tool = null;
  let lastChatKey = null;
  let tempAllowedHiddenMesId = null;
  let isRestoring = false;
  let restoreSettleTimer = null;

  const wordCountCache = new WeakMap();
  const scrollBoundSet = new WeakSet();
  const wrappedSigCache = new WeakMap();
  const changeListeners = new Set();

  // Zero-reflow deterministic card tagging (no offsetHeight reads)
  function classifyMessageBlocks(mes) {
    const mt = getMesText(mes);
    if (!mt) return;
    const sig = `${mt.childElementCount}:${mt.textContent?.length || 0}`;
    if (wrappedSigCache.get(mes) === sig) return;
    wrappedSigCache.set(mes, sig);

    mt.querySelectorAll('details').forEach((det) => {
      det.classList.toggle('str-rich-details', Boolean(det.querySelector('iframe, table, svg, canvas, style, img, input, button')));
    });

    for (const child of mt.children) {
      if (!child || ['P', 'DETAILS', 'STYLE', 'SCRIPT', 'HR', 'BR', 'IFRAME', 'PRE'].includes(child.tagName)) continue;
      const pCount = child.querySelectorAll('p').length;
      const textLen = (child.textContent || '').replace(/\s+/g, '').length;
      if ((pCount >= 2 && textLen > 160) || textLen > 260) {
        child.classList.remove('str-status-card');
        continue;
      }
      const isCard = Boolean(child.querySelector('input[type="checkbox"], input[type="radio"], button, [onclick]'))
        || (Boolean(child.querySelector('table, svg, canvas, iframe')) && pCount <= 1);
      child.classList.toggle('str-status-card', isCard);
    }
  }

  function clearClassifiedBlocks() {
    if (!chatEl) return;
    chatEl.querySelectorAll('.str-status-card, .str-rich-details').forEach((el) => {
      el.classList.remove('str-status-card', 'str-rich-details');
    });
  }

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

  const isPureMode = () => store.get().visualMode === 'pure';
  const getActiveFlipMode = () => {
    const p = store.get();
    return p.visualMode === 'pure' ? p.pureFlipMode : p.themeFlipMode;
  };
  const isActiveSwipeEnabled = () => {
    const p = store.get();
    return p.visualMode === 'pure' ? Boolean(p.pureSwipeEnabled) : Boolean(p.themeSwipeEnabled);
  };
  const isActiveTapFlipEnabled = () => {
    const p = store.get();
    return p.visualMode === 'pure' ? Boolean(p.pureTapFlipEnabled) : Boolean(p.themeTapFlipEnabled);
  };
  const isToolCallMessage = (mes) => Boolean(mes && (mes.classList.contains('toolCall') || mes.classList.contains('twt-toolcall-mes')));
  const isHiddenFloor = (mes) => Boolean(mes && mes.getAttribute('is_system') === 'true');
  const isFloorTemporarilyAllowed = (mes) => Boolean(mes && tempAllowedHiddenMesId != null && mes.getAttribute('mesid') === String(tempAllowedHiddenMesId));

  function getAllMessages() {
    if (!chatEl) return [];
    return Array.from(chatEl.querySelectorAll(':scope > .mes[mesid]'));
  }

  function hasChatMessages() {
    if (!chatEl) return false;
    if (chatEl.querySelector('.welcomePanel, #welcomePanel, .welcome_panel')) return false;
    return Boolean(chatEl.querySelector(':scope > .mes[mesid]'));
  }

  const isReadingActive = () => isEnabled && hasChatMessages();

  function getNavigableMessages() {
    let list = getAllMessages();
    if (!store.get().showHiddenFloors) {
      list = list.filter((m) => !isHiddenFloor(m) || isFloorTemporarilyAllowed(m));
    }
    if (store.get().toolCallMode === 'skip') {
      const filtered = list.filter((m) => !isToolCallMessage(m));
      if (filtered.length) list = filtered;
    }
    return list;
  }

  function findNeighborVisibleMessage(refMes) {
    const all = getAllMessages();
    const navList = getNavigableMessages();
    if (!navList.length) return { target: null, dir: 1 };
    if (!refMes) return { target: navList[navList.length - 1], dir: 1 };
    const refIdx = all.indexOf(refMes);
    if (refIdx < 0) return { target: navList[navList.length - 1], dir: 1 };
    const navSet = new Set(navList);
    for (let i = refIdx + 1; i < all.length; i += 1) {
      if (navSet.has(all[i])) return { target: all[i], dir: 1 };
    }
    for (let i = refIdx - 1; i >= 0; i -= 1) {
      if (navSet.has(all[i])) return { target: all[i], dir: -1 };
    }
    return { target: null, dir: 1 };
  }

  function moveFromHiddenActive(refMes) {
    if (!isReadingActive() || !chatEl) return;
    const { target, dir } = findNeighborVisibleMessage(refMes);
    if (!target) {
      pageAnimator.cancel();
      selectMessage(null);
      return;
    }
    const mode = getActiveFlipMode();
    if (!refMes || !refMes.isConnected || mode === 'scroll' || mode === 'none' || pageAnimator.isTurning()) {
      pageAnimator.cancel();
      selectMessage(target, false);
      return;
    }
    const vp = getScrollViewport(refMes);
    const curScroll = vp ? vp.scrollLeft : 0;
    const curColW = colW;
    const origMes = refMes;
    const origPage = page;
    const { headerEl, footerEl } = readerChrome.getElements();
    pageAnimator.start({
      mode,
      dir,
      chatEl,
      sheldEl,
      headerEl,
      footerEl,
      beforeMes: origMes,
      beforeScrollLeft: curScroll,
      beforeColW: curColW,
      sameChapter: false,
      targetScrollLeft: NaN,
      visualMode: store.get().visualMode,
      applyTarget: () => selectMessage(target, false),
      rollback: () => {
        if (origMes && origMes.isConnected) {
          selectMessage(origMes, false);
          page = origPage;
          layout();
        }
      },
      interactive: false,
      onDone: () => {
        updateIndicators();
        saveCurrentProgress();
        markStableAnchor();
        emitChange('chapter');
        if (pendingSync) {
          pendingSync = false;
          scheduleLayout();
        }
      },
    });
  }

  const getMesBlock = (mes = activeMes) => (mes ? mes.querySelector('.mes_block') : null);
  const getMesText = (mes = activeMes) => (mes ? mes.querySelector('.mes_text') : null);
  const getScrollViewport = (mes = activeMes) => (isPureMode() ? getMesBlock(mes) : chatEl);
  const getColumnStep = () => (isPureMode() ? (colW + COL_GAP) : colW);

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

  function updateIndicators() {
    const prefs = store.get();
    const isScroll = getActiveFlipMode() === 'scroll';
    let scrollPct = 100;
    let canPrevChap = false;
    let canNextChap = false;
    if (activeMes && isScroll) {
      const vp = getScrollViewport(activeMes);
      const maxSc = vp ? Math.max(0, vp.scrollHeight - vp.clientHeight) : 0;
      scrollPct = maxSc > 2 ? Math.min(100, Math.max(0, Math.round((vp.scrollTop / maxSc) * 100))) : 100;
      const navList = getNavigableMessages();
      const idx = navList.indexOf(activeMes);
      canPrevChap = idx > 0;
      canNextChap = idx >= 0 && idx < navList.length - 1;
    }
    readerChrome.update({
      activeMes,
      isScroll,
      page,
      totalPages,
      words: activeMes ? getWordCount(activeMes) : 0,
      scrollPct,
      canPrevChap,
      canNextChap,
      badgeStyle: prefs.themeBadgeStyle,
    });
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
      meta.setAttribute('content', getActivePalette().top);
    } else if (meta && origThemeColor !== null) {
      if (origThemeColor) meta.setAttribute('content', origThemeColor);
      else meta.remove();
      origThemeColor = null;
    }
  }

  function clearActiveAttr(mes) {
    if (!mes) return;
    mes.removeAttribute('data-str-active');
    mes.classList.remove('str-is-toolcall');
    const mb = getMesBlock(mes);
    const mt = getMesText(mes);
    if (mb) {
      mb.style.removeProperty('--str-vp-w');
      mb.style.removeProperty('--str-vp-h');
      mb.scrollLeft = 0;
    }
    if (mt) mt.style.removeProperty('--str-col-w');
  }

  function deactivateReadingDom() {
    pendingSync = false;
    if (reflowTimer) {
      host.clearTimeout(reflowTimer);
      reflowTimer = 0;
    }
    if (contentRO) {
      try { contentRO.disconnect(); } catch {}
      observedContentMes = null;
      observedContentCount = 0;
      observedContentFirst = null;
    }
    fullscreenShell.reset();
    readerChrome.unmount();
    if (chatEl) {
      chatEl.style.removeProperty('--str-col-w');
      chatEl.style.removeProperty('--str-vp-h');
      chatEl.scrollLeft = 0;
      chatEl.querySelectorAll('.mes[data-str-active="1"]').forEach(clearActiveAttr);
    }
    activeMes = null;
    lastActiveMesId = null;
    stableAnchor = null;
  }

  function suspendToWelcome() {
    pageAnimator.cancel();
    deactivateReadingDom();
    applyAppearance();
  }

  function applyAppearance() {
    const prefs = store.get();
    const body = doc.body;
    const html = doc.documentElement;
    const pure = prefs.visualMode === 'pure';
    const active = isReadingActive();
    const hideTop = active && (pure || Boolean(prefs.themeHideTop));
    const hideBot = active && (pure || Boolean(prefs.themeHideBot));

    pageAnimator.invalidateCache();

    // Release any bar reveal / height-lock states when a hidden bar is restored to native
    if (!hideTop) fullscreenShell.setTopBar(false);
    if (!hideBot) fullscreenShell.setBotBar(false);
    if (!hideTop && !hideBot) fullscreenShell.reset();

    html.classList.toggle('str-lock', hideTop);
    body.classList.toggle('str-reading', active);
    body.classList.toggle('str-mode-pure', active && pure);
    body.classList.toggle('str-mode-theme', active && !pure);
    body.classList.toggle('str-hide-top', hideTop);
    body.classList.toggle('str-hide-bot', hideBot);
    body.classList.toggle('str-clean-decor', active && (pure ? Boolean(prefs.pureCleanDecor) : Boolean(prefs.themeCleanDecor)));
    body.classList.toggle('str-scroll-mode', active && getActiveFlipMode() === 'scroll');

    body.classList.toggle('str-show-badge', active && !pure && Boolean(prefs.themeShowBadge));
    body.classList.toggle('str-show-gen-status', active && Boolean(prefs.showGenStatus));
    body.classList.toggle('str-show-retry-status', active && Boolean(prefs.showRetryStatus));
    body.classList.toggle('str-theme-typo', active && !pure && Boolean(prefs.themeCustomTypo));
    body.classList.toggle('str-theme-pad-x', active && !pure && (Number(prefs.themePadLeft) !== 0 || Number(prefs.themePadRight) !== 0));
    body.classList.toggle('str-hide-header', active && pure && !prefs.pureShowHeader);
    body.classList.toggle('str-hide-footer', active && pure && !prefs.pureShowFooter);
    body.classList.toggle('str-tc-compact', active && prefs.toolCallMode === 'compact');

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
    s.setProperty('--str-letter-spacing', `${prefs.pureLetterSpacing}px`);
    s.setProperty('--str-font-weight', prefs.pureFontWeight || 'normal');
    s.setProperty('--str-text-indent', prefs.pureIndent ? '2em' : '0em');
    s.setProperty('--str-text-align', prefs.pureAlign);
    s.setProperty('--str-pad-x', `${prefs.purePadX}px`);
    s.setProperty('--str-pad-y', `${prefs.purePadY}px`);
    s.setProperty('--str-status-scale', String(prefs.statusScale));

    s.setProperty('--str-t-font-size', `${prefs.themeFontSize}px`);
    s.setProperty('--str-t-line-height', String(prefs.themeLineHeight));
    s.setProperty('--str-t-para-gap', `${prefs.themeParaGap}em`);
    s.setProperty('--str-t-letter-spacing', `${prefs.themeLetterSpacing}px`);
    s.setProperty('--str-t-font-weight', prefs.themeFontWeight || 'normal');
    s.setProperty('--str-t-indent', prefs.themeIndent ? '2em' : '0em');
    s.setProperty('--str-t-align', prefs.themeAlign);
    s.setProperty('--str-t-pad-top', `${prefs.themePadTop}px`);
    s.setProperty('--str-t-pad-bot', `${prefs.themePadBottom}px`);
    s.setProperty('--str-t-pad-l', `${prefs.themePadLeft}px`);
    s.setProperty('--str-t-pad-r', `${prefs.themePadRight}px`);

    fontManager.applyActiveFont().catch(() => {});

    const wp = prefs.pureBgEnabled && prefs.pureBgId ? wallpaperDB.getById(prefs.pureBgId) : null;
    if (wp && wp.url) s.setProperty('--str-bg-img', `url("${wp.url}")`);
    else s.removeProperty('--str-bg-img');

    syncStatusBarColor(active && pure);
    antilag.apply();

    if (active) {
      readerChrome.mount(chatEl, pure);
      if (chatEl) {
        chatEl.scrollLeft = 0;
        if (pure) chatEl.style.removeProperty('--str-col-w');
      }
      if (activeMes) {
        const mb = getMesBlock(activeMes);
        const mt = getMesText(activeMes);
        if (mb) { mb.scrollLeft = 0; if (!pure) mb.style.removeProperty('--str-vp-w'); }
        if (mt && !pure) mt.style.removeProperty('--str-col-w');
      }
      layout();
      markStableAnchor();
    } else {
      readerChrome.unmount();
    }
    emitChange('appearance');
  }

  function layout() {
    if (!isReadingActive() || !chatEl) return;
    const pure = isPureMode();
    const isScroll = getActiveFlipMode() === 'scroll';

    if (activeMes) {
      const vp = getScrollViewport(activeMes);
      if (vp && !scrollBoundSet.has(vp)) {
        scrollBoundSet.add(vp);
        let scRaf = 0;
        onHost(vp, 'scroll', () => {
          if (!isReadingActive() || getActiveFlipMode() !== 'scroll' || scRaf) return;
          scRaf = host.requestAnimationFrame(() => {
            scRaf = 0;
            updateIndicators();
            saveCurrentProgress();
          });
        }, { passive: true });
      }

      if (pure) {
        const mb = getMesBlock(activeMes);
        const mt = getMesText(activeMes);
        const mesW = Math.floor(activeMes.getBoundingClientRect().width || chatEl.clientWidth || 300);
        if (mb && mt && mesW > 40) {
          colW = mesW;
          const colStr = `${colW}px`;
          const vpH = Math.floor(mb.clientHeight || 0);
          if (mb.style.getPropertyValue('--str-vp-w') !== colStr) mb.style.setProperty('--str-vp-w', colStr);
          if (vpH > 120 && mb.style.getPropertyValue('--str-vp-h') !== `${vpH}px`) mb.style.setProperty('--str-vp-h', `${vpH}px`);
          if (isScroll) {
            mt.style.removeProperty('--str-col-w');
            mb.scrollLeft = 0;
            totalPages = 1;
            page = 0;
          } else {
            if (mt.style.getPropertyValue('--str-col-w') !== colStr) mt.style.setProperty('--str-col-w', colStr);
            const step = colW + COL_GAP;
            totalPages = Math.max(1, Math.ceil((mb.scrollWidth + COL_GAP - 8) / step));
            page = Math.max(0, Math.min(page, totalPages - 1));
            mb.scrollLeft = page * step;
          }
        }
      } else {
        const exactW = chatEl.getBoundingClientRect().width || chatEl.clientWidth || 300;
        const chatH = Math.floor(chatEl.clientHeight || 0);
        if (chatH > 120) chatEl.style.setProperty('--str-vp-h', `${chatH}px`);
        if (exactW > 40) {
          colW = exactW;
          if (isScroll) {
            chatEl.style.removeProperty('--str-col-w');
            chatEl.scrollLeft = 0;
            totalPages = 1;
            page = 0;
          } else {
            const colStr = `${Math.floor(exactW)}px`;
            if (chatEl.style.getPropertyValue('--str-col-w') !== colStr) {
              chatEl.style.setProperty('--str-col-w', colStr);
            }
            totalPages = Math.max(1, Math.ceil((chatEl.scrollWidth - 4) / exactW));
            page = Math.max(0, Math.min(page, totalPages - 1));
            chatEl.scrollLeft = Math.round(page * exactW);
          }
        }
      }

      saveCurrentProgress();
    }

    updateIndicators();
    fullscreenShell.syncBottomPos();
  }

  function scheduleLayout() {
    if (!isEnabled || layoutRaf) return;
    layoutRaf = host.requestAnimationFrame(() => {
      layoutRaf = 0;
      syncActiveFromDom();
    });
  }

  // === Content reflow guard (image insertion / 柏宝绘 card hydration) ===
  // Embedded media changes column height without touching light-DOM text, so the mutation
  // observer never fires. A ResizeObserver on media/card hosts catches it, then the page is
  // recomputed around a text anchor so the sentence the user was reading stays in place.
  let contentRO = null;
  let observedContentMes = null;
  let observedContentCount = 0;
  let observedContentFirst = null;
  let reflowTimer = 0;
  let stableAnchor = null;
  const contentSizes = new WeakMap();

  function applyPageOffset() {
    if (!activeMes) return;
    const vp = getScrollViewport(activeMes);
    if (!vp) return;
    vp.scrollLeft = Math.round(page * getColumnStep());
  }

  function firstTextNode(root) {
    if (!root) return null;
    if (root.nodeType === 3) return root;
    try {
      const walker = doc.createTreeWalker(root, 4 /* SHOW_TEXT */);
      return walker.nextNode();
    } catch {
      return null;
    }
  }

  function captureReadingAnchor() {
    if (typeof doc.caretRangeFromPoint !== 'function') return null;
    const vp = getScrollViewport();
    const mt = getMesText();
    if (!vp || !mt || !activeMes) return null;
    const vr = vp.getBoundingClientRect();
    if (vr.width < 40 || vr.height < 40) return null;
    const probes = [
      [vr.left + 12, vr.top + 20],
      [vr.left + 24, vr.top + 48],
      [vr.left + Math.min(80, vr.width * 0.28), vr.top + 36],
    ];
    let node = null;
    let offset = 0;
    for (const [px, py] of probes) {
      let range = null;
      try { range = doc.caretRangeFromPoint(px, py); } catch { continue; }
      if (!range) continue;
      let cand = range.startContainer;
      let off = range.startOffset;
      if (cand && cand.nodeType !== 3) {
        // 绝不从 mt/vp 根容器取 firstTextNode，否则会退化到第 0 页首字导致跳回首页
        if (cand === mt || cand === vp) continue;
        const text = firstTextNode(cand);
        if (text) {
          cand = text;
          off = 0;
        }
      }
      if (!cand || !mt.contains(cand)) continue;
      try {
        const chk = doc.createRange();
        if (cand.nodeType === 3) chk.setStart(cand, Math.min(off, cand.length));
        else chk.setStart(cand, Math.min(off, cand.childNodes.length));
        chk.collapse(true);
        const r = chk.getBoundingClientRect();
        if (r && r.left >= vr.left - 12 && r.left <= vr.right + 12) {
          node = cand;
          offset = off;
          break;
        }
      } catch {}
    }
    if (!node) return null;
    let charOffset = null;
    try {
      const pre = doc.createRange();
      pre.selectNodeContents(mt);
      pre.setEnd(node, offset);
      charOffset = pre.toString().length;
    } catch {}
    return { node, offset, charOffset, mesId: activeMes.getAttribute('mesid') };
  }

  // Character offset survives an ST re-render that replaces .mes_text (image tag written, message
  // redrawn): the old text node is gone, but the plain text before the reading point is the same.
  function resolveCharOffset(mt, target) {
    if (!Number.isFinite(target) || target < 0) return null;
    try {
      const walker = doc.createTreeWalker(mt, 4 /* SHOW_TEXT */);
      let acc = 0;
      let node = walker.nextNode();
      while (node) {
        const len = node.length || 0;
        if (acc + len >= target) return { node, offset: Math.max(0, Math.min(len, target - acc)) };
        acc += len;
        node = walker.nextNode();
      }
    } catch {}
    return null;
  }

  function pageForAnchor(anchor) {
    if (!anchor) return null;
    if (!activeMes || anchor.mesId !== activeMes.getAttribute('mesid')) return null;
    const vp = getScrollViewport();
    const mt = getMesText();
    if (!vp || !mt) return null;
    const step = getColumnStep();
    if (!(step > 0)) return null;
    let node = anchor.node;
    let offset = anchor.offset;
    if (!node || !node.isConnected || !mt.contains(node)) {
      const resolved = resolveCharOffset(mt, anchor.charOffset);
      if (!resolved) return null;
      node = resolved.node;
      offset = resolved.offset;
    }
    let rect = null;
    try {
      const range = doc.createRange();
      if (node.nodeType === 3) {
        range.setStart(node, Math.min(offset, node.length));
      } else {
        range.setStart(node, Math.min(offset, node.childNodes.length));
      }
      range.collapse(true);
      rect = range.getBoundingClientRect();
    } catch {
      return null;
    }
    if (!rect) return null;
    const vr = vp.getBoundingClientRect();
    const offsetX = rect.left - vr.left + vp.scrollLeft;
    if (!Number.isFinite(offsetX)) return null;
    return Math.max(0, Math.min(totalPages - 1, Math.floor((offsetX + 6) / step)));
  }

  function relayoutPreservingAnchor() {
    if (!isReadingActive() || !activeMes) return;
    if (getActiveFlipMode() === 'scroll') {
      pageAnimator.invalidateCache();
      layout();
      return;
    }
    const anchor = stableAnchor;
    pageAnimator.invalidateCache();
    layout();
    const target = anchor ? pageForAnchor(anchor) : null;
    if (target != null && target !== page) {
      page = target;
      applyPageOffset();
      updateIndicators();
      saveCurrentProgress();
      emitChange('reflow');
    }
    stableAnchor = captureReadingAnchor();
  }

  // Snapshot the text at the page's top-left after an explicit user action, so a later
  // in-place reflow (image inserted above, card hydrated) can put that same text back on screen.
  function markStableAnchor() {
    stableAnchor = getActiveFlipMode() === 'scroll' ? null : captureReadingAnchor();
  }

  function scheduleReflow() {
    if (reflowTimer || lifecycle.disposed) return;
    reflowTimer = host.setTimeout(() => {
      reflowTimer = 0;
      if (!isReadingActive()) return;
      if (pageAnimator.isTurning()) {
        scheduleReflow();
        return;
      }
      if (doc.body.classList.contains('str-kb-open')) return;
      relayoutPreservingAnchor();
    }, 140);
  }

  function refreshContentObserver() {
    if (typeof host.ResizeObserver !== 'function') return;
    const mt = getMesText();
    if (!mt) {
      if (contentRO && observedContentMes) {
        try { contentRO.disconnect(); } catch {}
        observedContentMes = null;
        observedContentCount = 0;
        observedContentFirst = null;
      }
      return;
    }
    const targets = [];
    mt.querySelectorAll('img, video, iframe, canvas, [data-bbi-slot], .mes_media_wrapper, .mes_media_container, table, pre').forEach((el) => targets.push(el));
    const first = targets[0] || null;
    if (observedContentMes === mt && observedContentCount === targets.length && observedContentFirst === first) return;
    if (!contentRO) {
      contentRO = new host.ResizeObserver((entries) => {
        let changed = false;
        for (const en of entries) {
          const r = en.contentRect;
          const sig = `${Math.round(r.width)}x${Math.round(r.height)}`;
          const prev = contentSizes.get(en.target);
          contentSizes.set(en.target, sig);
          if (prev && prev !== sig) changed = true;
        }
        if (changed) scheduleReflow();
      });
    }
    try { contentRO.disconnect(); } catch {}
    observedContentMes = mt;
    observedContentCount = targets.length;
    observedContentFirst = first;
    for (const el of targets) {
      try { contentRO.observe(el); } catch {}
    }
  }

  function saveCurrentProgress() {
    if (isRestoring || !isReadingActive() || !activeMes) return;
    const mesId = activeMes.getAttribute('mesid');
    if (mesId == null) return;
    const vp = getScrollViewport(activeMes);
    const isScroll = getActiveFlipMode() === 'scroll';
    const ratio = isScroll
      ? (vp && vp.scrollHeight > vp.clientHeight ? vp.scrollTop / (vp.scrollHeight - vp.clientHeight) : 0)
      : (totalPages > 1 ? page / (totalPages - 1) : 0);
    store.setPosition(getChatKey(), mesId, page, {
      ratio,
      scrollTop: isScroll && vp ? vp.scrollTop : 0,
    });
  }

  function cancelRestoreGuard() {
    isRestoring = false;
    if (restoreSettleTimer) {
      host.clearTimeout(restoreSettleTimer);
      restoreSettleTimer = null;
    }
  }

  function selectMessage(mesEl, goLast = false, initialPage = null) {
    if (!mesEl) {
      if (activeMes) clearActiveAttr(activeMes);
      activeMes = null;
      lastActiveMesId = null;
      tempAllowedHiddenMesId = null;
      readerChrome.setAllHiddenFallback(chatEl, hasChatMessages());
      updateIndicators();
      return;
    }
    readerChrome.setAllHiddenFallback(chatEl, false);
    if (tempAllowedHiddenMesId != null && mesEl.getAttribute('mesid') !== String(tempAllowedHiddenMesId)) {
      tempAllowedHiddenMesId = null;
    }
    const changed = activeMes !== mesEl;
    if (activeMes && changed) {
      clearActiveAttr(activeMes);
      if (chatEl) chatEl.scrollLeft = 0;
      pageAnimator.invalidateCache();
    }
    activeMes = mesEl;
    lastActiveMesId = activeMes.getAttribute('mesid');
    activeMes.classList.toggle('str-is-toolcall', isToolCallMessage(activeMes));
    if (Number.isFinite(initialPage) && initialPage >= 0) {
      page = Math.floor(initialPage);
    } else if (changed) {
      page = 0;
    }

    antilag.wakeMessage(activeMes);
    activeMes.setAttribute('data-str-active', '1');
    classifyMessageBlocks(activeMes);
    layout();
    refreshContentObserver();

    if (getActiveFlipMode() === 'scroll') {
      const vp = getScrollViewport(activeMes);
      if (vp && changed) vp.scrollTop = goLast ? vp.scrollHeight : 0;
    } else if (goLast) {
      page = Math.max(0, totalPages - 1);
      layout();
    }

    antilag.scheduleSweep(600);
    if (isPureMode() && getActiveFlipMode() !== 'none' && getActiveFlipMode() !== 'scroll') {
      const targetForWarm = activeMes;
      host.setTimeout(() => {
        if (!lifecycle.disposed && activeMes === targetForWarm) {
          pageAnimator.prewarm(targetForWarm);
        }
      }, 90);
    }
    markStableAnchor();
    emitChange('chapter');
  }

  function restoreOrPickInitialMessage() {
    const list = getNavigableMessages();
    if (!list.length) {
      selectMessage(null);
      return;
    }
    const chatKey = getChatKey();
    lastChatKey = chatKey;
    const prefs = store.get();
    if (restoreSettleTimer) {
      host.clearTimeout(restoreSettleTimer);
      restoreSettleTimer = null;
    }

    isRestoring = true;
    let restoredSaved = null;
    try {
      if (prefs.autoRestorePos) {
        const saved = store.getPosition(chatKey);
        if (saved && saved.mesId != null) {
          const found = list.find((m) => m.getAttribute('mesid') === String(saved.mesId));
          if (found) {
            restoredSaved = saved;
            selectMessage(found, false, Number(saved.page) || 0);
            if (getActiveFlipMode() === 'scroll') {
              const vp = getScrollViewport(found);
              if (vp && saved.scrollTop > 0) vp.scrollTop = saved.scrollTop;
            }
          }
        }
      }
      if (!restoredSaved) {
        selectMessage(list[list.length - 1], false, 0);
      }
    } finally {
      restoreSettleTimer = host.setTimeout(() => {
        restoreSettleTimer = null;
        if (!lifecycle.disposed && isReadingActive() && restoredSaved && activeMes?.getAttribute('mesid') === String(restoredSaved.mesId)) {
          if (getActiveFlipMode() === 'scroll') {
            const vp = getScrollViewport(activeMes);
            if (vp && restoredSaved.scrollTop > 0 && vp.scrollTop === 0) {
              vp.scrollTop = restoredSaved.scrollTop;
            }
          } else {
            const wantPage = Number(restoredSaved.page) || 0;
            if (wantPage > 0 && page !== Math.min(wantPage, totalPages - 1)) {
              page = Math.min(wantPage, Math.max(0, totalPages - 1));
              layout();
            }
          }
        }
        isRestoring = false;
      }, 220);
    }
  }

  function syncActiveFromDom() {
    if (!isEnabled || !chatEl) return;
    if (!hasChatMessages()) {
      if (doc.body.classList.contains('str-reading') || activeMes) {
        suspendToWelcome();
      }
      return;
    }
    if (!doc.body.classList.contains('str-reading')) {
      applyAppearance();
      restoreOrPickInitialMessage();
      antilag.scheduleSweep(600);
      return;
    }
    readerChrome.mount(chatEl, isPureMode());
    const list = getNavigableMessages();
    if (!list.length) {
      selectMessage(null);
      return;
    }

    if (pendingFollowAfterId !== null) {
      if (Date.now() > pendingFollowUntil) {
        pendingFollowAfterId = null;
        pendingFollowUntil = 0;
      } else {
        const newest = list[list.length - 1];
        const newestId = Number(newest?.getAttribute('mesid'));
        if (newest && Number.isFinite(newestId) && newestId > pendingFollowAfterId) {
          cancelRestoreGuard();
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

    const curKey = getChatKey();
    if (curKey !== lastChatKey) {
      pageAnimator.cancel();
      restoreOrPickInitialMessage();
    } else if (!activeMes || !list.includes(activeMes)) {
      pageAnimator.cancel();
      if (activeMes && activeMes.isConnected && !store.get().showHiddenFloors && isHiddenFloor(activeMes) && !isFloorTemporarilyAllowed(activeMes)) {
        moveFromHiddenActive(activeMes);
        return;
      }
      // Same chat DOM re-rendered (e.g. message edit/redraw): stay on the same mesId instead of jumping back!
      const sameMes = lastActiveMesId != null
        ? list.find((m) => m.getAttribute('mesid') === String(lastActiveMesId))
        : null;
      if (sameMes) {
        selectMessage(sameMes, false, page);
      } else {
        restoreOrPickInitialMessage();
      }
    } else {
      activeMes.setAttribute('data-str-active', '1');
      layout();
    }
  }

  function openCenterAction() {
    const act = store.get().centerTapAction;
    if (act === 'none') return;
    if (act === 'bars') {
      if (fullscreenShell.openBars()) return;
    } else if (act === 'catalog' && typeof host.STCatalog?.open === 'function') {
      try {
        host.STCatalog.open();
        return;
      } catch {}
    }
    readerPanel.open();
  }

  function markPendingFollow() {
    const list = getNavigableMessages();
    pendingFollowAfterId = list.reduce((mx, m) => Math.max(mx, Number(m.getAttribute('mesid')) || -1), -1);
    pendingFollowUntil = Date.now() + 25000;
  }

  function turn(dir, interactive = false, initialGrabY = 0.5) {
    if (!isReadingActive() || !chatEl) return null;
    cancelRestoreGuard();
    if (pageAnimator.isTurning()) pageAnimator.finishImmediate();
    if (fullscreenShell.isTopOpen() || fullscreenShell.isBotOpen()) {
      fullscreenShell.closeBars();
      return null;
    }

    const prefs = store.get();
    const mode = getActiveFlipMode();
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

    const vp = getScrollViewport(activeMes);
    const curScroll = vp ? vp.scrollLeft : 0;
    const curColW = colW;
    const sameChapter = page + dir >= 0 && page + dir < totalPages;
    let nextChap = null;

    if (!sameChapter) {
      const idx = navList.indexOf(activeMes);
      nextChap = navList[idx + dir] || null;
      if (!nextChap) {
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
    const { headerEl, footerEl } = readerChrome.getElements();

    const applyTarget = () => {
      if (sameChapter) {
        page = Math.max(0, Math.min(page + dir, totalPages - 1));
        if (vp) vp.scrollLeft = Math.round(page * getColumnStep());
        readerChrome.setQuickPageText(`${page + 1} / ${totalPages}`);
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
      sheldEl,
      headerEl,
      footerEl,
      beforeMes: origMes,
      beforeScrollLeft: curScroll,
      beforeColW: curColW,
      sameChapter,
      targetScrollLeft: sameChapter ? Math.round((origPage + dir) * getColumnStep()) : NaN,
      visualMode: prefs.visualMode,
      applyTarget,
      rollback,
      interactive,
      initialGrabY,
      onDone: () => {
        updateIndicators();
        saveCurrentProgress();
        markStableAnchor();
        emitChange('page');
        if (pendingSync) {
          pendingSync = false;
          scheduleLayout();
        }
      },
    });
  }

  function jumpToMessage(mesId, opts = {}) {
    if (!isReadingActive() || !chatEl) return false;
    const target = chatEl.querySelector(`:scope > .mes[mesid="${CSS.escape(String(mesId))}"]`);
    if (!target) return false;
    cancelRestoreGuard();
    pageAnimator.cancel();
    fullscreenShell.closeBars();
    if (isHiddenFloor(target) && !store.get().showHiddenFloors) {
      tempAllowedHiddenMesId = String(mesId);
    } else {
      tempAllowedHiddenMesId = null;
    }
    selectMessage(target, false);

    if (getActiveFlipMode() !== 'scroll' && totalPages > 1) {
      const { charIndex, totalLength } = opts || {};
      if (Number.isFinite(charIndex) && Number.isFinite(totalLength) && totalLength > 0) {
        const ratio = Math.max(0, Math.min(1, charIndex / totalLength));
        page = Math.max(0, Math.min(totalPages - 1, Math.floor(ratio * totalPages)));
        layout();
      }
    }
    markStableAnchor();
    return true;
  }

  function focusMark(mesEl, markEl) {
    if (!isReadingActive() || !mesEl || !markEl) return false;
    cancelRestoreGuard();
    pageAnimator.cancel();
    if (activeMes !== mesEl) selectMessage(mesEl, false);
    if (getActiveFlipMode() === 'scroll') {
      try { markEl.scrollIntoView({ block: 'center', behavior: 'instant' }); } catch {}
      return true;
    }
    const vp = getScrollViewport(mesEl);
    const step = getColumnStep();
    if (!vp || !step) return false;
    const vr = vp.getBoundingClientRect();
    const mr = markEl.getBoundingClientRect();
    const offsetX = (mr.left - vr.left) + vp.scrollLeft;
    const targetPage = Math.max(0, Math.min(totalPages - 1, Math.floor((offsetX + 8) / step)));
    if (targetPage !== page) {
      page = targetPage;
      layout();
    }
    markStableAnchor();
    return true;
  }

  function goEdge(edge, scope = 'message') {
    if (!isReadingActive()) return false;
    cancelRestoreGuard();
    pageAnimator.cancel();
    if (scope === 'chat') {
      const list = getNavigableMessages();
      if (!list.length) return false;
      selectMessage(edge === 'start' ? list[0] : list[list.length - 1], edge === 'end');
      return true;
    }
    if (!activeMes) return false;
    if (getActiveFlipMode() === 'scroll') {
      const vp = getScrollViewport(activeMes);
      if (vp) vp.scrollTop = edge === 'start' ? 0 : vp.scrollHeight;
      updateIndicators();
      return true;
    }
    page = edge === 'start' ? 0 : Math.max(0, totalPages - 1);
    layout();
    markStableAnchor();
    return true;
  }

  function getReadingPosition() {
    if (!isReadingActive() || !activeMes) return null;
    const parsed = Number(activeMes.getAttribute('mesid'));
    if (!Number.isFinite(parsed)) return null;
    const isScroll = getActiveFlipMode() === 'scroll';
    const vp = getScrollViewport(activeMes);
    const maxSc = isScroll && vp ? Math.max(0, vp.scrollHeight - vp.clientHeight) : 0;
    return {
      mesId: parsed,
      mode: isScroll ? 'scroll' : 'paged',
      page,
      totalPages,
      ratio: isScroll
        ? (maxSc > 2 ? vp.scrollTop / maxSc : 0)
        : (totalPages > 1 ? page / (totalPages - 1) : 0),
      scrollTop: isScroll && vp ? vp.scrollTop : 0,
    };
  }

  // Restore a snapshot produced by getReadingPosition() (used by ST-Catalog's "return to origin")
  function restoreReadingPosition(pos) {
    if (!isReadingActive() || !chatEl || !pos) return false;
    const parsed = Number(pos.mesId);
    if (!Number.isFinite(parsed)) return false;
    let target = null;
    try {
      target = chatEl.querySelector(`:scope > .mes[mesid="${CSS.escape(String(parsed))}"]`);
    } catch {}
    if (!target) return false;

    cancelRestoreGuard();
    pageAnimator.cancel();
    fullscreenShell.closeBars();
    if (target !== activeMes) selectMessage(target, false);

    if (getActiveFlipMode() === 'scroll') {
      const vp = getScrollViewport(activeMes);
      if (vp) {
        const maxSc = Math.max(0, vp.scrollHeight - vp.clientHeight);
        const wantTop = Number.isFinite(Number(pos.scrollTop))
          ? Number(pos.scrollTop)
          : maxSc * (Math.max(0, Math.min(1, Number(pos.ratio) || 0)));
        vp.scrollTop = Math.max(0, Math.min(maxSc, wantTop));
      }
      updateIndicators();
      saveCurrentProgress();
    } else {
      const want = Number.isFinite(Number(pos.page)) ? Math.floor(Number(pos.page)) : 0;
      page = Math.max(0, Math.min(totalPages - 1, want));
      layout();
      updateIndicators();
      saveCurrentProgress();
    }
    markStableAnchor();
    return true;
  }

  function setEnabled(val) {
    const next = Boolean(val);
    const shouldBeActive = next && hasChatMessages();
    if (next === isEnabled && doc.body.classList.contains('str-reading') === shouldBeActive) return;
    pageAnimator.cancel();
    isEnabled = next;

    if (isEnabled) {
      fullscreenShell.reset();
      applyAppearance();
      if (hasChatMessages()) {
        restoreOrPickInitialMessage();
        host.requestAnimationFrame(layout);
        antilag.scheduleSweep(500);
      }
    } else {
      tempAllowedHiddenMesId = null;
      readerChrome.setAllHiddenFallback(chatEl, false);
      deactivateReadingDom();
      applyAppearance();
      antilag.wakeRecentAndLazyOld();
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

  function bindObserversAndST() {
    if (typeof host.MutationObserver === 'function') {
      chatObserver = new host.MutationObserver((mutations) => {
        if (!isEnabled || lifecycle.disposed) return;
        let needsLayout = false;
        let activeMutated = false;
        for (const m of mutations) {
          const t = m.target.nodeType === 1 ? m.target : m.target.parentElement;
          if (!t || readerChrome.isChromeNode(t)) continue;
          if (m.target === chatEl && m.type === 'childList') {
            needsLayout = true;
            continue;
          }
          if (m.type === 'attributes' && m.attributeName === 'is_system') {
            needsLayout = true;
            if (m.target === activeMes) activeMutated = true;
            continue;
          }
          const mes = t.closest?.('.mes[mesid]');
          if (mes) {
            wordCountCache.delete(mes);
            wrappedSigCache.delete(mes);
            if (mes === activeMes) {
              pageAnimator.invalidateCache();
              needsLayout = true;
              activeMutated = true;
            }
          }
        }
        if (doc.body.classList.contains('str-kb-open')) {
          if (pageAnimator.isTurning()) pendingSync = true;
          return;
        }
        // 流式输出/正则刷新会重写 .mes_text 导致卡片/分栏类名瞬时丢失；
        // 在浏览器绘制前的微任务中同步补回类名并锁住 scrollLeft，杜绝翻页中途跳段又跳回
        if (activeMutated && activeMes?.isConnected && isReadingActive()) {
          classifyMessageBlocks(activeMes);
          const flipMode = getActiveFlipMode();
          if (flipMode !== 'scroll') {
            if (isPureMode()) {
              const mb = getMesBlock(activeMes);
              const mt = getMesText(activeMes);
              const mesW = Math.floor(activeMes.getBoundingClientRect().width || chatEl.clientWidth || 300);
              if (mb && mt && mesW > 40) {
                colW = mesW;
                const colStr = `${colW}px`;
                const vpH = Math.floor(mb.clientHeight || 0);
                if (mb.style.getPropertyValue('--str-vp-w') !== colStr) mb.style.setProperty('--str-vp-w', colStr);
                if (vpH > 120 && mb.style.getPropertyValue('--str-vp-h') !== `${vpH}px`) mb.style.setProperty('--str-vp-h', `${vpH}px`);
                if (mt.style.getPropertyValue('--str-col-w') !== colStr) mt.style.setProperty('--str-col-w', colStr);
                const targetScroll = Math.round(page * getColumnStep());
                if (Math.abs(mb.scrollLeft - targetScroll) > 1) mb.scrollLeft = targetScroll;
              }
            } else if (!(pageAnimator.isTurning() && flipMode === 'slide')) {
              const targetScroll = Math.round(page * getColumnStep());
              if (Math.abs(chatEl.scrollLeft - targetScroll) > 1) chatEl.scrollLeft = targetScroll;
            }
          }
        }
        if (pageAnimator.isTurning()) {
          pendingSync = true;
          return;
        }
        refreshContentObserver();
        if (needsLayout) scheduleLayout();
      });
      chatObserver.observe(chatEl, { childList: true, subtree: true, characterData: true, attributes: true, attributeFilter: ['is_system'] });
    }

    const ctx = getSTContext();
    const es = ctx?.eventSource;
    const et = ctx?.eventTypes;
    if (es && et) {
      const onChatChanged = () => {
        pageAnimator.cancel();
        fullscreenShell.closeBars();
        activeMes = null;
        lastActiveMesId = null;
        lastChatKey = null;
        tempAllowedHiddenMesId = null;
        page = 0;
        if (isEnabled) {
          if (!hasChatMessages()) suspendToWelcome();
          host.setTimeout(() => {
            if (!lifecycle.disposed && isEnabled) {
              if (hasChatMessages()) {
                if (!doc.body.classList.contains('str-reading')) applyAppearance();
                if (lastChatKey !== getChatKey() || !activeMes || !activeMes.isConnected) {
                  restoreOrPickInitialMessage();
                  antilag.scheduleSweep(600);
                }
              } else {
                suspendToWelcome();
              }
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
            cancelRestoreGuard();
            pageAnimator.cancel();
            selectMessage(latest, false);
            return;
          }
        }
        scheduleLayout();
        antilag.scheduleSweep(700);
      };
      const onUpdated = () => {
        if (!isEnabled) return;
        if (pageAnimator.isTurning()) {
          pendingSync = true;
          return;
        }
        scheduleLayout();
        antilag.scheduleSweep(700);
      };

      const onGenStart = (_type, _opts, dryRun) => {
        if (!dryRun) readerChrome.setGenerating(true);
      };
      const onGenEnd = () => {
        readerChrome.setGenerating(false);
        onUpdated();
      };
      const onGenStop = () => readerChrome.setGenerating(false);

      if (et.CHAT_CHANGED) es.on(et.CHAT_CHANGED, onChatChanged);
      if (et.MESSAGE_SWIPED) es.on(et.MESSAGE_SWIPED, onSwiped);
      if (et.MESSAGE_RECEIVED) es.on(et.MESSAGE_RECEIVED, onReceived);
      if (et.MESSAGE_UPDATED) es.on(et.MESSAGE_UPDATED, onUpdated);
      if (et.GENERATION_STARTED) es.on(et.GENERATION_STARTED, onGenStart);
      if (et.GENERATION_ENDED) es.on(et.GENERATION_ENDED, onGenEnd);
      if (et.GENERATION_STOPPED) es.on(et.GENERATION_STOPPED, onGenStop);

      unbindST = () => {
        if (et.CHAT_CHANGED) es.removeListener?.(et.CHAT_CHANGED, onChatChanged);
        if (et.MESSAGE_SWIPED) es.removeListener?.(et.MESSAGE_SWIPED, onSwiped);
        if (et.MESSAGE_RECEIVED) es.removeListener?.(et.MESSAGE_RECEIVED, onReceived);
        if (et.MESSAGE_UPDATED) es.removeListener?.(et.MESSAGE_UPDATED, onUpdated);
        if (et.GENERATION_STARTED) es.removeListener?.(et.GENERATION_STARTED, onGenStart);
        if (et.GENERATION_ENDED) es.removeListener?.(et.GENERATION_ENDED, onGenEnd);
        if (et.GENERATION_STOPPED) es.removeListener?.(et.GENERATION_STOPPED, onGenStop);
      };
    }

    const sendSheld = doc.getElementById('send_but_sheld') || doc.getElementById('send_form');
    const syncStopState = () => {
      const stopBtn = doc.getElementById('mes_stop');
      if (!stopBtn) return;
      const disp = stopBtn.style.display;
      const isGen = disp ? disp !== 'none' : host.getComputedStyle(stopBtn).display !== 'none';
      readerChrome.setGenerating(isGen);
    };
    syncStopState();
    if (sendSheld && typeof host.MutationObserver === 'function') {
      stopBtnObserver = new host.MutationObserver(syncStopState);
      stopBtnObserver.observe(sendSheld, { childList: true, subtree: true, attributes: true, attributeFilter: ['style', 'class'] });
    }

    const syncRetryState = () => readerChrome.setRetryState(host.__ST_CTX2TOOL_STATE__);
    syncRetryState();
    host.addEventListener('st-ctx2tool:gen-settled', syncRetryState);
    host.addEventListener('st-ctx2tool:retry-state', syncRetryState);
    unbindCtx2Tool = () => {
      host.removeEventListener('st-ctx2tool:gen-settled', syncRetryState);
      host.removeEventListener('st-ctx2tool:retry-state', syncRetryState);
    };
  }

  function init() {
    chatEl = doc.getElementById('chat');
    sheldEl = doc.getElementById('sheld');
    if (!chatEl || !sheldEl) return false;

    trackStyle(STYLE_READER_ID, buildReaderCss());
    fullscreenShell.init(sheldEl, () => { if (isEnabled) layout(); });
    readerGestures.bind(chatEl, {
      isEnabled: () => isEnabled,
      isReadingActive,
      isPureMode,
      getActiveFlipMode,
      isActiveSwipeEnabled,
      isActiveTapFlipEnabled,
      turn,
      openCenterAction,
      markPendingFollow,
      scheduleLayout,
    });
    bindObserversAndST();

    store.subscribe((prefs, changedKeys) => {
      if (changedKeys.includes('enabled')) {
        setEnabled(prefs.enabled);
      } else {
        applyAppearance();
        if (changedKeys.includes('showHiddenFloors') && isReadingActive()) {
          if (!prefs.showHiddenFloors && activeMes && isHiddenFloor(activeMes) && !isFloorTemporarilyAllowed(activeMes)) {
            moveFromHiddenActive(activeMes);
          } else if (!activeMes) {
            restoreOrPickInitialMessage();
          } else {
            updateIndicators();
          }
        }
      }
    });

    setEnabled(store.get().enabled);
    return true;
  }

  function getStatus() {
    return {
      enabled: isEnabled,
      active: isReadingActive(),
      visualMode: store.get().visualMode,
      flipMode: getActiveFlipMode(),
      mesId: activeMes ? activeMes.getAttribute('mesid') : null,
      page,
      totalPages,
    };
  }

  const getActiveMessage = () => activeMes;

  addCleanup(() => {
    if (layoutRaf) host.cancelAnimationFrame(layoutRaf);
    if (reflowTimer) { host.clearTimeout(reflowTimer); reflowTimer = 0; }
    if (contentRO) { try { contentRO.disconnect(); } catch {} contentRO = null; }
    if (restoreSettleTimer) host.clearTimeout(restoreSettleTimer);
    if (chatObserver) { try { chatObserver.disconnect(); } catch {} chatObserver = null; }
    if (stopBtnObserver) { try { stopBtnObserver.disconnect(); } catch {} stopBtnObserver = null; }
    if (unbindST) { try { unbindST(); } catch {} unbindST = null; }
    if (unbindCtx2Tool) { try { unbindCtx2Tool(); } catch {} unbindCtx2Tool = null; }
    if (isEnabled) setEnabled(false);
    clearClassifiedBlocks();
    syncStatusBarColor(false);
    readerChrome.unmount();
    doc.documentElement.classList.remove('str-lock');
    doc.body.classList.remove(
      'str-reading', 'str-mode-pure', 'str-mode-theme', 'str-hide-top', 'str-hide-bot', 'str-clean-decor',
      'str-scroll-mode', 'str-show-badge', 'str-show-gen-status', 'str-show-retry-status', 'str-theme-typo',
      'str-theme-pad-x', 'str-hide-header', 'str-hide-footer', 'str-tc-compact',
      'str-top-open', 'str-bot-open', 'str-kb-open', 'str-turning'
    );
    [
      '--str-paper', '--str-ink', '--str-quote', '--str-top-bg', '--str-mid-bg', '--str-bot-bg',
      '--str-top-ink', '--str-bot-ink', '--str-font-size', '--str-line-height', '--str-para-gap',
      '--str-letter-spacing', '--str-font-weight', '--str-text-indent', '--str-text-align',
      '--str-pad-x', '--str-pad-y', '--str-status-scale', '--str-bg-img',
      '--str-t-font-size', '--str-t-line-height', '--str-t-para-gap', '--str-t-letter-spacing',
      '--str-t-font-weight', '--str-t-indent', '--str-t-align', '--str-t-pad-top', '--str-t-pad-bot',
      '--str-t-pad-l', '--str-t-pad-r',
    ].forEach((k) => doc.body.style.removeProperty(k));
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
    getReadingPosition,
    restoreReadingPosition,
    setBotBar: fullscreenShell.setBotBar,
    setTopBar: fullscreenShell.setTopBar,
    getStatus,
    getActiveMessage,
    onChange,
  };
})();
