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
body.str-reading #chat > :not(.str-active):not(#str-header):not(#str-footer):not(#str-badge):not(.str-turn-layer) {
  display: none !important;
}

#str-header, #str-footer, #str-badge {
  display: none;
}

/* Active message horizontal column viewport (unified for both modes) */
body.str-reading #chat > .mes.str-active .mes_text {
  column-count: auto !important;
  column-width: var(--str-col-w, 300px) !important;
  column-gap: ${COL_GAP}px !important;
  column-fill: auto !important;
  overflow-x: hidden !important;
  overflow-y: hidden !important;
  box-sizing: border-box !important;
  touch-action: pan-y;
}

body.str-reading.str-scroll-mode #chat > .mes.str-active .mes_text {
  column-count: auto !important;
  column-width: auto !important;
  column-gap: 0 !important;
  overflow-x: hidden !important;
  overflow-y: auto !important;
  -webkit-overflow-scrolling: touch !important;
  overscroll-behavior-y: contain !important;
  scrollbar-width: none !important;
  -ms-overflow-style: none !important;
}
body.str-reading.str-scroll-mode #chat > .mes.str-active .mes_text::-webkit-scrollbar {
  display: none !important;
  width: 0 !important;
  height: 0 !important;
}

body.str-reading #chat > .mes.str-active .mes_text img {
  max-width: 100% !important;
  max-height: 55dvh !important;
  object-fit: contain !important;
}
body.str-reading #chat > .mes.str-active .mes_text pre {
  white-space: pre-wrap !important;
  overflow-wrap: anywhere !important;
}

/* Tool call compact mode */
body.str-reading.str-tc-compact #chat > .mes.str-active.str-is-toolcall .mesAvatarWrapper,
body.str-reading.str-tc-compact #chat > .mes.str-active.str-is-toolcall .ch_name {
  display: none !important;
}

/* === Mode 1: Theme-Preserving Mode (保留美化) === */
body.str-reading.str-mode-theme #chat {
  position: relative !important;
  display: flex !important;
  flex-direction: column !important;
  overflow: hidden !important;
}

body.str-reading.str-mode-theme #chat > .mes.str-active {
  flex: 1 1 auto !important;
  min-height: 0 !important;
  height: 100% !important;
  max-height: 100% !important;
  overflow: hidden !important;
  box-sizing: border-box !important;
}

body.str-reading.str-mode-theme #chat > .mes.str-active .mes_block {
  flex: 1 1 auto !important;
  min-width: 0 !important;
  min-height: 0 !important;
  height: 100% !important;
  max-height: 100% !important;
  display: flex !important;
  flex-direction: column !important;
  overflow: hidden !important;
  box-sizing: border-box !important;
}

body.str-reading.str-mode-theme #chat > .mes.str-active .mes_text {
  flex: 1 1 auto !important;
  min-height: 0 !important;
  height: 100% !important;
  max-height: 100% !important;
  width: 100% !important;
}

