"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useMemo, useRef, useState } from "react";
import { motion } from "motion/react";
import { ArrowUp, ChevronDown, Coffee, Heart, LayoutGrid, MapPin, Phone, Search, SearchX, Sparkles, X } from "lucide-react";
import { menuPage, site, visit, whatsappLink } from "@/content/site";
import {
  menuDishCount,
  menuSections,
  type FullMenuItem,
  type FullMenuSection,
} from "@/content/menu";
import { Accent, DietMark, Eyebrow, ShapeFill, WhatsAppIcon } from "./Brand";

const SECTION_IDS = menuSections.map((section) => section.id);

const ALL_ENTRIES: { section: FullMenuSection; item: FullMenuItem }[] = menuSections.flatMap(
  (section) => section.items.map((item) => ({ section, item })),
);

/** Pale colour tints cycled across the sticky category pills. */
const TAB_TINTS = [
  "bg-marigold/35",
  "bg-tomato/15",
  "bg-pistachio/45",
  "bg-teal/15",
  "bg-pink/25",
] as const;

/** Numbered, colour-coded headers and price pills for each menu section. */
const SECTION_TONES = [
  { badge: "bg-marigold text-ink", pill: "bg-marigold text-ink" },
  { badge: "bg-tomato text-cream", pill: "bg-tomato text-cream" },
  { badge: "bg-teal text-cream", pill: "bg-teal text-cream" },
  { badge: "bg-pistachio text-ink", pill: "bg-pistachio text-ink" },
  { badge: "bg-pink text-ink", pill: "bg-pink text-ink" },
] as const;

type SectionTone = (typeof SECTION_TONES)[number];

const VARIANT_TONES = ["bg-pistachio", "bg-sand", "bg-mint"] as const;

function toneForSection(id: string): SectionTone {
  const index = SECTION_IDS.indexOf(id);
  return SECTION_TONES[(index < 0 ? 0 : index) % SECTION_TONES.length];
}

