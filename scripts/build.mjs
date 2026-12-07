import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import { execFileSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.resolve(__dirname, '..');
const distDir = path.join(rootDir, 'dist');

const MODULE_ORDER = [
  'src/constants.js',
  'src/host.js',
  'src/store.js',
  'src/core/wallpaper-db.js',
  'src/core/font-db.js',
  'src/core/antilag.js',
  'src/core/styles-reader.js',
  'src/core/curl-gl.js',
  'src/core/animator.js',
  'src/core/engine.js',
  'src/core/bridge.js',
  'src/core/hot-reload.js',
  'src/ui/styles-ui.js',
  'src/ui/modals.js',
  'src/ui/panel.js',
  'src/ui/entries.js',
  'src/index.js',
];

const parts = MODULE_ORDER.map((rel) => {
  const full = path.join(rootDir, rel);
  const content = fs.readFileSync(full, 'utf8').replace(/^\uFEFF/, '');
  return `// === ${rel} ===\n${content.trim()}\n`;
});

const rawBody = parts.join('\n');
const buildHash = crypto.createHash('sha1').update(rawBody).digest('hex').slice(0, 8);
const builtAt = new Date().toISOString();

const bundle = `// ST-PageRed Bundle | build ${buildHash} | ${builtAt}
(function () {
  'use strict';
  const BUILD_HASH = '${buildHash}';

${rawBody}
})();
`;

fs.mkdirSync(distDir, { recursive: true });
const bundlePath = path.join(distDir, 'st-pagered.bundle.js');
const versionPath = path.join(distDir, 'version.json');

fs.writeFileSync(bundlePath, bundle, 'utf8');
fs.writeFileSync(
  versionPath,
  JSON.stringify({ buildHash, builtAt, file: 'dist/st-pagered.bundle.js' }, null, 2) + '\n',
  'utf8'
);

// Fail-fast syntax validation
execFileSync(process.execPath, ['--check', bundlePath], { stdio: 'inherit' });
execFileSync(process.execPath, ['--check', path.join(rootDir, 'loader.js')], { stdio: 'inherit' });

const kb = (Buffer.byteLength(bundle, 'utf8') / 1024).toFixed(1);
console.log(`[build] OK -> dist/st-pagered.bundle.js (${kb} KB, hash ${buildHash})`);