body.str-reading.str-mode-theme.str-show-badge #str-badge {
  position: absolute !important;
  right: 12px !important;
  bottom: 8px !important;
  z-index: 15 !important;
  display: inline-flex !important;
  align-items: center !important;
  gap: 6px !important;
  padding: 3px 10px !important;
  border-radius: 999px !important;
  background: rgb(from var(--SmartThemeChatTintColor, #1e1e24) r g b / 0.88) !important;
  border: 1px solid var(--SmartThemeBorderColor, rgba(255,255,255,0.14)) !important;
  color: var(--SmartThemeBodyColor, #e8e8e8) !important;
  font-size: 11px !important;
  line-height: 1.4 !important;
  font-variant-numeric: tabular-nums !important;
  opacity: 0.78 !important;
  cursor: pointer !important;
  user-select: none !important;
  -webkit-user-select: none !important;
}

/* === Mode 2: Pure Book Mode (纯净书页) & Theme Fullscreen === */
html.str-lock,
body.str-reading.str-fullscreen-shell {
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

body.str-reading.str-fullscreen-shell #sheld {
  position: fixed !important;
  inset: 0 !important;
  width: 100vw !important;
  max-width: none !important;
  height: 100dvh !important;
  max-height: none !important;
  margin: 0 !important;
  padding: 0 !important;
  border: 0 !important;
  transform: none !important;
  clip-path: none !important;
  overflow: hidden !important;
  z-index: 40 !important;
  display: block !important;
  box-sizing: border-box !important;
}

body.str-reading.str-mode-pure #sheld {
  background: var(--str-top-bg, var(--str-paper, #f3efe6)) !important;
}

body.str-reading.str-mode-pure #chat {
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
}

body.str-reading.str-mode-pure #chat > #str-header {
  grid-row: 1 !important;
  grid-column: 1 !important;
  display: flex !important;
  align-items: center !important;
  justify-content: space-between !important;
  gap: 8px !important;
  width: min(100%, 760px) !important;
  min-height: 28px !important;
  margin: 0 auto !important;
  z-index: 5 !important;
  color: var(--str-ink, #322d26) !important;
}

body.str-reading.str-mode-pure #str-heading {
  flex: 1 !important;
  min-width: 0 !important;
  overflow: hidden !important;
  text-overflow: ellipsis !important;
  white-space: nowrap !important;
  font-size: 12.5px !important;
  letter-spacing: 0.04em !important;
  opacity: 0.58 !important;
}

body.str-reading.str-mode-pure #str-head-gear {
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

body.str-reading.str-mode-pure #chat > #str-footer {
  grid-row: 3 !important;
  grid-column: 1 !important;
  display: flex !important;
  align-items: center !important;
  justify-content: space-between !important;
  gap: 8px !important;
  width: min(100%, 760px) !important;
  height: 24px !important;
  margin: 0 auto !important;
  font-size: 11.5px !important;
  letter-spacing: 0.04em !important;
  color: var(--str-ink, #322d26) !important;
  opacity: 0.56 !important;
  font-variant-numeric: tabular-nums !important;
}

#str-scroll-nav {
  display: none !important;
  align-items: center;
  gap: 8px;
}
body.str-reading.str-mode-pure.str-scroll-mode #str-scroll-nav {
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
#str-scroll-nav button:disabled {
  opacity: 0.32 !important;
  cursor: default !important;
}

body.str-reading.str-mode-pure #chat > .mes.str-active {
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

body.str-reading.str-mode-pure #chat > .mes.str-active::before,
body.str-reading.str-mode-pure #chat > .mes.str-active::after,
body.str-reading.str-mode-pure #chat > .mes.str-active .mes_block::before,
body.str-reading.str-mode-pure #chat > .mes.str-active .mes_block::after,
body.str-reading.str-mode-pure #chat > .mes.str-active > :not(.mes_block),
body.str-reading.str-mode-pure #chat > .mes.str-active .mes_block > :not(.mes_text) {
  display: none !important;
}

body.str-reading.str-mode-pure #chat > .mes.str-active .mes_block {
  display: block !important;
  width: 100% !important;
  height: 100% !important;
  min-width: 0 !important;
  min-height: 0 !important;
  padding: 0 !important;
  margin: 0 !important;
  border: 0 !important;
  background: transparent !important;
  box-shadow: none !important;
  overflow: hidden !important;
}

body.str-reading.str-mode-pure #chat > .mes.str-active .mes_text {
  display: block !important;
  width: 100% !important;
  height: 100% !important;
  padding: 0 !important;
  margin: 0 !important;
  border: 0 !important;
  background: transparent !important;
  box-shadow: none !important;
  font-size: var(--str-font-size, 17px) !important;
  line-height: var(--str-line-height, 1.85) !important;
  text-align: var(--str-text-align, justify) !important;
  color: var(--str-ink, #322d26) !important;
  text-shadow: none !important;
  overflow-wrap: anywhere !important;
}

body.str-reading.str-mode-pure #chat > .mes.str-active .mes_text p {
  margin: 0 0 var(--str-para-gap, 0.9em) 0 !important;
  text-indent: var(--str-text-indent, 0em) !important;
  font-size: inherit !important;
  line-height: inherit !important;
  color: inherit !important;
}

