/* 호두 병정과 시간 기차: 화면과 놀이. 문제는 stations.js, 인형과 소리는 kit.js에 있습니다. */
const { STATIONS, ZONES, clock, ruler, line, track, tm, md, dur } = TRAIN, NST = STATIONS.length, NQ = 6;
const KEY = window.KSYNC ? KSYNC.key : 'kongdak-train-v1';
const load = k => { try { return JSON.parse(localStorage.getItem(k)) } catch (e) { return null } };
let S = Object.assign({ v: 1, days: {}, unit: {}, log: {}, cur: null, seen: 0, set: { sound: true, music: true } }, load(KEY));
const save = () => { try { localStorage.setItem(KEY, JSON.stringify(S)) } catch (e) {} window.KSYNC && KSYNC.push(S) };
/* 수학 사이트의 파트너 인형과 "앞 칸 바로 열기" 설정을 같이 씁니다. 읽기만 합니다. */
const MATH = load(window.KSYNC ? KSYNC.key.replace('kongdak-train-v1', 'kongdak-math-v1') : 'kongdak-math-v1') || {};
const app = $('#app'), zone = i => Math.floor(i / 4), done = i => !!S.days[i];
const open = i => i === 0 || done(i) || (done(i - 1) && (S.days[i - 1].fast || S.days[i - 1].done < today() || !!MATH.set?.ahead));
const next = () => { for (let i = 0; i < NST; i++) if (!done(i)) return i; return -1 };
let P = null, tT, run = 0;
function toast(h) { const t = $('#toast'); t.innerHTML = h; t.classList.add('show'); clearTimeout(tT); tT = setTimeout(() => t.classList.remove('show'), 2400) }
const all = (s, f) => app.querySelectorAll(s).forEach(f);
function show(h, z, mus) { run++; closeSheet(); document.body.dataset.z = z; app.innerHTML = h; scrollTo(0, 0); MUS.set(mus || 'plum') }
const musBtn = () => `<button class="pill mus ${MUS.on() ? '' : 'off'}" aria-label="배경음악" aria-pressed="${MUS.on()}"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M9 18V5l11-2v13"/><circle cx="6" cy="18" r="3"/><circle cx="17" cy="16" r="3"/></svg></button>`;

