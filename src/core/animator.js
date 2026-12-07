// Pure-GPU Single-Chapter Page-Turn Animator (cover / slide / fade / vertical / none)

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

  function getCachedMesTextClone(mesEl) {
    const srcText = mesEl?.querySelector('.mes_text');
    if (!srcText) return null;
    if (!templateCache || templateCache.source !== mesEl) {
      const clone = srcText.cloneNode(true);
      clone.querySelectorAll('script, iframe, video, audio, object, embed').forEach((n) => n.remove());
      stripIds(clone);
      clone.scrollLeft = 0;
      templateCache = { source: mesEl, node: clone };
    }
    return templateCache.node;
  }

  function createSnapshotLayer(chatEl, mesEl, scrollLeft, colW, visualMode, pureBgCss) {
    const srcText = mesEl?.querySelector('.mes_text');
    if (!chatEl || !srcText) return null;

    const chatRect = chatEl.getBoundingClientRect();
    const textRect = srcText.getBoundingClientRect();
    if (!chatRect.width || !chatRect.height || !textRect.width || !textRect.height) return null;

    const layer = doc.createElement('div');
    layer.className = 'str-turn-layer';

    const leaf = doc.createElement('div');
    leaf.className = 'str-turn-leaf';

    // Match surface background so cover/slide cleanly masks underlying page
    if (visualMode === 'pure') {
      leaf.style.background = pureBgCss || 'var(--str-paper, #f3efe6)';
    } else {
      const cs = host.getComputedStyle(mesEl);
      const chatCs = host.getComputedStyle(chatEl);
      const bg = (cs.backgroundColor && cs.backgroundColor !== 'rgba(0, 0, 0, 0)' && cs.backgroundColor !== 'transparent')
        ? cs.backgroundColor
        : (chatCs.backgroundColor && chatCs.backgroundColor !== 'rgba(0, 0, 0, 0)' && chatCs.backgroundColor !== 'transparent'
          ? chatCs.backgroundColor
          : 'rgb(from var(--SmartThemeChatTintColor, #1c1c22) r g b / 0.98)');
      leaf.style.background = bg;
    }

    const viewportBox = doc.createElement('div');
    viewportBox.style.cssText = `
      position: absolute;
      left: ${Math.round(textRect.left - chatRect.left)}px;
      top: ${Math.round(textRect.top - chatRect.top)}px;
      width: ${Math.round(textRect.width)}px;
      height: ${Math.round(textRect.height)}px;
      overflow: hidden;
      box-sizing: border-box;
    `;

    const cText = getCachedMesTextClone(mesEl);
    if (cText) {
      const cs = host.getComputedStyle(srcText);
      cText.style.cssText = `
        display: block;
        width: ${Math.round(textRect.width)}px;
        height: ${Math.round(textRect.height)}px;
        margin: 0;
        padding: ${cs.paddingTop} ${cs.paddingRight} ${cs.paddingBottom} ${cs.paddingLeft};
        box-sizing: border-box;
        column-count: auto;
        column-width: ${colW}px;
        column-gap: ${COL_GAP}px;
        column-fill: auto;
        overflow: visible;
        font-family: ${cs.fontFamily};
        font-size: ${cs.fontSize};
        line-height: ${cs.lineHeight};
        font-weight: ${cs.fontWeight};
        letter-spacing: ${cs.letterSpacing};
        text-align: ${cs.textAlign};
        color: ${cs.color};
        transform: translate3d(${-Math.round(scrollLeft)}px, 0, 0);
      `;
      viewportBox.appendChild(cText);
    }

    leaf.appendChild(viewportBox);
    layer.appendChild(leaf);
    chatEl.appendChild(layer);

    return { layer, leaf, w: chatRect.width, h: chatRect.height };
  }

  function resetMesTransform(mesEl) {
    doc.body.classList.remove('str-turning');
    if (mesEl) {
      mesEl.style.removeProperty('transform');
      mesEl.style.removeProperty('opacity');
    }
  }

  function finishImmediate() {
    if (!activeTurn) return;
    const cur = activeTurn;
    activeTurn = null;
    cur.cancel();
    cur.rollback = null;
    cur.layer?.remove();
    resetMesTransform(cur.targetMes);
    cur.onDone?.();
  }

  function cancel() {
    if (!activeTurn) return;
    const cur = activeTurn;
    activeTurn = null;
    cur.cancel();
    cur.layer?.remove();
    resetMesTransform(cur.targetMes);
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
      beforeMes,
      beforeScrollLeft,
      beforeColW,
      visualMode,
      pureBgCss,
      applyTarget,
      rollback,
      getTargetMes,
      interactive,
      onDone,
    } = opts;

    if (activeTurn) finishImmediate();

    if (mode === 'none' || mode === 'scroll') {
      applyTarget();
      onDone?.();
      return null;
    }

    const snap = createSnapshotLayer(chatEl, beforeMes, beforeScrollLeft, beforeColW, visualMode, pureBgCss);
    applyTarget();

    if (!snap) {
      onDone?.();
      return null;
    }

    const targetMes = getTargetMes?.() || beforeMes;
    doc.body.classList.add('str-turning');

    const isVert = mode === 'vertical';
    const dist = isVert ? snap.h : snap.w;
    const mv = (px) => (isVert ? `translate3d(0,${Math.round(px)}px,0)` : `translate3d(${Math.round(px)}px,0,0)`);

    let paint;
    if (mode === 'fade') {
      paint = (p) => {
        const c = Math.max(0, Math.min(1, p));
        snap.leaf.style.opacity = String((1 - c).toFixed(3));
      };
    } else if (mode === 'cover') {
      if (dir > 0) {
        snap.leaf.classList.add('is-cover-shadow');
        paint = (p) => {
          const c = Math.max(0, Math.min(1, p));
          snap.leaf.style.transform = mv(-c * dist);
        };
      } else {
        snap.layer.classList.add('is-under');
        paint = (p) => {
          const c = Math.max(0, Math.min(1, p));
          if (targetMes) targetMes.style.transform = mv((c - 1) * dist);
        };
      }
    } else {
      // slide or vertical
      snap.layer.classList.add('is-under');
      paint = (p) => {
        const c = Math.max(0, Math.min(1, p));
        const shift = dir * c * dist;
        snap.leaf.style.transform = mv(-shift);
        if (targetMes) targetMes.style.transform = mv(dir * dist - shift);
      };
    }

    let rafId = 0;
    let lastVal = 0;
    const easeOut = (t) => 1 - Math.pow(1 - t, 2.6);

    const paintTracked = (v) => {
      lastVal = Math.max(0, Math.min(1, v));
      paint(lastVal);
    };

    const cur = {
      layer: snap.layer,
      targetMes,
      rollback,
      onDone,
      cancel: () => {
        if (rafId) {
          host.cancelAnimationFrame(rafId);
          rafId = 0;
        }
      },
      dragTo: paintTracked,
      finish: null,
    };

    const cleanup = () => {
      cur.cancel();
      resetMesTransform(targetMes);
      snap.layer.remove();
      if (activeTurn === cur) activeTurn = null;
      onDone?.();
    };

    activeTurn = cur;
    paintTracked(0);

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
        const trim = 1 - Math.min(0.25, Math.max(0, velocity - 0.3) * 0.14);
        const dur = Math.max(140, Math.round((150 + 180 * Math.abs(span)) * trim));
        let startTs = 0;
        const step = (now) => {
          if (!startTs) startTs = now;
          const t = Math.min(1, (now - startTs) / dur);
          paintTracked(startVal + span * easeOut(t));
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
      const dur = mode === 'fade' ? 210 : 260;
      let startTs = 0;
      const step = (now) => {
        if (!startTs) startTs = now;
        const t = Math.min(1, (now - startTs) / dur);
        paintTracked(easeOut(t));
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
