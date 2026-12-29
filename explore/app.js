/* 사회·과학이 같이 쓰는 화면과 놀이. 내용은 social.js, science.js에 있습니다. */
const C = window.KSYNC_APP, SC = C === 'sc', NAME = SC ? 'science' : 'social', NQ = 6;
const WORLD = SC ? { t: '로봇 실험실', got: '배터리', say: '칸을 하나 끝내면 로봇 배터리가 찰칵! 충전돼요.' } : { t: '마을 탐험대', got: '지도 조각', say: '칸을 하나 끝내면 마을 지도 조각을 되찾아요.' };
/* 글로 쓴 내용을 읽어 들입니다. */
const em = s => { const m = /^(\S+) (.+)$/.exec(s = s.trim()); return m && /\p{Extended_Pictographic}|\u20e3/u.test(m[1]) ? { e: m[1], t: m[2] } : { e: '', t: s } };
const LES = []; {
  let L, g; for (const row of window.COURSE_TEXT.trim().split('\n')) {
    const k = row[0], a = row.slice(2).split('|').map(x => x.trim()); if (!row.trim()) continue;
    if (k === '=') { L = { s: a[0], g: +a[1], u: a[2], e: a[3], hook: a[4], cards: [], q: [] }; LES.push(L); continue }
    if (k === 'L') { L.cards.push({ ...em(a[0]), p: a[1] }); continue }
    if (k === 'V') { L.sl = { h: a[0], v: [] }; continue } if (k === 'v') { L.sl.v.push({ ...em(a[0]), p: a[1] }); continue }
    if (k === 'a' || k === 'b') { g[k] = a[0].split(/, (?=\S+ )/).map(em); continue }
    g = { t: k, q: a[0] }; if (k === 'S') { g.bin = [a[1], a[2]]; g.ex = a[3] } if (k === 'F') g.ex = a[1]; if (k === 'O') g.o = a.slice(1).map(em); if (k === 'P') g.p = a.slice(1).map(x => { const [l, r] = x.split('='); return { l: em(l), r } });
    if (k === 'C') { g.ch = a.slice(1, -1).map(em); g.ex = a.at(-1) } if (k === 'X') { g.a = a[1]; g.ex = a[2] } L.q.push(g);
  }
}
const N = LES.length, ZONES = [['맛보기', '1~2학년', 0, 2], ['다시 보기', '3학년', 2, 8], ['미리 보기 1', '4학년 1학기', 8, LES.findIndex(l => l.u.startsWith('4-2'))], ['미리 보기 2', '4학년 2학기', LES.findIndex(l => l.u.startsWith('4-2')), N]];
const BASE = `kongdak-${NAME}-v1`, KEY = window.KSYNC ? KSYNC.key : BASE;
const load = k => { try { return JSON.parse(localStorage.getItem(k)) } catch (e) { return null } };
let S = Object.assign({ v: 1, days: {}, unit: {}, log: {}, cur: null, fr: [], peek: '', set: { sound: true, music: true } }, load(KEY));
const save = () => { try { localStorage.setItem(KEY, JSON.stringify(S)) } catch (e) {} window.KSYNC && KSYNC.push(S) };
const MATH = load(KEY.replace(BASE, 'kongdak-math-v1')) || {}, app = $('#app'), me0 = MATH.partner ?? 0;
const done = i => !!S.days[i], open = i => i === 0 || done(i) || (done(i - 1) && (S.days[i - 1].fast || S.days[i - 1].done < today() || !!MATH.set?.ahead));
const next = () => { for (let i = 0; i < N; i++) if (!done(i)) return i; return -1 }, got = () => Object.keys(S.days).length;
const EM = x => x.e ? `<span class="em">${x.e}</span>` : '', IT = x => `${EM(x)}<span>${x.t}</span>`;
const guide = (sad) => SC ? `<div class="rob">${ART.robot(Math.min(4, Math.floor(got() / N * 4 + .35)), sad)}</div>` : dollSvg(me0);
let P = null, run = 0, tT, idle, naps = 0;
function toast(h) { const t = $('#toast'); t.innerHTML = h; t.classList.add('show'); clearTimeout(tT); tT = setTimeout(() => t.classList.remove('show'), 2600) }
function show(h, mus) { run++; closeSheet(); hush(); app.innerHTML = h; scrollTo(0, 0); MUS.set(mus || 'home'); nap() }
const musBtn = () => `<button class="pill mus ${MUS.on() ? '' : 'off'}" aria-label="배경음악" aria-pressed="${MUS.on()}">${ART.ico('<path d="M9 18V5l11-2v13"/><circle cx="6" cy="18" r="3"/><circle cx="17" cy="16" r="3"/>')}</button>`;
/* 읽어 주기 */
const TTS = 'speechSynthesis' in window, hush = () => { if (TTS) speechSynthesis.cancel() };
const ear = () => TTS ? `<button class="pill" id="ear" aria-label="읽어 줘">${ART.ico('<path d="M4 10v4h4l5 4V6L8 10zM16.5 9a4 4 0 0 1 0 6M19 6.500a8 8 0 0 1 0 11"/>')}</button>`.replace('6.500', '6.5') : '<span style="width:46px"></span>';
function read(t) { if (!TTS) return; hush(); const u = new SpeechSynthesisUtterance(t); u.lang = 'ko-KR'; u.rate = .95; const v = speechSynthesis.getVoices().find(v => v.lang.replace('_', '-').startsWith('ko')); if (v) u.voice = v; speechSynthesis.speak(u) }
/* 딴짓 방지: 25초 동안 손이 멈추면 살짝 불러 줍니다. 세 번까지만 해서 재촉이 되지 않게 합니다. */
function nap() { clearTimeout(idle); if (!P || P.busy || naps > 2) return; idle = setTimeout(() => { if (!P || document.hidden) return; naps++; snd('boing'); toast(pick(['나 여기 있어! 화면을 톡 눌러 줘.', `${NQ - P.k}개만 더 하면 보물 상자가 열려!`, '어려우면 소리 단추를 눌러 봐. 읽어 줄게!'])); const c = $('.q,.it'); if (c) { c.classList.remove('hop'); void c.offsetWidth; c.classList.add('hop') } nap() }, 25000) }
addEventListener('pointerdown', () => { if (P) nap() });