/* ---------- 그림 ---------- */
const nut = (m = '') => `<svg class="nut ${m}" viewBox="0 0 120 170" role="img" aria-label="호두 병정"><g stroke="${INK}" stroke-width="3.5" stroke-linejoin="round" stroke-linecap="round"><path d="M43 134v26M77 134v26" stroke="#2F2A4A" stroke-width="15"/><rect x="33" y="88" width="54" height="50" rx="10" fill="#D8344F"/><path d="M33 120h54" stroke="#2F2A4A" stroke-width="7"/><rect x="54" y="114" width="12" height="12" rx="2" fill="#FFC93C"/><path d="M47 92v22M73 92v22" stroke="#FFC93C" stroke-width="4"/><path d="M31 96q-13 13-8 31M89 96q13 13 8 31" fill="none" stroke="#D8344F" stroke-width="12"/><circle cx="23" cy="130" r="6" fill="#fff"/><circle cx="97" cy="130" r="6" fill="#fff"/><path d="M26 92h15M79 92h15" stroke="#FFC93C" stroke-width="8"/><rect x="32" y="42" width="56" height="48" rx="17" fill="#FFDDBE"/><path d="M31 46q-1-36 29-38 30 2 29 38z" fill="#23315E"/><path d="M29 46h62" stroke="#FFC93C" stroke-width="8"/><path d="M60 9q-7-8 0-9 7 1 0 9z" fill="#D8344F"/><circle cx="60" cy="27" r="7" fill="#FFC93C"/><path d="M41 73q9-9 19 0 10-9 19 0-6 7-19 3-13 4-19-3z" fill="#fff"/><rect x="50" y="78" width="20" height="9" rx="2" fill="#fff"/><path d="M57 78v9M64 78v9" stroke-width="2"/></g><circle cx="48" cy="60" r="4" fill="#2F2A4A"/><circle cx="72" cy="60" r="4" fill="#2F2A4A"/><circle cx="41" cy="69" r="5" fill="#FF8FA6" opacity=".7"/><circle cx="79" cy="69" r="5" fill="#FF8FA6" opacity=".7"/></svg>`;
const gear = (c = '#FFC93C') => `<svg viewBox="0 0 100 100" aria-hidden="true"><g fill="${c}" stroke="#8A5A00" stroke-width="3">${[0, 45, 90, 135].map(a => `<rect x="41" y="4" width="18" height="92" rx="5" transform="rotate(${a} 50 50)"/>`).join('')}<circle cx="50" cy="50" r="33"/></g><circle cx="50" cy="50" r="24" fill="${c}"/><circle cx="50" cy="50" r="12" fill="#8A5A00"/></svg>`;
const wheel = (x, y, r) => `<g class="whl"><circle cx="${x}" cy="${y}" r="${r}" fill="#FFC93C" stroke="${INK}" stroke-width="3"/><path d="M${x - r + 3} ${y}h${2 * r - 6}M${x} ${y - r + 3}v${2 * r - 6}" stroke="${INK}" stroke-width="2.5"/></g>`;
const engine = () => `<div class="eng">${nut()}<svg viewBox="0 0 112 72" aria-hidden="true"><g stroke="${INK}" stroke-width="3" stroke-linejoin="round"><path d="M2 8h42v46H2z" fill="#D8344F"/><rect x="9" y="15" width="28" height="18" rx="4" fill="#FFF3CF"/><path d="M44 24h48q12 0 12 15t-12 15H44z" fill="#2E8B6A"/><path d="M78 24V8h14v16M75 7h20" fill="#23315E"/><path d="M104 54l7 9H92z" fill="#23315E"/><circle cx="103" cy="38" r="5" fill="#FFC93C"/></g>${wheel(18, 58, 11)}${wheel(46, 60, 9)}${wheel(70, 60, 9)}</svg><i class="puff"></i><i class="puff"></i><i class="puff"></i></div>`;
const CC = ['#3E7BE0', '#E98CAE', '#F2A71B', '#8A6BE0'];
const car = (d, c) => `<div class="car">${dollSvg(d, { plain: 1 })}<svg viewBox="0 0 58 46" aria-hidden="true"><rect x="2" y="6" width="54" height="27" rx="6" fill="${c}" stroke="${INK}" stroke-width="3"/><path d="M3 15h52" stroke="#fff" stroke-width="3" opacity=".7"/>${wheel(15, 36, 8)}${wheel(43, 36, 8)}</svg></div>`;
const train = (cls = '') => { const g = Object.keys(S.days).map(Number).filter(i => STATIONS[i]).sort((a, b) => b - a).slice(0, 3).map(i => STATIONS[i].d); return `<div class="train ${cls}">${engine()}${[MATH.partner ?? 0, ...g].slice(0, innerWidth < 400 ? 2 : 3).map((d, i) => car(d, CC[i])).join('')}</div>` };
const tower = go => `<svg class="tower ${go ? 'go' : ''}" viewBox="0 0 120 210" role="img" aria-label="${go ? '움직이는 시계탑' : '멈춘 시계탑'}"><g stroke="${INK}" stroke-width="3.5" stroke-linejoin="round"><path d="M22 100h76v108H22z" fill="#F4E3C6"/><path d="M12 24h96v80H12z" fill="#FFF3DC"/><path d="M4 26L60-20l56 46z" fill="#D8344F"/><path d="M46 208v-40q14-18 28 0v40z" fill="#8A5A36"/><circle cx="60" cy="62" r="33" fill="#fff"/></g>${[0, 3, 6, 9].map(i => `<path d="M60 33v7" stroke="${INK}" stroke-width="4" transform="rotate(${i * 30} 60 62)"/>`).join('')}<path class="hand h" d="M60 62V44" stroke="#3E7BE0" stroke-width="6" stroke-linecap="round"/><path class="hand m" d="M60 62V37" stroke="#F0476A" stroke-width="4" stroke-linecap="round"/><circle cx="60" cy="62" r="4" fill="${INK}"/></svg>`;
$('.snow').innerHTML = RM ? '' : Array.from({ length: 16 }, () => { const s = R(4, 9); return `<i style="left:${R(0, 100)}%;width:${s}px;height:${s}px;animation-duration:${R(9, 18)}s;animation-delay:-${R(0, 18)}s"></i>` }).join('');
/* 기적 소리 */
function whistle() { if (!S.set.sound) return; try { ac(); const t = AC.currentTime; [[0, .22], [.3, .6]].forEach(([d, l]) => [660, 830].forEach(f => { const o = AC.createOscillator(), g = AC.createGain(); o.type = 'triangle'; o.frequency.value = f; g.gain.setValueAtTime(.0001, t + d); g.gain.linearRampToValueAtTime(.09, t + d + .05); g.gain.exponentialRampToValueAtTime(.0001, t + d + l); o.connect(g).connect(AC.destination); o.start(t + d); o.stop(t + d + l + .05) })) } catch (e) {} }

