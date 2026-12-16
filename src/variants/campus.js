import { reduced } from '../deck.js';

/** Campus: content rises in softly; a chapter opens with three brand bands sweeping across. */
export default {
  name: 'Campus',
  light: ['paper'],
  enter(tl, els, pos = 0.15) {
    tl.from(els, { y: 36, opacity: 0, duration: 0.95, ease: 'power3.out', stagger: 0.08 }, pos);
  },
  strike(tl) {
    if (reduced) return;
    const bands = document.querySelectorAll('.fx i');
    tl.fromTo(bands, { opacity: 1, scaleX: 0, transformOrigin: '0% 50%' }, { scaleX: 1, duration: 0.42, ease: 'power3.in', stagger: 0.07 }, 0);
    tl.to(bands, { scaleX: 0, transformOrigin: '100% 50%', duration: 0.5, ease: 'power3.out', stagger: 0.07 }, 0.58);
    tl.set(bands, { opacity: 0 }, 1.3);
  },
};
