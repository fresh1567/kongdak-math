/* 시간 기차: 16개 역의 이야기, 배우기 화면, 문제 만들기.
   시각 t는 12시간 시계의 분(0~719), 길이는 mm로 다룹니다. */
(root => {
const R = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
const pick = a => a[R(0, a.length - 1)];
const shuf = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = R(0, i); [a[i], a[j]] = [a[j], a[i]] } return a };
const md = t => ((t % 720) + 720) % 720;
const T = (h, m = 0) => md((h % 12) * 60 + m);
const hr = t => Math.floor(md(t) / 60) || 12, mi = t => md(t) % 60;
const tm = t => mi(t) ? `${hr(t)}시 ${mi(t)}분` : `${hr(t)}시`;
const dur = (m, a = '시간', b = '분') => { const h = Math.floor(m / 60), r = m % 60; return [h ? h + a : '', r ? r + b : ''].filter(Boolean).join(' ') || '0' + b };
const last = s => { const m = String(s).match(/[가-힣0-9]/g); return m ? m[m.length - 1] : '' };
const bat = s => { const c = last(s); return /\d/.test(c) ? '013678'.includes(c) : (c.charCodeAt(0) - 0xAC00) % 28 > 0 };
const eul = s => s + (bat(s) ? '을' : '를');

/* ---------- 그림 ---------- */
const INK = '#2F2A4A', RED = '#F0476A', BLU = '#3E7BE0';
const P2 = (a, r) => { const x = a * Math.PI / 180; return [(100 + r * Math.sin(x)).toFixed(1), (100 - r * Math.cos(x)).toFixed(1)] };
/* o.s 초바늘(초), o.five 바깥 5분 숫자, o.arc 각도 표시, o.big 크기 */
function clock(t, o = {}) {
  let s = `<svg class="clk" viewBox="0 0 200 200" width="${o.w || 190}" role="img" aria-label="시계"><circle cx="100" cy="100" r="${o.five ? 99 : 96}" fill="${o.five ? '#FFE9B8' : '#fff'}" stroke="${INK}" stroke-width="${o.five ? 2 : 6}"/>`;
  if (o.five) s += `<circle cx="100" cy="100" r="78" fill="#fff" stroke="${INK}" stroke-width="3"/>`;
  const e = o.five ? 74 : 89;
  for (let i = 0; i < 60; i++) { const a = P2(i * 6, e), b = P2(i * 6, i % 5 ? e - 4 : e - 9); s += `<path d="M${a}L${b}" stroke="${INK}" stroke-width="${i % 5 ? 1.2 : 3}"/>` }
  for (let i = 1; i <= 12; i++) {
    const p = P2(i * 30, o.five ? 56 : 69); s += `<text x="${p[0]}" y="${+p[1] + 7}" text-anchor="middle" font-size="${o.five ? 17 : 21}" fill="${INK}">${i}</text>`;
    if (o.five) { const q = P2(i * 30, 88); s += `<text x="${q[0]}" y="${+q[1] + 5}" text-anchor="middle" font-size="13" fill="#A05A00">${i * 5 % 60}</text>` }
  }
  if (o.arc) { let a = (t / 2) % 360, b = mi(t) * 6; if (((b - a) + 360) % 360 > 180) [a, b] = [b, a]; const p = P2(a, 34), q = P2(b, 34); s += `<path d="M100 100L${p}A34 34 0 0 1 ${q}Z" fill="#FFD43B" opacity=".75"/>` }
  const L = o.five ? [36, 62] : [46, 74], hp = P2(t / 2, L[0]), mp = P2(mi(t) * 6, L[1]);
  s += `<path class="hh" d="M100 100L${hp}" stroke="${BLU}" stroke-width="10" stroke-linecap="round"/><path class="mh" d="M100 100L${mp}" stroke="${RED}" stroke-width="6" stroke-linecap="round"/>`;
  if (o.s != null) s += `<path d="M100 100L${P2(o.s * 6, 82)}" stroke="#1E9E74" stroke-width="3" stroke-linecap="round"/>`;
  return s + `<circle cx="100" cy="100" r="6" fill="${INK}"/></svg>`;
}
/* 화면 속 자. a~b(mm) 자리에 선로를 놓습니다. */
function ruler(a, b, max, o = {}) {
  const k = 320 / (max * 10), x = v => 14 + v * k; let s = `<svg class="rul" viewBox="0 0 348 104" width="348" role="img" aria-label="자"><rect x="4" y="52" width="340" height="48" rx="6" fill="#FFE9B8" stroke="${INK}" stroke-width="2.5"/>`;
  for (let i = 0; i <= max * 10; i++) { if (i % 10 && !o.mm) continue; s += `<path d="M${x(i).toFixed(1)} 53V${i % 10 ? i % 5 ? 61 : 67 : 73}" stroke="${INK}" stroke-width="${i % 10 ? 1 : 2.2}"/>`; if (i % 10 === 0) s += `<text x="${x(i).toFixed(1)}" y="91" text-anchor="middle" font-size="${max > 12 ? 13 : 15}" fill="${INK}">${i / 10}</text>` }
  return s + `<g class="bar">${track(x(a), x(b), 14)}</g></svg>`;
}
const track = (x, y, top) => { let s = ''; for (let i = x + 3; i < y - 5; i += 11) s += `<rect x="${i.toFixed(1)}" y="${top}" width="5" height="32" rx="1.5" fill="#A9714B"/>`; return s + `<path d="M${x.toFixed(1)} ${top + 7}H${y.toFixed(1)}M${x.toFixed(1)} ${top + 25}H${y.toFixed(1)}" stroke="#55607A" stroke-width="5"/>` };
/* 시간 수직선. js: 뛴 분 목록, dir: 1 앞으로 -1 뒤로 */
function line(start, js, dir = 1, o = {}) {
  const tot = js.reduce((a, b) => a + b, 0), span = Math.max(o.span || 0, tot, 20) + 10, k = 300 / span, X = v => dir > 0 ? 22 + v * k : 326 - v * k;
  let s = `<svg class="lin" viewBox="0 0 348 122" width="348" role="img" aria-label="시간 수직선"><path d="M8 78H340" stroke="${INK}" stroke-width="4" stroke-linecap="round"/>`;
  for (let v = 0; v <= span; v++) { const t = md(start + dir * v), h = t % 60 === 0; if (t % 5) continue; s += `<path d="M${X(v).toFixed(1)} ${h ? 66 : 72}V${h ? 90 : 84}" stroke="${INK}" stroke-width="${h ? 4 : 1.6}"/>`; if (h && v > 0) s += `<text x="${X(v).toFixed(1)}" y="112" text-anchor="middle" font-size="15" fill="${INK}">${hr(t)}시</text>` }
  let c = 0; const lab = o.unit || '분';
  js.forEach((j, i) => { const a = X(c), b = X(c + j), m = (a + b) / 2, h = Math.min(44, 16 + Math.abs(b - a) * .3); s += `<path class="arc" d="M${a.toFixed(1)} 74Q${m.toFixed(1)} ${74 - h * 1.7} ${b.toFixed(1)} 74" fill="none" stroke="${i % 2 ? '#1E9E74' : RED}" stroke-width="4" stroke-linecap="round"/><text x="${m.toFixed(1)}" y="${(74 - h - 8).toFixed(1)}" text-anchor="middle" font-size="14" fill="${i % 2 ? '#0E6B4C' : '#B81F44'}">${j}${lab}</text>`; c += j });
  s += `<circle cx="${X(0).toFixed(1)}" cy="78" r="8" fill="${BLU}"/><circle cx="${X(tot).toFixed(1)}" cy="78" r="8" fill="#FFD43B" stroke="${INK}" stroke-width="3"/>`;
  return s + '</svg>';
}
const split = (start, d, dir = 1) => { const m = mi(start), a = dir > 0 ? (60 - m) % 60 : m, r = []; let left = d; if (a && left > a) { r.push(a); left -= a } while (left > 60) { r.push(60); left -= 60 } if (left) r.push(left); return r };
const COLS = ['#F0476A', '#3E7BE0', '#1E9E74', '#F2A71B'];
/* 길이 비교용 기차. off: 시작 자리, n: 칸 수 */
const cars = (n, c, off = 0, grid = 0) => `<svg class="cars" viewBox="0 0 300 40" width="300" aria-hidden="true">${grid ? Array.from({ length: 13 }, (_, i) => `<path d="M${6 + i * 24} 0V40" stroke="#C9CBE0" stroke-width="1.5"/>`).join('') : ''}${Array.from({ length: n }, (_, i) => `<rect x="${7 + (off + i) * 24}" y="7" width="22" height="20" rx="5" fill="${c}"/><circle cx="${13 + (off + i) * 24}" cy="31" r="4" fill="${INK}"/><circle cx="${23 + (off + i) * 24}" cy="31" r="4" fill="${INK}"/>`).join('')}</svg>`;

