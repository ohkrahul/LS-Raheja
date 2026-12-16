import gsap from 'gsap';
import { slide, scrollMode, reduced, jump } from '../deck.js';
import { hoverZoom } from '../zoom.js';

// Every slide's build: the shared behaviour (videos play while it's on, pictures enlarge on hover) plus its own.
// A label in a timeline is a click stop (deck.js). Listeners go on `sig`, which is aborted when the slide leaves.

const slides = [...document.querySelectorAll('main > .slide')];

/** Counts every `.n[data-to]` on the slide up from 0. */
function counters(tl, el, at = 0.5) {
  el.querySelectorAll('.n[data-to]').forEach((n) => {
    const v = { n: 0 };
    tl.to(v, { n: +n.dataset.to, duration: 1.6, ease: 'power2.out', onUpdate: () => (n.textContent = Math.round(v.n)) }, at);
  });
}

/** Shows one panel of a stack (grid-area 1/1, hidden in CSS) and hides the one before it, at time `at`. Plain to()
 *  tweens only: they undo cleanly when the deck steps back or re-enters the slide at its end. */
function swap(tl, prev, next, at) {
  if (prev) tl.to(prev, { autoAlpha: 0, duration: 0.25, ease: 'power2.in' }, at);
  if (next) tl.to(next, { autoAlpha: 1, duration: 0.45, ease: 'power2.out' }, at + (prev ? 0.2 : 0));
}

/** The ask: the ambition lands after the goals (no click). */
function ask(tl, el) {
  tl.from(el.querySelector('.amb-to'), { opacity: 0, x: 30, duration: 0.6, ease: 'power3.out' }, 1.2);
}

/** Category audit: the bars grow from the axis. */
function audit(tl, el) {
  if (reduced) return;
  tl.from(el.querySelectorAll('.chart li i'), { scaleX: 0, duration: 0.9, ease: 'power3.out', stagger: 0.04 }, 0.5);
  tl.from(el.querySelectorAll('.chart li b'), { opacity: 0, duration: 0.4, stagger: 0.04 }, 0.9);
}

/** White space: the three circles drift together, then the overlap lights up (no click). */
function whitespace(tl, el) {
  const [r1, r2, r3] = el.querySelectorAll('.ring');
  if (!reduced) {
    tl.from(r1, { yPercent: -22, opacity: 0, duration: 1.2, ease: 'power3.out' }, 0.3);
    tl.from(r2, { xPercent: -22, yPercent: 12, opacity: 0, duration: 1.2, ease: 'power3.out' }, 0.45);
    tl.from(r3, { xPercent: 22, yPercent: 12, opacity: 0, duration: 1.2, ease: 'power3.out' }, 0.6);
  }
  tl.from(el.querySelector('.venn-core'), { scale: 0, opacity: 0, duration: 0.7, ease: 'back.out(2.2)' }, reduced ? 0 : 1.6);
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
    tl.to(uses[k], { opacity: 1, duration: 0.4 }, at + 0.15);
    tl.addLabel(`f${k}`);
  });
  tabs.forEach((b, k) => b.addEventListener('click', () => jump(el, k, starts[k]), { signal: sig }));
}

/** Roll Call: on arrival the campus wakes up and the first four names answer in turn (a tick in the register, where
 *  they answer from); one click plays the next four, the fast montage, the full campus and the super (student cut;
 *  the button switches to the parent cut). */
function rollcall(tl, el, sig) {
  const rows = [...el.querySelectorAll('.reg-rows li')];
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
    tl.to(row, { backgroundColor: 'rgba(208, 18, 30, 0.08)', duration: 0.3 }, at);
    tl.to(row.querySelector('i'), { opacity: 1, duration: 0.3, ease: 'power2.out' }, at + 0.1);
  };
  // scs: 0 campus wakes up, 1-8 the eight names, 9 the fast montage, 10 the full campus
  const call = (from, to, at, each) => {
    for (let s = from; s <= to; s++, at += each) {
      swap(tl, scs[s - 1], scs[s], at);
      tick(rows[s - 1], at + 0.15);
    }
    return at;
  };

  // on arrival: "Attendance, please." and Aarav, Diya, Kabir, Sana answer, one after another (no clicks)
  swap(tl, null, scs[0], Math.max(0, tl.duration() - 0.6));
  call(1, 4, tl.duration() + 0.6, 1.2);
  const beat = tl.duration() + 0.5; // a beat on Sana before the click
  tl.addLabel('names', beat);
  // one click: Rohan, Meera, Arjun, Zoya, the montage (the last three rows at once), the full campus, the super
  let at = call(5, 8, beat + 0.05, 1.15);
  swap(tl, scs[8], scs[9], at);
  rows.slice(8).forEach((r, i) => tick(r, at + 0.25 + i * 0.2));
  at += 1.8;
  swap(tl, scs[9], scs[10], at);
  at += 1.2;
  tl.to(sup, { autoAlpha: 1, duration: 0.6, ease: 'power2.out' }, at);
  tl.addLabel('end');
}