/* ---------- 첫 화면 ---------- */
function home() {
  P = null; const n = next(), can = n >= 0 && open(n), res = S.cur && S.cur.i === n && S.cur.k > 0, L = LES[Math.max(0, n)];
  const say = n < 0 ? (SC ? '배터리가 가득! 네 덕분에 다시 태어났어!' : '지도를 다 찾았어! 최고의 탐험가야!') : can ? L.hook : '오늘 할 일은 끝! 다음 칸은 내일 열려.';
  show(`${ART.nav(C)}<div class="top"><h1>${WORLD.t}</h1>${musBtn()}</div>
  <section class="hero"><div class="hill"></div>${SC ? `<div class="rob">${ART.robot(Math.min(4, Math.floor(got() / N * 4 + .35)), !got())}</div>` : ART.balloon() + dollSvg(me0, { plain: 1 })}<div class="bub">${say}</div><span class="cnt">${WORLD.got} ${got()} / ${N}</span>${S.peek !== today() ? `<button class="peek" id="pk" aria-label="누가 숨어 있어요">${friend()[0]}</button>` : ''}</section>
  ${can ? `<button class="cta" id="go">${res ? '이어서 하기' : `${L.s} 출발!`}<small>${res ? `${L.s}, ${NQ - S.cur.k}개 남았어요` : `${n + 1}번째 칸, 약 5분`}</small></button>` : ''}
  <button class="cta two" id="al">숨은 친구 수첩 ${S.fr.length} / ${FRIENDS.length}</button>
  ${ZONES.map(([a, b, x, y]) => `<section class="zone"><h2>${a}<span>${b}</span></h2><div class="map">${LES.slice(x, y).map((l, j) => { const i = x + j, d = S.days[i], o = open(i); return `<button data-i="${i}" class="${d ? 'done' : o ? 'now' : 'lock'}"><i>${d || o ? l.e : i + 1}${d ? `<u>${d.fast ? '통과' : '★'.repeat(d.st)}</u>` : ''}</i>${l.s}</button>` }).join('')}</div></section>`).join('')}`);
  if ($('#go')) $('#go').onclick = () => res ? resume() : arrive(n); $('#al').onclick = album; if ($('#pk')) $('#pk').onclick = () => { S.peek = today(); $('#pk').remove(); meet('찾았다! 숨어 있던 친구') };
  app.querySelectorAll('.map button').forEach(b => b.onclick = () => { const i = +b.dataset.i; if (open(i)) return arrive(i); snd('so'); toast(done(i - 1) ? '이 칸은 내일 열려요. 오늘 정말 잘했어요!' : '앞 칸을 먼저 끝내면 열려요.') });
}
/* 숨은 친구: 아직 못 만난 친구부터 나옵니다. */
const friend = () => { const s = today(), h = [...s].reduce((a, c) => a * 31 + c.charCodeAt(0) >>> 0, SC ? 7 : 3) + S.fr.length * 5, left = FRIENDS.filter((_, i) => !S.fr.includes(i)), a = left.length ? left : FRIENDS; return a[h % a.length] };
function popup(h) { const p = $('#pop'); p.innerHTML = `<div role="dialog" aria-modal="true">${h}</div>`; p.classList.add('show'); const b = $('#cl'); b.focus({ preventScroll: true }); return new Promise(r => b.onclick = () => { p.classList.remove('show'); p.innerHTML = ''; r() }) }
function meet(title) { const f = friend(), i = FRIENDS.indexOf(f), nw = !S.fr.includes(i); if (nw) S.fr.push(i); save(); snd('fan'); balloons(9); confetti(); return popup(`<h2>${title}</h2><span class="em">${f[0]}</span><h2>${f[1]}</h2><p>${f[2]}</p><button class="cta" id="cl">${nw ? '수첩에 붙이기' : '고마워!'}</button>`) }
const album = () => popup(`<h2>숨은 친구 수첩</h2><div class="alb">${FRIENDS.map((f, i) => S.fr.includes(i) ? `<div><span class="em">${f[0]}</span>${f[1]}</div>` : '<div><span class="em">❔</span></div>').join('')}</div><p style="margin-top:10px">칸을 끝내고 보물 상자를 열면 새 친구가 나와요.</p><button class="cta" id="cl">닫기</button>`);

