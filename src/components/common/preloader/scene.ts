/**
 * Preloader timeline.
 *
 * The intro itself (the seal, then "YOU'RE NEXT, USRN!") is plain CSS keyframes in
 * preloader.css, so it runs on the compositor and costs nothing here. This
 * module only decides *when* to leave: once the intro has played and the
 * page's assets are ready, it adds `is-exiting` (the seal and tagline zoom
 * away) and opens an iris from the centre onto the page underneath.
 */

/** Keep in sync with preloader.css — the tagline has landed and settled by now. */
const INTRO = 2100;
const INTRO_REDUCED = 900;
/** is-exiting → iris starts opening (lets the tagline start zooming first). */
const IRIS_DELAY = 120;
const IRIS_DUR = 850;
const IRIS_FEATHER = 70;
const FADE_DUR = 450; // reduced motion: plain fade instead of the iris

const clamp01 = (v: number) => (v < 0 ? 0 : v > 1 ? 1 : v);
const outCubic = (t: number) => 1 - (1 - t) ** 3;
const inOutQuart = (t: number) => (t < 0.5 ? 8 * t ** 4 : 1 - (-2 * t + 2) ** 4 / 2);

export type Scene = {
  /** Everything is loaded — leave as soon as the intro allows. */
  finish(): void;
  destroy(): void;
};

export function createScene(
  root: HTMLElement,
  opts: { reducedMotion: boolean; onReveal: () => void; onDone: () => void },
): Scene {
  const reduced = opts.reducedMotion;
  let ready = false;
  let introDone = false;
  let exiting = false;
  let destroyed = false;
  let raf = 0;

  const introTimer = window.setTimeout(() => {
    introDone = true;
    maybeExit();
  }, reduced ? INTRO_REDUCED : INTRO);

  function maybeExit() {
    if (!ready || !introDone || exiting || destroyed) return;
    exiting = true;
    root.classList.add("is-exiting");

    const t0 = performance.now();
    let revealed = false;
    const tick = (now: number) => {
      if (destroyed) return;
      const t = now - t0 - (reduced ? 0 : IRIS_DELAY);
      if (t >= 0 && !revealed) {
        revealed = true;
        opts.onReveal();
      }
      const e = clamp01(t / (reduced ? FADE_DUR : IRIS_DUR));

      if (reduced) {
        root.style.opacity = String(1 - outCubic(e));
      } else if (t >= 0) {
        const W = window.innerWidth;
        const H = window.innerHeight;
        const r = inOutQuart(e) * (Math.hypot(W, H) / 2 + IRIS_FEATHER);
        // soft edge sits inside the radius, so at radius 0 the overlay is fully opaque
        const mask = `radial-gradient(circle at ${W / 2}px ${H / 2}px, transparent ${Math.max(0, r - IRIS_FEATHER)}px, #000 ${r}px)`;
        root.style.setProperty("-webkit-mask-image", mask);
        root.style.setProperty("mask-image", mask);
      }

      if (e >= 1) {
        destroyed = true;
        opts.onDone();
        return;
      }
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
  }

  return {
    finish() {
      ready = true;
      maybeExit();
    },
    destroy() {
      destroyed = true;
      clearTimeout(introTimer);
      cancelAnimationFrame(raf);
    },
  };
}