/* ---------- 문제 틀 ---------- */
const C = (q, ans, wr, hint, ex, o = {}) => { const h = o.f || (x => x), l = [ans]; for (const w of wr) if (l.length < (o.n || 4) && !l.includes(w)) l.push(w); return { type: 'choice', q, ans, ch: (o.keep ? l.sort((a, b) => o.keep.indexOf(a) - o.keep.indexOf(b)) : shuf(l)).map(v => ({ v, h: h(v) })), hint, ex, ...o } };
const N = (q, ans, unit, hint, ex, o = {}) => ({ type: 'num', q, ans, unit, hint, ex, ...o });
const K = (q, t, snap, hint, ex, o = {}) => { let st; do st = md(R(0, 720 / Math.max(snap, 30) - 1) * Math.max(snap, 30)); while (st === md(t)); return { type: 'clock', q, ans: md(t), snap, start: st, hint, ex, ...o } };
const L = (q, mm, snap, max, hint, ex) => ({ type: 'rail', q, ans: mm, snap, max, hint, ex });
const O = (q, items, hint, ex) => ({ type: 'order', q, items: shuf(items), hint, ex });
const times = (t, ds) => ds.map(d => tm(t + d));
const near = (t, o) => C('몇 시 몇 분일까요?', tm(t), o.wr, o.hint, o.ex, { vis: clock(t, o.c), exv: clock(t, o.c) });
const HOP = (start, d, dir, q, hint, ex) => { const e = start + dir * d, wr = shuf([tm(e + 10), tm(e - 10), tm(e + 60), tm(e - 60), tm(e + 5)]); return { ...C(q, tm(e), wr, hint, ex), type: 'hop', start: md(start), d, dir, exv: line(start, split(start, d, dir), dir) } };

/* ---------- 역마다 쓰는 문제 ---------- */
const H12 = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12], cp = f => v => clock(f(v), { w: 118 });
const S = [];

/* 1. 몇 시 */
{ const why = h => `긴바늘이 12, 짧은바늘이 ${h}니까 ${h}시예요.`, tip = '파란 짧은바늘이 가리키는 숫자를 읽어요.';
  const read = () => { const h = pick(H12); return C('몇 시일까요?', `${h}시`, shuf([`${h % 12 + 1}시`, `${(h + 10) % 12 + 1}시`, h === 12 ? '6시' : '12시', `${(h + 5) % 12 + 1}시`]), tip, why(h), { vis: clock(T(h)), exv: clock(T(h)) }) };
  const set = () => { const h = pick(H12); return K(`시계를 <b>${h}시</b>로 맞춰 주세요.`, T(h), 60, `긴바늘은 12, 짧은바늘은 ${h}에 놓아요.`, why(h)) };
  const which = () => { const h = pick(H12); return C(`<b>${h}시</b>를 가리키는 시계를 골라요.`, h, shuf(H12.filter(x => x !== h)), '긴바늘은 모두 12에 있어요. 짧은바늘을 비교해요.', why(h), { f: cp(v => T(v)) }) };
  S.push({ s: '몇 시', g: '1학년', d: 0, say: '아침 간식은 9시인데 지금이 몇 시인지 모르겠어!', learn: [{ w: 'clock', snap: 60, t: T(9), h: '짧은바늘을 돌려 보세요', p: '긴바늘이 12에 있으면 “몇 시”예요. 짧은바늘이 가리키는 숫자를 읽어요.' }], q: [read, set, read, which, set, which], f: [1, 2, 3] }); }

/* 2. 몇 시 30분 */
{ const why = h => `긴바늘이 6이면 30분이에요. 짧은바늘이 ${h}${bat(String(h)) ? '을' : '를'} 지났으니 ${h}시 30분이에요.`, tip = '짧은바늘이 방금 지나온 숫자를 읽어요.';
  const read = () => { const h = pick(H12), n = h % 12 + 1; return C('몇 시 몇 분일까요?', `${h}시 30분`, shuf([`${n}시 30분`, `${h}시`, `${h}시 6분`]), tip, why(h), { vis: clock(T(h, 30)), exv: clock(T(h, 30)) }) };
  const set = () => { const h = pick(H12); return K(`시계를 <b>${h}시 30분</b>으로 맞춰 주세요.`, T(h, 30), 30, '긴바늘을 6까지 돌려요. 짧은바늘은 두 숫자 가운데로 가요.', why(h)) };
  const which = () => { const h = pick(H12), t = T(h, 30); return C(`<b>${h}시 30분</b>을 골라요.`, t, shuf([md(t + 60), md(t - 60), md(t - 30), md(t + 30)]), tip, why(h), { f: cp(v => v) }) };
  const mean = () => C('30분일 때 짧은바늘은 어디에 있을까요?', '두 숫자의 가운데', ['항상 12', '항상 6', '숫자 바로 위'], '긴바늘이 반 바퀴 돌면 짧은바늘도 반 칸 움직여요.', '짧은바늘은 천천히 따라가서 두 숫자의 가운데에 있어요.', { cols: 1, exv: clock(T(3, 30)) });
  S.push({ s: '몇 시 30분', g: '1학년', d: 1, say: '산책은 2시 30분이야. 그런데 30분은 어떻게 보는 거야?', learn: [{ w: 'clock', snap: 30, t: T(2), h: '긴바늘을 반 바퀴 돌려 보세요', p: '긴바늘이 6에 오면 30분이에요. 짧은바늘은 두 숫자 가운데로 천천히 따라가요.' }], q: [read, set, mean, which, set, read], f: [1, 3, 5] }); }

