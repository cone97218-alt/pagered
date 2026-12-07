// Single-Chapter Focus Pagination Engine
// Theme Mode: #chat multi-column viewport (gap 0, exact 100% width)
// Pure Mode:  .mes_block scroll viewport + .mes_text multi-column (gap COL_GAP)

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
  let isScrollTopLocked = false;
  let lastChatKey = null;
  let isRestoring = false;
  let restoreSettleTimer = null;

  function lockChatScrollTop(lock) {
    if (!chatEl) return;
    if (lock) {
      if (isScrollTopLocked) return;
      try {
        const proto = host.Element?.prototype || Element.prototype;
        const descTop = Object.getOwnPropertyDescriptor(proto, 'scrollTop');
        const descHeight = Object.getOwnPropertyDescriptor(proto, 'scrollHeight');
        if (!descTop) return;
        Object.defineProperty(chatEl, 'scrollTop', {
          get() { return 0; },
          set(val) {
            if (doc.body.classList.contains('str-reading') && !doc.body.classList.contains('str-scroll-mode')) {
              if (descTop.get.call(chatEl) !== 0) descTop.set.call(chatEl, 0);
              return;
            }
            descTop.set.call(chatEl, val);
          },
          configurable: true,
        });
        if (descHeight) {
          Object.defineProperty(chatEl, 'scrollHeight', {
            get() {
              if (doc.body.classList.contains('str-reading') && !doc.body.classList.contains('str-scroll-mode')) {
                return chatEl.clientHeight || 0;
              }
              return descHeight.get.call(chatEl);
            },
            configurable: true,
          });
        }
        isScrollTopLocked = true;
        if (descTop.get.call(chatEl) !== 0) descTop.set.call(chatEl, 0);
      } catch {}
    } else if (isScrollTopLocked) {
      try {
        delete chatEl.scrollTop;
        delete chatEl.scrollHeight;
      } catch {}
      isScrollTopLocked = false;
    }
  }

  const wordCountCache = new WeakMap();
  const scrollBoundSet = new WeakSet();
  const wrappedSigCache = new WeakMap();
  const changeListeners = new Set();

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

    mt.querySelectorAll('div, section, article, blockquote').forEach((el) => {
      if (el.classList.contains('str-flow-break') || el.classList.contains('str-status-card') || el.closest('details')) return;
      if (el.querySelector('iframe, table, svg, canvas, style, input, button, details')) return;
      if (el.querySelector('p') && el.offsetHeight > 140) {
        el.classList.add('str-flow-break');
      }
    });
  }

  let headerEl = null;
  let headingEl = null;
  let headCatalogBtn = null;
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

  function isPureMode() {
    return store.get().visualMode === 'pure';
  }

  function getActiveFlipMode() {
    const p = store.get();
    return p.visualMode === 'pure' ? p.pureFlipMode : p.themeFlipMode;
  }

  function isActiveSwipeEnabled() {
    const p = store.get();
    return p.visualMode === 'pure' ? Boolean(p.pureSwipeEnabled) : Boolean(p.themeSwipeEnabled);
  }

  function isActiveTapFlipEnabled() {
    const p = store.get();
    return p.visualMode === 'pure' ? Boolean(p.pureTapFlipEnabled) : Boolean(p.themeTapFlipEnabled);
  }

  function isToolCallMessage(mes) {
    if (!mes) return false;
    return mes.classList.contains('toolCall') || mes.classList.contains('twt-toolcall-mes');
  }

  function getAllMessages() {
    if (!chatEl) return [];
    return Array.from(chatEl.querySelectorAll(':scope > .mes[mesid]'));
  }

  function hasChatMessages() {
    if (!chatEl) return false;
    // Never activate reading mode on SillyTavern's landing/welcome page
    if (chatEl.querySelector('.welcomePanel, #welcomePanel, .welcome_panel')) return false;
    return Boolean(chatEl.querySelector(':scope > .mes[mesid]'));
  }

  function isReadingActive() {
    return isEnabled && hasChatMessages();
  }

  function suspendToWelcome() {
    pageAnimator.cancel();
    pendingSync = false;
    lockSheldHeight(false);
    clearBottomInline();
    doc.body.classList.remove('str-top-open', 'str-bot-open', 'str-kb-open');
    unmountChrome();
    if (chatEl) {
      chatEl.style.removeProperty('--str-col-w');
      chatEl.scrollLeft = 0;
      chatEl.querySelectorAll('.mes[data-str-active="1"]').forEach(clearActiveAttr);
    }
    activeMes = null;
    applyAppearance();
  }

  function getNavigableMessages() {
    const list = getAllMessages();
    if (store.get().toolCallMode === 'skip') {
      const filtered = list.filter((m) => !isToolCallMessage(m));
      if (filtered.length) return filtered;
    }
    return list;
  }

  function getMesBlock(mes = activeMes) {
    return mes ? mes.querySelector('.mes_block') : null;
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

  function getScrollViewport(mes = activeMes) {
    if (isPureMode()) return getMesBlock(mes);
    return chatEl;
  }

  function getColumnStep() {
    return isPureMode() ? (colW + COL_GAP) : colW;
  }

  function ensureChrome() {
    if (!headerEl) {
      headerEl = doc.createElement('div');
      headerEl.id = 'str-header';
      headingEl = doc.createElement('div');
      headingEl.id = 'str-heading';
      headCatalogBtn = doc.createElement('button');
      headCatalogBtn.id = 'str-head-cat';
      headCatalogBtn.className = 'str-head-btn';
      headCatalogBtn.type = 'button';
      headCatalogBtn.title = '章节目录';
      headCatalogBtn.innerHTML = '<i class="fa-solid fa-list"></i>';
      headCatalogBtn.hidden = typeof host.STCatalog?.open !== 'function';
      headCatalogBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        try { host.STCatalog?.open?.(); } catch {}
      });
      headGearBtn = doc.createElement('button');
      headGearBtn.id = 'str-head-gear';
      headGearBtn.className = 'str-head-btn';
      headGearBtn.type = 'button';
      headGearBtn.title = '阅读设置';
      headGearBtn.innerHTML = '<i class="fa-solid fa-sliders"></i>';
      headGearBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        readerPanel.open();
      });
      headerEl.append(headingEl, headCatalogBtn, headGearBtn);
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
      footerEl.addEventListener('click', (e) => {
        if (e.target.closest('button')) return;
        e.stopPropagation();
        if (isFullscreenShell()) setBotBar(!isBotOpen());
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

  function mountChrome() {
    if (!chatEl) return;
    ensureChrome();
    if (isPureMode()) {
      if (chatEl.firstElementChild !== headerEl) chatEl.prepend(headerEl);
      if (!chatEl.contains(footerEl)) chatEl.appendChild(footerEl);
      if (badgeEl.isConnected) badgeEl.remove();
    } else {
      if (headerEl.isConnected) headerEl.remove();
      if (footerEl.isConnected) footerEl.remove();
      if (!doc.body.contains(badgeEl)) doc.body.appendChild(badgeEl);
    }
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

    if (headCatalogBtn) {
      headCatalogBtn.hidden = typeof host.STCatalog?.open !== 'function';
    }
    const mesId = activeMes.getAttribute('mesid') || '0';
    const chName = activeMes.getAttribute('ch_name') || activeMes.querySelector('.name_text')?.textContent?.trim() || '';
    const title = `#${mesId} ${chName}`.trim();
    if (headingEl && headingEl.textContent !== title) headingEl.textContent = title;

    const words = getWordCount(activeMes);
    const leftTxt = words ? `${words.toLocaleString()} 字` : '';
    if (footLeftEl && footLeftEl.textContent !== leftTxt) footLeftEl.textContent = leftTxt;

    let rightTxt = '';
    if (getActiveFlipMode() === 'scroll') {
      const vp = getScrollViewport(activeMes);
      const maxSc = vp ? Math.max(0, vp.scrollHeight - vp.clientHeight) : 0;
      const pct = maxSc > 2 ? Math.min(100, Math.max(0, Math.round((vp.scrollTop / maxSc) * 100))) : 100;
      rightTxt = `${pct}%`;
      const navList = getNavigableMessages();
      const idx = navList.indexOf(activeMes);
      if (scrollPrevBtn) scrollPrevBtn.disabled = idx <= 0;
      if (scrollNextBtn) scrollNextBtn.disabled = idx < 0 || idx >= navList.length - 1;
    } else {
      rightTxt = `${page + 1} / ${totalPages}`;
    }

    if (footRightEl && footRightEl.textContent !== rightTxt) footRightEl.textContent = rightTxt;
    if (badgeEl) {
      const bStyle = prefs.themeBadgeStyle || 'pill';
      if (badgeEl.getAttribute('data-badge-style') !== bStyle) {
        badgeEl.setAttribute('data-badge-style', bStyle);
      }
      const badgeTxt = bStyle === 'minimal' ? rightTxt : `${mesId} · ${rightTxt}`;
      if (badgeEl.textContent !== badgeTxt) badgeEl.textContent = badgeTxt;
      const pct = getActiveFlipMode() === 'scroll'
        ? rightTxt
        : `${Math.round(((page + 1) / Math.max(1, totalPages)) * 100)}%`;
      badgeEl.style.setProperty('--str-progress', pct);
    }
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

  function applyAppearance() {
    const prefs = store.get();
    const body = doc.body;
    const html = doc.documentElement;
    const pure = prefs.visualMode === 'pure';
    const active = isReadingActive();
    const isFullscreenShell = active && (pure || Boolean(prefs.themeFullscreen));

    pageAnimator.invalidateCache();

    html.classList.toggle('str-lock', isFullscreenShell);
    body.classList.toggle('str-reading', active);
    body.classList.toggle('str-mode-pure', active && pure);
    body.classList.toggle('str-mode-theme', active && !pure);
    body.classList.toggle('str-fullscreen-shell', isFullscreenShell);
    body.classList.toggle('str-scroll-mode', active && getActiveFlipMode() === 'scroll');
    const pureFontStack = fontManager.buildFontStack(prefs.pureFontFamily);
    const themeFontStack = fontManager.buildFontStack(prefs.themeFontFamily);

    body.classList.toggle('str-show-badge', active && !pure && Boolean(prefs.themeShowBadge));
    body.classList.toggle('str-theme-typo', active && !pure && Boolean(prefs.themeCustomTypo));
    body.classList.toggle('str-theme-font', active && !pure && Boolean(themeFontStack));
    body.classList.toggle('str-pure-font', active && pure && Boolean(pureFontStack));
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
    if (pureFontStack) s.setProperty('--str-pure-font-family', pureFontStack);
    else s.removeProperty('--str-pure-font-family');
    // Theme-mode independent typography & safe padding vars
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
    if (themeFontStack) s.setProperty('--str-t-font-family', themeFontStack);
    else s.removeProperty('--str-t-font-family');

    fontManager.applyActiveFont().catch(() => {});

    const wp = prefs.pureBgEnabled && prefs.pureBgId ? wallpaperDB.getById(prefs.pureBgId) : null;
    if (wp && wp.url) s.setProperty('--str-bg-img', `url("${wp.url}")`);
    else s.removeProperty('--str-bg-img');

    syncStatusBarColor(active && pure);
    lockChatScrollTop(active && !pure && getActiveFlipMode() !== 'scroll');
    antilag.apply();

    if (active) {
      mountChrome();
      // Reset stale inline props when switching between theme & pure mode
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
    } else {
      unmountChrome();
    }
    emitChange('appearance');
  }

  function layout() {
    if (!isReadingActive() || !chatEl) return;
    const prefs = store.get();
    const pure = prefs.visualMode === 'pure';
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
        // Theme-Preserving Mode: use exact fractional getBoundingClientRect().width so page * colW never accumulates sub-pixel left drift!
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

  function clearActiveAttr(mes) {
    if (!mes) return;
    mes.removeAttribute('data-str-active');
    mes.classList.remove('str-is-toolcall');
    const mb = getMesBlock(mes);
    const mt = getMesText(mes);
    if (mb) { mb.style.removeProperty('--str-vp-w'); mb.scrollLeft = 0; }
    if (mt) mt.style.removeProperty('--str-col-w');
  }

  function selectMessage(mesEl, goLast = false, initialPage = null) {
    if (!mesEl) {
      activeMes = null;
      updateIndicators();
      return;
    }
    const changed = activeMes !== mesEl;
    if (activeMes && changed) {
      clearActiveAttr(activeMes);
      if (chatEl) chatEl.scrollLeft = 0;
      pageAnimator.invalidateCache();
    }
    activeMes = mesEl;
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
      const needBack = getActiveFlipMode() === 'curl';
      host.setTimeout(() => {
        if (!lifecycle.disposed && activeMes === targetForWarm) {
          pageAnimator.prewarm(sheldEl, headerEl, footerEl, targetForWarm, needBack);
        }
      }, 90);
    }
    emitChange('chapter');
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
    mountChrome();
    const list = getNavigableMessages();
    if (!list.length) {
      suspendToWelcome();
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
    if (curKey !== lastChatKey || !activeMes || !list.includes(activeMes)) {
      pageAnimator.cancel();
      restoreOrPickInitialMessage();
    } else {
      activeMes.setAttribute('data-str-active', '1');
      layout();
    }
  }

  function restoreOrPickInitialMessage() {
    const list = getNavigableMessages();
    if (!list.length) return;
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
      // Hold isRestoring briefly while fonts/images settle so an early 1-page frame never overwrites saved page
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

  function openCenterAction() {
    if (store.get().centerTapAction === 'catalog' && typeof host.STCatalog?.open === 'function') {
      try {
        host.STCatalog.open();
        return;
      } catch {}
    }
    readerPanel.open();
  }

  function turn(dir, interactive = false, initialGrabY = 0.5) {
    if (!isReadingActive() || !chatEl) return null;
    if (isRestoring) {
      isRestoring = false;
      if (restoreSettleTimer) { host.clearTimeout(restoreSettleTimer); restoreSettleTimer = null; }
    }
    if (pageAnimator.isTurning()) pageAnimator.finishImmediate();
    if (isTopOpen() || isBotOpen()) {
      closeBars();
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

    const applyTarget = () => {
      if (sameChapter) {
        page = Math.max(0, Math.min(page + dir, totalPages - 1));
        if (vp) vp.scrollLeft = Math.round(page * getColumnStep());
        // Ultra-lean indicator update during turn start (avoid heavy work on frame 1)
        const rightTxt = `${page + 1} / ${totalPages}`;
        if (footRightEl && footRightEl.textContent !== rightTxt) footRightEl.textContent = rightTxt;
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
        emitChange('page');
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

    if (getActiveFlipMode() !== 'scroll' && totalPages > 1) {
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
    if (!isReadingActive() || !mesEl || !markEl) return false;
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
    return true;
  }

  function goEdge(edge, scope = 'message') {
    if (!isReadingActive()) return false;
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
    return true;
  }

  function setEnabled(val) {
    const next = Boolean(val);
    const shouldBeActive = next && hasChatMessages();
    if (next === isEnabled && doc.body.classList.contains('str-reading') === shouldBeActive) return;
    pageAnimator.cancel();
    isEnabled = next;

    if (isEnabled) {
      lockSheldHeight(false);
      doc.body.classList.remove('str-top-open', 'str-bot-open', 'str-kb-open');
      applyAppearance();
      if (hasChatMessages()) {
        restoreOrPickInitialMessage();
        host.requestAnimationFrame(layout);
        antilag.scheduleSweep(500);
      }
    } else {
      pendingSync = false;
      lockSheldHeight(false);
      clearBottomInline();
      doc.body.classList.remove('str-top-open', 'str-bot-open', 'str-kb-open');
      unmountChrome();
      if (chatEl) {
        chatEl.style.removeProperty('--str-col-w');
        chatEl.scrollLeft = 0;
        chatEl.querySelectorAll('.mes[data-str-active="1"]').forEach(clearActiveAttr);
      }
      activeMes = null;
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

  // Do NOT block #str-header so tapping the header title/blank area smoothly reveals #top-bar!
  const BASE_INTERACTIVE = 'a,button,input,textarea,select,summary,label,video,audio,iframe,[role="button"],[onclick],[contenteditable="true"],.rdpc-marker,#str-footer,#str-badge';

  function isInteractiveTarget(target) {
    if (!target || typeof target.closest !== 'function') return false;
    if (target.closest(BASE_INTERACTIVE)) return true;
    const custom = (store.get().whitelistSelector || '').trim();
    if (custom) {
      try { if (target.closest(custom)) return true; } catch {}
    }
    return false;
  }

  function isInsideScrollableSubcard(target) {
    let el = target;
    while (el && el !== chatEl) {
      if (el.classList?.contains('mes_text') || el.classList?.contains('mes_block')) break;
      if (el.matches?.('pre, details[open], .str-status-card, .str-rich-details[open], .markdown-table') || el.scrollHeight > el.clientHeight + 6) {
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

    // Never stopPropagation on touchstart/touchend/touchmove so external long-press menus on document receive events!
    onHost(chatEl, 'touchmove', (e) => {
      if (!isReadingActive()) return;
      if (getActiveFlipMode() === 'scroll' || isInsideScrollableSubcard(e.target)) return;
      if (drag && drag.dir && e.cancelable) e.preventDefault();
    }, { passive: false });

    onHost(chatEl, 'pointerdown', (e) => {
      if (!isReadingActive() || !isActiveSwipeEnabled()) return;
      if (!e.isPrimary || (e.pointerType === 'mouse' && e.button !== 0)) return;
      if (getActiveFlipMode() === 'scroll') return;
      if (isTopOpen() || isBotOpen() || Date.now() - lastBarCloseAt < 350) return;
      if (isInteractiveTarget(e.target) || isInsideScrollableSubcard(e.target)) return;

      const rect = chatEl.getBoundingClientRect();
      if (!rect.width || !rect.height) return;
      const vertical = getActiveFlipMode() === 'vertical';
      const now = host.performance.now();
      drag = {
        id: e.pointerId,
        x: e.clientX,
        y: e.clientY,
        startTime: now,
        lastPos: vertical ? e.clientY : e.clientX,
        lastTime: now,
        velocity: 0,
        span: vertical
          ? Math.max(200, rect.height * 0.7)
          : (!isPureMode() && getActiveFlipMode() === 'slide' ? Math.max(180, rect.width) : Math.max(180, rect.width * 0.78)),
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
      const hSpan = Math.max(200, chatEl.clientHeight || host.innerHeight || 600);
      drag.grabY = Math.max(0.15, Math.min(0.85, 0.5 + dy / hSpan));

      if (!drag.dir) {
        if (Math.abs(cross) > Math.abs(primary) * 1.5 && Math.abs(cross) > 18) {
          drag = null;
          return;
        }
        if (Math.abs(primary) < 10) return;
        drag.dir = primary < 0 ? 1 : -1;
        try { host.getSelection?.()?.removeAllRanges(); } catch {}
        try { chatEl.setPointerCapture(e.pointerId); } catch {}
        if (getActiveFlipMode() !== 'none') {
          const handle = turn(drag.dir, true, drag.grabY);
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
          drag.turnHandle?.dragTo?.(drag.val, drag.grabY);
        });
      }
    });

    const endDrag = (e) => {
      if (!drag || drag.id !== e.pointerId) return;
      if (drag.raf) { host.cancelAnimationFrame(drag.raf); drag.raf = 0; }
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
        if (getActiveFlipMode() === 'none') {
          if (commit) turn(drag.dir, false);
        } else {
          drag.turnHandle?.finish?.(drag.val, commit, peakV);
        }
      } else if (totalDt >= 340) {
        // Long-press release: suppress accidental tap-flip so external long-press menu stays open
        suppressTapUntil = now + 350;
      }
      drag = null;
    };

    onHost(chatEl, 'pointerup', endDrag);
    onHost(chatEl, 'pointercancel', endDrag);

    onHost(chatEl, 'click', (e) => {
      if (!isReadingActive() || host.performance.now() < suppressTapUntil) return;
      if (isInteractiveTarget(e.target)) return;
      try { if (host.getSelection?.()?.toString()) return; } catch {}

      if (isTopOpen() || isBotOpen()) { closeBars(); return; }
      if (Date.now() - lastBarCloseAt < 350) return;

      const rect = chatEl.getBoundingClientRect();
      if (!rect.width || !rect.height) return;
      const py = e.clientY - rect.top;
      const rx = (e.clientX - rect.left) / rect.width;
      const ry = py / rect.height;

      if (isFullscreenShell()) {
        if (py <= 72) { setTopBar(true); return; }
        if (py >= rect.height - 110) { setBotBar(true); return; }
      }

      const curFlip = getActiveFlipMode();
      if (curFlip === 'scroll') {
        if (rx >= 0.25 && rx <= 0.75 && ry >= 0.28 && ry <= 0.72) openCenterAction();
        return;
      }

      if (!isActiveTapFlipEnabled()) {
        if (rx >= 0.32 && rx <= 0.68 && ry >= 0.28 && ry <= 0.72) openCenterAction();
        return;
      }

      if (curFlip === 'vertical') {
        if (ry < 0.34) turn(-1);
        else if (ry > 0.66) turn(1);
        else openCenterAction();
      } else {
        if (rx < 0.32) turn(-1);
        else if (rx > 0.68) turn(1);
        else openCenterAction();
      }
    });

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

    onHost(doc, 'keydown', (e) => {
      if (!isReadingActive() || readerPanel.isOpen() || readerModals.isOpen()) return;
      if (e.target?.closest?.('input,textarea,select,[contenteditable="true"],dialog,.popup')) return;
      if (e.ctrlKey || e.altKey || e.metaKey) return;
      if (e.key === 'Escape') {
        if (isTopOpen() || isBotOpen()) closeBars();
        return;
      }
      if (isTopOpen() || isBotOpen() || hasOpenDrawer()) return;
      if (e.key === 'ArrowLeft' || e.key === 'PageUp') { e.preventDefault(); turn(-1); }
      else if (e.key === 'ArrowRight' || e.key === 'PageDown' || e.key === ' ') { e.preventDefault(); turn(1); }
    });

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
        if (pageAnimator.isTurning()) {
          pendingSync = true;
          return;
        }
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
          if (!hasChatMessages()) suspendToWelcome();
          host.setTimeout(() => {
            if (!lifecycle.disposed && isEnabled) {
              if (hasChatMessages()) {
                if (!doc.body.classList.contains('str-reading')) applyAppearance();
                restoreOrPickInitialMessage();
                antilag.scheduleSweep(600);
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
      active: isReadingActive(),
      visualMode: store.get().visualMode,
      flipMode: getActiveFlipMode(),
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
    if (restoreSettleTimer) host.clearTimeout(restoreSettleTimer);
    if (chatObserver) { try { chatObserver.disconnect(); } catch {} chatObserver = null; }
    if (formResizeObserver) { try { formResizeObserver.disconnect(); } catch {} formResizeObserver = null; }
    if (unbindST) { try { unbindST(); } catch {} unbindST = null; }
    if (isEnabled) setEnabled(false);
    lockChatScrollTop(false);
    unmountChrome();
    doc.documentElement.classList.remove('str-lock');
    doc.body.classList.remove(
      'str-reading', 'str-mode-pure', 'str-mode-theme', 'str-fullscreen-shell',
      'str-scroll-mode', 'str-show-badge', 'str-theme-typo', 'str-theme-pad-x',
      'str-hide-header', 'str-hide-footer', 'str-tc-compact',
      'str-top-open', 'str-bot-open', 'str-kb-open', 'str-turning'
    );
    [
      '--str-paper', '--str-ink', '--str-quote', '--str-top-bg', '--str-mid-bg', '--str-bot-bg',
      '--str-top-ink', '--str-bot-ink', '--str-font-size', '--str-line-height', '--str-para-gap',
      '--str-text-indent', '--str-text-align', '--str-pad-x', '--str-pad-y', '--str-bg-img',
      '--str-t-font-size', '--str-t-line-height', '--str-t-para-gap', '--str-t-indent',
      '--str-t-align', '--str-t-pad-top', '--str-t-pad-bot', '--str-t-pad-l', '--str-t-pad-r',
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
    setBotBar,
    setTopBar,
    getStatus,
    getActiveMessage,
    onChange,
  };
})();
