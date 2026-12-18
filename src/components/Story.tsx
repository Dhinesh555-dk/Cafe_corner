"use client";

import Image from "next/image";
import { useRef } from "react";
import { motion, useScroll, useTransform } from "motion/react";
import { Coffee, Wifi, Zap } from "lucide-react";
import { story } from "@/content/site";
import { Accent, Eyebrow, ShapeFill } from "./Brand";
import Counter from "./Counter";
import { FadeUp, ImageReveal } from "./Reveal";

export default function Story() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const yMain = useTransform(scrollYProgress, [0, 1], ["-3%", "3%"]);
  const yCard = useTransform(scrollYProgress, [0, 1], ["14%", "-14%"]);

  return (
    <section
      ref={ref}
      id="about"
      className="paper-texture relative overflow-hidden bg-cream py-20 sm:py-28 lg:py-32"
    >
      {/* Poster shapes */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-52 -top-24 hidden h-80 w-80 rounded-full border-2 border-ink bg-marigold lg:block sm:h-96 sm:w-96"
      >
        <ShapeFill pattern="dots" tone="ink">
          <span className="-translate-x-24 translate-y-6 -rotate-12 select-none text-center font-display text-4xl font-black uppercase italic leading-[0.85] tracking-tight text-ink/35 sm:text-5xl">
            Est.
            <br />
            2024
          </span>
        </ShapeFill>
      </div>
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-14 bottom-10 h-40 w-40 rotate-12 rounded-[32px] border-2 border-ink bg-pistachio sm:h-52 sm:w-52"
      >
        <ShapeFill pattern="stripes" tone="ink">
          <Coffee
            className="h-1/2 w-1/2 translate-x-3 -rotate-12 text-ink/35"
            strokeWidth={2.2}
            aria-hidden="true"
          />
        </ShapeFill>
      </div>
      <div
        aria-hidden="true"
        className="bg-dots pointer-events-none absolute left-6 top-8 h-32 w-32 opacity-70 sm:left-10 sm:top-10"
      />

      <div className="relative mx-auto grid w-full max-w-6xl items-center gap-16 px-5 sm:px-8 lg:grid-cols-12 lg:gap-14">
        {/* Photo collage */}
        <div className="relative lg:col-span-6">
          <motion.div style={{ y: yMain }}>
            <div className="relative">
              {/* Offset colour block behind the photo */}
              <div
                aria-hidden="true"
                className="absolute -left-3 -top-3 h-full w-full rounded-[26px] border-2 border-ink bg-pistachio sm:-left-4 sm:-top-4"
              />
              <ImageReveal className="relative aspect-[4/3] w-full rounded-[26px] border-2 border-ink bg-sand shadow-pop-lg">
                <Image
                  src="/images/story-interior.jpg"
                  alt="Inside Cafe Corner — wooden tables and chairs, a green feature wall and shelves of plants"
                  fill
                  sizes="(min-width: 1024px) 560px, 100vw"
                  className="photo-rich object-cover"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-ink/45 via-transparent to-transparent"
                />
                <span className="absolute left-4 top-4 inline-flex -rotate-2 items-center gap-1.5 rounded-full border-2 border-ink bg-marigold px-3.5 py-1.5 text-[10px] font-extrabold uppercase tracking-[0.18em] text-ink shadow-[3px_3px_0_0_#1e120b]">
                  Since 10 May 2024
                </span>
                <span className="absolute -left-2 bottom-6 inline-flex -rotate-[5deg] items-center rounded-xl border-2 border-ink bg-tomato px-3.5 py-2 font-display text-base font-black leading-none text-cream shadow-[4px_4px_0_0_#1e120b] sm:text-lg">
                  North Andar St.
                </span>
              </ImageReveal>
            </div>
          </motion.div>

          {/* Overlapping filter-coffee polaroid */}
          <motion.div
            style={{ y: yCard }}
            className="absolute -bottom-12 right-3 w-32 sm:-bottom-14 sm:right-6 sm:w-44 lg:-right-4 lg:w-48"
          >
            <div className="rotate-[4deg] rounded-[20px] border-2 border-ink bg-paper p-1.5 shadow-[6px_6px_0_0_#e8452c]">
              <div className="relative aspect-[4/5] overflow-hidden rounded-[13px]">
                <Image
                  src="/images/story-coffee.jpg"
                  alt="Frothy South Indian filter coffee served in a brass davara and tumbler"
                  fill
                  sizes="(min-width: 640px) 192px, 128px"
                  className="photo-rich object-cover"
                />
              </div>
            </div>
          </motion.div>
        </div>

        {/* Copy */}
        <div className="mt-8 lg:col-span-6 lg:mt-0 lg:pl-2">
          <FadeUp>
            <Eyebrow>{story.eyebrow}</Eyebrow>
          </FadeUp>

          <FadeUp delay={0.05}>
            <h2 className="mt-5 font-display text-[2.6rem] font-black leading-[0.95] tracking-tight text-ink sm:text-5xl lg:text-[3.4rem]">
              <Accent text={story.heading} phrase="." className="text-tomato" />
            </h2>
          </FadeUp>

          <FadeUp
            delay={0.1}
            className="mt-6 space-y-4 text-[15.5px] font-medium leading-relaxed text-ink/80 sm:text-[17px]"
          >
            <p>{story.paragraphs[0]}</p>
            <p>{story.paragraphs[1]}</p>
          </FadeUp>

          <FadeUp delay={0.12}>
            <blockquote className="relative my-7 -rotate-[0.6deg] rounded-[20px] border-2 border-ink bg-marigold px-5 py-5 pr-10 shadow-pop-sm sm:px-6">
              <span
                aria-hidden="true"
                className="pointer-events-none absolute -top-3 right-4 font-display text-7xl font-black leading-none text-ink/20"
              >
                ”
              </span>
              <p className="relative font-display text-xl font-bold italic leading-snug text-ink sm:text-[23px]">
                {story.quote}
              </p>
            </blockquote>
          </FadeUp>

          <FadeUp delay={0.15} className="text-[15.5px] font-medium leading-relaxed text-ink/80 sm:text-[17px]">
            <p>{story.paragraphs[2]}</p>
          </FadeUp>

          {/* Poster stat tiles */}
          <div className="mt-9 grid grid-cols-3 gap-2.5 sm:gap-4">
            <FadeUp>
              <div className="-rotate-1 rounded-2xl border-2 border-ink bg-ink p-3 text-cream shadow-[4px_4px_0_0_#f8a81a] sm:p-4">
                <div className="font-display text-[1.7rem] font-black leading-none text-marigold sm:text-[2.5rem]">
                  <Counter to={2024} from={2000} />
                </div>
                <div className="mt-2 text-[9.5px] font-extrabold uppercase leading-snug tracking-[0.12em] text-cream/75 sm:text-[10.5px]">
                  The year our corner opened
                </div>
              </div>
            </FadeUp>
            <FadeUp delay={0.08}>
              <div className="rotate-1 rounded-2xl border-2 border-ink bg-pistachio p-3 text-ink shadow-pop-sm sm:p-4">
                <div className="font-display text-[1.7rem] font-black leading-none sm:text-[2.5rem]">
                  <Counter to={7} duration={1.2} />
                  <span className="ml-1 text-base italic text-tomato-deep sm:text-xl">days</span>
                </div>
                <div className="mt-2 text-[9.5px] font-extrabold uppercase leading-snug tracking-[0.12em] text-ink/70 sm:text-[10.5px]">
                  Open every week
                </div>
              </div>
            </FadeUp>
            <FadeUp delay={0.16}>
              <div className="-rotate-1 rounded-2xl border-2 border-ink bg-marigold p-3 text-ink shadow-pop-sm sm:p-4">
                <div className="flex items-center gap-2">
                  <span className="flex h-8 w-8 items-center justify-center rounded-xl border-2 border-ink bg-cream sm:h-10 sm:w-10">
                    <Wifi className="h-4 w-4 sm:h-5 sm:w-5" aria-hidden="true" />
                  </span>
                  <span className="flex h-8 w-8 items-center justify-center rounded-xl border-2 border-ink bg-cream sm:h-10 sm:w-10">
                    <Zap className="h-4 w-4 sm:h-5 sm:w-5" aria-hidden="true" />
                  </span>
                </div>
                <div className="mt-2 text-[9.5px] font-extrabold uppercase leading-snug tracking-[0.12em] text-ink/75 sm:text-[10.5px]">
                  Free Wi-Fi &amp; charging
                </div>
              </div>
            </FadeUp>
          </div>
        </div>
      </div>
    </section>
  );
}