/* 3. 길다 짧다 */
{ const ns = k => shuf([3, 4, 5, 6, 7, 8, 9]).slice(0, k);
  const far = () => { const a = ns(3), big = Math.random() < .5, v = big ? Math.max(...a) : Math.min(...a), cs = shuf(COLS); return C(`가장 <b>${big ? '긴' : '짧은'}</b> 기차를 골라요.`, v, a.filter(x => x !== v), '왼쪽 끝이 나란하면 오른쪽 끝을 비교해요.', `${v}칸짜리 기차가 가장 ${big ? '길어요' : '짧아요'}.`, { f: n => cars(n, cs[a.indexOf(n)]), cols: 1, exv: cars(v, COLS[2]) }) };
  const trap = () => { const a = ns(2), v = Math.max(...a), lo = Math.min(...a), cs = shuf(COLS), off = { [lo]: 12 - lo, [v]: 0 }; return C('더 <b>긴</b> 기차를 골라요. 출발한 자리가 달라요!', v, [lo], '끝만 보지 말고 칸이 몇 개인지 세어 보세요.', `${v}칸과 ${lo}칸이라 ${v}칸이 더 길어요.`, { f: n => cars(n, cs[a.indexOf(n)], off[n], 1), cols: 1, exv: cars(v, COLS[2], 0, 1) }) };
  const count = () => { const n = R(3, 11); return N('기차는 모두 몇 칸일까요?', n, '칸', '왼쪽부터 하나씩 세어 보세요.', `세어 보면 ${n}칸이에요.`, { vis: cars(n, pick(COLS)) }) };
  const ord = () => { const cs = shuf(COLS), a = ns(3); return O('<b>짧은</b> 기차부터 차례로 눌러요.', a.map((n, i) => ({ v: n, h: cars(n, cs[i]) })), '가장 짧은 것을 먼저 찾아요.', `${a.slice().sort((x, y) => x - y).join('칸, ')}칸 차례예요.`) };
  const dif = () => { const [a, b] = ns(2).sort((x, y) => y - x); return N('빨간 기차는 파란 기차보다 몇 칸 더 길까요?', a - b, '칸', '파란 기차 끝에서부터 남은 칸을 세어요.', `${a} - ${b} = ${a - b}칸이에요.`, { vis: `<div>${cars(a, COLS[0], 0, 1)}${cars(b, COLS[1], 0, 1)}</div>` }) };
  S.push({ s: '길다, 짧다', g: '1학년', d: 2, say: '긴 기차에 친구들을 많이 태우고 싶어. 어느 쪽이 더 길지?', learn: [{ v: cars(7, COLS[0], 0, 1) + cars(4, COLS[1], 0, 1), h: '한쪽 끝을 나란히 맞춰요', p: '왼쪽 끝을 맞추면 오른쪽으로 더 나간 쪽이 길어요. 자리가 다르면 칸을 세면 돼요.' }], q: [far, count, ord, dif, trap, ord], f: [2, 3, 4] }); }

/* 4. 하루 일과 */
{ const DAY = [['☀️ 일어나요', 7], ['🥣 아침을 먹어요', 8], ['🏫 학교에 가요', 9], ['🍱 점심을 먹어요', 12], ['⚽ 친구와 놀아요', 15], ['🍚 저녁을 먹어요', 18], ['🌙 잠을 자요', 21]];
  const some = k => shuf(DAY).slice(0, k).sort((a, b) => a[1] - b[1]);
  const ord = () => { const a = some(3); return O('하루에 <b>먼저</b> 하는 일부터 눌러요.', a.map(x => ({ v: x[1], h: x[0] })), '아침, 낮, 저녁 차례로 떠올려 봐요.', a.map(x => x[0].slice(x[0].indexOf(' ') + 1)).join(' → ')) };
  const ordc = () => { const h = shuf([1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11]).slice(0, 3); return O('모두 오후의 시계예요. <b>먼저</b> 오는 시각부터 눌러요.', h.map(x => ({ v: x, h: clock(T(x), { w: 92 }) })), '짧은바늘의 숫자가 작은 것부터예요.', `${h.slice().sort((a, b) => a - b).join('시, ')}시 차례예요.`) };
  const next = () => { const h = R(1, 9), k = R(1, 2); return K(`지금은 ${h}시예요. <b>${k}시간 뒤</b>로 시계를 맞춰요.`, T(h + k), 60, `짧은바늘이 숫자 ${k}칸을 가요.`, `${h}시에서 ${k}시간 뒤는 ${h + k}시예요.`, { start: T(h) }) };
  const late = () => { const [a, b] = shuf([1, 2, 3, 4, 5, 6, 7, 8, 9]).slice(0, 2), v = Math.max(a, b); return C('둘 다 오후예요. 더 <b>늦은</b> 시각은?', v, [Math.min(a, b)], '오후에는 숫자가 클수록 더 늦어요.', `${v}시가 더 늦어요.`, { f: cp(x => T(x)) }) };
  const has = () => { const [a, b] = some(2); return C(`‘${b[0].slice(b[0].indexOf(' ') + 1)}’보다 <b>먼저</b> 하는 일은?`, a[0], shuf(DAY.filter(x => x[1] > b[1]).map(x => x[0]).concat(b[0])), '하루의 차례를 떠올려 봐요.', `${a[0]}가 먼저예요.`.replace('요가 먼저', '요. 이 일이 먼저'), { cols: 1, n: 3 }) };
  S.push({ s: '하루 일과', g: '1학년', d: 3, say: '아침인지 저녁인지 몰라서 잠옷을 입고 학교에 갈 뻔했어!', learn: [{ v: '<div class="flow"><span>☀️<br>7시</span><i></i><span>🍱<br>12시</span><i></i><span>⚽<br>3시</span><i></i><span>🌙<br>9시</span></div>', h: '하루는 차례가 있어요', p: '아침에 일어나서 밤에 잠들 때까지 시곗바늘이 두 바퀴 가까이 돌아요.' }], q: [ord, next, has, late, ordc, next], f: [0, 4, 5] }); }

