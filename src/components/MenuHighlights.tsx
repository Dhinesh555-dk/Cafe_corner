"use client";

import Image from "next/image";
import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { ArrowRight, Sparkles } from "lucide-react";
import {
  amenityCategories,
  menu,
  site,
  type MenuCategory,
  type MenuItem,
} from "@/content/site";
import { EASE } from "@/lib/motion";
import { Accent, Eyebrow, ShapeFill } from "./Brand";
import { FadeUp } from "./Reveal";

type Filter = (typeof amenityCategories)[number];

const highlights: readonly MenuItem[] = menu.highlights;

/** Colour-coded card strips: Coffee = marigold, Shakes = teal, Eats = tomato, Sweets = pink. */
const CATEGORY_STYLE: Record<
  MenuCategory,
  { bar: string; badge: string; tick: string }
> = {
  Coffee: {
    bar: "bg-marigold text-ink",
    badge: "border-ink bg-ink text-marigold",
    tick: "text-tomato",
  },
  Shakes: {
    bar: "bg-teal text-cream",
    badge: "border-ink bg-marigold text-ink",
    tick: "text-marigold",
  },
  Eats: {
    bar: "bg-tomato text-cream",
    badge: "border-ink bg-cream text-ink",
    tick: "text-cream",
  },
  Sweets: {
    bar: "bg-pink text-ink",
    badge: "border-ink bg-cream text-ink",
    tick: "text-ink",
  },
};

