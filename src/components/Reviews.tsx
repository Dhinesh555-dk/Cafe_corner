"use client";

import { useCallback, useEffect, useState } from "react";
import useEmblaCarousel from "embla-carousel-react";
import Autoplay from "embla-carousel-autoplay";
import { ArrowUpRight, ChevronLeft, ChevronRight, Heart, Star } from "lucide-react";
import { reviews, site } from "@/content/site";
import { Accent, Eyebrow, ShapeFill } from "./Brand";
import { FadeUp } from "./Reveal";

function initials(name: string) {
  return name
    .split(" ")
    .map((part) => part[0])
    .slice(0, 2)
    .join("")
    .toUpperCase();
}

/** Colour-coded poster strips for the review cards. */
const CARD_TONES = [
  { strip: "bg-marigold", star: "fill-ink text-ink" },
  { strip: "bg-teal", star: "fill-marigold text-marigold" },
  { strip: "bg-pink", star: "fill-ink text-ink" },
  { strip: "bg-tomato", star: "fill-marigold text-marigold" },
  { strip: "bg-pistachio", star: "fill-ink text-ink" },
] as const;

export default function Reviews() {
  const [emblaRef, emblaApi] = useEmblaCarousel(
    { loop: true, align: "start", slidesToScroll: 1 },
    [Autoplay({ delay: 5200, stopOnMouseEnter: true, stopOnInteraction: false })],
  );
  const [selected, setSelected] = useState(0);
  const [snaps, setSnaps] = useState<number[]>([]);

  const onSelect = useCallback(() => {
    if (!emblaApi) return;
    setSelected(emblaApi.selectedScrollSnap());
  }, [emblaApi]);

  useEffect(() => {
    if (!emblaApi) return;
    const sync = () => {
      setSnaps(emblaApi.scrollSnapList());
      setSelected(emblaApi.selectedScrollSnap());
    };
    sync();
    emblaApi.on("select", onSelect).on("reInit", sync);
    return () => {
      emblaApi.off("select", onSelect).off("reInit", sync);
    };
  }, [emblaApi, onSelect]);

  return (
    <section id="reviews" className="relative overflow-hidden bg-paper py-20 sm:py-28">
      {/* Poster backdrop */}
      <div aria-hidden="true" className="bg-dots-soft pointer-events-none absolute inset-0 opacity-70" />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-28 top-10 hidden h-72 w-72 rounded-full border-2 border-ink bg-pink/60 min-[1440px]:block"
      >
        <ShapeFill pattern="stripes" tone="ink">
          <span className="-translate-x-14 -rotate-12 select-none font-display text-5xl font-black uppercase italic leading-none tracking-tight text-ink/30">
            Loved
          </span>
        </ShapeFill>
      </div>
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-10 bottom-10 h-36 w-36 rotate-12 rounded-[28px] border-2 border-ink bg-marigold sm:h-44 sm:w-44"
      >
        <ShapeFill pattern="dots" tone="ink">
          <Heart
            className="h-1/2 w-1/2 translate-x-3 -rotate-12 text-ink/35"
            strokeWidth={2.4}
            aria-hidden="true"
          />
        </ShapeFill>
      </div>
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-6 top-4 select-none font-display text-[220px] font-black leading-none text-tomato/12 sm:text-[300px]"
      >
        ”
      </div>

      <div className="relative mx-auto w-full max-w-6xl px-5 sm:px-8">
        <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <FadeUp>
              <Eyebrow>{reviews.eyebrow}</Eyebrow>
            </FadeUp>
            <FadeUp delay={0.05}>
              <h2 className="mt-5 font-display text-4xl font-black leading-[0.98] tracking-tight text-ink sm:text-5xl">
                <Accent
                  text={reviews.heading}
                  phrase="say."
                  className="italic text-tomato"
                />
              </h2>
            </FadeUp>
          </div>

          <FadeUp delay={0.1} className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={() => emblaApi?.scrollPrev()}
              aria-label="Previous review"
              className="press flex h-11 w-11 items-center justify-center rounded-full border-2 border-ink bg-paper text-ink shadow-pop-sm hover:bg-marigold"
            >
              <ChevronLeft className="h-5 w-5" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={() => emblaApi?.scrollNext()}
              aria-label="Next review"
              className="press flex h-11 w-11 items-center justify-center rounded-full border-2 border-ink bg-paper text-ink shadow-pop-sm hover:bg-marigold"
            >
              <ChevronRight className="h-5 w-5" aria-hidden="true" />
            </button>
          </FadeUp>
        </div>

        <FadeUp delay={0.12} className="mt-10">
          <div className="overflow-hidden px-1 py-2" ref={emblaRef}>
            <div className="flex touch-pan-y">
              {reviews.items.map((review, index) => {
                const tone = CARD_TONES[index % CARD_TONES.length];
                return (
                  <article
                    key={review.name}
                    className="min-w-0 flex-[0_0_86%] pr-4 sm:flex-[0_0_56%] sm:pr-5 lg:flex-[0_0_43%]"
                  >
                    <div
                      className={`flex h-full flex-col overflow-hidden rounded-[24px] border-2 border-ink bg-paper shadow-pop transition-transform duration-300 hover:-translate-y-1.5 ${
                        index % 2 === 1 ? "rotate-[0.6deg]" : "-rotate-[0.5deg]"
                      }`}
                    >
                      {/* Colour strip header */}
                      <div
                        className={`flex items-center justify-between gap-3 border-b-2 border-ink px-6 py-4 ${tone.strip}`}
                      >
                        <div
                          className="flex items-center gap-1"
                          role="img"
                          aria-label={`${review.rating} out of 5 stars`}
                        >
                          {Array.from({ length: review.rating }).map((_, starIndex) => (
                            <Star
                              key={starIndex}
                              className={`h-4 w-4 ${tone.star}`}
                              aria-hidden="true"
                            />
                          ))}
                        </div>
                        <span className="rounded-full border-2 border-ink bg-cream px-3 py-1 text-[10px] font-extrabold uppercase tracking-[0.14em] text-ink">
                          {review.source}
                        </span>
                      </div>

                      <div className="flex flex-1 flex-col p-6 sm:p-7">
                        <blockquote className="flex-1 font-display text-[20px] font-bold leading-[1.42] tracking-tight text-ink sm:text-[22px]">
                          “{review.quote}”
                        </blockquote>

                        <footer className="mt-6 flex items-center gap-3 border-t-2 border-dashed border-ink/20 pt-5">
                          <span
                            aria-hidden="true"
                            className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border-2 border-ink bg-ink font-display text-sm font-black text-marigold"
                          >
                            {initials(review.name)}
                          </span>
                          <div>
                            <div className="text-sm font-extrabold text-ink">{review.name}</div>
                            <div className="text-xs font-semibold text-ink/60">Google review</div>
                          </div>
                        </footer>
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>
          </div>
        </FadeUp>

        <FadeUp delay={0.15}>
          <div className="mt-9 flex flex-col items-start justify-between gap-5 sm:flex-row sm:items-center">
            <div className="flex items-center gap-2" role="group" aria-label="Choose review">
              {snaps.map((_, index) => (
                <button
                  key={index}
                  type="button"
                  onClick={() => emblaApi?.scrollTo(index)}
                  aria-label={`Show review ${index + 1} of ${snaps.length}`}
                  aria-current={selected === index ? "true" : undefined}
                  className={`h-2.5 rounded-full border-2 border-ink transition-all duration-500 ${
                    selected === index
                      ? "w-8 bg-tomato"
                      : "w-2.5 bg-cream hover:bg-marigold"
                  }`}
                />
              ))}
            </div>

            <a
              href={site.links.googleReviews}
              target="_blank"
              rel="noopener noreferrer"
              className="press group inline-flex items-center gap-2 rounded-full border-2 border-ink bg-ink px-5 py-3 text-sm font-extrabold text-cream shadow-pop-marigold hover:bg-tomato-deep"
            >
              <Star className="h-4 w-4 fill-marigold text-marigold" aria-hidden="true" />
              {reviews.cta}
              <ArrowUpRight
                className="h-4 w-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                aria-hidden="true"
              />
            </a>
          </div>
        </FadeUp>
      </div>
    </section>
  );
}
