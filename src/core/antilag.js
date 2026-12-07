// Lightweight performance guard: iframe hibernation, blur cleanup, and lazy rendering

const antilag = (() => {
  let sweepTimer = null;
  let lazyWakeObs = null;

  function buildAntiLagCss(prefs) {
    let css = '';
    if (prefs.cleanBlur) {
      css += `
body.str-reading #chat,
body.str-reading #chat .mes[data-str-active="1"],
body.str-reading #chat .mes[data-str-active="1"] .mes_block,
body.str-reading #chat .mes[data-str-active="1"] .mes_text {
  backdrop-filter: none !important;
  -webkit-backdrop-filter: none !important;
}
body.str-reading.str-turning #chat .mes_text *,
body.str-reading.str-turning .str-turn-layer .mes_text * {
  animation-play-state: paused !important;
  transition: none !important;
  backdrop-filter: none !important;
  -webkit-backdrop-filter: none !important;
  filter: none !important;
}
`;
    }
    if (prefs.lazyRender) {
      css += `
body:not(.str-reading) #chat > .mes {
  content-visibility: auto;
  contain-intrinsic-size: auto 260px;
}
body:not(.str-reading) #chat > .mes:nth-last-child(-n+5) {
  content-visibility: visible !important;
}
`;
    }
    return css;
  }

  function apply() {
    const prefs = store.get();
    trackStyle(STYLE_ANTILAG_ID, buildAntiLagCss(prefs));
    if (!prefs.hibernateIframes) {
      wakeAll();
    }
  }

  function hibernateIframe(ifr) {
    if (!ifr || ifr.dataset.strHib === '1') return;
    const hasDoc = ifr.hasAttribute('srcdoc') && ifr.getAttribute('srcdoc') !== '';
    const rawSrc = ifr.getAttribute('src') || '';
    const hasSrc = Boolean(rawSrc && rawSrc !== 'about:blank' && /^(https?:|\/|data:)/i.test(rawSrc));
    if (!hasDoc && !hasSrc) return;
    if (hasDoc) {
      ifr.dataset.strSrcdoc = ifr.getAttribute('srcdoc');
      ifr.removeAttribute('srcdoc');
    }
    if (hasSrc) {
      ifr.dataset.strSrc = rawSrc;
    }
    ifr.dataset.strHib = '1';
    ifr.setAttribute('src', 'about:blank');
  }

  function wakeIframe(ifr) {
    if (!ifr || ifr.dataset.strHib !== '1') return;
    delete ifr.dataset.strHib;
    if (ifr.dataset.strSrcdoc !== undefined) {
      ifr.setAttribute('srcdoc', ifr.dataset.strSrcdoc);
      delete ifr.dataset.strSrcdoc;
    }
    if (ifr.dataset.strSrc !== undefined) {
      ifr.setAttribute('src', ifr.dataset.strSrc);
      delete ifr.dataset.strSrc;
    } else {
      ifr.removeAttribute('src');
    }
  }

  function wakeMessage(mes) {
    if (!mes) return;
    mes.querySelectorAll('iframe[data-str-hib="1"]').forEach(wakeIframe);
  }

  function stopLazyWake() {
    if (lazyWakeObs) {
      try { lazyWakeObs.disconnect(); } catch {}
      lazyWakeObs = null;
    }
  }

  function wakeAll() {
    stopLazyWake();
    const chat = doc.getElementById('chat');
    if (!chat) return;
    chat.querySelectorAll('iframe[data-str-hib="1"]').forEach(wakeIframe);
  }

  function wakeRecentAndLazyOld() {
    stopLazyWake();
    const chat = doc.getElementById('chat');
    if (!chat) return;
    const list = Array.from(chat.querySelectorAll(':scope > .mes[mesid]'));
    const recentStart = Math.max(0, list.length - 4);
    const older = [];
    for (let i = 0; i < list.length; i++) {
      if (i >= recentStart) {
        wakeMessage(list[i]);
      } else if (list[i].querySelector('iframe[data-str-hib="1"]')) {
        older.push(list[i]);
      }
    }
    if (!older.length) return;
    if (typeof host.IntersectionObserver === 'function') {
      lazyWakeObs = new host.IntersectionObserver((entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          wakeMessage(entry.target);
          lazyWakeObs?.unobserve(entry.target);
        }
      }, { root: chat, rootMargin: '400px 0px' });
      older.forEach((m) => lazyWakeObs.observe(m));
    } else {
      older.forEach(wakeMessage);
    }
  }

  function sweepNow() {
    sweepTimer = null;
    if (lifecycle.disposed || !store.get().hibernateIframes) return;
    if (pageAnimator.isTurning()) {
      scheduleSweep(600);
      return;
    }
    const chat = doc.getElementById('chat');
    if (!chat || !doc.body.classList.contains('str-reading')) return;
    const active = readerEngine.getActiveMessage();
    const list = chat.querySelectorAll(':scope > .mes[mesid]');
    for (let i = 0; i < list.length; i++) {
      const mes = list[i];
      const keep = mes === active;
      const ifrs = mes.querySelectorAll('iframe');
      for (let j = 0; j < ifrs.length; j++) {
        if (keep) wakeIframe(ifrs[j]);
        else hibernateIframe(ifrs[j]);
      }
      if (!keep) {
        mes.querySelectorAll('video, audio').forEach((media) => {
          try { if (!media.paused) media.pause(); } catch {}
        });
      }
    }
  }

  function scheduleSweep(delay = 600) {
    if (lifecycle.disposed || !store.get().hibernateIframes) return;
    if (sweepTimer) host.clearTimeout(sweepTimer);
    sweepTimer = host.setTimeout(sweepNow, delay);
  }

  addCleanup(() => {
    if (sweepTimer) { host.clearTimeout(sweepTimer); sweepTimer = null; }
    wakeAll();
  });

  return { apply, wakeMessage, wakeAll, wakeRecentAndLazyOld, scheduleSweep };
})();
