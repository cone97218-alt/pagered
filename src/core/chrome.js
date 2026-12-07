// Reader Chrome: Pure Mode header/footer and Theme Mode page badge

const readerChrome = (() => {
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

  function ensure() {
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
      scrollPrevBtn.addEventListener('click', (e) => { e.stopPropagation(); readerEngine.turn(-1); });
      scrollNextBtn.addEventListener('click', (e) => { e.stopPropagation(); readerEngine.turn(1); });
      scrollNavEl.append(scrollPrevBtn, scrollNextBtn);
      footRightEl = doc.createElement('span');
      footerEl.append(footLeftEl, scrollNavEl, footRightEl);
      footerEl.addEventListener('click', (e) => {
        if (e.target.closest('button')) return;
        e.stopPropagation();
        fullscreenShell.toggleBotBar();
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

  function mount(chatEl, isPure) {
    if (!chatEl) return;
    ensure();
    if (isPure) {
      if (chatEl.firstElementChild !== headerEl) chatEl.prepend(headerEl);
      if (!chatEl.contains(footerEl)) chatEl.appendChild(footerEl);
      if (badgeEl.isConnected) badgeEl.remove();
    } else {
      if (headerEl.isConnected) headerEl.remove();
      if (footerEl.isConnected) footerEl.remove();
      if (!doc.body.contains(badgeEl)) doc.body.appendChild(badgeEl);
    }
  }

  function unmount() {
    headerEl?.remove();
    footerEl?.remove();
    badgeEl?.remove();
  }

  function setQuickPageText(txt) {
    if (footRightEl && footRightEl.textContent !== txt) {
      footRightEl.textContent = txt;
    }
  }

  function update({ activeMes, isScroll, page, totalPages, words, scrollPct, canPrevChap, canNextChap, badgeStyle }) {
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

    const leftTxt = words ? `${words.toLocaleString()} 字` : '';
    if (footLeftEl && footLeftEl.textContent !== leftTxt) footLeftEl.textContent = leftTxt;

    let rightTxt = '';
    if (isScroll) {
      rightTxt = `${scrollPct}%`;
      if (scrollPrevBtn) scrollPrevBtn.disabled = !canPrevChap;
      if (scrollNextBtn) scrollNextBtn.disabled = !canNextChap;
    } else {
      rightTxt = `${page + 1} / ${totalPages}`;
    }

    if (footRightEl && footRightEl.textContent !== rightTxt) footRightEl.textContent = rightTxt;
    if (badgeEl) {
      const bStyle = badgeStyle || 'pill';
      if (badgeEl.getAttribute('data-badge-style') !== bStyle) {
        badgeEl.setAttribute('data-badge-style', bStyle);
      }
      const badgeTxt = bStyle === 'minimal' ? rightTxt : `${mesId} · ${rightTxt}`;
      if (badgeEl.textContent !== badgeTxt) badgeEl.textContent = badgeTxt;
      const pct = isScroll ? rightTxt : `${Math.round(((page + 1) / Math.max(1, totalPages)) * 100)}%`;
      badgeEl.style.setProperty('--str-progress', pct);
    }
  }

  function getElements() {
    return { headerEl, footerEl, badgeEl };
  }

  function isChromeNode(node) {
    if (!node) return false;
    return Boolean(headerEl?.contains(node) || footerEl?.contains(node) || badgeEl?.contains(node));
  }

  addCleanup(unmount);

  return { mount, unmount, update, setQuickPageText, getElements, isChromeNode };
})();