/* 5. 5분씩 읽기 */
{ const F = { five: 1 }, w = () => R(1, 11), tip = '긴바늘이 가리키는 숫자에 5를 곱해요.', why = (h, n) => `긴바늘이 ${n}이면 5 × ${n} = ${n * 5}분, 그래서 ${h}시 ${n * 5}분이에요.`;
  const mins = () => { const n = w(); return N(`긴바늘이 숫자 <b>${n}</b>을 가리키면 몇 분일까요?`.replace(/<b>(2|4|5|9)<\/b>을/, '<b>$1</b>를'), n * 5, '분', '숫자 한 칸은 5분이에요. 5씩 뛰어 세어요.', `5 × ${n} = ${n * 5}분이에요.`, { vis: clock(T(12, n * 5)), exv: clock(T(12, n * 5), F) }) };
  const read = help => () => { const h = pick(H12), n = w(), t = T(h, n * 5); return near(t, { c: help ? F : {}, wr: shuf([`${h}시 ${n}분`, `${h % 12 + 1}시 ${n * 5}분`, tm(t + 5), tm(t - 5)]).filter(x => x !== tm(t)), hint: tip, ex: why(h, n) }) };
  const set = () => { const h = pick(H12), n = w(); return K(`시계를 <b>${h}시 ${n * 5}분</b>으로 맞춰 주세요.`, T(h, n * 5), 5, `긴바늘을 숫자 ${n}에 놓아요.`, why(h, n)) };
  S.push({ s: '5분씩 읽기', g: '2학년', d: 4, say: '꼬리 체조는 10분마다 하는데, 분은 어떻게 읽는 거야?', learn: [{ w: 'clock', snap: 5, t: T(3), five: 1, h: '긴바늘을 숫자마다 멈춰 보세요', p: '숫자 1은 5분, 2는 10분, 3은 15분이에요. 한 칸에 5분씩 늘어나요.' }], q: [mins, read(1), set, read(), mins, set], f: [2, 3, 5] }); }

/* 6. 1분까지, 몇 분 전 */
{ const m1 = () => { let m; do m = R(1, 59); while (m % 5 === 0); return m };
  const read = () => { const h = pick(H12), m = m1(), t = T(h, m); return near(t, { wr: shuf([tm(t + 1), tm(t - 1), tm(t + 5), `${h % 12 + 1}시 ${m}분`]).filter(x => x !== tm(t)), hint: '큰 숫자까지 5씩 센 다음, 작은 눈금을 하나씩 더 세어요.', ex: `${m - m % 5}분에서 작은 눈금 ${m % 5}칸을 더 가서 ${m}분이에요.` }) };
  const set = () => { const h = pick(H12), m = m1(); return K(`시계를 <b>${h}시 ${m}분</b>으로 맞춰 주세요.`, T(h, m), 1, `${m - m % 5}분에 놓고 작은 눈금 ${m % 5}칸을 더 가요.`, `${m - m % 5}분에서 ${m % 5}분을 더 간 곳이에요.`) };
  const before = () => { const h = pick(H12), k = pick([5, 10, 15]), n = h % 12 + 1; return N(`${h}시 ${60 - k}분은 <b>${n}시 몇 분 전</b>일까요?`, k, '분 전', `${n}시까지 몇 분 남았는지 세어요.`, `60 - ${60 - k} = ${k}, 그래서 ${n}시 ${k}분 전이에요.`, { vis: clock(T(h, 60 - k)), exv: clock(T(h, 60 - k), { five: 1 }) }) };
  const same = () => { const h = pick(H12), k = pick([5, 10, 15]), t = T(h) - k; return C(`<b>${h}시 ${k}분 전</b>과 같은 시각은?`, tm(t), [`${h}시 ${60 - k}분`, `${h}시 ${k}분`, tm(t - 60)], `${h}시에서 ${k}분을 거꾸로 가요.`, `${h}시가 되려면 ${k}분이 남았으니 ${tm(t)}이에요.`, { exv: clock(t) }) };
  S.push({ s: '1분과 몇 분 전', g: '2학년', d: 5, say: '비가 4시 5분 전에 온대. 4시 5분이 아니라 5분 “전”이래!', learn: [{ w: 'clock', snap: 1, t: T(3, 50), h: '작은 눈금 한 칸이 1분이에요', p: '긴바늘을 천천히 돌려 보세요. 작은 눈금마다 1분씩 바뀌어요.' }, { w: 'clock', snap: 5, t: T(3, 50), before: 1, h: '정각까지 얼마나 남았을까요?', p: '3시 50분에서 10분만 더 가면 4시예요. 그래서 “4시 10분 전”이라고도 해요.' }], q: [read, set, before, same, read, before], f: [1, 3, 4] }); }

/* 7. 1시간=60분, 오전과 오후 */
{ const h2m = () => { const h = R(1, 3), m = R(1, 5) * 10; return N(`<b>${h}시간 ${m}분</b>은 몇 분일까요?`, h * 60 + m, '분', '1시간은 60분이에요.', `${h}시간은 ${h * 60}분, 여기에 ${m}분을 더하면 ${h * 60 + m}분이에요.`) };
  const m2h = () => { const h = R(1, 2), m = R(1, 11) * 5; return C(`<b>${h * 60 + m}분</b>은 몇 시간 몇 분일까요?`, dur(h * 60 + m), shuf([dur(h * 60 + m + 60), `${h}시간 ${(m + 10) % 60 || 25}분`, `${h}시간 ${(m + 40) % 60 || 35}분`, dur(h * 60 + m + 5)]), '60분씩 묶으면 1시간이에요.', `${h * 60 + m}분에서 ${h * 60}분은 ${h}시간, 남은 것은 ${m}분이에요.`) };
  const ampm = () => { const [w, a] = pick([['🌅 해가 뜨는 6시', '오전'], ['🥣 아침을 먹는 8시', '오전'], ['🏫 1교시가 시작하는 9시', '오전'], ['🍪 학교 끝나고 간식 먹는 3시', '오후'], ['🍚 저녁을 먹는 6시', '오후'], ['🌙 잠을 자는 9시', '오후'], ['🌇 해가 지는 6시', '오후']]); return C(`${w}는 오전일까요, 오후일까요?`, a, ['오전', '오후'], '낮 12시 전은 오전, 낮 12시가 지나면 오후예요.', `낮 12시 ${a === '오전' ? '전' : '뒤'}이니까 ${a}${a === '오전' ? '이에요' : '예요'}.`, { keep: ['오전', '오후'] }) };
  const span = () => { const a = R(8, 11), b = R(1, 5); return N(`오전 ${a}시부터 오후 ${b}시까지는 <b>몇 시간</b>일까요?`, 12 - a + b, '시간', `낮 12시에서 한 번 쉬어요. ${a}시에서 12시까지 먼저 세어요.`, `12시까지 ${12 - a}시간, 다시 ${b}시간. 모두 ${12 - a + b}시간이에요.`) };
  const turn = () => { const h = R(1, 9), k = R(2, 3); return C(`긴바늘이 <b>${k}바퀴</b> 돌면 ${h}시는 몇 시가 될까요?`, `${h + k}시`, [`${h}시 ${k}분`, `${h + 1}시`, `${h + k + 1}시`, `${h}시`], '긴바늘이 한 바퀴 돌면 1시간이에요.', `${k}바퀴는 ${k}시간이라 ${h + k}시예요.`, { vis: clock(T(h)) }) };
  S.push({ s: '60분과 오전 오후', g: '2학년', d: 6, say: '소풍은 1시간 30분이래. 그럼 모두 몇 분이야?', learn: [{ w: 'clock', snap: 5, t: T(1), h: '긴바늘을 한 바퀴 돌려 보세요', p: '긴바늘이 한 바퀴 돌면 60분, 짧은바늘은 숫자 한 칸을 가요. 그래서 1시간은 60분이에요.' }, { v: '<div class="half"><div><b>오전</b>밤 12시부터 낮 12시까지</div><div><b>오후</b>낮 12시부터 밤 12시까지</div></div>', h: '하루는 24시간이에요', p: '오전 12시간과 오후 12시간을 더하면 24시간이에요.' }], q: [h2m, turn, ampm, m2h, span, h2m], f: [3, 4, 5] }); }

