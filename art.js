/* 첫 화면과 과목 메뉴, 사회·과학에서 같이 쓰는 그림과 숨은 친구들 */
(() => {
  const HERE = document.currentScript.src, K = '#4A3046', url = p => new URL(p, HERE).href;
  const svg = (vb, h, c = '') => `<svg class="${c}" viewBox="0 0 ${vb}" aria-hidden="true"><g stroke="${K}" stroke-width="3.5" stroke-linejoin="round" stroke-linecap="round">${h}</g></svg>`;
  const SUBJ = [
    { k: 'math', n: '수학', p: 'math/', c: '#E8447A', d: '#A82452', t: '인형 뽑기', i: '<path d="M7 5v6M4 8h6M14 8h6M5 14l4 4M9 14l-4 4M14 16h6M17 13.2h.01M17 18.8h.01"/>' },
    { k: 'en', n: '영어', p: 'english/', c: '#5B5FE8', d: '#34379E', t: '동물 구조대', i: '<path d="M3 18L8 5l5 13M5 14h6M16 5v13M16 5h2.5a3 3 0 0 1 0 6H16h3a3.5 3.5 0 0 1 0 7h-3"/>' },
    { k: 'ss', n: '사회', p: 'social/', c: '#D9621B', d: '#96400C', t: '마을 탐험대', i: '<path d="M3 6l6-2 6 2 6-2v14l-6 2-6-2-6 2zM9 4v14M15 6v14"/>' },
    { k: 'sc', n: '과학', p: 'science/', c: '#0B7F7C', d: '#065351', t: '로봇 실험실', i: '<path d="M9 3h6M10 3v6l-6 10a1.5 1.5 0 0 0 1.3 2h13.4a1.5 1.5 0 0 0 1.3-2L14 9V3M7 15h10"/>' },
    { k: 'tm', n: '시간', p: 'train/', c: '#A31F3A', d: '#6A1024', t: '시간 기차', i: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3.5 2"/>' }];
  const ico = i => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${i}</svg>`;
  const css = document.createElement('style');
  css.textContent = `.knav{display:grid;grid-template-columns:repeat(6,minmax(0,1fr));gap:2px;background:#fff;border-radius:20px;padding:5px;margin:0 0 12px;box-shadow:0 3px 0 rgba(60,30,50,.16)}.knav a{display:flex;flex-direction:column;align-items:center;justify-content:center;min-height:52px;border-radius:15px;color:var(--kc);text-decoration:none;font:15px/1.1 Jua,'Malgun Gothic',sans-serif}.knav svg{width:24px;height:24px;margin-bottom:2px}.knav a[aria-current]{background:var(--kc);color:#fff}.knav a:focus-visible{outline:3px solid #FFC93C}`;
  document.head.append(css);
  window.ART = {
    SUBJ, ico, url,
    nav: cur => `<nav class="knav" aria-label="과목"><a href="${url('./')}" style="--kc:#4A3046">${ico('<path d="M4 11l8-7 8 7M6 10v10h12V10M10 20v-6h4v6"/>')}홈</a>${SUBJ.map(s => `<a href="${url(s.p)}" style="--kc:${s.c}" ${s.k === cur ? 'aria-current="page"' : ''}>${ico(s.i)}${s.n}</a>`).join('')}</nav>`,
    balloon: () => svg('120 170', '<path d="M42 108l6 24M78 108l-6 24" fill="none"/><path d="M60 6c30 0 48 22 48 48 0 28-26 44-34 58H46C38 98 12 82 12 54 12 28 30 6 60 6z" fill="#FFD25A"/><path d="M60 6c-14 12-20 28-20 48 0 26 8 44 12 58h16c4-14 12-32 12-58 0-20-6-36-20-48z" fill="#F4733D"/><rect x="42" y="132" width="36" height="28" rx="7" fill="#B8763E"/><path d="M42 142h36" fill="none"/>', 'bal'),
    robot: (lv = 0, sad) => svg('140 160', `<path d="M70 22V10" fill="none"/><circle cx="70" cy="9" r="6" fill="${lv > 2 ? '#FFD23F' : '#F4733D'}"/><path d="M26 100q-16 8-12 28M114 100q16 8 12 28" fill="none" stroke-width="9" stroke="#7FB9C9"/><path d="M50 140v14M90 140v14" stroke-width="12" stroke="#4B7F92"/><rect x="32" y="84" width="76" height="58" rx="16" fill="#CBE7EE"/><rect x="20" y="22" width="100" height="66" rx="24" fill="#E8F6FA"/><rect x="32" y="34" width="76" height="42" rx="16" fill="#23445A"/><rect x="46" y="100" width="48" height="24" rx="7" fill="#fff"/>${[0, 1, 2, 3].map(j => `<rect x="${50 + j * 10.5}" y="104.5" width="8" height="15" rx="2" stroke="none" fill="${j < lv ? '#2FBF8A' : '#DDE6EA'}"/>`).join('')}`) .replace('</g>', `</g>${sad ? '<path d="M48 54h12M80 54h12" stroke="#8DF0E2" stroke-width="5" stroke-linecap="round"/>' : '<path d="M47 57q7-11 14 0M79 57q7-11 14 0" fill="none" stroke="#8DF0E2" stroke-width="5" stroke-linecap="round"/>'}<path d="M63 ${sad ? '69q7-5 14 0' : '64q7 7 14 0'}" fill="none" stroke="#8DF0E2" stroke-width="4" stroke-linecap="round"/>`),
    egg: () => svg('120 130', '<path d="M60 8c26 0 44 36 44 66 0 28-18 48-44 48S16 102 16 74C16 44 34 8 60 8z" fill="#FFF6D8"/><circle cx="42" cy="58" r="9" fill="#FFA9C8" stroke="none"/><circle cx="78" cy="48" r="7" fill="#7FE0C2" stroke="none"/><circle cx="80" cy="86" r="11" fill="#93C5FF" stroke="none"/><path d="M34 88l10 8 10-10 10 10 8-6" fill="none"/>'),
    clock: () => svg('120 150', '<path d="M24 70h72v72H24z" fill="#F4E3C6"/><path d="M14 40h92v66H14z" fill="#FFF3DC"/><path d="M6 42L60 4l54 38z" fill="#E8445F"/><circle cx="60" cy="73" r="26" fill="#fff"/><path d="M60 73V56M60 73l12 7" fill="none" stroke="#3E7BE0" stroke-width="5"/><path d="M50 142v-16q10-10 20 0v16z" fill="#8A5A36"/>'),
    claw: () => svg('90 60', '<path d="M45 0v20" fill="none"/><rect x="33" y="16" width="24" height="13" rx="5" fill="#FFD25A"/><path d="M36 29q-20 10-10 27M54 29q20 10 10 27M45 29v14" fill="none" stroke-width="5"/>', 'claw')
  };
  window.FRIENDS = [['🎅', '산타할아버지', '허허허, 열심히 하는 모습을 보러 왔단다!'], ['👩‍🚀', '우주인', '지구에서 제일 반짝이는 친구가 여기 있네!'], ['🦖', '아기 공룡', '크앙! 놀랐지? 나는 네 편이야!'], ['🧙‍♀️', '마법사', '수리수리! 집중력이 두 배가 되어라!'], ['🦄', '유니콘', '무지개를 타고 응원하러 왔어!'], ['👽', '외계인', '삐리삐리. 지구 공부, 재미있다!'], ['🧜‍♀️', '인어', '바닷속까지 네 소문이 났어!'], ['🐼', '판다', '대나무 먹다가 달려왔어. 헥헥!'], ['🦸‍♀️', '번개 영웅', '진짜 영웅은 끝까지 해 보는 사람이야!'], ['🧚', '요정', '반짝 가루를 뿌려 줄게. 뾰로롱!'], ['🐲', '아기 용', '불 대신 풍선을 뿜어 볼게. 푸우!'], ['🦉', '박사 부엉이', '부엉부엉, 아주 훌륭한 생각이야!'], ['🐧', '펭귄', '남극에서 뒤뚱뒤뚱 걸어왔어!'], ['⛄', '눈사람', '녹기 전에 응원하고 갈게!'], ['🦥', '나무늘보', '천… 천… 히… 해도… 괜찮아…'], ['👑', '생쥐 대왕', '치즈 대신 친구를 찾으러 왔지!']];
})();

/* 도장판: 새 칸을 끝내면 도장 1개, 하루에 서로 다른 과목으로 2개까지. 다섯 과목을 합쳐 10개마다 선화이모 선물권 1장. 3문제로 통과한 칸은 세지 않습니다. */
(() => {
  const FROM = '2026-12-29', EACH = 10, DAY = 2, SUF = window.KSYNC && KSYNC.key.includes(':') ? KSYNC.key.slice(KSYNC.key.indexOf(':')) : '', KEY = 'kongdak-stamp-v2' + SUF;
  const load = k => { try { return JSON.parse(localStorage.getItem(k)) || {} } catch (e) { return {} } };
  // 과목마다 끝낸 날짜를 한 번씩만 모읍니다.
  const all = () => ['math', 'english', 'social', 'science', 'train'].flatMap(b => [...new Set(Object.values(load(`kongdak-${b}-v1${SUF}`).days || {}).filter(d => d && typeof d.done === 'string' && d.done >= FROM && !d.fast).map(d => d.done))]).sort();
  const dates = () => all().filter((d, i, a) => i < DAY || a[i - DAY] !== d);
  const now = () => { const d = new Date(); return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}` }, today = a => a.filter(d => d === now()).length;
  const STAR = '<path d="M12 4l2.4 5 5.6.7-4.1 3.8 1.1 5.5-5-2.8-5 2.8 1.1-5.5L4 9.7 9.6 9z" fill="#fff"/>';
  const BOX = '<path d="M4 9h16v4H4zM5.5 13h13v7h-13zM12 9v11M12 9c-5 0-5-5-2-5 1.500 0 2 3 2 5 0-2 .5-5 2-5 3 0 3 5-2 5" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/>'.replace('1.500', '1.5');
  const css = document.createElement('style');
  css.textContent = `.stb{display:block;width:100%;background:#fff;border:0;border-radius:22px;padding:9px 12px 11px;margin-top:16px;box-shadow:0 5px 0 rgba(60,30,50,.16);color:#4A3046;font:18px/1.3 Jua,'Malgun Gothic',sans-serif;text-align:left;cursor:pointer}.stb b{font-weight:400;float:right;color:#C4204F}
.stb i,.skp i{font-style:normal;display:grid;place-items:center;aspect-ratio:1;border-radius:50%;background:#F3E6EC;color:#8A6A7C;font-size:14px}.stb div{display:grid;grid-template-columns:repeat(10,1fr);gap:4px;margin-top:7px;clear:both}.stb .on{background:#D92B5B;transform:rotate(-9deg)}.stb svg{width:78%}.stb .gf{background:#FFD23F;color:#7A3A00}
.stc{position:fixed;left:50%;top:14px;z-index:60;pointer-events:none;background:#D92B5B;color:#fff;border-radius:22px;padding:10px 20px;font:21px/1.3 Jua,'Malgun Gothic',sans-serif;white-space:nowrap;box-shadow:0 5px 0 #8E1437;animation:stc 3.4s forwards}@keyframes stc{0%{transform:translate(-50%,-90px) scale(1.5) rotate(-6deg)}10%,88%{transform:translate(-50%,0)}100%{transform:translate(-50%,-90px)}}
.skp{position:fixed;inset:0;z-index:28;background:rgba(40,20,40,.68);display:grid;place-items:center;padding:20px;color:#4A3046;font:20px/1.4 Jua,'Malgun Gothic',sans-serif;text-align:center}.skp>div{width:min(100%,350px)}.skp h2{font-weight:400;font-size:30px;line-height:1.25;margin:0 0 14px;color:#fff}
.tk{background:#FFF3C4;border-radius:22px;padding:18px 16px 16px;position:relative;overflow:hidden;box-shadow:0 8px 0 #D99A1C;animation:tk .6s cubic-bezier(.2,1.6,.4,1)}.tk::before,.tk::after{content:'';position:absolute;top:58%;width:28px;height:28px;border-radius:50%;background:#3F2A3D}.tk::before{left:-14px}.tk::after{right:-14px}@keyframes tk{from{transform:scale(.3) rotate(-20deg)}}
.tk svg{width:104px;color:#D92B5B}.tk strong{display:block;font-weight:400;font-size:34px;line-height:1.2;color:#C4204F}.tk hr{border:0;border-top:3px dashed #D9A94A;margin:14px 12px 12px}.tk p{margin:0}
.skp button{width:100%;min-height:62px;border:0;border-radius:22px;background:#E8447A;color:#fff;font:23px Jua,'Malgun Gothic',sans-serif;margin-top:20px;box-shadow:0 6px 0 #A82452;cursor:pointer}@media (prefers-reduced-motion:reduce){.tk{animation:none}.stc{animation:none;transform:translate(-50%,0)}}`;
  document.head.append(css);
  const play = f => { try { f() } catch (e) {} };
  const party = () => { play(() => snd('fan')); play(() => confetti()); play(() => balloons(10)); play(() => fireworks(5)) };
  function pop(title, card, ok) { const p = document.createElement('div'); p.className = 'skp'; p.setAttribute('role', 'dialog'); p.setAttribute('aria-modal', 'true'); p.setAttribute('aria-label', '선화이모 선물권'); p.innerHTML = `<div><h2>${title}</h2><div class="tk">${card}</div><button>${ok}</button></div>`; document.body.append(p); const b = p.querySelector('button'); b.focus({ preventScroll: true }); b.onclick = () => p.remove() }
  const ticket = (no, d) => `<svg viewBox="0 0 24 24" aria-hidden="true">${BOX}</svg><strong>선화이모 선물권</strong><hr><p>${no}번째 선물권<br>${+d.slice(5, 7)}월 ${+d.slice(8)}일, 도장 ${EACH}개 완성!</p><p>이모에게 이 화면을 보여 줘!</p>`;
  function open() {
    const a = dates(), c = Math.floor(a.length / EACH), left = EACH - a.length % EACH;
    if (c) pop(`선물권 ${c}장을 모았어!`, ticket(c, a[c * EACH - 1]) + `<p>다음 선물권까지 도장 ${left}개</p>`, '닫기');
    else pop('도장을 모아 봐!', `<svg viewBox="0 0 24 24" aria-hidden="true">${BOX}</svg><p>새 칸을 끝내면 도장이 쾅!<br>하루에 두 과목까지 찍을 수 있어.<br>10개를 모으면 선화이모 선물권이 나와.</p><hr><p>앞으로 ${left}개 남았어.</p>`, '알겠어!');
  }
  const put = (n, x) => { try { localStorage.setItem(KEY, JSON.stringify({ n, x })) } catch (e) {} };
  const chip = t => { const e = document.createElement('div'); e.className = 'stc'; e.setAttribute('role', 'status'); e.textContent = t; document.body.append(e); setTimeout(() => e.remove(), 3500); play(() => snd('boing')) };
  function check() {
    if (document.querySelector('.skp,#gift,#pop.show')) return;
    const a = dates(), n = a.length, s = load(KEY), c = Math.floor(n / EACH), old = s.n || 0, x = now() + ':' + today(all());
    if (n <= old) { if (today(all()) > DAY && s.x !== x) { put(n, x); chip('오늘 도장은 다 찍었어! 내일 또 쾅!') } return }
    const was = Math.floor(old / EACH); put(n, x);
    if (c > was) { party(); return pop('도장 10개를 다 모았어!', ticket(c, a[c * EACH - 1]), '이모, 고마워요!') }
    const k = n % EACH; if (old % EACH < 5 && k >= 5) { const f = FRIENDS[(c * 7 + new Date().getDate()) % FRIENDS.length]; party(); return pop('도장 5개, 벌써 절반!', `<span style="font-size:104px;line-height:1.2;display:block">${f[0]}</span><strong>${f[1]}</strong><p>${f[2]}</p><hr><p>선물권까지 ${EACH - k}개 남았어!</p>`, '끝까지 갈래!') }
    chip(`도장 쾅! ${k} / ${EACH}`);
  }
  window.STAMP = {
    later: () => setTimeout(() => { if (document.querySelector('.knav,.stb')) check() }, 700), open,
    board: () => { const n = dates().length, c = Math.floor(n / EACH), k = n % EACH; return `<button class="stb" aria-label="도장 ${EACH}개 중 ${k}개. 선화이모 선물권 ${c}장">${c ? `<b>선물권 ${c}장</b>` : `<b>오늘 ${today(dates())} / ${DAY}</b>`}도장 10개면 선화이모 선물권!<div>${Array.from({ length: EACH }, (_, j) => j < k ? `<i class="on"><svg viewBox="0 0 24 24">${STAR}</svg></i>` : j === EACH - 1 ? `<i class="gf"><svg viewBox="0 0 24 24">${BOX}</svg></i>` : `<i>${j + 1}</i>`).join('')}</div></button>` }
  };
  const nav = ART.nav; ART.nav = k => { STAMP.later(); return nav(k) };
  document.addEventListener('click', e => { if (e.target.closest('.stb')) open() });
})();
