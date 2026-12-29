/* 학습자 주소(#s=...)로 열었을 때만 학습 기록을 저장소에 보냅니다. 이름은 보내지 않습니다. */
(() => {
  const hex = n => [...crypto.getRandomValues(new Uint8Array(n))].map(b => b.toString(16).padStart(2, '0')).join('');
  const get = k => { try { return localStorage.getItem(k) } catch (e) { return null } };
  const put = (k, v) => { try { localStorage.setItem(k, v) } catch (e) {} };
  const APP = window.KSYNC_APP || 'math', EN = APP === 'en';
  const BASE = `kongdak-${{ en: 'english', tm: 'train', ss: 'social', sc: 'science', hub: 'hub' }[APP] || 'math'}-v1`, DEV = 'kongdak-device' + (APP === 'math' ? '' : '-' + APP);
  const m = /[#&]s=([a-z0-9]{20,40})/.exec(location.hash);
  const id = m ? m[1] : get('kongdak-learner');
  // 이 기기에 있던 기록은 처음 연 학습자 주소가 이어받고, 다른 학습자는 따로 보관합니다.
  if (m) { if (!get('kongdak-owner')) put('kongdak-owner', id); put('kongdak-learner', id) }
  const key = !id || id === get('kongdak-owner') ? BASE : BASE + ':' + id;
  window.KSYNC = { id, key, app: APP, push() {} };
  if (!id) return;
  // 홈 화면에 추가해도 학습자 주소가 그대로 남도록 합니다.
  const man = document.querySelector('link[rel=manifest]'); if (man) man.remove();
  if (!m) history.replaceState(null, '', location.pathname + location.search + '#s=' + id);
  const F = window.KONGDAK_FB || {};
  if (!F.projectId) return;
  let dev = get(DEV); if (!dev) { dev = hex(8); put(DEV, dev) }
  const root = `projects/${F.projectId}/databases/(default)/documents`;
  const url = `https://firestore.googleapis.com/v1/${root}:commit?key=${encodeURIComponent(F.apiKey)}`;
  let next = null, sent = get(key + ':sent'), timer = 0, busy = false;
  const send = async () => {
    clearTimeout(timer); timer = 0;
    if (busy || next === null || next === sent) return;
    busy = true; const body = next; let ok = false;
    try {
      const r = await fetch(url, { method: 'POST', keepalive: true, headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ writes: [{
        update: { name: `${root}/learners/${id}/devices/${dev}`, fields: { data: { stringValue: body } } },
        updateTransforms: [{ fieldPath: 'at', setToServerValue: 'REQUEST_TIME' }] }] }) });
      ok = r.ok; if (ok) { sent = body; put(key + ':sent', sent) }
    } catch (e) {}
    busy = false;
    if (next !== sent && !timer) timer = setTimeout(send, ok ? 4000 : 60000);
  };
  KSYNC.push = S => {
    const fast = Object.keys(S.days || {}).filter(k => S.days[k].fast), days = {}; for (const k in S.days) if (S.days[k].done) days[k] = S.days[k].done;
    if (!Object.keys(EN ? S.w : S.log).length) return;
    next = JSON.stringify(EN ? { v: 1, k: 'en', log: S.log || {}, w: S.w, done: days, lv: S.lv } : { v: 1, ...(APP === 'math' ? {} : { k: APP }), log: S.log, unit: S.unit, done: days, ...(fast.length ? { fast } : {}) });
    if (document.hidden) send(); else if (!timer && next !== sent) timer = setTimeout(send, 4000);
  };
  addEventListener('online', send);
  addEventListener('hashchange', () => { const h = /[#&]s=([a-z0-9]{20,40})/.exec(location.hash); if (h && h[1] !== id) location.reload() });
})();