/* 8. cm와 m */
{ const rail = () => { const n = R(3, 14); return L(`선로를 <b>${n}cm</b>만큼 놓아 주세요.`, n * 10, 10, 15, '선로의 왼쪽 끝은 0에 있어요. 오른쪽 끝을 움직여요.', `0에서 ${n}까지가 ${n}cm예요.`) };
  const read0 = () => { const n = R(3, 14); return N('선로는 몇 cm일까요?', n, 'cm', '오른쪽 끝이 가리키는 숫자를 읽어요.', `0에서 시작해 ${n}에서 끝나니 ${n}cm예요.`, { vis: ruler(0, n * 10, 15) }) };
  const read1 = () => { const a = R(1, 5), n = R(3, 9); return N('선로는 몇 cm일까요? 0에서 시작하지 않아요!', n, 'cm', '끝 숫자에서 시작 숫자를 빼요.', `${a + n} - ${a} = ${n}cm예요.`, { vis: ruler(a * 10, (a + n) * 10, 15) }) };
  const m2c = () => { const m = R(1, 5), c = pick([5, 8, 20, 35, 40, 62, 75, 90]); return N(`<b>${m}m ${c}cm</b>는 몇 cm일까요?`, m * 100 + c, 'cm', '1m는 100cm예요.', `${m}m는 ${m * 100}cm, 여기에 ${c}cm를 더하면 ${m * 100 + c}cm예요.`) };
  const unit = () => { const [q, a] = pick([['연필의 길이는 약 15', 'cm'], ['교실 문의 높이는 약 2', 'm'], ['숟가락의 길이는 약 18', 'cm'], ['버스의 길이는 약 11', 'm'], ['지우개의 길이는 약 5', 'cm'], ['수영장 긴 쪽의 길이는 약 25', 'm']]); return C(`${q}□. □에 알맞은 단위는?`, a, ['cm', 'm'], '손톱 너비가 약 1cm, 양팔을 벌리면 약 1m예요.', `${q}${a}가 알맞아요.`, { keep: ['cm', 'm'] }) };
  const add = () => { const a = R(1, 3), b = R(1, 3), c = R(1, 4) * 10, d = R(1, 5) * 10, s = (x, y) => `${x}m ${y}cm`; return C(`선로 ${s(a, c)}와 ${s(b, d)}를 이으면?`, s(a + b, c + d), [s(a + b, Math.abs(c - d) || 5), s(a + b + 1, c + d), s(a + b, c + d + 10 > 99 ? 5 : c + d + 10), s(a + b - 1, c + d)], 'm끼리, cm끼리 더해요.', `${a} + ${b} = ${a + b}m, ${c} + ${d} = ${c + d}cm예요.`) };
  S.push({ s: 'cm와 m', g: '2학년', d: 7, say: '선로가 끊어졌어! 딱 맞는 길이로 이어 줄래?', learn: [{ w: 'rail', snap: 10, max: 15, a: 50, h: '선로 끝을 끌어 보세요', p: '0에 한쪽 끝을 맞추고 다른 쪽 끝의 숫자를 읽어요. 100cm가 모이면 1m예요.' }], q: [read0, rail, unit, m2c, read1, add], f: [3, 4, 5] }); }

/* 9. 초 */
{ const stop = () => ({ type: 'stop', q: '마음속으로 세어 <b>5초</b>가 됐을 때 멈춰요!', target: 5, ans: 5 });
  const m2s = () => { const m = R(1, 4), s = R(1, 11) * 5; return N(`<b>${m}분 ${s}초</b>는 몇 초일까요?`, m * 60 + s, '초', '1분은 60초예요.', `${m}분은 ${m * 60}초, 여기에 ${s}초를 더하면 ${m * 60 + s}초예요.`) };
  const s2m = () => { const m = R(1, 3), s = R(1, 11) * 5, v = m * 60 + s, f = x => dur(x, '분', '초'); return C(`<b>${v}초</b>는 몇 분 몇 초일까요?`, f(v), shuf([f(v + 60), f(v + 5), `${m}분 ${(s + 40) % 60 || 35}초`, f(v + 10)]), '60초씩 묶으면 1분이에요.', `${v}초에서 ${m * 60}초는 ${m}분, 남은 것은 ${s}초예요.`) };
  const read = () => { const n = R(1, 11); return N('초록색 초바늘은 <b>몇 초</b>를 가리킬까요?', n * 5, '초', '초바늘도 숫자 한 칸이 5초예요.', `5 × ${n} = ${n * 5}초예요.`, { vis: clock(T(R(1, 12), 0), { s: n * 5 }) }) };
  const unit = () => { const [q, a] = pick([['👏 손뼉을 한 번 치는 시간은 약 1', '초'], ['🪥 양치질하는 시간은 약 3', '분'], ['🏃 50m를 달리는 시간은 약 11', '초'], ['📖 책 한 권을 읽는 시간은 약 30', '분'], ['😴 밤에 잠자는 시간은 약 9', '시간'], ['🚦 신호등이 켜져 있는 시간은 약 20', '초']]); return C(`${q}□. □에 알맞은 단위는?`, a, ['초', '분', '시간'], '1초는 손뼉 한 번, 1분은 천천히 60까지 세는 시간이에요.', `${q}${a}이 알맞아요.`.replace('초이', '초가'), { keep: ['초', '분', '시간'], cols: 3 }) };
  const cmp = () => { const v = 60 + R(1, 9) * 5, a = v + pick([-15, -10, 10, 15]), f = dur(v, '분', '초'), A = `${a}초`; return C('더 <b>긴</b> 시간을 골라요.', a > v ? A : f, [a > v ? f : A], '둘 다 초로 바꿔서 비교해요.', `${f}는 ${v}초예요. ${v}초와 ${a}초를 비교하면 ${Math.max(a, v)}초가 더 길어요.`) };
  S.push({ s: '초', g: '3학년', d: 8, say: '볼에 씨앗을 30초 동안 넣을 수 있어! 30초는 얼마나 길까?', learn: [{ w: 'sec', h: '초바늘이 움직여요', p: '초바늘이 한 바퀴 돌면 60초, 바로 1분이에요. 숫자 한 칸은 5초예요.' }], q: [stop, read, m2s, unit, s2m, cmp], f: [2, 4, 5] }); }

