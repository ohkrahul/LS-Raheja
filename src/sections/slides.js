import gsap from 'gsap';
import { slide, scrollMode, reduced, jump } from '../deck.js';
import { hoverZoom } from '../zoom.js';

// Every slide's build: the shared behaviour (videos play while it's on, pictures enlarge on hover) plus its own.
// A label in a timeline is a click stop (deck.js). Listeners go on `sig`, which is aborted when the slide leaves.

const slides = [...document.querySelectorAll('main > .slide')];
const ORANGE = '#F05A28';

/** Counts every `.n[data-to]` on the slide up from 0. */
function counters(tl, el, at = 0.5) {
  el.querySelectorAll('.n[data-to]').forEach((n) => {
    const v = { n: 0 };
    tl.to(v, { n: +n.dataset.to, duration: 1.6, ease: 'power2.out', onUpdate: () => (n.textContent = Math.round(v.n)) }, at);
  });
}

/** Shows one panel of a stack (grid-area 1/1, hidden by default) and hides the one before it, at time `at`. */
function swap(tl, prev, next, at) {
  if (prev) tl.to(prev, { autoAlpha: 0, y: -12, duration: 0.25, ease: 'power2.in' }, at);
  if (next) tl.fromTo(next, { autoAlpha: 0, y: 16 }, { autoAlpha: 1, y: 0, duration: 0.45, ease: 'power3.out', immediateRender: false }, at + (prev ? 0.2 : 0));
}

/** The ask: on the click, the ambition lands. */
function ask(tl, el) {
  tl.addLabel('amb');
  tl.from(el.querySelector('.amb-to'), { opacity: 0, x: 30, duration: 0.6, ease: 'power3.out' }, 'amb+=0.05');
}

/** Category audit: the bars grow from the axis. */
function audit(tl, el) {
  if (reduced) return;
  tl.from(el.querySelectorAll('.chart li i'), { scaleX: 0, duration: 0.9, ease: 'power3.out', stagger: 0.04 }, 0.5);
  tl.from(el.querySelectorAll('.chart li b'), { opacity: 0, duration: 0.4, stagger: 0.04 }, 0.9);
}

/** White space: the three circles drift together; on the click, the overlap lights up. */
function whitespace(tl, el) {
  const [r1, r2, r3] = el.querySelectorAll('.ring');
  if (!reduced) {
    tl.from(r1, { yPercent: -22, opacity: 0, duration: 1.2, ease: 'power3.out' }, 0.3);
    tl.from(r2, { xPercent: -22, yPercent: 12, opacity: 0, duration: 1.2, ease: 'power3.out' }, 0.45);
    tl.from(r3, { xPercent: 22, yPercent: 12, opacity: 0, duration: 1.2, ease: 'power3.out' }, 0.6);
  }
  tl.addLabel('core');
  tl.from(el.querySelector('.venn-core'), { scale: 0, opacity: 0, duration: 0.7, ease: 'back.out(2.2)' }, 'core+=0.05');
}

/** The creative approach: the ways to shine light up around the line. */
function shine(tl, el) {
  tl.to(el.querySelectorAll('.sparks li'), { opacity: 1, duration: 0.5, stagger: { each: 0.12, from: 'random' } }, 0.9);
}

/** One line, three formats: each click (or tab) rewrites the end of the line and says where it lives. */
function formats(tl, el, sig) {
  const tabs = [...el.querySelectorAll('.fmt-tabs button')];
  const tails = [...el.querySelectorAll('.fmt-tail > span')];
  const uses = [...el.querySelectorAll('.fmt-use p')];
  const starts = [];
  tabs.forEach((tab, k) => {
    const at = k ? tl.duration() + 0.05 : Math.max(0, tl.duration() - 0.5);
    starts.push(at);
    if (k) {
      tl.set(tabs[k - 1], { attr: { 'aria-selected': 'false' } }, at);
      tl.set(tails[k - 1], { display: 'none' }, at);
      tl.to(uses[k - 1], { opacity: 0, duration: 0.2 }, at);
    }
    tl.set(tab, { attr: { 'aria-selected': 'true' } }, at);
    tl.set(tails[k], { display: 'inline' }, at);
    tl.fromTo(tails[k], { opacity: 0 }, { opacity: 1, duration: 0.5, immediateRender: false }, at + 0.05);
    tl.to(uses[k], { opacity: 1, duration: 0.4 }, at + 0.15);
    tl.addLabel(`f${k}`);
  });
  tabs.forEach((b, k) => b.addEventListener('click', () => jump(el, k, starts[k]), { signal: sig }));
}

