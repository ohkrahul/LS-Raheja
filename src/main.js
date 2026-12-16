// the LS Raheja brand system (16 Dec): Playfair Display for headings, Manrope for text
import '@fontsource-variable/playfair-display/wght.css';
import '@fontsource-variable/playfair-display/wght-italic.css';
import '@fontsource-variable/manrope/wght.css';
import '@fontsource/caveat/600.css';
import '@fontsource/caveat/700.css';
import './styles/base.css';

import * as deck from './deck.js';
import * as slides from './sections/slides.js';

// Three looks of one deck, all in the LS Raheja brand colours: /campus (default), /spotlight, /notebook (or ?v=).
// Same slides; each look brings its own CSS (palette per tone, type) and motion. T, or the look's name in the
// presenter bar, switches to the next one on the same slide.
const LOOKS = {
  campus: () => Promise.all([import('./variants/campus.css'), import('./variants/campus.js')]),
  spotlight: () => Promise.all([import('./variants/spotlight.css'), import('./variants/spotlight.js')]),
  notebook: () => Promise.all([import('./variants/notebook.css'), import('./variants/notebook.js')]),
};
const names = Object.keys(LOOKS);
const asked = location.pathname.split('/').filter(Boolean).pop() || new URLSearchParams(location.search).get('v');
const look = names.includes(asked) ? asked : 'campus';
document.documentElement.dataset.variant = look;

async function start() {
  const [, { default: v }] = await LOOKS[look]();
  // which slides are light (dark header) depends on how the look paints the deck's three tones
  document.querySelectorAll('main > .slide').forEach((s) => (s.dataset.theme = v.light.includes(s.dataset.tone) ? 'light' : 'dark'));
  await document.fonts.ready;
  // the cover's photos fly in as the loader lifts: wait for them too (capped, so a slow line never hangs here)
  const pics = [...document.querySelectorAll('.open-pics img')].map((i) => i.decode().catch(() => {}));
  await Promise.race([Promise.all(pics), new Promise((r) => setTimeout(r, 2500))]);
  Object.assign(deck.config, { name: v.name, enter: v.enter, strike: v.strike });
  deck.config.switchVariant = () => {
    try {
      sessionStorage.setItem('resume', window.deck.state.id);
    } catch {}
    location.href = `/${names[(names.indexOf(look) + 1) % names.length]}${location.search}`;
  };

  slides.init();
  document.documentElement.classList.remove('is-loading');
  deck.start(0.2);
  document.documentElement.classList.add('is-ready'); // read by scripts/smoke.mjs
}

start();
