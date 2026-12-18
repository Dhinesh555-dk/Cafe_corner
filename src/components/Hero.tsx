"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { motion, useScroll, useTransform, type Variants } from "motion/react";
import { ArrowDown, ArrowRight, MapPin, Sparkles, Star } from "lucide-react";
import { menu, site } from "@/content/site";
import { menuDishCount, menuSections, type FullMenuItem } from "@/content/menu";
import { EASE } from "@/lib/motion";
import { DietMark, IrishCup } from "./Brand";
import OpenBadge from "./OpenBadge";

const container: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.11, delayChildren: 0.05 } },
};

const riseLine: Variants = {
  hidden: { y: "118%" },
  show: { y: "0%", transition: { duration: 1.05, ease: EASE } },
};

const fadeUp: Variants = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0, transition: { duration: 0.85, ease: EASE } },
};

const ALL_DISHES: FullMenuItem[] = menuSections.flatMap((section) => section.items);
const TICKET_NAMES = ["Cold Coffee", "Veg Momos (Steamed)", "Chocolate Milkshake"] as const;
const TICKET_DISHES = TICKET_NAMES.map((name) => ALL_DISHES.find((dish) => dish.name === name)).filter(
  (dish): dish is FullMenuItem => Boolean(dish),
);
const IRISH_COFFEE = ALL_DISHES.find((dish) => dish.name === "Irish Coffee");