/** Roll Call: one name per click. Each "Present!" ticks the register, shows where it was answered from and fills a
 *  bench; then the montage, the full house, and the super (student cut; the button switches to the parent cut). */
function rollcall(tl, el, sig) {
  const rows = [...el.querySelectorAll('.reg-rows li')];
  const seats = [...el.querySelectorAll('.room i')];
  const scs = [...el.querySelectorAll('.sc')];
  const sup = el.querySelector('.rc-super');
  const cut = el.querySelector('.cut-btn');
  cut.addEventListener('click', () => {
    const on = cut.getAttribute('aria-pressed') !== 'true';
    cut.setAttribute('aria-pressed', String(on));
    sup.classList.toggle('is-parent', on);
  }, { signal: sig });
  if (scrollMode) return;

  const tick = (row, at) => {
    tl.to(row, { backgroundColor: 'rgba(240, 90, 40, 0.1)', duration: 0.3 }, at);
    tl.fromTo(row.querySelector('i'), { opacity: 0, scale: 2.2, rotation: -20 }, { opacity: 1, scale: 1, rotation: 0, duration: 0.35, ease: 'back.out(2)', immediateRender: false }, at + 0.1);
  };
  const fill = (list, at, each = 0.05) => tl.to(list, { backgroundColor: ORANGE, duration: 0.25, stagger: each }, at);
  const next = () => tl.duration() + 0.05;

  swap(tl, null, scs[0], Math.max(0, tl.duration() - 0.6));
  fill(seats.slice(0, 2), Math.max(0, tl.duration() - 0.2)); // "almost every bench is empty"
  tl.addLabel('s0');
  for (let s = 1; s <= 4; s++) { // Aarav, Diya, Kabir, Sana
    const at = next();
    swap(tl, scs[s - 1], scs[s], at);
    tick(rows[s - 1], at + 0.15);
    fill([seats[s + 1]], at + 0.4);
    tl.addLabel(`s${s}`);
  }
  let at = next(); // the montage
  swap(tl, scs[4], scs[5], at);
  rows.slice(4).forEach((r, i) => tick(r, at + 0.3 + i * 0.22));
  fill(seats.slice(6, 16), at + 0.3, 0.12);
  tl.addLabel('s5');
  at = next(); // full house
  swap(tl, scs[5], scs[6], at);
  fill(seats.slice(16), at + 0.2, 0.06);
  tl.addLabel('s6');
  at = next(); // the super
  tl.fromTo(sup, { autoAlpha: 0, y: 30 }, { autoAlpha: 1, y: 0, duration: 0.6, ease: 'power3.out', immediateRender: false }, at);
  tl.addLabel('s7');
}

/** Reel Life: a reference thumbnail plays its YouTube video in place; leaving the slide stops it. */
function vlog(tl, el, sig) {
  const list = el.querySelector('.vlog-refs ul');
  const html = list.innerHTML;
  const bind = () => list.querySelectorAll('[data-yt]').forEach((b) => b.addEventListener('click', () => {
    const f = document.createElement('iframe');
    f.src = `https://www.youtube-nocookie.com/embed/${b.dataset.yt}?autoplay=1&rel=0&playsinline=1`;
    f.title = b.getAttribute('aria-label');
    f.allow = 'autoplay; encrypted-media; picture-in-picture; fullscreen';
    f.allowFullscreen = true;
    b.replaceWith(f);
  }, { signal: sig }));
  bind();
  return () => {
    list.innerHTML = html; // stops any playing video
  };
}

