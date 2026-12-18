"use client";

import { useEffect } from "react";
import Lenis from "lenis";

/**
 * Silky inertial scrolling (disabled for prefers-reduced-motion) + smooth
 * in-page anchor navigation. Other components can pause scrolling by
 * dispatching window events "cc:lenis-stop" / "cc:lenis-start".
 */
export default function SmoothScroll() {
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const lenis = new Lenis({
      lerp: 0.09,
      wheelMultiplier: 1,
      touchMultiplier: 1.4,
    });

    let frame = 0;
    const raf = (time: number) => {
      lenis.raf(time);
      frame = window.requestAnimationFrame(raf);
    };
    frame = window.requestAnimationFrame(raf);

    const onClick = (event: MouseEvent) => {
      if (event.defaultPrevented || event.button !== 0) return;
      if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      const target = event.target as HTMLElement | null;
      const anchor = target?.closest?.('a[href^="#"]') as HTMLAnchorElement | null;
      if (!anchor) return;
      const hash = anchor.getAttribute("href");
      if (!hash || hash === "#") return;
      const el = document.querySelector(hash);
      if (!el) return;
      event.preventDefault();
      // Vertical clearance comes from each section's CSS scroll-margin-top
      // (which Lenis subtracts automatically) — no extra offset here.
      lenis.scrollTo(el as HTMLElement, { offset: 0, duration: 1.35 });
      window.history.replaceState(null, "", hash);
    };

    const stop = () => lenis.stop();
    const start = () => lenis.start();

    // Programmatic scroll used by components (e.g. the /menu category tabs).
    const onScrollTo = (event: Event) => {
      const id = (event as CustomEvent<string>).detail;
      const el = id ? document.getElementById(id) : null;
      if (!el) return;
      // Layout may have just changed (e.g. leaving search results on /menu),
      // so refresh Lenis's scroll limit before animating.
      lenis.resize();
      lenis.scrollTo(el as HTMLElement, { offset: 0, duration: 1.2 });
    };

    document.addEventListener("click", onClick);
    window.addEventListener("cc:lenis-stop", stop);
    window.addEventListener("cc:lenis-start", start);
    window.addEventListener("cc:scroll-to", onScrollTo);

    return () => {
      window.cancelAnimationFrame(frame);
      document.removeEventListener("click", onClick);
      window.removeEventListener("cc:lenis-stop", stop);
      window.removeEventListener("cc:lenis-start", start);
      window.removeEventListener("cc:scroll-to", onScrollTo);
      lenis.destroy();
    };
  }, []);

  return null;
}
