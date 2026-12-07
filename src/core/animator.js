// Ultra-light Zero-VRAM-Idle GPU Page-Turn Animator
// Keeps ONLY a detached JS memory clone of .mes_block (0 GPU VRAM when idle!).
// Mounts only the 1 minimal layer needed during an active turn and removes it immediately after.

const pageAnimator = (() => {
  let activeTurn = null;
  let memCache = null; // { source, frontBlock, backBlock }

  function stripIds(el) {
    if (el.hasAttribute && el.hasAttribute('id')) el.removeAttribute('id');
    el.querySelectorAll?.('[id]').forEach((n) => n.removeAttribute('id'));
  }

  function invalidateCache() {
    memCache = null;
  }

  function getCachedBlock(mesEl, slot = 'front') {
    const srcBlock = mesEl?.querySelector('.mes_block');
    if (!srcBlock) return null;
    if (!memCache || memCache.source !== mesEl) {
      const c = srcBlock.cloneNode(true);
      c.querySelectorAll('script, iframe, video, audio, object, embed, .mes_reasoning_details, .mes_reasoning_header, .mes_reasoning_content').forEach((n) => n.remove());
      stripIds(c);
      c.scrollLeft = 0;
      memCache = { source: mesEl, frontBlock: c, backBlock: null };
    }
    if (slot === 'back') {
      if (!memCache.backBlock) memCache.backBlock = memCache.frontBlock.cloneNode(true);
      return memCache.backBlock;
    }
    return memCache.frontBlock;
  }

  function prewarm(_sheldEl, _headerEl, _footerEl, mesEl) {
    if (!mesEl) return;
    getCachedBlock(mesEl, 'front');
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
    const cBlock = getCachedBlock(mesEl, slot);
    if (cBlock) {
      const colStr = `${colW}px`;
      if (cBlock.style.getPropertyValue('--str-vp-w') !== colStr) cBlock.style.setProperty('--str-vp-w', colStr);
      cBlock.scrollLeft = 0;
      const cText = cBlock.querySelector('.mes_text');
      if (cText) {
        if (cText.style.getPropertyValue('--str-col-w') !== colStr) cText.style.setProperty('--str-col-w', colStr);
        if (exactScroll > 0) cText.style.setProperty('transform', `translate3d(${-Math.round(exactScroll)}px, 0, 0)`, 'important');
        else cText.style.removeProperty('transform');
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
      targetScrollLeft,
      visualMode,
      applyTarget,
      rollback,
      interactive,
      initialGrabY = 0.5,
      onDone,
    } = opts;

    if (activeTurn) finishImmediate();

    if (mode === 'none' || mode === 'scroll') {
      applyTarget();
      onDone?.();
      return null;
    }

    // === Theme Mode: TwT-grade native scrollLeft rAF slide + WAAPI #chat fade (NEVER transform giant .mes_text!) ===
    if (visualMode === 'theme') {
      const runFade = () => {
        applyTarget();
        if (typeof chatEl.animate !== 'function') {
          onDone?.();
          return;
        }
        let anim = null;
        const clean = () => {
          doc.body.classList.remove('str-turning');
          if (anim) { try { anim.cancel(); } catch {} anim = null; }
        };
        const cur = { layer: null, chatEl, rollback: null, onDone, cancel: clean };
        activeTurn = cur;
        doc.body.classList.add('str-turning');
        try {
          anim = chatEl.animate([{ opacity: 0.28 }, { opacity: 1 }], { duration: 185, easing: 'ease-out' });
          anim.onfinish = () => {
            anim = null;
            doc.body.classList.remove('str-turning');
            if (activeTurn === cur) activeTurn = null;
            onDone?.();
          };
          anim.oncancel = () => {
            anim = null;
            doc.body.classList.remove('str-turning');
          };
        } catch {
          clean();
          if (activeTurn === cur) activeTurn = null;
          onDone?.();
        }
      };

      const runCrossChapterSlide = () => {
        applyTarget();
        if (typeof chatEl.animate !== 'function') {
          onDone?.();
          return;
        }
        let anim = null;
        const clean = () => {
          doc.body.classList.remove('str-turning');
          if (anim) { try { anim.cancel(); } catch {} anim = null; }
        };
        const cur = { layer: null, chatEl, rollback: null, onDone, cancel: clean };
        activeTurn = cur;
        doc.body.classList.add('str-turning');
        try {
          anim = chatEl.animate(
            [
              { transform: `translate3d(${dir * 28}px, 0, 0)`, opacity: 0.72 },
              { transform: 'translate3d(0, 0, 0)', opacity: 1 },
            ],
            { duration: 185, easing: 'cubic-bezier(0.22, 1, 0.36, 1)' }
          );
          anim.onfinish = () => {
            anim = null;
            doc.body.classList.remove('str-turning');
            if (activeTurn === cur) activeTurn = null;
            onDone?.();
          };
          anim.oncancel = () => {
            anim = null;
            doc.body.classList.remove('str-turning');
          };
        } catch {
          clean();
          if (activeTurn === cur) activeTurn = null;
          onDone?.();
        }
      };

      // Same-chapter slide: 1:1 native scrollLeft pan + cubic ease-out rAF (matches original TwT read extension!)
      if (mode === 'slide' && sameChapter && Number.isFinite(targetScrollLeft)) {
        const animateScrollTo = (to, commit) => {
          const from = chatEl.scrollLeft;
          const dist = Math.abs(to - from);
          if (dist < 1.5 || beforeColW <= 0) {
            doc.body.classList.remove('str-turning');
            if (commit) applyTarget();
            else chatEl.scrollLeft = beforeScrollLeft;
            onDone?.();
            return;
          }
          const dur = Math.round(Math.max(110, Math.min(1, dist / beforeColW) * 210));
          const startTime = host.performance.now();
          let rafId = 0;
          const clean = () => {
            if (rafId) { host.cancelAnimationFrame(rafId); rafId = 0; }
            doc.body.classList.remove('str-turning');
            if (commit) applyTarget();
            else chatEl.scrollLeft = beforeScrollLeft;
          };
          const cur = { layer: null, chatEl, rollback: null, onDone, cancel: clean };
          activeTurn = cur;
          doc.body.classList.add('str-turning');
          const step = (now) => {
            if (activeTurn !== cur) return;
            const t = Math.min(1, (now - startTime) / dur);
            const ease = 1 - Math.pow(1 - t, 3);
            if (t >= 1) {
              rafId = 0;
              activeTurn = null;
              doc.body.classList.remove('str-turning');
              if (commit) applyTarget();
              else chatEl.scrollLeft = beforeScrollLeft;
              onDone?.();
              return;
            }
            chatEl.scrollLeft = from + (to - from) * ease;
            rafId = host.requestAnimationFrame(step);
          };
          rafId = host.requestAnimationFrame(step);
        };

        if (interactive) {
          doc.body.classList.add('str-turning');
          const cur = {
            layer: null,
            chatEl,
            rollback: () => { chatEl.scrollLeft = beforeScrollLeft; },
            onDone,
            cancel: () => { doc.body.classList.remove('str-turning'); },
            dragTo: (v) => {
              const c = Math.max(0, Math.min(1, v));
              chatEl.scrollLeft = beforeScrollLeft + dir * c * beforeColW;
            },
            finish: (_f, commit) => {
              if (activeTurn === cur) activeTurn = null;
              animateScrollTo(commit ? targetScrollLeft : beforeScrollLeft, commit);
            },
          };
          activeTurn = cur;
          return cur;
        }

        animateScrollTo(targetScrollLeft, true);
        return null;
      }

      // Fade mode or cross-chapter slide in Theme Mode
      if (interactive) {
        doc.body.classList.add('str-turning');
        const cur = {
          layer: null,
          chatEl,
          rollback: null,
          onDone,
          cancel: () => {
            doc.body.classList.remove('str-turning');
            chatEl.style.removeProperty('transform');
          },
          dragTo: (v) => {
            const c = Math.max(0, Math.min(1, v));
            chatEl.style.transform = `translate3d(${Math.round(-dir * c * 32)}px, 0, 0)`;
          },
          finish: (_f, commit) => {
            chatEl.style.removeProperty('transform');
            doc.body.classList.remove('str-turning');
            if (activeTurn === cur) activeTurn = null;
            if (!commit) { onDone?.(); return; }
            if (mode === 'fade') runFade();
            else runCrossChapterSlide();
          },
        };
        activeTurn = cur;
        return cur;
      }

      if (mode === 'fade') runFade();
      else runCrossChapterSlide();
      return null;
    }

    // === Pure Book Mode: Readest WebGL 3D curl (auto-falls back to 2D fold on complex cards) ===
    const w = sheldEl.clientWidth || host.innerWidth || 375;
    const h = sheldEl.clientHeight || host.innerHeight || 720;

    if (mode === 'curl') {
      const dpr = Math.max(1, Math.min(3, host.devicePixelRatio || 1));
      const cap0 = curlGL.capturePage(0, chatEl, beforeMes, headerEl, footerEl, w, h, dpr);
      const glObj = cap0 ? curlGL.ensureContext(sheldEl, w, h, dpr) : null;
      if (glObj && cap0) {
        curlGL.uploadTex(glObj, 0, cap0);
        const prefs = store.get();
        const wp = prefs.pureBgEnabled && prefs.pureBgId ? wallpaperDB.getById(prefs.pureBgId) : null;
        const rgb = curlGL.hexToRgb01(wp?.palette?.mid || prefs.purePaper);
        glObj.gl.uniform3f(glObj.uPaper, rgb[0], rgb[1], rgb[2]);

        applyTarget();

        let returning = false;
        let okGL = true;
        if (dir < 0) {
          const targetMes = readerEngine.getActiveMessage();
          const cap1 = curlGL.capturePage(1, chatEl, targetMes, headerEl, footerEl, w, h, dpr);
          if (cap1) {
            curlGL.uploadTex(glObj, 1, cap1);
            returning = true;
          } else {
            okGL = false;
          }
        }

        if (okGL) {
          doc.body.classList.add('str-turning');
          glObj.layer.style.display = 'block';
          let grabY = Math.max(0.15, Math.min(0.85, initialGrabY));
          let rafId = 0;
          const easeSoft = (t) => 1 - Math.pow(1 - t, 2.5);
          const easeTap = (t) => 0.45 * (0.5 - 0.5 * Math.cos(Math.PI * t)) + 0.55 * (1 - Math.pow(1 - t, 2.5));

          const paintGL = (val, gy = grabY) => {
            grabY = Math.max(0.15, Math.min(0.85, gy));
            curlGL.draw(glObj, Math.max(0, Math.min(1, val)), grabY, returning);
          };

          const cur = {
            layer: null,
            chatEl,
            rollback,
            onDone,
            cancel: () => {
              if (rafId) { host.cancelAnimationFrame(rafId); rafId = 0; }
              glObj.layer.style.display = 'none';
            },
            dragTo: paintGL,
            finish: null,
          };

          const cleanupGL = () => {
            cur.cancel();
            resetChatTransform(chatEl);
            if (activeTurn === cur) activeTurn = null;
            onDone?.();
          };

          activeTurn = cur;
          paintGL(0, grabY);

          if (interactive) {
            cur.finish = (from, commit, velocity = 0) => {
              const startVal = Math.max(0, Math.min(1, from));
              const endVal = commit ? 1 : 0;
              const span = endVal - startVal;
              if (Math.abs(span) < 0.002) {
                if (!commit) cur.rollback?.();
                cur.rollback = null;
                cleanupGL();
                return;
              }
              const trim = 1 - Math.min(0.24, Math.max(0, velocity - 0.35) * 0.12);
              const dur = Math.max(220, Math.round((200 + 260 * Math.abs(span)) * trim));
              let t0 = 0;
              const step = (now) => {
                if (!t0) t0 = now;
                const t = Math.min(1, (now - t0) / dur);
                paintGL(startVal + span * easeSoft(t), grabY);
                if (t < 1) rafId = host.requestAnimationFrame(step);
                else {
                  if (!commit) cur.rollback?.();
                  cur.rollback = null;
                  cleanupGL();
                }
              };
              rafId = host.requestAnimationFrame(step);
            };
          } else {
            const dur = 420;
            let t0 = 0;
            const step = (now) => {
              if (!t0) t0 = now;
              const t = Math.min(1, (now - t0) / dur);
              paintGL(easeTap(t), grabY);
              if (t < 1) rafId = host.requestAnimationFrame(step);
              else {
                cur.rollback = null;
                cleanupGL();
              }
            };
            rafId = host.requestAnimationFrame(step);
          }
          return cur;
        }
      }
    }

    // === Pure Book Mode: minimal 1-layer GPU snapshot, removed immediately on finish ===
    const layer = doc.createElement('div');
    layer.className = 'str-turn-layer';
    const leaf = doc.createElement('div');
    leaf.className = 'str-turn-leaf';
    leaf.appendChild(buildChatClone(headerEl, footerEl, beforeMes, beforeColW, beforeScrollLeft, 'front'));
    layer.appendChild(leaf);
    sheldEl.appendChild(layer);

    applyTarget();
    doc.body.classList.add('str-turning');

    const isVert = mode === 'vertical';
    const dist = isVert ? h : w;
    const mv = (px) => (isVert ? `translate3d(0,${Math.round(px)}px,0)` : `translate3d(${Math.round(px)}px,0,0)`);

    let paint;
    if (mode === 'curl') {
      const mask = doc.createElement('div');
      mask.className = 'str-curl-mask';
      leaf.before(mask);
      mask.appendChild(leaf);

      const flapOuter = doc.createElement('div');
      flapOuter.className = 'str-curl-flap-outer';
      const flapInner = doc.createElement('div');
      flapInner.className = 'str-curl-flap-inner';
      const backPaper = doc.createElement('div');
      backPaper.className = 'str-curl-back-paper';
      const backSheen = doc.createElement('div');
      backSheen.className = 'str-curl-back-sheen';
      flapInner.append(backPaper, backSheen);
      flapOuter.appendChild(flapInner);
      layer.appendChild(flapOuter);

      const fold = doc.createElement('div');
      fold.className = 'str-curl-fold';
      fold.innerHTML = '<div class="str-curl-back-shadow"></div><div class="str-curl-shadow"></div>';
      layer.appendChild(fold);
      const [backShadow, castShadow] = fold.children;

      paint = (val) => {
        const c = Math.max(0, Math.min(1, val));
        const x = Math.round(w * (dir > 0 ? 1 - c : c));
        const shift = dir > 0 ? x - w : x;
        mask.style.transform = `translate3d(${shift}px, 0, 0)`;
        leaf.style.transform = `translate3d(${-shift}px, 0, 0)`;
        const flapW = Math.min(x, w - x);
        const activeFold = c > 0.004 && c < 0.996 && flapW >= 2;
        flapOuter.style.visibility = activeFold ? 'visible' : 'hidden';
        fold.style.visibility = activeFold ? 'visible' : 'hidden';
        if (activeFold) {
          flapOuter.style.transform = `translate3d(${x - w}px, 0, 0)`;
          flapInner.style.transform = `translate3d(${w - flapW}px, 0, 0)`;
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
        leaf.classList.add('is-cover-shadow');
        paint = (val) => {
          leaf.style.transform = mv(-Math.max(0, Math.min(1, val)) * dist);
        };
      } else {
        layer.classList.add('is-under');
        chatEl.style.setProperty('z-index', '5', 'important');
        chatEl.style.setProperty('box-shadow', '6px 0 22px rgba(0,0,0,0.16)', 'important');
        paint = (val) => {
          chatEl.style.setProperty('transform', mv((Math.max(0, Math.min(1, val)) - 1) * dist), 'important');
        };
      }
    } else {
      layer.classList.add('is-under');
      chatEl.style.setProperty('z-index', '5', 'important');
      paint = (val) => {
        const shift = Math.round(dir * Math.max(0, Math.min(1, val)) * dist);
        leaf.style.transform = mv(-shift);
        chatEl.style.setProperty('transform', mv(dir * dist - shift), 'important');
      };
    }

    let rafId = 0;
    const easeSoft = (t) => 1 - Math.pow(1 - t, 2.5);

    const cur = {
      layer,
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
      layer.remove();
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
        const trim = 1 - Math.min(0.28, Math.max(0, velocity - 0.3) * 0.14);
        const minDur = mode === 'curl' ? 140 : 110;
        const rawDur = mode === 'curl' ? (140 + 160 * Math.abs(span)) : (110 + 130 * Math.abs(span));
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
      const dur = mode === 'curl' ? 240 : 185;
      let t0 = 0;
      const step = (now) => {
        if (!t0) t0 = now;
        const t = Math.min(1, (now - t0) / dur);
        paint(easeSoft(t));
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
    invalidateCache();
  });

  return { start, finishImmediate, cancel, isTurning, invalidateCache, prewarm };
})();