// ---- The Buzzer League: a playable round ----------------------------------------------------------
const QUESTIONS = [ // ours (flag to the team): one per category the deck names
  { cat: 'Cinema', q: '“Naatu Naatu” won the Oscar for Best Original Song. Which film is it from?', opts: ['RRR', 'Baahubali 2', 'Pushpa', 'KGF: Chapter 2'], a: 0 },
  { cat: 'Sports', q: 'Who was the first Indian to win an individual Olympic gold medal?', opts: ['Neeraj Chopra', 'Abhinav Bindra', 'Milkha Singh', 'Leander Paes'], a: 1 },
  { cat: 'Finance', q: 'Which institution issues India’s banknotes?', opts: ['SEBI', 'State Bank of India', 'Reserve Bank of India', 'Ministry of Finance'], a: 2 },
];
const POINTS = 125;
let audio;
/** A short synthesised sound: the buzzer, a right-answer ding, a wrong-answer thud. */
function sound(kind) {
  try {
    audio ??= new AudioContext();
    audio.resume();
    const t = audio.currentTime;
    const out = audio.createGain();
    out.connect(audio.destination);
    const tone = (type, f, start, dur, vol) => {
      const o = audio.createOscillator();
      const g = audio.createGain();
      o.type = type;
      o.frequency.value = f;
      g.gain.setValueAtTime(0, t + start);
      g.gain.linearRampToValueAtTime(vol, t + start + 0.01);
      g.gain.exponentialRampToValueAtTime(0.001, t + start + dur);
      o.connect(g).connect(out);
      o.start(t + start);
      o.stop(t + start + dur + 0.05);
    };
    if (kind === 'buzz') { tone('square', 150, 0, 0.5, 0.18); tone('sawtooth', 226, 0, 0.5, 0.1); }
    if (kind === 'right') { tone('sine', 880, 0, 0.35, 0.25); tone('sine', 1320, 0.12, 0.5, 0.22); }
    if (kind === 'wrong') { tone('triangle', 180, 0, 0.45, 0.3); tone('triangle', 120, 0.15, 0.5, 0.3); }
  } catch {} // no audio: the game still works
}

function quizPlay(tl, el, sig) {
  const $ = (s) => el.querySelector(s);
  const round = $('.qp-round'), cat = $('.qp-cat'), scoreEl = $('.qp-score b'), q = $('.qp-q'), opts = $('.qp-opts'), msg = $('.qp-msg');
  const buzzer = $('.buzzer'), label = buzzer.querySelector('span');
  const board = $('.qp-board ol'), you = board.querySelector('.you b');
  let i = 0, score = 0, phase = 'ready';
  const sort = () => [...board.children].sort((a, b) => b.dataset.score - a.dataset.score).forEach((li) => board.append(li));
  [...board.children].forEach((li) => (li.dataset.score = li.querySelector('b').textContent));

  const setScore = (v) => {
    const o = { n: score };
    score = v;
    gsap.to(o, { n: v, duration: 0.8, ease: 'power2.out', onUpdate: () => (scoreEl.textContent = you.textContent = Math.round(o.n)) });
    // the board re-sorts by score, each row gliding to its new place
    board.querySelector('.you').dataset.score = v;
    const items = [...board.children];
    const before = new Map(items.map((li) => [li, li.getBoundingClientRect().top]));
    sort();
    items.forEach((li) => gsap.from(li, { y: before.get(li) - li.getBoundingClientRect().top, duration: 0.6, ease: 'power3.out' }));
  };
  const reset = () => {
    i = 0; score = 0; phase = 'ready';
    scoreEl.textContent = you.textContent = '0';
    round.textContent = `Round 1 of ${QUESTIONS.length}`;
    cat.textContent = QUESTIONS[0].cat;
    q.textContent = 'Press the buzzer to see the question.';
    opts.innerHTML = '';
    msg.textContent = '';
    label.textContent = 'Buzz';
    board.querySelector('.you').dataset.score = 0;
    sort();
  };
  const ask = () => {
    const Q = QUESTIONS[i];
    phase = 'open';
    round.textContent = `Round ${i + 1} of ${QUESTIONS.length}`;
    cat.textContent = Q.cat;
    q.textContent = Q.q;
    msg.textContent = 'Your team buzzed first. Pick an answer.';
    opts.innerHTML = Q.opts.map((o, k) => `<li><button type="button" data-k="${k}"><b>${'ABCD'[k]}</b>${o}</button></li>`).join('');
    buzzer.disabled = true;
    if (!reduced) {
      gsap.from(q, { opacity: 0, y: 14, duration: 0.4 });
      gsap.from(opts.children, { opacity: 0, y: 14, duration: 0.35, stagger: 0.07, delay: 0.1 });
    }
  };
  const answer = (k) => {
    if (phase !== 'open') return;
    const Q = QUESTIONS[i];
    const btns = [...opts.querySelectorAll('button')];
    btns.forEach((b) => (b.disabled = true));
    btns[Q.a].classList.add('is-right');
    const right = k === Q.a;
    if (!right) btns[k].classList.add('is-wrong');
    sound(right ? 'right' : 'wrong');
    msg.textContent = right ? `Correct! +${POINTS}` : `Not quite: it’s ${Q.opts[Q.a]}.`;
    if (right) setScore(score + POINTS);
    i++;
    phase = i < QUESTIONS.length ? 'answered' : 'done';
    label.textContent = phase === 'done' ? 'Play again' : 'Next';
    if (phase === 'done') msg.textContent += ` Final score: ${score}.`;
    buzzer.disabled = false;
  };
  const press = () => {
    if (buzzer.disabled) return;
    if (phase === 'done') return reset();
    if (phase === 'ready') sound('buzz');
    buzzer.classList.add('is-down');
    setTimeout(() => buzzer.classList.remove('is-down'), 120);
    ask();
  };

  reset();
  buzzer.addEventListener('click', press, { signal: sig });
  opts.addEventListener('click', (e) => {
    const b = e.target.closest('button[data-k]');
    if (b) answer(+b.dataset.k);
  }, { signal: sig });
  addEventListener('keydown', (e) => {
    if (el.inert || e.repeat || e.metaKey || e.ctrlKey || e.altKey) return;
    if (e.key === 'b' || e.key === 'B') press(); // the buzzer; 1-4 answer
    if (phase === 'open' && '1234'.includes(e.key)) answer(+e.key - 1);
  }, { signal: sig });
}

