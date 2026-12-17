// ST-PageRed Bundle | build 2dcff21d | 2026-12-17T11:30:47.667Z
(function () {
  'use strict';
  const BUILD_HASH = '2dcff21d';

// === src/constants.js ===
// Global constants, defaults, and preset definitions for ST-PageRed

const RUNTIME_SYMBOL = Symbol.for('st-pagered-runtime');
const REOPEN_KEY = '__st_pagered_reopen__';

const REPO_OWNER = 'cone97218-alt';
const REPO_NAME = 'pagered';
const BRANCH = 'main';
const BUNDLE_PATH = 'dist/st-pagered.bundle.js';
const VERSION_PATH = 'dist/version.json';

const IDB_NAME = 'st_pagered_db';
const IDB_STORE = 'kv';
const ASSET_DB_NAME = 'st_pagered_assets';
const ASSET_DB_STORE = 'wallpapers';

const KEY_PREFS = 'pagered_prefs_v1';
const KEY_POSITIONS = 'pagered_positions_v1';
const KEY_CODE = 'loader_bundle_code';
const KEY_HASH = 'loader_bundle_hash';

const LS_PREFS_KEY = 'st_pagered_prefs_v1';
const LS_POS_KEY = 'st_pagered_positions_v1';
const LS_HASH_KEY = 'st_pagered_loader_hash';

const STYLE_READER_ID = 'str-reader-style';
const STYLE_ANTILAG_ID = 'str-antilag-style';
const STYLE_UI_ID = 'str-ui-style';

const EXT_MENU_ITEM_ID = 'str-ext-menu-item';
const QR_BTN_ID = 'str-qr-btn';
const PANEL_ROOT_ID = 'str-panel-root';
const MODAL_ROOT_ID = 'str-modal-root';

const COL_GAP = 36;
const MAX_WALLPAPERS = 6;
const MAX_SAVED_CHATS = 120;

const PAPER_PRESETS = [
  { id: 'xuan', name: '素宣白', paper: '#f3efe6', ink: '#322d26', quote: '#7c5c3e' },
  { id: 'apricot', name: '暖杏黄', paper: '#e7dac2', ink: '#3e3326', quote: '#8a5a36' },
  { id: 'mist', name: '雾蓝纸', paper: '#d6dde4', ink: '#2c3540', quote: '#4b6584' },
  { id: 'bamboo', name: '竹影绿', paper: '#d6e2d3', ink: '#263529', quote: '#3d6b4c' },
  { id: 'caramel', name: '焦糖夜', paper: '#1e1c1a', ink: '#d6cfc5', quote: '#c8a682' },
  { id: 'slate', name: '深石板', paper: '#1c2026', ink: '#c8d0da', quote: '#8fa8c8' },
];

const THEME_FLIP_MODES = [
  { id: 'slide', label: '平移' },
  { id: 'fade', label: '淡入' },
  { id: 'scroll', label: '自由滚动' },
  { id: 'none', label: '无动画' },
];

const PURE_FLIP_MODES = [
  { id: 'curl', label: '仿真' },
  { id: 'cover', label: '覆盖' },
  { id: 'slide', label: '平移' },
  { id: 'vertical', label: '上下' },
  { id: 'scroll', label: '自由滚动' },
  { id: 'none', label: '无动画' },
];

const ALIGN_MODES = [
  { id: 'left', label: '左对齐' },
  { id: 'justify', label: '两端' },
  { id: 'right', label: '右对齐' },
];

const TOOL_CALL_MODES = [
  { id: 'skip', label: '自动跳过' },
  { id: 'compact', label: '极简显示' },
  { id: 'normal', label: '正常显示' },
];

const FONT_DB_NAME = 'st_pagered_fonts';
const FONT_DB_STORE = 'fonts';
const STYLE_FONT_ID = 'str-font-style';
const LINK_FONT_ID = 'str-font-link';

const FONT_CATEGORIES = [
  { id: 'all', label: '全部' },
  { id: 'serif', label: '宋体' },
  { id: 'kai', label: '楷书' },
  { id: 'sans', label: '黑体' },
  { id: 'round', label: '圆体' },
  { id: 'hand', label: '手写' },
  { id: 'mono', label: '等宽' },
  { id: 'custom', label: '自定' },
];

const BUILTIN_FONTS = {
  // === 宋体 / 明朝 / 仿宋 (17) ===
  'KingHwaOldSong': { name: '京华老宋', cat: 'serif', family: 'KingHwaOldSong', url: 'https://fontsapi.zeoseven.com/309/main/result.css' },
  'Huiwen-mincho': { name: '汇文明朝', cat: 'serif', family: 'Huiwen-mincho', url: 'https://fontsapi.zeoseven.com/256/main/result.css' },
  'Noto Serif CJK': { name: '思源宋体', cat: 'serif', family: 'Noto Serif CJK', url: 'https://fontsapi.zeoseven.com/285/main/result.css' },
  'Zhuque Fangsong (technical preview)': { name: '朱雀仿宋', cat: 'serif', family: 'Zhuque Fangsong (technical preview)', url: 'https://fontsapi.zeoseven.com/7/main/result.css' },
  'ChillHuoSong_F': { name: '寒蝉活宋', cat: 'serif', family: 'ChillHuoSong_F', url: 'https://fontsapi.zeoseven.com/875/main/result.css' },
  'Clear Han Serif': { name: '屏显臻宋', cat: 'serif', family: 'Clear Han Serif', url: 'https://fontsapi.zeoseven.com/79/main/result.css' },
  'NanoOldSong-A': { name: '纳米老宋', cat: 'serif', family: 'NanoOldSong-A', url: 'https://fontsapi.zeoseven.com/467/main/result.css' },
  'SiyinSong': { name: '思印宋', cat: 'serif', family: 'SiyinSong', url: 'https://fontsapi.zeoseven.com/892/main/result.css' },
  'WenJin Mincho Plane 0': { name: '文津明朝', cat: 'serif', family: 'WenJin Mincho Plane 0', url: 'https://fontsapi.zeoseven.com/376/main/result.css' },
  'WenYuan Serif SC VF': { name: '文源宋体', cat: 'serif', family: 'WenYuan Serif SC VF', url: 'https://fontsapi.zeoseven.com/415/main/result.css' },
  'LXGW Neo ZhiSong': { name: '霞鹜致宋', cat: 'serif', family: 'LXGW Neo ZhiSong', url: 'https://fontsapi.zeoseven.com/22/main/result.css' },
  'ChillHuoFangSong': { name: '寒蝉仿宋', cat: 'serif', family: 'ChillHuoFangSong', url: 'https://fontsapi.zeoseven.com/871/main/result.css' },
  'Huiwen-Fangsong': { name: '汇文仿宋', cat: 'serif', family: 'Huiwen-Fangsong', url: 'https://fontsapi.zeoseven.com/440/main/result.css' },
  'NanxiChuxiasong': { name: '南溪初夏宋', cat: 'serif', family: 'NanxiChuxiasong', url: 'https://fontsapi.zeoseven.com/880/main/result.css' },
  'GenWanMin2 TC R': { name: '源云明体', cat: 'serif', family: 'GenWanMin2 TC R', url: 'https://fontsapi.zeoseven.com/301/main/result.css' },
  '寒蝉端黑宋Pro': { name: '寒蝉端黑宋', cat: 'serif', family: '寒蝉端黑宋Pro', url: 'https://fontsapi.zeoseven.com/366/main/result.css' },
  'Huiwen-MinchoGBK': { name: '汇文明朝大字', cat: 'serif', family: 'Huiwen-MinchoGBK', url: 'https://fontsapi.zeoseven.com/437/main/result.css' },

  // === 楷书 / 文楷 (8) ===
  'LXGW WenKai': { name: '霞鹜文楷', cat: 'kai', family: 'LXGW WenKai', url: 'https://fontsapi.zeoseven.com/292/main/result.css' },
  'LXGW ZhenKai GB': { name: '霞鹜臻楷', cat: 'kai', family: 'LXGW ZhenKai GB', url: 'https://fontsapi.zeoseven.com/2/main/result.css' },
  'ChillKai': { name: '寒蝉正楷', cat: 'kai', family: 'ChillKai', url: 'https://fontsapi.zeoseven.com/5/main/result.css' },
  'Huiwen-ZhengKai': { name: '汇文正楷', cat: 'kai', family: 'Huiwen-ZhengKai', url: 'https://fontsapi.zeoseven.com/438/main/result.css' },
  'ChillHuoKai': { name: '寒蝉活楷', cat: 'kai', family: 'ChillHuoKai', url: 'https://fontsapi.zeoseven.com/874/main/result.css' },
  'jiangxizhuokai': { name: '江西拙楷', cat: 'kai', family: 'jiangxizhuokai', url: 'https://fontsapi.zeoseven.com/474/main/result.css' },
  'TW-Kai': { name: '全字库楷体', cat: 'kai', family: 'TW-Kai', url: 'https://fontsapi.zeoseven.com/36/main/result.css' },
  'CooperZhengKai': { name: '库珀正楷', cat: 'kai', family: 'CooperZhengKai', url: 'https://fontsapi.zeoseven.com/482/main/result.css' },

  // === 黑体 / 无衬 (11) ===
  'Noto Sans CJK': { name: '思源黑体', cat: 'sans', family: 'Noto Sans CJK', url: 'https://fontsapi.zeoseven.com/69/main/result.css' },
  'Plangothic': { name: '遍黑体', cat: 'sans', family: 'Plangothic', url: 'https://fontsapi.zeoseven.com/150/main/result.css' },
  'DouyinSans': { name: '抖音美好体', cat: 'sans', family: 'DouyinSans', url: 'https://fontsapi.zeoseven.com/84/main/result.css' },
  'LXGW Neo XiHei': { name: '霞鹜新晰黑', cat: 'sans', family: 'LXGW Neo XiHei', url: 'https://fontsapi.zeoseven.com/19/main/result.css' },
  'Sarasa Gothic SC': { name: '更纱黑体', cat: 'sans', family: 'Sarasa Gothic SC', url: 'https://fontsapi.zeoseven.com/161/main/result.css' },
  'WenYuan Sans SC Flex VF': { name: '文源黑体', cat: 'sans', family: 'WenYuan Sans SC Flex VF', url: 'https://fontsapi.zeoseven.com/13/main/result.css' },
  'Glow Sans SC': { name: '未来荧黑', cat: 'sans', family: 'Glow Sans SC', url: 'https://fontsapi.zeoseven.com/537/main/result.css' },
  'Huiwen-HKHei': { name: '汇文港黑', cat: 'sans', family: 'Huiwen-HKHei', url: 'https://fontsapi.zeoseven.com/439/main/result.css' },
  'TsangerYuYangT W03': { name: '仓耳渔阳', cat: 'sans', family: 'TsangerYuYangT W03', url: 'https://fontsapi.zeoseven.com/476/main/result.css' },
  'Smiley Sans Oblique': { name: '得意黑', cat: 'sans', family: 'Smiley Sans Oblique', url: 'https://fontsapi.zeoseven.com/92/main/result.css' },
  'zcool-gdh': { name: '站酷高端黑', cat: 'sans', family: 'zcool-gdh', url: 'https://fontsapi.zeoseven.com/632/main/result.css' },

  // === 圆体 (8) ===
  '寒蝉全圆体': { name: '寒蝉全圆', cat: 'round', family: '寒蝉全圆体', url: 'https://fontsapi.zeoseven.com/3/main/result.css' },
  '寒蝉半圆体': { name: '寒蝉半圆', cat: 'round', family: '寒蝉半圆体', url: 'https://fontsapi.zeoseven.com/243/main/result.css' },
  'Nowar Rounded TW Wc': { name: '有爱圆体', cat: 'round', family: 'Nowar Rounded TW Wc', url: 'https://fontsapi.zeoseven.com/387/main/result.css' },
  'JiangChengYuanTi': { name: '江城圆体', cat: 'round', family: 'JiangChengYuanTi', url: 'https://fontsapi.zeoseven.com/59/main/result.css' },
  'WenYuan Rounded SC VF': { name: '文源圆体', cat: 'round', family: 'WenYuan Rounded SC VF', url: 'https://fontsapi.zeoseven.com/414/main/result.css' },
  'LXGW 975 Yuan SC 400W': { name: '霞鹜圆体', cat: 'round', family: 'LXGW 975 Yuan SC 400W', url: 'https://fontsapi.zeoseven.com/184/main/result.css' },
  'GenSenRounded2 TC': { name: '源泉圆体', cat: 'round', family: 'GenSenRounded2 TC', url: 'https://fontsapi.zeoseven.com/303/main/result.css' },
  'Kingnammm Maiyuan 2': { name: '荆南麦圆', cat: 'round', family: 'Kingnammm Maiyuan 2', url: 'https://fontsapi.zeoseven.com/116/main/result.css' },

  // === 手写 / 艺术 (7) ===
  '戏墨扁舟体': { name: '戏墨扁舟', cat: 'hand', family: '戏墨扁舟体', url: 'https://fontsapi.zeoseven.com/2452/main/result.css' },
  '快看世界体': { name: '快看世界', cat: 'hand', family: '快看世界体', url: 'https://fontsapi.zeoseven.com/862/main/result.css' },
  'ZQKNLT': { name: '小可奶酪', cat: 'hand', family: 'ZQKNLT', url: 'https://fontsapi.zeoseven.com/242/main/result.css' },
  'DymonShouXieTi': { name: '呆萌手写', cat: 'hand', family: 'DymonShouXieTi', url: 'https://fontsapi.zeoseven.com/638/main/result.css' },
  'huangkaihuaLawyerfont': { name: '律师手写', cat: 'hand', family: 'huangkaihuaLawyerfont', url: 'https://fontsapi.zeoseven.com/223/main/result.css' },
  'PING FANG SHAO HUA': { name: '平方韶华', cat: 'hand', family: 'PING FANG SHAO HUA', url: 'https://fontsapi.zeoseven.com/157/main/result.css' },
  '851LakeusNightWriting': { name: '远星夜行', cat: 'hand', family: '851LakeusNightWriting', url: 'https://fontsapi.zeoseven.com/2151/main/result.css' },

  // === 等宽 (4) ===
  'Maple Mono NF CN': { name: '枫叶等宽', cat: 'mono', family: 'Maple Mono NF CN', url: 'https://fontsapi.zeoseven.com/442/main/result.css' },
  'Sarasa Mono SC': { name: '更纱等宽', cat: 'mono', family: 'Sarasa Mono SC', url: 'https://fontsapi.zeoseven.com/159/main/result.css' },
  'LXGW WenKai Mono': { name: '文楷等宽', cat: 'mono', family: 'LXGW WenKai Mono', url: 'https://fontsapi.zeoseven.com/293/main/result.css' },
  'JetBrains Maple Mono': { name: '捷脑枫叶', cat: 'mono', family: 'JetBrains Maple Mono', url: 'https://fontsapi.zeoseven.com/521/main/result.css' },
};

const FONT_WEIGHTS = [
  { id: '300', label: '细体' },
  { id: 'normal', label: '常规' },
  { id: '500', label: '中等' },
  { id: '600', label: '半粗' },
  { id: 'bold', label: '粗体' },
];

const BADGE_STYLES = [
  { id: 'pill', label: '胶囊' },
  { id: 'minimal', label: '极简' },
  { id: 'line', label: '底线' },
  { id: 'tag', label: '书签' },
];

const CENTER_TAP_ACTIONS = [
  { id: 'none', label: '无功能' },
  { id: 'panel', label: '阅读设置' },
  { id: 'catalog', label: '章节目录' },
  { id: 'bars', label: '顶底两栏' },
];

// Built-in actions available for the Pure Book Mode header (customizable per user).
// Chapter catalog / prev-next chapter are deliberately NOT here: they belong to other
// scripts (ST-Catalog, message menu) and are added from the button catalog instead.
const HEADER_BUILTIN_ACTIONS = [
  { id: 'panel', label: '阅读设置', icon: 'fa-solid fa-sliders' },
  { id: 'bars', label: '顶底两栏', icon: 'fa-solid fa-window-maximize' },
  { id: 'input', label: '输入框', icon: 'fa-solid fa-keyboard' },
  { id: 'hidden_toggle', label: '显示隐藏楼层', icon: 'fa-solid fa-eye-slash' },
];

const MAX_HEADER_BUTTONS = 8;

const TAP_FLIP_LAYOUTS = [
  { id: 'standard', label: '标准' },
  { id: 'onehand', label: '单手' },
  { id: 'left', label: '左手' },
];

const PANEL_SKINS = [
  { id: 'auto', label: '跟随' },
  { id: 'light', label: '素白' },
  { id: 'warm', label: '暖纸' },
  { id: 'dark', label: '深墨' },
];

const DEFAULT_PREFS = {
  enabled: true,
  visualMode: 'theme', // 'theme' | 'pure'
  // Theme-Preserving Mode independent settings
  themeFlipMode: 'slide',
  themeSwipeEnabled: true,
  themeTapFlipEnabled: true,
  themeHideTop: false,
  themeHideBot: false,
  themeCleanDecor: false,
  themeShowBadge: true,
  showGenStatus: true,
  showRetryStatus: true,
  themeBadgeStyle: 'pill', // 'pill' | 'minimal' | 'line' | 'tag'
  themeCustomTypo: false,
  themeFontSize: 16,
  themeLineHeight: 1.7,
  themeParaGap: 0.6,
  themeLetterSpacing: 0,
  themeFontWeight: 'normal',
  themeFontFamily: 'inherit',
  themeIndent: false,
  themeAlign: 'left',
  themePadTop: 44,
  themePadBottom: 16,
  themePadLeft: 0,
  themePadRight: 0,
  // Pure Book Mode independent settings
  pureFlipMode: 'curl',
  pureSwipeEnabled: true,
  pureTapFlipEnabled: true,
  pureShowHeader: true,
  pureShowFooter: true,
  pureCleanDecor: true,
  // Shared reading behavior
  statusScale: 1,
  customFonts: {},
  hiddenFonts: [],
  autoRestorePos: true,
  autoFollowNew: true,
  showHiddenFloors: false,
  centerTapAction: 'panel', // 'none' | 'panel' | 'catalog' | 'bars'
  headerButtons: [
    { type: 'builtin', id: 'panel' },
  ],
  tapFlipLayout: 'standard', // 'standard' | 'onehand' | 'left'
  swipeBarsEnabled: false,
  toolCallMode: 'skip',
  whitelistSelector: '.mes_reasoning_details, .thought-block, details',
  panelSkin: 'auto', // 'auto' | 'light' | 'warm' | 'dark'
  showQrEntry: false,
  // Anti-lag independent switches
  hibernateIframes: true,
  cleanBlur: false,
  // Pure book mode visual settings
  purePaper: '#f3efe6',
  pureInk: '#322d26',
  pureQuote: '#7c5c3e',
  pureBgEnabled: false,
  pureBgId: null,
  pureBgColors: {},
  pureFontSize: 17,
  pureLineHeight: 1.85,
  pureParaGap: 0.9,
  pureLetterSpacing: 0.4,
  pureFontWeight: 'normal',
  pureFontFamily: 'inherit',
  pureIndent: false,
  pureAlign: 'justify',
  purePadX: 22,
  purePadY: 12,
};

const PERSIST_KEYS = Object.keys(DEFAULT_PREFS);

// === src/host.js ===
// Host window bridge, lifecycle management, and shared utilities

const host = (() => {
  try {
    if (window.parent && window.parent !== window && window.parent.document) {
      return window.parent;
    }
  } catch {}
  return window;
})();

const doc = host.document;

// Execute previous runtime cleanup idempotently before booting
try {
  if (typeof host[RUNTIME_SYMBOL] === 'function') {
    host[RUNTIME_SYMBOL]();
  }
} catch (e) {
  console.warn('[ST-PageRed] Previous cleanup failed:', e);
}

const AbortCtrlCtor = host.AbortController || AbortController;
const abortController = new AbortCtrlCtor();

const lifecycle = {
  disposed: false,
  cleanups: [],
  styleIds: new Set(),
};

function addCleanup(fn) {
  if (typeof fn === 'function') lifecycle.cleanups.push(fn);
}

function onHost(target, event, handler, options = false) {
  if (!target || typeof target.addEventListener !== 'function') return;
  const opts = typeof options === 'boolean'
    ? { capture: options, signal: abortController.signal }
    : Object.assign({}, options, { signal: abortController.signal });
  try {
    target.addEventListener(event, handler, opts);
  } catch {
    // Fallback for environments rejecting signal on cross-realm targets
    const fallbackOpts = typeof options === 'boolean' ? options : Object.assign({}, options);
    if (typeof fallbackOpts === 'object') delete fallbackOpts.signal;
    target.addEventListener(event, handler, fallbackOpts);
    addCleanup(() => {
      try { target.removeEventListener(event, handler, fallbackOpts); } catch {}
    });
  }
}

function trackStyle(id, cssText) {
  let el = doc.getElementById(id);
  if (!cssText) {
    if (el) el.remove();
    return null;
  }
  if (!el) {
    el = doc.createElement('style');
    el.id = id;
    el.setAttribute('data-str-managed', '1');
    (doc.head || doc.documentElement).appendChild(el);
  }
  if (el.textContent !== cssText) {
    el.textContent = cssText;
  }
  lifecycle.styleIds.add(id);
  return el;
}

function disposeRuntime() {
  if (lifecycle.disposed) return;
  lifecycle.disposed = true;
  try { abortController.abort(); } catch {}
  for (let i = lifecycle.cleanups.length - 1; i >= 0; i--) {
    try { lifecycle.cleanups[i](); } catch (e) {
      console.warn('[ST-PageRed] Cleanup error:', e);
    }
  }
  lifecycle.cleanups.length = 0;
  lifecycle.styleIds.forEach((id) => {
    try { doc.getElementById(id)?.remove(); } catch {}
  });
  lifecycle.styleIds.clear();
  if (host[RUNTIME_SYMBOL] === disposeRuntime) {
    try { delete host[RUNTIME_SYMBOL]; } catch {}
  }
}

host[RUNTIME_SYMBOL] = disposeRuntime;
window.addEventListener('pagehide', disposeRuntime, { once: true });
window.addEventListener('unload', disposeRuntime, { once: true });

function notify(type, message) {
  try {
    if (host.toastr && typeof host.toastr[type] === 'function') {
      host.toastr[type](message);
      return;
    }
  } catch {}
  console.log(`[ST-PageRed:${type}]`, message);
}

function escapeHtml(str) {
  return String(str ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function normalizeHex(raw) {
  const cleaned = String(raw || '').trim().replace(/^#+/, '');
  if (/^[0-9a-fA-F]{3}$/.test(cleaned)) {
    return '#' + cleaned.split('').map((c) => c + c).join('').toLowerCase();
  }
  if (/^[0-9a-fA-F]{6}$/.test(cleaned)) {
    return '#' + cleaned.toLowerCase();
  }
  return null;
}

function getSTContext() {
  try {
    if (host.SillyTavern && typeof host.SillyTavern.getContext === 'function') {
      return host.SillyTavern.getContext();
    }
  } catch {}
  return null;
}

function getChatKey() {
  try {
    const ctx = getSTContext();
    if (ctx) {
      if (ctx.groupId && ctx.chatId) return `group:${ctx.groupId}:${ctx.chatId}`;
      if (ctx.characterId != null && ctx.chatId) return `char:${ctx.characterId}:${ctx.chatId}`;
      if (ctx.chatId) return `chat:${ctx.chatId}`;
    }
  } catch {}
  return 'default';
}

function createIDBStore(dbName, storeName, keyPath = null) {
  let dbPromise = null;

  function open() {
    if (dbPromise) return dbPromise;
    dbPromise = new Promise((resolve, reject) => {
      try {
        const idb = host.indexedDB || window.indexedDB;
        if (!idb) return reject(new Error('IndexedDB unavailable'));
        const req = idb.open(dbName, 1);
        req.onupgradeneeded = () => {
          if (!req.result.objectStoreNames.contains(storeName)) {
            if (keyPath) req.result.createObjectStore(storeName, { keyPath });
            else req.result.createObjectStore(storeName);
          }
        };
        req.onsuccess = () => resolve(req.result);
        req.onerror = () => reject(req.error);
      } catch (e) {
        reject(e);
      }
    });
    return dbPromise;
  }

  async function get(key) {
    const db = await open();
    return new Promise((resolve, reject) => {
      const tx = db.transaction(storeName, 'readonly');
      const req = tx.objectStore(storeName).get(key);
      req.onsuccess = () => resolve(req.result ?? null);
      req.onerror = () => reject(req.error);
    });
  }

  async function put(val, key) {
    const db = await open();
    return new Promise((resolve, reject) => {
      const tx = db.transaction(storeName, 'readwrite');
      const os = tx.objectStore(storeName);
      if (keyPath) os.put(val);
      else os.put(val, key);
      tx.oncomplete = () => resolve();
      tx.onerror = () => reject(tx.error);
    });
  }

  async function del(key) {
    const db = await open();
    return new Promise((resolve, reject) => {
      const tx = db.transaction(storeName, 'readwrite');
      tx.objectStore(storeName).delete(key);
      tx.oncomplete = () => resolve();
      tx.onerror = () => reject(tx.error);
    });
  }

  return { get, put, del };
}

// === src/store.js ===
// Persistent preferences & per-chat reading positions (IndexedDB primary + localStorage sync)

const store = (() => {
  const kv = createIDBStore(IDB_NAME, IDB_STORE);
  let state = Object.assign({}, DEFAULT_PREFS);
  let positions = {};
  let hasLocalMutation = false;
  const listeners = new Set();

  function clampNum(val, min, max, fallback) {
    if (val === null || val === undefined || val === '') return fallback;
    const n = Number(val);
    return Number.isFinite(n) ? Math.min(max, Math.max(min, n)) : fallback;
  }

  async function idbGet(key) {
    try { return await kv.get(key); } catch { return null; }
  }

  async function idbSet(key, val) {
    try { await kv.put(val, key); } catch {}
  }

  function sanitizeHeaderButtons(raw) {
    if (!Array.isArray(raw)) return DEFAULT_PREFS.headerButtons.map((b) => Object.assign({}, b));
    const out = [];
    const seen = new Set();
    for (const item of raw) {
      if (out.length >= MAX_HEADER_BUTTONS) break;
      if (!item || typeof item !== 'object') continue;
      let entry = null;
      if (item.type === 'builtin' && HEADER_BUILTIN_ACTIONS.some((a) => a.id === item.id)) {
        entry = { type: 'builtin', id: item.id };
      } else if (item.type === 'stqm' && typeof item.token === 'string' && item.token.trim()) {
        entry = { type: 'stqm', token: item.token.trim().slice(0, 200) };
      } else if (item.type === 'mes' && typeof item.sel === 'string' && item.sel.trim()) {
        // Legacy entries created by the old DOM-scan picker: st-menu tokens the same selector
        entry = { type: 'stqm', token: `native:mesbar::sel:${item.sel.trim()}`.slice(0, 200) };
      }
      if (!entry) continue;
      const key = entry.type === 'builtin' ? `builtin:${entry.id}` : `stqm:${entry.token}`;
      if (seen.has(key)) continue;
      seen.add(key);
      out.push(entry);
    }
    return out;
  }

  function sanitizePrefs(raw) {
    const out = Object.assign({}, DEFAULT_PREFS);
    if (!raw || typeof raw !== 'object') return out;
    for (const k of PERSIST_KEYS) {
      if (raw[k] !== undefined) out[k] = raw[k];
    }
    // Migrate legacy themeFullscreen boolean to independent themeHideTop / themeHideBot
    if (raw.themeFullscreen === true && raw.themeHideTop === undefined && raw.themeHideBot === undefined) {
      out.themeHideTop = true;
      out.themeHideBot = true;
    }
    if (out.visualMode !== 'theme' && out.visualMode !== 'pure') out.visualMode = 'theme';
    if (!THEME_FLIP_MODES.some((m) => m.id === out.themeFlipMode)) out.themeFlipMode = 'slide';
    if (!PURE_FLIP_MODES.some((m) => m.id === out.pureFlipMode)) out.pureFlipMode = 'curl';
    if (!ALIGN_MODES.some((m) => m.id === out.pureAlign)) out.pureAlign = 'justify';
    if (!ALIGN_MODES.some((m) => m.id === out.themeAlign)) out.themeAlign = 'left';
    if (!TOOL_CALL_MODES.some((m) => m.id === out.toolCallMode)) out.toolCallMode = 'skip';
    out.showHiddenFloors = Boolean(out.showHiddenFloors);
    out.showGenStatus = Boolean(out.showGenStatus);
    out.showRetryStatus = Boolean(out.showRetryStatus);
    if (!BADGE_STYLES.some((m) => m.id === out.themeBadgeStyle)) out.themeBadgeStyle = 'pill';
    if (!CENTER_TAP_ACTIONS.some((m) => m.id === out.centerTapAction)) out.centerTapAction = 'panel';
    if (!TAP_FLIP_LAYOUTS.some((m) => m.id === out.tapFlipLayout)) out.tapFlipLayout = 'standard';
    if (!PANEL_SKINS.some((m) => m.id === out.panelSkin)) out.panelSkin = 'auto';
    out.headerButtons = sanitizeHeaderButtons(out.headerButtons);

    out.purePaper = normalizeHex(out.purePaper) || DEFAULT_PREFS.purePaper;
    out.pureInk = normalizeHex(out.pureInk) || DEFAULT_PREFS.pureInk;
    out.pureQuote = normalizeHex(out.pureQuote) || DEFAULT_PREFS.pureQuote;
    out.pureFontSize = clampNum(out.pureFontSize, 12, 32, DEFAULT_PREFS.pureFontSize);
    out.pureLineHeight = clampNum(out.pureLineHeight, 1.2, 2.6, DEFAULT_PREFS.pureLineHeight);
    out.pureParaGap = clampNum(out.pureParaGap, 0, 2.4, DEFAULT_PREFS.pureParaGap);
    out.pureLetterSpacing = clampNum(out.pureLetterSpacing, -1, 6, DEFAULT_PREFS.pureLetterSpacing);
    if (!FONT_WEIGHTS.some((w) => w.id === out.pureFontWeight)) out.pureFontWeight = 'normal';
    out.purePadX = clampNum(out.purePadX, 8, 64, DEFAULT_PREFS.purePadX);
    out.purePadY = clampNum(out.purePadY, 0, 64, DEFAULT_PREFS.purePadY);

    out.themeFontSize = clampNum(out.themeFontSize, 12, 32, DEFAULT_PREFS.themeFontSize);
    out.themeLineHeight = clampNum(out.themeLineHeight, 1.2, 2.6, DEFAULT_PREFS.themeLineHeight);
    out.themeParaGap = clampNum(out.themeParaGap, 0, 2.4, DEFAULT_PREFS.themeParaGap);
    out.themeLetterSpacing = clampNum(out.themeLetterSpacing, -1, 6, DEFAULT_PREFS.themeLetterSpacing);
    if (!FONT_WEIGHTS.some((w) => w.id === out.themeFontWeight)) out.themeFontWeight = 'normal';
    out.themePadTop = clampNum(out.themePadTop, 0, 120, DEFAULT_PREFS.themePadTop);
    out.themePadBottom = clampNum(out.themePadBottom, 0, 120, DEFAULT_PREFS.themePadBottom);
    out.themePadLeft = clampNum(out.themePadLeft, -24, 48, DEFAULT_PREFS.themePadLeft);
    out.themePadRight = clampNum(out.themePadRight, -24, 48, DEFAULT_PREFS.themePadRight);
    out.statusScale = clampNum(out.statusScale, 0.35, 1, DEFAULT_PREFS.statusScale);
    if (!out.customFonts || typeof out.customFonts !== 'object' || Array.isArray(out.customFonts)) {
      out.customFonts = {};
    }
    if (!Array.isArray(out.hiddenFonts)) {
      out.hiddenFonts = [];
    }

    if (!out.pureBgColors || typeof out.pureBgColors !== 'object' || Array.isArray(out.pureBgColors)) {
      out.pureBgColors = {};
    }
    return out;
  }

  // Synchronous hydrate from localStorage so boot has zero flash
  try {
    const rawPrefs = host.localStorage?.getItem(LS_PREFS_KEY);
    if (rawPrefs) state = sanitizePrefs(JSON.parse(rawPrefs));
  } catch {}
  try {
    const rawPos = host.localStorage?.getItem(LS_POS_KEY);
    if (rawPos) {
      const parsed = JSON.parse(rawPos);
      if (parsed && typeof parsed === 'object') positions = parsed;
    }
  } catch {}

  function persistPrefs() {
    const payload = {};
    for (const k of PERSIST_KEYS) payload[k] = state[k];
    idbSet(KEY_PREFS, payload).catch(() => {});
    try { host.localStorage?.setItem(LS_PREFS_KEY, JSON.stringify(payload)); } catch {}
  }

  let posSaveTimer = null;
  function prunePositions() {
    const entries = Object.entries(positions);
    if (entries.length > MAX_SAVED_CHATS) {
      entries.sort((a, b) => (b[1]?.updatedAt || 0) - (a[1]?.updatedAt || 0));
      positions = Object.fromEntries(entries.slice(0, MAX_SAVED_CHATS));
    }
  }

  function flushPositions(writeIdb = true) {
    if (posSaveTimer) {
      host.clearTimeout(posSaveTimer);
      posSaveTimer = null;
    }
    prunePositions();
    try { host.localStorage?.setItem(LS_POS_KEY, JSON.stringify(positions)); } catch {}
    if (writeIdb) idbSet(KEY_POSITIONS, positions).catch(() => {});
  }

  function persistPositions() {
    // Sync localStorage immediately so rapid chat-switch/refresh never loses the latest chapter
    prunePositions();
    try { host.localStorage?.setItem(LS_POS_KEY, JSON.stringify(positions)); } catch {}
    if (posSaveTimer) host.clearTimeout(posSaveTimer);
    posSaveTimer = host.setTimeout(() => {
      posSaveTimer = null;
      idbSet(KEY_POSITIONS, positions).catch(() => {});
    }, 300);
  }

  addCleanup(() => {
    if (posSaveTimer) flushPositions(true);
  });

  async function hydrateFromIDB() {
    const [savedPrefs, savedPos] = await Promise.all([
      idbGet(KEY_PREFS),
      idbGet(KEY_POSITIONS),
    ]);
    if (lifecycle.disposed) return;
    let changed = false;
    if (!hasLocalMutation && savedPrefs && typeof savedPrefs === 'object') {
      const next = sanitizePrefs(savedPrefs);
      if (JSON.stringify(next) !== JSON.stringify(state)) {
        state = next;
        changed = true;
      }
    }
    if (savedPos && typeof savedPos === 'object') {
      const merged = Object.assign({}, positions);
      for (const [k, v] of Object.entries(savedPos)) {
        if (!v || typeof v !== 'object') continue;
        const cur = merged[k];
        if (!cur || (Number(v.updatedAt) || 0) > (Number(cur.updatedAt) || 0)) {
          merged[k] = v;
        }
      }
      positions = merged;
    }
    if (changed) emit(PERSIST_KEYS);
  }

  function emit(changedKeys) {
    listeners.forEach((fn) => {
      try { fn(state, changedKeys); } catch (e) {
        console.warn('[ST-PageRed] Store listener error:', e);
      }
    });
  }

  function get() {
    return state;
  }

  function update(patch) {
    if (!patch || typeof patch !== 'object') return;
    const changedKeys = [];
    for (const key of Object.keys(patch)) {
      if (!PERSIST_KEYS.includes(key)) continue;
      if (state[key] !== patch[key]) {
        state[key] = patch[key];
        changedKeys.push(key);
      }
    }
    if (!changedKeys.length) return;
    hasLocalMutation = true;
    state = sanitizePrefs(state);
    persistPrefs();
    emit(changedKeys);
  }

  function getEffectivePureColors() {
    if (state.pureBgEnabled && state.pureBgId) {
      const pair = state.pureBgColors?.[state.pureBgId];
      if (pair) {
        return {
          ink: normalizeHex(pair.ink) || state.pureInk,
          quote: normalizeHex(pair.quote) || state.pureQuote,
        };
      }
    }
    return { ink: state.pureInk, quote: state.pureQuote };
  }

  function setEffectivePureColor(key, hex) {
    const norm = normalizeHex(hex);
    if (!norm) return;
    if (key === 'paper') {
      update({ purePaper: norm });
      return;
    }
    if (key === 'ink' || key === 'quote') {
      if (state.pureBgEnabled && state.pureBgId) {
        const map = Object.assign({}, state.pureBgColors);
        const cur = Object.assign({ ink: state.pureInk, quote: state.pureQuote }, map[state.pureBgId]);
        cur[key] = norm;
        map[state.pureBgId] = cur;
        update({ pureBgColors: map });
      } else {
        update(key === 'ink' ? { pureInk: norm } : { pureQuote: norm });
      }
    }
  }

  function getPosition(chatKey) {
    return positions[chatKey] || null;
  }

  function setPosition(chatKey, mesId, page, extra = null) {
    if (!chatKey) return;
    positions[chatKey] = {
      mesId: String(mesId),
      page: Math.max(0, Number(page) || 0),
      ratio: Number.isFinite(extra?.ratio) ? Math.max(0, Math.min(1, extra.ratio)) : 0,
      scrollTop: Number.isFinite(extra?.scrollTop) ? Math.max(0, Math.round(extra.scrollTop)) : 0,
      updatedAt: Date.now(),
    };
    persistPositions();
  }

  function subscribe(fn) {
    listeners.add(fn);
    return () => listeners.delete(fn);
  }

  return {
    get,
    update,
    subscribe,
    hydrateFromIDB,
    getEffectivePureColors,
    setEffectivePureColor,
    getPosition,
    setPosition,
    idbGet,
    idbSet,
  };
})();

// === src/core/wallpaper-db.js ===
// IndexedDB local wallpaper storage for Pure Book Mode (max 6 wallpapers, smart compression)

const wallpaperDB = (() => {
  const assetStore = createIDBStore(ASSET_DB_NAME, ASSET_DB_STORE);
  let list = [];
  const activeUrls = new Set();

  const dbGet = (key) => assetStore.get(key);
  const dbPut = (key, val) => assetStore.put(val, key);

  function extractPalette(img) {
    try {
      const w = 32;
      const h = 44;
      const cvs = doc.createElement('canvas');
      cvs.width = w;
      cvs.height = h;
      const ctx = cvs.getContext('2d', { willReadFrequently: true });
      if (!ctx) return null;
      ctx.drawImage(img, 0, 0, w, h);
      const sample = (y0, y1) => {
        const data = ctx.getImageData(0, y0, w, Math.max(1, y1 - y0)).data;
        let r = 0, g = 0, b = 0, c = 0;
        for (let i = 0; i < data.length; i += 4) {
          if (data[i + 3] < 20) continue;
          r += data[i]; g += data[i + 1]; b += data[i + 2]; c++;
        }
        if (!c) return { hex: '#e8edf2', lum: 220 };
        r = Math.round(r / c); g = Math.round(g / c); b = Math.round(b / c);
        return {
          hex: '#' + [r, g, b].map((v) => v.toString(16).padStart(2, '0')).join(''),
          lum: (r * 299 + g * 587 + b * 114) / 1000,
        };
      };
      const topS = sample(0, 6);
      const botS = sample(h - 6, h);
      const midS = sample(6, h - 6);
      return {
        top: topS.hex,
        bot: botS.hex,
        mid: midS.hex,
        topInk: topS.lum < 128 ? '#e6ebf2' : '#2d3540',
        botInk: botS.lum < 128 ? '#e6ebf2' : '#2d3540',
      };
    } catch {
      return null;
    }
  }

  async function prepareEntry(item) {
    const rawUrl = host.URL.createObjectURL(item.blob);
    const img = new host.Image();
    img.src = rawUrl;
    try {
      await img.decode();
    } catch {
      try { host.URL.revokeObjectURL(rawUrl); } catch {}
      throw new Error('图片解码失败');
    }
    const palette = extractPalette(img);
    let finalBlob = item.blob;
    let renderUrl = rawUrl;
    let imgEl = img;
    const nw = img.naturalWidth || 0;
    const nh = img.naturalHeight || 0;
    const maxDim = 1280;
    // Compress only oversized images (> 2MB or > 1280px) to protect mobile WebView VRAM
    if ((item.blob.size > 2 * 1024 * 1024 || nw > maxDim || nh > maxDim) && nw > 0 && nh > 0) {
      try {
        const scale = Math.min(1, maxDim / Math.max(nw, nh));
        const cvs = doc.createElement('canvas');
        cvs.width = Math.max(1, Math.round(nw * scale));
        cvs.height = Math.max(1, Math.round(nh * scale));
        const c2d = cvs.getContext('2d');
        if (c2d) {
          c2d.drawImage(img, 0, 0, cvs.width, cvs.height);
          imgEl = cvs;
          const blob = await new Promise((res) => cvs.toBlob(res, 'image/webp', 0.9));
          if (blob && blob.size < item.blob.size) {
            finalBlob = blob;
            const nextUrl = host.URL.createObjectURL(blob);
            try { host.URL.revokeObjectURL(rawUrl); } catch {}
            renderUrl = nextUrl;
          }
        }
      } catch {}
    }
    activeUrls.add(renderUrl);
    return {
      id: item.id,
      name: item.name || '壁纸',
      blob: finalBlob,
      url: renderUrl,
      imgEl,
      palette,
    };
  }

  async function loadAll() {
    try {
      const saved = await dbGet('list');
      if (!Array.isArray(saved) || !saved.length || lifecycle.disposed) return [];
      const next = [];
      for (const item of saved.slice(0, MAX_WALLPAPERS)) {
        if (lifecycle.disposed) break;
        if (!item || !item.blob) continue;
        try {
          next.push(await prepareEntry(item));
        } catch {}
      }
      if (lifecycle.disposed) {
        revokeAll();
        return [];
      }
      list = next;
      return list;
    } catch {
      return [];
    }
  }

  async function addFile(file) {
    if (list.length >= MAX_WALLPAPERS) throw new Error(`最多保存 ${MAX_WALLPAPERS} 张壁纸`);
    if (file.size > 15 * 1024 * 1024) throw new Error('图片不能超过 15MB');
    const id = (host.crypto && host.crypto.randomUUID) ? host.crypto.randomUUID() : `bg_${Date.now()}`;
    const entry = await prepareEntry({ id, name: file.name, blob: file });
    const next = [...list, entry];
    await dbPut('list', next.map(({ id: i, name: n, blob: b }) => ({ id: i, name: n, blob: b })));
    list = next;
    return entry;
  }

  async function removeById(id) {
    const target = list.find((b) => b.id === id);
    const next = list.filter((b) => b.id !== id);
    await dbPut('list', next.map(({ id: i, name: n, blob: b }) => ({ id: i, name: n, blob: b })));
    if (target) {
      try { host.URL.revokeObjectURL(target.url); } catch {}
      activeUrls.delete(target.url);
    }
    list = next;
    return list;
  }

  function getList() {
    return list;
  }

  function getById(id) {
    return list.find((b) => b.id === id) || null;
  }

  function revokeAll() {
    activeUrls.forEach((u) => {
      try { host.URL.revokeObjectURL(u); } catch {}
    });
    activeUrls.clear();
    list = [];
  }

  addCleanup(revokeAll);

  return { loadAll, addFile, removeById, getList, getById };
})();

// === src/core/font-db.js ===
// On-demand Font Manager (Builtin ZeoSeven fonts + IndexedDB local fonts + Custom URL/@font-face)

const fontManager = (() => {
  const fontStore = createIDBStore(FONT_DB_NAME, FONT_DB_STORE, 'id');
  let applySeq = 0;
  let lastAppliedSig = null;
  const activeBlobUrls = new Map();

  async function saveLocalFont(id, arrayBuffer, mime = 'font/ttf') {
    await fontStore.put({ id, data: arrayBuffer, mime, updatedAt: Date.now() });
    if (activeBlobUrls.has(id)) {
      try { host.URL.revokeObjectURL(activeBlobUrls.get(id)); } catch {}
      activeBlobUrls.delete(id);
    }
    return true;
  }

  async function getLocalFontBlobUrl(id) {
    if (activeBlobUrls.has(id)) return activeBlobUrls.get(id);
    try {
      const record = await fontStore.get(id);
      if (!record || !record.data) return null;
      const blob = record.data instanceof Blob
        ? record.data
        : new host.Blob([record.data], { type: record.mime || 'font/ttf' });
      const url = host.URL.createObjectURL(blob);
      activeBlobUrls.set(id, url);
      return url;
    } catch {
      return null;
    }
  }

  async function deleteLocalFont(id) {
    if (activeBlobUrls.has(id)) {
      try { host.URL.revokeObjectURL(activeBlobUrls.get(id)); } catch {}
      activeBlobUrls.delete(id);
    }
    try { await fontStore.del(id); } catch {}
  }

  function parseFontSnippet(raw) {
    const input = String(raw || '').trim();
    let url = '';
    let family = '';
    let fontFaceCss = '';

    const linkMatch = input.match(/<link[^>]+href=["']([^"']+)["'][^>]*>/i);
    if (linkMatch) url = linkMatch[1].trim();

    if (!url) {
      const impMatch = input.match(/@import\s+(?:url\(['"]?([^"')]+)['"]?\)|['"]([^'"]+)['"]);?/i);
      if (impMatch) url = (impMatch[1] || impMatch[2]).trim();
    }
    if (!url && /^https?:\/\/\S+$/i.test(input)) url = input;

    const famMatch = input.match(/font-family\s*:\s*([^;}\r\n]+)/i);
    if (famMatch) family = famMatch[1].split(',')[0].replace(/['"]/g, '').trim();

    if (/@font-face/i.test(input)) {
      const faces = input.match(/@font-face\s*\{[\s\S]*?\}/gi);
      if (faces && faces.length) {
        fontFaceCss = faces.join('\n\n');
        if (!family) {
          const sub = fontFaceCss.match(/font-family\s*:\s*([^;}\r\n]+)/i);
          if (sub) family = sub[1].split(',')[0].replace(/['"]/g, '').trim();
        }
      }
    }

    if (!family && url) {
      const gMatch = url.match(/[?&]family=([^&:+]+)/i);
      if (gMatch) family = decodeURIComponent(gMatch[1]).replace(/\+/g, ' ').trim();
    }

    return { url, family, fontFaceCss };
  }

  function buildFontStack(familyVal) {
    if (!familyVal || familyVal === 'inherit') return '';
    const clean = String(familyVal).replace(/['"]/g, '').trim();
    const isSerif = /mincho|serif|song|ming|kai|fangsong|oldsong|wenkai|扁舟|明朝|宋体|楷体|仿宋/i.test(clean);
    const fb = isSerif
      ? '"Noto Serif SC", "Source Han Serif SC", "Songti SC", "SimSun", serif'
      : '-apple-system, BlinkMacSystemFont, "PingFang SC", "Microsoft YaHei", sans-serif';
    return `"${clean}", ${fb}`;
  }

  function getFontOptions() {
    const opts = [{ value: 'inherit', label: '系统默认', cat: 'default', catLabel: '默认', deletable: false }];
    const catMap = Object.fromEntries(FONT_CATEGORIES.map((c) => [c.id, c.label]));
    const hiddenSet = new Set(store.get().hiddenFonts || []);
    Object.values(BUILTIN_FONTS).forEach((f) => {
      if (hiddenSet.has(f.family)) return;
      opts.push({
        value: f.family,
        label: f.name,
        cat: f.cat || 'serif',
        catLabel: catMap[f.cat] || '字体',
        deletable: true,
        isBuiltin: true,
      });
    });
    const custom = store.get().customFonts || {};
    Object.entries(custom).forEach(([key, data]) => {
      if (!data || typeof data !== 'object') return;
      opts.push({
        value: data.family || key,
        label: data.name || key,
        cat: 'custom',
        catLabel: data.storage === 'idb' ? '本地' : '网络',
        key,
        deletable: true,
        isBuiltin: false,
      });
    });
    return opts;
  }

  function getFontDisplayMeta(familyVal) {
    if (!familyVal || familyVal === 'inherit') return { label: '系统默认', catLabel: '默认' };
    const found = getFontOptions().find((o) => o.value === familyVal);
    if (found) return { label: found.label, catLabel: found.catLabel };
    return { label: String(familyVal), catLabel: '自定' };
  }

  const NOT_ICON = ':not([class*="fa-"]):not(.fa):not(.fas):not(.far):not(.fab):not(.fal):not(.fad):not(.material-icons):not([class*="material-symbols"]):not(.glyphicon)';

  function buildFontOverrideCss(_isPure, fontStack) {
    if (!fontStack) return '';
    // Apply globally (including Welcome Page, chat, status cards, menus, panels) while strictly preserving icon fonts
    return `
html, body {
  --mainFontFamily: ${fontStack} !important;
}
html body,
html body ${NOT_ICON},
html body #sheld,
html body #sheld #chat,
html body #sheld #chat ${NOT_ICON},
html body #sheld .str-chat-clone,
html body #sheld .str-chat-clone ${NOT_ICON},
html body #sheld .str-turn-layer ${NOT_ICON},
html body #str-badge {
  font-family: ${fontStack} !important;
}
`;
  }

  async function applyActiveFont() {
    const seq = ++applySeq;
    const prefs = store.get();
    const isPure = prefs.visualMode === 'pure';
    const activeFamily = isPure ? prefs.pureFontFamily : prefs.themeFontFamily;
    const fontStack = buildFontStack(activeFamily);
    const custom = prefs.customFonts || {};

    let remoteUrl = '';
    let inlineCss = '';

    if (activeFamily && activeFamily !== 'inherit') {
      if (BUILTIN_FONTS[activeFamily]) {
        remoteUrl = BUILTIN_FONTS[activeFamily].url;
      } else {
        const entry = Object.entries(custom).find(([k, v]) => k === activeFamily || v?.family === activeFamily);
        if (entry) {
          const [key, data] = entry;
          if (data.storage === 'idb') {
            const blobUrl = await getLocalFontBlobUrl(key);
            if (blobUrl) {
              const ext = (data.ext || 'ttf').toLowerCase();
              const fmt = ext === 'woff2' ? 'woff2' : (ext === 'woff' ? 'woff' : (ext === 'otf' ? 'opentype' : 'truetype'));
              inlineCss = `@font-face {\n  font-family: "${data.family || key}";\n  src: url("${blobUrl}") format("${fmt}");\n  font-display: swap;\n}`;
            }
          } else if (data.url) {
            remoteUrl = data.url;
          } else if (data.css) {
            inlineCss = data.css;
          }
        }
      }
    }

    if (lifecycle.disposed || seq !== applySeq) return;

    const sig = `${remoteUrl}\0${inlineCss}\0${fontStack}`;
    if (sig === lastAppliedSig && (!fontStack || doc.getElementById(STYLE_FONT_ID))) {
      return;
    }
    lastAppliedSig = sig;

    let linkEl = doc.getElementById(LINK_FONT_ID);
    if (remoteUrl) {
      if (!linkEl) {
        linkEl = doc.createElement('link');
        linkEl.id = LINK_FONT_ID;
        linkEl.rel = 'stylesheet';
        (doc.head || doc.documentElement).appendChild(linkEl);
      }
      if (linkEl.getAttribute('href') !== remoteUrl) linkEl.href = remoteUrl;
    } else if (linkEl) {
      linkEl.remove();
    }

    const overrideCss = buildFontOverrideCss(isPure, fontStack);
    const finalCss = [inlineCss, overrideCss].filter(Boolean).join('\n');
    const styleEl = trackStyle(STYLE_FONT_ID, finalCss);
    // Keep font override stylesheet at the very end of <head> so it always wins cascade order
    if (styleEl && doc.head && doc.head.lastElementChild !== styleEl) {
      doc.head.appendChild(styleEl);
    }
  }

  async function importFile(file, displayName) {
    if (file.size > 50 * 1024 * 1024) throw new Error('字体文件不能超过 50MB');
    const name = String(displayName || file.name.replace(/\.[^/.]+$/, '')).trim();
    if (!name) throw new Error('请输入字体名称');
    const ext = (file.name.split('.').pop() || 'ttf').toLowerCase();
    const mimeMap = { ttf: 'font/ttf', otf: 'font/otf', woff: 'font/woff', woff2: 'font/woff2' };
    const buf = await file.arrayBuffer();
    await saveLocalFont(name, buf, mimeMap[ext] || 'font/ttf');

    const nextFonts = Object.assign({}, store.get().customFonts, {
      [name]: { name, family: name, storage: 'idb', ext },
    });
    const isPure = store.get().visualMode === 'pure';
    store.update(Object.assign(
      { customFonts: nextFonts },
      isPure ? { pureFontFamily: name } : { themeFontFamily: name }
    ));
    await applyActiveFont();
    return name;
  }

  async function importSnippet(rawCode, displayName, familyName) {
    const parsed = parseFontSnippet(rawCode);
    const name = String(displayName || parsed.family || '').trim();
    const family = String(familyName || parsed.family || name).replace(/['"]/g, '').trim();
    if (!name || !family) throw new Error('请填写字体名称与字族');

    const entry = {
      name,
      family,
      url: parsed.url || undefined,
      css: parsed.fontFaceCss || (parsed.url ? '' : String(rawCode).trim()),
    };
    const nextFonts = Object.assign({}, store.get().customFonts, { [name]: entry });
    const isPure = store.get().visualMode === 'pure';
    store.update(Object.assign(
      { customFonts: nextFonts },
      isPure ? { pureFontFamily: family } : { themeFontFamily: family }
    ));
    await applyActiveFont();
    return name;
  }

  async function removeFont(familyVal) {
    if (!familyVal || familyVal === 'inherit') return false;
    if (BUILTIN_FONTS[familyVal]) {
      const hidden = Array.from(new Set([...(store.get().hiddenFonts || []), familyVal]));
      const patch = { hiddenFonts: hidden };
      if (store.get().pureFontFamily === familyVal) patch.pureFontFamily = 'inherit';
      if (store.get().themeFontFamily === familyVal) patch.themeFontFamily = 'inherit';
      store.update(patch);
      await applyActiveFont();
      return true;
    }
    const custom = Object.assign({}, store.get().customFonts);
    const found = Object.entries(custom).find(([k, v]) => k === familyVal || v?.family === familyVal);
    if (!found) return false;
    const [key, data] = found;
    if (data?.storage === 'idb') await deleteLocalFont(key);
    delete custom[key];
    const patch = { customFonts: custom };
    if (store.get().pureFontFamily === familyVal || store.get().pureFontFamily === key) patch.pureFontFamily = 'inherit';
    if (store.get().themeFontFamily === familyVal || store.get().themeFontFamily === key) patch.themeFontFamily = 'inherit';
    store.update(patch);
    await applyActiveFont();
    return true;
  }

  function restoreHiddenFonts() {
    store.update({ hiddenFonts: [] });
  }

  addCleanup(() => {
    doc.getElementById(LINK_FONT_ID)?.remove();
    activeBlobUrls.forEach((url) => {
      try { host.URL.revokeObjectURL(url); } catch {}
    });
    activeBlobUrls.clear();
  });

  return {
    getFontOptions,
    getFontDisplayMeta,
    buildFontStack,
    parseFontSnippet,
    applyActiveFont,
    importFile,
    importSnippet,
    removeFont,
    restoreHiddenFonts,
  };
})();

// === src/core/antilag.js ===
// Lightweight performance guard: iframe hibernation and optional blur cleanup

const antilag = (() => {
  let sweepTimer = null;
  let lazyWakeObs = null;

  function buildAntiLagCss(prefs) {
    if (!prefs.cleanBlur) return '';
    return `
body.str-reading #sheld,
body.str-reading #chat,
body.str-reading #chat .mes[data-str-active="1"],
body.str-reading #chat .mes[data-str-active="1"] .mes_block,
body.str-reading #chat .mes[data-str-active="1"] .mes_text,
body.str-reading #chat .mes[data-str-active="1"] .mes_text * {
  backdrop-filter: none !important;
  -webkit-backdrop-filter: none !important;
}
`;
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

// === src/core/styles-reader.js ===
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
  position: relative !important;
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
.str-foot-retry {
  display: none !important;
}
body.str-reading.str-mode-pure.str-show-retry-status .str-foot-retry.is-visible {
  position: absolute !important;
  left: 50% !important;
  top: 50% !important;
  transform: translate(-50%, -50%) !important;
  display: inline-flex !important;
  align-items: center !important;
  line-height: 1 !important;
  pointer-events: none !important;
}
body.str-reading.str-mode-pure.str-scroll-mode.str-show-retry-status .str-foot-retry.is-visible {
  top: -18px !important;
}
body.str-reading.str-mode-theme.str-show-retry-status #str-retry-badge.is-visible {
  position: fixed !important;
  left: 50% !important;
  bottom: calc(58px + env(safe-area-inset-bottom, 0px)) !important;
  transform: translateX(-50%) !important;
  z-index: 39 !important;
  display: inline-flex !important;
  align-items: center !important;
  padding: 3px 0 !important;
  color: var(--SmartThemeBodyColor, #e8e8e8) !important;
  font-size: 11px !important;
  line-height: 1.35 !important;
  font-variant-numeric: tabular-nums !important;
  pointer-events: none !important;
  opacity: 0.72 !important;
}
body.str-reading.str-mode-theme.str-hide-bot.str-show-retry-status #str-retry-badge.is-visible {
  bottom: calc(10px + env(safe-area-inset-bottom, 0px)) !important;
}
body.str-reading.str-mode-theme.str-bot-open #str-retry-badge.is-visible {
  display: none !important;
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

// === src/core/curl-gl.js ===
// Readest (eBoox) 64-hinge WebGL 3D Page-Curl Engine + High-DPI Canvas2D Page Capture
// Automatically falls back to 2D GPU fold on complex cards (iframes/tables/status cards) or missing WebGL.

const curlGL = (() => {
  const HINGES = 64;
  const ANGLE = Math.PI / (HINGES + 1);
  const VS_SRC = `
attribute vec2 aPos;
attribute vec3 aSurface;
attribute float aShade;
uniform mediump vec2 uPage;
varying mediump vec2 vUv;
varying mediump float vShade;
varying mediump float vHeight;
void main() {
  vUv = aPos;
  vShade = aShade;
  vHeight = aSurface.z;
  float depth = 2.0 * aSurface.z / (7.0 * uPage.x);
  float q = 1.0 - depth;
  vec2 clip = aSurface.xy / uPage * 2.0 - 1.0;
  gl_Position = vec4(clip.x, -clip.y + depth, -depth, q);
}`;
  const FS_SRC = `
precision mediump float;
uniform sampler2D uTex;
uniform vec3 uPaper;
uniform mediump vec2 uPage;
varying mediump vec2 vUv;
varying mediump float vShade;
varying mediump float vHeight;
void main() {
  vec4 c = texture2D(uTex, vUv);
  if (!gl_FrontFacing) {
    c.rgb = mix(c.rgb, uPaper, 0.62);
  }
  c.rgb *= (1.0 - vShade * 0.58);
  if (vHeight > 10.0) {
    vec2 edge = min(vUv, 1.0 - vUv) * uPage / 2.0;
    float border = clamp(1.0 - min(edge.x, edge.y), 0.0, 1.0);
    c.rgb = mix(c.rgb, uPaper * 0.92 + vec3(0.08), 0.35 * border);
  }
  gl_FragColor = vec4(c.rgb, 1.0);
}`;

  let glObj = null;
  let snapA = null;
  let snapB = null;

  function buildMesh(width, height, progress, grabY) {
    const p = Math.max(0, Math.min(1, progress));
    const bend = 0.7 * width;
    const slope = (0.2 - 2 * (grabY - 0.5)) * (1 - p);
    const norm = Math.hypot(1, slope);
    const nx = 1 / norm;
    const ny = slope / norm;
    const fold = width - (width + bend) * p;
    const step = bend / HINGES / norm;
    const vertices = [];
    const dist = (pt) => (pt[0] - fold) * nx + (pt[1] - height / 2) * ny;

    const clip = (poly, edge, above) => {
      const res = [];
      for (let i = 0; i < poly.length; i++) {
        const a = poly[i];
        const b = poly[(i + 1) % poly.length];
        const da = dist(a) - edge;
        const db = dist(b) - edge;
        const inA = above ? da >= 0 : da <= 0;
        const inB = above ? db >= 0 : db <= 0;
        if (inA) res.push(a);
        if (inA !== inB) {
          const t = da / (da - db);
          res.push([a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t]);
        }
      }
      return res;
    };

    const sinHalfA = Math.sin(ANGLE / 2);
    const emitVert = (pt, deform) => {
      const sx = pt[0];
      const sy = pt[1];
      let px = sx;
      let py = sy;
      let z = 0;
      let shade = 0;
      const s = dist(pt);
      if (deform && p > 0 && s > 0) {
        if (step < 1e-6) {
          px -= 2 * s * nx;
          py -= 2 * s * ny;
        } else {
          const turns = Math.min(HINGES, Math.floor(s / step + 1e-7));
          const angle = turns * ANGLE;
          const sum = (step * Math.sin(angle / 2)) / sinHalfA;
          const rem = s - turns * step;
          const halfDiff = (angle - ANGLE) / 2;
          const bentX = sum * Math.cos(halfDiff) + rem * Math.cos(angle);
          z = sum * Math.sin(halfDiff) + rem * Math.sin(angle);
          px -= (s - bentX) * nx;
          py -= (s - bentX) * ny;
          const band = Math.min(HINGES, s / step);
          shade = Math.max(0, 0.25 - Math.abs(0.25 - band / 128));
        }
      }
      vertices.push(sx / width, sy / height, px, py, z, shade);
    };

    const emit = (poly, deform) => {
      for (let i = 1; i + 1 < poly.length; i++) {
        emitVert(poly[0], deform);
        emitVert(poly[i], deform);
        emitVert(poly[i + 1], deform);
      }
    };

    const rect = [[0, 0], [width, 0], [width, height], [0, height]];
    if (p === 0) emit(rect, false);
    else if (p >= 1) return new Float32Array(0);
    else if (step < 1e-6) emit(rect, true);
    else {
      emit(clip(rect, 0, false), true);
      for (let band = 0; band < HINGES; band++) {
        emit(clip(clip(rect, band * step, true), (band + 1) * step, false), true);
      }
      emit(clip(rect, HINGES * step, true), true);
    }
    return new Float32Array(vertices);
  }

  function hexToRgb01(hex) {
    const h = normalizeHex(hex) || '#f3efe6';
    return [
      parseInt(h.slice(1, 3), 16) / 255,
      parseInt(h.slice(3, 5), 16) / 255,
      parseInt(h.slice(5, 7), 16) / 255,
    ];
  }

  function dispose() {
    if (!glObj) return;
    const g = glObj;
    glObj = null;
    try { g.gl.getExtension('WEBGL_lose_context')?.loseContext(); } catch {}
    g.layer.remove();
    snapA = null;
    snapB = null;
  }

  function ensureContext(sheldEl, w, h, dpr) {
    const cw = Math.max(1, Math.round(w * dpr));
    const ch = Math.max(1, Math.round(h * dpr));
    if (glObj) {
      if (glObj.gl.isContextLost()) {
        dispose();
      } else {
        if (glObj.canvas.width !== cw || glObj.canvas.height !== ch) {
          glObj.canvas.width = cw;
          glObj.canvas.height = ch;
          glObj.canvas.style.width = `${w}px`;
          glObj.canvas.style.height = `${h}px`;
          glObj.w = w;
          glObj.h = h;
          glObj.gl.viewport(0, 0, cw, ch);
          glObj.gl.uniform2f(glObj.uPage, w, h);
        }
        if (!glObj.layer.isConnected) sheldEl.appendChild(glObj.layer);
        return glObj;
      }
    }

    const layer = doc.createElement('div');
    layer.className = 'str-turn-layer str-gl-layer';
    layer.style.display = 'none';
    const canvas = doc.createElement('canvas');
    canvas.width = cw;
    canvas.height = ch;
    canvas.style.cssText = `position:absolute;inset:0;width:${w}px;height:${h}px;pointer-events:none;display:block;`;
    layer.appendChild(canvas);
    sheldEl.appendChild(layer);

    const gl = canvas.getContext('webgl', { alpha: true, premultipliedAlpha: true, antialias: true, preserveDrawingBuffer: false });
    if (!gl) {
      layer.remove();
      return null;
    }

    const compile = (type, src) => {
      const s = gl.createShader(type);
      gl.shaderSource(s, src);
      gl.compileShader(s);
      if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) throw new Error('shader');
      return s;
    };

    let prog;
    try {
      prog = gl.createProgram();
      gl.attachShader(prog, compile(gl.VERTEX_SHADER, VS_SRC));
      gl.attachShader(prog, compile(gl.FRAGMENT_SHADER, FS_SRC));
      gl.linkProgram(prog);
      if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) throw new Error('link');
    } catch {
      layer.remove();
      return null;
    }

    gl.useProgram(prog);
    const vbo = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, vbo);
    [['aPos', 2, 0], ['aSurface', 3, 8], ['aShade', 1, 20]].forEach(([name, sz, off]) => {
      const loc = gl.getAttribLocation(prog, name);
      gl.enableVertexAttribArray(loc);
      gl.vertexAttribPointer(loc, sz, gl.FLOAT, false, 24, off);
    });

    const mkTex = (unit) => {
      const t = gl.createTexture();
      gl.activeTexture(gl.TEXTURE0 + unit);
      gl.bindTexture(gl.TEXTURE_2D, t);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
      return t;
    };
    const tex0 = mkTex(0);
    const tex1 = mkTex(1);
    gl.activeTexture(gl.TEXTURE0);
    const uPage = gl.getUniformLocation(prog, 'uPage');
    const uTex = gl.getUniformLocation(prog, 'uTex');
    const uPaper = gl.getUniformLocation(prog, 'uPaper');
    gl.uniform2f(uPage, w, h);
    gl.viewport(0, 0, cw, ch);
    gl.enable(gl.DEPTH_TEST);
    gl.depthFunc(gl.LEQUAL);
    gl.disable(gl.CULL_FACE);
    gl.frontFace(gl.CW);
    gl.enable(gl.BLEND);
    gl.blendFuncSeparate(gl.SRC_ALPHA, gl.ONE_MINUS_SRC_ALPHA, gl.ONE, gl.ONE_MINUS_SRC_ALPHA);

    glObj = { layer, canvas, gl, prog, vbo, tex0, tex1, uPage, uTex, uPaper, w, h };
    return glObj;
  }

  function uploadTex(g, unit, srcCanvas) {
    const gl = g.gl;
    gl.activeTexture(gl.TEXTURE0 + unit);
    gl.bindTexture(gl.TEXTURE_2D, unit === 0 ? g.tex0 : g.tex1);
    gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, 0);
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, srcCanvas);
  }

  function draw(g, progress, grabY, returning) {
    const gl = g.gl;
    const w = g.w;
    const h = g.h;
    gl.clearColor(0, 0, 0, 0);
    gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT);
    gl.frontFace(gl.CW);
    const drawArr = (verts, unit) => {
      if (!verts.length) return;
      gl.uniform1i(g.uTex, unit);
      gl.bindBuffer(gl.ARRAY_BUFFER, g.vbo);
      gl.bufferData(gl.ARRAY_BUFFER, verts, gl.DYNAMIC_DRAW);
      gl.drawArrays(gl.TRIANGLES, 0, verts.length / 6);
    };
    const effP = Math.max(0, Math.min(1, progress)) * 0.86;
    if (returning) {
      drawArr(buildMesh(w, h, 0, 0.5), 0);
      drawArr(buildMesh(w, h, 0.86 - effP, grabY), 1);
    } else {
      drawArr(buildMesh(w, h, effP, grabY), 0);
    }
  }

  function getSnapCanvas(slot, w, h, dpr) {
    let cvs = slot === 0 ? snapA : snapB;
    if (!cvs) {
      cvs = doc.createElement('canvas');
      if (slot === 0) snapA = cvs;
      else snapB = cvs;
    }
    const cw = Math.max(1, Math.round(w * dpr));
    const ch = Math.max(1, Math.round(h * dpr));
    if (cvs.width !== cw) cvs.width = cw;
    if (cvs.height !== ch) cvs.height = ch;
    return cvs;
  }

  function hasVisibleComplexCard(mesText, vr) {
    const nodes = mesText.querySelectorAll('iframe, .str-status-card, details.str-rich-details[open], table, canvas');
    for (let i = 0; i < nodes.length; i++) {
      const r = nodes[i].getBoundingClientRect();
      if (r.width > 2 && r.height > 2 && r.right > vr.left + 1 && r.left < vr.right - 1) return true;
    }
    return false;
  }

  function capturePage(slot, chatEl, mesEl, headerEl, footerEl, w, h, dpr) {
    const vp = mesEl?.querySelector('.mes_block');
    const mesText = mesEl?.querySelector('.mes_text');
    if (!vp || !mesText || !chatEl) return null;
    const cr = chatEl.getBoundingClientRect();
    const vr = vp.getBoundingClientRect();
    if (!cr.width || !cr.height || !vr.width || !vr.height) return null;
    if (hasVisibleComplexCard(mesText, vr)) return null;

    const cvs = getSnapCanvas(slot, w, h, dpr);
    const ctx = cvs.getContext('2d', { alpha: false });
    if (!ctx) return null;

    const prefs = store.get();
    const eff = store.getEffectivePureColors();
    const wp = prefs.pureBgEnabled && prefs.pureBgId ? wallpaperDB.getById(prefs.pureBgId) : null;

    ctx.save();
    ctx.scale(cvs.width / w, cvs.height / h);

    // 1. Paper / wallpaper background (use cached decoded imgEl for 0.1ms blit)
    ctx.fillStyle = wp?.palette?.mid || prefs.purePaper || '#f3efe6';
    ctx.fillRect(0, 0, w, h);
    if (wp?.imgEl) {
      const bw = wp.imgEl.naturalWidth || wp.imgEl.width || 0;
      const bh = wp.imgEl.naturalHeight || wp.imgEl.height || 0;
      if (bw > 0 && bh > 0) {
        const sc = Math.max(w / bw, h / bh);
        const dw = bw * sc;
        const dh = bh * sc;
        try { ctx.drawImage(wp.imgEl, (w - dw) / 2, (h - dh) / 2, dw, dh); } catch {}
      }
    }

    const metricCache = new Map();
    const getFontMetrics = (fontStr) => {
      let m = metricCache.get(fontStr);
      if (!m) {
        ctx.font = fontStr;
        const tm = ctx.measureText('国Hg');
        const asc = tm.fontBoundingBoxAscent || tm.actualBoundingBoxAscent || 0;
        const desc = tm.fontBoundingBoxDescent || tm.actualBoundingBoxDescent || 0;
        m = { asc, desc, boxH: asc + desc };
        metricCache.set(fontStr, m);
      }
      return m;
    };
    const baselineY = (topPx, boxH, fm) => (fm.boxH > 0 ? topPx + (boxH - fm.boxH) * 0.5 + fm.asc : topPx + boxH * 0.8);

    ctx.textBaseline = 'alphabetic';
    const supportsLS = 'letterSpacing' in ctx;
    const drawElText = (el, fallbackAlpha, parentEl = null) => {
      if (!el || !el.textContent) return;
      const r = el.getBoundingClientRect();
      if (r.width <= 0 || r.height <= 0) return;
      const cs = host.getComputedStyle(el);
      const fontStr = `${cs.fontStyle} ${cs.fontWeight} ${cs.fontSize} ${cs.fontFamily}`;
      const fm = getFontMetrics(fontStr);
      ctx.save();
      const op = parseFloat(cs.opacity);
      const pOp = parentEl ? parseFloat(host.getComputedStyle(parentEl).opacity) : 1;
      ctx.globalAlpha = (Number.isFinite(op) ? op : fallbackAlpha) * (Number.isFinite(pOp) ? pOp : 1);
      ctx.fillStyle = cs.color || eff.ink;
      ctx.font = fontStr;
      if (supportsLS) ctx.letterSpacing = cs.letterSpacing || 'normal';
      ctx.fillText(el.textContent, r.left - cr.left, baselineY(r.top - cr.top, r.height, fm));
      if (supportsLS) ctx.letterSpacing = '0px';
      ctx.restore();
    };

    if (prefs.pureShowHeader && headerEl) {
      drawElText(headerEl.querySelector('#str-heading'), 0.58, headerEl);
    }
    if (prefs.pureShowFooter && footerEl) {
      const spans = footerEl.querySelectorAll('span');
      drawElText(spans[0], 0.58, footerEl);
      drawElText(spans[spans.length - 1], 0.58, footerEl);
    }

    // Clip to text viewport
    ctx.save();
    ctx.beginPath();
    ctx.rect(vr.left - cr.left - 2, vr.top - cr.top - 2, vr.width + 4, vr.height + 4);
    ctx.clip();

    // Visible images
    const imgs = mesText.querySelectorAll('img');
    for (let i = 0; i < imgs.length; i++) {
      const im = imgs[i];
      if (!im.complete || !im.naturalWidth) continue;
      const r = im.getBoundingClientRect();
      if (r.right < vr.left || r.left > vr.right || r.width <= 0 || r.height <= 0) continue;
      try { ctx.drawImage(im, r.left - cr.left, r.top - cr.top, r.width, r.height); } catch {}
    }

    // Fast line binary-search text extraction
    const range = doc.createRange();
    const styleCache = new WeakMap();
    const getStyle = (el) => {
      let st = styleCache.get(el);
      if (!st) {
        const cs = host.getComputedStyle(el);
        const fontStr = `${cs.fontStyle} ${cs.fontWeight} ${cs.fontSize} ${cs.fontFamily}`;
        const op = parseFloat(cs.opacity);
        st = {
          font: fontStr,
          fm: getFontMetrics(fontStr),
          color: cs.color || eff.ink,
          opacity: Number.isFinite(op) ? op : 1,
          letterSpacing: cs.letterSpacing || 'normal',
        };
        styleCache.set(el, st);
      }
      return st;
    };
    const charRect = (node, idx) => {
      range.setStart(node, idx);
      range.setEnd(node, idx + 1);
      return range.getBoundingClientRect();
    };

    const walker = doc.createTreeWalker(mesText, 4);
    let node;
    while ((node = walker.nextNode())) {
      const raw = node.nodeValue;
      if (!raw || !raw.trim()) continue;
      const parent = node.parentElement;
      if (!parent || parent.tagName === 'STYLE' || parent.tagName === 'SCRIPT') continue;
      range.selectNodeContents(node);
      const br = range.getBoundingClientRect();
      if (br.width <= 0 || br.height <= 0 || br.right < vr.left - 2 || br.left > vr.right + 2) continue;

      const st = getStyle(parent);
      ctx.font = st.font;
      ctx.fillStyle = st.color;
      ctx.globalAlpha = st.opacity;

      const len = raw.length;
      let i = 0;
      while (i < len) {
        const r0 = charRect(node, i);
        if (r0.width === 0 && r0.height === 0) { i++; continue; }
        let lo = i;
        let hi = len - 1;
        let lineEnd = i;
        while (lo <= hi) {
          const mid = (lo + hi) >> 1;
          const rm = charRect(node, mid);
          if (rm.width === 0 && rm.height === 0) { lo = mid + 1; continue; }
          const sameCol = Math.abs(rm.left - r0.left) < vr.width + 8 && rm.left >= r0.left - 2;
          const sameLine = Math.abs(rm.top - r0.top) < Math.max(4, r0.height * 0.45);
          if (sameCol && sameLine) { lineEnd = mid; lo = mid + 1; }
          else hi = mid - 1;
        }
        const rLast = lineEnd === i ? r0 : charRect(node, lineEnd);
        if (rLast.right >= vr.left - 2 && r0.left <= vr.right + 2 && r0.bottom >= vr.top - 2 && r0.top <= vr.bottom + 2) {
          const lineStr = raw.slice(i, lineEnd + 1).replace(/[\r\n]+/g, '');
          const drawX = r0.left - cr.left;
          const drawY = baselineY(r0.top - cr.top, r0.height, st.fm);
          if (lineStr && supportsLS) {
            ctx.letterSpacing = st.letterSpacing;
            if (lineStr.length >= 4) {
              const actualW = rLast.right - r0.left;
              const measW = ctx.measureText(lineStr).width;
              const diff = actualW - measW;
              const delta = diff / (lineStr.length - 1);
              if (delta > 0.08 && delta < 4 && diff < actualW * 0.35) {
                const baseLs = parseFloat(st.letterSpacing) || 0;
                ctx.letterSpacing = `${(baseLs + delta).toFixed(2)}px`;
              }
            }
            ctx.fillText(lineStr, drawX, drawY);
            ctx.letterSpacing = '0px';
          } else if (lineStr) {
            ctx.fillText(lineStr, drawX, drawY);
          }
        }
        i = lineEnd + 1;
      }
    }

    ctx.globalAlpha = 1;
    ctx.restore();
    ctx.restore();
    return cvs;
  }

  addCleanup(dispose);

  return { ensureContext, uploadTex, draw, capturePage, hexToRgb01, dispose };
})();

// === src/core/animator.js ===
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

// === src/core/chrome.js ===
// Reader Chrome: Pure Mode header/footer and Theme Mode page badge

const readerChrome = (() => {
  let headerEl = null;
  let headingEl = null;
  let headActionsEl = null;
  let footerEl = null;
  let footLeftEl = null;
  let footRetryEl = null;
  let footRightEl = null;
  let footPageEl = null;
  let footGenEl = null;
  let scrollNavEl = null;
  let scrollPrevBtn = null;
  let scrollNextBtn = null;
  let badgeEl = null;
  let badgeTextEl = null;
  let badgeGenEl = null;
  let retryBadgeEl = null;
  let retryTextEl = null;
  let fallbackEl = null;
  let isGenerating = false;

  function syncGenIndicator(el) {
    if (!el) return;
    const nextState = isGenerating ? 'gen' : 'idle';
    if (el.getAttribute('data-state') === nextState) return;
    el.setAttribute('data-state', nextState);
    el.innerHTML = isGenerating
      ? '<i class="fa-solid fa-circle-notch"></i>'
      : '<i class="fa-solid fa-feather"></i>';
  }

  function setGenerating(val) {
    const next = Boolean(val);
    if (next === isGenerating) return;
    isGenerating = next;
    syncGenIndicator(footGenEl);
    syncGenIndicator(badgeGenEl);
  }

  function setRetryState(state) {
    const src = state && typeof state === 'object' ? state : host.__ST_CTX2TOOL_STATE__;
    const count = Math.max(0, Number(src?.retryDisplayCount ?? src?.retryCount ?? 0) || 0);
    const max = Math.max(1, Number(src?.retryMaxCount ?? 3) || 3);
    const visible = count > 0;
    const txt = visible ? `${count}-${max}` : '';
    if (footRetryEl) {
      if (footRetryEl.textContent !== txt) footRetryEl.textContent = txt;
      footRetryEl.classList.toggle('is-visible', visible);
    }
    if (retryBadgeEl) {
      if (retryTextEl && retryTextEl.textContent !== txt) retryTextEl.textContent = txt;
      retryBadgeEl.classList.toggle('is-visible', visible);
    }
  }

  function builtinMeta(id) {
    return HEADER_BUILTIN_ACTIONS.find((a) => a.id === id) || null;
  }

  // === ST-QuickMenu (消息操作菜单) companion bridge ===
  // We do NOT scan any ST menu ourselves and we deliberately store only an id:
  // labels/icons/availability come live from the menu script, so aliases and custom
  // icons stay in sync and there is exactly one implementation of every action.
  function stqmApi() {
    const api = host.STQuickMenu;
    if (!api) return null;
    const canResolve = typeof api.resolveButtons === 'function' || typeof api.listActions === 'function';
    const canRun = typeof api.runButton === 'function' || typeof api.runAction === 'function';
    return canResolve && canRun ? api : null;
  }

  function buildStqmContext() {
    let mes = null;
    try { mes = readerEngine.getActiveMessage(); } catch {}
    const parsed = mes ? Number(mes.getAttribute('mesid')) : NaN;
    const mesId = Number.isFinite(parsed) ? parsed : null;
    const isUser = Boolean(mes && mes.getAttribute('is_user') === 'true');
    const isLatest = Boolean(mes && mes.classList.contains('last_mes'));
    return {
      hasMessage: Boolean(mes && mesId != null),
      mesId,
      mesEl: mes,
      isLatest,
      isUser,
      isLatestAi: isLatest && !isUser,
    };
  }

  // Legacy (menu-only) fallback for an older ST-QuickMenu build: cached for 500ms.
  let stqmCache = { key: '', at: 0, list: [], api: null };
  function legacyMenuActions(api) {
    const mes = (() => { try { return readerEngine.getActiveMessage(); } catch { return null; } })();
    const key = mes ? `${mes.getAttribute('mesid') || ''}|${mes.getAttribute('is_user') || ''}` : '';
    const now = host.performance.now();
    if (stqmCache.api === api && stqmCache.key === key && now - stqmCache.at < 500) return stqmCache.list;
    let list = [];
    try { list = api.listActions(buildStqmContext()) || []; } catch {}
    stqmCache = { key, at: now, list, api };
    return list;
  }

  function resolveStqmEntry(entry) {
    const api = host.STQuickMenu;
    if (!api || !entry?.token) return null;
    // New catalog API: targeted resolution of the one id we need (no full scan).
    if (typeof api.resolveButtons === 'function') {
      let list = [];
      try { list = api.resolveButtons([entry.token], buildStqmContext()) || []; } catch {}
      const hit = Array.isArray(list) ? list[0] : null;
      if (!hit || !hit.label || hit.available === false) return null;
      return hit;
    }
    if (typeof api.listActions === 'function') {
      const hit = legacyMenuActions(api).find((a) => a.token === entry.token);
      if (!hit) return null;
      return { id: entry.token, label: hit.label, icon: hit.icon, danger: Boolean(hit.danger), available: true };
    }
    return null;
  }

  // One batched resolution per header render, cached until st-menu reports a new revision.
  let stqmBatchCache = { key: '', map: new Map() };
  function resolveStqmBatch(entries) {
    const map = new Map();
    const api = host.STQuickMenu;
    const tokens = entries.filter((e) => e.type === 'stqm' && e.token).map((e) => e.token);
    if (!api || !tokens.length) return map;
    if (typeof api.resolveButtons === 'function') {
      const mesId = (() => {
        try { return readerEngine.getActiveMessage()?.getAttribute('mesid') || ''; } catch { return ''; }
      })();
      const revision = typeof api.getRevision === 'function' ? api.getRevision() : null;
      const build = typeof api.version === 'string' ? api.version : '';
      const cacheKey = `${build}|${revision === null ? 'legacy' : revision}|${mesId}|${tokens.join('\u0001')}`;
      if (revision !== null && stqmBatchCache.key === cacheKey) return stqmBatchCache.map;
      let list = [];
      try { list = api.resolveButtons(tokens, buildStqmContext()) || []; } catch {}
      for (const item of list) {
        if (item && item.id) map.set(item.id, item);
      }
      if (revision !== null) stqmBatchCache = { key: cacheKey, map };
      return map;
    }
    if (typeof api.listActions === 'function') {
      const menu = legacyMenuActions(api);
      for (const token of tokens) {
        const hit = menu.find((a) => a.token === token);
        if (hit) map.set(token, { id: token, label: hit.label, icon: hit.icon, danger: hit.danger, available: true });
      }
    }
    return map;
  }

  function glyphOf(label) {
    const chars = Array.from(String(label || '').trim());
    return chars.length ? chars[0] : '?';
  }

  function headerEntryMeta(entry, stqmMap) {
    if (!entry) return { icon: 'fa-solid fa-circle', label: '', visible: false, danger: false };
    if (entry.type === 'stqm') {
      const hit = stqmMap ? stqmMap.get(entry.token) : resolveStqmEntry(entry);
      if (!hit || !hit.label || hit.available === false) {
        return { icon: 'fa-solid fa-ellipsis', label: '菜单操作（不可用）', visible: false, danger: false };
      }
      const icon = hit.icon || '';
      return {
        icon,
        glyph: icon ? '' : glyphOf(hit.label),
        label: hit.label,
        tooltip: hit.label,
        visible: true,
        danger: Boolean(hit.danger),
      };
    }
    const meta = builtinMeta(entry.id);
    if (entry.id === 'hidden_toggle') {
      const showing = Boolean(store.get().showHiddenFloors);
      return {
        icon: showing ? 'fa-solid fa-eye' : 'fa-solid fa-eye-slash',
        glyph: '',
        label: meta?.label || '显示隐藏楼层',
        tooltip: showing ? '隐藏楼层：当前显示（点击跳过）' : '隐藏楼层：当前跳过（点击临时显示）',
        visible: Boolean(meta),
        danger: false,
        active: showing,
      };
    }
    return {
      icon: meta?.icon || 'fa-solid fa-circle',
      glyph: '',
      label: meta?.label || entry.id || '',
      tooltip: meta?.label || '',
      visible: Boolean(meta),
      danger: false,
      active: false,
    };
  }

  function resolveHeaderEntry(entry) {
    return headerEntryMeta(entry, null);
  }

  function runHeaderAction(entry) {
    if (!entry) return;
    if (entry.type === 'stqm') {
      const api = stqmApi();
      if (!api) {
        notify('info', '未检测到「消息操作菜单」脚本');
        return;
      }
      const runner = typeof api.runButton === 'function' ? api.runButton : api.runAction;
      try {
        Promise.resolve(runner.call(api, entry.token, buildStqmContext())).catch(() => {});
      } catch {}
      return;
    }
    switch (entry.id) {
      case 'panel':
        readerPanel.open();
        break;
      case 'bars':
        fullscreenShell.openBars();
        break;
      case 'input':
        readerEngine.setBotBar(true);
        break;
      case 'hidden_toggle': {
        const next = !store.get().showHiddenFloors;
        store.update({ showHiddenFloors: next });
        notify('info', next ? '已临时显示隐藏楼层' : '已隐藏跳过的楼层');
        break;
      }
      default:
        break;
    }
  }

  function makeHeaderButton(entry, meta) {
    const btn = doc.createElement('button');
    btn.type = 'button';
    btn.className = 'str-head-btn';
    btn.setAttribute('data-str-head-action', entry.type === 'stqm' ? 'stqm' : entry.id);
    if (meta.danger) btn.classList.add('is-danger');
    if (meta.active) btn.classList.add('is-active');
    if (meta.glyph) {
      btn.classList.add('is-glyph');
      btn.textContent = meta.glyph;
    } else {
      btn.innerHTML = `<i class="${escapeHtml(meta.icon)}"></i>`;
    }
    btn.title = meta.tooltip || meta.label || '';
    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      runHeaderAction(entry);
    });
    return btn;
  }

  function renderHeaderButtons() {
    if (!headActionsEl) return;
    let list = [];
    try { list = store.get().headerButtons || []; } catch {}
    const stqmMap = resolveStqmBatch(list);
    const parts = [];
    const metas = [];
    const mesId = (() => {
      try { return readerEngine.getActiveMessage()?.getAttribute('mesid') || ''; } catch { return ''; }
    })();
    for (const entry of list) {
      const meta = headerEntryMeta(entry, stqmMap);
      metas.push(meta);
      parts.push(`${entry.type}:${entry.id || entry.token || ''}:${meta.visible ? 1 : 0}:${meta.active ? 1 : 0}:${meta.icon}:${meta.label}`);
    }
    const sig = `${mesId}|${parts.join('|')}`;
    if (headActionsEl.getAttribute('data-sig') === sig) return;
    headActionsEl.setAttribute('data-sig', sig);
    headActionsEl.replaceChildren();
    list.forEach((entry, i) => {
      if (!metas[i].visible) return;
      headActionsEl.appendChild(makeHeaderButton(entry, metas[i]));
    });
  }

  function ensure() {
    if (!headerEl) {
      headerEl = doc.createElement('div');
      headerEl.id = 'str-header';
      headingEl = doc.createElement('div');
      headingEl.id = 'str-heading';
      headActionsEl = doc.createElement('div');
      headActionsEl.id = 'str-head-actions';
      headActionsEl.className = 'str-head-actions';
      headerEl.append(headingEl, headActionsEl);
    }

    if (!footerEl) {
      footerEl = doc.createElement('div');
      footerEl.id = 'str-footer';
      footLeftEl = doc.createElement('span');
      footRetryEl = doc.createElement('span');
      footRetryEl.className = 'str-foot-retry';
      footRetryEl.setAttribute('aria-hidden', 'true');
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
      footRightEl.className = 'str-foot-right';
      footGenEl = doc.createElement('span');
      footGenEl.className = 'str-gen-ind';
      footGenEl.setAttribute('aria-hidden', 'true');
      syncGenIndicator(footGenEl);
      footPageEl = doc.createElement('span');
      footRightEl.append(footGenEl, footPageEl);
      footerEl.append(footLeftEl, footRetryEl, scrollNavEl, footRightEl);
      footerEl.addEventListener('click', (e) => {
        if (e.target.closest('button')) return;
        e.stopPropagation();
        fullscreenShell.toggleBotBar();
      });
    }

    if (!badgeEl) {
      badgeEl = doc.createElement('div');
      badgeEl.id = 'str-badge';
      badgeGenEl = doc.createElement('span');
      badgeGenEl.className = 'str-gen-ind';
      badgeGenEl.setAttribute('aria-hidden', 'true');
      syncGenIndicator(badgeGenEl);
      badgeTextEl = doc.createElement('span');
      badgeEl.append(badgeGenEl, badgeTextEl);
      badgeEl.addEventListener('click', (e) => {
        e.stopPropagation();
        readerPanel.open();
      });
    }

    if (!retryBadgeEl) {
      retryBadgeEl = doc.createElement('div');
      retryBadgeEl.id = 'str-retry-badge';
      retryBadgeEl.setAttribute('aria-hidden', 'true');
      retryTextEl = doc.createElement('span');
      retryBadgeEl.appendChild(retryTextEl);
      setRetryState();
    }

    if (!fallbackEl) {
      fallbackEl = doc.createElement('div');
      fallbackEl.id = 'str-all-hidden-fallback';
      fallbackEl.innerHTML = `
        <i class="fa-solid fa-eye-slash str-ahf-icon"></i>
        <div class="str-ahf-title">当前所有楼层均已隐藏</div>
        <div class="str-ahf-desc">可在目录中恢复显示，或临时开启显示隐藏楼层</div>
        <div class="str-ahf-actions">
          <button type="button" class="str-ahf-btn" data-ahf="show">临时显示隐藏楼层</button>
          <button type="button" class="str-ahf-btn" data-ahf="catalog">打开目录</button>
        </div>
      `;
      fallbackEl.addEventListener('click', (e) => {
        const btn = e.target.closest?.('button[data-ahf]');
        if (!btn) return;
        e.stopPropagation();
        const act = btn.getAttribute('data-ahf');
        if (act === 'show') {
          store.update({ showHiddenFloors: true });
        } else if (act === 'catalog') {
          if (typeof host.STCatalog?.open === 'function') {
            try { host.STCatalog.open(); } catch {}
          } else {
            notify('info', '未检测到目录脚本');
          }
        }
      });
    }
  }

  function setAllHiddenFallback(chatEl, show) {
    if (!chatEl) return;
    ensure();
    if (show) {
      const catBtn = fallbackEl.querySelector('button[data-ahf="catalog"]');
      if (catBtn) catBtn.style.display = typeof host.STCatalog?.open === 'function' ? '' : 'none';
      if (!chatEl.contains(fallbackEl)) chatEl.appendChild(fallbackEl);
      fallbackEl.classList.add('is-visible');
    } else if (fallbackEl) {
      fallbackEl.classList.remove('is-visible');
      if (fallbackEl.isConnected) fallbackEl.remove();
    }
  }

  function mount(chatEl, isPure) {
    if (!chatEl) return;
    ensure();
    if (isPure) {
      if (chatEl.firstElementChild !== headerEl) chatEl.prepend(headerEl);
      if (!chatEl.contains(footerEl)) chatEl.appendChild(footerEl);
      if (badgeEl.isConnected) badgeEl.remove();
      if (retryBadgeEl.isConnected) retryBadgeEl.remove();
      renderHeaderButtons();
    } else {
      if (headerEl.isConnected) headerEl.remove();
      if (footerEl.isConnected) footerEl.remove();
      if (!doc.body.contains(badgeEl)) doc.body.appendChild(badgeEl);
      if (!doc.body.contains(retryBadgeEl)) doc.body.appendChild(retryBadgeEl);
    }
  }

  function unmount() {
    headerEl?.remove();
    footerEl?.remove();
    badgeEl?.remove();
    retryBadgeEl?.remove();
    fallbackEl?.remove();
  }

  function setQuickPageText(txt) {
    if (footPageEl && footPageEl.textContent !== txt) {
      footPageEl.textContent = txt;
    }
  }

  function update({ activeMes, isScroll, page, totalPages, words, scrollPct, canPrevChap, canNextChap, badgeStyle }) {
    renderHeaderButtons();
    if (!activeMes) {
      if (headingEl) headingEl.textContent = '翻页阅读';
      if (footLeftEl) footLeftEl.textContent = '';
      if (footPageEl) footPageEl.textContent = '';
      if (badgeTextEl) badgeTextEl.textContent = '';
      return;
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

    if (footPageEl && footPageEl.textContent !== rightTxt) footPageEl.textContent = rightTxt;
    if (badgeEl) {
      const bStyle = badgeStyle || 'pill';
      if (badgeEl.getAttribute('data-badge-style') !== bStyle) {
        badgeEl.setAttribute('data-badge-style', bStyle);
      }
      const badgeTxt = bStyle === 'minimal' ? rightTxt : `${mesId} · ${rightTxt}`;
      if (badgeTextEl && badgeTextEl.textContent !== badgeTxt) badgeTextEl.textContent = badgeTxt;
      const pct = isScroll ? rightTxt : `${Math.round(((page + 1) / Math.max(1, totalPages)) * 100)}%`;
      badgeEl.style.setProperty('--str-progress', pct);
    }
  }

  function getElements() {
    return { headerEl, footerEl, badgeEl };
  }

  function isChromeNode(node) {
    if (!node) return false;
    return Boolean(headerEl?.contains(node) || footerEl?.contains(node) || badgeEl?.contains(node) || retryBadgeEl?.contains(node) || fallbackEl?.contains(node));
  }

  addCleanup(unmount);

  return { mount, unmount, update, setQuickPageText, setGenerating, setRetryState, setAllHiddenFallback, getElements, isChromeNode, resolveHeaderEntry };
})();

// === src/core/fullscreen-shell.js ===
// Fullscreen Shell: Independent Top/Bottom bar reveal, sheld height lock & visualViewport keyboard sync

const fullscreenShell = (() => {
  let sheldEl = null;
  let onRelayout = null;
  let lockedSheldH = 0;
  let unlockTimer = null;
  let vpRaf = 0;
  let wasKbOpen = false;
  let lastBarCloseAt = 0;
  let formResizeObserver = null;

  const hasHiddenTop = () => doc.body.classList.contains('str-hide-top');
  const hasHiddenBot = () => doc.body.classList.contains('str-hide-bot');
  const hasAnyHiddenBar = () => hasHiddenTop() || hasHiddenBot();
  const isTopOpen = () => hasHiddenTop() && doc.body.classList.contains('str-top-open');
  const isBotOpen = () => hasHiddenBot() && doc.body.classList.contains('str-bot-open');
  const isLocked = () => Boolean(lockedSheldH);
  const isRecentlyClosed = (ms = 350) => (Date.now() - lastBarCloseAt) < ms;
  const hasOpenDrawer = () => Boolean(
    doc.querySelector('#top-settings-holder .drawer-content.openDrawer, #rightNavHolder .drawer-content.openDrawer')
  );

  function lockSheldHeight(lock) {
    if (unlockTimer) {
      host.clearTimeout(unlockTimer);
      unlockTimer = null;
    }
    if (!sheldEl) return;
    if (lock) {
      if (!hasHiddenBot()) return;
      const h = lockedSheldH || sheldEl.clientHeight || host.innerHeight;
      if (h > 200) {
        lockedSheldH = h;
        sheldEl.style.setProperty('height', `${h}px`, 'important');
        sheldEl.style.setProperty('bottom', 'auto', 'important');
      }
    } else {
      sheldEl.style.removeProperty('height');
      sheldEl.style.removeProperty('bottom');
      lockedSheldH = 0;
    }
  }

  function clearBottomInline() {
    const form = doc.getElementById('form_sheld');
    if (!form) return;
    form.style.removeProperty('top');
    form.style.removeProperty('bottom');
  }

  function syncBottomPos() {
    if (!isBotOpen()) return;
    const form = doc.getElementById('form_sheld');
    if (!form) return;
    const vv = host.visualViewport;
    const viewTop = vv ? (vv.offsetTop || 0) : 0;
    const viewH = vv ? vv.height : (host.innerHeight || doc.documentElement.clientHeight || 0);
    const formH = form.getBoundingClientRect().height || 52;
    const targetTop = Math.max(viewTop + 48, Math.round(viewTop + viewH - formH));
    form.style.setProperty('bottom', 'auto', 'important');
    form.style.setProperty('top', `${targetTop}px`, 'important');
  }

  function setTopBar(open, { keepBot = false } = {}) {
    const show = Boolean(open);
    if (show && !hasHiddenTop()) return;
    const was = doc.body.classList.contains('str-top-open');
    doc.body.classList.toggle('str-top-open', show);
    if (show && !keepBot) setBotBar(false);
    else if (!show && was) lastBarCloseAt = Date.now();
  }

  function setBotBar(open, { keepTop = false } = {}) {
    const show = Boolean(open);
    if (show && !hasHiddenBot()) return;
    const was = doc.body.classList.contains('str-bot-open');
    doc.body.classList.toggle('str-bot-open', show);
    if (show) {
      if (!keepTop) doc.body.classList.remove('str-top-open');
      lockSheldHeight(true);
      syncBottomPos();
      host.setTimeout(syncBottomPos, 60);
    } else {
      if (was) lastBarCloseAt = Date.now();
      clearBottomInline();
      const form = doc.getElementById('form_sheld');
      if (form && form.contains(doc.activeElement)) {
        try { doc.activeElement.blur(); } catch {}
      }
      if (unlockTimer) host.clearTimeout(unlockTimer);
      if (!hasHiddenBot()) {
        lockSheldHeight(false);
        return;
      }
      unlockTimer = host.setTimeout(() => {
        unlockTimer = null;
        if (!isBotOpen() && !doc.body.classList.contains('str-kb-open')) {
          lockSheldHeight(false);
          onRelayout?.();
        }
      }, 200);
    }
  }

  function openBars() {
    if (!hasAnyHiddenBar()) return false;
    if (hasHiddenTop()) setTopBar(true, { keepBot: true });
    if (hasHiddenBot()) setBotBar(true, { keepTop: true });
    return true;
  }

  function toggleBotBar() {
    if (hasHiddenBot()) setBotBar(!isBotOpen());
  }

  function closeBars() {
    lastBarCloseAt = Date.now();
    if (!hasOpenDrawer()) setTopBar(false);
    setBotBar(false);
  }

  function updateViewport() {
    vpRaf = 0;
    if (!hasAnyHiddenBar()) return;
    const vv = host.visualViewport;
    const ih = host.innerHeight || doc.documentElement.clientHeight || 0;
    const kbOpen = Boolean(vv && ih - vv.height > 100);
    doc.body.classList.toggle('str-kb-open', kbOpen);
    doc.documentElement.style.setProperty('--str-vh', kbOpen ? `${Math.round(vv.height)}px` : '100dvh');
    doc.documentElement.style.setProperty('--str-vtop', kbOpen ? `${Math.max(0, Math.round(vv.offsetTop || 0))}px` : '0px');
    syncBottomPos();
    if (wasKbOpen && !kbOpen && !isBotOpen()) {
      if (unlockTimer) host.clearTimeout(unlockTimer);
      unlockTimer = host.setTimeout(() => {
        unlockTimer = null;
        if (!isBotOpen() && !doc.body.classList.contains('str-kb-open')) {
          lockSheldHeight(false);
          onRelayout?.();
        }
      }, 180);
    }
    wasKbOpen = kbOpen;
  }

  function scheduleViewport() {
    if (!vpRaf && hasAnyHiddenBar()) {
      vpRaf = host.requestAnimationFrame(updateViewport);
    }
  }

  function reset() {
    lockSheldHeight(false);
    clearBottomInline();
    wasKbOpen = false;
    doc.body.classList.remove('str-top-open', 'str-bot-open', 'str-kb-open');
    ['--str-vh', '--str-vtop'].forEach((k) => doc.documentElement.style.removeProperty(k));
  }

  function init(sheld, relayoutCb) {
    sheldEl = sheld;
    onRelayout = relayoutCb;

    const formEl = doc.getElementById('form_sheld');
    if (formEl && typeof host.ResizeObserver === 'function') {
      formResizeObserver = new host.ResizeObserver(() => {
        if (isBotOpen()) syncBottomPos();
      });
      formResizeObserver.observe(formEl);
    }

    if (host.visualViewport) {
      onHost(host.visualViewport, 'resize', scheduleViewport, { passive: true });
      onHost(host.visualViewport, 'scroll', scheduleViewport, { passive: true });
    }
  }

  addCleanup(() => {
    if (vpRaf) { host.cancelAnimationFrame(vpRaf); vpRaf = 0; }
    if (unlockTimer) { host.clearTimeout(unlockTimer); unlockTimer = null; }
    if (formResizeObserver) { try { formResizeObserver.disconnect(); } catch {} formResizeObserver = null; }
    reset();
  });

  return {
    init,
    hasHiddenTop,
    hasHiddenBot,
    hasAnyHiddenBar,
    isTopOpen,
    isBotOpen,
    isLocked,
    isRecentlyClosed,
    hasOpenDrawer,
    setTopBar,
    setBotBar,
    openBars,
    toggleBotBar,
    closeBars,
    syncBottomPos,
    scheduleViewport,
    reset,
  };
})();

// === src/core/gestures.js ===
// Gesture, Tap-Zone, Keyboard & Send-Follow Input Controller

const readerGestures = (() => {
  // Do NOT block #str-header so tapping the header title/blank area smoothly reveals #top-bar!
  // img/canvas + 柏宝绘(div[data-bbi-slot])/媒体容器: 点图与图上按键只作用于扩展本身，不触发翻页/中区。
  const BASE_INTERACTIVE = 'a,button,input,textarea,select,summary,label,video,audio,iframe,img,canvas,[role="button"],[onclick],[contenteditable="true"],.mes_button,.mes_buttons,.rdpc-marker,#str-footer,#str-badge,[data-bbi-slot],.mes_media_wrapper,.mes_media_container';

  function isInteractiveTarget(target) {
    if (!target || typeof target.closest !== 'function') return false;
    if (target.closest(BASE_INTERACTIVE)) return true;
    const custom = (store.get().whitelistSelector || '').trim();
    if (custom) {
      try { if (target.closest(custom)) return true; } catch {}
    }
    return false;
  }

  function isInsideScrollableSubcard(chatEl, target) {
    let el = target;
    while (el && el !== chatEl) {
      if (el.classList?.contains('mes_text') || el.classList?.contains('mes_block')) break;
      if (el.matches?.('pre, details[open], .str-status-card, .str-rich-details[open], .markdown-table') || el.scrollHeight > el.clientHeight + 6) {
        const oy = host.getComputedStyle(el).overflowY;
        if (oy === 'auto' || oy === 'scroll') return true;
      }
      el = el.parentElement;
    }
    return false;
  }

  function bind(chatEl, api) {
    let drag = null;
    let suppressTapUntil = 0;

    // Never stopPropagation on touchstart/touchend/touchmove so external long-press menus on document receive events!
    onHost(chatEl, 'touchmove', (e) => {
      if (!api.isReadingActive()) return;
      if (api.getActiveFlipMode() === 'scroll' || isInsideScrollableSubcard(chatEl, e.target)) return;
      if (drag && drag.dir && e.cancelable) e.preventDefault();
    }, { passive: false });

    onHost(chatEl, 'pointerdown', (e) => {
      if (!api.isReadingActive()) return;
      if (!e.isPrimary || (e.pointerType === 'mouse' && e.button !== 0)) return;
      const flipMode = api.getActiveFlipMode();
      if (flipMode === 'scroll') return;
      const canSwipeFlip = api.isActiveSwipeEnabled();
      const canSwipeBars = Boolean(store.get().swipeBarsEnabled && flipMode !== 'vertical' && fullscreenShell.hasAnyHiddenBar());
      if (!canSwipeFlip && !canSwipeBars) return;
      if (fullscreenShell.isTopOpen() || fullscreenShell.isBotOpen() || fullscreenShell.isRecentlyClosed(350)) return;
      if (isInteractiveTarget(e.target) || isInsideScrollableSubcard(chatEl, e.target)) return;

      const rect = chatEl.getBoundingClientRect();
      if (!rect.width || !rect.height) return;
      const vertical = flipMode === 'vertical';
      const now = host.performance.now();
      const initGrabY = Math.max(0.12, Math.min(0.88, (e.clientY - rect.top) / rect.height));
      const span = vertical
        ? Math.max(200, rect.height * 0.7)
        : (flipMode === 'curl' && api.isPureMode() ? Math.max(180, rect.width * 0.72) : Math.max(180, rect.width));
      drag = {
        id: e.pointerId,
        x: e.clientX,
        y: e.clientY,
        rectTop: rect.top,
        rectH: rect.height,
        grabY: initGrabY,
        startTime: now,
        lastPos: vertical ? e.clientY : e.clientX,
        lastTime: now,
        lastPaintTime: 0,
        velocity: 0,
        span,
        vertical,
        canSwipeFlip,
        canSwipeBars,
        val: 0,
        dir: 0,
        turnHandle: null,
        raf: 0,
      };
    });

    onHost(chatEl, 'pointermove', (e) => {
      if (!drag || drag.id !== e.pointerId) return;
      const dx = e.clientX - drag.x;
      const dy = e.clientY - drag.y;
      const primary = drag.vertical ? dy : dx;
      const cross = drag.vertical ? dx : dy;
      drag.grabY = Math.max(0.12, Math.min(0.88, (e.clientY - drag.rectTop) / drag.rectH));

      const curPos = drag.vertical ? e.clientY : e.clientX;
      const now = host.performance.now();
      const dt = now - drag.lastTime;

      if (!drag.dir) {
        if (Math.abs(cross) > Math.abs(primary) * 1.5 && Math.abs(cross) > 18) {
          if (drag.canSwipeBars && Math.abs(dy) >= 28) {
            if (dy > 0 && fullscreenShell.hasHiddenTop()) {
              fullscreenShell.setTopBar(true);
              suppressTapUntil = now + 260;
              drag = null;
              return;
            }
            if (dy < 0 && fullscreenShell.hasHiddenBot()) {
              fullscreenShell.setBotBar(true);
              suppressTapUntil = now + 260;
              drag = null;
              return;
            }
          }
          if (!drag.canSwipeBars || Math.abs(cross) > 36) {
            drag = null;
          }
          return;
        }
        if (!drag.canSwipeFlip || Math.abs(primary) < 5) return;
        drag.dir = primary < 0 ? 1 : -1;
        drag.val = Math.max(0, Math.min(1, (-primary * drag.dir) / drag.span));
        drag.lastPos = curPos;
        drag.lastTime = now;
        drag.lastPaintTime = now;
        try { host.getSelection?.()?.removeAllRanges(); } catch {}
        try { chatEl.setPointerCapture(e.pointerId); } catch {}
        if (api.getActiveFlipMode() !== 'none') {
          const handle = api.turn(drag.dir, true, drag.grabY);
          if (!handle || !handle.dragTo) {
            drag = null;
            return;
          }
          drag.turnHandle = handle;
          handle.dragTo(drag.val, drag.grabY);
        }
        return;
      }

      if (dt > 2) {
        drag.velocity = drag.velocity * 0.3 + (-(curPos - drag.lastPos) * drag.dir / dt) * 0.7;
        drag.lastPos = curPos;
        drag.lastTime = now;
      }
      drag.val = Math.max(0, Math.min(1, (-primary * drag.dir) / drag.span));
      if (drag.turnHandle) {
        if (now - drag.lastPaintTime >= 10) {
          if (drag.raf) { host.cancelAnimationFrame(drag.raf); drag.raf = 0; }
          drag.lastPaintTime = now;
          drag.turnHandle.dragTo?.(drag.val, drag.grabY);
        } else if (!drag.raf) {
          drag.raf = host.requestAnimationFrame(() => {
            if (!drag) return;
            drag.raf = 0;
            drag.lastPaintTime = host.performance.now();
            drag.turnHandle?.dragTo?.(drag.val, drag.grabY);
          });
        }
      }
    });

    const endDrag = (e) => {
      if (!drag || drag.id !== e.pointerId) return;
      if (drag.raf) { host.cancelAnimationFrame(drag.raf); drag.raf = 0; }
      const now = host.performance.now();
      const totalDt = Math.max(1, now - drag.startTime);
      const dx = e.clientX - drag.x;
      const dy = e.clientY - drag.y;
      const primary = drag.vertical ? dy : dx;

      if (drag.dir) {
        suppressTapUntil = now + 240;
        const avgV = (-primary * drag.dir) / totalDt;
        const peakV = Math.max(drag.velocity, avgV);
        const quickFlick = totalDt < 120 || peakV >= 0.45;
        const commit = e.type === 'pointerup' && (drag.val >= 0.14 || (peakV >= 0.20 && Math.abs(primary) >= 12));
        if (api.getActiveFlipMode() === 'none') {
          if (commit) api.turn(drag.dir, false);
        } else {
          drag.turnHandle?.finish?.(drag.val, commit, peakV, quickFlick);
        }
      } else if (totalDt >= 340) {
        // Long-press release: suppress accidental tap-flip so external long-press menu stays open
        suppressTapUntil = now + 350;
      }
      drag = null;
    };

    onHost(chatEl, 'pointerup', endDrag);
    onHost(chatEl, 'pointercancel', endDrag);

    onHost(chatEl, 'click', (e) => {
      if (!api.isReadingActive() || host.performance.now() < suppressTapUntil) return;
      if (isInteractiveTarget(e.target)) return;
      try { if (host.getSelection?.()?.toString()) return; } catch {}

      if (fullscreenShell.isTopOpen() || fullscreenShell.isBotOpen()) {
        fullscreenShell.closeBars();
        return;
      }
      if (fullscreenShell.isRecentlyClosed(350)) return;

      const rect = chatEl.getBoundingClientRect();
      if (!rect.width || !rect.height) return;
      const py = e.clientY - rect.top;
      const rx = (e.clientX - rect.left) / rect.width;
      const ry = py / rect.height;

      if (fullscreenShell.hasHiddenTop() && py <= 72) { fullscreenShell.setTopBar(true); return; }
      if (fullscreenShell.hasHiddenBot() && py >= rect.height - 110) { fullscreenShell.setBotBar(true); return; }

      const curFlip = api.getActiveFlipMode();
      if (curFlip === 'scroll') {
        if (rx >= 0.25 && rx <= 0.75 && ry >= 0.28 && ry <= 0.72) api.openCenterAction();
        return;
      }

      if (!api.isActiveTapFlipEnabled()) {
        if (rx >= 0.32 && rx <= 0.68 && ry >= 0.28 && ry <= 0.72) api.openCenterAction();
        return;
      }

      const tapLayout = store.get().tapFlipLayout || 'standard';
      const firstDir = tapLayout === 'standard' ? -1 : 1;
      const secondDir = tapLayout === 'left' ? -1 : 1;

      if (curFlip === 'vertical') {
        if (ry < 0.34) api.turn(firstDir);
        else if (ry > 0.66) api.turn(secondDir);
        else api.openCenterAction();
      } else {
        if (rx < 0.32) api.turn(firstDir);
        else if (rx > 0.68) api.turn(secondDir);
        else api.openCenterAction();
      }
    });

    onHost(doc, 'click', (e) => {
      if (!api.isEnabled() || !store.get().autoFollowNew) return;
      if (e.target?.closest?.('#send_but') && doc.getElementById('send_textarea')?.value?.trim()) {
        api.markPendingFollow();
        fullscreenShell.setBotBar(false);
      }
    }, true);

    onHost(doc, 'keydown', (e) => {
      if (!api.isReadingActive() || readerPanel.isOpen() || readerModals.isOpen()) return;
      if (e.target?.closest?.('input,textarea,select,[contenteditable="true"],dialog,.popup')) return;
      if (e.ctrlKey || e.altKey || e.metaKey) return;
      if (e.key === 'Escape') {
        if (fullscreenShell.isTopOpen() || fullscreenShell.isBotOpen()) fullscreenShell.closeBars();
        return;
      }
      if (fullscreenShell.isTopOpen() || fullscreenShell.isBotOpen() || fullscreenShell.hasOpenDrawer()) return;
      if (e.key === 'ArrowLeft' || e.key === 'PageUp') { e.preventDefault(); api.turn(-1); }
      else if (e.key === 'ArrowRight' || e.key === 'PageDown' || e.key === ' ') { e.preventDefault(); api.turn(1); }
    });

    onHost(host, 'resize', () => {
      fullscreenShell.scheduleViewport();
      if (api.isEnabled() && !fullscreenShell.isBotOpen() && !fullscreenShell.isLocked()) {
        pageAnimator.cancel();
        api.scheduleLayout();
      }
    }, { passive: true });
  }

  return { bind };
})();

// === src/core/engine.js ===
// Single-Chapter Focus Pagination Core Engine
// Theme Mode: #chat multi-column viewport (gap 0, exact 100% width)
// Pure Mode:  .mes_block scroll viewport + .mes_text multi-column (gap COL_GAP)

const readerEngine = (() => {
  let chatEl = null;
  let sheldEl = null;
  let activeMes = null;
  let lastActiveMesId = null;
  let page = 0;
  let totalPages = 1;
  let colW = 300;
  let isEnabled = false;
  let layoutRaf = 0;
  let pendingSync = false;
  let pendingFollowAfterId = null;
  let pendingFollowUntil = 0;
  let origThemeColor = null;
  let chatObserver = null;
  let stopBtnObserver = null;
  let unbindST = null;
  let unbindCtx2Tool = null;
  let lastChatKey = null;
  let tempAllowedHiddenMesId = null;
  let isRestoring = false;
  let restoreSettleTimer = null;

  const wordCountCache = new WeakMap();
  const scrollBoundSet = new WeakSet();
  const wrappedSigCache = new WeakMap();
  const changeListeners = new Set();

  // Zero-reflow deterministic card tagging (no offsetHeight reads)
  function classifyMessageBlocks(mes) {
    const mt = getMesText(mes);
    if (!mt) return;
    const sig = `${mt.childElementCount}:${mt.textContent?.length || 0}`;
    if (wrappedSigCache.get(mes) === sig) return;
    wrappedSigCache.set(mes, sig);

    mt.querySelectorAll('details').forEach((det) => {
      det.classList.toggle('str-rich-details', Boolean(det.querySelector('iframe, table, svg, canvas, style, img, input, button')));
    });

    for (const child of mt.children) {
      if (!child || ['P', 'DETAILS', 'STYLE', 'SCRIPT', 'HR', 'BR', 'IFRAME', 'PRE'].includes(child.tagName)) continue;
      const pCount = child.querySelectorAll('p').length;
      const textLen = (child.textContent || '').replace(/\s+/g, '').length;
      if ((pCount >= 2 && textLen > 160) || textLen > 260) {
        child.classList.remove('str-status-card');
        continue;
      }
      const isCard = Boolean(child.querySelector('input[type="checkbox"], input[type="radio"], button, [onclick]'))
        || (Boolean(child.querySelector('table, svg, canvas, iframe')) && pCount <= 1);
      child.classList.toggle('str-status-card', isCard);
    }
  }

  function clearClassifiedBlocks() {
    if (!chatEl) return;
    chatEl.querySelectorAll('.str-status-card, .str-rich-details').forEach((el) => {
      el.classList.remove('str-status-card', 'str-rich-details');
    });
  }

  function emitChange(reason) {
    const info = getStatus();
    changeListeners.forEach((fn) => {
      try { fn(info, reason); } catch {}
    });
  }

  function onChange(fn) {
    changeListeners.add(fn);
    return () => changeListeners.delete(fn);
  }

  const isPureMode = () => store.get().visualMode === 'pure';
  const getActiveFlipMode = () => {
    const p = store.get();
    return p.visualMode === 'pure' ? p.pureFlipMode : p.themeFlipMode;
  };
  const isActiveSwipeEnabled = () => {
    const p = store.get();
    return p.visualMode === 'pure' ? Boolean(p.pureSwipeEnabled) : Boolean(p.themeSwipeEnabled);
  };
  const isActiveTapFlipEnabled = () => {
    const p = store.get();
    return p.visualMode === 'pure' ? Boolean(p.pureTapFlipEnabled) : Boolean(p.themeTapFlipEnabled);
  };
  const isToolCallMessage = (mes) => Boolean(mes && (mes.classList.contains('toolCall') || mes.classList.contains('twt-toolcall-mes')));
  const isHiddenFloor = (mes) => Boolean(mes && mes.getAttribute('is_system') === 'true');
  const isFloorTemporarilyAllowed = (mes) => Boolean(mes && tempAllowedHiddenMesId != null && mes.getAttribute('mesid') === String(tempAllowedHiddenMesId));

  function getAllMessages() {
    if (!chatEl) return [];
    return Array.from(chatEl.querySelectorAll(':scope > .mes[mesid]'));
  }

  function hasChatMessages() {
    if (!chatEl) return false;
    if (chatEl.querySelector('.welcomePanel, #welcomePanel, .welcome_panel')) return false;
    return Boolean(chatEl.querySelector(':scope > .mes[mesid]'));
  }

  const isReadingActive = () => isEnabled && hasChatMessages();

  function getNavigableMessages() {
    let list = getAllMessages();
    if (!store.get().showHiddenFloors) {
      list = list.filter((m) => !isHiddenFloor(m) || isFloorTemporarilyAllowed(m));
    }
    if (store.get().toolCallMode === 'skip') {
      const filtered = list.filter((m) => !isToolCallMessage(m));
      if (filtered.length) list = filtered;
    }
    return list;
  }

  function findNeighborVisibleMessage(refMes) {
    const all = getAllMessages();
    const navList = getNavigableMessages();
    if (!navList.length) return { target: null, dir: 1 };
    if (!refMes) return { target: navList[navList.length - 1], dir: 1 };
    const refIdx = all.indexOf(refMes);
    if (refIdx < 0) return { target: navList[navList.length - 1], dir: 1 };
    const navSet = new Set(navList);
    for (let i = refIdx + 1; i < all.length; i += 1) {
      if (navSet.has(all[i])) return { target: all[i], dir: 1 };
    }
    for (let i = refIdx - 1; i >= 0; i -= 1) {
      if (navSet.has(all[i])) return { target: all[i], dir: -1 };
    }
    return { target: null, dir: 1 };
  }

  function moveFromHiddenActive(refMes) {
    if (!isReadingActive() || !chatEl) return;
    const { target, dir } = findNeighborVisibleMessage(refMes);
    if (!target) {
      pageAnimator.cancel();
      selectMessage(null);
      return;
    }
    const mode = getActiveFlipMode();
    if (!refMes || !refMes.isConnected || mode === 'scroll' || mode === 'none' || pageAnimator.isTurning()) {
      pageAnimator.cancel();
      selectMessage(target, false);
      return;
    }
    const vp = getScrollViewport(refMes);
    const curScroll = vp ? vp.scrollLeft : 0;
    const curColW = colW;
    const origMes = refMes;
    const origPage = page;
    const { headerEl, footerEl } = readerChrome.getElements();
    pageAnimator.start({
      mode,
      dir,
      chatEl,
      sheldEl,
      headerEl,
      footerEl,
      beforeMes: origMes,
      beforeScrollLeft: curScroll,
      beforeColW: curColW,
      sameChapter: false,
      targetScrollLeft: NaN,
      visualMode: store.get().visualMode,
      applyTarget: () => selectMessage(target, false),
      rollback: () => {
        if (origMes && origMes.isConnected) {
          selectMessage(origMes, false);
          page = origPage;
          layout();
        }
      },
      interactive: false,
      onDone: () => {
        updateIndicators();
        saveCurrentProgress();
        markStableAnchor();
        emitChange('chapter');
        if (pendingSync) {
          pendingSync = false;
          scheduleLayout();
        }
      },
    });
  }

  const getMesBlock = (mes = activeMes) => (mes ? mes.querySelector('.mes_block') : null);
  const getMesText = (mes = activeMes) => (mes ? mes.querySelector('.mes_text') : null);
  const getScrollViewport = (mes = activeMes) => (isPureMode() ? getMesBlock(mes) : chatEl);
  const getColumnStep = () => (isPureMode() ? (colW + COL_GAP) : colW);

  function getWordCount(mes) {
    const t = getMesText(mes);
    if (!t) return 0;
    const raw = t.textContent || '';
    const cached = wordCountCache.get(mes);
    if (cached && cached.rawLen === raw.length) return cached.count;
    const count = raw.replace(/\s+/g, '').length;
    wordCountCache.set(mes, { rawLen: raw.length, count });
    return count;
  }

  function updateIndicators() {
    const prefs = store.get();
    const isScroll = getActiveFlipMode() === 'scroll';
    let scrollPct = 100;
    let canPrevChap = false;
    let canNextChap = false;
    if (activeMes && isScroll) {
      const vp = getScrollViewport(activeMes);
      const maxSc = vp ? Math.max(0, vp.scrollHeight - vp.clientHeight) : 0;
      scrollPct = maxSc > 2 ? Math.min(100, Math.max(0, Math.round((vp.scrollTop / maxSc) * 100))) : 100;
      const navList = getNavigableMessages();
      const idx = navList.indexOf(activeMes);
      canPrevChap = idx > 0;
      canNextChap = idx >= 0 && idx < navList.length - 1;
    }
    readerChrome.update({
      activeMes,
      isScroll,
      page,
      totalPages,
      words: activeMes ? getWordCount(activeMes) : 0,
      scrollPct,
      canPrevChap,
      canNextChap,
      badgeStyle: prefs.themeBadgeStyle,
    });
  }

  function getActivePalette() {
    const prefs = store.get();
    if (prefs.pureBgEnabled && prefs.pureBgId) {
      const wp = wallpaperDB.getById(prefs.pureBgId);
      if (wp && wp.palette) return wp.palette;
    }
    return {
      top: prefs.purePaper,
      mid: prefs.purePaper,
      bot: prefs.purePaper,
      topInk: prefs.pureInk,
      botInk: prefs.pureInk,
    };
  }

  function syncStatusBarColor(activePure) {
    let meta = doc.querySelector('meta[name="theme-color"]');
    if (activePure) {
      if (!meta) {
        meta = doc.createElement('meta');
        meta.name = 'theme-color';
        doc.head.appendChild(meta);
        origThemeColor = '';
      } else if (origThemeColor === null) {
        origThemeColor = meta.getAttribute('content') || '';
      }
      meta.setAttribute('content', getActivePalette().top);
    } else if (meta && origThemeColor !== null) {
      if (origThemeColor) meta.setAttribute('content', origThemeColor);
      else meta.remove();
      origThemeColor = null;
    }
  }

  function clearActiveAttr(mes) {
    if (!mes) return;
    mes.removeAttribute('data-str-active');
    mes.classList.remove('str-is-toolcall');
    const mb = getMesBlock(mes);
    const mt = getMesText(mes);
    if (mb) {
      mb.style.removeProperty('--str-vp-w');
      mb.style.removeProperty('--str-vp-h');
      mb.scrollLeft = 0;
    }
    if (mt) mt.style.removeProperty('--str-col-w');
  }

  function deactivateReadingDom() {
    pendingSync = false;
    if (reflowTimer) {
      host.clearTimeout(reflowTimer);
      reflowTimer = 0;
    }
    if (contentRO) {
      try { contentRO.disconnect(); } catch {}
      observedContentMes = null;
      observedContentCount = 0;
      observedContentFirst = null;
    }
    fullscreenShell.reset();
    readerChrome.unmount();
    if (chatEl) {
      chatEl.style.removeProperty('--str-col-w');
      chatEl.style.removeProperty('--str-vp-h');
      chatEl.scrollLeft = 0;
      chatEl.querySelectorAll('.mes[data-str-active="1"]').forEach(clearActiveAttr);
    }
    activeMes = null;
    lastActiveMesId = null;
    stableAnchor = null;
  }

  function suspendToWelcome() {
    pageAnimator.cancel();
    deactivateReadingDom();
    applyAppearance();
  }

  function applyAppearance() {
    const prefs = store.get();
    const body = doc.body;
    const html = doc.documentElement;
    const pure = prefs.visualMode === 'pure';
    const active = isReadingActive();
    const hideTop = active && (pure || Boolean(prefs.themeHideTop));
    const hideBot = active && (pure || Boolean(prefs.themeHideBot));

    pageAnimator.invalidateCache();

    // Release any bar reveal / height-lock states when a hidden bar is restored to native
    if (!hideTop) fullscreenShell.setTopBar(false);
    if (!hideBot) fullscreenShell.setBotBar(false);
    if (!hideTop && !hideBot) fullscreenShell.reset();

    html.classList.toggle('str-lock', hideTop);
    body.classList.toggle('str-reading', active);
    body.classList.toggle('str-mode-pure', active && pure);
    body.classList.toggle('str-mode-theme', active && !pure);
    body.classList.toggle('str-hide-top', hideTop);
    body.classList.toggle('str-hide-bot', hideBot);
    body.classList.toggle('str-clean-decor', active && (pure ? Boolean(prefs.pureCleanDecor) : Boolean(prefs.themeCleanDecor)));
    body.classList.toggle('str-scroll-mode', active && getActiveFlipMode() === 'scroll');

    body.classList.toggle('str-show-badge', active && !pure && Boolean(prefs.themeShowBadge));
    body.classList.toggle('str-show-gen-status', active && Boolean(prefs.showGenStatus));
    body.classList.toggle('str-show-retry-status', active && Boolean(prefs.showRetryStatus));
    body.classList.toggle('str-theme-typo', active && !pure && Boolean(prefs.themeCustomTypo));
    body.classList.toggle('str-theme-pad-x', active && !pure && (Number(prefs.themePadLeft) !== 0 || Number(prefs.themePadRight) !== 0));
    body.classList.toggle('str-hide-header', active && pure && !prefs.pureShowHeader);
    body.classList.toggle('str-hide-footer', active && pure && !prefs.pureShowFooter);
    body.classList.toggle('str-tc-compact', active && prefs.toolCallMode === 'compact');

    const s = body.style;
    const eff = store.getEffectivePureColors();
    const pal = getActivePalette();
    s.setProperty('--str-paper', prefs.purePaper);
    s.setProperty('--str-ink', eff.ink);
    s.setProperty('--str-quote', eff.quote);
    s.setProperty('--str-top-bg', pal.top);
    s.setProperty('--str-mid-bg', pal.mid);
    s.setProperty('--str-bot-bg', pal.bot);
    s.setProperty('--str-top-ink', pal.topInk);
    s.setProperty('--str-bot-ink', pal.botInk);
    s.setProperty('--str-font-size', `${prefs.pureFontSize}px`);
    s.setProperty('--str-line-height', String(prefs.pureLineHeight));
    s.setProperty('--str-para-gap', `${prefs.pureParaGap}em`);
    s.setProperty('--str-letter-spacing', `${prefs.pureLetterSpacing}px`);
    s.setProperty('--str-font-weight', prefs.pureFontWeight || 'normal');
    s.setProperty('--str-text-indent', prefs.pureIndent ? '2em' : '0em');
    s.setProperty('--str-text-align', prefs.pureAlign);
    s.setProperty('--str-pad-x', `${prefs.purePadX}px`);
    s.setProperty('--str-pad-y', `${prefs.purePadY}px`);
    s.setProperty('--str-status-scale', String(prefs.statusScale));

    s.setProperty('--str-t-font-size', `${prefs.themeFontSize}px`);
    s.setProperty('--str-t-line-height', String(prefs.themeLineHeight));
    s.setProperty('--str-t-para-gap', `${prefs.themeParaGap}em`);
    s.setProperty('--str-t-letter-spacing', `${prefs.themeLetterSpacing}px`);
    s.setProperty('--str-t-font-weight', prefs.themeFontWeight || 'normal');
    s.setProperty('--str-t-indent', prefs.themeIndent ? '2em' : '0em');
    s.setProperty('--str-t-align', prefs.themeAlign);
    s.setProperty('--str-t-pad-top', `${prefs.themePadTop}px`);
    s.setProperty('--str-t-pad-bot', `${prefs.themePadBottom}px`);
    s.setProperty('--str-t-pad-l', `${prefs.themePadLeft}px`);
    s.setProperty('--str-t-pad-r', `${prefs.themePadRight}px`);

    fontManager.applyActiveFont().catch(() => {});

    const wp = prefs.pureBgEnabled && prefs.pureBgId ? wallpaperDB.getById(prefs.pureBgId) : null;
    if (wp && wp.url) s.setProperty('--str-bg-img', `url("${wp.url}")`);
    else s.removeProperty('--str-bg-img');

    syncStatusBarColor(active && pure);
    antilag.apply();

    if (active) {
      readerChrome.mount(chatEl, pure);
      if (chatEl) {
        chatEl.scrollLeft = 0;
        if (pure) chatEl.style.removeProperty('--str-col-w');
      }
      if (activeMes) {
        const mb = getMesBlock(activeMes);
        const mt = getMesText(activeMes);
        if (mb) { mb.scrollLeft = 0; if (!pure) mb.style.removeProperty('--str-vp-w'); }
        if (mt && !pure) mt.style.removeProperty('--str-col-w');
      }
      layout();
      markStableAnchor();
    } else {
      readerChrome.unmount();
    }
    emitChange('appearance');
  }

  function layout() {
    if (!isReadingActive() || !chatEl) return;
    const pure = isPureMode();
    const isScroll = getActiveFlipMode() === 'scroll';

    if (activeMes) {
      const vp = getScrollViewport(activeMes);
      if (vp && !scrollBoundSet.has(vp)) {
        scrollBoundSet.add(vp);
        let scRaf = 0;
        onHost(vp, 'scroll', () => {
          if (!isReadingActive() || getActiveFlipMode() !== 'scroll' || scRaf) return;
          scRaf = host.requestAnimationFrame(() => {
            scRaf = 0;
            updateIndicators();
            saveCurrentProgress();
          });
        }, { passive: true });
      }

      if (pure) {
        const mb = getMesBlock(activeMes);
        const mt = getMesText(activeMes);
        const mesW = Math.floor(activeMes.getBoundingClientRect().width || chatEl.clientWidth || 300);
        if (mb && mt && mesW > 40) {
          colW = mesW;
          const colStr = `${colW}px`;
          const vpH = Math.floor(mb.clientHeight || 0);
          if (mb.style.getPropertyValue('--str-vp-w') !== colStr) mb.style.setProperty('--str-vp-w', colStr);
          if (vpH > 120 && mb.style.getPropertyValue('--str-vp-h') !== `${vpH}px`) mb.style.setProperty('--str-vp-h', `${vpH}px`);
          if (isScroll) {
            mt.style.removeProperty('--str-col-w');
            mb.scrollLeft = 0;
            totalPages = 1;
            page = 0;
          } else {
            if (mt.style.getPropertyValue('--str-col-w') !== colStr) mt.style.setProperty('--str-col-w', colStr);
            const step = colW + COL_GAP;
            totalPages = Math.max(1, Math.ceil((mb.scrollWidth + COL_GAP - 8) / step));
            page = Math.max(0, Math.min(page, totalPages - 1));
            mb.scrollLeft = page * step;
          }
        }
      } else {
        const exactW = chatEl.getBoundingClientRect().width || chatEl.clientWidth || 300;
        const chatH = Math.floor(chatEl.clientHeight || 0);
        if (chatH > 120) chatEl.style.setProperty('--str-vp-h', `${chatH}px`);
        if (exactW > 40) {
          colW = exactW;
          if (isScroll) {
            chatEl.style.removeProperty('--str-col-w');
            chatEl.scrollLeft = 0;
            totalPages = 1;
            page = 0;
          } else {
            const colStr = `${Math.floor(exactW)}px`;
            if (chatEl.style.getPropertyValue('--str-col-w') !== colStr) {
              chatEl.style.setProperty('--str-col-w', colStr);
            }
            totalPages = Math.max(1, Math.ceil((chatEl.scrollWidth - 4) / exactW));
            page = Math.max(0, Math.min(page, totalPages - 1));
            chatEl.scrollLeft = Math.round(page * exactW);
          }
        }
      }

      saveCurrentProgress();
    }

    updateIndicators();
    fullscreenShell.syncBottomPos();
  }

  function scheduleLayout() {
    if (!isEnabled || layoutRaf) return;
    layoutRaf = host.requestAnimationFrame(() => {
      layoutRaf = 0;
      syncActiveFromDom();
    });
  }

  // === Content reflow guard (image insertion / 柏宝绘 card hydration) ===
  // Embedded media changes column height without touching light-DOM text, so the mutation
  // observer never fires. A ResizeObserver on media/card hosts catches it, then the page is
  // recomputed around a text anchor so the sentence the user was reading stays in place.
  let contentRO = null;
  let observedContentMes = null;
  let observedContentCount = 0;
  let observedContentFirst = null;
  let reflowTimer = 0;
  let stableAnchor = null;
  const contentSizes = new WeakMap();

  function applyPageOffset() {
    if (!activeMes) return;
    const vp = getScrollViewport(activeMes);
    if (!vp) return;
    vp.scrollLeft = Math.round(page * getColumnStep());
  }

  function firstTextNode(root) {
    if (!root) return null;
    if (root.nodeType === 3) return root;
    try {
      const walker = doc.createTreeWalker(root, 4 /* SHOW_TEXT */);
      return walker.nextNode();
    } catch {
      return null;
    }
  }

  function captureReadingAnchor() {
    if (typeof doc.caretRangeFromPoint !== 'function') return null;
    const vp = getScrollViewport();
    const mt = getMesText();
    if (!vp || !mt || !activeMes) return null;
    const vr = vp.getBoundingClientRect();
    if (vr.width < 40 || vr.height < 40) return null;
    const probes = [
      [vr.left + 12, vr.top + 20],
      [vr.left + 24, vr.top + 48],
      [vr.left + Math.min(80, vr.width * 0.28), vr.top + 36],
    ];
    let node = null;
    let offset = 0;
    for (const [px, py] of probes) {
      let range = null;
      try { range = doc.caretRangeFromPoint(px, py); } catch { continue; }
      if (!range) continue;
      let cand = range.startContainer;
      let off = range.startOffset;
      if (cand && cand.nodeType !== 3) {
        // 绝不从 mt/vp 根容器取 firstTextNode，否则会退化到第 0 页首字导致跳回首页
        if (cand === mt || cand === vp) continue;
        const text = firstTextNode(cand);
        if (text) {
          cand = text;
          off = 0;
        }
      }
      if (!cand || !mt.contains(cand)) continue;
      try {
        const chk = doc.createRange();
        if (cand.nodeType === 3) chk.setStart(cand, Math.min(off, cand.length));
        else chk.setStart(cand, Math.min(off, cand.childNodes.length));
        chk.collapse(true);
        const r = chk.getBoundingClientRect();
        if (r && r.left >= vr.left - 12 && r.left <= vr.right + 12) {
          node = cand;
          offset = off;
          break;
        }
      } catch {}
    }
    if (!node) return null;
    let charOffset = null;
    try {
      const pre = doc.createRange();
      pre.selectNodeContents(mt);
      pre.setEnd(node, offset);
      charOffset = pre.toString().length;
    } catch {}
    return { node, offset, charOffset, mesId: activeMes.getAttribute('mesid') };
  }

  // Character offset survives an ST re-render that replaces .mes_text (image tag written, message
  // redrawn): the old text node is gone, but the plain text before the reading point is the same.
  function resolveCharOffset(mt, target) {
    if (!Number.isFinite(target) || target < 0) return null;
    try {
      const walker = doc.createTreeWalker(mt, 4 /* SHOW_TEXT */);
      let acc = 0;
      let node = walker.nextNode();
      while (node) {
        const len = node.length || 0;
        if (acc + len >= target) return { node, offset: Math.max(0, Math.min(len, target - acc)) };
        acc += len;
        node = walker.nextNode();
      }
    } catch {}
    return null;
  }

  function pageForAnchor(anchor) {
    if (!anchor) return null;
    if (!activeMes || anchor.mesId !== activeMes.getAttribute('mesid')) return null;
    const vp = getScrollViewport();
    const mt = getMesText();
    if (!vp || !mt) return null;
    const step = getColumnStep();
    if (!(step > 0)) return null;
    let node = anchor.node;
    let offset = anchor.offset;
    if (!node || !node.isConnected || !mt.contains(node)) {
      const resolved = resolveCharOffset(mt, anchor.charOffset);
      if (!resolved) return null;
      node = resolved.node;
      offset = resolved.offset;
    }
    let rect = null;
    try {
      const range = doc.createRange();
      if (node.nodeType === 3) {
        range.setStart(node, Math.min(offset, node.length));
      } else {
        range.setStart(node, Math.min(offset, node.childNodes.length));
      }
      range.collapse(true);
      rect = range.getBoundingClientRect();
    } catch {
      return null;
    }
    if (!rect) return null;
    const vr = vp.getBoundingClientRect();
    const offsetX = rect.left - vr.left + vp.scrollLeft;
    if (!Number.isFinite(offsetX)) return null;
    return Math.max(0, Math.min(totalPages - 1, Math.floor((offsetX + 6) / step)));
  }

  function relayoutPreservingAnchor() {
    if (!isReadingActive() || !activeMes) return;
    if (getActiveFlipMode() === 'scroll') {
      pageAnimator.invalidateCache();
      layout();
      return;
    }
    const anchor = stableAnchor;
    pageAnimator.invalidateCache();
    layout();
    const target = anchor ? pageForAnchor(anchor) : null;
    if (target != null && target !== page) {
      page = target;
      applyPageOffset();
      updateIndicators();
      saveCurrentProgress();
      emitChange('reflow');
    }
    stableAnchor = captureReadingAnchor();
  }

  // Snapshot the text at the page's top-left after an explicit user action, so a later
  // in-place reflow (image inserted above, card hydrated) can put that same text back on screen.
  function markStableAnchor() {
    stableAnchor = getActiveFlipMode() === 'scroll' ? null : captureReadingAnchor();
  }

  function scheduleReflow() {
    if (reflowTimer || lifecycle.disposed) return;
    reflowTimer = host.setTimeout(() => {
      reflowTimer = 0;
      if (!isReadingActive()) return;
      if (pageAnimator.isTurning()) {
        scheduleReflow();
        return;
      }
      if (doc.body.classList.contains('str-kb-open')) return;
      relayoutPreservingAnchor();
    }, 140);
  }

  function refreshContentObserver() {
    if (typeof host.ResizeObserver !== 'function') return;
    const mt = getMesText();
    if (!mt) {
      if (contentRO && observedContentMes) {
        try { contentRO.disconnect(); } catch {}
        observedContentMes = null;
        observedContentCount = 0;
        observedContentFirst = null;
      }
      return;
    }
    const targets = [];
    mt.querySelectorAll('img, video, iframe, canvas, [data-bbi-slot], .mes_media_wrapper, .mes_media_container, table, pre').forEach((el) => targets.push(el));
    const first = targets[0] || null;
    if (observedContentMes === mt && observedContentCount === targets.length && observedContentFirst === first) return;
    if (!contentRO) {
      contentRO = new host.ResizeObserver((entries) => {
        let changed = false;
        for (const en of entries) {
          const r = en.contentRect;
          const sig = `${Math.round(r.width)}x${Math.round(r.height)}`;
          const prev = contentSizes.get(en.target);
          contentSizes.set(en.target, sig);
          if (prev && prev !== sig) changed = true;
        }
        if (changed) scheduleReflow();
      });
    }
    try { contentRO.disconnect(); } catch {}
    observedContentMes = mt;
    observedContentCount = targets.length;
    observedContentFirst = first;
    for (const el of targets) {
      try { contentRO.observe(el); } catch {}
    }
  }

  function saveCurrentProgress() {
    if (isRestoring || !isReadingActive() || !activeMes) return;
    const mesId = activeMes.getAttribute('mesid');
    if (mesId == null) return;
    const vp = getScrollViewport(activeMes);
    const isScroll = getActiveFlipMode() === 'scroll';
    const ratio = isScroll
      ? (vp && vp.scrollHeight > vp.clientHeight ? vp.scrollTop / (vp.scrollHeight - vp.clientHeight) : 0)
      : (totalPages > 1 ? page / (totalPages - 1) : 0);
    store.setPosition(getChatKey(), mesId, page, {
      ratio,
      scrollTop: isScroll && vp ? vp.scrollTop : 0,
    });
  }

  function cancelRestoreGuard() {
    isRestoring = false;
    if (restoreSettleTimer) {
      host.clearTimeout(restoreSettleTimer);
      restoreSettleTimer = null;
    }
  }

  function selectMessage(mesEl, goLast = false, initialPage = null) {
    if (!mesEl) {
      if (activeMes) clearActiveAttr(activeMes);
      activeMes = null;
      lastActiveMesId = null;
      tempAllowedHiddenMesId = null;
      readerChrome.setAllHiddenFallback(chatEl, hasChatMessages());
      updateIndicators();
      return;
    }
    readerChrome.setAllHiddenFallback(chatEl, false);
    if (tempAllowedHiddenMesId != null && mesEl.getAttribute('mesid') !== String(tempAllowedHiddenMesId)) {
      tempAllowedHiddenMesId = null;
    }
    const changed = activeMes !== mesEl;
    if (activeMes && changed) {
      clearActiveAttr(activeMes);
      if (chatEl) chatEl.scrollLeft = 0;
      pageAnimator.invalidateCache();
    }
    activeMes = mesEl;
    lastActiveMesId = activeMes.getAttribute('mesid');
    activeMes.classList.toggle('str-is-toolcall', isToolCallMessage(activeMes));
    if (Number.isFinite(initialPage) && initialPage >= 0) {
      page = Math.floor(initialPage);
    } else if (changed) {
      page = 0;
    }

    antilag.wakeMessage(activeMes);
    activeMes.setAttribute('data-str-active', '1');
    classifyMessageBlocks(activeMes);
    layout();
    refreshContentObserver();

    if (getActiveFlipMode() === 'scroll') {
      const vp = getScrollViewport(activeMes);
      if (vp && changed) vp.scrollTop = goLast ? vp.scrollHeight : 0;
    } else if (goLast) {
      page = Math.max(0, totalPages - 1);
      layout();
    }

    antilag.scheduleSweep(600);
    if (isPureMode() && getActiveFlipMode() !== 'none' && getActiveFlipMode() !== 'scroll') {
      const targetForWarm = activeMes;
      host.setTimeout(() => {
        if (!lifecycle.disposed && activeMes === targetForWarm) {
          pageAnimator.prewarm(targetForWarm);
        }
      }, 90);
    }
    markStableAnchor();
    emitChange('chapter');
  }

  function restoreOrPickInitialMessage() {
    const list = getNavigableMessages();
    if (!list.length) {
      selectMessage(null);
      return;
    }
    const chatKey = getChatKey();
    lastChatKey = chatKey;
    const prefs = store.get();
    if (restoreSettleTimer) {
      host.clearTimeout(restoreSettleTimer);
      restoreSettleTimer = null;
    }

    isRestoring = true;
    let restoredSaved = null;
    try {
      if (prefs.autoRestorePos) {
        const saved = store.getPosition(chatKey);
        if (saved && saved.mesId != null) {
          const found = list.find((m) => m.getAttribute('mesid') === String(saved.mesId));
          if (found) {
            restoredSaved = saved;
            selectMessage(found, false, Number(saved.page) || 0);
            if (getActiveFlipMode() === 'scroll') {
              const vp = getScrollViewport(found);
              if (vp && saved.scrollTop > 0) vp.scrollTop = saved.scrollTop;
            }
          }
        }
      }
      if (!restoredSaved) {
        selectMessage(list[list.length - 1], false, 0);
      }
    } finally {
      restoreSettleTimer = host.setTimeout(() => {
        restoreSettleTimer = null;
        if (!lifecycle.disposed && isReadingActive() && restoredSaved && activeMes?.getAttribute('mesid') === String(restoredSaved.mesId)) {
          if (getActiveFlipMode() === 'scroll') {
            const vp = getScrollViewport(activeMes);
            if (vp && restoredSaved.scrollTop > 0 && vp.scrollTop === 0) {
              vp.scrollTop = restoredSaved.scrollTop;
            }
          } else {
            const wantPage = Number(restoredSaved.page) || 0;
            if (wantPage > 0 && page !== Math.min(wantPage, totalPages - 1)) {
              page = Math.min(wantPage, Math.max(0, totalPages - 1));
              layout();
            }
          }
        }
        isRestoring = false;
      }, 220);
    }
  }

  function syncActiveFromDom() {
    if (!isEnabled || !chatEl) return;
    if (!hasChatMessages()) {
      if (doc.body.classList.contains('str-reading') || activeMes) {
        suspendToWelcome();
      }
      return;
    }
    if (!doc.body.classList.contains('str-reading')) {
      applyAppearance();
      restoreOrPickInitialMessage();
      antilag.scheduleSweep(600);
      return;
    }
    readerChrome.mount(chatEl, isPureMode());
    const list = getNavigableMessages();
    if (!list.length) {
      selectMessage(null);
      return;
    }

    if (pendingFollowAfterId !== null) {
      if (Date.now() > pendingFollowUntil) {
        pendingFollowAfterId = null;
        pendingFollowUntil = 0;
      } else {
        const newest = list[list.length - 1];
        const newestId = Number(newest?.getAttribute('mesid'));
        if (newest && Number.isFinite(newestId) && newestId > pendingFollowAfterId) {
          cancelRestoreGuard();
          pageAnimator.cancel();
          selectMessage(newest, false);
          if (newest.getAttribute('is_user') === 'true') {
            pendingFollowAfterId = newestId;
            pendingFollowUntil = Date.now() + 30000;
          } else {
            pendingFollowAfterId = null;
            pendingFollowUntil = 0;
          }
          return;
        }
      }
    }

    const curKey = getChatKey();
    if (curKey !== lastChatKey) {
      pageAnimator.cancel();
      restoreOrPickInitialMessage();
    } else if (!activeMes || !list.includes(activeMes)) {
      pageAnimator.cancel();
      if (activeMes && activeMes.isConnected && !store.get().showHiddenFloors && isHiddenFloor(activeMes) && !isFloorTemporarilyAllowed(activeMes)) {
        moveFromHiddenActive(activeMes);
        return;
      }
      // Same chat DOM re-rendered (e.g. message edit/redraw): stay on the same mesId instead of jumping back!
      const sameMes = lastActiveMesId != null
        ? list.find((m) => m.getAttribute('mesid') === String(lastActiveMesId))
        : null;
      if (sameMes) {
        selectMessage(sameMes, false, page);
      } else {
        restoreOrPickInitialMessage();
      }
    } else {
      activeMes.setAttribute('data-str-active', '1');
      layout();
    }
  }

  function openCenterAction() {
    const act = store.get().centerTapAction;
    if (act === 'none') return;
    if (act === 'bars') {
      if (fullscreenShell.openBars()) return;
    } else if (act === 'catalog' && typeof host.STCatalog?.open === 'function') {
      try {
        host.STCatalog.open();
        return;
      } catch {}
    }
    readerPanel.open();
  }

  function markPendingFollow() {
    const list = getNavigableMessages();
    pendingFollowAfterId = list.reduce((mx, m) => Math.max(mx, Number(m.getAttribute('mesid')) || -1), -1);
    pendingFollowUntil = Date.now() + 25000;
  }

  function turn(dir, interactive = false, initialGrabY = 0.5) {
    if (!isReadingActive() || !chatEl) return null;
    cancelRestoreGuard();
    if (pageAnimator.isTurning()) pageAnimator.finishImmediate();
    if (fullscreenShell.isTopOpen() || fullscreenShell.isBotOpen()) {
      fullscreenShell.closeBars();
      return null;
    }

    const prefs = store.get();
    const mode = getActiveFlipMode();
    pendingFollowAfterId = null;
    pendingFollowUntil = 0;

    const navList = getNavigableMessages();
    if (!navList.length) return null;
    if (!activeMes || !navList.includes(activeMes)) {
      selectMessage(navList[navList.length - 1], false);
      return null;
    }

    if (mode === 'scroll') {
      const idx = navList.indexOf(activeMes);
      const next = navList[idx + dir];
      if (!next) {
        if (!interactive) notify('info', dir > 0 ? '已是最新一章' : '已是已加载第一章');
        return null;
      }
      selectMessage(next, false);
      return true;
    }

    const vp = getScrollViewport(activeMes);
    const curScroll = vp ? vp.scrollLeft : 0;
    const curColW = colW;
    const sameChapter = page + dir >= 0 && page + dir < totalPages;
    let nextChap = null;

    if (!sameChapter) {
      const idx = navList.indexOf(activeMes);
      nextChap = navList[idx + dir] || null;
      if (!nextChap) {
        if (dir < 0 && !interactive) {
          const loadMoreBtn = doc.getElementById('show_more_messages');
          if (loadMoreBtn && !loadMoreBtn.disabled) {
            loadMoreBtn.click();
            notify('info', '正在加载更早消息');
            return null;
          }
        }
        if (!interactive) notify('info', dir > 0 ? '已是最后一页' : '已是第一页');
        return null;
      }
    }

    const origMes = activeMes;
    const origPage = page;
    const { headerEl, footerEl } = readerChrome.getElements();

    const applyTarget = () => {
      if (sameChapter) {
        page = Math.max(0, Math.min(page + dir, totalPages - 1));
        if (vp) vp.scrollLeft = Math.round(page * getColumnStep());
        readerChrome.setQuickPageText(`${page + 1} / ${totalPages}`);
      } else if (nextChap) {
        selectMessage(nextChap, dir < 0);
      }
    };

    const rollback = () => {
      if (origMes && origMes.isConnected) {
        selectMessage(origMes, false);
        page = origPage;
        layout();
      }
    };

    return pageAnimator.start({
      mode,
      dir,
      chatEl,
      sheldEl,
      headerEl,
      footerEl,
      beforeMes: origMes,
      beforeScrollLeft: curScroll,
      beforeColW: curColW,
      sameChapter,
      targetScrollLeft: sameChapter ? Math.round((origPage + dir) * getColumnStep()) : NaN,
      visualMode: prefs.visualMode,
      applyTarget,
      rollback,
      interactive,
      initialGrabY,
      onDone: () => {
        updateIndicators();
        saveCurrentProgress();
        markStableAnchor();
        emitChange('page');
        if (pendingSync) {
          pendingSync = false;
          scheduleLayout();
        }
      },
    });
  }

  function jumpToMessage(mesId, opts = {}) {
    if (!isReadingActive() || !chatEl) return false;
    const target = chatEl.querySelector(`:scope > .mes[mesid="${CSS.escape(String(mesId))}"]`);
    if (!target) return false;
    cancelRestoreGuard();
    pageAnimator.cancel();
    fullscreenShell.closeBars();
    if (isHiddenFloor(target) && !store.get().showHiddenFloors) {
      tempAllowedHiddenMesId = String(mesId);
    } else {
      tempAllowedHiddenMesId = null;
    }
    selectMessage(target, false);

    if (getActiveFlipMode() !== 'scroll' && totalPages > 1) {
      const { charIndex, totalLength } = opts || {};
      if (Number.isFinite(charIndex) && Number.isFinite(totalLength) && totalLength > 0) {
        const ratio = Math.max(0, Math.min(1, charIndex / totalLength));
        page = Math.max(0, Math.min(totalPages - 1, Math.floor(ratio * totalPages)));
        layout();
      }
    }
    markStableAnchor();
    return true;
  }

  function focusMark(mesEl, markEl) {
    if (!isReadingActive() || !mesEl || !markEl) return false;
    cancelRestoreGuard();
    pageAnimator.cancel();
    if (activeMes !== mesEl) selectMessage(mesEl, false);
    if (getActiveFlipMode() === 'scroll') {
      try { markEl.scrollIntoView({ block: 'center', behavior: 'instant' }); } catch {}
      return true;
    }
    const vp = getScrollViewport(mesEl);
    const step = getColumnStep();
    if (!vp || !step) return false;
    const vr = vp.getBoundingClientRect();
    const mr = markEl.getBoundingClientRect();
    const offsetX = (mr.left - vr.left) + vp.scrollLeft;
    const targetPage = Math.max(0, Math.min(totalPages - 1, Math.floor((offsetX + 8) / step)));
    if (targetPage !== page) {
      page = targetPage;
      layout();
    }
    markStableAnchor();
    return true;
  }

  function goEdge(edge, scope = 'message') {
    if (!isReadingActive()) return false;
    cancelRestoreGuard();
    pageAnimator.cancel();
    if (scope === 'chat') {
      const list = getNavigableMessages();
      if (!list.length) return false;
      selectMessage(edge === 'start' ? list[0] : list[list.length - 1], edge === 'end');
      return true;
    }
    if (!activeMes) return false;
    if (getActiveFlipMode() === 'scroll') {
      const vp = getScrollViewport(activeMes);
      if (vp) vp.scrollTop = edge === 'start' ? 0 : vp.scrollHeight;
      updateIndicators();
      return true;
    }
    page = edge === 'start' ? 0 : Math.max(0, totalPages - 1);
    layout();
    markStableAnchor();
    return true;
  }

  function getReadingPosition() {
    if (!isReadingActive() || !activeMes) return null;
    const parsed = Number(activeMes.getAttribute('mesid'));
    if (!Number.isFinite(parsed)) return null;
    const isScroll = getActiveFlipMode() === 'scroll';
    const vp = getScrollViewport(activeMes);
    const maxSc = isScroll && vp ? Math.max(0, vp.scrollHeight - vp.clientHeight) : 0;
    return {
      mesId: parsed,
      mode: isScroll ? 'scroll' : 'paged',
      page,
      totalPages,
      ratio: isScroll
        ? (maxSc > 2 ? vp.scrollTop / maxSc : 0)
        : (totalPages > 1 ? page / (totalPages - 1) : 0),
      scrollTop: isScroll && vp ? vp.scrollTop : 0,
    };
  }

  // Restore a snapshot produced by getReadingPosition() (used by ST-Catalog's "return to origin")
  function restoreReadingPosition(pos) {
    if (!isReadingActive() || !chatEl || !pos) return false;
    const parsed = Number(pos.mesId);
    if (!Number.isFinite(parsed)) return false;
    let target = null;
    try {
      target = chatEl.querySelector(`:scope > .mes[mesid="${CSS.escape(String(parsed))}"]`);
    } catch {}
    if (!target) return false;

    cancelRestoreGuard();
    pageAnimator.cancel();
    fullscreenShell.closeBars();
    if (target !== activeMes) selectMessage(target, false);

    if (getActiveFlipMode() === 'scroll') {
      const vp = getScrollViewport(activeMes);
      if (vp) {
        const maxSc = Math.max(0, vp.scrollHeight - vp.clientHeight);
        const wantTop = Number.isFinite(Number(pos.scrollTop))
          ? Number(pos.scrollTop)
          : maxSc * (Math.max(0, Math.min(1, Number(pos.ratio) || 0)));
        vp.scrollTop = Math.max(0, Math.min(maxSc, wantTop));
      }
      updateIndicators();
      saveCurrentProgress();
    } else {
      const want = Number.isFinite(Number(pos.page)) ? Math.floor(Number(pos.page)) : 0;
      page = Math.max(0, Math.min(totalPages - 1, want));
      layout();
      updateIndicators();
      saveCurrentProgress();
    }
    markStableAnchor();
    return true;
  }

  function setEnabled(val) {
    const next = Boolean(val);
    const shouldBeActive = next && hasChatMessages();
    if (next === isEnabled && doc.body.classList.contains('str-reading') === shouldBeActive) return;
    pageAnimator.cancel();
    isEnabled = next;

    if (isEnabled) {
      fullscreenShell.reset();
      applyAppearance();
      if (hasChatMessages()) {
        restoreOrPickInitialMessage();
        host.requestAnimationFrame(layout);
        antilag.scheduleSweep(500);
      }
    } else {
      tempAllowedHiddenMesId = null;
      readerChrome.setAllHiddenFallback(chatEl, false);
      deactivateReadingDom();
      applyAppearance();
      antilag.wakeRecentAndLazyOld();
      host.requestAnimationFrame(() => {
        if (!chatEl || isEnabled) return;
        const list = getAllMessages();
        const last = list[list.length - 1];
        if (last) {
          try { last.scrollIntoView({ block: 'end', behavior: 'instant' }); } catch {}
        }
        chatEl.scrollTop = chatEl.scrollHeight;
      });
    }
    emitChange('toggle');
  }

  function bindObserversAndST() {
    if (typeof host.MutationObserver === 'function') {
      chatObserver = new host.MutationObserver((mutations) => {
        if (!isEnabled || lifecycle.disposed) return;
        let needsLayout = false;
        let activeMutated = false;
        for (const m of mutations) {
          const t = m.target.nodeType === 1 ? m.target : m.target.parentElement;
          if (!t || readerChrome.isChromeNode(t)) continue;
          if (m.target === chatEl && m.type === 'childList') {
            needsLayout = true;
            continue;
          }
          if (m.type === 'attributes' && m.attributeName === 'is_system') {
            needsLayout = true;
            if (m.target === activeMes) activeMutated = true;
            continue;
          }
          const mes = t.closest?.('.mes[mesid]');
          if (mes) {
            wordCountCache.delete(mes);
            wrappedSigCache.delete(mes);
            if (mes === activeMes) {
              pageAnimator.invalidateCache();
              needsLayout = true;
              activeMutated = true;
            }
          }
        }
        if (doc.body.classList.contains('str-kb-open')) {
          if (pageAnimator.isTurning()) pendingSync = true;
          return;
        }
        // 流式输出/正则刷新会重写 .mes_text 导致卡片/分栏类名瞬时丢失；
        // 在浏览器绘制前的微任务中同步补回类名并锁住 scrollLeft，杜绝翻页中途跳段又跳回
        if (activeMutated && activeMes?.isConnected && isReadingActive()) {
          classifyMessageBlocks(activeMes);
          const flipMode = getActiveFlipMode();
          if (flipMode !== 'scroll') {
            if (isPureMode()) {
              const mb = getMesBlock(activeMes);
              const mt = getMesText(activeMes);
              const mesW = Math.floor(activeMes.getBoundingClientRect().width || chatEl.clientWidth || 300);
              if (mb && mt && mesW > 40) {
                colW = mesW;
                const colStr = `${colW}px`;
                const vpH = Math.floor(mb.clientHeight || 0);
                if (mb.style.getPropertyValue('--str-vp-w') !== colStr) mb.style.setProperty('--str-vp-w', colStr);
                if (vpH > 120 && mb.style.getPropertyValue('--str-vp-h') !== `${vpH}px`) mb.style.setProperty('--str-vp-h', `${vpH}px`);
                if (mt.style.getPropertyValue('--str-col-w') !== colStr) mt.style.setProperty('--str-col-w', colStr);
                const targetScroll = Math.round(page * getColumnStep());
                if (Math.abs(mb.scrollLeft - targetScroll) > 1) mb.scrollLeft = targetScroll;
              }
            } else if (!(pageAnimator.isTurning() && flipMode === 'slide')) {
              const targetScroll = Math.round(page * getColumnStep());
              if (Math.abs(chatEl.scrollLeft - targetScroll) > 1) chatEl.scrollLeft = targetScroll;
            }
          }
        }
        if (pageAnimator.isTurning()) {
          pendingSync = true;
          return;
        }
        refreshContentObserver();
        if (needsLayout) scheduleLayout();
      });
      chatObserver.observe(chatEl, { childList: true, subtree: true, characterData: true, attributes: true, attributeFilter: ['is_system'] });
    }

    const ctx = getSTContext();
    const es = ctx?.eventSource;
    const et = ctx?.eventTypes;
    if (es && et) {
      const onChatChanged = () => {
        pageAnimator.cancel();
        fullscreenShell.closeBars();
        activeMes = null;
        lastActiveMesId = null;
        lastChatKey = null;
        tempAllowedHiddenMesId = null;
        page = 0;
        if (isEnabled) {
          if (!hasChatMessages()) suspendToWelcome();
          host.setTimeout(() => {
            if (!lifecycle.disposed && isEnabled) {
              if (hasChatMessages()) {
                if (!doc.body.classList.contains('str-reading')) applyAppearance();
                if (lastChatKey !== getChatKey() || !activeMes || !activeMes.isConnected) {
                  restoreOrPickInitialMessage();
                  antilag.scheduleSweep(600);
                }
              } else {
                suspendToWelcome();
              }
            }
          }, 80);
        }
      };
      const onSwiped = (id) => {
        if (isEnabled && activeMes && Number(activeMes.getAttribute('mesid')) === Number(id)) {
          pageAnimator.cancel();
          page = 0;
          scheduleLayout();
        }
      };
      const onReceived = () => {
        if (!isEnabled) return;
        if (store.get().autoFollowNew) {
          const list = getNavigableMessages();
          const latest = list[list.length - 1];
          if (latest && latest !== activeMes) {
            cancelRestoreGuard();
            pageAnimator.cancel();
            selectMessage(latest, false);
            return;
          }
        }
        scheduleLayout();
        antilag.scheduleSweep(700);
      };
      const onUpdated = () => {
        if (!isEnabled) return;
        if (pageAnimator.isTurning()) {
          pendingSync = true;
          return;
        }
        scheduleLayout();
        antilag.scheduleSweep(700);
      };

      const onGenStart = (_type, _opts, dryRun) => {
        if (!dryRun) readerChrome.setGenerating(true);
      };
      const onGenEnd = () => {
        readerChrome.setGenerating(false);
        onUpdated();
      };
      const onGenStop = () => readerChrome.setGenerating(false);

      if (et.CHAT_CHANGED) es.on(et.CHAT_CHANGED, onChatChanged);
      if (et.MESSAGE_SWIPED) es.on(et.MESSAGE_SWIPED, onSwiped);
      if (et.MESSAGE_RECEIVED) es.on(et.MESSAGE_RECEIVED, onReceived);
      if (et.MESSAGE_UPDATED) es.on(et.MESSAGE_UPDATED, onUpdated);
      if (et.GENERATION_STARTED) es.on(et.GENERATION_STARTED, onGenStart);
      if (et.GENERATION_ENDED) es.on(et.GENERATION_ENDED, onGenEnd);
      if (et.GENERATION_STOPPED) es.on(et.GENERATION_STOPPED, onGenStop);

      unbindST = () => {
        if (et.CHAT_CHANGED) es.removeListener?.(et.CHAT_CHANGED, onChatChanged);
        if (et.MESSAGE_SWIPED) es.removeListener?.(et.MESSAGE_SWIPED, onSwiped);
        if (et.MESSAGE_RECEIVED) es.removeListener?.(et.MESSAGE_RECEIVED, onReceived);
        if (et.MESSAGE_UPDATED) es.removeListener?.(et.MESSAGE_UPDATED, onUpdated);
        if (et.GENERATION_STARTED) es.removeListener?.(et.GENERATION_STARTED, onGenStart);
        if (et.GENERATION_ENDED) es.removeListener?.(et.GENERATION_ENDED, onGenEnd);
        if (et.GENERATION_STOPPED) es.removeListener?.(et.GENERATION_STOPPED, onGenStop);
      };
    }

    const sendSheld = doc.getElementById('send_but_sheld') || doc.getElementById('send_form');
    const syncStopState = () => {
      const stopBtn = doc.getElementById('mes_stop');
      if (!stopBtn) return;
      const disp = stopBtn.style.display;
      const isGen = disp ? disp !== 'none' : host.getComputedStyle(stopBtn).display !== 'none';
      readerChrome.setGenerating(isGen);
    };
    syncStopState();
    if (sendSheld && typeof host.MutationObserver === 'function') {
      stopBtnObserver = new host.MutationObserver(syncStopState);
      stopBtnObserver.observe(sendSheld, { childList: true, subtree: true, attributes: true, attributeFilter: ['style', 'class'] });
    }

    const syncRetryState = () => readerChrome.setRetryState(host.__ST_CTX2TOOL_STATE__);
    syncRetryState();
    host.addEventListener('st-ctx2tool:gen-settled', syncRetryState);
    host.addEventListener('st-ctx2tool:retry-state', syncRetryState);
    unbindCtx2Tool = () => {
      host.removeEventListener('st-ctx2tool:gen-settled', syncRetryState);
      host.removeEventListener('st-ctx2tool:retry-state', syncRetryState);
    };
  }

  function init() {
    chatEl = doc.getElementById('chat');
    sheldEl = doc.getElementById('sheld');
    if (!chatEl || !sheldEl) return false;

    trackStyle(STYLE_READER_ID, buildReaderCss());
    fullscreenShell.init(sheldEl, () => { if (isEnabled) layout(); });
    readerGestures.bind(chatEl, {
      isEnabled: () => isEnabled,
      isReadingActive,
      isPureMode,
      getActiveFlipMode,
      isActiveSwipeEnabled,
      isActiveTapFlipEnabled,
      turn,
      openCenterAction,
      markPendingFollow,
      scheduleLayout,
    });
    bindObserversAndST();

    store.subscribe((prefs, changedKeys) => {
      if (changedKeys.includes('enabled')) {
        setEnabled(prefs.enabled);
      } else {
        applyAppearance();
        if (changedKeys.includes('showHiddenFloors') && isReadingActive()) {
          if (!prefs.showHiddenFloors && activeMes && isHiddenFloor(activeMes) && !isFloorTemporarilyAllowed(activeMes)) {
            moveFromHiddenActive(activeMes);
          } else if (!activeMes) {
            restoreOrPickInitialMessage();
          } else {
            updateIndicators();
          }
        }
      }
    });

    setEnabled(store.get().enabled);
    return true;
  }

  function getStatus() {
    return {
      enabled: isEnabled,
      active: isReadingActive(),
      visualMode: store.get().visualMode,
      flipMode: getActiveFlipMode(),
      mesId: activeMes ? activeMes.getAttribute('mesid') : null,
      page,
      totalPages,
    };
  }

  const getActiveMessage = () => activeMes;

  addCleanup(() => {
    if (layoutRaf) host.cancelAnimationFrame(layoutRaf);
    if (reflowTimer) { host.clearTimeout(reflowTimer); reflowTimer = 0; }
    if (contentRO) { try { contentRO.disconnect(); } catch {} contentRO = null; }
    if (restoreSettleTimer) host.clearTimeout(restoreSettleTimer);
    if (chatObserver) { try { chatObserver.disconnect(); } catch {} chatObserver = null; }
    if (stopBtnObserver) { try { stopBtnObserver.disconnect(); } catch {} stopBtnObserver = null; }
    if (unbindST) { try { unbindST(); } catch {} unbindST = null; }
    if (unbindCtx2Tool) { try { unbindCtx2Tool(); } catch {} unbindCtx2Tool = null; }
    if (isEnabled) setEnabled(false);
    clearClassifiedBlocks();
    syncStatusBarColor(false);
    readerChrome.unmount();
    doc.documentElement.classList.remove('str-lock');
    doc.body.classList.remove(
      'str-reading', 'str-mode-pure', 'str-mode-theme', 'str-hide-top', 'str-hide-bot', 'str-clean-decor',
      'str-scroll-mode', 'str-show-badge', 'str-show-gen-status', 'str-show-retry-status', 'str-theme-typo',
      'str-theme-pad-x', 'str-hide-header', 'str-hide-footer', 'str-tc-compact',
      'str-top-open', 'str-bot-open', 'str-kb-open', 'str-turning'
    );
    [
      '--str-paper', '--str-ink', '--str-quote', '--str-top-bg', '--str-mid-bg', '--str-bot-bg',
      '--str-top-ink', '--str-bot-ink', '--str-font-size', '--str-line-height', '--str-para-gap',
      '--str-letter-spacing', '--str-font-weight', '--str-text-indent', '--str-text-align',
      '--str-pad-x', '--str-pad-y', '--str-status-scale', '--str-bg-img',
      '--str-t-font-size', '--str-t-line-height', '--str-t-para-gap', '--str-t-letter-spacing',
      '--str-t-font-weight', '--str-t-indent', '--str-t-align', '--str-t-pad-top', '--str-t-pad-bot',
      '--str-t-pad-l', '--str-t-pad-r',
    ].forEach((k) => doc.body.style.removeProperty(k));
  });

  return {
    init,
    setEnabled,
    applyAppearance,
    layout,
    turn,
    jumpToMessage,
    focusMark,
    goEdge,
    getReadingPosition,
    restoreReadingPosition,
    setBotBar: fullscreenShell.setBotBar,
    setTopBar: fullscreenShell.setTopBar,
    getStatus,
    getActiveMessage,
    onChange,
  };
})();

// === src/core/bridge.js ===
// Public window.STReader API & automatic integration with ST-Catalog (menunew)

const ecosystemBridge = (() => {
  let catalogHookTimer = null;
  let catalogHookTries = 0;

  function tryHookCatalog() {
    const cat = host.STCatalog;
    if (!cat || typeof cat !== 'object') return false;

    if (typeof cat.setJumpHandler === 'function') {
      cat.setJumpHandler((mesId, opts) => {
        if (!readerEngine.getStatus().enabled) return false;
        return readerEngine.jumpToMessage(mesId, opts);
      });
    }

    if (typeof cat.setMarkFocusHandler === 'function') {
      cat.setMarkFocusHandler((mesEl, markEl) => {
        if (!readerEngine.getStatus().enabled) return false;
        return readerEngine.focusMark(mesEl, markEl);
      });
    }

    return true;
  }

  function setupCatalogBridge() {
    if (tryHookCatalog()) return;
    catalogHookTries = 0;
    catalogHookTimer = host.setInterval(() => {
      if (lifecycle.disposed || tryHookCatalog() || ++catalogHookTries >= 8) {
        host.clearInterval(catalogHookTimer);
        catalogHookTimer = null;
      }
    }, 1200);
  }

  function exposePublicApi() {
    host.STReader = {
      version: '1.0.0',
      buildHash: BUILD_HASH,
      isEnabled: () => readerEngine.getStatus().enabled,
      getVisualMode: () => store.get().visualMode,
      getPurePalette: () => {
        const p = store.get();
        const eff = store.getEffectivePureColors();
        return { paper: p.purePaper, ink: eff.ink, quote: eff.quote, bgEnabled: Boolean(p.pureBgEnabled) };
      },
      setEnabled: (val) => store.update({ enabled: Boolean(val) }),
      setVisualMode: (mode) => {
        if (mode === 'theme' || mode === 'pure') store.update({ visualMode: mode });
      },
      openSettings: () => readerPanel.open(),
      closeSettings: () => readerPanel.close(),
      toggleSettings: () => readerPanel.toggle(),
      jumpToMessage: (mesId, opts) => readerEngine.jumpToMessage(mesId, opts),
      focusMark: (mesEl, markEl) => readerEngine.focusMark(mesEl, markEl),
      getPosition: () => readerEngine.getReadingPosition(),
      restorePosition: (pos) => readerEngine.restoreReadingPosition(pos),
      turnPage: (dir) => readerEngine.turn(dir > 0 ? 1 : -1, false),
      goEdge: (edge, scope) => readerEngine.goEdge(edge, scope),
      relayout: () => readerEngine.layout(),
      getStatus: () => readerEngine.getStatus(),
      onChange: (fn) => readerEngine.onChange(fn),
      checkUpdate: () => hotReload.checkAndReload({ manual: true }),
    };
  }

  function init() {
    exposePublicApi();
    setupCatalogBridge();
  }

  addCleanup(() => {
    if (catalogHookTimer) {
      host.clearInterval(catalogHookTimer);
      catalogHookTimer = null;
    }
    try {
      if (host.STCatalog && typeof host.STCatalog.setJumpHandler === 'function') {
        host.STCatalog.setJumpHandler(null);
      }
      if (host.STCatalog && typeof host.STCatalog.setMarkFocusHandler === 'function') {
        host.STCatalog.setMarkFocusHandler(null);
      }
    } catch {}
    try {
      if (host.STReader && host.STReader.buildHash === BUILD_HASH) {
        delete host.STReader;
      }
    } catch {}
  });

  return { init };
})();

// === src/core/hot-reload.js ===
// One-click in-place hot-reload (SHA-pinned multi-CDN race, zero cross-iframe AbortSignal)
// SYNC CONTRACT: Keep CDN race helpers aligned with loader.js

const hotReload = (() => {
  let reloadInFlight = false;

  function fetchText(url, timeoutMs = 6500) {
    return new Promise((resolve, reject) => {
      let done = false;
      const timer = host.setTimeout(() => {
        if (done) return;
        done = true;
        reject(new Error('请求超时'));
      }, timeoutMs);
      host.fetch(url, { cache: 'no-store' })
        .then((res) => {
          if (!res.ok) throw new Error(`HTTP ${res.status}`);
          return res.text();
        })
        .then((text) => {
          if (done) return;
          done = true;
          host.clearTimeout(timer);
          resolve(text);
        })
        .catch((err) => {
          if (done) return;
          done = true;
          host.clearTimeout(timer);
          reject(err);
        });
    });
  }

  function firstFulfilled(promises) {
    return new Promise((resolve, reject) => {
      let pending = promises.length;
      let firstErr = null;
      if (!pending) return reject(new Error('empty'));
      promises.forEach((p) => {
        Promise.resolve(p).then(resolve, (err) => {
          if (!firstErr) firstErr = err;
          pending -= 1;
          if (pending === 0) reject(firstErr || new Error('all failed'));
        });
      });
    });
  }

  async function resolveSha() {
    try {
      const raw = await fetchText(`https://api.github.com/repos/${REPO_OWNER}/${REPO_NAME}/commits/${BRANCH}`, 4000);
      const json = JSON.parse(raw);
      if (json && typeof json.sha === 'string' && json.sha.length >= 7) return json.sha;
    } catch {}
    return null;
  }

  function cdnUrls(relPath, ref) {
    const bust = ref === BRANCH ? `?t=${Date.now()}` : '';
    return [
      `https://fastly.jsdelivr.net/gh/${REPO_OWNER}/${REPO_NAME}@${ref}/${relPath}${bust}`,
      `https://gcore.jsdelivr.net/gh/${REPO_OWNER}/${REPO_NAME}@${ref}/${relPath}${bust}`,
      `https://testingcf.jsdelivr.net/gh/${REPO_OWNER}/${REPO_NAME}@${ref}/${relPath}${bust}`,
      `https://cdn.jsdelivr.net/gh/${REPO_OWNER}/${REPO_NAME}@${ref}/${relPath}${bust}`,
      `https://raw.githubusercontent.com/${REPO_OWNER}/${REPO_NAME}/${ref}/${relPath}${bust}`,
    ];
  }

  async function fetchRemote(relPath, sha) {
    if (sha) {
      return firstFulfilled(cdnUrls(relPath, sha).map((u) => fetchText(u, 6500)));
    }
    try {
      return await fetchText(
        `https://raw.githubusercontent.com/${REPO_OWNER}/${REPO_NAME}/${BRANCH}/${relPath}?t=${Date.now()}`,
        4500
      );
    } catch {
      host.fetch(`https://purge.jsdelivr.net/gh/${REPO_OWNER}/${REPO_NAME}@${BRANCH}/${relPath}`).catch(() => {});
      return firstFulfilled(cdnUrls(relPath, BRANCH).slice(0, 4).map((u) => fetchText(u, 6500)));
    }
  }

  async function checkAndReload({ manual = false } = {}) {
    if (reloadInFlight) return;
    reloadInFlight = true;
    try {
      const sha = await resolveSha();
      const verRaw = await fetchRemote(VERSION_PATH, sha);
      const ver = JSON.parse(verRaw);
      const remoteHash = String(ver?.buildHash || '');

      if (!remoteHash) throw new Error('版本信息异常');
      if (remoteHash === BUILD_HASH) {
        if (manual) notify('info', `已是最新版本 ${BUILD_HASH}`);
        return;
      }

      if (manual) notify('info', `发现新版本 ${remoteHash}，正在更新`);
      const code = await fetchRemote(BUNDLE_PATH, sha);
      if (!code || code.length < 200 || !code.includes('STReader')) {
        throw new Error('脚本内容异常');
      }

      await store.idbSet(KEY_CODE, code).catch(() => {});
      await store.idbSet(KEY_HASH, remoteHash).catch(() => {});
      try { host.localStorage?.setItem(LS_HASH_KEY, remoteHash); } catch {}

      const wasOpen = readerPanel.isOpen();
      host[REOPEN_KEY] = { wasOpen, prevHash: BUILD_HASH, nextHash: remoteHash };

      disposeRuntime();
      const fn = new Function(code);
      fn();
    } catch (err) {
      if (manual) notify('error', `检查更新失败：${err?.message || err}`);
    } finally {
      reloadInFlight = false;
    }
  }

  return { checkAndReload };
})();

// === src/ui/styles-ui.js ===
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

// === src/ui/modals.js ===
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

  function openFontPicker({ selectedValue = 'inherit', onSelect, onDelete, onImportFile, onImportUrl } = {}) {
    settlePending();
    cancelValue = null;
    const el = ensureRoot();
    el.setAttribute('data-str-ui-skin', resolvePanelSkin());

    let activeCat = 'all';
    let query = '';
    let currentVal = selectedValue || 'inherit';
    let armedKey = null;
    let armTimer = null;

    el.innerHTML = `
      <div class="str-fp-card" role="dialog" aria-modal="true">
        <div class="str-fp-head">
          <div class="str-fp-title-wrap">
            <span class="str-fp-title">选择字体</span>
            <span class="str-fp-count" data-fp-count></span>
          </div>
          <div class="str-head-right">
            <button type="button" class="str-fp-restore" data-fp-restore style="display:none;">恢复内置</button>
            <button type="button" class="str-icon-btn" data-fp-close title="关闭"><i class="fa-solid fa-xmark"></i></button>
          </div>
        </div>
        <div class="str-fp-search">
          <i class="fa-solid fa-magnifying-glass"></i>
          <input type="text" data-fp-search placeholder="搜索字体" autocomplete="off" spellcheck="false">
        </div>
        <div class="str-fp-cats" data-fp-cats>
          ${FONT_CATEGORIES.map((c) => `<button type="button" class="str-fp-cat ${c.id === 'all' ? 'is-active' : ''}" data-fp-cat="${c.id}">${c.label}</button>`).join('')}
        </div>
        <div class="str-fp-scroll">
          <div class="str-fp-grid" data-fp-grid></div>
        </div>
        <div class="str-fp-foot">
          <button type="button" class="str-fp-foot-btn" data-fp-act="file"><i class="fa-solid fa-file-import"></i><span>本地字体</span></button>
          <button type="button" class="str-fp-foot-btn" data-fp-act="url"><i class="fa-solid fa-code"></i><span>网络字体</span></button>
        </div>
      </div>
    `;

    const gridEl = el.querySelector('[data-fp-grid]');
    const countEl = el.querySelector('[data-fp-count]');
    const restoreBtn = el.querySelector('[data-fp-restore]');
    const searchInp = el.querySelector('[data-fp-search]');

    const renderGrid = () => {
      const allOpts = fontManager.getFontOptions();
      if (restoreBtn) {
        const hasHidden = (store.get().hiddenFonts || []).length > 0;
        restoreBtn.style.display = hasHidden ? '' : 'none';
      }
      const q = query.trim().toLowerCase();
      const filtered = allOpts.filter((o) => {
        if (activeCat !== 'all') {
          if (o.value === 'inherit') return false;
          if (o.cat !== activeCat) return false;
        }
        if (q) {
          return o.label.toLowerCase().includes(q)
            || o.value.toLowerCase().includes(q)
            || (o.catLabel && o.catLabel.toLowerCase().includes(q));
        }
        return true;
      });
      if (countEl) countEl.textContent = `${allOpts.length} 款`;
      if (!filtered.length) {
        gridEl.innerHTML = `<div class="str-fp-empty">${activeCat === 'custom' ? '暂无自定义字体' : '未找到匹配字体'}</div>`;
        return;
      }
      gridEl.innerHTML = filtered.map((o) => {
        const isAct = o.value === currentVal;
        const isArmed = o.deletable && armedKey === o.value;
        return `
          <div class="str-fp-item ${isAct ? 'is-active' : ''}" role="button" tabindex="0" data-fp-val="${escapeHtml(o.value)}">
            <div class="str-fp-item-top">
              <span class="str-fp-name">${escapeHtml(o.label)}</span>
              ${isAct ? '<i class="fa-solid fa-check str-fp-check"></i>' : ''}
            </div>
            <div class="str-fp-item-bot">
              <span class="str-fp-tag">${escapeHtml(o.catLabel || '字体')}</span>
              ${o.deletable
                ? `<button type="button" class="str-fp-del ${isArmed ? 'is-armed' : ''}" data-fp-del="${escapeHtml(o.value)}">${isArmed ? '确认' : '<i class="fa-solid fa-trash"></i>'}</button>`
                : ''}
            </div>
          </div>
        `;
      }).join('');
    };

    renderGrid();

    el.querySelector('[data-fp-close]')?.addEventListener('click', () => close(currentVal));
    restoreBtn?.addEventListener('click', () => {
      fontManager.restoreHiddenFonts();
      notify('success', '已恢复全部内置字体');
      renderGrid();
    });
    searchInp?.addEventListener('keydown', (e) => e.stopPropagation());
    searchInp?.addEventListener('input', () => {
      query = searchInp.value;
      renderGrid();
    });

    el.querySelector('[data-fp-cats]')?.addEventListener('click', (e) => {
      const btn = e.target.closest('[data-fp-cat]');
      if (!btn) return;
      activeCat = btn.dataset.fpCat;
      el.querySelectorAll('[data-fp-cat]').forEach((b) => b.classList.toggle('is-active', b === btn));
      renderGrid();
    });

    gridEl?.addEventListener('click', async (e) => {
      const delBtn = e.target.closest('[data-fp-del]');
      if (delBtn) {
        e.stopPropagation();
        const val = delBtn.dataset.fpDel;
        if (armedKey !== val) {
          armedKey = val;
          if (armTimer) host.clearTimeout(armTimer);
          armTimer = host.setTimeout(() => { armedKey = null; renderGrid(); }, 3000);
          renderGrid();
          return;
        }
        armedKey = null;
        if (armTimer) { host.clearTimeout(armTimer); armTimer = null; }
        await onDelete?.(val);
        if (currentVal === val) currentVal = 'inherit';
        renderGrid();
        return;
      }
      const item = e.target.closest('[data-fp-val]');
      if (!item) return;
      currentVal = item.dataset.fpVal;
      onSelect?.(currentVal);
      renderGrid();
    });

    el.querySelector('[data-fp-act="file"]')?.addEventListener('click', () => {
      close(null);
      onImportFile?.();
    });
    el.querySelector('[data-fp-act="url"]')?.addEventListener('click', () => {
      close(null);
      onImportUrl?.();
    });

    el.classList.add('is-visible');
    void el.offsetWidth;
    el.classList.add('is-open');

    return new Promise((resolve) => {
      resolveCurrent = resolve;
    });
  }

  // === Pure header button picker ===
  // Left column: our own reader actions. Right: the full button catalog exposed by
  // ST-QuickMenu — floor bar / wand / hamburger / QR, plus its builtin & custom actions.
  // Nothing is merged: every detected button is listed exactly as it exists.
  const HEADER_SOURCE_LABELS = {
    mesbar: '楼层按钮',
    wand: '魔法棒',
    hamburger: '汉堡菜单',
    qr: 'QR 栏',
    builtin: '消息菜单 · 内置动作',
    custom: '消息菜单 · 自定义动作',
    menu: '消息菜单',
  };
  const HEADER_SOURCE_ORDER = ['mesbar', 'wand', 'hamburger', 'qr', 'builtin', 'custom', 'menu'];

  function pickerContext() {
    const mes = doc.querySelector('#chat .mes[data-str-active="1"]') || doc.querySelector('#chat .mes:last-of-type');
    const parsed = mes ? Number(mes.getAttribute('mesid')) : NaN;
    const mesId = Number.isFinite(parsed) ? parsed : null;
    const isUser = Boolean(mes && mes.getAttribute('is_user') === 'true');
    const isLatest = Boolean(mes && mes.classList.contains('last_mes'));
    return {
      hasMessage: Boolean(mes && mesId != null),
      mesId,
      mesEl: mes,
      isLatest,
      isUser,
      isLatestAi: isLatest && !isUser,
    };
  }

  function collectCatalogEntries() {
    const api = host.STQuickMenu;
    if (!api) return null;
    const ctx = pickerContext();
    if (typeof api.listButtons === 'function') {
      try {
        return (api.listButtons(ctx) || []).map((b) => ({
          token: b.id,
          source: b.source || 'menu',
          label: b.label || b.id,
          icon: b.icon || 'fa-solid fa-circle',
          hidden: Boolean(b.hidden),
          inMenu: Boolean(b.inMenu),
          stable: b.stable !== false,
          external: Boolean(b.external),
        }));
      } catch {
        return [];
      }
    }
    if (typeof api.listActions === 'function') {
      try {
        return (api.listActions(ctx) || []).map((a) => {
          const token = String(a.token || '');
          const source = token.startsWith('builtin:') ? 'builtin' : (token.startsWith('custom:') ? 'custom' : 'menu');
          return {
            token,
            source,
            label: a.label || token,
            icon: a.icon || 'fa-solid fa-circle',
            hidden: false,
            inMenu: true,
            stable: true,
          };
        });
      } catch {
        return [];
      }
    }
    return null;
  }

  function catalogItemHtml(entry) {
    const tags = [];
    if (entry.inMenu) tags.push('<em class="str-hp-tag">菜单</em>');
    if (entry.hidden) tags.push('<em class="str-hp-tag is-hidden">已隐藏</em>');
    if (entry.external) {
      tags.push(`<em class="str-hp-tag is-external">${entry.stable ? '外部' : '外部·按文字'}</em>`);
    }
    const glyph = entry.icon ? '' : (Array.from(String(entry.label || '?'))[0] || '?');
    const iconHtml = entry.icon
      ? `<i class="${escapeHtml(entry.icon)}"></i>`
      : `<span class="str-hp-glyph">${escapeHtml(glyph)}</span>`;
    return `<button type="button" class="str-hp-item" data-hp-token="${escapeHtml(entry.token)}">
      ${iconHtml}
      <span class="str-hp-name">${escapeHtml(entry.label)}</span>
      ${tags.join('')}
    </button>`;
  }

  function openHeaderActionPicker({ existing = [], onPick = null } = {}) {
    settlePending();
    cancelValue = null;
    const el = ensureRoot();
    el.setAttribute('data-str-ui-skin', resolvePanelSkin());
    const catalog = collectCatalogEntries();
    const chosen = Array.isArray(existing) ? existing.slice() : [];
    const max = MAX_HEADER_BUTTONS;
    // 有 onPick 时保持弹窗打开、连续添加；没有则维持旧行为（选中即关闭并返回）
    const continuous = typeof onPick === 'function';

    el.innerHTML = `
      <div class="str-hp-card" role="dialog" aria-modal="true">
        <div class="str-hp-head">
          <span class="str-hp-title">添加顶栏按钮 <span class="str-hp-count" data-hp-count></span></span>
          <button type="button" class="str-icon-btn" data-hp-close title="关闭"><i class="fa-solid fa-xmark"></i></button>
        </div>
        <div class="str-hp-search">
          <i class="fa-solid fa-magnifying-glass"></i>
          <input type="text" data-hp-search placeholder="搜索按钮" autocomplete="off" spellcheck="false">
        </div>
        <div class="str-hp-scroll" data-hp-scroll></div>
        <div class="str-hp-hint">${continuous ? '选中的按钮会立即加入顶栏，弹窗保持打开，可连续添加；点右上角关闭。' : ''}消息菜单按钮直接调用「消息操作菜单」的动作，名称与图标实时读取；「外部」是扩展直接塞进 QR 栏的按钮，稳定身份取自它的 id/data 属性，只有「外部·按文字」才会因改名失效。</div>
      </div>
    `;

    const scroll = el.querySelector('[data-hp-scroll]');
    const search = el.querySelector('[data-hp-search]');
    const countEl = el.querySelector('[data-hp-count]');
    let query = '';

    const render = () => {
      const q = query.trim().toLowerCase();
      const usedBuiltin = new Set(chosen.filter((e) => e.type === 'builtin').map((e) => e.id));
      const usedTokens = new Set(chosen.filter((e) => e.type === 'stqm').map((e) => e.token));
      const builtins = HEADER_BUILTIN_ACTIONS.filter((a) => !usedBuiltin.has(a.id));
      const entries = catalog ? catalog.filter((e) => e.token && !usedTokens.has(e.token)) : [];
      const full = chosen.length >= max;
      const keepTop = scroll.scrollTop;
      const parts = [];

      if (full) {
        parts.push(`<div class="str-hp-empty">已达到 ${max} 个上限，请先在面板里移除一个再继续添加。</div>`);
      }

      if (builtins.length) {
        const shown = builtins.filter((a) => !q || `${a.label} ${a.id}`.toLowerCase().includes(q));
        if (shown.length) {
          parts.push(`<div class="str-hp-group">阅读器内置</div>
            <div class="str-hp-grid">
              ${shown.map((a) => `<button type="button" class="str-hp-item" data-hp-builtin="${a.id}"><i class="${a.icon}"></i><span class="str-hp-name">${escapeHtml(a.label)}</span></button>`).join('')}
            </div>`);
        }
      }

      if (catalog === null) {
        parts.push('<div class="str-hp-empty">未检测到「消息操作菜单」(st-menu) 脚本，只能使用上方内置动作。</div>');
      } else {
        const groups = new Map();
        for (const entry of entries) {
          if (q && !`${entry.label} ${entry.token} ${HEADER_SOURCE_LABELS[entry.source] || entry.source}`.toLowerCase().includes(q)) continue;
          if (!groups.has(entry.source)) groups.set(entry.source, []);
          groups.get(entry.source).push(entry);
        }
        const order = [...HEADER_SOURCE_ORDER, ...[...groups.keys()].filter((s) => !HEADER_SOURCE_ORDER.includes(s))];
        for (const source of order) {
          const list = groups.get(source);
          if (!list || !list.length) continue;
          parts.push(`<div class="str-hp-group">${escapeHtml(HEADER_SOURCE_LABELS[source] || source)}</div>
            <div class="str-hp-grid">${list.map(catalogItemHtml).join('')}</div>`);
        }
        if (!parts.length) parts.push('<div class="str-hp-empty">没有匹配的按钮</div>');
      }

      scroll.innerHTML = parts.join('');
      scroll.scrollTop = keepTop;
      if (countEl) countEl.textContent = `${chosen.length}/${max}`;
    };

    render();

    search?.addEventListener('input', () => {
      query = search.value;
      render();
    });

    const addEntry = (entry) => {
      if (chosen.length >= max) {
        notify('warning', `最多添加 ${max} 个顶栏按钮`);
        return;
      }
      if (!continuous) {
        close(entry);
        return;
      }
      const keyOf = (item) => (item.type === 'builtin' ? `builtin:${item.id}` : `stqm:${item.token}`);
      const nextKey = keyOf(entry);
      if (chosen.some((item) => keyOf(item) === nextKey)) return;
      chosen.push(entry);
      try { onPick(entry); } catch (err) { console.error('[ST-PageRed] onPick failed:', err); }
      render();
    };

    scroll?.addEventListener('click', (e) => {
      const tokenBtn = e.target.closest('[data-hp-token]');
      if (tokenBtn) {
        addEntry({ type: 'stqm', token: tokenBtn.dataset.hpToken });
        return;
      }
      const builtinBtn = e.target.closest('[data-hp-builtin]');
      if (builtinBtn) addEntry({ type: 'builtin', id: builtinBtn.dataset.hpBuiltin });
    });

    el.querySelector('[data-hp-close]')?.addEventListener('click', () => close(null));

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

  return { openConfirm, openFontImport, openFontPicker, openHeaderActionPicker, isOpen };
})();

// === src/ui/panel.js ===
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

// === src/ui/entries.js ===
// Host entry points: #extensionsMenu (default) and optional #qr--bar button (no floating ball)

const hostEntries = (() => {
  let entryObserver = null;

  function syncExtMenu() {
    const menu = doc.getElementById('extensionsMenu');
    if (!menu) return;
    const existing = doc.getElementById(EXT_MENU_ITEM_ID);
    if (existing && menu.contains(existing)) return;
    if (existing) existing.remove();

    const item = doc.createElement('div');
    item.id = EXT_MENU_ITEM_ID;
    item.className = 'list-group-item flex-container flexGap5 interactable';
    item.tabIndex = 0;
    item.setAttribute('role', 'button');
    item.innerHTML = `
      <i class="fa-solid fa-book-open-reader extensionsMenuExtensionButton"></i>
      <span>翻页阅读</span>
    `;
    item.addEventListener('click', (e) => {
      e.preventDefault();
      e.stopPropagation();
      try {
        const extMenuBtn = doc.getElementById('extensionsMenuButton');
        if (extMenuBtn && menu.style.display !== 'none') extMenuBtn.click();
      } catch {}
      readerPanel.open();
    });
    menu.appendChild(item);
  }

  function syncQrButton() {
    const show = Boolean(store.get().showQrEntry);
    const existing = doc.getElementById(QR_BTN_ID);
    if (!show) {
      if (existing) existing.remove();
      return;
    }
    const container = doc.querySelector('#qr--bar .qr--buttons') || doc.getElementById('qr--bar');
    if (!container) return;
    if (existing && container.contains(existing)) return;
    if (existing) existing.remove();

    const btn = doc.createElement('div');
    btn.id = QR_BTN_ID;
    btn.className = 'qr--button menu_button interactable';
    btn.tabIndex = 0;
    btn.setAttribute('role', 'button');
    btn.title = '翻页阅读';
    btn.innerHTML = '<i class="fa-solid fa-book-open-reader"></i>';
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      e.stopPropagation();
      readerPanel.toggle();
    });
    container.prepend(btn);
  }

  function syncAll() {
    syncExtMenu();
    syncQrButton();
  }

  function init() {
    syncAll();
    const target = doc.getElementById('send_form') || doc.body;
    if (target && typeof host.MutationObserver === 'function') {
      let scheduled = false;
      entryObserver = new host.MutationObserver(() => {
        if (scheduled || lifecycle.disposed) return;
        scheduled = true;
        host.setTimeout(() => {
          scheduled = false;
          if (!lifecycle.disposed) syncAll();
        }, 180);
      });
      entryObserver.observe(target, { childList: true, subtree: true });
    }
    store.subscribe((_s, keys) => {
      if (keys.includes('showQrEntry')) {
        syncQrButton();
        if (store.get().showQrEntry && !doc.getElementById(QR_BTN_ID)) {
          notify('info', '当前界面未开启快捷回复栏');
        }
      }
    });
  }

  addCleanup(() => {
    if (entryObserver) {
      try { entryObserver.disconnect(); } catch {}
      entryObserver = null;
    }
    doc.getElementById(EXT_MENU_ITEM_ID)?.remove();
    doc.getElementById(QR_BTN_ID)?.remove();
  });

  return { init, syncAll };
})();

// === src/index.js ===
// Application bootstrap & lifecycle orchestration

(function bootstrap() {
  let bootTimer = null;

  function start() {
    if (lifecycle.disposed) return true;
    const chat = doc.getElementById('chat');
    const sheld = doc.getElementById('sheld');
    if (!chat || !sheld) return false;

    trackStyle(STYLE_UI_ID, buildUiCss());
    readerEngine.init();
    ecosystemBridge.init();
    hostEntries.init();

    // Hydrate IndexedDB preferences & wallpapers asynchronously
    store.hydrateFromIDB().catch(() => {});
    wallpaperDB.loadAll().then(() => {
      if (!lifecycle.disposed) {
        readerEngine.applyAppearance();
        readerPanel.syncUI();
      }
    }).catch(() => {});

    // Restore open panel state after hot-reload
    const reopen = host[REOPEN_KEY];
    if (reopen) {
      try { delete host[REOPEN_KEY]; } catch {}
      if (reopen.wasOpen) {
        host.setTimeout(() => {
          if (!lifecycle.disposed) readerPanel.open();
        }, 60);
      }
      if (reopen.prevHash && reopen.nextHash && reopen.prevHash !== reopen.nextHash) {
        notify('success', `翻页阅读已更新 ${reopen.prevHash} -> ${reopen.nextHash}`);
      }
    }

    return true;
  }

  addCleanup(() => {
    if (bootTimer) {
      host.clearInterval(bootTimer);
      bootTimer = null;
    }
  });

  if (!start()) {
    let tries = 0;
    bootTimer = host.setInterval(() => {
      if (lifecycle.disposed || start() || ++tries >= 60) {
        host.clearInterval(bootTimer);
        bootTimer = null;
      }
    }, 400);
  }
})();

})();