/* 10. 시간 더하기 */
{ const st = x => { const m = x ? pick([35, 40, 45, 50, 55]) : pick([5, 10, 15, 20]), d = x ? R(Math.ceil((65 - m) / 5), 9) * 5 : R(2, 6) * 5; return [T(R(1, 11), m), d] };
  const act = ['책을 읽었어요', '그림을 그렸어요', '숨바꼭질을 했어요', '기차를 탔어요', '블록을 쌓았어요'];
  const why = (s, d) => { const j = split(s, d); return j.length > 1 ? `${tm(s)}에서 ${j[0]}분 뒤는 ${tm(s + j[0])}, 남은 ${d - j[0]}분을 더 가면 ${tm(s + d)}이에요.` : `${mi(s)} + ${d} = ${mi(s) + d}, 그래서 ${tm(s + d)}${mi(s + d) ? '이에요' : '예요'}.` };
  const hop = x => () => { const [s, d] = st(x); return HOP(s, d, 1, `${tm(s)}에서 <b>${d}분 뒤</b>는 몇 시 몇 분일까요?`, x ? '먼저 정각까지 뛰고, 남은 만큼 더 뛰어요.' : '10분, 5분씩 뛰어 보세요.', why(s, d)) };
  const set = () => { const [s, d] = st(1); return K(`${tm(s)}에 출발해 <b>${d}분</b> 달렸어요. 도착 시각으로 맞춰요.`, s + d, 5, '긴바늘을 숫자 한 칸에 5분씩 돌려요.', why(s, d), { start: s, exv: line(s, split(s, d)) }) };
  const word = () => { const [s, d] = st(1), e = s + d; return C(`${tm(s)}부터 ${d}분 동안 ${pick(act)}. 끝난 시각은?`, tm(e), shuf([tm(e - 60), tm(e + 10), tm(e + 60), tm(e - 10)]), '60분이 넘으면 1시간이 늘어나요.', why(s, d), { exv: line(s, split(s, d)) }) };
  const add = () => { const a = R(1, 3), b = R(1, 3), m = R(4, 11) * 5, n = R(Math.ceil((65 - m) / 5), 11) * 5, x = a * 60 + m + b * 60 + n; return C(`${a}시간 ${m}분 + ${b}시간 ${n}분은?`, dur(x), [dur(x - 60), dur(x + 60), dur(x + 10), dur(x - 10)], '분끼리 더해 60분이 넘으면 1시간으로 바꿔요.', `${m} + ${n} = ${m + n}분은 ${dur(m + n)}이에요. 시간을 더하면 ${dur(x)}${x % 60 ? '이에요' : '이에요'}.`) };
  S.push({ s: '시간 더하기', g: '3학년', d: 9, say: '9시 50분에 떠나면 35분 뒤에 도착한대. 그게 몇 시야?', learn: [{ v: line(T(9, 50), [10, 25]), h: '정각에서 한 번 쉬어요', p: '9시 50분에서 10분을 뛰면 10시, 남은 25분을 더 뛰면 10시 25분이에요.' }], q: [hop(0), hop(1), set, hop(1), word, add], f: [2, 4, 5] }); }

/* 11. 시간 빼기 */
{ const st = () => { const m = pick([5, 10, 15, 20, 25]); return [T(R(2, 12), m), R(m / 5 + 1, 9) * 5] };
  const why = (e, d) => { const j = split(e, d, -1); return `${tm(e)}에서 ${j[0]}분 전은 ${tm(e - j[0])}, ${d - j[0]}분을 더 거꾸로 가면 ${tm(e - d)}이에요.` };
  const hop = () => { const [e, d] = st(); return HOP(e, d, -1, `${tm(e)}에서 <b>${d}분 전</b>은 몇 시 몇 분일까요?`, '거꾸로 정각까지 먼저 가요.', why(e, d)) };
  const took = () => { const [e, d] = st(), s = e - d; return N(`${tm(s)}에 출발해 ${tm(e)}에 도착했어요. <b>몇 분</b> 걸렸을까요?`, d, '분', '정각까지 몇 분, 정각부터 몇 분인지 더해요.', `정각까지 ${60 - mi(s)}분, 정각부터 ${mi(e)}분. 더하면 ${d}분이에요.`, { exv: line(s, split(s, d)) }) };
  const from = () => { const [e, d] = st(), s = e - d; return C(`${d}분을 달려 ${tm(e)}에 도착했어요. <b>출발한 시각</b>은?`, tm(s), shuf([tm(s + 60), tm(s + 10), tm(s - 10), tm(e + d)]), `${tm(e)}에서 ${d}분을 거꾸로 가요.`, why(e, d), { exv: line(e, split(e, d, -1), -1) }) };
  const set = () => { const [e, d] = st(); return K(`지금은 ${tm(e)}예요. 시계를 <b>${d}분 전</b>으로 돌려요.`.replace('분예요', '분이에요'), e - d, 5, '긴바늘을 왼쪽으로 돌려요. 숫자 한 칸이 5분이에요.', why(e, d), { start: md(e), exv: line(e, split(e, d, -1), -1) }) };
  const sub = () => { const b = R(1, 2), a = b + R(2, 3), m = R(1, 5) * 5, n = R(m / 5 + 1, 11) * 5, x = a * 60 + m - b * 60 - n; return C(`${a}시간 ${m}분 - ${b}시간 ${n}분은?`, dur(x), [dur(x + 60), dur(a * 60 - b * 60 + n - m), dur(x + 10), dur(x + 5)], '분끼리 못 빼면 1시간을 60분으로 바꿔요.', `1시간을 60분으로 바꾸면 ${m + 60} - ${n} = ${m + 60 - n}분. 답은 ${dur(x)}이에요.`) };
  S.push({ s: '시간 빼기', g: '3학년', d: 10, say: '5시 10분까지 가야 하는데 25분이 걸려. 언제 떠나야 할까?', learn: [{ v: line(T(5, 10), [10, 15], -1), h: '거꾸로 뛰어요', p: '5시 10분에서 10분을 거꾸로 가면 5시, 15분을 더 가면 4시 45분이에요.' }], q: [hop, took, set, hop, from, sub], f: [1, 4, 5] }); }