/* ---------- 첫 화면 ---------- */
function home() {
  P = null; const n = next(), got = Object.keys(S.days).length, z = n < 0 ? 3 : zone(n), today1 = Object.values(S.days).some(d => d.done === today()), can = n >= 0 && open(n), res = S.cur && S.cur.i === n && S.cur.k > 0;
  const lead = n < 0 ? '시계탑이 다시 움직여! 가고 싶은 역에 또 놀러 가자.' : can ? `${STATIONS[n].s} 역에서 톱니바퀴가 반짝이고 있어!` : `오늘은 여기까지! ${n + 1}번 역은 내일 문을 열어.`;
  show(`<div class="top"><a class="pill" href="../">수학으로 가기</a>${musBtn()}</div><h1>호두 병정과 시간 기차</h1>
  <section class="scene"><div class="gears">${gear()}<span>${got} / ${NST}</span></div>${tower(n < 0)}<div class="hill"></div>${train()}</section>
  <p class="lead">${lead}</p>${can ? `<button class="cta" id="go">${n + 1}번 역 ${res ? '이어서 하기' : '출발!'}<small>${STATIONS[n].s}, 약 6분</small></button>` : ''}
  ${ZONES.map((Z, k) => `<section class="zone" data-z="${k}"><h2>${Z.n}<span>${Z.g}</span></h2>${STATIONS.slice(k * 4, k * 4 + 4).map((s, j) => { const i = k * 4 + j, d = S.days[i], o = open(i); return `<button class="stop ${d ? '' : o ? 'now' : 'lock'}" data-i="${i}"><span class="no">${i + 1}</span><span><b>${s.s}</b><small>${d ? (d.fast ? '빠른 승차권으로 통과' : '★'.repeat(d.st) + '☆'.repeat(3 - d.st)) : o ? '지금 갈 수 있어요' : done(i - 1) ? '내일 열려요' : '아직 닫혀 있어요'}</small></span>${dollSvg(s.d, { plain: 1 })}</button>` }).join('')}</section>`).join('')}
  <button class="cta two" id="st">처음 이야기 다시 보기</button>`, z);
  if ($('#go')) $('#go').onclick = () => res ? resume() : arrive(n); $('#st').onclick = () => story();
  all('.stop', b => b.onclick = () => { const i = +b.dataset.i; if (open(i)) return arrive(i); snd('so'); toast(done(i - 1) ? '이 역은 내일 열려요. 오늘 정말 잘했어요!' : '앞 역에서 톱니바퀴를 먼저 찾아 줘!') });
}

/* ---------- 이야기 ---------- */
function story() {
  const p = MATH.partner ?? 0, SC = [
    [0, `<div class="x">${tower(false)}</div>`, '모두 잠든 밤 열두 시. 장난감 마을의 시계탑이 “땡!” 하고 멈춰 버렸어요.'],
    [1, `<div class="nutb hop">${nut()}</div>${dollSvg(p)}`, '그 순간, 잠자던 인형들이 깨어났어요! “나는 <b>호두 병정</b>! 시계탑을 지키는 병정이야.”'],
    [2, `<div class="x wig">${dollSvg(15, { head: 'crown' })}</div><div class="x wig" style="width:84px;height:120px">${gear()}</div>`, '“큰일이야! <b>생쥐 대왕</b>이 톱니바퀴 16개를 노란 치즈인 줄 알고 가져가다가, 길에 다 흘렸대!”'],
    [3, `<div style="position:absolute;inset:0 -16px 0">${train()}</div>`, '“수영이 기관사, 나랑 <b>시간 기차</b>를 타자! 시계를 맞추고 선로를 놓으면 톱니바퀴를 찾을 수 있어.”']];
  let k = 0; const go = () => { const [z, pic, t] = SC[k]; show(`<div class="top"><span></span><button class="pill" id="sk">건너뛰기</button></div><div class="mid"><div class="pic">${pic}</div><p class="say">${t}</p><button class="cta" id="nx">${k < 3 ? '다음' : '기차 타기!'}</button></div>`, z, 'story'); if (k === 0) snd('grab'); if (k === 1) snd('boing'); if (k === 3) whistle(); $('#nx').onclick = () => ++k < 4 ? go() : fin(); $('#sk').onclick = fin };
  const fin = () => { S.seen = 1; save(); home() }; go();
}

