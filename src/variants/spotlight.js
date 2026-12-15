import { reduced } from '../deck.js';

/** Spotlight: content steps into the light (rise + brighten); a chapter opens with a spotlight sweeping the stage. */
export default {
  name: 'Spotlight',
  light: [],
  enter(tl, els, pos = 0.15) {
    tl.from(els, { y: 24, opacity: 0, scale: 0.97, duration: 1, ease: 'power3.out', stagger: 0.09 }, pos);
  },
  strike(tl) {
    if (reduced) return;
    const beam = document.querySelector('.fx i');
    tl.fromTo(beam, { opacity: 0, x: 0 }, { opacity: 1, duration: 0.25 }, 0);
    tl.to(beam, { x: '120vw', duration: 1.3, ease: 'power2.inOut' }, 0);
    tl.to(beam, { opacity: 0, duration: 0.3 }, 1.05);
  },
};
