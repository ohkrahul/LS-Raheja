import { SplitText } from 'gsap/SplitText';
import { reduced } from '../deck.js';

// Campus motion. Each [data-reveal] enters by what it is:
// - headlines rise line by line out of a mask at a slight angle; breaker titles, the cover and "Thank you" letter by
//   letter (the big moments);
// - labels open their letter-spacing;
// - pictures: a wipe from the left, from below, a 3D swing or a wipe from the right, rotating with the slide so
//   neighbours differ; the photo settles from a slight zoom. Cover photos fly in at angles and stack; a poster with
//   data-shutters="n" shows panel by panel as n shutters lift;
// - cards and list items tip up in 3D; everything else rises softly.
// All of a slide's entrances start within ~0.8 s, so a presenter with little time per slide never waits.

const slides = [...document.querySelectorAll('main > .slide')];
const BIG = '.breaker-title, .open-title';
const PIC = 'figure:not(.chart), .open-pics img';
const CARD = 'li, .col, .card, .register, .mini-card, .fmt-card, .fmt-tabs, .profile, .qp-game, .qp-board, .ambition, .audit-note, .fig, .chart, .shots';
const OPEN = 'inset(-30% -30% -30% -30%)'; // past the box, so the frame's shadow isn't clipped once revealed
const WIPES = ['inset(-30% 100% -30% -30%)', 'inset(100% -30% -30% -30%)', null, 'inset(-30% -30% -30% 100%)']; // null: 3D swing

function title(tl, el, at, k) {
  const big = el.matches(BIG);
  const split = SplitText.create(el, { type: big ? 'lines,chars' : 'lines', mask: 'lines', linesClass: 'ln' });
  const parts = big ? split.chars : split.lines;
  tl.from(parts, {
    yPercent: 115, rotation: big ? 10 : k % 2 ? 2.5 : -2.5, transformOrigin: '0% 100%',
    duration: big ? 0.7 : 0.85, ease: 'expo.out', stagger: big ? Math.min(0.025, 0.4 / parts.length) : 0.09,
  }, at);
}

function picture(tl, el, at, v, j) {
  if (el.closest('.open-pics')) { // the cover: three photos thrown onto the pile
    tl.from(el, { x: '48vw', y: ['-40vh', '30vh', '70vh'][j % 3], rotation: [28, -24, 18][j % 3], scale: 1.3, opacity: 0, duration: 0.9, ease: 'power4.out' }, 0.15 + j * 0.08);
    return;
  }
  const box = el.querySelector('.frame, .phone') || el;
  const photo = el.querySelector('.frame img');
  const n = +el.dataset.shutters;
  if (n) { // a poster: shutters lift one by one
    const frame = el.querySelector('.frame');
    let s = frame.querySelector('.shutters');
    if (!s) {
      s = Object.assign(document.createElement('i'), { className: 'shutters', ariaHidden: 'true' });
      s.innerHTML = '<b></b>'.repeat(n);
      frame.append(s);
    }
    tl.from(el, { y: 30, opacity: 0, duration: 0.5, ease: 'power2.out' }, at);
    tl.fromTo(s.children, { scaleY: 1 }, { scaleY: 0, duration: 0.75, ease: 'expo.inOut', stagger: 0.14 }, at + 0.2);
  } else if (WIPES[v]) {
    tl.fromTo(box, { clipPath: WIPES[v] }, { clipPath: OPEN, duration: 1.05, ease: 'expo.inOut' }, at);
    tl.from(el, { x: v === 0 ? -30 : v === 3 ? 30 : 0, y: v === 1 ? 40 : 0, rotation: v === 3 ? 2 : -2, duration: 1.05, ease: 'expo.out' }, at);
  } else {
    tl.from(el, { rotationY: j % 2 ? 32 : -32, x: j % 2 ? -50 : 50, transformPerspective: 1200, opacity: 0, duration: 1.1, ease: 'expo.out' }, at);
  }
  if (photo) tl.fromTo(photo, { scale: 1.18 }, { scale: 1, duration: 1.4, ease: 'expo.out' }, at);
}

/** Campus: brand-system motion everywhere; a chapter opens with three brand bands sweeping across and the chapter's
 *  word sliding in as a giant outline behind its title. */
export default {
  name: 'Campus',
  light: ['paper'],
  enter(tl, els, pos = 0.15) {
    if (reduced) return tl.from(els, { opacity: 0, duration: 0.3 }, pos);
    const slide = els[0].closest('.slide');
    const k = slides.indexOf(slide);
    const start = slide.hasAttribute('data-strike') ? 0.7 : pos; // breakers: after the bands have passed
    const each = Math.min(0.07, 0.75 / els.length);
    let pics = 0;
    els.forEach((el, i) => {
      const at = start + i * each;
      if (el.matches('h1, h2')) title(tl, el, at, k);
      else if (el.matches(PIC)) picture(tl, el, at, (k + pics) % 4, pics++);
      else if (el.matches('.label')) tl.from(el, { opacity: 0, letterSpacing: '0.6em', duration: 0.9, ease: 'expo.out' }, at);
      else if (el.matches(CARD)) tl.from(el, { y: 40, opacity: 0, rotationX: -30, transformPerspective: 900, transformOrigin: '50% 0%', duration: 0.85, ease: 'power3.out' }, at);
      else tl.from(el, { y: 26, opacity: 0, duration: 0.8, ease: 'power3.out' }, at);
    });
  },
  strike(tl, el) {
    if (reduced) return;
    const bands = document.querySelectorAll('.fx i');
    tl.fromTo(bands, { opacity: 1, scaleX: 0, transformOrigin: '0% 50%' }, { scaleX: 1, duration: 0.42, ease: 'power3.in', stagger: 0.07 }, 0);
    tl.to(bands, { scaleX: 0, transformOrigin: '100% 50%', duration: 0.5, ease: 'power3.out', stagger: 0.07 }, 0.58);
    tl.set(bands, { opacity: 0 }, 1.3);
    const word = el.querySelector('.breaker-title');
    if (!word) return;
    let ghost = el.querySelector('.ghost');
    if (!ghost) {
      ghost = Object.assign(document.createElement('span'), { className: 'ghost', ariaHidden: 'true', textContent: word.textContent });
      el.prepend(ghost);
    }
    tl.fromTo(ghost, { xPercent: 30, opacity: 0 }, { xPercent: 0, opacity: 1, duration: 2.2, ease: 'expo.out' }, 0.6);
  },
};