/* ---------- 역 도착과 배우기 ---------- */
function arrive(i) {
  const s = STATIONS[i], first = !done(i); whistle();
  show(`<div class="top"><button class="pill" id="bk">돌아가기</button>${musBtn()}</div><div class="mid"><h1 class="c">${i + 1}번 역<br>${s.s}</h1><div class="pic"><div class="nutb">${nut()}</div><div class="hop">${dollSvg(s.d)}</div></div><p class="say">“${s.say}”</p><button class="cta" id="ln">${first ? '배우고 도와주기' : '다시 놀러 가기'}<small>놀이 6개</small></button>${first && i < NST - 1 ? '<button class="cta two" id="ft">빠른 승차권<small>이미 알면 3문제만 바로 맞혀요</small></button>' : ''}</div>`, zone(i));
  $('#bk').onclick = home; $('#ln').onclick = () => learn(i); if ($('#ft')) $('#ft').onclick = () => begin(i, true);
}
function learn(i) {
  const s = STATIONS[i]; let k = 0; P = null;
  const go = () => {
    const L = s.learn[k]; show(`<div class="top"><button class="pill" id="bk">그만하기</button>${musBtn()}</div><section class="card"><h2>${L.h}</h2><div id="w">${L.v ? `<div class="vis">${L.v.startsWith('<svg') ? `<div>${L.v}</div>` : L.v}</div>` : ''}</div><p style="margin-top:10px">${L.p}</p></section><button class="cta" id="nx">${k < s.learn.length - 1 ? '다음' : '놀이 시작!'}</button>`, zone(i), 'play');
    $('#bk').onclick = home; $('#nx').onclick = () => ++k < s.learn.length ? go() : begin(i);
    if (L.w === 'clock') clockW($('#w'), { t: L.t, snap: L.snap, o: { five: L.five, arc: L.arc }, live: t => L.arc ? `${tm(t)}, ${Math.min(t / 2, 360 - t / 2)}°` : L.before ? (t % 60 ? `${tm(t)}, ${tm(t - t % 60 + 60)} ${60 - t % 60}분 전` : tm(t)) : tm(t) });
    if (L.w === 'rail') railW($('#w'), { a: L.a, snap: L.snap, max: L.max, live: v => L.snap === 10 ? v / 10 + 'cm' : L.dec ? `${Math.floor(v / 10)}cm ${v % 10}mm = ${(v / 10).toFixed(1)}cm` : `${Math.floor(v / 10)}cm ${v % 10}mm` });
    if (L.w === 'sec') { const me = run; let n = 0; const f = () => { if (run !== me) return; $('#w').innerHTML = `<div class="vis">${clock(0, { s: n % 60 })}</div><div class="read">${n < 60 ? n + '초' : dur(n, '분', '초')}</div>`; n = n >= 75 ? 0 : n + 1; setTimeout(f, 1000) }; f() }
  }; go();
}

