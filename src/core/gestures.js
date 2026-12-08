// Gesture, Tap-Zone, Keyboard & Send-Follow Input Controller

const readerGestures = (() => {
  // Do NOT block #str-header so tapping the header title/blank area smoothly reveals #top-bar!
  // img/canvas + 柏宝绘(div[data-bbi-slot])/媒体容器: 点图与图上按键只作用于扩展本身，不触发翻页/中区。
  const BASE_INTERACTIVE = 'a,button,input,textarea,select,summary,label,video,audio,iframe,img,canvas,[role="button"],[onclick],[contenteditable="true"],.mes_button,.mes_buttons,.rdpc-marker,#str-footer,#str-badge,[data-bbi-slot],.mes_media_wrapper,.mes_media_container';

  function isInteractiveTarget(target) {
    if (!target || typeof target.closest !== 'function') return false;
    if (target.closest(BASE_INTERACTIVE)) return true;
    const custom = (store.get().whitelistSelector || '').trim();
    if (custom) {
      try { if (target.closest(custom)) return true; } catch {}
    }
    return false;
  }

  // Shadow-DOM widgets (柏宝绘 cards, other extensions) retarget events to their host element,
  // so closest() cannot see inner buttons. Treat any shadow host inside the chat as interactive.
  function isShadowInteractive(e, rootEl) {
    if (typeof e?.composedPath !== 'function') return false;
    const path = e.composedPath();
    for (const node of path) {
      if (node === rootEl) break;
      if (!node || node.nodeType !== 1) continue;
      if (node.shadowRoot) return true;
    }
    return false;
  }

  function isInteractive(e, rootEl) {
    return isInteractiveTarget(e?.target) || isShadowInteractive(e, rootEl);
  }

  function isInsideScrollableSubcard(chatEl, target) {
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

  function bind(chatEl, api) {
    let drag = null;
    let suppressTapUntil = 0;

    // Never stopPropagation on touchstart/touchend/touchmove so external long-press menus on document receive events!
    onHost(chatEl, 'touchmove', (e) => {
      if (!api.isReadingActive()) return;
      if (api.getActiveFlipMode() === 'scroll' || isInsideScrollableSubcard(chatEl, e.target)) return;
      if (drag && drag.dir && e.cancelable) e.preventDefault();
    }, { passive: false });

    onHost(chatEl, 'pointerdown', (e) => {
      if (!api.isReadingActive()) return;
      if (!e.isPrimary || (e.pointerType === 'mouse' && e.button !== 0)) return;
      const flipMode = api.getActiveFlipMode();
      if (flipMode === 'scroll') return;
      const canSwipeFlip = api.isActiveSwipeEnabled();
      const canSwipeBars = Boolean(store.get().swipeBarsEnabled && flipMode !== 'vertical' && fullscreenShell.hasAnyHiddenBar());
      if (!canSwipeFlip && !canSwipeBars) return;
      if (fullscreenShell.isTopOpen() || fullscreenShell.isBotOpen() || fullscreenShell.isRecentlyClosed(350)) return;
      if (isInteractive(e, chatEl) || isInsideScrollableSubcard(chatEl, e.target)) return;

      const rect = chatEl.getBoundingClientRect();
      if (!rect.width || !rect.height) return;
      const vertical = flipMode === 'vertical';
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
          : (!api.isPureMode() && flipMode === 'slide' ? Math.max(180, rect.width) : Math.max(180, rect.width * 0.78)),
        vertical,
        canSwipeFlip,
        canSwipeBars,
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
          if (drag.canSwipeBars && Math.abs(dy) >= 28) {
            if (dy > 0 && fullscreenShell.hasHiddenTop()) {
              fullscreenShell.setTopBar(true);
              suppressTapUntil = host.performance.now() + 260;
              drag = null;
              return;
            }
            if (dy < 0 && fullscreenShell.hasHiddenBot()) {
              fullscreenShell.setBotBar(true);
              suppressTapUntil = host.performance.now() + 260;
              drag = null;
              return;
            }
          }
          if (!drag.canSwipeBars || Math.abs(cross) > 36) {
            drag = null;
          }
          return;
        }
        if (!drag.canSwipeFlip || Math.abs(primary) < 10) return;
        drag.dir = primary < 0 ? 1 : -1;
        try { host.getSelection?.()?.removeAllRanges(); } catch {}
        try { chatEl.setPointerCapture(e.pointerId); } catch {}
        if (api.getActiveFlipMode() !== 'none') {
          const handle = api.turn(drag.dir, true, drag.grabY);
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
        if (api.getActiveFlipMode() === 'none') {
          if (commit) api.turn(drag.dir, false);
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
      if (!api.isReadingActive() || host.performance.now() < suppressTapUntil) return;
      if (isInteractive(e, chatEl)) return;
      try { if (host.getSelection?.()?.toString()) return; } catch {}

      if (fullscreenShell.isTopOpen() || fullscreenShell.isBotOpen()) {
        fullscreenShell.closeBars();
        return;
      }
      if (fullscreenShell.isRecentlyClosed(350)) return;

      const rect = chatEl.getBoundingClientRect();
      if (!rect.width || !rect.height) return;
      const py = e.clientY - rect.top;
      const rx = (e.clientX - rect.left) / rect.width;
      const ry = py / rect.height;

      if (fullscreenShell.hasHiddenTop() && py <= 72) { fullscreenShell.setTopBar(true); return; }
      if (fullscreenShell.hasHiddenBot() && py >= rect.height - 110) { fullscreenShell.setBotBar(true); return; }

      const curFlip = api.getActiveFlipMode();
      if (curFlip === 'scroll') {
        if (rx >= 0.25 && rx <= 0.75 && ry >= 0.28 && ry <= 0.72) api.openCenterAction();
        return;
      }

      if (!api.isActiveTapFlipEnabled()) {
        if (rx >= 0.32 && rx <= 0.68 && ry >= 0.28 && ry <= 0.72) api.openCenterAction();
        return;
      }

      const tapLayout = store.get().tapFlipLayout || 'standard';
      const firstDir = tapLayout === 'standard' ? -1 : 1;
      const secondDir = tapLayout === 'left' ? -1 : 1;

      if (curFlip === 'vertical') {
        if (ry < 0.34) api.turn(firstDir);
        else if (ry > 0.66) api.turn(secondDir);
        else api.openCenterAction();
      } else {
        if (rx < 0.32) api.turn(firstDir);
        else if (rx > 0.68) api.turn(secondDir);
        else api.openCenterAction();
      }
    });

    onHost(doc, 'click', (e) => {
      if (!api.isEnabled() || !store.get().autoFollowNew) return;
      if (e.target?.closest?.('#send_but') && doc.getElementById('send_textarea')?.value?.trim()) {
        api.markPendingFollow();
        fullscreenShell.setBotBar(false);
      }
    }, true);

    onHost(doc, 'keydown', (e) => {
      if (!api.isReadingActive() || readerPanel.isOpen() || readerModals.isOpen()) return;
      if (e.target?.closest?.('input,textarea,select,[contenteditable="true"],dialog,.popup')) return;
      if (e.ctrlKey || e.altKey || e.metaKey) return;
      if (e.key === 'Escape') {
        if (fullscreenShell.isTopOpen() || fullscreenShell.isBotOpen()) fullscreenShell.closeBars();
        return;
      }
      if (fullscreenShell.isTopOpen() || fullscreenShell.isBotOpen() || fullscreenShell.hasOpenDrawer()) return;
      if (e.key === 'ArrowLeft' || e.key === 'PageUp') { e.preventDefault(); api.turn(-1); }
      else if (e.key === 'ArrowRight' || e.key === 'PageDown' || e.key === ' ') { e.preventDefault(); api.turn(1); }
    });

    onHost(host, 'resize', () => {
      fullscreenShell.scheduleViewport();
      if (api.isEnabled() && !fullscreenShell.isBotOpen() && !fullscreenShell.isLocked()) {
        pageAnimator.cancel();
        api.scheduleLayout();
      }
    }, { passive: true });
  }

  return { bind };
})();
