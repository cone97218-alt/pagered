// Built-in themed confirmation modal (zero native alert/confirm/prompt)

const readerModals = (() => {
  let root = null;
  let resolveCurrent = null;
  let cancelValue = false;

  function settlePending() {
    if (resolveCurrent) {
      const fn = resolveCurrent;
      const val = cancelValue;
      resolveCurrent = null;
      fn(val);
    }
  }

  function ensureRoot() {
    if (root && root.isConnected) return root;
    root = doc.createElement('div');
    root.id = MODAL_ROOT_ID;
    ['pointerdown', 'mousedown', 'touchstart', 'click'].forEach((evt) => {
      root.addEventListener(evt, (e) => {
        e.stopPropagation();
        if (evt === 'click' && e.target === root) close(cancelValue);
      });
    });
    doc.body.appendChild(root);
    return root;
  }

  function close(result) {
    if (!root) return;
    root.classList.remove('is-open');
    host.setTimeout(() => {
      if (root && !root.classList.contains('is-open')) {
        root.classList.remove('is-visible');
      }
    }, 180);
    const fn = resolveCurrent;
    resolveCurrent = null;
    if (fn) fn(result);
  }

  function resolvePanelSkin() {
    const p = store.get();
    if (p.panelSkin && p.panelSkin !== 'auto') return p.panelSkin;
    return p.visualMode === 'pure' ? 'pure' : 'theme';
  }

  function openConfirm({ title = '确认操作', message = '', confirmText = '确认', cancelText = '取消', danger = false } = {}) {
    settlePending();
    cancelValue = false;
    const el = ensureRoot();
    el.setAttribute('data-str-ui-skin', resolvePanelSkin());
    el.innerHTML = `
      <div class="str-modal-card" role="dialog" aria-modal="true">
        <div class="str-modal-title">${escapeHtml(title)}</div>
        <div class="str-modal-msg">${escapeHtml(message)}</div>
        <div class="str-modal-actions">
          <button type="button" class="str-modal-btn" data-act="cancel">${escapeHtml(cancelText)}</button>
          <button type="button" class="str-modal-btn ${danger ? 'is-danger' : 'is-primary'}" data-act="ok">${escapeHtml(confirmText)}</button>
        </div>
      </div>
    `;
    el.querySelector('[data-act="cancel"]')?.addEventListener('click', () => close(false));
    el.querySelector('[data-act="ok"]')?.addEventListener('click', () => close(true));

    el.classList.add('is-visible');
    void el.offsetWidth;
    el.classList.add('is-open');

    return new Promise((resolve) => {
      resolveCurrent = resolve;
    });
  }

  function openFontImport() {
    settlePending();
    cancelValue = null;
    const el = ensureRoot();
    el.setAttribute('data-str-ui-skin', resolvePanelSkin());
    el.innerHTML = `
      <div class="str-modal-card" role="dialog" aria-modal="true">
        <div class="str-modal-title">导入网络字体</div>
        <div class="str-field-stack">
          <textarea class="str-textarea" data-fi-code placeholder="粘贴字体链接或 CSS 代码"></textarea>
          <input type="text" class="str-text-input" data-fi-name placeholder="显示名称">
          <input type="text" class="str-text-input" data-fi-fam placeholder="字体族名">
        </div>
        <div class="str-modal-actions">
          <button type="button" class="str-modal-btn" data-act="cancel">取消</button>
          <button type="button" class="str-modal-btn is-primary" data-act="ok">导入</button>
        </div>
      </div>
    `;
    const codeInp = el.querySelector('[data-fi-code]');
    const nameInp = el.querySelector('[data-fi-name]');
    const famInp = el.querySelector('[data-fi-fam]');
    codeInp?.addEventListener('input', () => {
      const parsed = fontManager.parseFontSnippet(codeInp.value);
      if (parsed.family) {
        if (!famInp.value) famInp.value = parsed.family;
        if (!nameInp.value) nameInp.value = parsed.family;
      }
    });
    el.querySelector('[data-act="cancel"]')?.addEventListener('click', () => close(null));
    el.querySelector('[data-act="ok"]')?.addEventListener('click', () => {
      const raw = codeInp.value.trim();
      if (!raw) {
        notify('warning', '请粘贴字体链接或代码');
        return;
      }
      close({ raw, name: nameInp.value.trim(), family: famInp.value.trim() });
    });

    el.classList.add('is-visible');
    void el.offsetWidth;
    el.classList.add('is-open');

    return new Promise((resolve) => {
      resolveCurrent = resolve;
    });
  }

  function isOpen() {
    return Boolean(root && root.classList.contains('is-open'));
  }

  onHost(doc, 'keydown', (e) => {
    if (e.key === 'Escape' && isOpen()) {
      e.preventDefault();
      e.stopPropagation();
      close(cancelValue);
    }
  });

  addCleanup(() => {
    settlePending();
    root?.remove();
    root = null;
  });

  return { openConfirm, openFontImport, isOpen };
})();
