import React, { useEffect, useRef, useState } from "react";
import { useQueryClient } from "@tanstack/react-query";
import { setPreloaderPhase } from "@/lib/preloader";
import { loadChatWidgetWhenIdle } from "@/lib/chatWidget";
import { createScene } from "./preloader/scene";
import { preloadImage, waitForPageAssets } from "./preloader/assets";
import "./preloader/preloader.css";

const LOGO_SRC = "/images/logo-loader.webp";

const YOURE = "YOU’RE".split("");

/* Confetti that bursts out of "NEXT!" when it lands: brand blue/red dots and medical crosses. */
const CONFETTI = Array.from({ length: 28 }, (_, i) => {
  const a = (i / 28) * Math.PI * 2 + (Math.random() - 0.5) * 0.5;
  const d = 80 + Math.random() * 130;
  return {
    dx: Math.round(Math.cos(a) * d * 1.35),
    dy: Math.round(Math.sin(a) * d * 0.8),
    rot: Math.round((Math.random() - 0.5) * 720),
    size: Math.round(5 + Math.random() * 6),
    delay: Math.round(Math.random() * 90),
    cross: i % 3 === 0,
    red: i % 3 === 1,
  };
});

type Vars = React.CSSProperties & Record<`--${string}`, string | number>;

/**
 * First-load preloader: the NCLEX Amplified seal pops in and "YOU'RE NEXT, USRN!"
 * slams in under it. The page renders and loads underneath the whole time;
 * once both the intro and the page are ready, an iris opens onto it.
 */
const Preloader: React.FC = () => {
  const [mounted, setMounted] = useState(true);
  const queryClient = useQueryClient();
  const rootRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const html = document.documentElement;
    html.classList.add("preloading");

    // The scrollbar stays visible during loading (so the layout doesn't jump
    // when the page is revealed); scrolling itself is blocked instead.
    const SCROLL_KEYS = new Set([" ", "PageUp", "PageDown", "Home", "End", "ArrowUp", "ArrowDown"]);
    const block = (e: Event) => e.preventDefault();
    const blockKeys = (e: KeyboardEvent) => {
      if (SCROLL_KEYS.has(e.key)) e.preventDefault();
    };
    const pinTop = () => {
      if (window.scrollY !== 0) window.scrollTo(0, 0); // e.g. dragging the scrollbar
    };
    window.addEventListener("wheel", block, { passive: false });
    window.addEventListener("touchmove", block, { passive: false });
    window.addEventListener("keydown", blockKeys);
    window.addEventListener("scroll", pinTop);
    const unlockScroll = () => {
      window.removeEventListener("wheel", block);
      window.removeEventListener("touchmove", block);
      window.removeEventListener("keydown", blockKeys);
      window.removeEventListener("scroll", pinTop);
    };

    const scene = createScene(rootRef.current!, {
      reducedMotion: window.matchMedia("(prefers-reduced-motion: reduce)").matches,
      onReveal: () => {
        unlockScroll();
        html.classList.remove("preloading");
        setPreloaderPhase("revealing");
      },
      onDone: () => {
        setPreloaderPhase("done");
        loadChatWidgetWhenIdle();
        setMounted(false);
      },
    });

    let cancelled = false;
    waitForPageAssets([preloadImage(LOGO_SRC)], () => {}, queryClient).then(() => {
      if (!cancelled) scene.finish();
    });

    return () => {
      cancelled = true;
      scene.destroy();
      unlockScroll();
      html.classList.remove("preloading");
    };
  }, [queryClient]);

  if (!mounted) return null;

  return (
    <div ref={rootRef} className="narc-preloader" role="status" aria-label="Loading NCLEX Amplified">
      <div className="narc-pl__halo" aria-hidden="true" />

      <div className="narc-pl__stage" aria-hidden="true">
        {/* the seal, then "YOU'RE NEXT, USRN!" */}
        <div className="narc-pl__finale">
          <div className="narc-pl__logo">
            <img src={LOGO_SRC} alt="" width={720} height={720} draggable={false} />
            <span className="narc-pl__logo-shine" />
          </div>
          <div className="narc-pl__tag">
            <span className="narc-pl__you">
              {YOURE.map((c, i) => (
                <span key={i} className="narc-pl__ch" style={{ "--i": i } as Vars}>
                  {c}
                </span>
              ))}
            </span>
            <span className="narc-pl__next">
              <span className="narc-pl__next-word">NEXT,</span>
            </span>
            <span className="narc-pl__usrn">
              <span className="narc-pl__usrn-word">USRN</span>
              <span className="narc-pl__bang">!</span>
              <svg className="narc-pl__swoosh" viewBox="0 0 100 12" preserveAspectRatio="none">
                <path pathLength={1} d="M3 8.5C28 3 66 2.5 97 6.5" vectorEffect="non-scaling-stroke" />
              </svg>
              <span className="narc-pl__confetti">
                {CONFETTI.map((p, i) => (
                  <span
                    key={i}
                    className={`narc-pl__bit${p.cross ? " narc-pl__bit--cross" : ""}${p.red ? " narc-pl__bit--red" : ""}`}
                    style={{ "--dx": `${p.dx}px`, "--dy": `${p.dy}px`, "--r": `${p.rot}deg`, "--s": `${p.size}px`, "--d": `${p.delay}ms` } as Vars}
                  />
                ))}
              </span>
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Preloader;