/* ---------- 놀이 진행 ---------- */
function begin(i, fast = false) { P = { i, fast, k: 0, res: [], first: 0, prac: done(i) }; keep(); ask() }
function resume() { const c = S.cur; P = { i: c.i, fast: false, k: c.k, res: c.res, first: c.first, prac: false }; ask() }
const keep = () => { if (!P.fast && !P.prac) { S.cur = { i: P.i, k: P.k, res: P.res, first: P.first }; save() } };
const total = () => P.fast ? 3 : NQ;
function ask() {
  const s = STATIONS[P.i], p = P.p = s.q[P.fast ? s.f[P.k] : P.k](); P.tries = 0; P.busy = false; P.qt = Date.now();
  show(`<div class="top"><button class="pill" id="bk">그만하기</button><div class="dots" role="img" aria-label="${total()}개 중 ${P.k + 1}번째">${Array.from({ length: total() }, (_, j) => `<i class="${j < P.k ? P.res[j] === 2 ? 'ok' : 'so' : j === P.k ? 'cur' : ''}"></i>`).join('')}</div>${musBtn()}</div><section class="card"><p class="q">${p.q}</p>${p.vis ? `<div class="vis">${p.vis}</div>` : ''}<div id="w"></div></section><div id="a"></div>`, zone(P.i), 'play');
  $('#bk').onclick = home; W[p.type](p, $('#w'), $('#a'));
}
function log(r) { const t = today(), sec = Math.min(90, Math.round((Date.now() - P.qt) / 1000)), u = S.unit[P.i] || (S.unit[P.i] = { n: 0, first: 0, ok: 0, sec: 0, days: [] }), L = S.log[t] || (S.log[t] = { n: 0, first: 0, sec: 0 }); u.n++; L.n++; u.sec += sec; L.sec += sec; if (r === 2) { u.first++; L.first++ } if (r) u.ok++; if (!u.days.includes(t)) u.days.push(t) }
const YAY = ['딩동댕!', '정답이야!', '척척 기관사!', '바로 그거야!', '칙칙폭폭, 통과!'];
function win(el) {
  const r = P.tries ? 1 : 2; P.busy = true; P.res.push(r); if (r === 2) P.first++; if (P.p.type !== 'stop') log(r); snd('ok'); const b = (el || $('.card')).getBoundingClientRect(); burst(b.left + b.width / 2, b.top + Math.min(b.height / 2, 200), 46, { v: 8 });
  const me = run; sheet('', `<div class="row">${nut('hop')}<div><h3>${r === 2 ? pick(YAY) : '다시 해서 해냈어!'}</h3><p>${r === 2 && P.k ? '톱니바퀴에 가까워지고 있어.' : '아주 좋아!'}</p></div></div>`); setTimeout(() => { if (run === me) step() }, RM ? 700 : 1300);
}
function lose(msg) {
  P.tries++; snd('so'); const p = P.p, el = $('.card'); el.classList.remove('shake'); void el.offsetWidth; el.classList.add('shake');
  if (P.fast) { log(0); P.busy = true; const i = P.i; return sheet('so', `<div class="row">${nut()}<div><h3>괜찮아, 같이 배우자!</h3><p>${p.ex || p.hint}</p></div></div>${p.exv ? `<div class="vis">${p.exv}</div>` : ''}<button class="cta" id="ok">배우러 가기</button>`, () => learn(i)) }
  if (P.tries < 2) return sheet('so', `<div class="row">${nut()}<div><h3>${msg || '한 번 더 해 볼까?'}</h3><p>${p.hint}</p></div></div><button class="cta" id="ok">다시 해 보기</button>`, closeSheet);
  P.busy = true; P.res.push(0); log(0); const v = p.exv || (p.type === 'clock' ? clock(p.ans) : p.type === 'rail' ? ruler(0, p.ans, p.max, { mm: p.snap === 1 }) : ''); sheet('ex', `<div class="row">${nut()}<div><h3>이렇게 풀어요</h3><p>${p.ex}</p></div></div>${v ? `<div class="vis"><div>${v}</div></div>` : ''}<button class="cta" id="ok">알겠어!</button>`, step);
}
function step() { P.k++; if (P.k < total()) { keep(); ask() } else finish() }
function sheet(c, h, cb) { const s = $('#sheet'); s.className = 'sheet ' + c; s.firstElementChild.innerHTML = h; void s.offsetWidth; s.classList.add('show'); const b = $('#ok'); if (b) { b.onclick = cb; b.focus({ preventScroll: true }) } }
function closeSheet() { $('#sheet').classList.remove('show') }

