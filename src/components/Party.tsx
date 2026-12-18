"use client";

import Image from "next/image";
import { useRef, useState, type MouseEvent } from "react";
import { motion, useScroll, useTransform } from "motion/react";
import { CalendarDays, Check, Sparkles, Users } from "lucide-react";
import { party, site, whatsappLink } from "@/content/site";
import { Accent, Eyebrow, ShapeFill, WhatsAppIcon } from "./Brand";
import { FadeUp, ImageReveal } from "./Reveal";

const chipBase =
  "rounded-full border-2 px-4 py-2.5 text-[13px] font-extrabold transition-all duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-marigold";

export default function Party() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const yGallery = useTransform(scrollYProgress, [0, 1], ["-4%", "4%"]);

  const [occasion, setOccasion] = useState<string>(party.occasions[0]);
  const [guests, setGuests] = useState<string>(party.guestOptions[1]);
  const [date, setDate] = useState("");

  const prettyDate = (() => {
    if (!date) return "";
    const parsed = new Date(`${date}T12:00:00`);
    if (Number.isNaN(parsed.getTime())) return date;
    return parsed.toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" });
  })();

  const message = [
    "Hi Cafe Corner! I’d like to enquire about the party space.",
    `Occasion: ${occasion}`,
    `Guests: ${guests}`,
    prettyDate ? `Preferred date: ${prettyDate}` : null,
  ]
    .filter(Boolean)
    .join("\n");

  const handleSend = (event: MouseEvent<HTMLAnchorElement>) => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const rect = event.currentTarget.getBoundingClientRect();
    const x = (rect.left + rect.width / 2) / window.innerWidth;
    const y = (rect.top + rect.height / 2) / window.innerHeight;
    const colors = ["#f8a81a", "#e8452c", "#c2db63", "#fff4dd", "#f36d8e", "#0f7772"];
    void import("canvas-confetti")
      .then(({ default: confetti }) => {
        confetti({
          particleCount: 60,
          spread: 64,
          startVelocity: 36,
          scalar: 0.9,
          ticks: 150,
          origin: { x, y },
          colors,
          disableForReducedMotion: true,
        });
        confetti({
          particleCount: 26,
          spread: 100,
          startVelocity: 24,
          scalar: 0.65,
          ticks: 120,
          origin: { x, y },
          colors,
          disableForReducedMotion: true,
        });
      })
      .catch(() => {
        /* confetti is a nice-to-have */
      });
  };

  return (
    <section
      ref={ref}
      id="party"
      className="paper-texture relative overflow-hidden bg-cream py-20 sm:py-28"
    >
      {/* Poster shapes */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-28 top-24 hidden h-64 w-64 rounded-full border-2 border-ink bg-marigold/80 min-[1400px]:block"
      >
        <ShapeFill pattern="stripes" tone="ink">
          <span className="translate-x-14 -rotate-[10deg] select-none font-display text-4xl font-black uppercase italic leading-none tracking-tight text-ink/35">
            Party
          </span>
        </ShapeFill>
      </div>
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-16 top-10 hidden h-48 w-48 rotate-12 rounded-[36px] border-2 border-ink bg-pink shadow-[4px_4px_0_0_#1e120b] lg:block xl:h-56 xl:w-56"
      >
        <ShapeFill pattern="dots" tone="ink">
          <Sparkles
            className="h-1/2 w-1/2 -translate-x-8 text-ink/35"
            strokeWidth={2.2}
            aria-hidden="true"
          />
        </ShapeFill>
      </div>

      <div className="relative mx-auto grid w-full max-w-6xl gap-12 px-5 sm:px-8 lg:grid-cols-12 lg:gap-10">
        {/* Left: story + gallery */}
        <div className="lg:col-span-7">
          <FadeUp>
            <Eyebrow>{party.eyebrow}</Eyebrow>
          </FadeUp>
          <FadeUp delay={0.05}>
            <h2 className="mt-5 max-w-2xl font-display text-[2.6rem] font-black leading-[0.94] tracking-tight text-ink sm:text-5xl">
              <Accent text={party.heading} phrase="perfect corner." className="italic text-tomato" />
            </h2>
          </FadeUp>
          <FadeUp delay={0.1}>
            <p className="mt-5 max-w-xl text-[15.5px] font-medium leading-relaxed text-ink/80 sm:text-[17px]">
              {party.body}
            </p>
          </FadeUp>

          <FadeUp delay={0.14}>
            <ul className="mt-6 flex flex-wrap gap-2.5">
              {party.features.map((feature) => (
                <li
                  key={feature}
                  className="inline-flex items-center gap-1.5 rounded-full border-2 border-ink bg-paper px-4 py-2 text-[13px] font-extrabold text-ink shadow-[3px_3px_0_0_#1e120b]"
                >
                  <Check className="h-4 w-4 text-tomato" strokeWidth={3} aria-hidden="true" />
                  {feature}
                </li>
              ))}
            </ul>
          </FadeUp>

          {/* Real celebration gallery in tilted poster frames */}
          <motion.div style={{ y: yGallery }} className="mt-9">
            <div className="grid grid-cols-5 gap-3.5 sm:gap-4">
              <ImageReveal className="relative col-span-3 aspect-[3/4.3] rounded-[24px] border-2 border-ink bg-paper shadow-[8px_8px_0_0_#f8a81a]">
                <Image
                  src={party.images[0].src}
                  alt={party.images[0].alt}
                  fill
                  sizes="(min-width: 1024px) 330px, 55vw"
                  className="photo-rich object-cover"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-ink/80 via-ink/10 to-transparent"
                />
                <span className="absolute right-3 top-3 rotate-3 rounded-full border-2 border-ink bg-marigold px-3 py-1 text-[9.5px] font-extrabold uppercase tracking-[0.14em] text-ink shadow-[2px_2px_0_0_#1e120b]">
                  Real parties
                </span>
                <p className="absolute inset-x-4 bottom-4 font-display text-lg font-bold italic leading-snug text-cream sm:text-xl">
                  Real celebrations, right here at the corner.
                </p>
              </ImageReveal>

              <div className="col-span-2 flex flex-col gap-3.5 sm:gap-4">
                <ImageReveal
                  delay={0.1}
                  className="relative aspect-square rotate-[1.5deg] rounded-[20px] border-2 border-ink bg-paper shadow-[6px_6px_0_0_#0f7772]"
                >
                  <Image
                    src={party.images[1].src}
                    alt={party.images[1].alt}
                    fill
                    sizes="(min-width: 1024px) 220px, 36vw"
                    className="photo-rich object-cover"
                  />
                </ImageReveal>
                <ImageReveal
                  delay={0.18}
                  className="relative min-h-0 flex-1 -rotate-[1.5deg] rounded-[20px] border-2 border-ink bg-paper shadow-[6px_6px_0_0_#f36d8e]"
                >
                  <Image
                    src={party.images[2].src}
                    alt={party.images[2].alt}
                    fill
                    sizes="(min-width: 1024px) 220px, 36vw"
                    className="photo-rich object-cover"
                  />
                </ImageReveal>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Right: WhatsApp inquiry builder */}
        <div className="lg:col-span-5">
          <FadeUp delay={0.1} className="lg:sticky lg:top-24">
            <div className="relative overflow-hidden rounded-[28px] border-[3px] border-ink bg-ink p-6 text-cream shadow-[10px_10px_0_0_#e8452c] sm:p-8">
              <div aria-hidden="true" className="bg-dots-light pointer-events-none absolute inset-0 opacity-15" />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -right-12 -top-12 h-36 w-36 rounded-full border-2 border-ink bg-marigold"
              >
                <ShapeFill pattern="rings" tone="ink" />
              </div>
              <div className="relative">
                <p className="inline-flex items-center gap-2 rounded-full border-2 border-ink bg-marigold px-3 py-1 text-[10px] font-extrabold uppercase tracking-[0.2em] text-ink shadow-[2px_2px_0_0_#fff4dd]">
                  <span aria-hidden="true">★</span>
                  Plan your celebration
                </p>
                <h3 className="mt-4 font-display text-[30px] font-black leading-[0.95] tracking-tight sm:text-4xl">
                  Tell us your idea<span className="text-marigold">.</span>
                </h3>
                <p className="mt-2.5 text-sm font-medium leading-relaxed text-cream/70">
                  Pick a few details and we’ll open WhatsApp with your message ready to send.
                </p>

                {/* Occasion */}
                <fieldset className="mt-7">
                  <legend className="text-[10.5px] font-extrabold uppercase tracking-[0.2em] text-cream/60">
                    Occasion
                  </legend>
                  <div className="mt-3 flex flex-wrap gap-2">
                    {party.occasions.map((option) => {
                      const selected = occasion === option;
                      return (
                        <button
                          key={option}
                          type="button"
                          onClick={() => setOccasion(option)}
                          aria-pressed={selected}
                          className={`${chipBase} ${
                            selected
                              ? "border-ink bg-marigold text-ink shadow-[3px_3px_0_0_#fff4dd]"
                              : "border-cream/25 text-cream/80 hover:border-cream hover:text-cream"
                          }`}
                        >
                          {option}
                        </button>
                      );
                    })}
                  </div>
                </fieldset>

                {/* Guests */}
                <fieldset className="mt-6">
                  <legend className="flex items-center gap-1.5 text-[10.5px] font-extrabold uppercase tracking-[0.2em] text-cream/60">
                    <Users className="h-3.5 w-3.5" aria-hidden="true" />
                    Guests
                  </legend>
                  <div className="mt-3 grid grid-cols-2 gap-2">
                    {party.guestOptions.map((option) => {
                      const selected = guests === option;
                      return (
                        <button
                          key={option}
                          type="button"
                          onClick={() => setGuests(option)}
                          aria-pressed={selected}
                          className={`${chipBase} text-center ${
                            selected
                              ? "border-ink bg-marigold text-ink shadow-[3px_3px_0_0_#fff4dd]"
                              : "border-cream/25 text-cream/80 hover:border-cream hover:text-cream"
                          }`}
                        >
                          {option}
                        </button>
                      );
                    })}
                  </div>
                </fieldset>

                {/* Date */}
                <div className="mt-6">
                  <label
                    htmlFor="party-date"
                    className="flex items-center gap-1.5 text-[10.5px] font-extrabold uppercase tracking-[0.2em] text-cream/60"
                  >
                    <CalendarDays className="h-3.5 w-3.5" aria-hidden="true" />
                    Preferred date{" "}
                    <span className="font-semibold normal-case tracking-normal text-cream/40">
                      (optional)
                    </span>
                  </label>
                  <input
                    id="party-date"
                    type="date"
                    value={date}
                    onChange={(event) => setDate(event.target.value)}
                    className="mt-3 w-full rounded-2xl border-2 border-cream/25 bg-cream/5 px-4 py-3 text-sm font-semibold text-cream [color-scheme:dark] transition-colors placeholder:text-cream/40 focus:border-marigold focus:outline-none"
                  />
                </div>

                {/* Send */}
                <a
                  href={whatsappLink(site.phone.whatsapp, message)}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={handleSend}
                  className="press group mt-7 inline-flex w-full items-center justify-center gap-2.5 rounded-full border-2 border-ink bg-[#25d366] px-6 py-4 text-[15px] font-extrabold text-ink shadow-[4px_4px_0_0_#fff4dd] hover:bg-[#4be38a]"
                >
                  <WhatsAppIcon className="h-5 w-5 transition-transform duration-300 group-hover:scale-110" />
                  Send Enquiry on WhatsApp
                </a>

                <p className="mt-4 text-center text-[13px] font-medium text-cream/65">
                  Prefer to talk?{" "}
                  <a
                    href={`tel:${site.phone.tel}`}
                    className="font-extrabold text-marigold underline decoration-marigold/60 decoration-2 underline-offset-4 transition-colors hover:text-cream"
                  >
                    Call {site.phone.display}
                  </a>
                </p>
              </div>
            </div>
          </FadeUp>
        </div>
      </div>
    </section>
  );
}