/* 12. mm와 km */
{ const cm = v => `${Math.floor(v / 10)}cm ${v % 10}mm`, mm = () => R(2, 8) * 10 + R(1, 9);
  const rail = () => { const v = mm(); return L(`선로를 <b>${cm(v)}</b>만큼 놓아 주세요.`, v, 1, 10, `${Math.floor(v / 10)}cm에서 작은 눈금 ${v % 10}칸을 더 가요.`, `큰 눈금 ${Math.floor(v / 10)}, 작은 눈금 ${v % 10}칸이에요.`) };
  const read = () => { const v = mm(); return C('선로의 길이는?', cm(v), shuf([cm(v + 10), cm(v + (v % 10 < 9 ? 1 : -1)), cm(v - (v % 10 > 1 ? 1 : -2)), cm(v - 10)]), '큰 숫자가 cm, 작은 눈금이 mm예요.', `${Math.floor(v / 10)}cm보다 작은 눈금 ${v % 10}칸 더 길어요.`, { vis: ruler(0, v, 10, { mm: 1 }) }) };
  const c2m = () => { const v = R(2, 15) * 10 + R(1, 9); return N(`<b>${cm(v)}</b>는 몇 mm일까요?`, v, 'mm', '1cm는 10mm예요.', `${Math.floor(v / 10)}cm는 ${v - v % 10}mm, 여기에 ${v % 10}mm를 더하면 ${v}mm예요.`) };
  const k2m = () => { const k = R(1, 6), m = pick([50, 80, 200, 350, 400, 700, 850]); return N(`<b>${k}km ${m}m</b>는 몇 m일까요?`, k * 1000 + m, 'm', '1km는 1000m예요.', `${k}km는 ${k * 1000}m, 여기에 ${m}m를 더하면 ${k * 1000 + m}m예요.`) };
  const unit = () => { const U = ['mm', 'cm', 'm', 'km'], [q, a] = pick([['쌀 한 톨의 길이는 약 5', 'mm'], ['공책의 두께는 약 4', 'mm'], ['칫솔의 길이는 약 16', 'cm'], ['기차 한 칸의 길이는 약 20', 'm'], ['서울에서 부산까지는 약 400', 'km'], ['한라산의 높이는 약 2', 'km']]); return C(`${q}□. □에 알맞은 단위는?`, a, U, 'mm는 아주 작은 것, km는 먼 길에 써요.', `${q}${a}가 알맞아요.`, { keep: U }) };
  const cmp = () => { const a = R(1, 4), m = R(1, 8) * 100, v = a * 1000 + m, w = v + pick([-90, -50, 50, 90]), A = `${a}km ${m}m`, B = `${w}m`; return C('더 <b>먼</b> 길을 골라요.', v > w ? A : B, [v > w ? B : A], '둘 다 m로 바꿔서 비교해요.', `${A}는 ${v}m예요. ${Math.max(v, w)}m가 더 멀어요.`) };
  S.push({ s: 'mm와 km', g: '3학년', d: 11, say: '빙판 다리는 아주 길고, 나사는 아주 작아. 같은 단위로 재도 될까?', learn: [{ w: 'rail', snap: 1, max: 10, a: 34, h: '작은 눈금 한 칸이 1mm예요', p: '선로 끝을 조금씩 움직여 보세요. 작은 눈금 10칸이 모이면 1cm예요.' }, { v: '<div class="units"><span><b>1cm</b>10mm</span><span><b>1m</b>100cm</span><span><b>1km</b>1000m</span></div>', h: '작은 단위가 모여요', p: '1km는 어른이 걸어서 약 15분 걸리는 길이예요.' }], q: [read, rail, c2m, unit, k2m, cmp], f: [1, 2, 4] }); }

/* 13. 시곗바늘과 각도 */
{ const A = h => { const x = h % 12 * 30; return Math.min(x, 360 - x) }, hs = [1, 2, 3, 4, 5, 7, 8, 9, 10, 11];
  const cells = h => Math.min(h, 12 - h), why = h => `숫자 ${cells(h)}칸이 벌어졌어요. 30 × ${cells(h)} = ${A(h)}°예요.`;
  const deg = () => { const h = pick(hs); return N(`${h}시일 때 두 바늘이 이루는 <b>작은 쪽 각</b>은 몇 도일까요?`, A(h), '°', '숫자 한 칸은 30°예요. 몇 칸 벌어졌는지 세어요.', why(h), { vis: clock(T(h), { arc: 1 }) }) };
  const kind = () => { const h = pick(hs), a = A(h), k = a < 90 ? '예각' : a === 90 ? '직각' : '둔각'; return C(`${h}시의 두 바늘이 이루는 작은 쪽 각은?`, k, ['예각', '직각', '둔각'], '90°보다 작으면 예각, 90°면 직각, 90°보다 크면 둔각이에요.', `${A(h)}°라서 ${k}이에요.`, { vis: clock(T(h), { arc: 1 }), keep: ['예각', '직각', '둔각'], cols: 3 }) };
  const right = () => { const n = pick([[90, [3, 9]], [60, [2, 10]], [120, [4, 8]], [30, [1, 11]]]); return K(`두 바늘의 작은 쪽 각이 <b>${n[0]}°</b>인 “몇 시”를 만들어요.`, T(n[1][0]), 60, `${n[0]}°는 숫자 ${n[0] / 30}칸이에요. 긴바늘은 12에 있어요.`, `${n[1][0]}시와 ${n[1][1]}시가 ${n[0]}°예요.`, { ok: n[1].map(h => T(h)), start: T(6) }) };
  const move = () => { const m = pick([5, 10, 15, 20, 25, 30]); return N(`긴바늘은 <b>${m}분</b> 동안 몇 도 움직일까요?`, m * 6, '°', '긴바늘은 5분에 숫자 한 칸, 30°를 가요.', `${m}분은 숫자 ${m / 5}칸이라 30 × ${m / 5} = ${m * 6}°예요.`, { vis: clock(T(12, m), { arc: 1 }) }) };
  const spin = () => C('긴바늘이 한 바퀴 돌면 몇 도일까요?', 360, [180, 90, 100], '숫자 한 칸은 30°이고 모두 12칸이에요.', '30 × 12 = 360°예요.', { f: v => v + '°' });
  S.push({ s: '시계와 각도', g: '4학년 예습', d: 12, say: '3시가 되면 두 바늘이 네모난 모서리 모양이 돼. 신기하지?', learn: [{ w: 'clock', snap: 60, t: T(3), arc: 1, h: '숫자 한 칸은 30°예요', p: '짧은바늘을 돌려 보세요. 3시는 세 칸이라 90°, 바로 직각이에요.' }], q: [deg, right, kind, spin, deg, move], f: [2, 4, 5] }); }