/* ---------- 놀이 종류 ---------- */
const W = {
  choice(p, w, a) {
    a.innerHTML = `<div class="chs" style="--c:${p.cols || 2}">${p.ch.map((c, j) => `<button data-j="${j}">${c.h}</button>`).join('')}</div>`;
    a.querySelectorAll('button').forEach(b => b.onclick = () => { if (P.busy || b.classList.contains('no')) return; if (p.ch[b.dataset.j].v === p.ans) { b.classList.add('yes'); win(b) } else { b.classList.add('no'); lose() } });
  },
  num(p, w, a) {
    let v = ''; const dr = () => w.innerHTML = `<div class="ans" aria-live="polite">${v || '?'}<small>${p.unit}</small></div>`; dr();
    a.innerHTML = `<div class="pad">${[1, 2, 3, 4, 5, 6, 7, 8, 9].map(n => `<button data-n="${n}">${n}</button>`).join('')}<button class="del" data-n="d">지우기</button><button data-n="0">0</button><button class="go" data-n="g">확인</button></div>`;
    const key = k => { if (P.busy || $('#sheet').classList.contains('show')) return; if (k === 'd') v = v.slice(0, -1); else if (k === 'g') { if (!v) return; if (+v === p.ans) win($('.ans')); else { lose(); v = '' } } else if (v.length < 5) v += k; if (!P.busy) dr() };
    a.querySelectorAll('button').forEach(b => b.onclick = () => key(b.dataset.n)); const me = run; const kd = e => { if (run !== me) return removeEventListener('keydown', kd); if (/^\d$/.test(e.key)) key(e.key); else if (e.key === 'Backspace') key('d') }; addEventListener('keydown', kd);
  },
  clock(p, w, a) {
    const c = clockW(w, { t: p.start, snap: p.snap, o: {} }); a.innerHTML = '<button class="cta" id="ck">다 맞췄어!</button>';
    $('#ck').onclick = () => { if (P.busy) return; const t = c(); (p.ok || [p.ans]).includes(t) ? win(w) : lose(`지금은 ${tm(t)}${/시$/.test(tm(t)) ? '야' : '이야'}.`) };
  },
  rail(p, w, a) {
    const c = railW(w, { a: p.snap === 1 ? 10 : 20, snap: p.snap, max: p.max }); a.innerHTML = '<button class="cta" id="ck">선로 놓기!</button>';
    $('#ck').onclick = () => { if (P.busy) return; const v = c(); v === p.ans ? win(w) : lose(v > p.ans ? '조금 길어요.' : '조금 짧아요.') };
  },
  order(p, w, a) {
    const want = p.items.map(x => x.v).sort((x, y) => x - y); let k = 0; const clk = p.items[0].h.includes('class="clk"');
    a.innerHTML = `<div class="chs" style="--c:${clk ? 3 : 1}">${p.items.map((c, j) => `<button data-j="${j}">${c.h}</button>`).join('')}</div>`;
    a.querySelectorAll('button').forEach(b => b.onclick = () => { if (P.busy || b.classList.contains('yes')) return; if (p.items[b.dataset.j].v === want[k]) { k++; b.classList.add('yes'); b.insertAdjacentHTML('beforeend', `<u>${k}</u>`); if (k === want.length) win(a); else snd('pop') } else { lose(); if (P.busy) return } });
  },
  hop(p, w, a) {
    let js = []; const sum = () => js.reduce((x, y) => x + y, 0);
    const dr = () => { const at = p.start + p.dir * sum(), m = md(at) % 60, to = p.dir > 0 ? 60 - m : m || 60, left = p.d - sum();
      w.innerHTML = `<div class="vis">${line(p.start, js, p.dir, { span: p.d + 15 })}</div><p class="read" style="font-size:21px">${left ? `${sum()}분 뛰었어요. <span style="color:var(--mut)">${left}분 남았어요</span>` : `${p.d}분을 다 뛰었어요!`}</p>${left ? `<div class="steps">${[[to, '정각까지'], [10, '10분'], [5, '5분']].map(([n, t]) => `<button data-n="${n}">${t}${t === '정각까지' ? '' : ' 뛰기'}</button>`).join('')}<button data-n="u">되돌리기</button></div>` : ''}`;
      w.querySelectorAll('.steps button').forEach(b => b.onclick = () => { const n = b.dataset.n; if (n === 'u') js.pop(); else if (sum() + +n > p.d) { snd('so'); return toast(`${n}분은 너무 멀어요. ${left}분만 더 가요.`) } else { js.push(+n); snd('boing') } dr() });
      a.innerHTML = ''; if (!left) { whistle(); W.choice(p, w, a) } }; dr();
  },
  stop(p, w, a) {
    let t0 = 0, n = 0; const dr = () => { w.innerHTML = `<button class="big" id="bg">${t0 ? '멈춰!' : '시작!'}</button><p class="read">${t0 ? '하나, 둘, 셋…' : '시작을 누르고 속으로 세어요'}</p>`; $('#bg').onclick = tap; $('#bg').focus({ preventScroll: true }) };
    const tap = () => { if (P.busy) return; if (!t0) { t0 = performance.now(); snd('tick'); return dr() } const s = (performance.now() - t0) / 1000; if (s < .4) return; t0 = 0; n++; const e = s - p.target, x = s.toFixed(1);
      if (Math.abs(e) <= 1 || n > 2) { w.innerHTML = `<p class="read" style="font-size:34px;margin:30px 0">${x}초!</p>`; win(w) } else { snd('pop'); dr(); $('.read').textContent = `${x}초였어요. 조금 더 ${e > 0 ? '빨리' : '천천히'} 멈춰 봐요!` } }; dr();
  }
};
/* 끌어서 돌리는 시계. 짧은바늘 쪽을 잡으면 시간이, 바깥쪽을 잡으면 분이 움직입니다. */
function clockW(w, { t, snap, o, live }) {
  w.innerHTML = `<div class="cw"></div>${live ? '<div class="read" aria-live="polite"></div>' : ''}<div class="steps ${snap === 60 ? 's2' : ''}">${(snap === 60 ? [-60, 60] : [-60, -snap, snap, 60]).map(n => `<button data-n="${n}">${n > 0 ? '+' : '−'}${Math.abs(n) === 60 ? '1시간' : Math.abs(n) + '분'}</button>`).join('')}</div>`;
  const box = w.querySelector('.cw'), sn = v => md(Math.round(v / snap) * snap); let raw = t, lastS = sn(t);
  const dr = v => { box.innerHTML = clock(md(v), { ...o, w: 250 }); box.firstChild.classList.add('drag'); if (live) w.querySelector('.read').textContent = live(sn(v)); if (sn(v) !== lastS) { lastS = sn(v); snd('tick') } };
  let la = null, big = 1; const at = e => { const b = box.getBoundingClientRect(), s = box.firstChild.getBoundingClientRect(), x = e.clientX - s.left - s.width / 2, y = e.clientY - s.top - s.height / 2; return { a: Math.atan2(x, -y) * 180 / Math.PI, r: Math.hypot(x, y) / (s.width / 2) } };
  box.style.touchAction = 'none';
  box.onpointerdown = e => { if (P && P.busy) return; const q = at(e); if (q.r > 1.1) return; try { box.setPointerCapture(e.pointerId) } catch (x) {} la = q.a; big = snap !== 60 && q.r > .5; e.preventDefault() };
  box.onpointermove = e => { if (la === null) return; const q = at(e); let d = q.a - la; if (d > 180) d -= 360; if (d < -180) d += 360; la = q.a; raw += big ? d / 6 : d * 2; dr(raw) };
  box.onpointerup = box.onpointercancel = () => { if (la === null) return; la = null; raw = sn(raw); dr(raw) };
  w.querySelectorAll('.steps button').forEach(b => b.onclick = () => { if (P && P.busy) return; raw = sn(raw + +b.dataset.n); dr(raw) }); dr(raw); return () => sn(raw);
}
/* 끌어서 늘이는 선로 */
function railW(w, { a, snap, max, live }) {
  w.innerHTML = `<div class="cw"></div>${live ? '<div class="read" aria-live="polite"></div>' : ''}<div class="steps ${snap === 1 ? '' : 's2'}">${(snap === 1 ? [-10, -1, 1, 10] : [-10, 10]).map(n => `<button data-n="${n}">${n > 0 ? '+' : '−'}${Math.abs(n) === 10 ? '1cm' : '1mm'}</button>`).join('')}</div>`;
  const box = w.querySelector('.cw'); let v = a, on = false; box.style.touchAction = 'none';
  const dr = n => { n = Math.max(snap, Math.min(max * 10, Math.round(n / snap) * snap)); if (n !== v) snd('tick'); v = n; const x = 14 + v * 320 / (max * 10); box.innerHTML = ruler(0, v, max, { mm: snap === 1 }).replace('</svg>', `<path d="M${x} 6V54" stroke="#F0476A" stroke-width="3"/><circle cx="${x}" cy="8" r="8" fill="#F0476A" stroke="#fff" stroke-width="2"/></svg>`); box.firstChild.classList.add('drag'); if (live) w.querySelector('.read').textContent = live(v) };
  const mv = e => { const s = box.firstChild.getBoundingClientRect(); dr(((e.clientX - s.left) / s.width * 348 - 14) * max * 10 / 320) };
  box.onpointerdown = e => { if (P && P.busy) return; on = true; try { box.setPointerCapture(e.pointerId) } catch (x) {} mv(e); e.preventDefault() }; box.onpointermove = e => { if (on) mv(e) }; box.onpointerup = box.onpointercancel = () => { on = false };
  w.querySelectorAll('.steps button').forEach(b => b.onclick = () => { if (P && P.busy) return; dr(v + +b.dataset.n) }); dr(v); return () => v;
}

