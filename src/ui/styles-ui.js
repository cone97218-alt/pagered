// Mobile-first compact sheet UI styles (zero backdrop-filter, synchronous open transition)

function buildUiCss() {
  return `
#${PANEL_ROOT_ID},
#${MODAL_ROOT_ID} {
  --str-ui-bg: rgb(from var(--SmartThemeChatTintColor, #f7f4ef) r g b / 0.98);
  --str-ui-card: rgba(255, 255, 255, 0.72);
  --str-ui-subtle: rgba(120, 108, 94, 0.10);
  --str-ui-subtle-act: #ffffff;
  --str-ui-fg: var(--SmartThemeBodyColor, #2c2620);
  --str-ui-fg2: color-mix(in srgb, var(--str-ui-fg) 72%, transparent);
  --str-ui-muted: color-mix(in srgb, var(--str-ui-fg) 48%, transparent);
  --str-ui-border: var(--SmartThemeBorderColor, rgba(120, 108, 94, 0.18));
  --str-ui-accent: #7f664e;
  --str-ui-accent-fg: #fffdf9;
  --str-ui-danger: #c64b40;
  --str-ui-shadow: 0 -8px 28px rgba(0, 0, 0, 0.16);
  position: fixed !important;
  inset: 0 !important;
  width: 100vw !important;
  height: 100dvh !important;
  z-index: 2147483000 !important;
  display: none;
  align-items: flex-end;
  justify-content: center;
  background: rgba(16, 14, 12, 0.44);
  opacity: 0;
  transition: opacity 0.18s ease;
  box-sizing: border-box !important;
  font-family: -apple-system, BlinkMacSystemFont, "PingFang SC", "Helvetica Neue", sans-serif !important;
}

#${MODAL_ROOT_ID} {
  z-index: 2147483100 !important;
  align-items: center;
  padding: 16px;
}

#${PANEL_ROOT_ID}[data-str-ui-skin="theme"],
#${MODAL_ROOT_ID}[data-str-ui-skin="theme"] {
  --str-ui-bg: color-mix(in srgb, var(--SmartThemeBlurTintColor, #24252d) 92%, #24252d);
  --str-ui-card: color-mix(in srgb, var(--SmartThemeBodyColor, #ffffff) 6%, transparent);
  --str-ui-subtle: color-mix(in srgb, var(--SmartThemeBodyColor, #ffffff) 9%, transparent);
  --str-ui-subtle-act: color-mix(in srgb, var(--SmartThemeBodyColor, #ffffff) 18%, transparent);
  --str-ui-fg: var(--SmartThemeBodyColor, #eaeaea);
  --str-ui-fg2: color-mix(in srgb, var(--SmartThemeBodyColor, #eaeaea) 75%, transparent);
  --str-ui-muted: color-mix(in srgb, var(--SmartThemeBodyColor, #eaeaea) 50%, transparent);
  --str-ui-border: var(--SmartThemeBorderColor, rgba(255, 255, 255, 0.16));
  --str-ui-accent: var(--SmartThemeUnderlineColor, var(--SmartThemeQuoteColor, #7f8ea3));
  --str-ui-accent-fg: #ffffff;
}

#${PANEL_ROOT_ID}[data-str-ui-skin="light"],
#${MODAL_ROOT_ID}[data-str-ui-skin="light"] {
  --str-ui-bg: #f6f7f9;
  --str-ui-card: #ffffff;
  --str-ui-subtle: rgba(28, 34, 42, 0.06);
  --str-ui-subtle-act: #ffffff;
  --str-ui-fg: #1f242b;
  --str-ui-fg2: #4b5563;
  --str-ui-muted: #7c8594;
  --str-ui-border: rgba(28, 34, 42, 0.12);
  --str-ui-accent: #4c6ef5;
  --str-ui-accent-fg: #ffffff;
}

#${PANEL_ROOT_ID}[data-str-ui-skin="warm"],
#${MODAL_ROOT_ID}[data-str-ui-skin="warm"] {
  --str-ui-bg: #f4efe6;
  --str-ui-card: #faf7f1;
  --str-ui-subtle: rgba(96, 78, 58, 0.09);
  --str-ui-subtle-act: #fffdf9;
  --str-ui-fg: #322a22;
  --str-ui-fg2: #5d4f41;
  --str-ui-muted: #8a7b6c;
  --str-ui-border: rgba(96, 78, 58, 0.16);
  --str-ui-accent: #8b6848;
  --str-ui-accent-fg: #fffdf9;
}

#${PANEL_ROOT_ID}[data-str-ui-skin="dark"],
#${MODAL_ROOT_ID}[data-str-ui-skin="dark"] {
  --str-ui-bg: #23252c;
  --str-ui-card: #2c2f38;
  --str-ui-subtle: rgba(255, 255, 255, 0.08);
  --str-ui-subtle-act: #393d48;
  --str-ui-fg: #e7e9ee;
  --str-ui-fg2: #b9becb;
  --str-ui-muted: #858c9c;
  --str-ui-border: rgba(255, 255, 255, 0.12);
  --str-ui-accent: #7a92b8;
  --str-ui-accent-fg: #ffffff;
}

#${PANEL_ROOT_ID}[data-str-ui-skin="pure"],
#${MODAL_ROOT_ID}[data-str-ui-skin="pure"] {
  --str-ui-bg: var(--str-paper, #f3efe6);
  --str-ui-card: color-mix(in srgb, var(--str-ink, #322d26) 5%, var(--str-paper, #f3efe6));
  --str-ui-subtle: color-mix(in srgb, var(--str-ink, #322d26) 9%, transparent);
  --str-ui-subtle-act: var(--str-paper, #f3efe6);
  --str-ui-fg: var(--str-ink, #322d26);
  --str-ui-fg2: color-mix(in srgb, var(--str-ink, #322d26) 76%, transparent);
  --str-ui-muted: color-mix(in srgb, var(--str-ink, #322d26) 52%, transparent);
  --str-ui-border: color-mix(in srgb, var(--str-ink, #322d26) 16%, transparent);
  --str-ui-accent: var(--str-quote, #7c5c3e);
  --str-ui-accent-fg: var(--str-paper, #f3efe6);
}

#${PANEL_ROOT_ID}.is-visible,
#${MODAL_ROOT_ID}.is-visible {
  display: flex !important;
}

#${PANEL_ROOT_ID}.is-open,
#${MODAL_ROOT_ID}.is-open {
  opacity: 1;
}

#${PANEL_ROOT_ID} *,
#${MODAL_ROOT_ID} * {
  box-sizing: border-box;
}

#${PANEL_ROOT_ID} i.fa-regular,
#${MODAL_ROOT_ID} i.fa-regular {
  font-family: "Font Awesome 6 Free" !important;
  font-weight: 400 !important;
}

.str-sheet {
  width: min(460px, 100vw);
  max-height: 82dvh;
  background: var(--str-ui-bg);
  color: var(--str-ui-fg);
  border-top: 1px solid var(--str-ui-border);
  border-radius: 22px 22px 0 0;
  box-shadow: var(--str-ui-shadow);
  display: flex;
  flex-direction: column;
  overflow: hidden;
  transform: translate3d(0, 24px, 0);
  transition: transform 0.2s cubic-bezier(0.22, 1, 0.36, 1);
}

#${PANEL_ROOT_ID}.is-open .str-sheet {
  transform: translate3d(0, 0, 0);
}

@media (min-width: 721px) {
  #${PANEL_ROOT_ID} {
    align-items: center;
    padding: 20px;
  }
  .str-sheet {
    border: 1px solid var(--str-ui-border);
    border-radius: 20px;
    max-height: 80dvh;
    transform: translate3d(0, 12px, 0) scale(0.98);
  }
  #${PANEL_ROOT_ID}.is-open .str-sheet {
    transform: translate3d(0, 0, 0) scale(1);
  }
}

.str-handle {
  width: 34px;
  height: 4px;
  border-radius: 99px;
  background: var(--str-ui-border);
  margin: 10px auto 4px;
  flex-shrink: 0;
}

.str-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  padding: 6px 16px 10px;
  flex-shrink: 0;
}

.str-title {
  font-size: 15px;
  font-weight: 600;
  color: var(--str-ui-fg);
  letter-spacing: 0.03em;
  white-space: nowrap;
}

.str-head-right {
  display: flex;
  align-items: center;
  gap: 6px;
  flex-shrink: 0;
}

.str-pill-toggle {
  border: 0;
  border-radius: 999px;
  padding: 5px 13px;
  font-size: 12px;
  font-weight: 600;
  cursor: pointer;
  background: var(--str-ui-subtle);
  color: var(--str-ui-fg2);
  transition: background 0.15s ease, color 0.15s ease;
}

.str-pill-toggle.is-on {
  background: var(--str-ui-accent);
  color: var(--str-ui-accent-fg);
}

.str-icon-btn {
  width: 30px;
  height: 30px;
  border-radius: 50%;
  border: 1px solid var(--str-ui-border);
  background: var(--str-ui-card);
  color: var(--str-ui-fg2);
  display: inline-flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  font-size: 12.5px;
  padding: 0;
}

.str-tabs {
  display: grid;
  grid-auto-flow: column;
  grid-auto-columns: 1fr;
  gap: 4px;
  margin: 0 16px 10px;
  padding: 3px;
  border-radius: 999px;
  background: var(--str-ui-subtle);
  flex-shrink: 0;
}

.str-tab {
  border: 0;
  border-radius: 999px;
  padding: 6px 4px;
  background: transparent;
  color: var(--str-ui-muted);
  font-size: 12.5px;
  font-weight: 500;
  cursor: pointer;
}

.str-tab.is-active {
  background: var(--str-ui-subtle-act);
  color: var(--str-ui-fg);
  font-weight: 600;
  box-shadow: 0 1px 4px rgba(0, 0, 0, 0.08);
}

.str-body {
  flex: 1 1 auto;
  overflow-y: auto;
  overflow-x: hidden;
  padding: 2px 16px calc(18px + env(safe-area-inset-bottom, 0px));
  scrollbar-width: none;
}
.str-body::-webkit-scrollbar {
  display: none;
}

.str-pane {
  display: none;
  flex-direction: column;
  gap: 12px;
}
.str-pane.is-active {
  display: flex;
}

.str-sec-label {
  font-size: 11.5px;
  color: var(--str-ui-muted);
  margin: 0 0 6px 2px;
  letter-spacing: 0.04em;
}

.str-card {
  background: var(--str-ui-card);
  border: 1px solid var(--str-ui-border);
  border-radius: 15px;
  padding: 10px 14px;
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.str-row {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
  min-height: 28px;
  font-size: 13px;
  color: var(--str-ui-fg);
}

.str-seg {
  display: grid;
  gap: 4px;
  padding: 3px;
  border-radius: 12px;
  background: var(--str-ui-subtle);
}
.str-seg-2 { grid-template-columns: repeat(2, 1fr); }
.str-seg-3 { grid-template-columns: repeat(3, 1fr); }

.str-seg-btn {
  border: 0;
  border-radius: 9px;
  padding: 7px 6px;
  background: transparent;
  color: var(--str-ui-muted);
  font-size: 12.5px;
  font-weight: 500;
  cursor: pointer;
  white-space: nowrap;
}
.str-seg-btn.is-active {
  background: var(--str-ui-subtle-act);
  color: var(--str-ui-fg);
  font-weight: 600;
  box-shadow: 0 1px 4px rgba(0, 0, 0, 0.08);
}

.str-inline-seg {
  display: inline-grid;
  grid-auto-flow: column;
  gap: 3px;
  padding: 2px;
  border-radius: 999px;
  background: var(--str-ui-subtle);
}
.str-inline-seg button {
  border: 0;
  border-radius: 999px;
  padding: 4px 10px;
  background: transparent;
  color: var(--str-ui-muted);
  font-size: 11.5px;
  cursor: pointer;
}
.str-inline-seg button.is-active {
  background: var(--str-ui-subtle-act);
  color: var(--str-ui-fg);
  font-weight: 600;
}
.str-inline-seg-wrap {
  display: inline-flex;
  flex-wrap: wrap;
  justify-content: flex-end;
  border-radius: 14px;
  row-gap: 2px;
}
.str-inline-seg-wrap button {
  padding: 4px 8px;
}

.str-stepper {
  display: inline-flex;
  align-items: center;
  gap: 4px;
  padding: 2px;
  border-radius: 999px;
  background: var(--str-ui-subtle);
}
.str-stepper button {
  width: 26px;
  height: 24px;
  border: 0;
  border-radius: 50%;
  background: var(--str-ui-subtle-act);
  color: var(--str-ui-fg);
  font-size: 13px;
  cursor: pointer;
  display: inline-flex;
  align-items: center;
  justify-content: center;
}
.str-stepper span {
  min-width: 44px;
  text-align: center;
  font-size: 12px;
  font-variant-numeric: tabular-nums;
}

/* Shield custom switch from SillyTavern global checkbox ::before checkmark */
.str-switch {
  position: relative !important;
  width: 40px !important;
  height: 22px !important;
  min-width: 40px !important;
  margin: 0 !important;
  padding: 0 !important;
  appearance: none !important;
  -webkit-appearance: none !important;
  border-radius: 999px !important;
  border: 1px solid var(--str-ui-border) !important;
  background: var(--str-ui-subtle) !important;
  outline: none !important;
  cursor: pointer !important;
  transition: background 0.15s ease !important;
}
.str-switch::before,
.str-switch:checked::before {
  content: none !important;
  display: none !important;
}
.str-switch::after {
  content: "" !important;
  position: absolute !important;
  top: 2px !important;
  left: 2px !important;
  width: 16px !important;
  height: 16px !important;
  border-radius: 50% !important;
  background: #ffffff !important;
  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.2) !important;
  transition: transform 0.15s ease !important;
}
.str-switch:checked {
  background: var(--str-ui-accent) !important;
  border-color: var(--str-ui-accent) !important;
}
.str-switch:checked::after {
  transform: translateX(18px) !important;
}

.str-paper-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 8px;
}
.str-paper-card {
  border: 1px solid var(--str-ui-border);
  border-radius: 13px;
  padding: 10px;
  text-align: left;
  cursor: pointer;
  background: var(--p-bg);
  color: var(--p-fg);
  display: flex;
  flex-direction: column;
  gap: 2px;
}
.str-paper-card.is-active {
  outline: 2px solid var(--str-ui-accent);
  outline-offset: 1px;
}
.str-paper-card strong {
  font-size: 14px;
  font-weight: 600;
}
.str-paper-card span {
  font-size: 11px;
  opacity: 0.78;
}

.str-hex-box {
  display: inline-flex;
  align-items: center;
  gap: 3px;
  padding: 3px 9px;
  border-radius: 8px;
  background: var(--str-ui-subtle);
  border: 1px solid var(--str-ui-border);
}
.str-hex-box span {
  font-size: 11.5px;
  color: var(--str-ui-muted);
  font-family: ui-monospace, Menlo, monospace;
}
.str-hex-box input {
  width: 68px !important;
  height: 20px !important;
  border: 0 !important;
  background: transparent !important;
  color: var(--str-ui-fg) !important;
  font-size: 12px !important;
  font-family: ui-monospace, Menlo, monospace !important;
  outline: none !important;
  box-shadow: none !important;
  padding: 0 !important;
  margin: 0 !important;
}

.str-bg-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 8px;
}
.str-bg-tile {
  position: relative;
  aspect-ratio: 4 / 3;
  border-radius: 12px;
  border: 1px solid var(--str-ui-border);
  background: var(--str-ui-subtle) center / cover no-repeat;
  cursor: pointer;
  overflow: hidden;
}
.str-bg-tile.is-active {
  outline: 2px solid var(--str-ui-accent);
  outline-offset: 1px;
}
.str-bg-del {
  position: absolute;
  top: 4px;
  right: 4px;
  width: 20px;
  height: 20px;
  border-radius: 50%;
  border: 0;
  background: rgba(24, 20, 18, 0.72);
  color: #ffffff;
  font-size: 11px;
  cursor: pointer;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  padding: 0;
}
.str-bg-add {
  aspect-ratio: 4 / 3;
  border-radius: 12px;
  border: 1.5px dashed var(--str-ui-border);
  background: var(--str-ui-card);
  color: var(--str-ui-muted);
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 4px;
  font-size: 11.5px;
  cursor: pointer;
}

.str-text-input,
.str-select {
  width: 100% !important;
  padding: 7px 10px !important;
  border-radius: 10px !important;
  border: 1px solid var(--str-ui-border) !important;
  background: var(--str-ui-subtle) !important;
  color: var(--str-ui-fg) !important;
  font-size: 12px !important;
  outline: none !important;
  box-shadow: none !important;
}
.str-select {
  width: auto !important;
  min-width: 112px;
  max-width: 170px;
  padding: 5px 8px !important;
}
.str-font-bar {
  display: flex;
  align-items: center;
  gap: 6px;
  width: 100%;
}
.str-font-trigger {
  flex: 1;
  min-width: 0;
  height: 32px;
  padding: 0 10px;
  border-radius: 10px;
  border: 1px solid var(--str-ui-border);
  background: var(--str-ui-subtle);
  color: var(--str-ui-fg);
  font-size: 12.5px;
  display: inline-flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  cursor: pointer;
}
.str-font-trigger-name {
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
  font-weight: 500;
}
.str-font-trigger-right {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  flex-shrink: 0;
  color: var(--str-ui-muted);
  font-size: 11px;
}
.str-font-cat-tag {
  padding: 1px 6px;
  border-radius: 999px;
  background: var(--str-ui-card);
  border: 1px solid var(--str-ui-border);
  color: var(--str-ui-fg2);
  font-size: 10.5px;
  line-height: 1.4;
}
.str-mini-btn {
  width: 28px;
  height: 28px;
  border-radius: 8px;
  border: 1px solid var(--str-ui-border);
  background: var(--str-ui-subtle);
  color: var(--str-ui-fg2);
  display: inline-flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  font-size: 12px;
  flex-shrink: 0;
  padding: 0;
}
.str-mini-btn.is-danger {
  color: var(--str-ui-danger);
}
.str-textarea {
  width: 100% !important;
  min-height: 84px;
  padding: 8px 10px !important;
  border-radius: 10px !important;
  border: 1px solid var(--str-ui-border) !important;
  background: var(--str-ui-subtle) !important;
  color: var(--str-ui-fg) !important;
  font-size: 12px !important;
  font-family: ui-monospace, Menlo, monospace !important;
  resize: vertical;
  outline: none !important;
}
.str-field-stack {
  display: flex;
  flex-direction: column;
  gap: 8px;
  margin-bottom: 14px;
}

.str-ghost-btn {
  width: 100%;
  padding: 9px 12px;
  border-radius: 12px;
  border: 1px solid var(--str-ui-border);
  background: var(--str-ui-card);
  color: var(--str-ui-fg2);
  font-size: 12.5px;
  cursor: pointer;
}
.str-ghost-btn.is-danger {
  color: var(--str-ui-danger);
}

/* Pure header button editor */
.str-hbtn-row {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  min-height: 30px;
  font-size: 12.5px;
  color: var(--str-ui-fg);
}
.str-hbtn-name {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  min-width: 0;
}
.str-hbtn-name > span {
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}
.str-hbtn-name > i {
  width: 16px;
  text-align: center;
  color: var(--str-ui-muted);
  flex-shrink: 0;
}
.str-hbtn-glyph {
  width: 16px;
  text-align: center;
  font-size: 11.5px;
  font-weight: 600;
  color: var(--str-ui-muted);
  flex-shrink: 0;
}
.str-hbtn-ops {
  display: inline-flex;
  align-items: center;
  gap: 4px;
  flex-shrink: 0;
}
.str-hbtn-op {
  width: 26px;
  height: 24px;
  border: 0;
  border-radius: 7px;
  background: var(--str-ui-subtle);
  color: var(--str-ui-fg2);
  font-size: 11px;
  cursor: pointer;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  padding: 0;
}
.str-hbtn-op:disabled {
  opacity: 0.3;
  cursor: default;
}
.str-hbtn-op[data-hbtn="del"] {
  color: var(--str-ui-danger);
}
.str-hbtn-empty {
  font-size: 12px;
  color: var(--str-ui-muted);
  line-height: 1.5;
}
.str-hbtn-add {
  margin-top: 8px;
}

/* Header action picker */
.str-hp-card {
  width: min(380px, 92vw);
  max-height: min(68dvh, 560px);
  background: var(--str-ui-bg);
  color: var(--str-ui-fg);
  border: 1px solid var(--str-ui-border);
  border-radius: 18px;
  padding: 14px 14px 12px;
  box-shadow: 0 14px 36px rgba(0, 0, 0, 0.30);
  display: flex;
  flex-direction: column;
  gap: 10px;
  overflow: hidden;
}
.str-hp-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
}
.str-hp-title {
  font-size: 14.5px;
  font-weight: 600;
}
.str-hp-count {
  margin-left: 6px;
  font-size: 11px;
  font-weight: 500;
  color: var(--str-ui-muted);
  font-variant-numeric: tabular-nums;
}
.str-hp-search {
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 6px 10px;
  border-radius: 10px;
  background: var(--str-ui-subtle);
  border: 1px solid var(--str-ui-border);
  color: var(--str-ui-muted);
  flex: 0 0 auto;
}
.str-hp-search input {
  flex: 1 1 auto;
  min-width: 0;
  border: 0;
  outline: none;
  background: transparent;
  color: var(--str-ui-fg);
  font-size: 12.5px;
  padding: 2px 0;
}
.str-hp-name {
  flex: 1 1 auto;
  min-width: 0;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}
.str-hp-tag {
  flex: 0 0 auto;
  font-style: normal;
  font-size: 10px;
  line-height: 1;
  padding: 3px 5px;
  border-radius: 5px;
  background: var(--str-ui-subtle);
  color: var(--str-ui-muted);
}
.str-hp-tag.is-hidden {
  color: var(--str-ui-danger);
}
.str-hp-tag.is-external {
  color: var(--str-ui-accent);
  background: transparent;
  border: 1px solid var(--str-ui-border);
}
.str-hp-glyph {
  width: 15px;
  text-align: center;
  font-size: 11px;
  font-weight: 600;
  color: var(--str-ui-muted);
  flex-shrink: 0;
}
.str-hp-scroll {
  flex: 1 1 auto;
  overflow-y: auto;
  overflow-x: hidden;
  display: flex;
  flex-direction: column;
  gap: 8px;
}
.str-hp-group {
  font-size: 11.5px;
  color: var(--str-ui-muted);
  letter-spacing: 0.04em;
  margin-top: 2px;
}
.str-hp-grid {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 6px;
}
.str-hp-item {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  min-height: 34px;
  padding: 6px 9px;
  border: 1px solid var(--str-ui-border);
  border-radius: 10px;
  background: var(--str-ui-card);
  color: var(--str-ui-fg);
  font-size: 12px;
  cursor: pointer;
  text-align: left;
  overflow: hidden;
}
.str-hp-item > span {
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}
.str-hp-item > i {
  width: 15px;
  text-align: center;
  color: var(--str-ui-muted);
  flex-shrink: 0;
}
.str-hp-empty {
  font-size: 12px;
  color: var(--str-ui-muted);
  padding: 6px 2px;
}
.str-hp-hint {
  font-size: 11px;
  line-height: 1.5;
  color: var(--str-ui-muted);
  border-top: 1px dashed var(--str-ui-border);
  padding-top: 8px;
}

/* Confirm dialog */
.str-modal-card {
  width: min(320px, 90vw);
  background: var(--str-ui-bg);
  color: var(--str-ui-fg);
  border: 1px solid var(--str-ui-border);
  border-radius: 18px;
  padding: 18px 16px 14px;
  box-shadow: 0 12px 32px rgba(0, 0, 0, 0.28);
  transform: scale(0.95);
  transition: transform 0.16s ease;
}
#${MODAL_ROOT_ID}.is-open .str-modal-card {
  transform: scale(1);
}
.str-modal-title {
  font-size: 15px;
  font-weight: 600;
  margin-bottom: 8px;
}
.str-modal-msg {
  font-size: 13px;
  color: var(--str-ui-fg2);
  line-height: 1.55;
  margin-bottom: 16px;
}
.str-modal-actions {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 8px;
}
.str-modal-btn {
  border-radius: 10px;
  padding: 8px 10px;
  font-size: 13px;
  font-weight: 500;
  cursor: pointer;
  border: 1px solid var(--str-ui-border);
  background: var(--str-ui-card);
  color: var(--str-ui-fg2);
}
.str-modal-btn.is-primary {
  border: 0;
  background: var(--str-ui-accent);
  color: var(--str-ui-accent-fg);
}
.str-modal-btn.is-danger {
  border: 0;
  background: var(--str-ui-danger);
  color: #ffffff;
}

/* Custom Themed Font Picker Modal */
.str-fp-card {
  width: min(440px, 94vw);
  height: min(620px, 80dvh);
  max-height: 82dvh;
  background: var(--str-ui-bg);
  color: var(--str-ui-fg);
  border: 1px solid var(--str-ui-border);
  border-radius: 20px;
  padding: 14px 14px 12px;
  box-shadow: 0 14px 36px rgba(0, 0, 0, 0.30);
  display: flex;
  flex-direction: column;
  gap: 10px;
  overflow: hidden;
  transform: translate3d(0, 14px, 0) scale(0.97);
  transition: transform 0.18s cubic-bezier(0.22, 1, 0.36, 1);
}
#${MODAL_ROOT_ID}.is-open .str-fp-card {
  transform: translate3d(0, 0, 0) scale(1);
}
.str-fp-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  flex-shrink: 0;
}
.str-fp-title-wrap {
  display: inline-flex;
  align-items: center;
  gap: 8px;
}
.str-fp-title {
  font-size: 15px;
  font-weight: 600;
  color: var(--str-ui-fg);
}
.str-fp-count {
  font-size: 11px;
  padding: 2px 7px;
  border-radius: 999px;
  background: var(--str-ui-subtle);
  color: var(--str-ui-muted);
  font-variant-numeric: tabular-nums;
}
.str-fp-search {
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 0 10px;
  height: 36px;
  border-radius: 10px;
  background: var(--str-ui-subtle);
  border: 1px solid var(--str-ui-border);
  color: var(--str-ui-muted);
  font-size: 12px;
  flex-shrink: 0;
}
.str-fp-search input {
  flex: 1;
  min-width: 0;
  border: 0 !important;
  background: transparent !important;
  color: var(--str-ui-fg) !important;
  font-size: 12.5px !important;
  outline: none !important;
  box-shadow: none !important;
  padding: 0 !important;
  margin: 0 !important;
}
.str-fp-cats {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 6px;
  max-width: 100%;
  flex-shrink: 0;
}
.str-fp-cat {
  border: 1px solid var(--str-ui-border);
  border-radius: 999px;
  padding: 4px 10px;
  background: var(--str-ui-card);
  color: var(--str-ui-fg2);
  font-size: 11.5px;
  line-height: 1.3;
  font-weight: 500;
  white-space: nowrap;
  cursor: pointer;
}
.str-fp-cat.is-active {
  border-color: var(--str-ui-accent);
  background: var(--str-ui-accent);
  color: var(--str-ui-accent-fg);
  font-weight: 600;
}
.str-fp-scroll {
  display: block;
  flex: 1 1 0%;
  min-height: 0;
  overflow-y: auto;
  overflow-x: hidden;
  -webkit-overflow-scrolling: touch;
  scrollbar-width: none;
  padding: 2px 1px;
}
.str-fp-scroll::-webkit-scrollbar {
  display: none;
}
.str-fp-grid {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  grid-auto-rows: max-content;
  gap: 8px;
  align-content: start;
}
.str-fp-item {
  position: relative;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  gap: 6px;
  min-width: 0;
  min-height: 58px;
  height: auto;
  max-width: 100%;
  overflow: hidden;
  padding: 9px 10px;
  border-radius: 12px;
  border: 1px solid var(--str-ui-border);
  background: var(--str-ui-card);
  color: var(--str-ui-fg);
  text-align: left;
  cursor: pointer;
}
.str-fp-item.is-active {
  border-color: var(--str-ui-accent);
  box-shadow: inset 0 0 0 1px var(--str-ui-accent);
  background: color-mix(in srgb, var(--str-ui-accent) 10%, var(--str-ui-card));
}
.str-fp-item-top {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 6px;
  min-width: 0;
}
.str-fp-name {
  font-size: 13px;
  line-height: 1.35;
  font-weight: 600;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
  min-width: 0;
}
.str-fp-check {
  color: var(--str-ui-accent);
  font-size: 12px;
  flex-shrink: 0;
}
.str-fp-item-bot {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 6px;
  min-width: 0;
}
.str-fp-tag {
  font-size: 10.5px;
  line-height: 1.3;
  padding: 1px 6px;
  border-radius: 999px;
  background: var(--str-ui-subtle);
  color: var(--str-ui-muted);
  white-space: nowrap;
  flex-shrink: 0;
}
.str-fp-item.is-active .str-fp-tag {
  background: color-mix(in srgb, var(--str-ui-accent) 18%, transparent);
  color: var(--str-ui-accent);
}
.str-fp-del {
  border: 0;
  border-radius: 6px;
  padding: 2px 6px;
  background: transparent;
  color: var(--str-ui-muted);
  font-size: 11px;
  line-height: 1.3;
  cursor: pointer;
  flex-shrink: 0;
}
.str-fp-del.is-armed {
  background: var(--str-ui-danger);
  color: #ffffff;
}
.str-fp-restore {
  border: 1px solid var(--str-ui-border);
  border-radius: 999px;
  padding: 3px 8px;
  background: var(--str-ui-subtle);
  color: var(--str-ui-fg2);
  font-size: 11px;
  cursor: pointer;
}
.str-fp-empty {
  grid-column: 1 / -1;
  text-align: center;
  padding: 28px 10px;
  font-size: 12.5px;
  color: var(--str-ui-muted);
}
.str-fp-foot {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 8px;
  padding-top: 2px;
  flex-shrink: 0;
}
.str-fp-foot-btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 6px;
  border-radius: 10px;
  padding: 8px 10px;
  border: 1px solid var(--str-ui-border);
  background: var(--str-ui-card);
  color: var(--str-ui-fg2);
  font-size: 12px;
  font-weight: 500;
  cursor: pointer;
}
`;
}
