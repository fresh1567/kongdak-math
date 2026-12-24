/* 여러 기기의 기록을 한 사람의 기록으로 합칩니다. 백업을 옮겨 똑같이 겹친 날은 한 번만 셉니다. */
export function merge(list) {
  const log = {}, unit = {}, done = {}, seen = {};
  const num = v => Number.isFinite(v) && v > 0 ? Math.min(v, 1e6) : 0, isDay = k => /^\d{4}-\d\d-\d\d$/.test(k);
  for (const o of list) {
    if (!o || typeof o !== 'object') continue;
    for (const [k, L] of Object.entries(o.log || {})) {
      if (!isDay(k) || !L) continue;
      const a = [num(L.n), num(L.first), num(L.sec)], t = k + '|' + a;
      if (seen[t]) continue; seen[t] = 1;
      const x = log[k] || (log[k] = { n: 0, first: 0, sec: 0 });
      x.n += a[0]; x.first += a[1]; x.sec += a[2];
    }
    for (const [k, U] of Object.entries(o.unit || {})) {
      if (!/^\d{1,2}$/.test(k) || !U) continue;
      const u = { n: num(U.n), first: num(U.first), ok: num(U.ok), sec: num(U.sec), days: (Array.isArray(U.days) ? U.days : []).filter(isDay) }, x = unit[k];
      if (!x) unit[k] = u;
      else if (x.days.some(d => u.days.includes(d))) { const days = [...new Set([...x.days, ...u.days])].sort(); unit[k] = { ...(u.n > x.n ? u : x), days } }
      else { x.n += u.n; x.first += u.first; x.ok += u.ok; x.sec += u.sec; x.days = [...x.days, ...u.days].sort() }
    }
    for (const [k, d] of Object.entries(o.done || {})) if (/^\d{1,2}$/.test(k) && isDay(d) && (!done[k] || d < done[k])) done[k] = d;
  }
  return { log, unit, done };
}

/* 영어 구조대 기록 합치기 */
export function mergeEn(list) {
  const log = {}, w = {}, done = {}; let lv = 0;
  const num = v => Number.isFinite(v) && v > 0 ? Math.min(v, 1e6) : 0, isDay = k => /^\d{4}-\d\d-\d\d$/.test(k);
  for (const o of list) {
    if (!o || typeof o !== 'object') continue;
    for (const [k, L] of Object.entries(o.log || {})) if (isDay(k) && L) {
      const x = log[k] || (log[k] = { n: 0, first: 0, s: 0, sf: 0 });
      x.n += num(L.n); x.first += num(L.f); x.s += num(L.s); x.sf += num(L.sf);
    }
    for (const [k, r] of Object.entries(o.w || {})) if (r) { const x = w[k] || (w[k] = { n: 0, x: 0 }); x.n += num(r.n); x.x += num(r.x) }
    for (const [k, d] of Object.entries(o.done || {})) if (/^\d{1,2}$/.test(k) && isDay(d) && (!done[k] || d < done[k])) done[k] = d;
    lv = Math.max(lv, num(o.lv));
  }
  return { log, w, done, lv };
}