export default function MenuHighlights() {
  const [filter, setFilter] = useState<Filter>("All");
  const visible =
    filter === "All" ? highlights : highlights.filter((item) => item.category === filter);

  return (
    <section
      id="menu"
      className="relative overflow-hidden border-y-[3px] border-ink bg-marigold py-20 text-ink sm:py-28"
    >
      {/* Halftone + poster shapes */}
      <div aria-hidden="true" className="bg-dots pointer-events-none absolute inset-0 opacity-25" />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-20 top-12 hidden h-48 w-48 rotate-12 rounded-[38px] border-2 border-ink bg-pistachio sm:h-60 sm:w-60 min-[1400px]:block"
      >
        <ShapeFill pattern="rings" tone="ink">
          <span className="-translate-x-4 -rotate-12 select-none font-display text-5xl font-black uppercase italic leading-none tracking-tight text-ink/35 sm:text-6xl">
            Yum
          </span>
        </ShapeFill>
      </div>
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-12 bottom-28 h-36 w-36 rounded-full border-2 border-ink bg-pink sm:h-48 sm:w-48"
      >
        <ShapeFill pattern="dots" tone="ink">
          <Sparkles
            className="h-1/2 w-1/2 translate-x-4 -rotate-12 text-ink/35"
            strokeWidth={2.2}
            aria-hidden="true"
          />
        </ShapeFill>
      </div>

      <div className="relative mx-auto w-full max-w-6xl px-5 sm:px-8">
        {/* Heading */}
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl">
            <FadeUp>
              <Eyebrow tone="tomato">{menu.eyebrow}</Eyebrow>
            </FadeUp>
            <FadeUp delay={0.05}>
              <h2 className="mt-5 font-display text-[2.6rem] font-black leading-[0.92] tracking-tight text-ink sm:text-5xl lg:text-[3.6rem]">
                <Accent
                  text={menu.heading}
                  phrase="warm memories."
                  className="text-shadow-pop italic text-paper"
                />
              </h2>
            </FadeUp>
          </div>
          <FadeUp delay={0.1} className="max-w-md lg:pb-1">
            <p className="text-[15px] font-semibold leading-relaxed text-ink/80">{menu.intro}</p>
          </FadeUp>
        </div>

        {/* Category filter */}
        <FadeUp delay={0.12}>
          <div
            className="mt-9 flex flex-wrap items-center gap-2.5"
            role="group"
            aria-label="Filter menu highlights by category"
          >
            {amenityCategories.map((category) => {
              const isActive = filter === category;
              return (
                <button
                  key={category}
                  type="button"
                  onClick={() => setFilter(category)}
                  aria-pressed={isActive}
                  className={`press relative rounded-full border-2 border-ink px-[18px] py-2.5 text-sm font-extrabold ${
                    isActive
                      ? "text-cream"
                      : "bg-paper text-ink/80 shadow-[3px_3px_0_0_#1e120b] hover:bg-cream hover:text-ink"
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="menu-filter-pill"
                      className="absolute inset-0 rounded-full bg-ink shadow-[3px_3px_0_0_#e8452c]"
                      transition={{ type: "spring", stiffness: 420, damping: 34 }}
                    />
                  )}
                  <span className="relative z-10">{category}</span>
                </button>
              );
            })}
          </div>
        </FadeUp>

        {/* Cards */}
        <div className="mt-9 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          <AnimatePresence mode="popLayout" initial={false}>
            {visible.map((item, index) => {
              const style = CATEGORY_STYLE[item.category];
              return (
                <motion.div
                  key={item.id}
                  layout
                  initial={{ opacity: 0, scale: 0.94, y: 18 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.94, y: 10 }}
                  transition={{ duration: 0.45, ease: EASE, delay: Math.min(index * 0.035, 0.25) }}
                  className="h-full"
                >
                  <a
                    href={`${site.links.menu}#${item.menuAnchor}`}
                    className="group flex h-full flex-col overflow-hidden rounded-[22px] border-2 border-ink bg-paper p-2.5 text-ink shadow-pop-sm transition-all duration-300 hover:-translate-x-0.5 hover:-translate-y-1.5 hover:rotate-[-0.7deg] hover:shadow-pop-lg"
                  >
                    {/* Colour-coded category strip */}
                    <div
                      className={`flex items-center justify-between gap-2 rounded-[14px] border-2 border-ink px-3 py-2 ${style.bar}`}
                    >
                      <span className="flex items-center gap-1.5 text-[10px] font-extrabold uppercase tracking-[0.2em]">
                        <span aria-hidden="true" className={style.tick}>
                          ★
                        </span>
                        {item.category}
                      </span>
                      {item.note ? (
                        <span
                          className={`rounded-full border-2 px-2.5 py-0.5 text-[9px] font-extrabold uppercase tracking-[0.1em] ${style.badge}`}
                        >
                          {item.note}
                        </span>
                      ) : (
                        <span aria-hidden="true" className={`font-display text-sm font-black italic ${style.tick}`}>
                          {String(index + 1).padStart(2, "0")}
                        </span>
                      )}
                    </div>

                    <div className="relative mt-2.5 aspect-[4/3] overflow-hidden rounded-[14px] border-2 border-ink bg-sand">
                      <Image
                        src={item.image}
                        alt={`${item.name} at Cafe Corner`}
                        fill
                        sizes="(min-width: 1024px) 270px, (min-width: 640px) 46vw, 92vw"
                        className="photo-rich object-cover transition-transform duration-[1100ms] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.08]"
                      />
                      <span
                        aria-hidden="true"
                        className="absolute bottom-2.5 right-2.5 flex h-9 w-9 translate-y-2 items-center justify-center rounded-full border-2 border-ink bg-cream text-ink opacity-0 shadow-[2px_2px_0_0_#1e120b] transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100"
                      >
                        <ArrowRight className="h-4 w-4" />
                      </span>
                    </div>

                    <div className="flex flex-1 flex-col px-2 pb-3 pt-4">
                      <div className="flex items-start justify-between gap-2.5">
                        <h3 className="font-display text-[22px] font-black leading-[1.05] tracking-tight text-ink">
                          {item.name}
                        </h3>
                        <span className="shrink-0 rounded-xl border-2 border-ink bg-marigold px-2.5 py-1 text-right leading-none text-ink shadow-[2px_2px_0_0_#1e120b]">
                          {item.priceFrom && (
                            <span className="block font-sans text-[8px] font-extrabold uppercase tracking-[0.14em] text-ink/65">
                              from
                            </span>
                          )}
                          <span className="font-display text-lg font-black">₹{item.price}</span>
                        </span>
                      </div>
                      <p className="mt-2 text-[13.5px] font-medium leading-relaxed text-ink/72">
                        {item.description}
                      </p>
                      <span className="mt-auto flex items-center gap-1.5 pt-4 text-[10.5px] font-extrabold uppercase tracking-[0.16em] text-tomato-deep">
                        See it on the menu
                        <ArrowRight
                          className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-0.5"
                          aria-hidden="true"
                        />
                      </span>
                    </div>
                  </a>
                </motion.div>
              );
            })}
          </AnimatePresence>
        </div>

        {/* CTA */}
        <FadeUp delay={0.05}>
          <div className="mt-11 flex flex-col items-start justify-between gap-5 rounded-[26px] border-[3px] border-ink bg-ink px-6 py-6 text-cream shadow-[8px_8px_0_0_#e8452c] sm:flex-row sm:items-center sm:px-8 sm:py-7">
            <div>
              <p className="font-display text-2xl font-black tracking-tight sm:text-[30px]">
                Thirsty already?{" "}
                <span className="italic text-marigold">See the whole menu.</span>
              </p>
              <p className="mt-1.5 text-sm font-medium text-cream/70">{menu.note}</p>
            </div>
            <a
              href={site.links.menu}
              className="press group inline-flex shrink-0 items-center gap-2 rounded-full border-2 border-ink bg-tomato px-6 py-3.5 text-sm font-extrabold text-cream shadow-[4px_4px_0_0_#fff4dd] hover:bg-tomato-deep"
            >
              {menu.digitalMenuCta}
              <ArrowRight
                className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5"
                aria-hidden="true"
              />
            </a>
          </div>
        </FadeUp>
      </div>
    </section>
  );
}
