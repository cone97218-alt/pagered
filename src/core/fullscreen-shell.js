// Fullscreen Shell: Independent Top/Bottom bar reveal, sheld height lock & visualViewport keyboard sync

const fullscreenShell = (() => {
  let sheldEl = null;
  let onRelayout = null;
  let lockedSheldH = 0;
  let unlockTimer = null;
  let vpRaf = 0;
  let wasKbOpen = false;
  let lastBarCloseAt = 0;
  let formResizeObserver = null;

  const hasHiddenTop = () => doc.body.classList.contains('str-hide-top');
  const hasHiddenBot = () => doc.body.classList.contains('str-hide-bot');
  const hasAnyHiddenBar = () => hasHiddenTop() || hasHiddenBot();
  const isTopOpen = () => hasHiddenTop() && doc.body.classList.contains('str-top-open');
  const isBotOpen = () => hasHiddenBot() && doc.body.classList.contains('str-bot-open');
  const isLocked = () => Boolean(lockedSheldH);
  const isRecentlyClosed = (ms = 350) => (Date.now() - lastBarCloseAt) < ms;
  const hasOpenDrawer = () => Boolean(
    doc.querySelector('#top-settings-holder .drawer-content.openDrawer, #rightNavHolder .drawer-content.openDrawer')
  );

  function lockSheldHeight(lock) {
    if (unlockTimer) {
      host.clearTimeout(unlockTimer);
      unlockTimer = null;
    }
    if (!sheldEl) return;
    if (lock) {
      if (!hasHiddenBot()) return;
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
    if (!isBotOpen()) return;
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

  function setTopBar(open, { keepBot = false } = {}) {
    const show = Boolean(open);
    if (show && !hasHiddenTop()) return;
    const was = doc.body.classList.contains('str-top-open');
    doc.body.classList.toggle('str-top-open', show);
    if (show && !keepBot) setBotBar(false);
    else if (!show && was) lastBarCloseAt = Date.now();
  }

  function setBotBar(open, { keepTop = false } = {}) {
    const show = Boolean(open);
    if (show && !hasHiddenBot()) return;
    const was = doc.body.classList.contains('str-bot-open');
    doc.body.classList.toggle('str-bot-open', show);
    if (show) {
      if (!keepTop) doc.body.classList.remove('str-top-open');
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
      if (!hasHiddenBot()) {
        lockSheldHeight(false);
        return;
      }
      unlockTimer = host.setTimeout(() => {
        unlockTimer = null;
        if (!isBotOpen() && !doc.body.classList.contains('str-kb-open')) {
          lockSheldHeight(false);
          onRelayout?.();
        }
      }, 200);
    }
  }

  function openBars() {
    if (!hasAnyHiddenBar()) return false;
    if (hasHiddenTop()) setTopBar(true, { keepBot: true });
    if (hasHiddenBot()) setBotBar(true, { keepTop: true });
    return true;
  }

  function toggleBotBar() {
    if (hasHiddenBot()) setBotBar(!isBotOpen());
  }

  function closeBars() {
    lastBarCloseAt = Date.now();
    if (!hasOpenDrawer()) setTopBar(false);
    setBotBar(false);
  }

  function updateViewport() {
    vpRaf = 0;
    if (!hasAnyHiddenBar()) return;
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
        unlockTimer = null;
        if (!isBotOpen() && !doc.body.classList.contains('str-kb-open')) {
          lockSheldHeight(false);
          onRelayout?.();
        }
      }, 180);
    }
    wasKbOpen = kbOpen;
  }

  function scheduleViewport() {
    if (!vpRaf && hasAnyHiddenBar()) {
      vpRaf = host.requestAnimationFrame(updateViewport);
    }
  }

  function reset() {
    lockSheldHeight(false);
    clearBottomInline();
    wasKbOpen = false;
    doc.body.classList.remove('str-top-open', 'str-bot-open', 'str-kb-open');
    ['--str-vh', '--str-vtop'].forEach((k) => doc.documentElement.style.removeProperty(k));
  }

  function init(sheld, relayoutCb) {
    sheldEl = sheld;
    onRelayout = relayoutCb;

    const formEl = doc.getElementById('form_sheld');
    if (formEl && typeof host.ResizeObserver === 'function') {
      formResizeObserver = new host.ResizeObserver(() => {
        if (isBotOpen()) syncBottomPos();
      });
      formResizeObserver.observe(formEl);
    }

    if (host.visualViewport) {
      onHost(host.visualViewport, 'resize', scheduleViewport, { passive: true });
      onHost(host.visualViewport, 'scroll', scheduleViewport, { passive: true });
    }
  }

  addCleanup(() => {
    if (vpRaf) { host.cancelAnimationFrame(vpRaf); vpRaf = 0; }
    if (unlockTimer) { host.clearTimeout(unlockTimer); unlockTimer = null; }
    if (formResizeObserver) { try { formResizeObserver.disconnect(); } catch {} formResizeObserver = null; }
    reset();
  });

  return {
    init,
    hasHiddenTop,
    hasHiddenBot,
    hasAnyHiddenBar,
    isTopOpen,
    isBotOpen,
    isLocked,
    isRecentlyClosed,
    hasOpenDrawer,
    setTopBar,
    setBotBar,
    openBars,
    toggleBotBar,
    closeBars,
    syncBottomPos,
    scheduleViewport,
    reset,
  };
})();