/* ---------- 역 마치기 ---------- */
function finish() {
  const { i, fast, first, prac } = P, s = STATIONS[i], st = fast ? 3 : first >= 6 ? 3 : first >= 4 ? 2 : 1;
  if (prac) S.days[i].st = Math.max(S.days[i].st, st); else { S.days[i] = { done: today(), st, ...(fast ? { fast: 1 } : {}) }; S.cur = null } save(); P = null;
  if (i === NST - 1 && !prac) return finale(); const got = Object.keys(S.days).length;
  show(`<div class="mid c"><div class="gearin">${gear()}</div><h1>${prac ? '또 한 번 해냈어요!' : `${got}번째 톱니바퀴!`}</h1>${fast ? '' : `<div class="stars" aria-label="별 ${st}개">${[0, 1, 2].map(j => `<span class="${j < st ? 'on' : ''}" style="animation-delay:${.5 + j * .25}s">★</span>`).join('')}</div>`}<div class="scene" style="height:150px"><div class="hill"></div>${train()}</div><p class="say" style="margin-top:0">“고마워! 나도 시간 기차에 탈래.” ${DOLLS[s.d].n}${josa(DOLLS[s.d].n, '이', '가')} 함께 가요.</p><button class="cta" id="nx">${fast ? '다음 역으로!' : '칙칙폭폭, 출발!'}</button></div>`, zone(i));
  snd('fan'); fireworks(5); balloons(7); $('#nx').onclick = e => { e.target.disabled = true; whistle(); $('.train').classList.add('out'); const me = run; setTimeout(() => { if (run === me) home() }, RM ? 100 : 1500) };
}
function finale() {
  show(`<div class="mid c"><h1>시계탑이 다시 움직여요!</h1><div class="pic" style="height:250px;margin-top:16px"><div class="x">${tower(true)}</div><div class="nutb hop">${nut()}</div></div><p class="say">톱니바퀴 16개가 모두 제자리로 돌아왔어요. 생쥐 대왕도 사과했어요. “치즈인 줄 알았어, 미안해!” 호두 병정이 말해요. “<b>수영이 기관사</b> 덕분에 장난감 마을에 아침이 왔어!”</p><button class="cta" id="nx">마을로 돌아가기</button></div>`, 3);
  document.querySelector('.tower').style.cssText = 'position:static;width:130px'; snd('fan'); fireworks(12); balloons(12); const me = run; setTimeout(() => run === me && fireworks(8), 2500); $('#nx').onclick = home;
}

addEventListener('visibilitychange', () => { if (document.hidden) save() }); addEventListener('pagehide', save);
if ('serviceWorker' in navigator && location.protocol === 'https:') navigator.serviceWorker.register('../sw.js').catch(() => {});
if (window.KSYNC) KSYNC.push(S);
S.seen ? home() : story();
