# ST-PageRed 生态对接笔记（目录脚本与后续视觉脚本）

本文件记录 `ST-PageRed`（单楼聚焦翻页阅读）对外暴露的扩展接口，以及与 `ST-Catalog`（`menunew`）和未来独立视觉脚本的对接协议。

---

## 1. 对外公开接口：`window.STReader`

```js
// 状态查询与控制
window.STReader.isEnabled();                 // boolean
window.STReader.getVisualMode();             // 'theme' | 'pure'
window.STReader.setEnabled(true | false);
window.STReader.setVisualMode('theme' | 'pure');
window.STReader.getStatus();                 // { enabled, visualMode, flipMode, mesId, page, totalPages }

// 面板控制
window.STReader.openSettings();
window.STReader.closeSettings();
window.STReader.toggleSettings();

// 导航与排版
window.STReader.jumpToMessage(mesId, { charIndex, totalLength });
window.STReader.focusMark(mesEl, markEl);
window.STReader.turnPage(1 | -1);
window.STReader.goEdge('start' | 'end', 'message' | 'chat');
window.STReader.relayout();

// 状态订阅（视觉脚本改字号/行高/字体后可调用 relayout()）
const off = window.STReader.onChange((status, reason) => { ... });
```

---

## 2. 已自动对接 `ST-Catalog`（`menunew`）

- 启动时自动注册 `window.STCatalog.setJumpHandler`：在目录中点击任意章节或搜索命中片段，若翻页已开启，自动切换当前激活楼层并定位到目标估算页码；翻页关闭时返回 `false` 回退竖排滚动。
- 启动时自动注册 `window.STCatalog.setMarkFocusHandler`（待 `menunew` 暴露后自动生效）：查找条点击上一处 / 下一处时自动横向翻至高亮词所在页。

---

## 3. 后续独立视觉脚本对接约定

1. **视觉脚本改排版/字体/边距后**：调用 `window.STReader?.relayout?.()`，翻页引擎立即重算单楼列宽与总页数。
2. **模式判断**：
   - `theme`（保留美化）：视觉脚本的排版/边距/字体/CSS 补丁直接作用于 `#chat > .mes.str-active .mes_text`。
   - `pure`（纯净书页）：`ST-PageRed` 接管纸张底色与壁纸配色；视觉脚本仅在需要时注入自定义字体族（`font-family`）即可，互不冲突。
3. **无硬编码绑定**：视觉脚本只需读取 `window.STReader?.getStatus?.()`，不再依赖旧版 `body.twt-reading-mode`。