body.str-reading.str-mode-pure #chat > .mes.str-active .mes_text q,
body.str-reading.str-mode-pure #chat > .mes.str-active .mes_text blockquote,
body.str-reading.str-mode-pure #chat > .mes.str-active .mes_text blockquote p {
  color: var(--str-quote, var(--str-ink, #322d26)) !important;
}

/* === Fullscreen Top & Bottom Bar Reveal (Pure Mode / Theme Fullscreen) === */
body.str-reading.str-fullscreen-shell:not(.str-top-open) #top-bar {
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
body.str-reading.str-fullscreen-shell:not(.str-top-open) #top-settings-holder {
  height: 0 !important;
  overflow: visible !important;
  pointer-events: none !important;
}
body.str-reading.str-fullscreen-shell:not(.str-top-open) #top-bar .drawer-toggle,
body.str-reading.str-fullscreen-shell:not(.str-top-open) #top-settings-holder > .drawer > .drawer-toggle {
  display: none !important;
}

body.str-reading.str-fullscreen-shell.str-top-open #top-bar {
  position: fixed !important;
  top: var(--str-vtop, 0px) !important;
  left: 0 !important;
  right: 0 !important;
  height: calc(var(--topBarBlockSize, 42px) + var(--str-sat, 0px)) !important;
  min-height: calc(42px + var(--str-sat, 0px)) !important;
  padding-top: var(--str-sat, 0px) !important;
  box-sizing: border-box !important;
  background: rgb(from var(--SmartThemeChatTintColor, #222228) r g b / 0.96) !important;
  border-bottom: 1px solid var(--SmartThemeBorderColor, rgba(255,255,255,0.14)) !important;
  z-index: 9380 !important;
}
body.str-reading.str-mode-pure.str-top-open #top-bar {
  background: var(--str-top-bg, var(--str-paper, #f3efe6)) !important;
}
body.str-reading.str-fullscreen-shell.str-top-open #top-settings-holder {
  position: fixed !important;
  top: calc(var(--str-vtop, 0px) + var(--str-sat, 0px)) !important;
  left: 0 !important;
  right: 0 !important;
  height: var(--topBarBlockSize, 42px) !important;
  pointer-events: auto !important;
  z-index: 9390 !important;
}
body.str-reading.str-fullscreen-shell.str-top-open #top-settings-holder > .drawer > .drawer-toggle {
  display: flex !important;
}
body.str-reading.str-mode-pure #top-settings-holder .drawer-icon {
  color: var(--str-top-ink, var(--str-ink, #322d26)) !important;
}
body.str-reading.str-fullscreen-shell #top-bar .drawer-content.openDrawer,
body.str-reading.str-fullscreen-shell #top-settings-holder .drawer-content.openDrawer,
body.str-reading.str-fullscreen-shell #rightNavHolder .drawer-content.openDrawer {
  display: block !important;
  pointer-events: auto !important;
  position: fixed !important;
  top: calc(var(--str-vtop, 0px) + var(--str-sat, 0px) + 46px) !important;
  left: 0 !important;
  right: 0 !important;
  margin: 0 auto !important;
  width: min(94vw, 760px) !important;
  max-height: calc(var(--str-vh, 100dvh) - var(--str-sat, 0px) - var(--str-sab, 0px) - 58px) !important;
  border-radius: 14px !important;
  overflow-y: auto !important;
  z-index: 9580 !important;
}

body.str-reading.str-fullscreen-shell:not(.str-bot-open) #form_sheld {
  display: none !important;
  pointer-events: none !important;
}
body.str-reading.str-fullscreen-shell.str-bot-open #form_sheld {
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

/* === GPU Page-Turn Overlay === */
.str-turn-layer {
  position: absolute !important;
  inset: 0 !important;
  z-index: 60 !important;
  pointer-events: none !important;
  overflow: hidden !important;
  contain: strict !important;
  isolation: isolate !important;
}
.str-turn-layer.is-under {
  z-index: 1 !important;
}
.str-turn-leaf {
  position: absolute !important;
  inset: 0 !important;
  overflow: hidden !important;
  will-change: transform, opacity !important;
  backface-visibility: hidden !important;
  -webkit-backface-visibility: hidden !important;
  transform: translate3d(0, 0, 0);
}
.str-turn-leaf.is-cover-shadow {
  box-shadow: 6px 0 20px rgba(0, 0, 0, 0.16) !important;
}
.str-turn-layer .mes_text * {
  animation: none !important;
  transition: none !important;
  backdrop-filter: none !important;
  -webkit-backdrop-filter: none !important;
}
`;
}
