import type { QueryClient } from "@tanstack/react-query";
import { whenReady } from "@/lib/preloader";

/*
 * What the reveal waits for: only what is on the first screen.
 *
 * It used to wait for every image on the page (calendar, destinations,
 * passers…, ~4 MB on the landing page) plus the API data behind them, which
 * held visitors on slow connections for several seconds looking at the
 * loader. Everything below the fold now loads lazily as it's scrolled to.
 */

/** Never hold the visitor longer than this, whatever is still loading. */
const MAX_WAIT_MS = 8000;
/** How long the reveal waits on the first screen's images once the page has rendered. */
const IMAGE_WAIT_MS = 2500;
/**
 * The hero shows its poster — the video's own first frame — until the video
 * can play, so the swap is seamless; it's only worth waiting a moment for it.
 */
const VIDEO_WAIT_MS = 1200;

const nextFrame = () => new Promise<void>((r) => requestAnimationFrame(() => r()));
const sleep = (ms: number) => new Promise<void>((r) => setTimeout(r, ms));

/** Download + decode an image so it paints instantly once it is on screen. */
export function preloadImage(src: string): Promise<void> {
  return new Promise((resolve) => {
    const img = new Image();
    img.decoding = "async";
    img.onload = () => {
      // decode() can reject for odd formats; the bytes are cached either way
      (img.decode ? img.decode() : Promise.resolve()).catch(() => {}).then(() => resolve());
    };
    img.onerror = () => resolve();
    img.src = src;
  });
}

/** Images (and video posters) that sit on the first screen of the rendered page. */
function collectFirstScreenImages(): string[] {
  const root = document.getElementById("root");
  if (!root) return [];
  const vh = window.innerHeight;
  const onFirstScreen = (el: Element) => {
    const r = el.getBoundingClientRect();
    return r.width > 0 && r.height > 0 && r.top < vh && r.bottom > 0;
  };
  const urls = new Set<string>();
  const add = (u: string | null | undefined) => {
    if (u && !u.startsWith("data:")) urls.add(u);
  };

  root.querySelectorAll("img").forEach((img) => {
    if (onFirstScreen(img)) add(img.currentSrc || img.getAttribute("src"));
  });
  root.querySelectorAll("video[poster]").forEach((v) => {
    if (onFirstScreen(v)) add(v.getAttribute("poster"));
  });
  root.querySelectorAll<HTMLElement>("[style*='url(']").forEach((el) => {
    if (!onFirstScreen(el)) return;
    for (const m of el.style.backgroundImage.matchAll(/url\(["']?([^"')]+)["']?\)/g)) add(m[1]);
  });
  return [...urls];
}

/**
 * Resolves once the current page's first screen is rendered and ready (or
 * MAX_WAIT_MS passes). `onProgress` gets 0…1 as tasks complete.
 */
export function waitForPageAssets(
  extra: Promise<unknown>[],
  onProgress: (p: number) => void,
  // kept for the call site; API data no longer holds the reveal
  _queryClient?: QueryClient,
): Promise<void> {
  const isLanding = window.location.pathname === "/";
  let total = 0;
  let done = 0;

  const track = (p: Promise<unknown>, weight = 1) => {
    total += weight;
    return p
      .catch(() => {})
      .then(() => {
        done += weight;
        onProgress(done / total);
      });
  };

  // Deliberately not waiting on window "load": the third-party chat widget
  // holds it back for seconds without affecting anything on the page.
  const route = whenReady("route");
  const tasks: Promise<unknown>[] = [
    ...extra.map((p) => track(p)),
    track(document.fonts?.ready ?? Promise.resolve()),
    track(route, 2),
    track(
      route
        .then(nextFrame)
        .then(() => Promise.race([Promise.all(collectFirstScreenImages().map(preloadImage)), sleep(IMAGE_WAIT_MS)])),
      2,
    ),
  ];

  if (isLanding) {
    tasks.push(track(route.then(() => Promise.race([whenReady("heroVideo"), sleep(VIDEO_WAIT_MS)])), 2));
  }

  return Promise.race([Promise.all(tasks).then(() => {}), sleep(MAX_WAIT_MS)]);
}
