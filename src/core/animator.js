// Pure-GPU Zero-Clone Pooled Page-Turn Animator
// Pure Mode: reuses a single pre-built snapshot layer per chapter (zero cloneNode/stripIds on same-chapter flips!)
// Theme Mode: snappy direct GPU scrollLeft/fade transitions (zero blur)

const pageAnimator = (() => {
  let activeTurn = null;
  let pool = null;

  function stripIds(el) {
    if (el.hasAttribute && el.hasAttribute('id')) el.removeAttribute('id');
    el.querySelectorAll?.('[id]').forEach((n) => n.removeAttribute('id'));
  }

  function destroyPool() {
    if (!pool) return;
    pool.layer?.remove();
    pool = null;
  }

  function invalidateCache() {
    destroyPool();
  }

  function buildChatClone(headerEl, footerEl, mesEl, slotBlock) {
    const cloneChat = doc.createElement('div');
    cloneChat.className = 'str-chat-clone';

    let hHeading = null;
    if (headerEl) {
      const hClone = headerEl.cloneNode(true);
      hClone.className = 'str-header-clone';
      hHeading = hClone.querySelector('#str-heading');
      hHeading?.classList.add('str-heading-clone');
      hClone.querySelectorAll('.str-head-btn').forEach((b) => {
        b.classList.remove('str-head-btn');
        b.classList.add('str-head-btn-clone');
      });
      stripIds(hClone);
      cloneChat.appendChild(hClone);
    }

    const mClone = doc.createElement('div');
    mClone.className = mesEl.className;
    if (slotBlock) mClone.appendChild(slotBlock);
    cloneChat.appendChild(mClone);

    let fLeft = null;
    let fRight = null;
    if (footerEl) {
      const fClone = footerEl.cloneNode(true);
      fClone.className = 'str-footer-clone';
      fClone.querySelector('#str-scroll-nav')?.remove();
      const spans = fClone.querySelectorAll('span');
      fLeft = spans[0] || null;
      fRight = spans[spans.length - 1] || null;
      stripIds(fClone);
      cloneChat.appendChild(fClone);
    }

    return { cloneChat, hHeading, fLeft, fRight };
  }

  function ensurePurePool(sheldEl, headerEl, footerEl, mesEl, needBack) {
    if (!sheldEl || !mesEl) return null;
    const srcBlock = mesEl.querySelector('.mes_block');
    if (!srcBlock) return null;

    const textLen = (mesEl.querySelector('.mes_text')?.textContent || '').length;
    const wantBack = Boolean(needBack && textLen < 5000);

    if (pool && pool.source === mesEl && (!wantBack || pool.backText)) {
      if (!pool.layer.isConnected) sheldEl.appendChild(pool.layer);
      return pool;
    }

    destroyPool();

    const frontBlock = srcBlock.cloneNode(true);
    frontBlock.querySelectorAll('script, iframe, video, audio, object, embed, .mes_reasoning_details, .mes_reasoning_header, .mes_reasoning_content').forEach((n) => n.remove());
    stripIds(frontBlock);
    frontBlock.scrollLeft = 0;

    const layer = doc.createElement('div');
    layer.className = 'str-turn-layer';
    layer.style.visibility = 'hidden';
    layer.style.opacity = '0';

    const mask = doc.createElement('div');
    mask.className = 'str-curl-mask';

    const leaf = doc.createElement('div');
    leaf.className = 'str-turn-leaf';

    const frontParts = buildChatClone(headerEl, footerEl, mesEl, frontBlock);
    leaf.appendChild(frontParts.cloneChat);
    mask.appendChild(leaf);
    layer.appendChild(mask);

    // Pre-build curl flap nodes once (kept in visibility:hidden so Blink never rebuilds render tree)
    const flapOuter = doc.createElement('div');
    flapOuter.className = 'str-curl-flap-outer';
    flapOuter.style.visibility = 'hidden';
    const flapInner = doc.createElement('div');
    flapInner.className = 'str-curl-flap-inner';
    const backPaper = doc.createElement('div');
    backPaper.className = 'str-curl-back-paper';
    const backContent = doc.createElement('div');
    backContent.className = 'str-curl-back-content';
    let backBlock = null;
    let backText = null;
    let backParts = null;
    if (wantBack) {
      backBlock = frontBlock.cloneNode(true);
      backText = backBlock.querySelector('.mes_text');
      backParts = buildChatClone(headerEl, footerEl, mesEl, backBlock);
      backContent.appendChild(backParts.cloneChat);
    }
    const backSheen = doc.createElement('div');
    backSheen.className = 'str-curl-back-sheen';
    flapInner.append(backPaper, backContent, backSheen);
    flapOuter.appendChild(flapInner);
    layer.appendChild(flapOuter);

    const fold = doc.createElement('div');
    fold.className = 'str-curl-fold';
    fold.style.visibility = 'hidden';
    fold.innerHTML = '<div class="str-curl-back-shadow"></div><div class="str-curl-shadow"></div>';
    layer.appendChild(fold);

    sheldEl.appendChild(layer);

    pool = {
      source: mesEl,
      layer,
      mask,
      leaf,
      frontBlock,
      frontText: frontBlock.querySelector('.mes_text'),
      frontParts,
      flapOuter,
      flapInner,
      backContent,
      backSheen,
      backBlock,
      backText,
      backParts,
      fold,
      backShadow: fold.children[0],
      castShadow: fold.children[1],
    };
    return pool;
  }

  function syncPoolFrame(p, headerEl, footerEl, colW, exactScroll) {
    const colStr = `${colW}px`;
    const scrollShift = exactScroll > 0 ? `translate3d(${-Math.round(exactScroll)}px, 0, 0)` : '';

    if (p.frontBlock.style.getPropertyValue('--str-vp-w') !== colStr) {
      p.frontBlock.style.setProperty('--str-vp-w', colStr);
    }
    if (p.frontText) {
      if (p.frontText.style.getPropertyValue('--str-col-w') !== colStr) {
        p.frontText.style.setProperty('--str-col-w', colStr);
      }
      if (scrollShift) p.frontText.style.setProperty('transform', scrollShift, 'important');
      else p.frontText.style.removeProperty('transform');
    }

    const headTxt = headerEl?.querySelector('#str-heading')?.textContent || '';
    const fSpans = footerEl ? footerEl.querySelectorAll('span') : [];
    const flTxt = fSpans[0]?.textContent || '';
    const frTxt = fSpans[fSpans.length - 1]?.textContent || '';

    if (p.frontParts.hHeading && p.frontParts.hHeading.textContent !== headTxt) p.frontParts.hHeading.textContent = headTxt;
    if (p.frontParts.fLeft && p.frontParts.fLeft.textContent !== flTxt) p.frontParts.fLeft.textContent = flTxt;
    if (p.frontParts.fRight && p.frontParts.fRight.textContent !== frTxt) p.frontParts.fRight.textContent = frTxt;

    if (p.backBlock && p.backText) {
      if (p.backBlock.style.getPropertyValue('--str-vp-w') !== colStr) {
        p.backBlock.style.setProperty('--str-vp-w', colStr);
      }
      if (p.backText.style.getPropertyValue('--str-col-w') !== colStr) {
        p.backText.style.setProperty('--str-col-w', colStr);
      }
      if (scrollShift) p.backText.style.setProperty('transform', scrollShift, 'important');
      else p.backText.style.removeProperty('transform');
      if (p.backParts?.fRight && p.backParts.fRight.textContent !== frTxt) p.backParts.fRight.textContent = frTxt;
    }
  }

  function prewarm(sheldEl, headerEl, footerEl, mesEl, needBack) {
    if (!sheldEl || !mesEl) return;
    ensurePurePool(sheldEl, headerEl, footerEl, mesEl, needBack);
  }

  function resetPoolTransforms(p) {
    if (!p) return;
    p.layer.style.visibility = 'hidden';
    p.layer.style.opacity = '0';
    p.layer.classList.remove('is-under');
    p.mask.style.transform = 'translate3d(0,0,0)';
    p.leaf.style.transform = 'translate3d(0,0,0)';
    p.leaf.classList.remove('is-cover-shadow');
    p.flapOuter.style.visibility = 'hidden';
    p.fold.style.visibility = 'hidden';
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
    resetPoolTransforms(cur.poolRef);
    resetChatTransform(cur.chatEl);
    cur.onDone?.();
  }

  function cancel() {
    if (!activeTurn) return;
    const cur = activeTurn;
    activeTurn = null;
    cur.cancel();
    resetPoolTransforms(cur.poolRef);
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

    // Theme Mode: ultra-snappy 'slide' or 'fade'
    if (visualMode === 'theme') {
      if (mode === 'fade') {
        const doFade = () => {
          applyTarget();
          const tEl = chatEl.querySelector('[data-str-active="1"] .mes_text');
          if (!tEl) { onDone?.(); return; }
          let rafId = 0;
          const dur = 135;
          let t0 = 0;
          const cur = {
            poolRef: null,
            chatEl,
            rollback: null,
            onDone,
            cancel: () => { if (rafId) { host.cancelAnimationFrame(rafId); rafId = 0; } tEl.style.removeProperty('opacity'); },
          };
          activeTurn = cur;
          const step = (now) => {
            if (!t0) t0 = now;
            const t = Math.min(1, (now - t0) / dur);
            tEl.style.opacity = String((0.25 + 0.75 * t).toFixed(3));
            if (t < 1) rafId = host.requestAnimationFrame(step);
            else {
              tEl.style.removeProperty('opacity');
              if (activeTurn === cur) activeTurn = null;
              onDone?.();
            }
          };
          rafId = host.requestAnimationFrame(step);
        };
        if (interactive) {
          const cur = {
            poolRef: null, chatEl, rollback: null, onDone,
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
        const easeOut = (t) => 1 - Math.pow(1 - t, 2.8);

        if (interactive) {
          const cur = {
            poolRef: null,
            chatEl,
            rollback: null,
            onDone,
            cancel: () => { if (rafId) { host.cancelAnimationFrame(rafId); rafId = 0; } },
            dragTo: (v) => {
              const c = Math.max(0, Math.min(1, v));
              chatEl.scrollLeft = Math.round(startX + dir * c * beforeColW);
            },
            finish: (_from, commit, velocity = 0) => {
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
              const trim = 1 - Math.min(0.3, Math.max(0, velocity - 0.3) * 0.15);
              const dur = Math.max(90, Math.round((95 + 115 * (Math.abs(span) / beforeColW)) * trim));
              let t0 = 0;
              const step = (now) => {
                if (!t0) t0 = now;
                const t = Math.min(1, (now - t0) / dur);
                chatEl.scrollLeft = Math.round(curX + span * easeOut(t));
                if (t < 1) rafId = host.requestAnimationFrame(step);
                else {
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

        // Tap flip in theme mode (same chapter): native C++ compositor smooth scroll (zero JS RAF overhead)
        let doneTimer = null;
        const cur = {
          poolRef: null,
          chatEl,
          rollback: null,
          onDone,
          cancel: () => { if (doneTimer) { host.clearTimeout(doneTimer); doneTimer = null; } },
        };
        activeTurn = cur;
        try {
          chatEl.scrollTo({ left: targetX, behavior: 'smooth' });
        } catch {
          chatEl.scrollLeft = targetX;
        }
        doneTimer = host.setTimeout(() => {
          doneTimer = null;
          applyTarget();
          if (activeTurn === cur) activeTurn = null;
          onDone?.();
        }, 210);
        return cur;
      }

      if (interactive) {
        const cur = {
          poolRef: null, chatEl, rollback: null, onDone,
          cancel: () => {}, dragTo: () => {},
          finish: (_f, commit) => {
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

    // Pure Book Mode: fast-path for same-chapter 'slide' (direct GPU translate3d on .mes_text, ZERO snapshot layer!)
    if (mode === 'slide' && sameChapter && beforeMes) {
      const mt = beforeMes.querySelector('.mes_text');
      const mb = beforeMes.querySelector('.mes_block');
      const stepPx = beforeColW + COL_GAP;
      if (mt && mb && stepPx > 40) {
        let timer = null;
        let rafId = 0;
        const cleanupDirect = () => {
          if (timer) { host.clearTimeout(timer); timer = null; }
          if (rafId) { host.cancelAnimationFrame(rafId); rafId = 0; }
          mt.style.removeProperty('transition');
          mt.style.removeProperty('transform');
          doc.body.classList.remove('str-turning');
        };
        doc.body.classList.add('str-turning');

        if (interactive) {
          const cur = {
            poolRef: null,
            chatEl,
            rollback: null,
            onDone,
            cancel: cleanupDirect,
            dragTo: (v) => {
              const c = Math.max(0, Math.min(1, v));
              mt.style.transform = `translate3d(${Math.round(-dir * c * stepPx)}px, 0, 0)`;
            },
            finish: (_from, commit) => {
              mt.style.transition = 'transform 165ms cubic-bezier(0.22, 1, 0.36, 1)';
              mt.style.transform = commit ? `translate3d(${-dir * stepPx}px, 0, 0)` : 'translate3d(0, 0, 0)';
              timer = host.setTimeout(() => {
                cleanupDirect();
                if (commit) applyTarget();
                if (activeTurn === cur) activeTurn = null;
                onDone?.();
              }, 170);
            },
          };
          activeTurn = cur;
          return cur;
        }

        // Tap slide: pure CSS GPU compositor transition
        const cur = { poolRef: null, chatEl, rollback: null, onDone, cancel: cleanupDirect };
        activeTurn = cur;
        mt.style.transition = 'transform 175ms cubic-bezier(0.22, 1, 0.36, 1)';
        mt.style.transform = `translate3d(${-dir * stepPx}px, 0, 0)`;
        timer = host.setTimeout(() => {
          cleanupDirect();
          applyTarget();
          if (activeTurn === cur) activeTurn = null;
          onDone?.();
        }, 180);
        return cur;
      }
    }

    // Pure Book Mode: Zero-clone pooled GPU turn (curl / cover / vertical / cross-chapter slide)
    const p = ensurePurePool(sheldEl, headerEl, footerEl, beforeMes, mode === 'curl');
    if (!p) {
      applyTarget();
      onDone?.();
      return null;
    }

    syncPoolFrame(p, headerEl, footerEl, beforeColW, beforeScrollLeft);
    applyTarget();

    const w = sheldEl.clientWidth || host.innerWidth || 375;
    const h = sheldEl.clientHeight || host.innerHeight || 720;
    const isVert = mode === 'vertical';
    const dist = isVert ? h : w;
    const mv = (px) => (isVert ? `translate3d(0,${Math.round(px)}px,0)` : `translate3d(${Math.round(px)}px,0,0)`);

    doc.body.classList.add('str-turning');
    p.layer.classList.remove('is-under');
    p.leaf.classList.remove('is-cover-shadow');
    p.mask.style.transform = 'translate3d(0,0,0)';
    p.leaf.style.transform = 'translate3d(0,0,0)';
    p.flapOuter.style.visibility = mode === 'curl' ? 'visible' : 'hidden';
    p.fold.style.visibility = mode === 'curl' ? 'visible' : 'hidden';
    p.layer.style.visibility = 'visible';
    p.layer.style.opacity = '1';

    let paint;
    if (mode === 'curl') {
      paint = (val) => {
        const c = Math.max(0, Math.min(1, val));
        const x = Math.round(w * (dir > 0 ? 1 - c : c));
        const shift = dir > 0 ? x - w : x;
        p.mask.style.transform = `translate3d(${shift}px, 0, 0)`;
        p.leaf.style.transform = `translate3d(${-shift}px, 0, 0)`;
        const flapW = Math.min(x, w - x);
        const activeFold = c > 0.004 && c < 0.996 && flapW >= 2;
        p.flapOuter.style.visibility = activeFold ? 'visible' : 'hidden';
        p.fold.style.visibility = activeFold ? 'visible' : 'hidden';
        if (activeFold) {
          p.flapOuter.style.transform = `translate3d(${x - w}px, 0, 0)`;
          p.flapInner.style.transform = `translate3d(${w - flapW}px, 0, 0)`;
          p.backContent.style.transform = `translate3d(${x + flapW}px, 0, 0) scaleX(-1)`;
          p.backSheen.style.transform = `scaleX(${(flapW / 100).toFixed(4)})`;
          p.fold.style.transform = `translate3d(${x}px, 0, 0)`;
          p.backShadow.style.transform = `translate3d(${-flapW}px, 0, 0)`;
          const edgeFade = Math.min(1, c * 8, (1 - c) * 6);
          const arch = Math.sin(Math.PI * c);
          p.backShadow.style.opacity = (x - flapW) > 2 ? (edgeFade * (0.35 + 0.65 * arch)).toFixed(3) : '0';
          p.castShadow.style.opacity = (edgeFade * (0.45 + 0.55 * arch)).toFixed(3);
        }
      };
    } else if (mode === 'cover') {
      if (dir > 0) {
        p.leaf.classList.add('is-cover-shadow');
        paint = (val) => {
          p.leaf.style.transform = mv(-Math.max(0, Math.min(1, val)) * dist);
        };
      } else {
        p.layer.classList.add('is-under');
        chatEl.style.setProperty('z-index', '5', 'important');
        chatEl.style.setProperty('box-shadow', '6px 0 22px rgba(0,0,0,0.16)', 'important');
        paint = (val) => {
          chatEl.style.setProperty('transform', mv((Math.max(0, Math.min(1, val)) - 1) * dist), 'important');
        };
      }
    } else {
      p.layer.classList.add('is-under');
      chatEl.style.setProperty('z-index', '5', 'important');
      paint = (val) => {
        const shift = Math.round(dir * Math.max(0, Math.min(1, val)) * dist);
        p.leaf.style.transform = mv(-shift);
        chatEl.style.setProperty('transform', mv(dir * dist - shift), 'important');
      };
    }

    let rafId = 0;
    const easeSoft = (t) => 1 - Math.pow(1 - t, 2.6);
    const easeTap = (t) => 0.4 * (0.5 - 0.5 * Math.cos(Math.PI * t)) + 0.6 * (1 - Math.pow(1 - t, 2.6));

    const cur = {
      poolRef: p,
      chatEl,
      rollback,
      onDone,
      cancel: () => { if (rafId) { host.cancelAnimationFrame(rafId); rafId = 0; } },
      dragTo: (v) => paint(Math.max(0, Math.min(1, v))),
      finish: null,
    };

    const cleanup = () => {
      cur.cancel();
      resetPoolTransforms(p);
      resetChatTransform(chatEl);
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
        const trim = 1 - Math.min(0.28, Math.max(0, velocity - 0.3) * 0.15);
        const minDur = mode === 'curl' ? 140 : 105;
        const rawDur = mode === 'curl' ? (135 + 150 * Math.abs(span)) : (105 + 120 * Math.abs(span));
        const dur = Math.max(minDur, Math.round(rawDur * trim));
        let t0 = 0;
        const step = (now) => {
          if (!t0) t0 = now;
          const t = Math.min(1, (now - t0) / dur);
          paint(startVal + span * easeSoft(t));
          if (t < 1) rafId = host.requestAnimationFrame(step);
          else {
            if (!commit) cur.rollback?.();
            cur.rollback = null;
            cleanup();
          }
        };
        rafId = host.requestAnimationFrame(step);
      };
    } else {
      const dur = mode === 'curl' ? 230 : 175;
      let t0 = 0;
      const step = (now) => {
        if (!t0) t0 = now;
        const t = Math.min(1, (now - t0) / dur);
        paint(easeTap(t));
        if (t < 1) rafId = host.requestAnimationFrame(step);
        else {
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
    destroyPool();
  });

  return { start, finishImmediate, cancel, isTurning, invalidateCache, prewarm };
})();
