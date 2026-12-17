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