/* ---------- 시작과 배우기 ---------- */
function arrive(i) {
  const L = LES[i]; snd('boing');
  show(`<div class="top"><button class="pill" id="bk">돌아가기</button>${musBtn()}</div><div class="mid c"><h1>${L.s}</h1><p>${L.u}</p><div class="pic">${SC ? guide(true) : ART.balloon()}<span class="em hop">${L.e}</span></div><p class="say">${L.hook}</p><button class="cta" id="ln">${done(i) ? '다시 놀러 가기' : '도와주러 가기!'}<small>놀이 ${NQ}개</small></button>${!done(i) && L.g < 4 ? '<button class="cta two" id="ft">이미 알아요<small>3문제를 바로 맞히면 통과</small></button>' : ''}</div>`);
  $('#bk').onclick = home; $('#ln').onclick = () => learn(i); if ($('#ft')) $('#ft').onclick = () => begin(i, true);
}
function learn(i) {
  const L = LES[i]; P = null; let h, seen = new Set();
  if (L.sl) h = `<section class="card"><h2>${L.sl.h}</h2><div class="sl"></div><input type="range" min="0" max="${(L.sl.v.length - 1) * 100}" value="0" aria-label="${L.sl.h}"></section>`;
  else h = `<section class="card"><h2>카드를 톡톡 눌러 열어 봐!</h2><div class="cards">${L.cards.map((c, j) => `<button data-j="${j}">${EM(c)}<span><b>${c.t}</b>눌러 봐!</span></button>`).join('')}</div></section>`;
  show(`<div class="top"><button class="pill" id="bk">그만하기</button><h2>${L.s}</h2>${ear()}</div>${h}<button class="cta" id="nx" hidden>놀이 시작!</button>`, 'play');
  const all = L.sl ? L.sl.v : L.cards, see = j => { seen.add(j); if (seen.size === all.length && $('#nx').hidden) { $('#nx').hidden = false; snd('lv') } };
  if (L.sl) { let at = -1; const r = $('input'), dr = () => { const j = Math.round(r.value / 100); if (j === at) return; at = j; const x = all[j]; $('.sl').innerHTML = `<div>${EM(x)}</div><b>${x.t}</b><p>${x.p}</p>`; if (seen.size) snd('tick'); see(j) }; r.oninput = dr; r.onchange = () => { r.value = Math.round(r.value / 100) * 100 }; dr() }
  else app.querySelectorAll('.cards button').forEach(b => b.onclick = () => { const c = all[b.dataset.j]; if (!b.classList.contains('on')) { b.classList.add('on'); b.querySelector('span:last-child').innerHTML = `<b>${c.t}</b>${c.p}`; snd('pop') } see(+b.dataset.j) });
  $('#bk').onclick = home; $('#nx').onclick = () => begin(i); if ($('#ear')) $('#ear').onclick = () => read(L.sl ? (x => x.t + '. ' + x.p)(all[Math.round($('input').value / 100)]) : all.filter((_, j) => seen.has(j)).map(x => x.t + '. ' + x.p).join(' ') || '카드를 톡톡 눌러 열어 봐!');
}

