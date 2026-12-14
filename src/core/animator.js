// Ultra-light Zero-VRAM-Idle GPU Page-Turn Animator
// Keeps ONLY a detached JS memory clone of .mes_block (0 GPU VRAM when idle!).
// Mounts only the 1 minimal layer needed during an active turn and removes it immediately after.

const pageAnimator = (() => {
  let activeTurn = null;
  let memCache = null; // { source, front, back, under }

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
      memCache = { source: mesEl, front: c, back: null, under: null };
    }
    if (slot === 'back') {
      if (!memCache.back) memCache.back = memCache.front.cloneNode(true);
      return memCache.back;
    }
    if (slot === 'under') {
      if (!memCache.under) memCache.under = memCache.front.cloneNode(true);
      return memCache.under;
    }
    return memCache.front;
  }

  function prewarm(mesEl) {
    if (!mesEl) return;
    getCachedBlock(mesEl, 'front');
    getCachedBlock(mesEl, 'back');
    getCachedBlock(mesEl, 'under');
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

  function createDomSimTurn(frontWrap, backWrap, backMirror, underWrap, w, h, dir) {
    const corners = [[0, 0], [w, 0], [w, h], [0, h]];
    const fmtPoly = (pts) => `polygon(${pts.map(([x, y]) => `${x.toFixed(1)}px ${y.toFixed(1)}px`).join(',')})`;
    let smoothGrabY = null;

    return (progress, grabY = 0.5) => {
      const p = Math.max(0, Math.min(1, progress));
      if (smoothGrabY === null) smoothGrabY = grabY;
      else smoothGrabY += (grabY - smoothGrabY) * 0.62;

      if (dir > 0) {
        if (p <= 0.001) {
          frontWrap.style.visibility = 'visible';
          frontWrap.style.clipPath = 'none';
          backWrap.style.visibility = 'hidden';
          return;
        }
        if (p >= 0.999) {
          frontWrap.style.visibility = 'hidden';
          backWrap.style.visibility = 'hidden';
          return;
        }
      } else {
        if (p <= 0.001) {
          frontWrap.style.visibility = 'hidden';
          backWrap.style.visibility = 'hidden';
          if (underWrap) underWrap.style.visibility = 'visible';
          return;
        }
        if (p >= 0.999) {
          frontWrap.style.visibility = 'visible';
          frontWrap.style.clipPath = 'none';
          backWrap.style.visibility = 'hidden';
          if (underWrap) underWrap.style.visibility = 'hidden';
          return;
        }
      }

      const effP = dir > 0 ? p : (1 - p);
      const rawSlope = (0.28 - 1.35 * (smoothGrabY - 0.5)) * (1 - effP);
      const slope = Math.max(-0.52, Math.min(0.52, rawSlope));
      const norm = Math.hypot(1, slope);
      const nx = 1 / norm;
      const ny = slope / norm;

      let minProj = Infinity;
      let maxProj = -Infinity;
      for (let i = 0; i < 4; i++) {
        const pr = corners[i][0] * nx + (corners[i][1] - h / 2) * ny;
        if (pr < minProj) minProj = pr;
        if (pr > maxProj) maxProj = pr;
      }
      const fy = smoothGrabY * h;
      const dStart = w * nx + (fy - h / 2) * ny;
      const dEnd = minProj - 4;
      const dFinger = dStart + effP * (dEnd - dStart);
      const leadT = Math.min(1, effP / 0.08);
      const leadK = leadT * leadT * (3 - 2 * leadT);
      const d = maxProj + (dFinger - maxProj) * leadK;
      const dist = (pt) => pt[0] * nx + (pt[1] - h / 2) * ny - d;

      const clipHalf = (poly, keepNeg) => {
        const res = [];
        for (let i = 0; i < poly.length; i++) {
          const a = poly[i];
          const b = poly[(i + 1) % poly.length];
          const da = dist(a);
          const db = dist(b);
          const inA = keepNeg ? da <= 0 : da >= 0;
          const inB = keepNeg ? db <= 0 : db >= 0;
          if (inA) res.push(a);
          if (inA !== inB) {
            const t = da / (da - db);
            res.push([a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t]);
          }
        }
        return res;
      };

      const turnedPts = clipHalf(corners, false);
      const backPts = turnedPts.map((pt) => {
        const s = dist(pt);
        return [pt[0] - 2 * s * nx, pt[1] - 2 * s * ny];
      });
      let maxSpan = 0;
      for (let i = 0; i < turnedPts.length; i++) {
        const s = dist(turnedPts[i]);
        if (s > maxSpan) maxSpan = s;
      }
      // 正面页严格收敛在折轴内侧（有背面页覆盖时内缩 0.5px），消除折轴亮边与透明竖条
      const frontInset = (backPts.length >= 3 && maxSpan >= 1.5) ? 0.5 : 0;
      const frontPts = frontInset > 0 ? (() => {
        const res = [];
        for (let i = 0; i < corners.length; i++) {
          const a = corners[i];
          const b = corners[(i + 1) % corners.length];
          const da = dist(a) + frontInset;
          const db = dist(b) + frontInset;
          const inA = da <= 0;
          const inB = db <= 0;
          if (inA) res.push(a);
          if (inA !== inB) {
            const t = da / (da - db);
            res.push([a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t]);
          }
        }
        return res;
      })() : clipHalf(corners, true);

      if (frontPts.length >= 3) {
        frontWrap.style.visibility = 'visible';
        frontWrap.style.clipPath = fmtPoly(frontPts);
      } else {
        frontWrap.style.visibility = 'hidden';
      }

      if (backPts.length >= 3) {
        backWrap.style.visibility = 'visible';
        backWrap.style.clipPath = fmtPoly(backPts);
        const m0 = 1 - 2 * nx * nx;
        const m1 = -2 * nx * ny;
        const m4 = 1 - 2 * ny * ny;
        const k = 2 * (d + (h / 2) * ny);
        const tx = nx * k;
        const ty = ny * k;
        backMirror.style.transform = `matrix(${m0.toFixed(5)},${m1.toFixed(5)},${m1.toFixed(5)},${m4.toFixed(5)},${tx.toFixed(2)},${ty.toFixed(2)})`;
      } else {
        backWrap.style.visibility = 'hidden';
      }
      if (underWrap) underWrap.style.visibility = 'visible';
    };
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

    // === Theme Mode: native scrollLeft rAF slide + WAAPI #chat fade (NEVER transform giant .mes_text!) ===
    if (visualMode === 'theme') {
      const runChatWaapi = (keyframes, options) => {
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
          anim = chatEl.animate(keyframes, options);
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

      const runFade = () => runChatWaapi(
        [{ opacity: 0.28 }, { opacity: 1 }],
        { duration: 185, easing: 'ease-out' }
      );
      const runCrossChapterSlide = () => runChatWaapi(
        [
          { transform: `translate3d(${dir * 28}px, 0, 0)`, opacity: 0.72 },
          { transform: 'translate3d(0, 0, 0)', opacity: 1 },
        ],
        { duration: 185, easing: 'cubic-bezier(0.22, 1, 0.36, 1)' }
      );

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

    // === Pure Book Mode: Pure DOM zero-redraw simulation / GPU cover & slide ===
    const w = sheldEl.clientWidth || host.innerWidth || 375;
    const h = sheldEl.clientHeight || host.innerHeight || 720;

    const layer = doc.createElement('div');
    layer.className = 'str-turn-layer';

    const isVert = mode === 'vertical';
    const dist = isVert ? h : w;
    const mv = (px) => (isVert ? `translate3d(0,${Math.round(px)}px,0)` : `translate3d(${Math.round(px)}px,0,0)`);

    let leaf = null;
    let paint;
    let grabY = Math.max(0.15, Math.min(0.85, initialGrabY));

    if (mode === 'curl') {
      let simUnderWrap = null;
      let frontMes = beforeMes;
      let frontColW = beforeColW;
      let frontScroll = beforeScrollLeft;

      if (dir < 0) {
        simUnderWrap = doc.createElement('div');
        simUnderWrap.className = 'str-turn-leaf str-sim-under';
        simUnderWrap.appendChild(buildChatClone(headerEl, footerEl, beforeMes, beforeColW, beforeScrollLeft, 'under'));
        layer.appendChild(simUnderWrap);
        sheldEl.appendChild(layer);

        applyTarget();

        const newMes = readerEngine.getActiveMessage() || beforeMes;
        const newMb = newMes?.querySelector('.mes_block');
        frontMes = newMes;
        frontColW = Math.floor(newMes?.getBoundingClientRect().width || newMb?.clientWidth || beforeColW);
        frontScroll = Math.round(newMb?.scrollLeft || 0);
      } else {
        sheldEl.appendChild(layer);
        applyTarget();
      }

      const frontLeaf = doc.createElement('div');
      frontLeaf.className = 'str-turn-leaf str-sim-front';
      frontLeaf.appendChild(buildChatClone(headerEl, footerEl, frontMes, frontColW, frontScroll, 'front'));

      const backWrap = doc.createElement('div');
      backWrap.className = 'str-sim-back';
      const backBg = doc.createElement('div');
      backBg.className = 'str-sim-back-bg';
      const backMirror = doc.createElement('div');
      backMirror.className = 'str-sim-back-mirror';
      backMirror.appendChild(buildChatClone(headerEl, footerEl, frontMes, frontColW, frontScroll, 'back'));
      backWrap.append(backBg, backMirror);
      layer.append(frontLeaf, backWrap);

      const simRender = createDomSimTurn(frontLeaf, backWrap, backMirror, simUnderWrap, w, h, dir);
      paint = (val, gy = grabY) => {
        grabY = Math.max(0.15, Math.min(0.85, gy));
        simRender(val, grabY);
      };
    } else {
      leaf = doc.createElement('div');
      leaf.className = 'str-turn-leaf';
      leaf.appendChild(buildChatClone(headerEl, footerEl, beforeMes, beforeColW, beforeScrollLeft, 'front'));
      layer.appendChild(leaf);
      sheldEl.appendChild(layer);

      applyTarget();
      if (mode === 'slide' || mode === 'vertical' || (mode === 'cover' && dir < 0)) {
        doc.body.classList.add('str-turning');
      }

      if (mode === 'cover') {
        if (dir > 0) {
          const edgeShadow = doc.createElement('div');
          edgeShadow.className = 'str-slide-shadow is-right';
          edgeShadow.style.opacity = '0';
          leaf.appendChild(edgeShadow);
          paint = (val) => {
            const p = Math.max(0, Math.min(1, val));
            const shift = (-p * w).toFixed(2);
            leaf.style.transform = `translate3d(${shift}px, 0, 0)`;
            edgeShadow.style.opacity = Math.min(1, p * 8, (1 - p) * 6).toFixed(3);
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
    }

    let rafId = 0;
    let lastPaintedVal = 0;
    const paintTracked = (val, gy = grabY) => {
      lastPaintedVal = Math.max(0, Math.min(1, val));
      paint(lastPaintedVal, gy);
    };

    const easeOutCubic = (t) => 1 - Math.pow(1 - t, 3);
    const easeOutQuart = (t) => 1 - Math.pow(1 - t, 4);
    const easeSoft = (t) => 1 - Math.pow(1 - t, 2.5);
    const easeSoftTap = (t) => 0.45 * (0.5 - 0.5 * Math.cos(Math.PI * t)) + 0.55 * (1 - Math.pow(1 - t, 2.5));

    const cur = {
      layer,
      chatEl,
      rollback,
      onDone,
      cancel: () => { if (rafId) { host.cancelAnimationFrame(rafId); rafId = 0; } },
      dragTo: (v, gy = grabY) => paintTracked(v, gy),
      finish: null,
    };

    const cleanup = () => {
      cur.cancel();
      resetChatTransform(chatEl);
      if (activeTurn === cur) activeTurn = null;
      if (!sameChapter && layer.isConnected) {
        host.requestAnimationFrame(() => {
          layer.remove();
          onDone?.();
        });
      } else {
        layer.remove();
        onDone?.();
      }
    };

    activeTurn = cur;
    paintTracked(0, grabY);

    if (interactive) {
      cur.finish = (from, commit, velocity = 0, quickFlick = false) => {
        const startVal = quickFlick && lastPaintedVal < 0.12 ? lastPaintedVal : Math.max(0, Math.min(1, from));
        const endVal = commit ? 1 : 0;
        const span = endVal - startVal;
        if (Math.abs(span) < 0.002) {
          if (!commit) cur.rollback?.();
          cur.rollback = null;
          cleanup();
          return;
        }
        const absSpan = Math.abs(span);
        const isFlatSlide = mode === 'cover' || mode === 'slide';
        let dur;
        let easeFn;
        if (isFlatSlide) {
          if (commit) {
            const boost = Math.min(1.8, Math.max(0, velocity - 0.12) * 1.25);
            dur = Math.max(120, Math.min(320, Math.round((100 + 220 * absSpan) / (1 + boost * 0.7))));
            const vNorm = Math.max(0, velocity) / Math.max(200, w);
            const m0 = Math.max(1.6, Math.min(2.85, (vNorm * dur) / Math.max(0.05, absSpan)));
            const k = 2 - m0;
            easeFn = (t) => 1 - (1 - t) * (1 - t) * (1 + k * t);
          } else {
            dur = Math.max(120, Math.round(110 + 180 * absSpan));
            easeFn = easeOutCubic;
          }
        } else if (mode === 'curl') {
          if (commit) {
            const boost = Math.min(1.6, Math.max(0, velocity - 0.15) * 1.15);
            dur = Math.max(150, Math.min(420, Math.round((130 + 320 * absSpan) / (1 + boost * 0.65))));
            const vNorm = Math.max(0, velocity) / Math.max(180, w * 0.72);
            const m0 = Math.max(1.5, Math.min(2.75, (vNorm * dur) / Math.max(0.05, absSpan)));
            const k = 2 - m0;
            easeFn = (t) => 1 - (1 - t) * (1 - t) * (1 + k * t);
          } else {
            dur = Math.max(140, Math.round(140 + 210 * absSpan));
            easeFn = easeOutCubic;
          }
        } else {
          const trim = 1 - Math.min(0.24, Math.max(0, velocity - 0.35) * 0.12);
          dur = Math.max(150, Math.round((140 + 180 * absSpan) * trim));
          easeFn = easeSoft;
        }
        let t0 = 0;
        const step = (now) => {
          if (!t0) t0 = now;
          const t = Math.min(1, (now - t0) / dur);
          paintTracked(startVal + span * easeFn(t), grabY);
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
      const isFlatSlide = mode === 'cover' || mode === 'slide';
      const dur = mode === 'curl' ? 380 : isFlatSlide ? 260 : 240;
      const tapEase = isFlatSlide ? easeOutQuart : (mode === 'curl' ? easeSoftTap : easeSoft);
      let t0 = 0;
      const step = (now) => {
        if (!t0) t0 = now;
        const t = Math.min(1, (now - t0) / dur);
        paintTracked(tapEase(t), grabY);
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
