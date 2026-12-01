import { useEffect, useRef } from "react";
import { useLocation, useNavigationType } from "react-router-dom";
import { usePreloaderPhase } from "@/lib/preloader";

/**
 * Scrolls to the section named in the URL hash (e.g. /about#awards), for the
 * footer links. Pages reset the scroll on mount, landing sections load lazily
 * and the preloader pins the page to the top while it's up — so this waits for
 * the reveal, then looks for the target for a few seconds.
 *
 * A link to the page you're already on (e.g. the footer's "Inquire Now" while
 * on Contact) scrolls back to the top, since the page doesn't remount.
 */
const ScrollToHash = () => {
  const { pathname, hash, key } = useLocation();
  const navType = useNavigationType();
  const revealed = usePreloaderPhase() !== "loading";
  const lastPath = useRef(pathname);

  useEffect(() => {
    const samePage = lastPath.current === pathname;
    lastPath.current = pathname;
    if (!hash) {
      if (samePage && navType !== "POP") window.scrollTo({ top: 0, behavior: "smooth" });
      return;
    }
    if (!revealed) return;
    const id = decodeURIComponent(hash.slice(1));
    const t0 = performance.now();
    let raf = 0;
    let timer = 0;
    const find = () => {
      const el = document.getElementById(id);
      if (el) {
        // let the page's own scroll-to-top on mount run first
        timer = window.setTimeout(() => el.scrollIntoView({ behavior: "smooth", block: "start" }), 80);
        return;
      }
      if (performance.now() - t0 < 4000) raf = requestAnimationFrame(find);
    };
    raf = requestAnimationFrame(find);
    return () => {
      cancelAnimationFrame(raf);
      clearTimeout(timer);
    };
  }, [pathname, hash, key, revealed]);

  return null;
};

export default ScrollToHash;
