// Mobile-first compact settings sheet (in-place updates, zero reflow, 2-4 char labels)

const readerPanel = (() => {
  let root = null;
  let activeTab = 'read';
  let bgBusy = false;

  const SEG_BINDINGS = [
    ['vmode', 'visualMode'],
    ['tcmode', 'toolCallMode'],
    ['align', 'pureAlign'],
    ['talign', 'themeAlign'],
    ['pweight', 'pureFontWeight'],
    ['tweight', 'themeFontWeight'],
    ['bstyle', 'themeBadgeStyle'],
    ['ctap', 'centerTapAction'],
    ['taplayout', 'tapFlipLayout'],
    ['pskin', 'panelSkin'],
  ];

  function buildMarkup() {
    return `
      <div class="str-sheet" role="dialog" aria-modal="true">
        <div class="str-handle"></div>
        <div class="str-head">
          <span class="str-title">翻页阅读</span>
          <div class="str-head-right">
            <button type="button" class="str-pill-toggle" data-act="toggle-enabled"></button>
            <button type="button" class="str-icon-btn" data-act="open-input" title="输入框" style="display:none;"><i class="fa-solid fa-keyboard"></i></button>
            <button type="button" class="str-icon-btn" data-act="open-catalog" title="章节目录" style="display:none;"><i class="fa-solid fa-list"></i></button>
            <button type="button" class="str-icon-btn" data-act="reload" title="检查更新"><i class="fa-solid fa-rotate"></i></button>
            <button type="button" class="str-icon-btn" data-act="close" title="关闭"><i class="fa-solid fa-xmark"></i></button>
          </div>
        </div>
        <div class="str-tabs">
          <button type="button" class="str-tab is-active" data-tab="read">阅读</button>
          <button type="button" class="str-tab" data-tab="typo">排版</button>
          <button type="button" class="str-tab" data-tab="page">书页</button>
          <button type="button" class="str-tab" data-tab="perf">性能</button>
        </div>
        <div class="str-body">
          <!-- Tab 1: 阅读 -->
          <div class="str-pane is-active" data-pane="read">
            <div>
              <div class="str-sec-label">视觉模式</div>
              <div class="str-seg str-seg-2">
                <button type="button" class="str-seg-btn" data-vmode="theme">保留美化</button>
                <button type="button" class="str-seg-btn" data-vmode="pure">纯净书页</button>
              </div>
            </div>
            <div>
              <div class="str-sec-label">翻页动效</div>
              <div class="str-seg str-seg-2" data-flip-group="theme">
                ${THEME_FLIP_MODES.map((m) => `<button type="button" class="str-seg-btn" data-flip="${m.id}">${m.label}</button>`).join('')}
              </div>
              <div class="str-seg str-seg-3" data-flip-group="pure" style="display:none;">
                ${PURE_FLIP_MODES.map((m) => `<button type="button" class="str-seg-btn" data-flip="${m.id}">${m.label}</button>`).join('')}
              </div>
            </div>
            <div class="str-card">
              <label class="str-row"><span>滑动翻页</span><input type="checkbox" class="str-switch" data-mode-bool="swipe"></label>
              <label class="str-row"><span>点击翻页</span><input type="checkbox" class="str-switch" data-mode-bool="tap"></label>
              <div class="str-row" data-tap-layout-row>
                <span>点击方向</span>
                <div class="str-inline-seg">
                  ${TAP_FLIP_LAYOUTS.map((l) => `<button type="button" data-taplayout="${l.id}">${l.label}</button>`).join('')}
                </div>
              </div>
              <label class="str-row"><span>记住进度</span><input type="checkbox" class="str-switch" data-bool="autoRestorePos"></label>
              <label class="str-row"><span>跟随新楼</span><input type="checkbox" class="str-switch" data-bool="autoFollowNew"></label>
              <label class="str-row"><span>显示隐藏楼层</span><input type="checkbox" class="str-switch" data-bool="showHiddenFloors"></label>
              <label class="str-row"><span>生成状态图标</span><input type="checkbox" class="str-switch" data-bool="showGenStatus"></label>
              <label class="str-row"><span>重入次数显示</span><input type="checkbox" class="str-switch" data-bool="showRetryStatus"></label>
              <div class="str-row">
                <span>中区点按</span>
                <div class="str-inline-seg str-inline-seg-wrap">
                  ${CENTER_TAP_ACTIONS.map((a) => `<button type="button" data-ctap="${a.id}">${a.label}</button>`).join('')}
                </div>
              </div>
              <label class="str-row" data-swipe-bars-row><span>上下划栏</span><input type="checkbox" class="str-switch" data-bool="swipeBarsEnabled"></label>
              <label class="str-row" data-theme-only><span>隐藏顶栏</span><input type="checkbox" class="str-switch" data-bool="themeHideTop"></label>
              <label class="str-row" data-theme-only><span>隐藏底栏</span><input type="checkbox" class="str-switch" data-bool="themeHideBot"></label>
              <label class="str-row" data-clean-decor-row><span>去顶装饰</span><input type="checkbox" class="str-switch" data-mode-bool="cleanDecor"></label>
              <label class="str-row" data-theme-only><span>页码角标</span><input type="checkbox" class="str-switch" data-bool="themeShowBadge"></label>
              <div class="str-row" data-badge-style-row>
                <span>角标样式</span>
                <div class="str-inline-seg">
                  ${BADGE_STYLES.map((b) => `<button type="button" data-bstyle="${b.id}">${b.label}</button>`).join('')}
                </div>
              </div>
              <label class="str-row" data-pure-only><span>显示页眉</span><input type="checkbox" class="str-switch" data-bool="pureShowHeader"></label>
              <label class="str-row" data-pure-only><span>显示页脚</span><input type="checkbox" class="str-switch" data-bool="pureShowFooter"></label>
            </div>
          </div>

          <!-- Tab 2A: 排版（保留美化模式专属独立排版与避刘海留白） -->
          <div class="str-pane" data-pane="typo">
            <div class="str-card">
              <div class="str-sec-label" style="margin:0;">正文字体</div>
              <div class="str-font-bar">
                <button type="button" class="str-font-trigger" data-font-trigger="theme">
                  <span class="str-font-trigger-name" data-font-name="theme">系统默认</span>
                  <span class="str-font-trigger-right">
                    <span class="str-font-cat-tag" data-font-cat="theme">默认</span>
                    <i class="fa-solid fa-chevron-right"></i>
                  </span>
                </button>
                <button type="button" class="str-mini-btn" data-act="font-file" title="本地字体"><i class="fa-solid fa-file-import"></i></button>
                <button type="button" class="str-mini-btn" data-act="font-url" title="网络字体"><i class="fa-solid fa-code"></i></button>
              </div>
            </div>
            <div class="str-card">
              <div class="str-row"><span>顶部留白</span><div class="str-stepper"><button type="button" data-step="themePadTop" data-d="-4"><i class="fa-solid fa-minus"></i></button><span data-val="themePadTop"></span><button type="button" data-step="themePadTop" data-d="4"><i class="fa-solid fa-plus"></i></button></div></div>
              <div class="str-row"><span>底部留白</span><div class="str-stepper"><button type="button" data-step="themePadBottom" data-d="-4"><i class="fa-solid fa-minus"></i></button><span data-val="themePadBottom"></span><button type="button" data-step="themePadBottom" data-d="4"><i class="fa-solid fa-plus"></i></button></div></div>
              <div class="str-row"><span>左边距</span><div class="str-stepper"><button type="button" data-step="themePadLeft" data-d="-2"><i class="fa-solid fa-minus"></i></button><span data-val="themePadLeft"></span><button type="button" data-step="themePadLeft" data-d="2"><i class="fa-solid fa-plus"></i></button></div></div>
              <div class="str-row"><span>右边距</span><div class="str-stepper"><button type="button" data-step="themePadRight" data-d="-2"><i class="fa-solid fa-minus"></i></button><span data-val="themePadRight"></span><button type="button" data-step="themePadRight" data-d="2"><i class="fa-solid fa-plus"></i></button></div></div>
              <div class="str-row"><span>状态缩放</span><div class="str-stepper"><button type="button" data-step="statusScale" data-d="-0.05"><i class="fa-solid fa-minus"></i></button><span data-val="statusScale"></span><button type="button" data-step="statusScale" data-d="0.05"><i class="fa-solid fa-plus"></i></button></div></div>
            </div>
            <div class="str-card">
              <label class="str-row"><span>覆盖排版</span><input type="checkbox" class="str-switch" data-bool="themeCustomTypo"></label>
              <div class="str-row" data-theme-typo-item><span>字号</span><div class="str-stepper"><button type="button" data-step="themeFontSize" data-d="-1"><i class="fa-solid fa-minus"></i></button><span data-val="themeFontSize"></span><button type="button" data-step="themeFontSize" data-d="1"><i class="fa-solid fa-plus"></i></button></div></div>
              <div class="str-row" data-theme-typo-item><span>行高</span><div class="str-stepper"><button type="button" data-step="themeLineHeight" data-d="-0.1"><i class="fa-solid fa-minus"></i></button><span data-val="themeLineHeight"></span><button type="button" data-step="themeLineHeight" data-d="0.1"><i class="fa-solid fa-plus"></i></button></div></div>
              <div class="str-row" data-theme-typo-item><span>段距</span><div class="str-stepper"><button type="button" data-step="themeParaGap" data-d="-0.1"><i class="fa-solid fa-minus"></i></button><span data-val="themeParaGap"></span><button type="button" data-step="themeParaGap" data-d="0.1"><i class="fa-solid fa-plus"></i></button></div></div>
              <div class="str-row" data-theme-typo-item><span>字间距</span><div class="str-stepper"><button type="button" data-step="themeLetterSpacing" data-d="-0.2"><i class="fa-solid fa-minus"></i></button><span data-val="themeLetterSpacing"></span><button type="button" data-step="themeLetterSpacing" data-d="0.2"><i class="fa-solid fa-plus"></i></button></div></div>
              <div class="str-row" data-theme-typo-item>
                <span>字重</span>
                <div class="str-inline-seg">
                  ${FONT_WEIGHTS.map((w) => `<button type="button" data-tweight="${w.id}">${w.label}</button>`).join('')}
                </div>
              </div>
              <div class="str-row" data-theme-typo-item>
                <span>对齐方式</span>
                <div class="str-inline-seg">
                  ${ALIGN_MODES.map((a) => `<button type="button" data-talign="${a.id}">${a.label}</button>`).join('')}
                </div>
              </div>
              <label class="str-row" data-theme-typo-item><span>首行缩进</span><input type="checkbox" class="str-switch" data-bool="themeIndent"></label>
            </div>
            <button type="button" class="str-ghost-btn" data-act="reset-theme-typo">恢复排版</button>
          </div>

          <!-- Tab 2B: 书页（纯净模式专属视觉与排版） -->
          <div class="str-pane" data-pane="page">
            <div>
              <div class="str-sec-label">护眼书纸</div>
              <div class="str-paper-grid">
                ${PAPER_PRESETS.map((p) => `<button type="button" class="str-paper-card" data-paper-id="${p.id}" style="--p-bg:${p.paper};--p-fg:${p.ink}"><strong>Aa</strong><span>${p.name}</span></button>`).join('')}
              </div>
            </div>
            <div class="str-card">
              <label class="str-row"><span>书纸底色</span><span class="str-hex-box"><span>#</span><input type="text" data-hex="paper" maxlength="7" autocomplete="off" spellcheck="false"></span></label>
              <label class="str-row"><span>正文颜色</span><span class="str-hex-box"><span>#</span><input type="text" data-hex="ink" maxlength="7" autocomplete="off" spellcheck="false"></span></label>
              <label class="str-row"><span>引用颜色</span><span class="str-hex-box"><span>#</span><input type="text" data-hex="quote" maxlength="7" autocomplete="off" spellcheck="false"></span></label>
            </div>
            <div>
              <div class="str-sec-label">本地壁纸</div>
              <div class="str-bg-grid" data-bg-grid></div>
              <input type="file" data-bg-file accept="image/png,image/jpeg,image/webp,image/avif" style="display:none;">
            </div>
            <div class="str-card">
              <div class="str-sec-label" style="margin:0;">正文字体</div>
              <div class="str-font-bar">
                <button type="button" class="str-font-trigger" data-font-trigger="pure">
                  <span class="str-font-trigger-name" data-font-name="pure">系统默认</span>
                  <span class="str-font-trigger-right">
                    <span class="str-font-cat-tag" data-font-cat="pure">默认</span>
                    <i class="fa-solid fa-chevron-right"></i>
                  </span>
                </button>
                <button type="button" class="str-mini-btn" data-act="font-file" title="本地字体"><i class="fa-solid fa-file-import"></i></button>
                <button type="button" class="str-mini-btn" data-act="font-url" title="网络字体"><i class="fa-solid fa-code"></i></button>
              </div>
              <input type="file" data-font-file accept=".ttf,.otf,.woff,.woff2" style="display:none;">
            </div>
            <div class="str-card">
              <div class="str-row"><span>字号</span><div class="str-stepper"><button type="button" data-step="pureFontSize" data-d="-1"><i class="fa-solid fa-minus"></i></button><span data-val="pureFontSize"></span><button type="button" data-step="pureFontSize" data-d="1"><i class="fa-solid fa-plus"></i></button></div></div>
              <div class="str-row"><span>行高</span><div class="str-stepper"><button type="button" data-step="pureLineHeight" data-d="-0.1"><i class="fa-solid fa-minus"></i></button><span data-val="pureLineHeight"></span><button type="button" data-step="pureLineHeight" data-d="0.1"><i class="fa-solid fa-plus"></i></button></div></div>
              <div class="str-row"><span>段距</span><div class="str-stepper"><button type="button" data-step="pureParaGap" data-d="-0.1"><i class="fa-solid fa-minus"></i></button><span data-val="pureParaGap"></span><button type="button" data-step="pureParaGap" data-d="0.1"><i class="fa-solid fa-plus"></i></button></div></div>
              <div class="str-row"><span>字间距</span><div class="str-stepper"><button type="button" data-step="pureLetterSpacing" data-d="-0.2"><i class="fa-solid fa-minus"></i></button><span data-val="pureLetterSpacing"></span><button type="button" data-step="pureLetterSpacing" data-d="0.2"><i class="fa-solid fa-plus"></i></button></div></div>
              <div class="str-row">
                <span>字重</span>
                <div class="str-inline-seg">
                  ${FONT_WEIGHTS.map((w) => `<button type="button" data-pweight="${w.id}">${w.label}</button>`).join('')}
                </div>
              </div>
              <div class="str-row"><span>左右留白</span><div class="str-stepper"><button type="button" data-step="purePadX" data-d="-2"><i class="fa-solid fa-minus"></i></button><span data-val="purePadX"></span><button type="button" data-step="purePadX" data-d="2"><i class="fa-solid fa-plus"></i></button></div></div>
              <div class="str-row"><span>上下留白</span><div class="str-stepper"><button type="button" data-step="purePadY" data-d="-2"><i class="fa-solid fa-minus"></i></button><span data-val="purePadY"></span><button type="button" data-step="purePadY" data-d="2"><i class="fa-solid fa-plus"></i></button></div></div>
              <div class="str-row"><span>状态缩放</span><div class="str-stepper"><button type="button" data-step="statusScale" data-d="-0.05"><i class="fa-solid fa-minus"></i></button><span data-val="statusScale"></span><button type="button" data-step="statusScale" data-d="0.05"><i class="fa-solid fa-plus"></i></button></div></div>
              <div class="str-row">
                <span>对齐方式</span>
                <div class="str-inline-seg">
                  ${ALIGN_MODES.map((a) => `<button type="button" data-align="${a.id}">${a.label}</button>`).join('')}
                </div>
              </div>
              <label class="str-row"><span>首行缩进</span><input type="checkbox" class="str-switch" data-bool="pureIndent"></label>
            </div>
            <div>
              <div class="str-sec-label">书页顶栏按钮</div>
              <div class="str-card" data-hbtn-list></div>
              <button type="button" class="str-ghost-btn str-hbtn-add" data-act="add-hbtn">添加按钮</button>
            </div>
            <button type="button" class="str-ghost-btn" data-act="reset-pure">恢复书页</button>
          </div>

          <!-- Tab 3: 性能与入口 -->
          <div class="str-pane" data-pane="perf">
            <div class="str-card">
              <label class="str-row"><span>旧楼休眠</span><input type="checkbox" class="str-switch" data-bool="hibernateIframes"></label>
              <label class="str-row"><span>去毛玻璃</span><input type="checkbox" class="str-switch" data-bool="cleanBlur"></label>
            </div>
            <div>
              <div class="str-sec-label">工具楼层</div>
              <div class="str-seg str-seg-3">
                ${TOOL_CALL_MODES.map((m) => `<button type="button" class="str-seg-btn" data-tcmode="${m.id}">${m.label}</button>`).join('')}
              </div>
            </div>
            <div class="str-card">
              <div class="str-sec-label" style="margin:0;">误触排除</div>
              <input type="text" class="str-text-input" data-text="whitelistSelector" placeholder=".mes_reasoning_details, .thought-block">
            </div>
            <div class="str-card">
              <div class="str-row">
                <span>面板外观</span>
                <div class="str-inline-seg">
                  ${PANEL_SKINS.map((s) => `<button type="button" data-pskin="${s.id}">${s.label}</button>`).join('')}
                </div>
              </div>
              <label class="str-row"><span>底部入口</span><input type="checkbox" class="str-switch" data-bool="showQrEntry"></label>
            </div>
            <button type="button" class="str-ghost-btn is-danger" data-act="reset-all">重置配置</button>
          </div>
        </div>
      </div>
    `;
  }

  function renderBgGrid() {
    if (!root) return;
    const grid = root.querySelector('[data-bg-grid]');
    if (!grid) return;
    const prefs = store.get();
    const list = wallpaperDB.getList();
    grid.replaceChildren();

    list.forEach((item) => {
      const tile = doc.createElement('div');
      tile.className = 'str-bg-tile';
      tile.style.backgroundImage = `url("${item.url}")`;
      tile.classList.toggle('is-active', Boolean(prefs.pureBgEnabled && prefs.pureBgId === item.id));
      tile.addEventListener('click', () => {
        const bgColors = Object.assign({}, prefs.pureBgColors);
        if (!bgColors[item.id]) {
          bgColors[item.id] = { ink: prefs.pureInk, quote: prefs.pureQuote };
        }
        store.update({ pureBgId: item.id, pureBgEnabled: true, pureBgColors: bgColors });
      });

      const delBtn = doc.createElement('button');
      delBtn.type = 'button';
      delBtn.className = 'str-bg-del';
      delBtn.innerHTML = '<i class="fa-solid fa-xmark"></i>';
      delBtn.addEventListener('click', async (e) => {
        e.stopPropagation();
        if (bgBusy) return;
        const ok = await readerModals.openConfirm({
          title: '删除壁纸',
          message: '确定删除这张本地壁纸吗？',
          confirmText: '删除',
          danger: true,
        });
        if (!ok) return;
        bgBusy = true;
        try {
          const remain = await wallpaperDB.removeById(item.id);
          const bgColors = Object.assign({}, store.get().pureBgColors);
          delete bgColors[item.id];
          const patch = { pureBgColors: bgColors };
          if (store.get().pureBgId === item.id) {
            patch.pureBgId = remain[0]?.id || null;
            patch.pureBgEnabled = false;
          }
          store.update(patch);
          renderBgGrid();
        } finally {
          bgBusy = false;
        }
      });

      tile.appendChild(delBtn);
      grid.appendChild(tile);
    });

    if (list.length < MAX_WALLPAPERS) {
      const addBtn = doc.createElement('button');
      addBtn.type = 'button';
      addBtn.className = 'str-bg-add';
      addBtn.disabled = bgBusy;
      addBtn.innerHTML = '<i class="fa-solid fa-plus"></i><span>导入壁纸</span>';
      addBtn.addEventListener('click', () => {
        root.querySelector('[data-bg-file]')?.click();
      });
      grid.appendChild(addBtn);
    }
  }

  function headerEntryMeta(entry) {
    let meta = null;
    try { meta = readerChrome.resolveHeaderEntry(entry); } catch {}
    const icon = meta?.icon || '';
    const visible = !meta || meta.visible !== false;
    let label = meta?.label || entry.id || entry.token || '按钮';
    if (entry.type === 'stqm') label = visible ? `${label} · 菜单` : `${label}（不可用）`;
    else if (!visible) label = `${label}（不可用）`;
    const glyphSource = String(meta?.label || entry.token || '?').trim();
    const glyph = icon ? '' : (Array.from(glyphSource)[0] || '?');
    return { icon, glyph, label, danger: Boolean(meta?.danger) };
  }

  function renderHeaderBtnList() {
    if (!root) return;
    const box = root.querySelector('[data-hbtn-list]');
    if (!box) return;
    const list = store.get().headerButtons || [];
    box.replaceChildren();
    if (!list.length) {
      const empty = doc.createElement('div');
      empty.className = 'str-hbtn-empty';
      empty.textContent = '未添加按钮，书页顶栏只保留标题。';
      box.appendChild(empty);
      return;
    }
    list.forEach((entry, idx) => {
      const meta = headerEntryMeta(entry);
      const row = doc.createElement('div');
      row.className = 'str-hbtn-row';

      const name = doc.createElement('span');
      name.className = 'str-hbtn-name';
      if (meta.glyph) {
        const glyph = doc.createElement('span');
        glyph.className = 'str-hbtn-glyph';
        glyph.textContent = meta.glyph;
        name.append(glyph);
      } else {
        const icon = doc.createElement('i');
        icon.className = meta.icon;
        name.append(icon);
      }
      const text = doc.createElement('span');
      text.textContent = meta.label;
      name.append(text);

      const ops = doc.createElement('span');
      ops.className = 'str-hbtn-ops';
      const mk = (op, iconCls, title, disabled) => {
        const b = doc.createElement('button');
        b.type = 'button';
        b.className = 'str-hbtn-op';
        b.dataset.hbtn = op;
        b.dataset.idx = String(idx);
        b.title = title;
        b.disabled = Boolean(disabled);
        b.innerHTML = `<i class="${iconCls}"></i>`;
        return b;
      };
      ops.append(
        mk('up', 'fa-solid fa-arrow-up', '上移', idx === 0),
        mk('down', 'fa-solid fa-arrow-down', '下移', idx === list.length - 1),
        mk('del', 'fa-solid fa-trash', '移除', false),
      );

      row.append(name, ops);
      box.appendChild(row);
    });
  }

  function syncUI() {
    if (!root) return;
    const prefs = store.get();
    const isPure = prefs.visualMode === 'pure';
    const skin = (prefs.panelSkin && prefs.panelSkin !== 'auto') ? prefs.panelSkin : (isPure ? 'pure' : 'theme');
    root.setAttribute('data-str-ui-skin', skin);

    const inputBtn = root.querySelector('[data-act="open-input"]');
    if (inputBtn) {
      inputBtn.style.display = (readerEngine.getStatus().active && (isPure || prefs.themeHideBot)) ? '' : 'none';
    }
    const catBtn = root.querySelector('[data-act="open-catalog"]');
    if (catBtn) {
      catBtn.style.display = typeof host.STCatalog?.open === 'function' ? '' : 'none';
    }

    const togglePill = root.querySelector('[data-act="toggle-enabled"]');
    if (togglePill) {
      togglePill.textContent = prefs.enabled ? '已开启' : '已关闭';
      togglePill.classList.toggle('is-on', Boolean(prefs.enabled));
    }

    const curFlip = isPure ? prefs.pureFlipMode : prefs.themeFlipMode;
    root.querySelectorAll('[data-flip-group]').forEach((g) => {
      g.style.display = (g.dataset.flipGroup === (isPure ? 'pure' : 'theme')) ? 'grid' : 'none';
    });
    root.querySelectorAll('[data-flip]').forEach((b) => {
      b.classList.toggle('is-active', b.dataset.flip === curFlip);
    });
    for (const [attr, prefKey] of SEG_BINDINGS) {
      root.querySelectorAll(`[data-${attr}]`).forEach((b) => {
        b.classList.toggle('is-active', b.dataset[attr] === prefs[prefKey]);
      });
    }

    ['theme', 'pure'].forEach((m) => {
      const targetVal = m === 'pure' ? prefs.pureFontFamily : prefs.themeFontFamily;
      const meta = fontManager.getFontDisplayMeta(targetVal);
      const nameEl = root.querySelector(`[data-font-name="${m}"]`);
      const catEl = root.querySelector(`[data-font-cat="${m}"]`);
      if (nameEl) nameEl.textContent = meta.label;
      if (catEl) catEl.textContent = meta.catLabel;
    });

    root.querySelectorAll('[data-bool]').forEach((cb) => {
      cb.checked = Boolean(prefs[cb.dataset.bool]);
    });
    root.querySelectorAll('[data-mode-bool]').forEach((cb) => {
      const k = cb.dataset.modeBool;
      if (k === 'swipe') cb.checked = Boolean(isPure ? prefs.pureSwipeEnabled : prefs.themeSwipeEnabled);
      else if (k === 'tap') cb.checked = Boolean(isPure ? prefs.pureTapFlipEnabled : prefs.themeTapFlipEnabled);
      else if (k === 'cleanDecor') cb.checked = Boolean(isPure ? prefs.pureCleanDecor : prefs.themeCleanDecor);
    });

    const typoTabBtn = root.querySelector('[data-tab="typo"]');
    const pageTabBtn = root.querySelector('[data-tab="page"]');
    if (typoTabBtn) typoTabBtn.style.display = !isPure ? '' : 'none';
    if (pageTabBtn) pageTabBtn.style.display = isPure ? '' : 'none';
    if ((!isPure && activeTab === 'page') || (isPure && activeTab === 'typo')) {
      activeTab = 'read';
      root.querySelectorAll('.str-tab').forEach((b) => b.classList.toggle('is-active', b.dataset.tab === activeTab));
      root.querySelectorAll('.str-pane').forEach((p) => p.classList.toggle('is-active', p.dataset.pane === activeTab));
    }

    root.querySelectorAll('[data-theme-typo-item]').forEach((row) => {
      row.style.display = prefs.themeCustomTypo ? 'flex' : 'none';
    });

    root.querySelectorAll('[data-theme-only]').forEach((row) => {
      row.style.display = !isPure ? 'flex' : 'none';
    });
    const badgeStyleRow = root.querySelector('[data-badge-style-row]');
    if (badgeStyleRow) {
      badgeStyleRow.style.display = (!isPure && prefs.themeShowBadge) ? 'flex' : 'none';
    }
    const tapLayoutRow = root.querySelector('[data-tap-layout-row]');
    if (tapLayoutRow) {
      const tapOn = Boolean(isPure ? prefs.pureTapFlipEnabled : prefs.themeTapFlipEnabled);
      tapLayoutRow.style.display = tapOn ? 'flex' : 'none';
    }
    const swipeBarsRow = root.querySelector('[data-swipe-bars-row]');
    if (swipeBarsRow) {
      const hasHidden = isPure || Boolean(prefs.themeHideTop || prefs.themeHideBot);
      swipeBarsRow.style.display = (hasHidden && curFlip !== 'vertical' && curFlip !== 'scroll') ? 'flex' : 'none';
    }
    const cleanDecorRow = root.querySelector('[data-clean-decor-row]');
    if (cleanDecorRow) {
      cleanDecorRow.style.display = (isPure || prefs.themeHideTop) ? 'flex' : 'none';
    }
    root.querySelectorAll('[data-pure-only]').forEach((row) => {
      row.style.display = isPure ? 'flex' : 'none';
    });

    const eff = store.getEffectivePureColors();
    const hexMap = { paper: prefs.purePaper, ink: eff.ink, quote: eff.quote };
    root.querySelectorAll('[data-hex]').forEach((inp) => {
      if (doc.activeElement !== inp) {
        inp.value = String(hexMap[inp.dataset.hex] || '').replace(/^#/, '');
      }
    });

    root.querySelectorAll('[data-paper-id]').forEach((btn) => {
      const p = PAPER_PRESETS.find((x) => x.id === btn.dataset.paperId);
      const matched = Boolean(
        p && !prefs.pureBgEnabled &&
        p.paper.toLowerCase() === prefs.purePaper.toLowerCase() &&
        p.ink.toLowerCase() === prefs.pureInk.toLowerCase()
      );
      btn.classList.toggle('is-active', matched);
    });

    const valMap = {
      pureFontSize: `${prefs.pureFontSize}px`,
      pureLineHeight: Number(prefs.pureLineHeight).toFixed(1),
      pureParaGap: `${Number(prefs.pureParaGap).toFixed(1)}em`,
      pureLetterSpacing: `${Number(prefs.pureLetterSpacing).toFixed(1)}px`,
      purePadX: `${prefs.purePadX}px`,
      purePadY: `${prefs.purePadY}px`,
      themeFontSize: `${prefs.themeFontSize}px`,
      themeLineHeight: Number(prefs.themeLineHeight).toFixed(1),
      themeParaGap: `${Number(prefs.themeParaGap).toFixed(1)}em`,
      themeLetterSpacing: `${Number(prefs.themeLetterSpacing).toFixed(1)}px`,
      themePadTop: `${prefs.themePadTop}px`,
      themePadBottom: `${prefs.themePadBottom}px`,
      themePadLeft: `${prefs.themePadLeft}px`,
      themePadRight: `${prefs.themePadRight}px`,
      statusScale: `${Math.round(Number(prefs.statusScale) * 100)}%`,
    };
    root.querySelectorAll('[data-val]').forEach((el) => {
      el.textContent = valMap[el.dataset.val] || '';
    });

    const wlInp = root.querySelector('[data-text="whitelistSelector"]');
    if (wlInp && doc.activeElement !== wlInp) {
      wlInp.value = prefs.whitelistSelector || '';
    }

    renderBgGrid();
    renderHeaderBtnList();
  }

  function ensureRoot() {
    if (root && root.isConnected) return root;
    root = doc.createElement('div');
    root.id = PANEL_ROOT_ID;
    root.innerHTML = buildMarkup();

    // Prevent bubbling to ST extension drawer backdrop
    ['pointerdown', 'mousedown', 'touchstart', 'click'].forEach((evt) => {
      root.addEventListener(evt, (e) => {
        e.stopPropagation();
        if (evt === 'click' && e.target === root) close();
      });
    });

    root.addEventListener('click', async (e) => {
      const tabBtn = e.target.closest('[data-tab]');
      if (tabBtn) {
        activeTab = tabBtn.dataset.tab;
        root.querySelectorAll('.str-tab').forEach((b) => b.classList.toggle('is-active', b === tabBtn));
        root.querySelectorAll('.str-pane').forEach((p) => p.classList.toggle('is-active', p.dataset.pane === activeTab));
        return;
      }

      const fBtn = e.target.closest('[data-flip]');
      if (fBtn) {
        const isPure = store.get().visualMode === 'pure';
        store.update(isPure ? { pureFlipMode: fBtn.dataset.flip } : { themeFlipMode: fBtn.dataset.flip });
        return;
      }

      for (const [attr, prefKey] of SEG_BINDINGS) {
        const segBtn = e.target.closest(`[data-${attr}]`);
        if (segBtn) {
          store.update({ [prefKey]: segBtn.dataset[attr] });
          return;
        }
      }

      const pCard = e.target.closest('[data-paper-id]');
      if (pCard) {
        const p = PAPER_PRESETS.find((x) => x.id === pCard.dataset.paperId);
        if (p) {
          store.update({
            purePaper: p.paper,
            pureInk: p.ink,
            pureQuote: p.quote,
            pureBgEnabled: false,
          });
        }
        return;
      }

      const stepBtn = e.target.closest('[data-step]');
      if (stepBtn) {
        const key = stepBtn.dataset.step;
        const delta = Number(stepBtn.dataset.d);
        const cur = Number(store.get()[key]) || 0;
        const next = Math.round((cur + delta) * 100) / 100;
        store.update({ [key]: next });
        return;
      }

      const fontTrigger = e.target.closest('[data-font-trigger]');
      if (fontTrigger) {
        const isPureTarget = fontTrigger.dataset.fontTrigger === 'pure';
        const curVal = isPureTarget ? store.get().pureFontFamily : store.get().themeFontFamily;
        readerModals.openFontPicker({
          selectedValue: curVal,
          onSelect: (val) => {
            store.update(isPureTarget ? { pureFontFamily: val } : { themeFontFamily: val });
          },
          onDelete: async (val) => {
            await fontManager.removeFont(val);
            notify('success', '已删除字体');
          },
          onImportFile: () => root.querySelector('[data-font-file]')?.click(),
          onImportUrl: async () => {
            const res = await readerModals.openFontImport();
            if (res && res.raw) {
              try {
                const name = await fontManager.importSnippet(res.raw, res.name, res.family);
                notify('success', `已导入字体 ${name}`);
              } catch (err) {
                notify('error', err?.message || '字体导入失败');
              }
            }
          },
        });
        return;
      }

      const hbBtn = e.target.closest('[data-hbtn]');
      if (hbBtn) {
        const op = hbBtn.dataset.hbtn;
        const idx = Number(hbBtn.dataset.idx);
        const list = (store.get().headerButtons || []).slice();
        if (!Number.isInteger(idx) || idx < 0 || idx >= list.length) return;
        if (op === 'del') {
          list.splice(idx, 1);
        } else if (op === 'up' && idx > 0) {
          const tmp = list[idx - 1];
          list[idx - 1] = list[idx];
          list[idx] = tmp;
        } else if (op === 'down' && idx < list.length - 1) {
          const tmp = list[idx + 1];
          list[idx + 1] = list[idx];
          list[idx] = tmp;
        }
        store.update({ headerButtons: list });
        return;
      }

      const act = e.target.closest('[data-act]')?.dataset.act;
      if (act === 'close') {
        close();
      } else if (act === 'open-input') {
        close();
        readerEngine.setBotBar(true);
      } else if (act === 'open-catalog') {
        close();
        try { host.STCatalog?.open?.(); } catch {}
      } else if (act === 'toggle-enabled') {
        store.update({ enabled: !store.get().enabled });
      } else if (act === 'reload') {
        hotReload.checkAndReload({ manual: true });
      } else if (act === 'add-hbtn') {
        const list = (store.get().headerButtons || []).slice();
        if (list.length >= MAX_HEADER_BUTTONS) {
          notify('warning', `最多添加 ${MAX_HEADER_BUTTONS} 个顶栏按钮`);
          return;
        }
        await readerModals.openHeaderActionPicker({
          existing: list,
          onPick: (entry) => {
            const cur = (store.get().headerButtons || []).slice();
            if (cur.length >= MAX_HEADER_BUTTONS) {
              notify('warning', `最多添加 ${MAX_HEADER_BUTTONS} 个顶栏按钮`);
              return;
            }
            cur.push(entry);
            store.update({ headerButtons: cur });
          },
        });
      } else if (act === 'font-file') {
        root.querySelector('[data-font-file]')?.click();
      } else if (act === 'font-url') {
        const res = await readerModals.openFontImport();
        if (res && res.raw) {
          try {
            const name = await fontManager.importSnippet(res.raw, res.name, res.family);
            notify('success', `已导入字体 ${name}`);
          } catch (err) {
            notify('error', err?.message || '字体导入失败');
          }
        }
      } else if (act === 'reset-theme-typo') {
        store.update({
          themeCustomTypo: DEFAULT_PREFS.themeCustomTypo,
          themeFontSize: DEFAULT_PREFS.themeFontSize,
          themeLineHeight: DEFAULT_PREFS.themeLineHeight,
          themeParaGap: DEFAULT_PREFS.themeParaGap,
          themeLetterSpacing: DEFAULT_PREFS.themeLetterSpacing,
          themeFontWeight: DEFAULT_PREFS.themeFontWeight,
          themeFontFamily: DEFAULT_PREFS.themeFontFamily,
          themeIndent: DEFAULT_PREFS.themeIndent,
          themeAlign: DEFAULT_PREFS.themeAlign,
          themePadTop: DEFAULT_PREFS.themePadTop,
          themePadBottom: DEFAULT_PREFS.themePadBottom,
          themePadLeft: DEFAULT_PREFS.themePadLeft,
          themePadRight: DEFAULT_PREFS.themePadRight,
          statusScale: DEFAULT_PREFS.statusScale,
        });
        notify('success', '已恢复默认排版');
      } else if (act === 'reset-pure') {
        store.update({
          purePaper: DEFAULT_PREFS.purePaper,
          pureInk: DEFAULT_PREFS.pureInk,
          pureQuote: DEFAULT_PREFS.pureQuote,
          pureBgEnabled: false,
          pureFontSize: DEFAULT_PREFS.pureFontSize,
          pureLineHeight: DEFAULT_PREFS.pureLineHeight,
          pureParaGap: DEFAULT_PREFS.pureParaGap,
          pureLetterSpacing: DEFAULT_PREFS.pureLetterSpacing,
          pureFontWeight: DEFAULT_PREFS.pureFontWeight,
          pureFontFamily: DEFAULT_PREFS.pureFontFamily,
          pureIndent: DEFAULT_PREFS.pureIndent,
          pureAlign: DEFAULT_PREFS.pureAlign,
          purePadX: DEFAULT_PREFS.purePadX,
          purePadY: DEFAULT_PREFS.purePadY,
          statusScale: DEFAULT_PREFS.statusScale,
        });
        notify('success', '已恢复默认书页');
      } else if (act === 'reset-all') {
        const ok = await readerModals.openConfirm({
          title: '重置配置',
          message: '确定恢复翻页阅读全部默认设置吗？',
          confirmText: '重置',
          danger: true,
        });
        if (ok) {
          store.update(Object.assign({}, DEFAULT_PREFS));
          notify('success', '已恢复默认配置');
        }
      }
    });

    root.addEventListener('change', async (e) => {
      const target = e.target;
      if (target.matches('[data-font-file]')) {
        const file = target.files?.[0];
        target.value = '';
        if (!file) return;
        try {
          const name = await fontManager.importFile(file);
          notify('success', `已导入字体 ${name}`);
        } catch (err) {
          notify('error', err?.message || '字体导入失败');
        }
        return;
      }
      if (target.matches('[data-bool]')) {
        store.update({ [target.dataset.bool]: target.checked });
        return;
      }
      if (target.matches('[data-mode-bool]')) {
        const isPure = store.get().visualMode === 'pure';
        const k = target.dataset.modeBool;
        if (k === 'swipe') {
          store.update(isPure ? { pureSwipeEnabled: target.checked } : { themeSwipeEnabled: target.checked });
        } else if (k === 'tap') {
          store.update(isPure ? { pureTapFlipEnabled: target.checked } : { themeTapFlipEnabled: target.checked });
        } else if (k === 'cleanDecor') {
          store.update(isPure ? { pureCleanDecor: target.checked } : { themeCleanDecor: target.checked });
        }
        return;
      }
      if (target.matches('[data-text]')) {
        store.update({ [target.dataset.text]: target.value.trim() });
        return;
      }
      if (target.matches('[data-bg-file]')) {
        const file = target.files?.[0];
        target.value = '';
        if (!file || bgBusy) return;
        bgBusy = true;
        renderBgGrid();
        try {
          const entry = await wallpaperDB.addFile(file);
          const cur = store.get();
          const eff = store.getEffectivePureColors();
          const bgColors = Object.assign({}, cur.pureBgColors, {
            [entry.id]: { ink: eff.ink, quote: eff.quote },
          });
          store.update({ pureBgId: entry.id, pureBgEnabled: true, pureBgColors: bgColors });
          notify('success', '壁纸已导入');
        } catch (err) {
          notify('error', err?.message || '壁纸导入失败');
        } finally {
          bgBusy = false;
          renderBgGrid();
        }
      }
    });

    root.querySelectorAll('[data-hex]').forEach((inp) => {
      inp.addEventListener('keydown', (e) => {
        e.stopPropagation();
        if (e.key === 'Enter') inp.blur();
      });
      inp.addEventListener('input', () => {
        const clean = inp.value.replace(/#/g, '');
        if (clean !== inp.value) inp.value = clean;
        const hex = normalizeHex(clean);
        if (hex) store.setEffectivePureColor(inp.dataset.hex, hex);
      });
      inp.addEventListener('blur', () => {
        const hex = normalizeHex(inp.value);
        if (hex) {
          store.setEffectivePureColor(inp.dataset.hex, hex);
          inp.value = hex.slice(1);
        } else {
          syncUI();
        }
      });
    });

    doc.body.appendChild(root);
    return root;
  }

  function open() {
    const el = ensureRoot();
    syncUI();
    el.classList.add('is-visible');
    void el.offsetWidth;
    el.classList.add('is-open');
  }

  function close() {
    if (!root) return;
    root.classList.remove('is-open');
    host.setTimeout(() => {
      if (root && !root.classList.contains('is-open')) {
        root.classList.remove('is-visible');
      }
    }, 200);
  }

  function toggle() {
    if (isOpen()) close();
    else open();
  }

  function isOpen() {
    return Boolean(root && root.classList.contains('is-open'));
  }

  onHost(doc, 'keydown', (e) => {
    if (e.key === 'Escape' && isOpen() && !readerModals.isOpen()) {
      e.preventDefault();
      close();
    }
  });

  store.subscribe(() => {
    if (root && root.classList.contains('is-visible')) syncUI();
  });

  addCleanup(() => {
    root?.remove();
    root = null;
  });

  return { open, close, toggle, isOpen, syncUI };
})();