/** Reel Life: a reference thumbnail plays its YouTube video in place; leaving the slide stops it. */
function vlog(tl, el, sig) {
  const played = [];
  el.querySelectorAll('[data-yt]').forEach((b) => b.addEventListener('click', () => {
    const f = document.createElement('iframe');
    f.src = `https://www.youtube-nocookie.com/embed/${b.dataset.yt}?autoplay=1&rel=0&playsinline=1`;
    f.title = b.getAttribute('aria-label');
    f.allow = 'autoplay; encrypted-media; picture-in-picture; fullscreen';
    f.allowFullscreen = true;
    b.replaceWith(f);
    played.push([f, b]);
  }, { signal: sig }));
  // leaving puts the same thumbnails back (stops any playing video). Restoring a copy of the list's HTML brought back
  // the entrance animation's inline opacity: 0, so on every later visit the thumbnails stayed invisible.
  return () => played.forEach(([f, b]) => f.replaceWith(b));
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

/** Report Card: on arrival the red pen writes every subject no marksheet measures (no clicks); one click unrolls
 *  the card off the desk and brings up the super. */
function reportcard(tl, el) {
  if (scrollMode) return;
  const pens = [...el.querySelectorAll('.grades li.pen')];
  const card = el.querySelector('.card');
  const roll = el.querySelector('.roll');
  const sup = el.querySelector('.rcd-super');
  let t = 1;
  pens.forEach((li) => [...li.children].forEach((part, k) => {
    const d = k ? 0.12 : 0.3;
    tl.to(part, { clipPath: 'inset(0 0% 0 0)', duration: d, ease: 'none' }, t);
    t += d;
  }));
  tl.addLabel('written');
  const at = tl.duration() + 0.05; // the click: it unrolls
  tl.to(card, { scale: 0.94, duration: 0.8, ease: 'power2.inOut' }, at); // shrinks from the top: the roll shows below
  tl.to(roll, { height: '60vh', duration: 1.2, ease: 'power2.inOut' }, at + 0.15);
  tl.to(sup, { autoAlpha: 1, duration: 0.6, ease: 'power2.out' }, at + 0.6);
  tl.addLabel('end');
}

/** The cover's constellation: places drift with the pointer (each at its own depth) and light up on hover; left
 *  alone, they light up one by one so the cover is never still on a projector. */
function cover(tl, el, sig) {
  const chips = [...el.querySelectorAll('.open-stars li')];
  if (!reduced) tl.from(chips, { opacity: 0, scale: 0.4, duration: 0.7, ease: 'back.out(2)', stagger: { each: 0.05, from: 'random' } }, 0.35);
  let k = 0;
  const lit = setInterval(() => chips.forEach((c, i) => c.classList.toggle('is-lit', i === k % chips.length)) || k++, 1500);
  sig.addEventListener('abort', () => clearInterval(lit));
  if (scrollMode || reduced || !matchMedia('(hover: hover)').matches) return;
  const move = chips.map((c) => [gsap.quickTo(c, 'x', { duration: 1.4, ease: 'power3' }), gsap.quickTo(c, 'y', { duration: 1.4, ease: 'power3' }), +c.style.getPropertyValue('--z')]);
  addEventListener('pointermove', (e) => {
    const dx = e.clientX / innerWidth - 0.5, dy = e.clientY / innerHeight - 0.5;
    move.forEach(([x, y, z]) => (x(dx * z * -40), y(dy * z * -28)));
  }, { signal: sig });
}

const own = { open: cover, ask, audit, whitespace, insight: (tl, el) => counters(tl, el, 0.7), shine, formats, rollcall, vlog, 'quiz-play': quizPlay, reportcard };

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
