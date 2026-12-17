// Reader core CSS for both Theme-Preserving Mode and Pure Book Mode

function buildReaderCss() {
  return `
:root {
  --str-sat: env(safe-area-inset-top, 0px);
  --str-sab: env(safe-area-inset-bottom, 0px);
  --str-vh: 100dvh;
  --str-vtop: 0px;
}

/* === Shared Single-Chapter Focus Core === */
html body.str-reading #chat > :not([data-str-active="1"]):not(#str-header):not(#str-footer):not(#str-badge):not(#str-retry-badge):not(.str-turn-layer):not(#str-all-hidden-fallback) {
  display: none !important;
}

#str-all-hidden-fallback {
  display: none;
}
body.str-reading #str-all-hidden-fallback.is-visible {
  display: flex !important;
  flex-direction: column !important;
  align-items: center !important;
  justify-content: center !important;
  gap: 10px !important;
  min-height: 60dvh !important;
  padding: 28px 20px !important;
  text-align: center !important;
  box-sizing: border-box !important;
  color: inherit !important;
}
body.str-reading.str-mode-pure #str-all-hidden-fallback.is-visible {
  color: var(--str-ink, #322d26) !important;
}
#str-all-hidden-fallback .str-ahf-icon {
  font-size: 28px !important;
  opacity: 0.48 !important;
}
#str-all-hidden-fallback .str-ahf-title {
  font-size: 15px !important;
  font-weight: 600 !important;
  opacity: 0.88 !important;
}
#str-all-hidden-fallback .str-ahf-desc {
  font-size: 12.5px !important;
  opacity: 0.62 !important;
  max-width: 280px !important;
  line-height: 1.5 !important;
}
#str-all-hidden-fallback .str-ahf-actions {
  display: flex !important;
  flex-wrap: wrap !important;
  justify-content: center !important;
  gap: 8px !important;
  margin-top: 6px !important;
}
#str-all-hidden-fallback .str-ahf-btn {
  appearance: none !important;
  border: 1px solid currentColor !important;
  background: transparent !important;
  color: inherit !important;
  border-radius: 999px !important;
  padding: 6px 14px !important;
  font-size: 12.5px !important;
  line-height: 1.4 !important;
  cursor: pointer !important;
  opacity: 0.84 !important;
}
#str-all-hidden-fallback .str-ahf-btn:hover {
  opacity: 1 !important;
}

/* Protect TauriTavern 2.2.0+ from collapsing multi-column height via offscreen content-visibility */
body.str-reading #chat,
body.str-reading #chat > [data-str-active="1"],
body.str-reading #chat > [data-str-active="1"] .mes_block,
body.str-reading #chat > [data-str-active="1"] .mes_text {
  content-visibility: visible !important;
  contain: none !important;
  contain-intrinsic-size: none !important;
  overflow-anchor: none !important;
}

body.str-reading #chat .mes_text[aria-busy="true"]:empty::before {
  content: "正文加载中";
  display: block;
  padding: 0.6em 0;
  opacity: 0.55;
  font-size: 0.9em;
}

#str-header, #str-footer, #str-badge, #str-retry-badge {
  display: none;
}

/* Prevent status bars, code blocks (<pre>), tables, details, media wrappers & iframes from clipping in multi-column */
body.str-reading #chat > [data-str-active="1"] .mes_text img,
body.str-reading #chat > [data-str-active="1"] .mes_text video,
body.str-reading #chat > [data-str-active="1"] .mes_text iframe,
body.str-reading #chat > [data-str-active="1"] .mes_media_wrapper,
body.str-reading #chat > [data-str-active="1"] .mes_media_container {
  max-width: 100% !important;
  break-inside: avoid !important;
  -webkit-column-break-inside: avoid !important;
  box-sizing: border-box !important;
}
body.str-reading #chat > [data-str-active="1"] .mes_text img,
body.str-reading #chat > [data-str-active="1"] .mes_img,
body.str-reading #chat > [data-str-active="1"] .mes_video {
  max-height: 55dvh !important;
  object-fit: contain !important;
}
/* 柏宝绘(及同类行内卡片)是原子块，别让分栏把它从中间截断 */
body.str-reading:not(.str-scroll-mode) #chat > [data-str-active="1"] .mes_text [data-bbi-slot] {
  break-inside: avoid !important;
  -webkit-column-break-inside: avoid !important;
  page-break-inside: avoid !important;
  max-width: 100% !important;
}
body.str-reading:not(.str-scroll-mode) #chat > [data-str-active="1"] .mes_text :is(details.str-rich-details, .str-status-card, pre, iframe) {
  zoom: var(--str-status-scale, 1) !important;
  max-width: 100% !important;
  box-sizing: border-box !important;
}
body.str-reading:not(.str-scroll-mode) #chat > [data-str-active="1"] .mes_text :is(details.str-rich-details, .str-status-card) :is(details.str-rich-details, .str-status-card, iframe) {
  zoom: 1 !important;
}
body.str-reading:not(.str-scroll-mode) #chat > [data-str-active="1"] .mes_text :is(pre, details.str-rich-details[open], .str-status-card, .markdown-table) {
  max-width: 100% !important;
  max-height: calc((var(--str-vp-h, 72dvh) - 16px) / var(--str-status-scale, 1)) !important;
  overflow-y: auto !important;
  overflow-x: auto !important;
  -webkit-overflow-scrolling: touch !important;
  overscroll-behavior-y: contain !important;
  touch-action: pan-y !important;
  break-inside: avoid !important;
  -webkit-column-break-inside: avoid !important;
  box-sizing: border-box !important;
}
body.str-reading #chat > [data-str-active="1"] .mes_text pre {
  white-space: pre-wrap !important;
  overflow-wrap: anywhere !important;
}
body.str-reading #chat > [data-str-active="1"] .mes_text pre::-webkit-scrollbar,
body.str-reading #chat > [data-str-active="1"] .mes_text details[open]::-webkit-scrollbar {
  display: none !important;
  width: 0 !important;
  height: 0 !important;
}

/* Tool call compact mode */
body.str-reading.str-tc-compact #chat > [data-str-active="1"].str-is-toolcall .mesAvatarWrapper,
body.str-reading.str-tc-compact #chat > [data-str-active="1"].str-is-toolcall .ch_name {
  display: none !important;
}

/* === Mode 1: Theme-Preserving Mode (保留美化) ===
   Minimally invasive: never force display:block or float:left on .mes / .avatar so ST beautification CSS stays intact! */
body.str-reading.str-mode-theme:not(.str-scroll-mode) #chat {
  position: relative !important;
  display: block !important;
  height: 100% !important;
  max-height: 100% !important;
  overflow-y: hidden !important;
  overflow-x: hidden !important;
  column-count: auto !important;
  column-width: var(--str-col-w, 100vw) !important;
  column-gap: 0 !important;
  -webkit-column-gap: 0 !important;
  gap: 0 !important;
  row-gap: 0 !important;
  column-fill: auto !important;
  scroll-behavior: auto !important;
  scrollbar-width: none !important;
  padding-left: 0 !important;
  padding-right: 0 !important;
  border-left: none !important;
  border-right: none !important;
  box-sizing: border-box !important;
  transform: translateZ(0);
  touch-action: none !important;
}
/* Theme Mode with hidden top bar: flex column #sheld + hard top barrier so nothing enters the notch */
body.str-reading.str-mode-theme.str-hide-top #sheld {
  display: flex !important;
  flex-direction: column !important;
  padding-top: max(var(--str-t-pad-top, 44px), var(--str-sat, 0px)) !important;
  box-sizing: border-box !important;
}
body.str-reading.str-mode-theme.str-hide-top #chat {
  flex: 1 1 0% !important;
  min-height: 0 !important;
}
/* Keep #chat visually full-bleed to the bottom edge while text clears home-indicator safe area inside #chat */
body.str-reading.str-mode-theme.str-hide-bot #chat {
  padding-bottom: max(var(--str-t-pad-bot, 16px), var(--str-sab, 0px)) !important;
}
/* Theme Mode with native top bar visible: apply top/bottom padding directly on #chat */
body.str-reading.str-mode-theme:not(.str-hide-top) #chat {
  flex: 1 1 0% !important;
  min-height: 0 !important;
  padding-top: var(--str-t-pad-top, 44px) !important;
  padding-bottom: var(--str-t-pad-bot, 16px) !important;
}
body.str-reading.str-mode-theme.str-hide-top:not(.str-hide-bot) #chat {
  padding-bottom: var(--str-t-pad-bot, 16px) !important;
}

/* Optional independent typography & asymmetric left/right margin balancing in Theme Mode */
body.str-reading.str-mode-theme.str-theme-pad-x #chat > [data-str-active="1"] .mes_text {
  padding-left: max(0px, var(--str-t-pad-l, 0px)) !important;
  padding-right: max(0px, var(--str-t-pad-r, 0px)) !important;
  margin-left: min(0px, var(--str-t-pad-l, 0px)) !important;
  margin-right: min(0px, var(--str-t-pad-r, 0px)) !important;
  box-sizing: border-box !important;
}
body.str-reading.str-mode-theme.str-theme-typo #chat > [data-str-active="1"] .mes_text {
  font-size: var(--str-t-font-size, 16px) !important;
  line-height: var(--str-t-line-height, 1.7) !important;
  letter-spacing: var(--str-t-letter-spacing, 0px) !important;
  font-weight: var(--str-t-font-weight, normal) !important;
  text-align: var(--str-t-align, left) !important;
}
body.str-reading.str-mode-theme.str-theme-typo #chat > [data-str-active="1"] .mes_text :is(p, div, li, em, a) {
  font-size: inherit !important;
  line-height: inherit !important;
  letter-spacing: inherit !important;
  font-weight: var(--str-t-font-weight, normal) !important;
}
body.str-reading.str-mode-theme.str-theme-typo #chat > [data-str-active="1"] .mes_text :is(strong, b, strong *, b *) {
  font-weight: bold !important;
}
body.str-reading.str-mode-theme.str-theme-typo #chat > [data-str-active="1"] .mes_text p {
  margin-bottom: var(--str-t-para-gap, 0.6em) !important;
  text-indent: var(--str-t-indent, 0em) !important;
}
body.str-reading.str-mode-theme #chat::-webkit-scrollbar {
  display: none !important;
  width: 0 !important;
  height: 0 !important;
}

body.str-reading.str-mode-theme.str-scroll-mode #chat {
  height: 100% !important;
  max-height: 100% !important;
  overflow-y: auto !important;
  overflow-x: hidden !important;
  column-count: auto !important;
  column-width: auto !important;
  column-gap: 0 !important;
  -webkit-overflow-scrolling: touch !important;
  touch-action: pan-y !important;
  box-sizing: border-box !important;
}
body.str-reading.str-mode-theme.str-scroll-mode #chat > [data-str-active="1"] {
  height: auto !important;
  max-height: none !important;
  touch-action: pan-y !important;
}

body.str-reading.str-mode-theme:not(.str-scroll-mode) #chat > [data-str-active="1"] {
  width: 100% !important;
  max-width: 100% !important;
  box-sizing: border-box !important;
  overflow: visible !important;
  break-inside: auto !important;
  -webkit-column-break-inside: auto !important;
}
body.str-reading.str-mode-theme:not(.str-scroll-mode) #chat > [data-str-active="1"] .mes_block,
body.str-reading.str-mode-theme:not(.str-scroll-mode) #chat > [data-str-active="1"] .mes_text {
  overflow: visible !important;
  break-inside: auto !important;
  -webkit-column-break-inside: auto !important;
  text-align-last: left !important;
}

body.str-reading.str-mode-theme.str-show-badge #str-badge {
  position: fixed !important;
  right: 12px !important;
  bottom: calc(58px + env(safe-area-inset-bottom, 0px)) !important;
  z-index: 45 !important;
  display: inline-flex !important;
  align-items: center !important;
  gap: 6px !important;
  color: var(--SmartThemeBodyColor, #e8e8e8) !important;
  font-size: 11px !important;
  line-height: 1.35 !important;
  font-variant-numeric: tabular-nums !important;
  cursor: pointer !important;
  user-select: none !important;
  -webkit-user-select: none !important;
}
body.str-reading.str-mode-theme.str-hide-bot.str-show-badge #str-badge {
  bottom: calc(10px + env(safe-area-inset-bottom, 0px)) !important;
}

/* Badge Style 1: 胶囊 (Pill) */
body.str-reading.str-mode-theme.str-show-badge #str-badge[data-badge-style="pill"] {
  padding: 3px 10px !important;
  border-radius: 999px !important;
  background: rgb(from var(--SmartThemeChatTintColor, #1e1e24) r g b / 0.86) !important;
  border: 1px solid var(--SmartThemeBorderColor, rgba(255,255,255,0.16)) !important;
  opacity: 0.82 !important;
}

/* Badge Style 2: 极简 (Minimal paper-corner numerals) */
body.str-reading.str-mode-theme.str-show-badge #str-badge[data-badge-style="minimal"] {
  padding: 2px 4px !important;
  border: 0 !important;
  background: transparent !important;
  letter-spacing: 0.06em !important;
  opacity: 0.54 !important;
}

/* Badge Style 3: 底线 (Progress hairline + subtle text) */
body.str-reading.str-mode-theme.str-show-badge #str-badge[data-badge-style="line"] {
  right: 14px !important;
  padding: 2px 2px 5px !important;
  border: 0 !important;
  background: transparent !important;
  opacity: 0.78 !important;
}
body.str-reading.str-mode-theme.str-show-badge #str-badge[data-badge-style="line"]::before {
  content: "" !important;
  position: absolute !important;
  left: 0 !important;
  right: 0 !important;
  bottom: 0 !important;
  height: 2px !important;
  border-radius: 99px !important;
  background: color-mix(in srgb, var(--SmartThemeBodyColor, #ffffff) 18%, transparent) !important;
}
body.str-reading.str-mode-theme.str-show-badge #str-badge[data-badge-style="line"]::after {
  content: "" !important;
  position: absolute !important;
  left: 0 !important;
  bottom: 0 !important;
  height: 2px !important;
  width: var(--str-progress, 100%) !important;
  border-radius: 99px !important;
  background: var(--SmartThemeUnderlineColor, var(--SmartThemeQuoteColor, var(--SmartThemeBodyColor, #ffffff))) !important;
}

/* Badge Style 4: 书签 (Bookmark edge tab) */
body.str-reading.str-mode-theme.str-show-badge #str-badge[data-badge-style="tag"] {
  right: 0 !important;
  padding: 4px 10px 4px 11px !important;
  border-radius: 999px 0 0 999px !important;
  background: rgb(from var(--SmartThemeChatTintColor, #1e1e24) r g b / 0.90) !important;
  border: 1px solid var(--SmartThemeBorderColor, rgba(255,255,255,0.16)) !important;
  border-right: 0 !important;
  box-shadow: inset 3px 0 0 var(--SmartThemeUnderlineColor, var(--SmartThemeQuoteColor, #9aa8b8)) !important;
  opacity: 0.86 !important;
}

/* === Mode 2: Pure Book Mode (纯净书页) & Hidden-Top Shell === */
html.str-lock,
body.str-reading.str-hide-top {
  margin: 0 !important;
  padding: 0 !important;
  width: 100% !important;
  height: 100% !important;
  overflow: hidden !important;
  overscroll-behavior: none !important;
}

body.str-reading.str-kb-open {
  --str-sab: 0px !important;
}

html.str-lock body.str-reading.str-mode-pure #bg1,
html.str-lock body.str-reading.str-mode-pure #bg_custom {
  visibility: hidden !important;
  animation: none !important;
  transition: none !important;
}

body.str-reading.str-hide-top #sheld {
  position: fixed !important;
  inset: 0 !important;
  width: 100vw !important;
  max-width: none !important;
  height: 100dvh !important;
  max-height: none !important;
  margin: 0 !important;
  border: 0 !important;
  transform: none !important;
  clip-path: none !important;
  overflow: hidden !important;
  z-index: 40 !important;
  box-sizing: border-box !important;
}

body.str-reading.str-mode-pure #sheld {
  display: block !important;
  padding: 0 !important;
  background: var(--str-top-bg, var(--str-paper, #f3efe6)) !important;
}
body.str-reading.str-mode-pure.str-clean-decor #sheld::before,
body.str-reading.str-mode-pure.str-clean-decor #sheld::after,
body.str-reading.str-mode-pure.str-clean-decor #chat::before,
body.str-reading.str-mode-pure.str-clean-decor #chat::after {
  display: none !important;
}

body.str-reading.str-mode-pure #chat,
body.str-reading.str-mode-pure .str-chat-clone {
  position: absolute !important;
  inset: 0 !important;
  display: grid !important;
  grid-template-columns: minmax(0, 1fr) !important;
  grid-template-rows: auto minmax(0, 1fr) auto !important;
  row-gap: 6px !important;
  width: 100% !important;
  height: 100% !important;
  max-width: none !important;
  max-height: none !important;
  min-height: 0 !important;
  margin: 0 !important;
  border: 0 !important;
  box-sizing: border-box !important;
  overflow: hidden !important;
  background: var(--str-mid-bg, var(--str-paper, #f3efe6)) var(--str-bg-img, none) center / cover no-repeat !important;
  padding-top: calc(12px + var(--str-sat, 0px)) !important;
  padding-right: calc(var(--str-pad-x, 22px) + env(safe-area-inset-right, 0px)) !important;
  padding-bottom: calc(12px + var(--str-sab, 0px)) !important;
  padding-left: calc(var(--str-pad-x, 22px) + env(safe-area-inset-left, 0px)) !important;
  user-select: none !important;
  -webkit-user-select: none !important;
  touch-action: none !important;
}
body.str-reading.str-mode-pure.str-scroll-mode #chat {
  touch-action: pan-y !important;
}
body.str-reading.str-mode-pure .str-turn-leaf > .str-chat-clone {
  background: transparent !important;
  background-image: none !important;
}

body.str-reading.str-mode-pure #chat > #str-header,
body.str-reading.str-mode-pure .str-chat-clone > .str-header-clone {
  grid-row: 1 !important;
  grid-column: 1 !important;
  display: flex !important;
  align-items: center !important;
  justify-content: space-between !important;
  gap: 6px !important;
  width: min(100%, 760px) !important;
  min-height: 28px !important;
  margin: 0 auto !important;
  z-index: 5 !important;
  color: var(--str-ink, #322d26) !important;
}

body.str-reading.str-mode-pure #str-heading,
body.str-reading.str-mode-pure .str-heading-clone {
  flex: 1 !important;
  min-width: 0 !important;
  overflow: hidden !important;
  text-overflow: ellipsis !important;
  white-space: nowrap !important;
  font-size: 12.5px !important;
  letter-spacing: 0.04em !important;
  opacity: 0.58 !important;
}

body.str-reading.str-mode-pure .str-head-btn,
body.str-reading.str-mode-pure .str-head-btn-clone {
  display: inline-flex !important;
  align-items: center !important;
  justify-content: center !important;
  width: 30px !important;
  height: 28px !important;
  padding: 0 !important;
  margin: 0 !important;
  border: 0 !important;
  background: transparent !important;
  color: var(--str-ink, #322d26) !important;
  opacity: 0.62 !important;
  cursor: pointer !important;
  font-size: 13px !important;
}
body.str-reading.str-mode-pure .str-head-btn[hidden] {
  display: none !important;
}
body.str-reading.str-mode-pure .str-head-btn.is-danger,
body.str-reading.str-mode-pure .str-head-btn-clone.is-danger {
  color: #c05046 !important;
  opacity: 0.88 !important;
}
body.str-reading.str-mode-pure .str-head-btn.is-active,
body.str-reading.str-mode-pure .str-head-btn-clone.is-active {
  opacity: 1 !important;
  background: color-mix(in srgb, currentColor 14%, transparent) !important;
  border-radius: 6px !important;
}
body.str-reading.str-mode-pure .str-head-btn.is-glyph,
body.str-reading.str-mode-pure .str-head-btn-clone.is-glyph {
  font-size: 12px !important;
  font-weight: 600 !important;
  letter-spacing: 0 !important;
  line-height: 1 !important;
  opacity: 0.78 !important;
}

body.str-reading.str-mode-pure #str-head-actions,
body.str-reading.str-mode-pure .str-head-actions {
  display: inline-flex !important;
  align-items: center !important;
  justify-content: flex-end !important;
  gap: 2px !important;
  flex: 0 0 auto !important;
  min-width: 0 !important;
}
body.str-reading.str-mode-pure #str-head-actions:empty,
body.str-reading.str-mode-pure .str-head-actions:empty {
  display: none !important;
}
body.str-reading.str-mode-pure.str-hide-header #chat > #str-header,
body.str-reading.str-mode-pure.str-hide-header .str-chat-clone > .str-header-clone {
  display: none !important;
}
body.str-reading.str-mode-pure.str-hide-footer #chat > #str-footer,
body.str-reading.str-mode-pure.str-hide-footer .str-chat-clone > .str-footer-clone {
  display: none !important;
}

body.str-reading.str-mode-pure #chat > #str-footer,
body.str-reading.str-mode-pure .str-chat-clone > .str-footer-clone {
  grid-row: 3 !important;
  grid-column: 1 !important;
  display: flex !important;
  align-items: center !important;
  justify-content: space-between !important;
  gap: 8px !important;
  width: min(100%, 760px) !important;
  height: 26px !important;
  margin: 0 auto !important;
  font-size: 11.5px !important;
  letter-spacing: 0.04em !important;
  color: var(--str-ink, #322d26) !important;
  opacity: 0.58 !important;
  font-variant-numeric: tabular-nums !important;
  cursor: pointer !important;
}

#str-scroll-nav,
.str-footer-clone #str-scroll-nav {
  display: none !important;
  align-items: center;
  gap: 8px;
}
body.str-reading.str-mode-pure.str-scroll-mode #chat > #str-footer > #str-scroll-nav {
  display: inline-flex !important;
}
#str-scroll-nav button {
  border: 0 !important;
  border-radius: 999px !important;
  background: color-mix(in srgb, var(--str-ink, #322d26) 10%, transparent) !important;
  color: var(--str-ink, #322d26) !important;
  font-size: 11px !important;
  padding: 2px 10px !important;
  min-height: 22px !important;
  cursor: pointer !important;
}
.str-foot-right {
  display: inline-flex !important;
  align-items: center !important;
  gap: 6px !important;
  line-height: 1 !important;
}
.str-foot-right > span,
body.str-reading.str-mode-theme.str-show-badge #str-badge > span {
  display: inline-flex !important;
  align-items: center !important;
  line-height: 1 !important;
}
.str-gen-ind {
  display: inline-flex !important;
  align-items: center !important;
  justify-content: center !important;
  font-size: 10px !important;
  line-height: 1 !important;
  pointer-events: none !important;
  flex-shrink: 0 !important;
  transform: translateY(1px) !important;
}
.str-gen-ind i {
  display: block !important;
  line-height: 1 !important;
}
@keyframes str-spin {
  from { transform: rotate(0deg); }
  to { transform: rotate(360deg); }
}
body.str-reading:not(.str-show-gen-status) .str-gen-ind {
  display: none !important;
}
.str-gen-ind[data-state="idle"] {
  opacity: 0.55 !important;
}
.str-gen-ind[data-state="gen"] {
  opacity: 1 !important;
  color: var(--SmartThemeQuoteColor, var(--SmartThemeBodyColor, #e8e8e8)) !important;
}
.str-gen-ind[data-state="gen"] i {
  animation: str-spin 0.9s linear infinite !important;
}
body.str-reading.str-mode-pure .str-gen-ind[data-state="gen"] {
  color: var(--str-quote, var(--str-ink, #322d26)) !important;
}
body.str-reading.str-show-retry-status #str-retry-badge.is-visible {
  position: fixed !important;
  left: 50% !important;
  bottom: calc(58px + env(safe-area-inset-bottom, 0px)) !important;
  transform: translateX(-50%) !important;
  z-index: 45 !important;
  display: inline-flex !important;
  align-items: center !important;
  gap: 5px !important;
  padding: 2px 9px !important;
  border-radius: 999px !important;
  background: rgb(from var(--SmartThemeChatTintColor, #1e1e24) r g b / 0.86) !important;
  border: 1px solid var(--SmartThemeBorderColor, rgba(255,255,255,0.16)) !important;
  color: var(--SmartThemeQuoteColor, var(--SmartThemeBodyColor, #e8e8e8)) !important;
  font-size: 11px !important;
  line-height: 1.3 !important;
  font-variant-numeric: tabular-nums !important;
  pointer-events: none !important;
  opacity: 0.9 !important;
}
body.str-reading.str-hide-bot.str-show-retry-status #str-retry-badge.is-visible,
body.str-reading.str-mode-pure.str-show-retry-status #str-retry-badge.is-visible {
  bottom: calc(10px + env(safe-area-inset-bottom, 0px)) !important;
}
body.str-reading.str-mode-pure.str-scroll-mode.str-show-retry-status #str-retry-badge.is-visible {
  bottom: calc(40px + env(safe-area-inset-bottom, 0px)) !important;
}
body.str-reading.str-mode-pure.str-show-retry-status #str-retry-badge.is-visible {
  background: color-mix(in srgb, var(--str-paper, #f3efe6) 88%, transparent) !important;
  border-color: color-mix(in srgb, var(--str-ink, #322d26) 18%, transparent) !important;
  color: var(--str-quote, var(--str-ink, #322d26)) !important;
}
#str-retry-badge i {
  font-size: 10px !important;
  line-height: 1 !important;
}
#str-scroll-nav button:disabled {
  opacity: 0.32 !important;
  cursor: default !important;
}

/* Pure Book Mode: .mes_block is scroll viewport (overflow: hidden), .mes_text is column container (overflow: visible) */
body.str-reading.str-mode-pure :is(#chat, .str-chat-clone) > .mes[data-str-active="1"],
body.str-reading.str-mode-pure .str-chat-clone > .mes {
  grid-row: 2 !important;
  grid-column: 1 !important;
  display: block !important;
  position: relative !important;
  width: min(100%, 760px) !important;
  max-width: 100% !important;
  height: 100% !important;
  min-height: 0 !important;
  max-height: none !important;
  margin: 0 auto !important;
  padding: var(--str-pad-y, 12px) 0 !important;
  border: 0 !important;
  border-radius: 0 !important;
  background: transparent !important;
  box-shadow: none !important;
  color: var(--str-ink, #322d26) !important;
  box-sizing: border-box !important;
  z-index: 2 !important;
}

body.str-reading.str-mode-pure :is(#chat, .str-chat-clone) .mes::before,
body.str-reading.str-mode-pure :is(#chat, .str-chat-clone) .mes::after,
body.str-reading.str-mode-pure :is(#chat, .str-chat-clone) .mes .mes_block::before,
body.str-reading.str-mode-pure :is(#chat, .str-chat-clone) .mes .mes_block::after,
body.str-reading.str-mode-pure :is(#chat, .str-chat-clone) .mes > :not(.mes_block),
body.str-reading.str-mode-pure :is(#chat, .str-chat-clone) .mes .mes_block > :not(.mes_text) {
  display: none !important;
}

body.str-reading.str-mode-pure :is(#chat, .str-chat-clone) .mes .mes_block {
  display: block !important;
  width: var(--str-vp-w, 100%) !important;
  height: 100% !important;
  min-width: 0 !important;
  min-height: 0 !important;
  max-height: none !important;
  padding: 0 !important;
  margin: 0 auto !important;
  border: 0 !important;
  background: transparent !important;
  box-shadow: none !important;
  overflow: hidden !important;
  box-sizing: border-box !important;
}

body.str-reading.str-mode-pure :is(#chat, .str-chat-clone) .mes .mes_block > .mes_text {
  display: block !important;
  position: static !important;
  width: 100% !important;
  height: 100% !important;
  min-height: 0 !important;
  max-height: none !important;
  padding: 0 !important;
  margin: 0 !important;
  border: 0 !important;
  background: transparent !important;
  box-shadow: none !important;
  column-count: auto !important;
  column-width: var(--str-col-w, 320px) !important;
  column-gap: ${COL_GAP}px !important;
  column-fill: auto !important;
  overflow: visible !important;
  font-size: var(--str-font-size, 17px) !important;
  line-height: var(--str-line-height, 1.85) !important;
  letter-spacing: var(--str-letter-spacing, 0.4px) !important;
  font-weight: var(--str-font-weight, normal) !important;
  text-align: var(--str-text-align, justify) !important;
  color: var(--str-ink, #322d26) !important;
  text-shadow: none !important;
  overflow-wrap: anywhere !important;
}
body.str-reading.str-mode-pure :is(#chat, .str-chat-clone) .mes_text :is(strong, b, strong *, b *) {
  font-weight: bold !important;
}

body.str-reading.str-mode-pure.str-scroll-mode #chat > [data-str-active="1"] .mes_block {
  overflow-y: auto !important;
  overflow-x: hidden !important;
  -webkit-overflow-scrolling: touch !important;
  overscroll-behavior-y: contain !important;
  touch-action: pan-y !important;
  scrollbar-width: none !important;
}
body.str-reading.str-mode-pure.str-scroll-mode #chat > [data-str-active="1"] .mes_block::-webkit-scrollbar {
  display: none !important;
}
body.str-reading.str-mode-pure.str-scroll-mode #chat > [data-str-active="1"] .mes_block > .mes_text {
  height: auto !important;
  column-count: auto !important;
  column-width: auto !important;
  column-gap: 0 !important;
  padding-bottom: 12px !important;
}

body.str-reading.str-mode-pure :is(#chat, .str-chat-clone) .mes_text p {
  margin: 0 0 var(--str-para-gap, 0.9em) 0 !important;
  padding-left: 1px !important;
  padding-right: 1px !important;
  text-indent: var(--str-text-indent, 0em) !important;
  font-size: inherit !important;
  line-height: inherit !important;
  color: inherit !important;
  box-sizing: border-box !important;
}

body.str-reading.str-mode-pure :is(#chat, .str-chat-clone) .mes_text :is(q, blockquote, blockquote p) {
  color: var(--str-quote, var(--str-ink, #322d26)) !important;
}

body.str-reading.str-mode-pure :is(#chat, .str-chat-clone) .mes_text :is(.hljs, .hljs *) {
  color: inherit !important;
}

/* === Independent Top & Bottom Bar Reveal === */
body.str-reading.str-hide-top:not(.str-top-open) #top-bar {
  position: fixed !important;
  top: 0 !important;
  left: 0 !important;
  right: 0 !important;
  height: 0 !important;
  min-height: 0 !important;
  padding: 0 !important;
  margin: 0 !important;
  background: transparent !important;
  border: none !important;
  overflow: visible !important;
  pointer-events: none !important;
  z-index: 9380 !important;
}
body.str-reading.str-hide-top:not(.str-top-open) #top-settings-holder {
  height: 0 !important;
  overflow: visible !important;
  pointer-events: none !important;
}
body.str-reading.str-hide-top.str-clean-decor:not(.str-top-open) #top-bar,
body.str-reading.str-hide-top.str-clean-decor:not(.str-top-open) #top-settings-holder {
  min-height: 0 !important;
  padding: 0 !important;
  margin: 0 !important;
  border: none !important;
  background: transparent !important;
  background-image: none !important;
  box-shadow: none !important;
}
body.str-reading.str-hide-top.str-clean-decor:not(.str-top-open) #top-bar::before,
body.str-reading.str-hide-top.str-clean-decor:not(.str-top-open) #top-bar::after,
body.str-reading.str-hide-top.str-clean-decor:not(.str-top-open) #top-settings-holder::before,
body.str-reading.str-hide-top.str-clean-decor:not(.str-top-open) #top-settings-holder::after {
  display: none !important;
}
body.str-reading.str-hide-top:not(.str-top-open) #top-bar .drawer-toggle,
body.str-reading.str-hide-top:not(.str-top-open) #top-settings-holder > .drawer > .drawer-toggle {
  display: none !important;
}

body.str-reading.str-hide-top.str-top-open #top-bar {
  position: fixed !important;
  top: var(--str-vtop, 0px) !important;
  left: 0 !important;
  right: 0 !important;
  z-index: 9380 !important;
}
body.str-reading.str-mode-pure.str-top-open #top-bar {
  background: var(--str-top-bg, var(--str-paper, #f3efe6)) !important;
  border-bottom: 1px solid color-mix(in srgb, var(--str-top-ink, #322d26) 14%, transparent) !important;
}
body.str-reading.str-hide-top.str-top-open #top-settings-holder {
  pointer-events: auto !important;
  z-index: 9390 !important;
}
body.str-reading.str-hide-top.str-top-open #top-settings-holder > .drawer > .drawer-toggle {
  display: flex !important;
}
html body.str-reading.str-mode-pure #top-settings-holder .drawer-icon,
html body.str-reading.str-mode-pure #top-settings-holder .drawer-toggle :is(i, svg, .drawer-icon) {
  color: var(--str-top-ink, var(--str-ink, #322d26)) !important;
  fill: var(--str-top-ink, var(--str-ink, #322d26)) !important;
  -webkit-text-fill-color: var(--str-top-ink, var(--str-ink, #322d26)) !important;
}
/* Keep ST native top-bar drawer UI & background intact; only ensure z-index & pointer-events above shell */
body.str-reading.str-hide-top #top-bar .drawer-content.openDrawer,
body.str-reading.str-hide-top #top-settings-holder .drawer-content.openDrawer,
body.str-reading.str-hide-top #rightNavHolder .drawer-content.openDrawer {
  pointer-events: auto !important;
  z-index: 9580 !important;
}
body.str-reading.str-mode-pure #top-bar .drawer-content.openDrawer,
body.str-reading.str-mode-pure #top-settings-holder .drawer-content.openDrawer,
body.str-reading.str-mode-pure #rightNavHolder .drawer-content.openDrawer {
  background: rgb(from var(--SmartThemeBlurTintColor, #1e1e24) r g b / 0.96) !important;
}

body.str-reading.str-hide-bot:not(.str-bot-open) #form_sheld {
  display: none !important;
  pointer-events: none !important;
}
body.str-reading.str-hide-bot.str-bot-open #form_sheld {
  display: block !important;
  position: fixed !important;
  left: 0 !important;
  right: 0 !important;
  bottom: 0 !important;
  width: 100% !important;
  max-width: 760px !important;
  height: auto !important;
  margin: 0 auto !important;
  z-index: 9350 !important;
  pointer-events: auto !important;
}
body.str-reading.str-mode-pure.str-bot-open #send_form {
  background: var(--str-bot-bg, var(--str-paper, #f3efe6)) !important;
  border-radius: 16px 16px 0 0 !important;
  border-top: 1px solid color-mix(in srgb, var(--str-bot-ink, #322d26) 15%, transparent) !important;
  padding: 8px 10px calc(8px + var(--str-sab, 0px)) !important;
}
body.str-reading.str-mode-pure.str-bot-open #send_textarea,
body.str-reading.str-mode-pure.str-bot-open #send_form :is(i, #send_but, #mes_stop, #options_button, #extensionsMenuButton) {
  color: var(--str-bot-ink, var(--str-ink, #322d26)) !important;
}

/* === GPU Page-Turn Overlay & Curl Simulation === */
body.str-reading.str-mode-pure.str-turning #chat {
  will-change: transform !important;
  backface-visibility: hidden !important;
  -webkit-backface-visibility: hidden !important;
}
.str-turn-layer {
  position: absolute !important;
  inset: 0 !important;
  z-index: 80 !important;
  pointer-events: none !important;
  overflow: hidden !important;
  contain: strict !important;
  isolation: isolate !important;
}
.str-turn-layer.is-under {
  z-index: 2 !important;
}
.str-curl-mask {
  position: absolute;
  inset: 0;
  overflow: hidden;
  will-change: transform;
  contain: layout style paint;
  backface-visibility: hidden;
  -webkit-backface-visibility: hidden;
  transform: translate3d(0, 0, 0);
}
.str-turn-leaf {
  position: absolute !important;
  inset: 0 !important;
  overflow: hidden !important;
  background-color: var(--str-mid-bg, var(--str-paper, #f3efe6));
  background-image: var(--str-bg-img, none);
  background-position: center;
  background-size: cover;
  background-repeat: no-repeat;
  will-change: transform !important;
  backface-visibility: hidden !important;
  -webkit-backface-visibility: hidden !important;
  transform: translate3d(0, 0, 0);
}
.str-turn-leaf.is-cover-shadow {
  box-shadow: 6px 0 22px rgba(0, 0, 0, 0.16) !important;
}
.str-slide-shadow {
  position: absolute;
  top: 0;
  bottom: 0;
  width: 28px;
  pointer-events: none;
  will-change: opacity;
  transform: translate3d(0, 0, 0);
  backface-visibility: hidden;
  -webkit-backface-visibility: hidden;
}
.str-slide-shadow.is-right {
  left: 100%;
  background: linear-gradient(to right, rgba(0, 0, 0, 0.28), transparent);
}
.str-slide-shadow.is-left {
  left: -28px;
  background: linear-gradient(to right, transparent, rgba(0, 0, 0, 0.28));
}
.str-sim-front {
  position: absolute !important;
  inset: 0 !important;
  z-index: 82 !important;
  contain: style;
}
.str-sim-under {
  position: absolute !important;
  inset: 0 !important;
  z-index: 80 !important;
  contain: style;
}
.str-sim-back {
  position: absolute;
  inset: 0;
  overflow: hidden;
  pointer-events: none;
  z-index: 83;
  contain: style;
}
.str-sim-back-bg {
  position: absolute;
  inset: 0;
  background-color: color-mix(in srgb, var(--str-mid-bg, var(--str-paper, #f3efe6)) 96%, var(--str-ink, #322d26) 4%);
}
.str-sim-back-mirror {
  position: absolute;
  inset: 0;
  transform-origin: 0 0;
  opacity: 0.36;
  pointer-events: none;
  will-change: transform;
}
body.str-reading.str-mode-pure .str-sim-back-mirror > .str-chat-clone {
  background: transparent !important;
  background-image: none !important;
}
.str-curl-flap-outer,
.str-curl-flap-inner {
  position: absolute;
  inset: 0;
  overflow: hidden;
  pointer-events: none;
  will-change: transform;
  contain: layout style paint;
  backface-visibility: hidden;
  -webkit-backface-visibility: hidden;
  transform: translate3d(0, 0, 0);
}
.str-curl-back-paper {
  position: absolute;
  inset: 0;
  background-color: color-mix(in srgb, var(--str-mid-bg, var(--str-paper, #f3efe6)) 95%, var(--str-ink, #322d26) 5%);
}
.str-curl-back-sheen {
  position: absolute;
  top: 0;
  bottom: 0;
  left: 0;
  width: 100px;
  transform-origin: left center;
  pointer-events: none;
  will-change: transform;
  background-image: linear-gradient(to right, rgba(0,0,0,0.08) 0%, rgba(255,255,255,0.08) 12%, rgba(255,255,255,0.22) 48%, rgba(255,255,255,0.06) 78%, rgba(0,0,0,0.04) 91%, rgba(0,0,0,0.14) 100%);
}
.str-curl-fold {
  position: absolute;
  top: 0;
  bottom: 0;
  left: 0;
  width: 0;
  pointer-events: none;
  will-change: transform;
  transform: translate3d(0, 0, 0);
}
.str-curl-back-shadow {
  position: absolute;
  top: 0;
  bottom: 0;
  right: 0;
  width: 24px;
  background: linear-gradient(to left, rgba(18,14,10,0.16) 0%, rgba(18,14,10,0.05) 46%, transparent 100%);
  will-change: transform, opacity;
}
.str-curl-shadow {
  position: absolute;
  top: 0;
  bottom: 0;
  left: 0;
  width: 52px;
  background: linear-gradient(to right, rgba(18,14,10,0.24) 0%, rgba(18,14,10,0.09) 36%, rgba(18,14,10,0.02) 70%, transparent 100%);
  will-change: opacity;
}
body.str-reading.str-turning #chat .mes_text *,
.str-turn-layer .mes_text * {
  animation-play-state: paused !important;
  transition: none !important;
  backdrop-filter: none !important;
  -webkit-backdrop-filter: none !important;
  filter: none !important;
}
`;
}
