"use client";

import { useEffect, useState, type MouseEvent as ReactMouseEvent } from "react";
import { AnimatePresence, motion, useMotionValueEvent, useScroll } from "motion/react";
import { ArrowRight, Menu, X } from "lucide-react";
import { menu, navLinks, site, visit, whatsappLink } from "@/content/site";
import { EASE } from "@/lib/motion";
import { CupMark, ShapeFill } from "./Brand";
import OpenBadge from "./OpenBadge";

const OBSERVED_IDS = ["top", "about", "coffee", "menu", "party", "reviews", "visit"] as const;

export default function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState<string>("");
  const [open, setOpen] = useState(false);
  const { scrollY } = useScroll();

  useMotionValueEvent(scrollY, "change", (latest) => {
    const next = latest > 40;
    if (next !== scrolled) setScrolled(next);
  });

  // Highlight the nav item for whichever section crosses the middle of the viewport.
  useEffect(() => {
    const sections = OBSERVED_IDS.map((id) => document.getElementById(id)).filter(
      (el): el is HTMLElement => Boolean(el),
    );
    if (!sections.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) setActive(entry.target.id);
        }
      },
      { rootMargin: "-42% 0px -52% 0px", threshold: 0 },
    );
    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  // Lock page scrolling while the mobile drawer is open.
  useEffect(() => {
    if (!open) return;
    window.dispatchEvent(new Event("cc:lenis-stop"));
    document.documentElement.style.overflow = "hidden";
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => {
      window.dispatchEvent(new Event("cc:lenis-start"));
      document.documentElement.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  /**
   * In-page links inside the open drawer: close it first, then scroll once
   * the drawer effect has unlocked the page and restarted Lenis (otherwise
   * Lenis ignores the scroll while it is still stopped by the open drawer).
   */
  const goToHash = (event: ReactMouseEvent<HTMLAnchorElement>, href: string) => {
    if (
      event.button !== 0 ||
      event.metaKey ||
      event.ctrlKey ||
      event.shiftKey ||
      event.altKey ||
      !href.startsWith("#")
    ) {
      return;
    }
    event.preventDefault();
    setOpen(false);
    const id = href.slice(1);
    window.requestAnimationFrame(() => {
      window.requestAnimationFrame(() => {
        const el = document.getElementById(id);
        if (!el) return;
        const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
        if (document.documentElement.classList.contains("lenis")) {
          window.dispatchEvent(new CustomEvent("cc:scroll-to", { detail: id }));
        } else {
          el.scrollIntoView({ behavior: reduced ? "auto" : "smooth", block: "start" });
        }
        if (id === "top") {
          window.history.replaceState(null, "", window.location.pathname + window.location.search);
        } else {
          window.history.replaceState(null, "", `#${id}`);
        }
      });
    });
  };

  const onDark = !scrolled;

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 border-b-2 transition-[background-color,border-color,color,box-shadow,backdrop-filter] duration-300 ${
          scrolled
            ? "border-ink bg-cream/95 text-ink shadow-[0_4px_0_0_rgba(30,18,11,0.12)] backdrop-blur-xl"
            : "border-transparent bg-transparent text-cream"
        }`}
      >
        <div className="mx-auto flex h-[72px] w-full max-w-6xl items-center justify-between gap-3 px-5 sm:px-8">
          {/* Brand */}
          <a
            href="#top"
            className="group flex shrink-0 items-center gap-2.5"
            aria-label="Cafe Corner — back to top"
          >
            <CupMark
              tone={onDark ? "light" : "dark"}
              className="h-10 w-10 transition-transform duration-500 group-hover:-rotate-6"
            />
            <span className="flex flex-col leading-none">
              <span className="font-display text-[22px] font-black tracking-tight sm:text-[23px]">
                Cafe Corner
              </span>
              <span
                className={`mt-1 text-[9px] font-extrabold uppercase tracking-[0.24em] ${
                  onDark ? "text-marigold" : "text-tomato-deep"
                }`}
              >
                Trichy · Est. 2024
              </span>
            </span>
          </a>

          {/* Desktop links */}
          <nav
            aria-label="Primary"
            className={`hidden items-center gap-0.5 rounded-full border-2 p-1 backdrop-blur-md lg:flex ${
              onDark
                ? "border-cream bg-ink/80 text-cream shadow-[4px_4px_0_0_#f8a81a]"
                : "border-ink bg-paper text-ink shadow-[4px_4px_0_0_#f8a81a]"
            }`}
          >
            {navLinks.map((link) => {
              const isActive = active === link.href.slice(1);
              return (
                <a
                  key={link.href}
                  href={link.href}
                  aria-current={isActive ? "true" : undefined}
                  className={`relative rounded-full px-3.5 py-2 text-[13px] font-extrabold transition-colors duration-200 xl:px-4 ${
                    isActive
                      ? onDark
                        ? "text-ink"
                        : "text-cream"
                      : onDark
                        ? "text-cream/85 hover:text-marigold"
                        : "text-ink/75 hover:text-tomato-deep"
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="nav-active-pill"
                      className={`absolute inset-0 rounded-full ${onDark ? "bg-marigold" : "bg-ink"}`}
                      transition={{ type: "spring", stiffness: 380, damping: 34 }}
                    />
                  )}
                  <span className="relative z-10">{link.label}</span>
                </a>
              );
            })}
          </nav>

          {/* Right actions */}
          <div className="flex items-center gap-2">
            <a
              href={site.links.menu}
              className={`press hidden items-center gap-1.5 rounded-full border-2 border-ink bg-tomato px-4 py-2.5 text-[13px] font-extrabold text-cream hover:bg-tomato-deep md:inline-flex ${
                onDark ? "shadow-[4px_4px_0_0_#fff4dd]" : "shadow-[4px_4px_0_0_#1e120b]"
              }`}
            >
              View Menu
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </a>

            <button
              type="button"
              onClick={() => setOpen(true)}
              aria-label="Open menu"
              aria-expanded={open}
              aria-controls="mobile-menu"
              className={`press flex h-11 w-11 items-center justify-center rounded-full border-2 lg:hidden ${
                onDark
                  ? "border-cream bg-ink/80 text-cream shadow-[3px_3px_0_0_#f8a81a]"
                  : "border-ink bg-marigold text-ink shadow-[3px_3px_0_0_#1e120b]"
              }`}
            >
              <Menu className="h-5 w-5" aria-hidden="true" />
            </button>
          </div>
        </div>
      </header>

      {/* Mobile drawer */}
      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-menu"
            role="dialog"
            aria-modal="true"
            aria-label="Site menu"
            className="fixed inset-0 z-[60] flex flex-col overflow-y-auto bg-ink text-cream lg:hidden"
            initial={{ y: "-100%" }}
            animate={{ y: 0 }}
            exit={{ y: "-100%" }}
            transition={{ duration: 0.55, ease: EASE }}
          >
            {/* Poster shapes behind the links */}
            <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
              <div className="bg-dots-light absolute inset-0 opacity-40" />
              <div className="absolute -right-24 top-20 h-56 w-56 rounded-full border-2 border-ink bg-teal">
                <ShapeFill pattern="rings" tone="cream" />
              </div>
              <div className="absolute -left-20 bottom-16 h-40 w-40 rotate-12 rounded-[28px] border-2 border-ink bg-marigold">
                <ShapeFill pattern="stripes" tone="ink" />
              </div>
              <div className="absolute right-10 top-24 h-16 w-16 rounded-full border-2 border-ink bg-pistachio">
                <ShapeFill pattern="dots" tone="ink" />
              </div>
            </div>

            <div className="relative flex h-[72px] shrink-0 items-center justify-between px-5 sm:px-8">
              <a
                href="#top"
                onClick={(event) => goToHash(event, "#top")}
                className="flex items-center gap-2.5"
              >
                <CupMark tone="light" className="h-10 w-10" />
                <span className="flex flex-col leading-none">
                  <span className="font-display text-[22px] font-black tracking-tight">Cafe Corner</span>
                  <span className="mt-1 text-[9px] font-extrabold uppercase tracking-[0.24em] text-marigold">
                    Trichy · Est. 2024
                  </span>
                </span>
              </a>
              <button
                type="button"
                onClick={() => setOpen(false)}
                aria-label="Close menu"
                autoFocus
                className="flex h-11 w-11 items-center justify-center rounded-full border-2 border-cream text-cream transition-colors hover:bg-cream hover:text-ink"
              >
                <X className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>

            <nav aria-label="Mobile" className="relative flex flex-1 flex-col justify-center px-5 py-8 sm:px-8">
              {navLinks.map((link, index) => (
                <motion.a
                  key={link.href}
                  href={link.href}
                  onClick={(event) => goToHash(event, link.href)}
                  initial={{ opacity: 0, y: 26 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.14 + index * 0.055, duration: 0.55, ease: EASE }}
                  className="group flex items-center justify-between border-b-2 border-cream/15 py-4 font-display text-4xl font-black leading-none tracking-tight text-cream transition-colors hover:text-marigold sm:text-[46px]"
                >
                  <span>{link.label}</span>
                  <span className="font-sans text-xs font-extrabold uppercase tracking-[0.2em] text-cream">
                    0{index + 1}
                  </span>
                </motion.a>
              ))}
            </nav>

            <div className="relative grid shrink-0 gap-3 px-5 pb-5 sm:grid-cols-2 sm:px-8">
              <a
                href={site.links.menu}
                onClick={() => setOpen(false)}
                className="press inline-flex items-center justify-center gap-1.5 rounded-full border-2 border-cream bg-tomato px-5 py-3.5 text-sm font-extrabold text-cream shadow-[4px_4px_0_0_#f8a81a] hover:bg-tomato-deep"
              >
                {menu.digitalMenuCta}
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </a>
              <a
                href={whatsappLink(site.phone.whatsapp, visit.whatsappMessage)}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setOpen(false)}
                className="press inline-flex items-center justify-center gap-2 rounded-full border-2 border-ink bg-cream px-5 py-3.5 text-sm font-extrabold text-ink shadow-[4px_4px_0_0_#f8a81a] hover:bg-marigold"
              >
                Chat on WhatsApp
              </a>
            </div>

            <div className="relative shrink-0 space-y-3 px-5 pb-7 sm:px-8">
              <OpenBadge
                openMin={site.hours.openMin}
                closeMin={site.hours.closeMin}
                openLabel={site.hours.openLabel}
                closeLabel={site.hours.closeLabel}
                fallback={site.hours.label}
                tone="dark"
              />
              <p className="text-sm font-medium leading-relaxed text-cream/75">{site.address.full}</p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