/* ---------- 놀이 진행 ---------- */
/* 같은 놀이가 잇따라 나오지 않게 여섯 개를 고릅니다. */
function plan(L, n) {
  const id = L.q.map((_, j) => j), ty = j => L.q[j].t; if (n === 3) return shuf(id.filter(j => 'CX'.includes(ty(j)))).slice(0, 3);
  for (let g = 0; g < 500; g++) { const a = shuf(id).slice(0, n), t = a.map(ty); if ('SF'.includes(t[0]) && t.includes('S') && t.includes('P') && t.includes('C') && t.every((x, k) => !k || x !== t[k - 1])) return a } return shuf(id).slice(0, n);
}
const total = () => P.fast ? 3 : NQ, keep = () => { if (!P.fast && !P.prac) { S.cur = { i: P.i, k: P.k, res: P.res, ids: P.ids }; save() } };
function begin(i, fast = false) { naps = 0; P = { i, fast, k: 0, res: [], ids: plan(LES[i], fast ? 3 : NQ), prac: done(i) }; keep(); ask() }
function resume() { const c = S.cur; naps = 0; P = { i: c.i, k: c.k, res: c.res, ids: c.ids, fast: false, prac: false }; toast(`다시 왔구나! ${c.k + 1}번째 놀이부터 이어서 하자.`); ask() }
function ask() {
  const p = P.p = LES[P.i].q[P.ids[P.k]]; P.miss = 0; P.busy = false; P.qt = Date.now();
  show(`<div class="top"><button class="pill" id="bk">그만하기</button><div class="dots" role="img" aria-label="${total()}개 중 ${P.k + 1}번째">${Array.from({ length: total() }, (_, j) => `<i class="${j < P.k ? P.res[j] === 2 ? 'ok' : 'so' : j === P.k ? 'cur' : ''}"></i>`).join('')}</div>${ear()}</div><section class="card"><p class="q">${p.t === 'X' ? '맞으면 O, 틀리면 X!<br>' : ''}${p.q}</p></section><div id="a"></div>`, 'play');
  $('#bk').onclick = home; W[p.t](p, $('#a')); if ($('#ear')) $('#ear').onclick = () => read(p.q + '. ' + [...app.querySelectorAll('#a .it span:last-child,#a button')].map(b => (b.querySelector('span:last-child') || b).textContent).join(', '));
}
function log(r) { const t = today(), sec = Math.min(90, Math.round((Date.now() - P.qt) / 1000)), u = S.unit[P.i] || (S.unit[P.i] = { n: 0, first: 0, ok: 0, sec: 0, days: [] }), L = S.log[t] || (S.log[t] = { n: 0, first: 0, sec: 0 }); u.n++; L.n++; u.sec += sec; L.sec += sec; if (r === 2) { u.first++; L.first++ } if (r) u.ok++; if (!u.days.includes(t)) u.days.push(t) }
const YAY = ['딩동댕!', '정답이야!', '바로 그거야!', '우아, 똑똑해!', '찰칵, 성공!'];
function end(r, el) {
  if (P.busy) return; P.busy = true; clearTimeout(idle); P.res.push(r); log(r); const p = P.p, me = run, fail = P.fast && r < 2;
  if (r) { snd('ok'); const b = (el || $('.card')).getBoundingClientRect(); burst(b.left + b.width / 2, b.top + Math.min(b.height / 2, 200), 46, { v: 8 }) } else snd('so');
  const go = () => { if (run !== me) return; fail ? learn(P.i) : step() };
  sheet(r ? '' : 'so', `<div class="row">${guide()}<div><h3>${fail ? '괜찮아, 같이 배우자!' : r === 2 ? pick(YAY) : r ? '끝까지 해냈어!' : '이제 알았다!'}</h3><p>${p.ex || '한 칸 더 가까워졌어.'}</p></div></div><button class="cta" id="ok">${fail ? '배우러 가기' : '다음!'}</button>`, go);
}
const score = () => P.miss === 0 ? 2 : P.miss < 3 ? 1 : 0;
const oops = el => { P.miss++; snd('so'); if (el) { el.classList.remove('shake'); void el.offsetWidth; el.classList.add('shake') } };
function step() { P.k++; if (P.k >= total()) return finish(); keep(); if (!P.fast && P.k === 3) return rest(); ask() }
/* 가운데 쉬는 시간: 몸을 움직이거나, 가끔 깜짝 손님이 옵니다. */
function rest() {
  const me = run; if (Math.random() < .3) return meet('깜짝 손님이 왔어요!').then(() => { if (P) ask() });
  const [t, e] = pick([['제자리에서 콩콩 뛰며 눌러!', '🐰'], ['팔을 쭉 뻗으며 눌러!', '🙆'], ['발을 쿵쿵 구르며 눌러!', '🦖'], ['어깨를 으쓱으쓱하며 눌러!', '🐻']]); let n = 5; P.busy = true;
  show(`<div class="mid c"><h1>절반 왔어! 몸 풀기</h1><p class="say">${t}</p><button class="big" id="bg">${e}</button><h1 id="n">5번</h1></div>`, 'play');
  $('#bg').onclick = b => { n--; snd('boing'); burst(b.clientX || innerWidth / 2, b.clientY || innerHeight / 2, 14); $('#n').textContent = n ? `${n}번` : '좋았어!'; if (!n) { $('#bg').disabled = true; const r = run; setTimeout(() => { if (run === r) ask() }, 600) } };
}
function sheet(c, h, cb) { $('#toast').classList.remove('show'); const s = $('#sheet'); s.className = 'sheet ' + c; s.firstElementChild.innerHTML = h; void s.offsetWidth; s.classList.add('show'); const b = $('#ok'); b.onclick = cb; b.focus({ preventScroll: true }) }
function closeSheet() { $('#sheet').classList.remove('show') }