/* 14. 기차 시간표 */
{ const NM = ['딸기호', '구름호', '별빛호'], two = n => String(n).padStart(2, '0'), d = v => `${Math.floor(v / 60)}:${two(v % 60)}`;
  const make = () => { let t = R(9, 11) * 60 + R(0, 5) * 5; const ds = shuf([25, 35, 45, 55, 70]).slice(0, 3); return NM.map((n, i) => { t += R(3, 6) * 5; return { n, a: t, b: t + ds[i], d: ds[i] } }) };
  const tab = r => `<table class="tt"><tr><th>기차</th><th>출발</th><th>도착</th></tr>${r.map(x => `<tr><td>${x.n}</td><td>${d(x.a)}</td><td>${d(x.b)}</td></tr>`).join('')}</table>`;
  const long = () => { const r = make(), x = pick(r); return N(`<b>${x.n}</b>는 몇 분 동안 달릴까요?`, x.d, '분', '출발에서 정각까지, 정각에서 도착까지 나눠 세어요.', `${d(x.a)}부터 ${d(x.b)}까지 ${x.d}분이에요.`, { vis: tab(r), exv: line(md(x.a), split(md(x.a), x.d)) }) };
  const catchq = () => { const r = make(), i = R(0, 2), at = r[i].a - pick([5, 10]); return C(`${Math.floor(at / 60)}시 ${at % 60 ? at % 60 + '분' : ''}에 역에 왔어요. <b>가장 먼저</b> 탈 수 있는 기차는?`.replace('시 에', '시에'), r[i].n, NM, '도착한 시각보다 늦게 출발하는 기차 중 가장 빠른 것을 찾아요.', `${r[i].n}가 ${d(r[i].a)}에 출발해요.`, { vis: tab(r), keep: NM, cols: 3 }) };
  const fast = () => { const r = make(), x = r.slice().sort((a, b) => a.d - b.d)[0]; return C('<b>가장 짧은 시간</b>을 달리는 기차는?', x.n, NM, '세 기차가 달리는 시간을 하나씩 구해요.', r.map(y => `${y.n} ${y.d}분`).join(', ') + `. ${x.n}가 가장 짧아요.`, { vis: tab(r), keep: NM, cols: 3 }) };
  const p24 = () => { const h = R(1, 10), m = R(1, 11) * 5; return C(`시간표에 적힌 시각 <b>${h + 12}:${two(m)}</b>, 언제일까요?`, `오후 ${h}시 ${m}분`, [`오전 ${h}시 ${m}분`, `오후 ${h + 2 > 12 ? h - 2 : h + 2}시 ${m}분`, `오후 ${h + 1}시 ${m}분`], '13시부터는 12를 빼면 오후 몇 시인지 알 수 있어요.', `${h + 12} - 12 = ${h}, 그래서 오후 ${h}시 ${m}분이에요.`) };
  const wait = () => { const r = make(), x = pick(r), w = R(2, 5) * 5, at = x.a - w; return N(`${d(at)}에 역에 왔어요. ${eul(x.n)} 타려면 <b>몇 분</b> 기다릴까요?`, w, '분', `${d(at)}부터 ${d(x.a)}까지 세어요.`, `${d(x.a)}에 출발하니 ${w}분 기다려요.`, { vis: tab(r) }) };
  S.push({ s: '기차 시간표', g: '4학년 예습', d: 13, say: '시간표가 있는데 어떤 기차를 타야 빨리 갈 수 있을까?', learn: [{ v: tab([{ n: '딸기호', a: 590, b: 625 }, { n: '구름호', a: 610, b: 665 }]), h: '한 줄에 기차 하나예요', p: '왼쪽은 떠나는 시각, 오른쪽은 닿는 시각이에요. 딸기호는 9시 50분에 떠나 10시 25분에 닿으니 35분을 달려요.' }], q: [catchq, long, wait, p24, long, fast], f: [1, 3, 5] }); }

/* 15. 소수로 쓰는 길이 */
{ const f = (v, n) => (v / 10 ** n).toFixed(n).replace(/0+$/, '').replace(/\.$/, '');
  const mm = () => { const v = R(2, 9) * 10 + R(1, 9); return N(`<b>${f(v, 1)}cm</b>는 몇 mm일까요?`, v, 'mm', '0.1cm는 1mm예요.', `${Math.floor(v / 10)}cm와 ${v % 10}mm라서 ${v}mm예요.`, { vis: ruler(0, v, 10, { mm: 1 }) }) };
  const m = () => { const a = R(1, 4), c = pick([5, 8, 12, 25, 36, 48, 75]), v = a * 100 + c; return C(`<b>${a}m ${c}cm</b>를 m로 나타내면?`, f(v, 2) + 'm', shuf([f(a * 10 + c, 1) + 'm', a * 100 + c + 'm', c < 10 ? `${a}.${c}m` : `${a}.0${c}m`, f(v + 100, 2) + 'm']), '1cm는 0.01m예요.', `${c}cm는 0.${String(c).padStart(2, '0')}m라서 ${f(v, 2)}m예요.`) };
  const back = () => { const a = R(1, 4), c = pick([7, 15, 32, 48, 64, 81]); return N(`<b>${f(a * 100 + c, 2)}m</b>는 몇 cm일까요?`, a * 100 + c, 'cm', '1m는 100cm, 0.01m는 1cm예요.', `${a}m는 ${a * 100}cm, 나머지는 ${c}cm. 모두 ${a * 100 + c}cm예요.`) };
  const km = () => { const a = R(1, 4), c = pick([200, 250, 350, 500, 750]), v = a * 1000 + c; return C(`<b>${a}km ${c}m</b>를 km로 나타내면?`, f(v, 3) + 'km', shuf([f(a * 1000 + c / 10, 3) + 'km', v + 'km', f(v + 1000, 3) + 'km', f(v * 10, 3) + 'km']), '100m는 0.1km예요.', `${c}m는 ${f(c, 3)}km라서 ${f(v, 3)}km예요.`) };
  const rail = () => { const v = R(2, 8) * 10 + R(1, 9); return L(`선로를 <b>${f(v, 1)}cm</b>만큼 놓아 주세요.`, v, 1, 10, `${Math.floor(v / 10)}cm에서 작은 눈금 ${v % 10}칸을 더 가요.`, `0.${v % 10}cm는 작은 눈금 ${v % 10}칸이에요.`) };
  const ord = () => { const a = R(1, 3), vs = shuf([a * 100 + 5, a * 100 + 50, a * 100 + 35, a * 100 + 80]).slice(0, 3); return O('<b>짧은</b> 길이부터 차례로 눌러요.', vs.map(v => ({ v, h: `${f(v, 2)}m` })), 'cm로 바꿔서 생각해요. 0.5m는 50cm예요.', vs.slice().sort((x, y) => x - y).map(v => `${f(v, 2)}m(${v}cm)`).join(', ') + ' 차례예요.') };
  S.push({ s: '소수로 쓰는 길이', g: '4학년 예습', d: 14, say: '내 키는 1.25m래. 점 뒤에 있는 숫자는 뭐야?', learn: [{ w: 'rail', snap: 1, max: 10, a: 47, dec: 1, h: '점 뒤의 숫자를 보세요', p: '1mm는 0.1cm예요. 4cm 7mm는 4.7cm라고 써요.' }, { v: '<div class="units"><span><b>0.1cm</b>1mm</span><span><b>0.01m</b>1cm</span><span><b>0.1km</b>100m</span></div>', h: 'm와 km도 똑같아요', p: '1m 25cm는 1.25m, 1km 500m는 1.5km예요.' }], q: [mm, rail, m, back, ord, km], f: [2, 3, 5] }); }

/* 16. 시계탑 총출동: 앞에서 배운 것 가운데 여섯 가지 */
{ const from = (i, k) => () => S[i].q[k]();
  S.push({ s: '시계탑 총출동', g: '모두 모아서', d: 15, say: '마지막 톱니바퀴야! 지금까지 배운 걸 모두 모으면 시계탑이 움직여!', learn: [{ v: line(T(11, 40), [20, 15]), h: '배운 것을 떠올려요', p: '정각에서 한 번 쉬기, 단위를 같게 바꾸기, 눈금을 차근차근 읽기. 이 세 가지면 충분해요!' }], q: [from(5, 1), from(9, 4), from(11, 2), from(10, 1), from(12, 0), from(13, 5)], f: [1, 3, 5] }); }

const ZONES = [{ n: '장난감 마을', g: '1학년' }, { n: '눈꽃 숲', g: '2학년' }, { n: '과자 나라', g: '3학년' }, { n: '별빛 시계탑', g: '4학년 예습' }];
const api = { STATIONS: S, ZONES, clock, ruler, line, track, split, tm, md, hr, mi, T, dur, R, pick };
if (typeof module !== 'undefined') module.exports = api; else root.TRAIN = api;
})(typeof window !== 'undefined' ? window : globalThis);
