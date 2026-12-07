// Pure-GPU Page-Turn Animator
// Pure Mode: full-screen Folio-grade leaf snapshot (header + mes_block + footer + paper/wallpaper)
// Theme Mode: direct GPU transform/fade on #chat (zero mismatched background overlay over #bg1)

const pageAnimator = (() => {
  let activeTurn = null;
  let templateCache = null;

  function invalidateCache() {
    templateCache = null;
  }

  function stripIds(el) {
    if (el.hasAttribute && el.hasAttribute('id')) el.removeAttribute('id');
    el.querySelectorAll?.('[id]').forEach((n) => n.removeAttribute('id'));
  }

  function getSanitizedBlockClone(mesEl) {
    const srcBlock = mesEl?.querySelector('.mes_block');
    if (!srcBlock) return null;
    if (!templateCache || templateCache.source !== mesEl) {
      const clone = srcBlock.cloneNode(true);
      clone.querySelectorAll('script, iframe, video, audio, object, embed, .mes_reasoning_details, .mes_reasoning_header, .mes_reasoning_content').forEach((n) => n.remove());
      stripIds(clone);
      clone.scrollLeft = 0;
      templateCache = { source: mesEl, block: clone };
    }
    return templateCache.block;
  }

  function buildPureSnapshot(sheldEl, headerEl, footerEl, mesEl, colW, exactScroll) {
    if (!sheldEl || !mesEl) return null;
    const rect = sheldEl.getBoundingClientRect();
    if (!rect.width || !rect.height) return null;

    const layer = doc.createElement('div');
    layer.className = 'str-turn-layer';

    const leaf = doc.createElement('div');
    leaf.className = 'str-turn-leaf';

    const cloneChat = doc.createElement('div');
    cloneChat.className = 'str-chat-clone';

    if (headerEl) {
      const hClone = headerEl.cloneNode(true);
      hClone.className = 'str-header-clone';
      hClone.querySelector('#str-heading')?.classList.add('str-heading-clone');
      hClone.querySelector('#str-head-gear')?.classList.add('str-head-gear-clone');
      stripIds(hClone);
      cloneChat.appendChild(hClone);
    }

    const mClone = doc.createElement('div');
    mClone.className = mesEl.className;
    const cBlock = getSanitizedBlockClone(mesEl);
    if (cBlock) {
      const colStr = `${colW}px`;
      cBlock.style.setProperty('--str-vp-w', colStr);
      cBlock.scrollLeft = 0;
      const cText = cBlock.querySelector('.mes_text');
      if (cText) {
        cText.style.setProperty('--str-col-w', colStr);
        if (exactScroll > 0) {
          cText.style.setProperty('transform', `translate3d(${-Math.round(exactScroll)}px, 0, 0)`, 'important');
        } else {
          cText.style.removeProperty('transform');
        }
      }
      mClone.appendChild(cBlock);
    }
    cloneChat.appendChild(mClone);

    if (footerEl) {
      const fClone = footerEl.cloneNode(true);
      fClone.className = 'str-footer-clone';
      fClone.querySelector('#str-scroll-nav')?.remove();
      stripIds(fClone);
      cloneChat.appendChild(fClone);
    }

    leaf.appendChild(cloneChat);
    layer.appendChild(leaf);
    sheldEl.appendChild(layer);

    return { layer, leaf, w: rect.width, h: rect.height };
  }

  function resetChatTransform(chatEl) {
    doc.body.classList.remove('str-turning');
    if (chatEl) {
      chatEl.style.removeProperty('transform');
      chatEl.style.removeProperty('opacity');
      chatEl.style.removeProperty('box-shadow');
      chatEl.style.removeProperty('z-index');
    }
  }

  function finishImmediate() {
    if (!activeTurn) return;
    const cur = activeTurn;
    activeTurn = null;
    cur.cancel();
    cur.rollback = null;
    cur.layer?.remove();
    resetChatTransform(cur.chatEl);
    cur.onDone?.();
  }

  function cancel() {
    if (!activeTurn) return;
    const cur = activeTurn;
    activeTurn = null;
    cur.cancel();
    cur.layer?.remove();
    resetChatTransform(cur.chatEl);
    cur.rollback?.();
  }

  function isTurning() {
    return Boolean(activeTurn);
  }

  function start(opts) {
    const {
      mode,
      dir,
      chatEl,
      sheldEl,
      headerEl,
      footerEl,
      beforeMes,
      beforeScrollLeft,
      beforeColW,
      visualMode,
      applyTarget,
      rollback,
      interactive,
      onDone,
    } = opts;

    if (activeTurn) finishImmediate();

    if (mode === 'none' || mode === 'scroll') {
      applyTarget();
      onDone?.();
      return null;
    }

    // Theme Mode: clean direct GPU transition on #chat (no opaque overlay covering #bg1)
    if (visualMode === 'theme') {
      const rect = chatEl.getBoundingClientRect();
      const isVert = mode === 'vertical';
      const dist = isVert ? Math.min(rect.height * 0.25, 140) : Math.min(rect.width * 0.35, 180);

      if (interactive) {
        // During drag in theme mode, smoothly nudge #chat then commit on release
        doc.body.classList.add('str-turning');
        let rafId = 0;
        let committed = false;
        const easeOut = (t) => 1 - Math.pow(1 - t, 2.5);

        const paintDrag = (v) => {
          const c = Math.max(0, Math.min(1, v));
          const shift = Math.round(-dir * c * dist * 0.45);
          chatEl.style.setProperty('transform', isVert ? `translate3d(0,${shift}px,0)` : `translate3d(${shift}px,0,0)`, 'important');
        };

        const cur = {
          layer: null,
          chatEl,
          rollback: null,
          onDone,
          cancel: () => { if (rafId) { host.cancelAnimationFrame(rafId); rafId = 0; } },
          dragTo: paintDrag,
          finish: (from, commit) => {
            if (commit && !committed) {
              committed = true;
              applyTarget();
            }
            const startShift = commit ? (dir * Math.round(dist * 0.32)) : Math.round(-dir * Math.max(0, Math.min(1, from)) * dist * 0.45);
            const dur = 190;
            let t0 = 0;
            const step = (now) => {
              if (!t0) t0 = now;
              const t = Math.min(1, (now - t0) / dur);
              const px = Math.round(startShift * (1 - easeOut(t)));
              chatEl.style.setProperty('transform', isVert ? `translate3d(0,${px}px,0)` : `translate3d(${px}px,0,0)`, 'important');
              if (t < 1) {
                rafId = host.requestAnimationFrame(step);
              } else {
                resetChatTransform(chatEl);
                if (activeTurn === cur) activeTurn = null;
                onDone?.();
              }
            };
            rafId = host.requestAnimationFrame(step);
          },
        };
        activeTurn = cur;
        return cur;
      }

      // Tap flip in theme mode: apply target then smooth slide/fade in
      applyTarget();
      doc.body.classList.add('str-turning');
      let rafId = 0;
      const easeOut = (t) => 1 - Math.pow(1 - t, 2.5);
      const dur = mode === 'fade' ? 180 : 210;
      const cur = {
        layer: null,
        chatEl,
        rollback: null,
        onDone,
        cancel: () => { if (rafId) { host.cancelAnimationFrame(rafId); rafId = 0; } },
      };
      activeTurn = cur;
      let t0 = 0;
      const step = (now) => {
        if (!t0) t0 = now;
        const t = Math.min(1, (now - t0) / dur);
        const e = easeOut(t);
        if (mode === 'fade') {
          chatEl.style.setProperty('opacity', String((0.35 + 0.65 * e).toFixed(3)), 'important');
        } else {
          const px = Math.round(dir * dist * 0.28 * (1 - e));
          chatEl.style.setProperty('transform', isVert ? `translate3d(0,${px}px,0)` : `translate3d(${px}px,0,0)`, 'important');
        }
        if (t < 1) {
          rafId = host.requestAnimationFrame(step);
        } else {
          resetChatTransform(chatEl);
          if (activeTurn === cur) activeTurn = null;
          onDone?.();
        }
      };
      rafId = host.requestAnimationFrame(step);
      return cur;
    }

    // Pure Book Mode: full-screen Folio-grade leaf snapshot (header + mes_block + footer)
    const snap = buildPureSnapshot(sheldEl, headerEl, footerEl, beforeMes, beforeColW, beforeScrollLeft);
    applyTarget();
    if (!snap) {
      onDone?.();
      return null;
    }

    doc.body.classList.add('str-turning');
    const isVert = mode === 'vertical';
    const dist = isVert ? snap.h : snap.w;
    const mv = (px) => (isVert ? `translate3d(0,${Math.round(px)}px,0)` : `translate3d(${Math.round(px)}px,0,0)`);

    let paint;
    if (mode === 'fade') {
      paint = (p) => {
        snap.leaf.style.opacity = String((1 - Math.max(0, Math.min(1, p))).toFixed(3));
      };
    } else if (mode === 'cover') {
      if (dir > 0) {
        snap.leaf.classList.add('is-cover-shadow');
        paint = (p) => {
          snap.leaf.style.transform = mv(-Math.max(0, Math.min(1, p)) * dist);
        };
      } else {
        snap.layer.classList.add('is-under');
        chatEl.style.setProperty('z-index', '5', 'important');
        chatEl.style.setProperty('box-shadow', '6px 0 22px rgba(0,0,0,0.16)', 'important');
        paint = (p) => {
          chatEl.style.setProperty('transform', mv((Math.max(0, Math.min(1, p)) - 1) * dist), 'important');
        };
      }
    } else {
      // slide or vertical
      snap.layer.classList.add('is-under');
      chatEl.style.setProperty('z-index', '5', 'important');
      paint = (p) => {
        const shift = Math.round(dir * Math.max(0, Math.min(1, p)) * dist);
        snap.leaf.style.transform = mv(-shift);
        chatEl.style.setProperty('transform', mv(dir * dist - shift), 'important');
      };
    }

    let rafId = 0;
    const easeSoft = (t) => 1 - Math.pow(1 - t, 2.5);

    const cur = {
      layer: snap.layer,
      chatEl,
      rollback,
      onDone,
      cancel: () => { if (rafId) { host.cancelAnimationFrame(rafId); rafId = 0; } },
      dragTo: (v) => paint(Math.max(0, Math.min(1, v))),
      finish: null,
    };

    const cleanup = () => {
      cur.cancel();
      resetChatTransform(chatEl);
      snap.layer.remove();
      if (activeTurn === cur) activeTurn = null;
      onDone?.();
    };

    activeTurn = cur;
    paint(0);

    if (interactive) {
      cur.finish = (from, commit, velocity = 0) => {
        const startVal = Math.max(0, Math.min(1, from));
        const endVal = commit ? 1 : 0;
        const span = endVal - startVal;
        if (Math.abs(span) < 0.002) {
          if (!commit) cur.rollback?.();
          cur.rollback = null;
          cleanup();
          return;
        }
        const trim = 1 - Math.min(0.22, Math.max(0, velocity - 0.32) * 0.12);
        const dur = Math.max(150, Math.round((160 + 190 * Math.abs(span)) * trim));
        let t0 = 0;
        const step = (now) => {
          if (!t0) t0 = now;
          const t = Math.min(1, (now - t0) / dur);
          paint(startVal + span * easeSoft(t));
          if (t < 1) {
            rafId = host.requestAnimationFrame(step);
          } else {
            if (!commit) cur.rollback?.();
            cur.rollback = null;
            cleanup();
          }
        };
        rafId = host.requestAnimationFrame(step);
      };
    } else {
      const dur = mode === 'fade' ? 220 : 270;
      let t0 = 0;
      const step = (now) => {
        if (!t0) t0 = now;
        const t = Math.min(1, (now - t0) / dur);
        paint(easeSoft(t));
        if (t < 1) {
          rafId = host.requestAnimationFrame(step);
        } else {
          cur.rollback = null;
          cleanup();
        }
      };
      rafId = host.requestAnimationFrame(step);
    }

    return cur;
  }

  addCleanup(() => {
    cancel();
    invalidateCache();
  });

  return { start, finishImmediate, cancel, isTurning, invalidateCache };
})();