export default function Hero() {
  const ref = useRef<HTMLElement>(null);
  const [started, setStarted] = useState(false);

  // Wait for the intro curtain (if one is playing) before revealing the headline.
  useEffect(() => {
    let introActive = false;
    try {
      introActive = window.sessionStorage.getItem("cc-intro-active") === "1";
    } catch {
      introActive = false;
    }
    if (!introActive) {
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setStarted(true);
      return;
    }
    const onLeave = () => setStarted(true);
    window.addEventListener("cc:intro-leave", onLeave, { once: true });
    const fallback = window.setTimeout(() => setStarted(true), 2600);
    return () => {
      window.removeEventListener("cc:intro-leave", onLeave);
      window.clearTimeout(fallback);
    };
  }, []);

  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const bgY = useTransform(scrollYProgress, [0, 1], ["0%", "14%"]);
  const bgScale = useTransform(scrollYProgress, [0, 1], [1, 1.07]);
  const contentY = useTransform(scrollYProgress, [0, 1], ["0%", "20%"]);
  const contentOpacity = useTransform(scrollYProgress, [0, 0.78], [1, 0]);

  return (
    <section
      ref={ref}
      id="top"
      aria-label="Cafe Corner — welcome"
      className="relative flex min-h-[100svh] items-end overflow-hidden bg-ink text-cream"
    >
      {/* Bright, graded café photo with slow Ken Burns + scroll parallax */}
      <motion.div style={{ y: bgY, scale: bgScale }} className="absolute inset-0" aria-hidden="true">
        <div className="absolute inset-0 animate-kenburns">
          <Image
            src="/images/hero.jpg"
            alt=""
            fill
            priority
            fetchPriority="high"
            sizes="100vw"
            className="photo-rich object-cover object-[64%_center]"
          />
        </div>
      </motion.div>

      {/* Lighter scrims: dark on the left for type, photo stays visible and warm on the right */}
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-t from-ink via-ink/20 to-ink/55"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-[radial-gradient(115%_95%_at_0%_55%,rgba(30,18,11,0.95)_0%,rgba(30,18,11,0.62)_44%,rgba(30,18,11,0)_78%)]"
      />
      <div aria-hidden="true" className="bg-dots-light absolute inset-x-0 bottom-0 h-48 opacity-25" />

      {/* Rotating poster stamp */}
      <motion.div
        aria-hidden="true"
        initial={{ opacity: 0, scale: 0.7, rotate: -24 }}
        animate={{ opacity: started ? 1 : 0, scale: started ? 1 : 0.7, rotate: 0 }}
        transition={{ duration: 0.8, ease: EASE, delay: 0.45 }}
        className="pointer-events-none absolute right-8 top-24 z-10 hidden h-36 w-36 lg:block xl:right-10"
      >
        <div className="absolute inset-0 rounded-full border-2 border-ink bg-cream shadow-[8px_8px_0_0_#f8a81a]" />
        <svg viewBox="0 0 140 140" className="animate-spin-slow absolute inset-0 h-full w-full">
          <defs>
            <path
              id="hero-stamp-path"
              d="M70,70 m-50,0 a50,50 0 1,1 100,0 a50,50 0 1,1 -100,0"
            />
          </defs>
          <text
            className="fill-ink font-sans"
            style={{ fontSize: "10.5px", fontWeight: 800, letterSpacing: "1.8px" }}
          >
            <textPath href="#hero-stamp-path">CAFE CORNER • TRICHY • EST. 2024 •</textPath>
          </text>
        </svg>
        <div className="absolute inset-0 flex items-center justify-center">
          <span className="flex h-16 w-16 items-center justify-center rounded-full border-2 border-ink bg-tomato shadow-[3px_3px_0_0_#1e120b]">
            <Sparkles className="h-7 w-7 text-cream" />
          </span>
        </div>
      </motion.div>

      {/* Floating "from the counter" ticket with live menu prices */}
      <motion.aside
        initial={{ opacity: 0, y: 26, rotate: 6 }}
        animate={{ opacity: started ? 1 : 0, y: started ? 0 : 26 }}
        transition={{ duration: 0.85, ease: EASE, delay: 0.6 }}
        className="absolute bottom-24 right-8 z-10 hidden w-[272px] min-[1400px]:block"
      >
        <div className="rotate-[3deg] overflow-hidden rounded-[20px] border-2 border-ink bg-paper text-ink shadow-[8px_8px_0_0_#f8a81a]">
          <div className="flex items-center justify-between border-b-2 border-ink bg-tomato px-4 py-2.5 text-cream">
            <span className="text-[10px] font-extrabold uppercase tracking-[0.2em]">
              From the counter
            </span>
            <Star className="h-3.5 w-3.5 fill-marigold text-ink" aria-hidden="true" />
          </div>
          <ul className="px-4 py-2">
            {TICKET_DISHES.map((dish) => (
              <li
                key={dish.name}
                className="flex items-center justify-between gap-3 border-b border-dashed border-ink/25 py-2.5 last:border-b-0"
              >
                <span className="flex min-w-0 items-center gap-2 text-[13px] font-extrabold text-ink">
                  <DietMark nonVeg={dish.nonVeg} className="h-4 w-4" />
                  <span className="truncate">{dish.name}</span>
                </span>
                <span className="shrink-0 rounded-full border-2 border-ink bg-marigold px-2.5 py-0.5 font-display text-[15px] font-black leading-tight text-ink">
                  ₹{dish.price}
                </span>
              </li>
            ))}
          </ul>
          <div className="border-t-2 border-dashed border-ink/30 px-4 py-2.5 text-[10px] font-extrabold uppercase tracking-[0.16em] text-ink/65">
            {menuDishCount} dishes on the full menu →
          </div>
        </div>
      </motion.aside>

      {/* Floating Irish Coffee card — animated steam + gentle wobble */}
      {IRISH_COFFEE && (
        <motion.a
          href={`${site.links.menu}#hot-beverages`}
          aria-label={`Irish Coffee, ₹${IRISH_COFFEE.price} — see it on the hot beverages menu`}
          initial={{ opacity: 0, y: 22, rotate: -8 }}
          animate={{ opacity: started ? 1 : 0, y: started ? 0 : 22 }}
          transition={{ duration: 0.85, ease: EASE, delay: 0.72 }}
          className="absolute right-6 top-[46%] z-10 hidden w-[248px] -translate-y-1/2 lg:block xl:right-10"
        >
          <div className="animate-wobble -rotate-[4deg] overflow-hidden rounded-[20px] border-2 border-ink bg-cream text-ink shadow-[7px_7px_0_0_#e8452c]">
            <div className="flex items-center justify-between gap-2 border-b-2 border-ink bg-pistachio px-4 py-2">
              <span className="text-[9.5px] font-extrabold uppercase tracking-[0.2em]">
                Hot &amp; creamy
              </span>
              <span className="rounded-full border-2 border-ink bg-cream px-2.5 py-0.5 font-display text-[15px] font-black leading-none">
                ₹{IRISH_COFFEE.price}
              </span>
            </div>
            <div className="flex items-center gap-3 px-4 py-3.5">
              <IrishCup className="h-24 w-20 shrink-0" />
              <div className="min-w-0">
                <p className="font-display text-[22px] font-black leading-[0.95] tracking-tight">
                  Irish Coffee
                </p>
                <p className="mt-1.5 text-[11.5px] font-bold leading-snug text-ink/70">
                  Rich coffee, smooth cream.
                </p>
                <span className="mt-2.5 inline-flex items-center gap-1 rounded-full border-2 border-ink bg-marigold px-2.5 py-0.5 text-[9px] font-extrabold uppercase tracking-[0.14em]">
                  On the menu
                </span>
              </div>
            </div>
          </div>
        </motion.a>
      )}

      {/* Content */}
      <motion.div
        style={{ y: contentY, opacity: contentOpacity }}
        className="relative z-10 mx-auto w-full max-w-6xl px-5 pb-24 pt-32 sm:px-8 sm:pb-28 sm:pt-36"
      >
        <motion.div variants={container} initial="hidden" animate={started ? "show" : "hidden"}>
          {/* Meta row */}
          <motion.div variants={fadeUp} className="flex flex-wrap items-center gap-3">
            <span className="inline-flex items-center gap-2 rounded-full border-2 border-ink bg-cream px-3.5 py-1.5 text-xs font-extrabold tracking-wide text-ink shadow-[3px_3px_0_0_#f8a81a] sm:text-[13px]">
              <MapPin className="h-3.5 w-3.5 text-tomato" aria-hidden="true" />
              Tiruchirappalli, Tamil Nadu
            </span>
            <OpenBadge
              openMin={site.hours.openMin}
              closeMin={site.hours.closeMin}
              openLabel={site.hours.openLabel}
              closeLabel={site.hours.closeLabel}
              fallback={site.hours.label}
              tone="dark"
            />
          </motion.div>

          {/* Oversized poster headline */}
          <h1 className="mt-7 font-display text-[clamp(3.75rem,15vw,11rem)] font-black uppercase leading-[0.8] tracking-[-0.045em]">
            <span className="block overflow-hidden pb-1">
              <motion.span variants={riseLine} className="block will-change-transform">
                Cafe
              </motion.span>
            </span>
            <span className="block overflow-hidden pb-3">
              <motion.span
                variants={riseLine}
                className="text-shadow-tomato block italic text-marigold will-change-transform"
              >
                Corner
              </motion.span>
            </span>
          </h1>

          <motion.p
            variants={fadeUp}
            className="mt-6 flex items-center gap-2.5 font-display text-2xl font-bold italic tracking-tight text-cream sm:text-[32px]"
          >
            <span aria-hidden="true" className="text-lg not-italic text-marigold">
              ★
            </span>
            {site.tagline}
          </motion.p>

          <motion.p
            variants={fadeUp}
            className="mt-4 max-w-xl text-[15px] font-medium leading-relaxed text-cream/85 sm:text-lg"
          >
            {site.intro}
          </motion.p>

          {/* CTAs */}
          <motion.div variants={fadeUp} className="mt-9 flex flex-wrap items-center gap-3.5">
            <a
              href="#menu"
              className="press group inline-flex items-center gap-2 rounded-full border-2 border-ink bg-marigold px-6 py-3.5 text-sm font-extrabold text-ink shadow-[5px_5px_0_0_#fff4dd] hover:bg-cream sm:text-[15px]"
            >
              Explore the Menu
              <ArrowDown
                className="h-4 w-4 transition-transform duration-300 group-hover:translate-y-0.5"
                aria-hidden="true"
              />
            </a>
            <a
              href="#visit"
              className="press inline-flex items-center gap-2 rounded-full border-2 border-ink bg-cream px-6 py-3.5 text-sm font-extrabold text-ink shadow-[5px_5px_0_0_#e8452c] hover:bg-marigold sm:text-[15px]"
            >
              <MapPin className="h-4 w-4 text-tomato" aria-hidden="true" />
              Find Us
            </a>
            <a
              href={site.links.menu}
              className="press group inline-flex items-center gap-1.5 rounded-full border-2 border-cream/70 bg-ink/50 px-5 py-3 text-sm font-extrabold text-cream backdrop-blur-md hover:border-cream hover:bg-cream hover:text-ink sm:text-[15px]"
            >
              {menu.digitalMenuCta}
              <ArrowRight
                className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5"
                aria-hidden="true"
              />
            </a>
          </motion.div>
        </motion.div>
      </motion.div>

      {/* Scroll cue */}
      <motion.a
        href="#about"
        aria-label="Scroll to our story"
        initial={{ opacity: 0 }}
        animate={{ opacity: started ? 1 : 0 }}
        transition={{ delay: 0.9, duration: 0.8 }}
        className="absolute bottom-7 right-8 z-10 hidden items-center gap-3 text-[10px] font-extrabold uppercase tracking-[0.3em] text-cream/80 transition-colors hover:text-marigold md:flex"
      >
        Scroll
        <span className="relative block h-10 w-1 overflow-hidden rounded-full bg-cream/25">
          <motion.span
            className="absolute inset-x-0 top-0 block h-4 rounded-full bg-marigold"
            animate={{ y: [-16, 40] }}
            transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
          />
        </span>
      </motion.a>
    </section>
  );
}