/* ---------- 놀이 종류 ---------- */
const W = {
  S(p, a) {
    const all = shuf([...shuf(p.a).slice(0, 3).map(x => ({ ...x, s: 0 })), ...shuf(p.b).slice(0, 3).map(x => ({ ...x, s: 1 }))]).slice(0, 5); let k = 0, lock = false;
    const dr = () => { a.innerHTML = `<div class="it">${IT(all[k])}</div><p class="lft">${k + 1} / ${all.length}</p><div class="bins"><button data-s="0">${p.bin[0]}</button><button data-s="1">${p.bin[1]}</button></div>`; a.querySelectorAll('.bins button').forEach(b => b.onclick = () => { if (lock || P.busy) return; const it = a.querySelector('.it'); if (+b.dataset.s !== all[k].s) return oops(it); lock = true; snd('pop'); it.className = 'it ' + (all[k].s ? 'r' : 'l'); const me = run; setTimeout(() => { if (run !== me) return; lock = false; if (++k < all.length) dr(); else end(score()) }, RM ? 60 : 280) }) }; dr();
  },
  P(p, a) {
    const it = shuf(p.p).slice(0, 4), R = shuf(it), col = ['#FFD9A8', '#BFE3FF', '#D9CCFF', '#C9F2C7']; let sel = null, n = 0;
    a.innerHTML = `<div class="prs"><div class="chs">${it.map((x, j) => `<button data-l="${j}">${IT(x.l)}</button>`).join('')}</div><div class="chs">${R.map(x => `<button data-r="${it.indexOf(x)}">${x.r}</button>`).join('')}</div></div>`;
    a.querySelectorAll('button').forEach(b => b.onclick = () => {
      if (P.busy || b.dataset.ok) return; const side = b.dataset.l !== undefined ? 'l' : 'r'; if (!sel || sel.dataset[side] !== undefined) { sel && sel.classList.remove('sel'); sel = b; b.classList.add('sel'); return snd('tick') }
      const s = sel; sel = null; s.classList.remove('sel'); if ((s.dataset.l ?? s.dataset.r) !== (b.dataset.l ?? b.dataset.r)) { oops(b); return } [s, b].forEach(x => { x.dataset.ok = 1; x.style.background = col[n] }); snd('pop'); if (++n === it.length) end(score());
    });
  },
  F(p, a) {
    const g = shuf(p.a).slice(0, 3), all = shuf([...g.map(x => ({ ...x, y: 1 })), ...shuf(p.b).slice(0, 3)]); let n = 0; a.innerHTML = `<p class="lft">모두 ${g.length}개를 찾아요</p><div class="chs t" style="--c:2">${all.map((x, j) => `<button data-j="${j}">${IT(x)}</button>`).join('')}</div>`;
    a.querySelectorAll('button').forEach(b => b.onclick = () => { if (P.busy || b.className) return; if (!all[b.dataset.j].y) { oops(b); b.classList.add('no'); return } b.classList.add('yes'); n++; a.querySelector('.lft').textContent = n < g.length ? `${g.length - n}개 남았어요` : '다 찾았어요!'; if (n === g.length) end(score()); else snd('pop') });
  },
  O(p, a) {
    let k = 0; const all = shuf(p.o); a.innerHTML = `<div class="chs">${all.map((x, j) => `<button data-j="${j}">${IT(x)}</button>`).join('')}</div>`;
    a.querySelectorAll('button').forEach(b => b.onclick = () => { if (P.busy || b.classList.contains('yes')) return; if (all[b.dataset.j] !== p.o[k]) return oops(b); k++; b.classList.remove('shake'); b.classList.add('yes'); b.insertAdjacentHTML('beforeend', `<u>${k}</u>`); if (k === p.o.length) end(score()); else snd('pop') });
  },
  C(p, a) {
    const all = shuf(p.ch); a.innerHTML = `<div class="chs">${all.map((x, j) => `<button data-j="${j}">${IT(x)}</button>`).join('')}</div>`;
    a.querySelectorAll('button').forEach(b => b.onclick = () => { if (P.busy || b.classList.contains('no')) return; if (all[b.dataset.j] === p.ch[0]) { b.classList.add('yes'); return end(P.miss ? 1 : 2, b) } oops(b); b.classList.add('no'); if (P.fast || P.miss > 1) { a.querySelectorAll('button')[all.indexOf(p.ch[0])].classList.add('yes'); end(0) } else toast('아깝다! 하나 더 골라 봐.') });
  },
  X(p, a) {
    a.innerHTML = `<div class="ox"><button data-v="O"><svg viewBox="0 0 80 80"><circle cx="40" cy="40" r="28" fill="none" stroke="#fff" stroke-width="13"/></svg>맞아</button><button data-v="X"><svg viewBox="0 0 80 80"><path d="M16 16l48 48M64 16L16 64" stroke="#fff" stroke-width="13" stroke-linecap="round"/></svg>아니야</button></div>`;
    a.querySelectorAll('button').forEach(b => b.onclick = () => { if (P.busy) return; if (b.dataset.v === p.a) end(2, b); else { oops(b); end(0) } });
  }
};