/** Wraps the matched part(s) of a string in <mark> while searching. */
function Highlight({ text, query }: { text: string; query: string }) {
  const tokens = query.trim().split(/\s+/).filter(Boolean);
  if (!tokens.length) return <>{text}</>;
  const escaped = tokens.map((token) => token.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"));
  const pattern = new RegExp(`(${escaped.join("|")})`, "gi");
  const parts = text.split(pattern);
  return (
    <>
      {parts.map((part, index) =>
        index % 2 === 1 ? (
          <mark
            key={index}
            className="rounded-[3px] bg-marigold px-0.5 text-ink [box-decoration-break:clone]"
          >
            {part}
          </mark>
        ) : (
          <span key={index}>{part}</span>
        ),
      )}
    </>
  );
}

function MenuCard({
  item,
  sectionName,
  showSection = false,
  query = "",
  tone = SECTION_TONES[0],
}: {
  item: FullMenuItem;
  sectionName?: string;
  showSection?: boolean;
  query?: string;
  tone?: SectionTone;
}) {
  return (
    <article className="group relative flex h-full w-full flex-col rounded-[22px] border-2 border-ink bg-paper p-5 shadow-pop-sm transition-all duration-300 hover:-translate-x-0.5 hover:-translate-y-1.5 hover:rotate-[-0.4deg] hover:shadow-pop sm:p-6">
      <div className="flex items-start justify-between gap-4">
        <div className="min-w-0">
          {showSection && sectionName && (
            <p className="mb-2 inline-flex items-center gap-1.5 rounded-full border-2 border-ink bg-cream px-2.5 py-0.5 text-[9.5px] font-extrabold uppercase tracking-[0.18em] text-ink">
              <span
                aria-hidden="true"
                className={`h-2 w-2 rounded-full border border-ink ${tone.badge}`}
              />
              {sectionName}
            </p>
          )}
          <h3 className="flex items-start gap-2.5 font-display text-[21px] font-black leading-snug tracking-tight text-ink">
            <DietMark nonVeg={item.nonVeg} className="mt-[5px]" />
            <span>
              <Highlight text={item.name} query={query} />
              {item.isNew && (
                <span className="ml-2 inline-flex -translate-y-[2px] -rotate-3 items-center gap-1 rounded-full border-2 border-ink bg-tomato px-2.5 py-0.5 align-middle text-[9.5px] font-extrabold uppercase tracking-[0.14em] text-cream shadow-[2px_2px_0_0_#1e120b]">
                  <Sparkles className="h-2.5 w-2.5" aria-hidden="true" />
                  New
                </span>
              )}
            </span>
          </h3>
        </div>

        <div className="shrink-0 text-right">
          {item.variants ? (
            <p
              className={`whitespace-nowrap rounded-xl border-2 border-ink px-3 py-1.5 leading-none shadow-[2px_2px_0_0_#1e120b] ${tone.pill}`}
            >
              <span className="block text-[8.5px] font-extrabold uppercase tracking-[0.18em] opacity-75">
                from
              </span>
              <span className="mt-1 block font-display text-[22px] font-black leading-none tracking-tight">
                ₹{item.price}
              </span>
            </p>
          ) : (
            <p
              className={`whitespace-nowrap rounded-xl border-2 border-ink px-3 py-1.5 font-display text-[22px] font-black leading-none tracking-tight shadow-[2px_2px_0_0_#1e120b] sm:text-[24px] ${tone.pill}`}
            >
              ₹{item.price}
            </p>
          )}
        </div>
      </div>

      <p className="mt-3 text-[13.5px] font-medium leading-relaxed text-ink/72">
        <Highlight text={item.description} query={query} />
      </p>

      {item.variants && (
        <div className="mt-auto flex flex-wrap gap-2 pt-4">
          {item.variants.map((variant, index) => (
            <span
              key={variant.label}
              className={`inline-flex items-baseline gap-2 rounded-full border-2 border-ink px-3.5 py-1.5 text-xs font-extrabold text-ink shadow-[2px_2px_0_0_#1e120b] ${
                VARIANT_TONES[index % VARIANT_TONES.length]
              }`}
            >
              {variant.label}
              <span className="font-display text-[15px] font-black text-ink">
                ₹{variant.price}
              </span>
            </span>
          ))}
        </div>
      )}
    </article>
  );
}

export default function MenuExplorer() {
  const [query, setQuery] = useState("");
  const [active, setActive] = useState<string>(SECTION_IDS[0]);
  const [sectionsOpen, setSectionsOpen] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);
  const stripRef = useRef<HTMLDivElement>(null);
  const stickyRef = useRef<HTMLDivElement>(null);
  const tabRefs = useRef<Record<string, HTMLAnchorElement | null>>({});

  const trimmed = query.trim();
  const normalized = trimmed.toLowerCase();
  const searching = normalized.length > 0;

  // Search across dish names, descriptions and section names; repeated
  // listings of the same dish (e.g. New Arrivals + its own section) show once.
  const results = useMemo(() => {
    if (!normalized) return [];
    const tokens = normalized.split(/\s+/);
    const seen = new Set<string>();
    const matches: { section: FullMenuSection; item: FullMenuItem }[] = [];
    for (const entry of ALL_ENTRIES) {
      const key = entry.item.name.toLowerCase();
      if (seen.has(key)) continue;
      const haystack = `${entry.item.name} ${entry.item.description} ${entry.section.name}`.toLowerCase();
      if (tokens.every((token) => haystack.includes(token))) {
        seen.add(key);
        matches.push(entry);
      }
    }
    return matches;
  }, [normalized]);

  // Highlight the category currently crossing the reading line.
  useEffect(() => {
    if (searching) return;
    const sections = SECTION_IDS.map((id) => document.getElementById(id)).filter(
      (el): el is HTMLElement => Boolean(el),
    );
    if (!sections.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) setActive(entry.target.id);
        }
      },
      { rootMargin: "-140px 0px -60% 0px", threshold: 0 },
    );
    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, [searching]);

  // Keep the active category pill centred in the horizontal strip.
  useEffect(() => {
    const strip = stripRef.current;
    const tab = tabRefs.current[active];
    if (!strip || !tab) return;
    const target = tab.offsetLeft - (strip.clientWidth - tab.offsetWidth) / 2;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    strip.scrollTo({ left: Math.max(0, target), behavior: reduced ? "auto" : "smooth" });
  }, [active]);

  // Close the section jump panel on Escape.
  useEffect(() => {
    if (!sectionsOpen) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setSectionsOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [sectionsOpen]);

  // "/" focuses the search box from anywhere on the page.
  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (event.key !== "/" || event.metaKey || event.ctrlKey || event.altKey) return;
      const target = event.target as HTMLElement | null;
      if (
        target &&
        (target.tagName === "INPUT" || target.tagName === "TEXTAREA" || target.isContentEditable)
      ) {
        return;
      }
      event.preventDefault();
      inputRef.current?.focus();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  const scrollToId = (id: string, updateHash = true) => {
    const el = document.getElementById(id);
    if (!el) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (document.documentElement.classList.contains("lenis")) {
      window.dispatchEvent(new CustomEvent("cc:scroll-to", { detail: id }));
    } else {
      el.scrollIntoView({ behavior: reduced ? "auto" : "smooth", block: "start" });
    }
    if (!updateHash) return;
    if (id === "top") {
      window.history.replaceState(null, "", window.location.pathname + window.location.search);
    } else {
      window.history.replaceState(null, "", `#${id}`);
    }
  };

  const toggleSections = () => {
    const next = !sectionsOpen;
    setSectionsOpen(next);
    // If the bar isn't pinned yet (page still near the top), bring it to the
    // top first so the whole jump sheet opens inside the viewport.
    if (next) {
      const bar = stickyRef.current;
      if (bar && bar.getBoundingClientRect().top > 1) {
        window.requestAnimationFrame(() => scrollToId("menu-nav", false));
      }
    }
  };

  const goToSection = (id: string) => {
    setActive(id);
    setSectionsOpen(false);
    if (searching) {
      // Sections are hidden while searching — clear first, then scroll once
      // they are back in the DOM.
      setQuery("");
      window.requestAnimationFrame(() =>
        window.requestAnimationFrame(() => scrollToId(id)),
      );
    } else {
      scrollToId(id);
    }
  };

  const clearSearch = () => {
    setQuery("");
    inputRef.current?.focus();
  };

  return (
    <>
      {/* ---------- Poster hero + chunky search bar ---------- */}
      <section
        id="top"
        className="relative overflow-hidden border-b-[3px] border-ink bg-ink text-cream"
      >
        <div aria-hidden="true" className="absolute inset-0">
          <Image
            src="/images/hero.jpg"
            alt=""
            fill
            priority
            sizes="100vw"
            className="photo-rich object-cover object-[62%_center] opacity-35"
          />
        </div>
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-r from-ink via-ink/90 to-ink/45"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-ink via-transparent to-ink/45"
        />
        <div aria-hidden="true" className="bg-dots-light pointer-events-none absolute inset-0 opacity-25" />

        {/* Filled poster shapes on the right — kept clear of the copy column */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-24 top-8 hidden h-80 w-80 rounded-full border-2 border-ink bg-marigold shadow-pop-lg lg:block lg:h-[400px] lg:w-[400px] xl:h-[420px] xl:w-[420px]"
        >
          <ShapeFill pattern="rings" tone="ink">
            <span className="-translate-x-12 -rotate-12 select-none text-center font-display text-6xl font-black uppercase italic leading-[0.85] tracking-tight text-ink/35 xl:text-7xl">
              The
              <br />
              Menu
            </span>
          </ShapeFill>
        </div>
        <div
          aria-hidden="true"
          className="pointer-events-none absolute right-16 top-1/2 hidden h-24 w-24 -rotate-6 rounded-[26px] border-2 border-ink bg-pink shadow-[4px_4px_0_0_#1e120b] lg:block"
        >
          <ShapeFill pattern="dots" tone="ink">
            <Heart className="h-1/2 w-1/2 text-ink/35" strokeWidth={2.4} aria-hidden="true" />
          </ShapeFill>
        </div>
        <div
          aria-hidden="true"
          className="pointer-events-none absolute bottom-8 right-[22rem] hidden h-32 w-32 rotate-12 rounded-[30px] border-2 border-ink bg-teal shadow-[4px_4px_0_0_#1e120b] xl:block"
        >
          <ShapeFill pattern="stripes" tone="cream">
            <Coffee className="h-1/2 w-1/2 text-cream/40" strokeWidth={2.4} aria-hidden="true" />
          </ShapeFill>
        </div>
        <div
          aria-hidden="true"
          className="pointer-events-none absolute right-40 top-16 hidden h-14 w-14 rounded-full border-2 border-ink bg-pistachio shadow-[3px_3px_0_0_#1e120b] xl:block"
        >
          <ShapeFill pattern="dots" tone="ink" />
        </div>

        <div className="relative mx-auto w-full max-w-6xl px-5 pb-12 pt-10 sm:px-8 sm:pb-16 sm:pt-14">
          <Eyebrow tone="light">{menuPage.eyebrow}</Eyebrow>
          <h1 className="mt-6 font-display text-[clamp(3.2rem,9vw,6.4rem)] font-black uppercase leading-[0.86] tracking-[-0.04em] text-cream">
            <Accent
              text={menuPage.heading}
              phrase="full menu."
              className="block italic text-marigold text-shadow-tomato"
            />
          </h1>
          <p className="mt-5 max-w-xl text-[15px] font-medium leading-relaxed text-cream/85 sm:text-lg">
            {menuPage.intro}
          </p>

          <div className="mt-7 flex flex-wrap items-center gap-2 text-[12.5px] font-extrabold text-ink">
            <span className="inline-flex items-center gap-1.5 rounded-full border-2 border-ink bg-marigold px-3.5 py-1.5 shadow-[3px_3px_0_0_#fff4dd]">
              <strong className="font-black">{menuDishCount}</strong> dishes &amp; drinks
            </span>
            <span className="inline-flex items-center gap-1.5 rounded-full border-2 border-ink bg-pistachio px-3.5 py-1.5 shadow-[3px_3px_0_0_#fff4dd]">
              <strong className="font-black">{menuSections.length}</strong> sections
            </span>
            <span className="inline-flex items-center gap-1.5 rounded-full border-2 border-ink bg-cream px-3.5 py-1.5 shadow-[3px_3px_0_0_#fff4dd]">
              Prices in ₹
            </span>
            <span className="hidden items-center gap-2 rounded-full border-2 border-ink bg-cream px-3.5 py-1.5 shadow-[3px_3px_0_0_#fff4dd] sm:inline-flex">
              <DietMark />
              Veg
              <DietMark nonVeg />
              Non-veg
            </span>
          </div>

          {/* Search */}
          <form
            role="search"
            className="mt-8 max-w-2xl"
            onSubmit={(event) => {
              event.preventDefault();
              if (searching) scrollToId("search-results");
            }}
          >
            <div className="flex items-center gap-1.5 rounded-[22px] border-[3px] border-ink bg-paper p-2 shadow-[8px_8px_0_0_#f8a81a] transition-shadow duration-300 focus-within:shadow-[8px_8px_0_0_#e8452c]">
              <span
                aria-hidden="true"
                className="flex h-11 w-11 shrink-0 items-center justify-center rounded-[14px] border-2 border-ink bg-marigold text-ink"
              >
                <Search className="h-5 w-5" strokeWidth={2.6} />
              </span>
              <label htmlFor="menu-search" className="sr-only">
                Search the menu
              </label>
              <input
                ref={inputRef}
                id="menu-search"
                type="text"
                inputMode="search"
                enterKeyHint="search"
                autoComplete="off"
                spellCheck={false}
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                onKeyDown={(event) => {
                  if (event.key === "Escape") setQuery("");
                }}
                placeholder={menuPage.searchPlaceholder}
                className="min-w-0 flex-1 bg-transparent px-2 py-3 text-[15px] font-bold text-ink placeholder:font-semibold placeholder:text-ink/45 focus:outline-none sm:text-base"
              />
              {query && (
                <button
                  type="button"
                  onClick={clearSearch}
                  aria-label="Clear search"
                  className="press flex h-10 w-10 shrink-0 items-center justify-center rounded-full border-2 border-ink bg-tomato text-cream shadow-[2px_2px_0_0_#1e120b] hover:bg-tomato-deep"
                >
                  <X className="h-4 w-4" strokeWidth={2.8} aria-hidden="true" />
                </button>
              )}
              <kbd
                aria-hidden="true"
                className="mr-1.5 hidden shrink-0 rounded-lg border-2 border-ink bg-cream px-2 py-1 text-[10px] font-extrabold text-ink shadow-[2px_2px_0_0_#1e120b] lg:block"
              >
                /
              </kbd>
            </div>
          </form>

          {/* Quick picks / live search feedback */}
          <div className="mt-4 flex min-h-[34px] max-w-2xl flex-wrap items-center gap-2">
            {searching ? (
              <>
                <p aria-live="polite" className="text-sm font-semibold text-cream/85">
                  {results.length === 0
                    ? `No dishes match “${trimmed}”.`
                    : `${results.length} ${results.length === 1 ? "dish matches" : "dishes match"} “${trimmed}”.`}
                </p>
                <button
                  type="button"
                  onClick={() => scrollToId("search-results")}
                  className="text-xs font-extrabold text-marigold underline decoration-marigold/60 decoration-2 underline-offset-4 transition-colors hover:text-cream"
                >
                  Jump to results
                </button>
                <span aria-hidden="true" className="text-cream/30">
                  ·
                </span>
                <button
                  type="button"
                  onClick={clearSearch}
                  className="text-xs font-extrabold text-cream/70 underline decoration-cream/30 underline-offset-4 transition-colors hover:text-cream"
                >
                  Clear
                </button>
              </>
            ) : (
              <>
                <span className="text-[11px] font-extrabold uppercase tracking-[0.18em] text-marigold">
                  Popular
                </span>
                {menuPage.quickPicks.map((term) => (
                  <button
                    key={term}
                    type="button"
                    onClick={() => setQuery(term)}
                    className="press rounded-full border-2 border-cream/30 bg-ink/40 px-3.5 py-1.5 text-xs font-extrabold text-cream backdrop-blur-sm transition-colors duration-300 hover:border-ink hover:bg-marigold hover:text-ink"
                  >
                    {term}
                  </button>
                ))}
              </>
            )}
          </div>
        </div>
      </section>

      {/* Dimmed backdrop for the section jump sheet (kept outside the blurred
          sticky bar so fixed positioning stays viewport-wide). */}
      {sectionsOpen && (
        <button
          type="button"
          aria-label="Close section list"
          onClick={() => setSectionsOpen(false)}
          className="fixed inset-0 z-30 cursor-default bg-ink/35 backdrop-blur-[1px]"
        />
      )}

      {/* ---------- Sticky category bar ---------- */}
      <div
        id="menu-nav"
        ref={stickyRef}
        style={{ scrollMarginTop: 0 }}
        className="sticky top-0 z-40 border-b-2 border-ink bg-cream/95 shadow-[0_4px_0_0_rgba(30,18,11,0.08)] backdrop-blur-xl"
      >
        <div className="relative z-10 mx-auto flex w-full max-w-6xl items-center gap-2 px-4 sm:gap-3 sm:px-8">
          <button
            type="button"
            onClick={toggleSections}
            aria-expanded={sectionsOpen}
            aria-controls="menu-sections-panel"
            className="press inline-flex shrink-0 items-center gap-1.5 rounded-full border-2 border-ink bg-ink px-3 py-2 text-[12px] font-extrabold text-cream shadow-[2px_2px_0_0_#f8a81a] hover:bg-tomato-deep"
          >
            <LayoutGrid className="h-3.5 w-3.5 text-marigold" aria-hidden="true" />
            <span className="hidden sm:inline">All sections</span>
            <span className="sm:hidden">Sections</span>
            <ChevronDown
              className={`h-3.5 w-3.5 transition-transform duration-200 ${
                sectionsOpen ? "rotate-180" : ""
              }`}
              aria-hidden="true"
            />
          </button>
          <nav aria-label="Menu categories" className="min-w-0 flex-1">
            <div
              ref={stripRef}
              className="no-scrollbar relative flex items-center gap-1.5 overflow-x-auto py-2.5"
            >
              {menuSections.map((section, index) => {
                const isActive = active === section.id && !searching;
                const tint = TAB_TINTS[index % TAB_TINTS.length];
                return (
                  <a
                    key={section.id}
                    ref={(el) => {
                      tabRefs.current[section.id] = el;
                    }}
                    href={`#${section.id}`}
                    onClick={(event) => {
                      event.preventDefault();
                      goToSection(section.id);
                    }}
                    aria-current={isActive ? "true" : undefined}
                    className={`relative shrink-0 whitespace-nowrap rounded-full border-2 px-3.5 py-1.5 text-[13px] font-extrabold transition-colors duration-300 ${
                      isActive
                        ? "border-ink text-cream"
                        : `border-ink/15 ${tint} text-ink/80 hover:border-ink hover:text-ink`
                    }`}
                  >
                    {isActive && (
                      <motion.span
                        layoutId="menu-tab-pill"
                        className="absolute inset-0 rounded-full border-2 border-ink bg-ink shadow-[2px_2px_0_0_#e8452c]"
                        transition={{ type: "spring", stiffness: 420, damping: 34 }}
                      />
                    )}
                    <span className="relative z-10">{section.name}</span>
                  </a>
                );
              })}
            </div>
          </nav>
          <div className="hidden shrink-0 items-center gap-3.5 border-l-2 border-ink/10 pl-4 text-[10.5px] font-extrabold uppercase tracking-[0.16em] text-ink/60 xl:flex">
            <span className="flex items-center gap-1.5">
              <DietMark />
              Veg
            </span>
            <span className="flex items-center gap-1.5">
              <DietMark nonVeg />
              Non-veg
            </span>
          </div>
        </div>

        {/* Full section jump sheet — available from anywhere on /menu */}
        {sectionsOpen && (
          <div
            id="menu-sections-panel"
            className="absolute inset-x-0 top-full z-20 border-b-2 border-ink bg-cream/98 shadow-[0_18px_40px_rgba(30,18,11,0.22)] backdrop-blur-xl"
          >
            <div className="mx-auto w-full max-w-6xl px-5 py-4 sm:px-8 sm:py-5">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <p className="font-display text-xl font-black tracking-tight text-ink sm:text-2xl">
                  Jump to a section
                </p>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => {
                      setSectionsOpen(false);
                      scrollToId("top");
                    }}
                    className="press inline-flex items-center gap-1.5 rounded-full border-2 border-ink bg-cream px-3.5 py-2 text-[11.5px] font-extrabold text-ink shadow-[2px_2px_0_0_#f8a81a] hover:bg-marigold"
                  >
                    Back to top
                    <ArrowUp className="h-3.5 w-3.5" strokeWidth={2.8} aria-hidden="true" />
                  </button>
                  <button
                    type="button"
                    onClick={() => setSectionsOpen(false)}
                    aria-label="Close section list"
                    className="press flex h-9 w-9 items-center justify-center rounded-full border-2 border-ink bg-cream text-ink shadow-[2px_2px_0_0_#1e120b] hover:bg-marigold"
                  >
                    <X className="h-4 w-4" strokeWidth={2.8} aria-hidden="true" />
                  </button>
                </div>
              </div>
              <div className="no-scrollbar mt-3 grid max-h-[min(62vh,460px)] grid-cols-2 gap-2 overflow-y-auto pr-1 sm:grid-cols-3 lg:grid-cols-4">
                {menuSections.map((section, index) => {
                  const isActive = active === section.id && !searching;
                  const tint = TAB_TINTS[index % TAB_TINTS.length];
                  return (
                    <a
                      key={section.id}
                      href={`#${section.id}`}
                      onClick={(event) => {
                        event.preventDefault();
                        goToSection(section.id);
                      }}
                      aria-current={isActive ? "true" : undefined}
                      className={`press flex items-center gap-2 rounded-full border-2 px-3 py-2 text-[12.5px] font-extrabold transition-colors ${
                        isActive
                          ? "border-ink bg-ink text-cream shadow-[2px_2px_0_0_#e8452c]"
                          : `border-ink/15 ${tint} text-ink/85 hover:border-ink hover:bg-cream hover:text-ink`
                      }`}
                    >
                      <span
                        className={`inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full border-2 border-ink font-display text-[11px] font-black leading-none ${
                          isActive ? "bg-marigold text-ink" : "bg-paper text-ink"
                        }`}
                      >
                        {String(index + 1).padStart(2, "0")}
                      </span>
                      <span className="truncate">{section.name}</span>
                    </a>
                  );
                })}
              </div>
            </div>
          </div>
        )}
      </div>

      {/* ---------- Menu list / search results ---------- */}
      <div className="relative bg-cream">
        <div aria-hidden="true" className="bg-dots-soft pointer-events-none absolute inset-0 opacity-60" />
        <div className="relative mx-auto w-full max-w-6xl px-5 pb-16 sm:px-8">
          {searching ? (
            <section id="search-results" className="scroll-mt-[84px] pb-4 pt-10 sm:pt-14">
              <header className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
                <div>
                  <Eyebrow>Search results</Eyebrow>
                  <h2 className="mt-4 font-display text-4xl font-black leading-tight tracking-tight text-ink sm:text-5xl">
                    “{trimmed}”
                  </h2>
                  <p aria-live="polite" className="mt-3 text-sm font-semibold text-ink/65">
                    {results.length === 0
                      ? "No matching dishes."
                      : `${results.length} ${results.length === 1 ? "dish matches" : "dishes match"} across the menu.`}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setQuery("")}
                  className="press inline-flex w-fit items-center gap-1.5 rounded-full border-2 border-ink bg-tomato px-4 py-2.5 text-xs font-extrabold text-cream shadow-[3px_3px_0_0_#1e120b] hover:bg-tomato-deep"
                >
                  <X className="h-3.5 w-3.5" strokeWidth={2.8} aria-hidden="true" />
                  Clear search
                </button>
              </header>

              {results.length > 0 ? (
                <ul className="mt-8 grid grid-cols-1 gap-4 md:grid-cols-2">
                  {results.map(({ item, section }) => (
                    <li key={`${section.id}-${item.name}`} className="flex">
                      <MenuCard
                        item={item}
                        sectionName={section.name}
                        showSection
                        query={trimmed}
                        tone={toneForSection(section.id)}
                      />
                    </li>
                  ))}
                </ul>
              ) : (
                <div className="mt-8 flex flex-col items-center rounded-[28px] border-[3px] border-dashed border-ink bg-paper px-6 py-14 text-center shadow-[6px_6px_0_0_#f8a81a]">
                  <span className="flex h-16 w-16 -rotate-6 items-center justify-center rounded-2xl border-2 border-ink bg-tomato text-cream shadow-[4px_4px_0_0_#1e120b]">
                    <SearchX className="h-7 w-7" strokeWidth={2.4} aria-hidden="true" />
                  </span>
                  <h3 className="mt-5 font-display text-2xl font-black tracking-tight text-ink sm:text-3xl">
                    {menuPage.emptyTitle}
                  </h3>
                  <p className="mt-2.5 max-w-md text-sm font-medium leading-relaxed text-ink/70">
                    {menuPage.emptyBody}
                  </p>
                  <button
                    type="button"
                    onClick={clearSearch}
                    className="press mt-6 inline-flex items-center gap-1.5 rounded-full border-2 border-ink bg-ink px-5 py-3 text-sm font-extrabold text-cream shadow-[3px_3px_0_0_#f8a81a] hover:bg-tomato-deep"
                  >
                    Clear search
                  </button>
                </div>
              )}
            </section>
          ) : (
            <>
              {menuSections.map((section, index) => {
                const tone = SECTION_TONES[index % SECTION_TONES.length];
                return (
                  <section
                    key={section.id}
                    id={section.id}
                    className={`scroll-mt-[84px] py-10 sm:py-14 ${
                      index > 0 ? "border-t-2 border-dashed border-ink/20" : ""
                    }`}
                  >
                    <header className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
                      <div className="flex items-center gap-4">
                        <span
                          className={`flex h-12 w-12 shrink-0 -rotate-3 items-center justify-center rounded-[15px] border-2 border-ink font-display text-lg font-black leading-none shadow-[3px_3px_0_0_#1e120b] ${tone.badge}`}
                        >
                          {String(index + 1).padStart(2, "0")}
                        </span>
                        <div>
                          <p className="text-[10.5px] font-extrabold uppercase tracking-[0.22em] text-ink/55">
                            {section.items.length} {section.items.length === 1 ? "item" : "items"}
                          </p>
                          <h2 className="mt-1 font-display text-4xl font-black leading-none tracking-tight text-ink sm:text-5xl">
                            {section.name}
                          </h2>
                        </div>
                      </div>
                      <p className="max-w-sm text-sm font-medium leading-relaxed text-ink/65 sm:pb-1 sm:text-right">
                        {section.blurb}
                      </p>
                    </header>

                    <ul className="mt-7 grid grid-cols-1 gap-4 md:grid-cols-2">
                      {section.items.map((item) => (
                        <li key={item.name} className="flex">
                          <MenuCard item={item} tone={tone} />
                        </li>
                      ))}
                    </ul>
                  </section>
                );
              })}

              <div className="flex justify-end border-t-2 border-dashed border-ink/20 pt-6">
                <button
                  type="button"
                  onClick={() => scrollToId("top")}
                  className="press inline-flex items-center gap-2 rounded-full border-2 border-ink bg-paper px-4 py-2.5 text-xs font-extrabold text-ink shadow-[3px_3px_0_0_#1e120b] hover:bg-marigold"
                >
                  Back to top
                  <ArrowUp className="h-3.5 w-3.5" strokeWidth={2.8} aria-hidden="true" />
                </button>
              </div>
            </>
          )}
        </div>
      </div>

      {/* ---------- Closing tomato CTA band ---------- */}
      <section className="bg-cream pb-20 pt-4 sm:pb-24">
        <div className="mx-auto w-full max-w-6xl px-5 sm:px-8">
          <div className="relative overflow-hidden rounded-[32px] border-[3px] border-ink bg-tomato px-6 py-10 text-ink shadow-pop-lg sm:px-10 sm:py-12">
            <div aria-hidden="true" className="bg-dots-light pointer-events-none absolute inset-0 opacity-25" />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -right-12 -top-12 h-28 w-28 rounded-full border-2 border-ink bg-marigold shadow-[4px_4px_0_0_#1e120b] sm:h-36 sm:w-36 lg:-right-24 lg:-top-24 lg:h-64 lg:w-64"
            >
              <ShapeFill pattern="rings" tone="ink">
                <span className="-translate-x-12 translate-y-5 -rotate-12 hidden select-none text-center font-display text-4xl font-black uppercase italic leading-[0.85] text-ink/35 lg:inline-block">
                  Come
                  <br />
                  by
                </span>
              </ShapeFill>
            </div>
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -bottom-20 right-1/3 h-28 w-28 rotate-12 rounded-[26px] border-2 border-ink bg-pistachio shadow-[3px_3px_0_0_#1e120b]"
            >
              <ShapeFill pattern="stripes" tone="ink">
                <Sparkles
                  className="h-1/2 w-1/2 -translate-y-2 text-ink/35"
                  strokeWidth={2.2}
                  aria-hidden="true"
                />
              </ShapeFill>
            </div>
            <div className="relative flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
              <div className="max-w-xl">
                <Eyebrow tone="tomato">Come by</Eyebrow>
                <h2 className="mt-5 font-display text-3xl font-black leading-[0.98] tracking-tight text-ink sm:text-[44px]">
                  <Accent
                    text={menuPage.closingHeading}
                    phrase="the corner."
                    className="italic text-cream text-shadow-pop-sm"
                  />
                </h2>
                <p className="mt-4 max-w-md text-[15px] font-semibold leading-relaxed text-ink/85">
                  {menuPage.closingBody}
                </p>
              </div>

              <div className="flex flex-wrap gap-3">
                <a
                  href={`tel:${site.phone.tel}`}
                  className="press inline-flex items-center gap-2 rounded-full border-2 border-ink bg-cream px-5 py-3.5 text-sm font-extrabold text-ink shadow-[4px_4px_0_0_#1e120b] hover:bg-marigold"
                >
                  <Phone className="h-4 w-4 text-tomato" aria-hidden="true" />
                  {menuPage.callLabel} · {site.phone.display}
                </a>
                <a
                  href={whatsappLink(site.phone.whatsapp, visit.whatsappMessage)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="press inline-flex items-center gap-2 rounded-full border-2 border-ink bg-[#25d366] px-5 py-3.5 text-sm font-extrabold text-ink shadow-[4px_4px_0_0_#1e120b] hover:bg-[#4be38a]"
                >
                  <WhatsAppIcon className="h-4 w-4" />
                  {menuPage.whatsappLabel}
                </a>
                <Link
                  href="/#visit"
                  className="press inline-flex items-center gap-2 rounded-full border-2 border-ink bg-ink px-5 py-3.5 text-sm font-extrabold text-cream shadow-[4px_4px_0_0_#fff4dd] hover:bg-ink/85"
                >
                  <MapPin className="h-4 w-4 text-marigold" aria-hidden="true" />
                  {menuPage.directionsLabel}
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
