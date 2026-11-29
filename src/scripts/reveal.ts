// Scroll reveals, rebuilt from the live Framer site (measured 29 Nov 2026).
//
// Mark an element with data-reveal and it fades in the first time it scrolls into view:
//   data-reveal="up"           rises 150 px      (most sections)
//   data-reveal="left"         comes in 150 px from the left
//   data-reveal="right"        comes in 150 px from the right
//   data-reveal="right-scale"  comes in from the right while growing from 70 %
//   data-reveal-delay="0.4"    waits 0.4 s first (the live site staggers in steps of 0.2 s)
//
// The movement is the live site's spring: it reaches its place after about 0.74 s, overshoots by about
// 3 % and settles. Stiffness 25.3 and damping 7.6 reproduce the measured curve (half way at 0.3 s,
// 90 % at 0.57 s).
// Elements already on screen when the page loads (heroes) animate straight away.
// Visitors who ask their device to reduce motion see everything in place, with no movement:
// the hiding styles only apply when <html> has the js-reveal class, which BaseLayout adds
// only when reduced motion is off.
import { animate } from 'motion';

const root = document.documentElement;

// Start and end use the same transform functions, so the browser can blend between them smoothly.
// They match the starting positions in global.css.
const MOVES: Record<string, [string, string]> = {
  up: ['translateY(150px)', 'translateY(0px)'],
  left: ['translateX(-150px)', 'translateX(0px)'],
  right: ['translateX(150px)', 'translateX(0px)'],
  'right-scale': ['translateX(150px) scale(0.7)', 'translateX(0px) scale(1)'],
};
const SPRING = { type: 'spring', stiffness: 25.3, damping: 7.6, mass: 1 } as const;

// An element counts as "in view" when its final position (without the 150 px starting offset)
// overlaps the screen. Checking the final position matters: many sections crop their contents, and an
// element waiting 150 px lower can be cropped out of sight, so it would never be seen and never start.
const inViewFinal = (el: HTMLElement) => {
  const r = el.getBoundingClientRect();
  if (r.width === 0 && r.height === 0) return false; // not shown at this screen size
  const offset = el.dataset.reveal === 'up' ? 150 : 0;
  return r.top - offset < window.innerHeight && r.bottom - offset > 0;
};

const reveal = (el: HTMLElement) => {
  const move = MOVES[el.dataset.reveal ?? 'up'] ?? MOVES.up;
  const delay = Number(el.dataset.revealDelay ?? 0);
  animate(el, { opacity: [0, 1] }, { ...SPRING, delay });
  animate(el, { transform: move }, { ...SPRING, delay });
};

if (root.classList.contains('js-reveal')) {
  const pending = new Set(document.querySelectorAll<HTMLElement>('[data-reveal]'));
  let queued = false;
  const check = () => {
    queued = false;
    for (const el of pending) {
      if (inViewFinal(el)) {
        pending.delete(el);
        reveal(el);
      }
    }
    if (pending.size === 0) {
      removeEventListener('scroll', schedule);
      removeEventListener('resize', schedule);
    }
  };
  const schedule = () => {
    if (!queued) {
      queued = true;
      requestAnimationFrame(check);
    }
  };
  addEventListener('scroll', schedule, { passive: true });
  addEventListener('resize', schedule);
  check();
  (window as Window & { __revealReady?: boolean }).__revealReady = true;
}
