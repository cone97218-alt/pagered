// Built-in themed confirmation modal (zero native alert/confirm/prompt)

const readerModals = (() => {
  let root = null;
  let resolveCurrent = null;

  function ensureRoot() {
    if (root && root.isConnected) return root;
    root = doc.createElement('div');
    root.id = MODAL_ROOT_ID;
    ['pointerdown', 'mousedown', 'touchstart', 'click'].forEach((evt) => {
      root.addEventListener(evt, (e) => {
        e.stopPropagation();
        if (evt === 'click' && e.target === root) close(false);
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
    if (fn) fn(Boolean(result));
  }

  function openConfirm({ title = '确认操作', message = '', confirmText = '确认', cancelText = '取消', danger = false } = {}) {
    const el = ensureRoot();
    el.setAttribute('data-str-ui-skin', store.get().visualMode === 'pure' ? 'pure' : 'theme');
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

  function isOpen() {
    return Boolean(root && root.classList.contains('is-open'));
  }

  onHost(doc, 'keydown', (e) => {
    if (e.key === 'Escape' && isOpen()) {
      e.preventDefault();
      e.stopPropagation();
      close(false);
    }
  });

  addCleanup(() => {
    if (resolveCurrent) {
      resolveCurrent(false);
      resolveCurrent = null;
    }
    root?.remove();
    root = null;
  });

  return { openConfirm, isOpen };
})();