/* ---------- 마치기 ---------- */
function finish() {
  const { i, fast, prac } = P, f = P.res.filter(r => r === 2).length, st = fast || f >= 5 ? 3 : f >= 3 ? 2 : 1, L = LES[i];
  if (prac) S.days[i].st = Math.max(S.days[i].st, st); else { S.days[i] = { done: today(), st, ...(fast ? { fast: 1 } : {}) }; S.cur = null } P = null; save();
  const last = !prac && next() < 0, box = !prac && !fast;
  show(`<div class="mid c"><h1>${last ? (SC ? '로봇이 다시 태어났어요!' : '마을 지도를 다 찾았어요!') : prac ? '또 한 번 해냈어요!' : SC ? '배터리 충전 성공!' : '지도 조각을 찾았어요!'}</h1><div class="stars" aria-label="별 ${st}개">${[0, 1, 2].map(j => `<span class="${j < st ? 'on' : ''}" style="animation-delay:${.3 + j * .2}s">★</span>`).join('')}</div><div class="pic">${SC ? guide() : ART.balloon()}<span class="em hop">${L.e}</span></div>${box ? '<p class="say">보물 상자를 하나 골라! 누가 숨어 있을까?</p><div class="box3">' + '<button class="bx" aria-label="보물 상자">🎁</button>'.repeat(3) + '</div>' : `<button class="cta" id="nx">${fast ? '다음 칸으로!' : '돌아가기'}</button>`}</div>`);
  snd('fan'); fireworks(last ? 10 : 4); if ($('#nx')) $('#nx').onclick = home; app.querySelectorAll('.bx').forEach(b => b.onclick = () => { app.querySelectorAll('.bx').forEach(x => x.disabled = true); meet('상자에서 나온 친구').then(home) });
}
addEventListener('visibilitychange', () => { if (document.hidden) { hush(); save() } else if (P && !P.busy) { toast('다시 왔구나! 이어서 해 보자.'); nap() } }); addEventListener('pagehide', save);
if ('serviceWorker' in navigator && location.protocol === 'https:') navigator.serviceWorker.register('../sw.js').catch(() => {});
if (window.KSYNC) KSYNC.push(S);
home();
