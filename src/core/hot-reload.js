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
