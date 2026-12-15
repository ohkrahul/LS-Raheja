import { reduced } from '../deck.js';

/** Notebook: content is jotted in (a quick slide from the left); a chapter opens with a highlighter swipe. */
export default {
  name: 'Notebook',
  light: ['paper', 'teal', 'orange'],
  enter(tl, els, pos = 0.15) {
    tl.from(els, { x: -22, opacity: 0, duration: 0.8, ease: 'power2.out', stagger: 0.07 }, pos);
  },
  strike(tl) {
    if (reduced) return;
    const swipe = document.querySelector('.fx i');
    tl.fromTo(swipe, { opacity: 1, scaleX: 0 }, { scaleX: 1, duration: 0.5, ease: 'power2.inOut' }, 0);
    tl.to(swipe, { opacity: 0, duration: 0.4 }, 0.75);
  },
};