/** Report Card: the red pen writes the subjects no marksheet measures, a few per click, with the script beside it;
 *  then the card unrolls off the desk and the super comes up. */
function reportcard(tl, el) {
  if (scrollMode) return;
  const pens = [...el.querySelectorAll('.grades li.pen')];
  const vs = [...el.querySelectorAll('.v')];
  const card = el.querySelector('.card');
  const roll = el.querySelector('.roll');
  const sup = el.querySelector('.rcd-super');
  const write = (li, at, fast = 1) => {
    let t = at;
    [...li.children].forEach((part, k) => {
      const d = (k ? 0.22 : 0.55) / fast;
      tl.to(part, { clipPath: 'inset(0 0% 0 0)', duration: d, ease: 'none' }, t);
      t += d + 0.05;
    });
    return t;
  };
  const groups = [[], [0, 1], [2, 3], [4, 5, 6], [7, 8, 9, 10, 11]];
  swap(tl, null, vs[0], Math.max(0, tl.duration() - 0.6));
  tl.addLabel('r0');
  groups.forEach((g, s) => {
    if (!s) return;
    const at = tl.duration() + 0.05;
    swap(tl, vs[s - 1], vs[s], at);
    let t = at + 0.35;
    g.forEach((n) => (t = write(pens[n], t, s === 4 ? 2.4 : 1) + (s === 4 ? 0 : 0.15)));
    tl.addLabel(`r${s}`);
  });
  const at = tl.duration() + 0.05; // it unrolls
  swap(tl, vs[4], vs[5], at);
  tl.to(card, { y: '-8vh', duration: 0.9, ease: 'power2.inOut' }, at);
  tl.fromTo(roll, { height: 0 }, { height: '60vh', duration: 1.4, ease: 'power2.inOut', immediateRender: false }, at + 0.2);
  tl.fromTo(sup, { autoAlpha: 0, y: 24 }, { autoAlpha: 1, y: 0, duration: 0.6, ease: 'power3.out', immediateRender: false }, at + 1.1);
  tl.addLabel('r5');
}

/** What's Up: the Instagram reel loads only when its slide is near. */
function news(tl, el) {
  const f = el.querySelector('iframe[data-src]');
  if (f && !f.src) f.src = f.dataset.src;
}

const own = { ask, audit, whitespace, insight: (tl, el) => counters(tl, el, 0.7), shine, formats, rollcall, vlog, 'quiz-play': quizPlay, reportcard, news };

/** Videos run only while their slide is on; they load only when it is near. */
function videos(tl, el) {
  const vids = [...el.querySelectorAll('video')];
  if (!vids.length) return;
  tl.call(() => vids.forEach((v) => {
    v.preload = 'auto';
    v.play().catch(() => {});
  }), null, 0.3);
  return () => vids.forEach((v) => v.pause());
}

function zoom(el) {
  const items = [...el.querySelectorAll('.zoomable')];
  return items.length ? hoverZoom(el, items, (it) => it.querySelector('.frame, .phone') ?? it) : null;
}

export function init() {
  for (const el of slides) {
    slide(el.id, (tl, el) => {
      const ctl = new AbortController();
      const leaves = [videos(tl, el), scrollMode ? null : zoom(el), own[el.id]?.(tl, el, ctl.signal)];
      return () => (ctl.abort(), leaves.forEach((f) => f?.()));
    });
  }
}
