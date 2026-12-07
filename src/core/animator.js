// Pure-GPU Page-Turn Animator
// Pure Mode: full-screen Folio-grade GPU curl / cover / slide / vertical leaf snapshots (integer px, crisp, zero blur)
// Theme Mode: crisp instant / smooth scrollLeft transition (zero blurry opacity or fake backdrop over #bg1)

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

  function getSanitizedBlockClone(mesEl, slot = 'front') {
    const srcBlock = mesEl?.querySelector('.mes_block');
    if (!srcBlock) return null;
    if (!templateCache || templateCache.source !== mesEl) {
      const clone = srcBlock.cloneNode(true);
      clone.querySelectorAll('script, iframe, video, audio, object, embed, .mes_reasoning_details, .mes_reasoning_header, .mes_reasoning_content').forEach((n) => n.remove());
      stripIds(clone);
      clone.scrollLeft = 0;
      templateCache = { source: mesEl, front: clone, back: null };
    }
    if (slot === 'back') {
      if (!templateCache.back) templateCache.back = templateCache.front.cloneNode(true);
      return templateCache.back;
    }
    return templateCache.front;
  }

  function buildChatClone(headerEl, footerEl, mesEl, colW, exactScroll, slot = 'front') {
    const cloneChat = doc.createElement('div');
    cloneChat.className = 'str-chat-clone';

    if (headerEl) {
      const hClone = headerEl.cloneNode(true);
      hClone.className = 'str-header-clone';
      hClone.querySelector('#str-heading')?.classList.add('str-heading-clone');
      hClone.querySelectorAll('.str-head-btn').forEach((b) => {
        b.classList.remove('str-head-btn');
        b.classList.add('str-head-btn-clone');
      });
      stripIds(hClone);
      cloneChat.appendChild(hClone);
    }

    const mClone = doc.createElement('div');
    mClone.className = mesEl.className;
    const cBlock = getSanitizedBlockClone(mesEl, slot);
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

    return cloneChat;
  }

  function prewarm(mesEl) {
    if (!mesEl) return;
    getSanitizedBlockClone(mesEl, 'front');
  }

  function buildPureSnapshot(sheldEl, headerEl, footerEl, mesEl, colW, exactScroll, needBack) {
    if (!sheldEl || !mesEl) return null;
    const rect = sheldEl.getBoundingClientRect();
    if (!rect.width || !rect.height) return null;

    const layer = doc.createElement('div');
    layer.className = 'str-turn-layer';

    const leaf = doc.createElement('div');
    leaf.className = 'str-turn-leaf';
    leaf.appendChild(buildChatClone(headerEl, footerEl, mesEl, colW, exactScroll, 'front'));
    layer.appendChild(leaf);
    sheldEl.appendChild(layer);

    const textLen = (mesEl.querySelector('.mes_text')?.textContent || '').length;
    const backClone = (needBack && textLen < 6000)
      ? buildChatClone(headerEl, footerEl, mesEl, colW, exactScroll, 'back')
      : null;
    return { layer, leaf, backClone, w: rect.width, h: rect.height };
  }

  function resetChatTransform(chatEl) {
    doc.body.classList.remove('str-turning');
    if (chatEl) {
      chatEl.style.removeProperty('transform');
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
      sameChapter,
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

    // Theme Mode: crisp 'slide' (integer scrollLeft) or 'fade' (fast opacity dip on active .mes_text)
    if (visualMode === 'theme') {
      if (mode === 'fade') {
        const doFade = () => {
          applyTarget();
          const tEl = chatEl.querySelector('[data-str-active="1"] .mes_text');
          if (!tEl) { onDone?.(); return; }
          let rafId = 0;
          const dur = 150;
          let t0 = 0;
          const cur = {
            layer: null,
            chatEl,
            rollback: null,
            onDone,
            cancel: () => { if (rafId) { host.cancelAnimationFrame(rafId); rafId = 0; } tEl.style.removeProperty('opacity'); },
          };
          activeTurn = cur;
          const step = (now) => {
            if (!t0) t0 = now;
            const t = Math.min(1, (now - t0) / dur);
            tEl.style.opacity = String((0.2 + 0.8 * t).toFixed(3));
            if (t < 1) {
              rafId = host.requestAnimationFrame(step);
            } else {
              tEl.style.removeProperty('opacity');
              if (activeTurn === cur) activeTurn = null;
              onDone?.();
            }
          };
          rafId = host.requestAnimationFrame(step);
        };
        if (interactive) {
          const cur = {
            layer: null, chatEl, rollback: null, onDone,
            cancel: () => {}, dragTo: () => {},
            finish: (_f, commit) => {
              if (activeTurn === cur) activeTurn = null;
              if (commit) doFade();
              else onDone?.();
            },
          };
          activeTurn = cur;
          return cur;
        }
        doFade();
        return null;
      }

      if (sameChapter && beforeColW > 0) {
        const startX = beforeScrollLeft;
        const targetX = Math.max(0, startX + dir * beforeColW);
        let rafId = 0;
        const easeOut = (t) => 1 - Math.pow(1 - t, 2.6);

        if (interactive) {
          const cur = {
            layer: null,
            chatEl,
            rollback: null,
            onDone,
            cancel: () => { if (rafId) { host.cancelAnimationFrame(rafId); rafId = 0; } },
            dragTo: (v) => {
              const c = Math.max(0, Math.min(1, v));
              chatEl.scrollLeft = Math.round(startX + dir * c * beforeColW);
            },
            finish: (from, commit, velocity = 0) => {
              const curX = chatEl.scrollLeft;
              const endX = commit ? targetX : startX;
              const span = endX - curX;
              if (Math.abs(span) < 2) {
                if (commit) applyTarget();
                else chatEl.scrollLeft = startX;
                if (activeTurn === cur) activeTurn = null;
                onDone?.();
                return;
              }
              const trim = 1 - Math.min(0.28, Math.max(0, velocity - 0.3) * 0.14);
              const dur = Math.max(100, Math.round((110 + 130 * (Math.abs(span) / beforeColW)) * trim));
              let t0 = 0;
              const step = (now) => {
                if (!t0) t0 = now;
                const t = Math.min(1, (now - t0) / dur);
                chatEl.scrollLeft = Math.round(curX + span * easeOut(t));
                if (t < 1) {
                  rafId = host.requestAnimationFrame(step);
                } else {
                  if (commit) applyTarget();
                  else chatEl.scrollLeft = startX;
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

        // Tap flip in theme mode (same chapter): snappy integer scrollLeft glide
        const dur = 165;
        let t0 = 0;
        const cur = {
          layer: null,
          chatEl,
          rollback: null,
          onDone,
          cancel: () => { if (rafId) { host.cancelAnimationFrame(rafId); rafId = 0; } },
        };
        activeTurn = cur;
        const step = (now) => {
          if (!t0) t0 = now;
          const t = Math.min(1, (now - t0) / dur);
          chatEl.scrollLeft = Math.round(startX + (targetX - startX) * easeOut(t));
          if (t < 1) {
            rafId = host.requestAnimationFrame(step);
          } else {
            applyTarget();
            if (activeTurn === cur) activeTurn = null;
            onDone?.();
          }
        };
        rafId = host.requestAnimationFrame(step);
        return cur;
      }

      // Cross-chapter in theme mode: clean instant swap (zero blurry transform)
      if (interactive) {
        const cur = {
          layer: null,
          chatEl,
          rollback: null,
          onDone,
          cancel: () => {},
          dragTo: () => {},
          finish: (_from, commit) => {
            if (commit) applyTarget();
            if (activeTurn === cur) activeTurn = null;
            onDone?.();
          },
        };
        activeTurn = cur;
        return cur;
      }
      applyTarget();
      onDone?.();
      return null;
    }

    // Pure Book Mode: full-screen Folio-grade leaf snapshot (curl / cover / slide / vertical)
    const snap = buildPureSnapshot(sheldEl, headerEl, footerEl, beforeMes, beforeColW, beforeScrollLeft, mode === 'curl');
    applyTarget();
    if (!snap) {
      onDone?.();
      return null;
    }

    doc.body.classList.add('str-turning');
    const w = snap.w;
    const h = snap.h;
    const isVert = mode === 'vertical';
    const dist = isVert ? h : w;
    const mv = (px) => (isVert ? `translate3d(0,${Math.round(px)}px,0)` : `translate3d(${Math.round(px)}px,0,0)`);

    let paint;
    if (mode === 'curl') {
      const mask = doc.createElement('div');
      mask.className = 'str-curl-mask';
      snap.leaf.before(mask);
      mask.appendChild(snap.leaf);

      const flapOuter = doc.createElement('div');
      flapOuter.className = 'str-curl-flap-outer';
      const flapInner = doc.createElement('div');
      flapInner.className = 'str-curl-flap-inner';
      const backPaper = doc.createElement('div');
      backPaper.className = 'str-curl-back-paper';
      const backContent = doc.createElement('div');
      backContent.className = 'str-curl-back-content';
      if (snap.backClone) backContent.appendChild(snap.backClone);
      const backSheen = doc.createElement('div');
      backSheen.className = 'str-curl-back-sheen';
      flapInner.append(backPaper, backContent, backSheen);
      flapOuter.appendChild(flapInner);
      snap.layer.appendChild(flapOuter);

      const fold = doc.createElement('div');
      fold.className = 'str-curl-fold';
      fold.innerHTML = '<div class="str-curl-back-shadow"></div><div class="str-curl-shadow"></div>';
      snap.layer.appendChild(fold);
      const [backShadow, castShadow] = fold.children;

      paint = (p) => {
        const c = Math.max(0, Math.min(1, p));
        const x = Math.round(w * (dir > 0 ? 1 - c : c));
        const shift = dir > 0 ? x - w : x;
        mask.style.transform = `translate3d(${shift}px, 0, 0)`;
        snap.leaf.style.transform = `translate3d(${-shift}px, 0, 0)`;
        const flapW = Math.min(x, w - x);
        const activeFold = c > 0.004 && c < 0.996 && flapW >= 2;
        flapOuter.style.visibility = activeFold ? 'visible' : 'hidden';
        fold.style.visibility = activeFold ? 'visible' : 'hidden';
        if (activeFold) {
          flapOuter.style.transform = `translate3d(${x - w}px, 0, 0)`;
          flapInner.style.transform = `translate3d(${w - flapW}px, 0, 0)`;
          backContent.style.transform = `translate3d(${x + flapW}px, 0, 0) scaleX(-1)`;
          backSheen.style.transform = `scaleX(${(flapW / 100).toFixed(4)})`;
          fold.style.transform = `translate3d(${x}px, 0, 0)`;
          backShadow.style.transform = `translate3d(${-flapW}px, 0, 0)`;
          const edgeFade = Math.min(1, c * 8, (1 - c) * 6);
          const arch = Math.sin(Math.PI * c);
          backShadow.style.opacity = (x - flapW) > 2 ? (edgeFade * (0.35 + 0.65 * arch)).toFixed(3) : '0';
          castShadow.style.opacity = (edgeFade * (0.45 + 0.55 * arch)).toFixed(3);
        }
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
    const easeTap = (t) => 0.45 * (0.5 - 0.5 * Math.cos(Math.PI * t)) + 0.55 * (1 - Math.pow(1 - t, 2.5));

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
        const trim = 1 - Math.min(0.26, Math.max(0, velocity - 0.32) * 0.14);
        const minDur = mode === 'curl' ? 160 : 120;
        const rawDur = mode === 'curl' ? (160 + 180 * Math.abs(span)) : (120 + 140 * Math.abs(span));
        const dur = Math.max(minDur, Math.round(rawDur * trim));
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
      const dur = mode === 'curl' ? 270 : 200;
      let t0 = 0;
      const step = (now) => {
        if (!t0) t0 = now;
        const t = Math.min(1, (now - t0) / dur);
        paint(easeTap(t));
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

  return { start, finishImmediate, cancel, isTurning, invalidateCache, prewarm };
})();
