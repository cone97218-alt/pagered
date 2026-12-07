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
