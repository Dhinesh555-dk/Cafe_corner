"use client";

import Image from "next/image";
import { useState } from "react";
import { ArrowUpRight, Clock, ExternalLink, Info, MapPin, Phone } from "lucide-react";
import { site, visit, whatsappLink } from "@/content/site";
import { Accent, Eyebrow, ShapeFill, WhatsAppIcon } from "./Brand";
import OpenBadge from "./OpenBadge";
import { FadeUp, ImageReveal } from "./Reveal";

export default function Visit() {
  const [mapLoaded, setMapLoaded] = useState(false);

  return (
    <section
      id="visit"
      className="relative overflow-hidden border-y-[3px] border-ink bg-teal py-20 text-cream sm:py-28"
    >
      {/* Poster shapes + halftone */}
      <div aria-hidden="true" className="bg-dots-light pointer-events-none absolute inset-0 opacity-25" />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-16 top-12 hidden h-64 w-64 rounded-full border-2 border-ink bg-marigold min-[1400px]:block xl:h-80 xl:w-80"
      >
        <ShapeFill pattern="rings" tone="ink">
          <span className="translate-x-1 -rotate-12 select-none font-display text-3xl font-black uppercase italic leading-none tracking-tight text-ink/35 xl:text-4xl">
            Trichy
          </span>
        </ShapeFill>
      </div>
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-14 bottom-16 h-44 w-44 rotate-12 rounded-[34px] border-2 border-ink bg-pistachio sm:h-56 sm:w-56"
      >
        <ShapeFill pattern="stripes" tone="ink">
          <span className="translate-x-6 -rotate-12 select-none font-display text-4xl font-black uppercase italic leading-none tracking-tight text-ink/35">
            Hello
          </span>
        </ShapeFill>
      </div>
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/3 top-8 h-24 w-24 rounded-full border-2 border-ink bg-pink/80"
      >
        <ShapeFill pattern="dots" tone="ink" />
      </div>

      <div className="relative mx-auto grid w-full max-w-6xl gap-12 px-5 sm:px-8 lg:grid-cols-12 lg:gap-10">
        {/* Left: details + real storefront photo */}
        <div className="lg:col-span-6">
          <FadeUp>
            <Eyebrow tone="light">{visit.eyebrow}</Eyebrow>
          </FadeUp>
          <FadeUp delay={0.05}>
            <h2 className="mt-5 font-display text-4xl font-black leading-[0.98] tracking-tight text-cream sm:text-5xl">
              <Accent
                text={visit.heading}
                phrase="."
                className="text-shadow-pop-sm text-marigold"
              />
            </h2>
          </FadeUp>

          <ul className="mt-8 space-y-6">
            <FadeUp delay={0.08}>
              <li className="flex gap-4">
                <span className="mt-0.5 flex h-12 w-12 shrink-0 -rotate-3 items-center justify-center rounded-2xl border-2 border-ink bg-marigold text-ink shadow-[3px_3px_0_0_#fff4dd]">
                  <MapPin className="h-5 w-5" strokeWidth={2.6} aria-hidden="true" />
                </span>
                <div>
                  <p className="text-[11px] font-extrabold uppercase tracking-[0.2em] text-marigold">
                    Address
                  </p>
                  <p className="mt-1 text-[15.5px] font-bold leading-relaxed text-cream">
                    {site.address.line1},
                    <br />
                    {site.address.line2}
                    <br />
                    <span className="font-semibold text-cream/75">{site.address.line3}</span>
                  </p>
                </div>
              </li>
            </FadeUp>

            <FadeUp delay={0.12}>
              <li className="flex gap-4">
                <span className="mt-0.5 flex h-12 w-12 shrink-0 rotate-2 items-center justify-center rounded-2xl border-2 border-ink bg-pistachio text-ink shadow-[3px_3px_0_0_#fff4dd]">
                  <Clock className="h-5 w-5" strokeWidth={2.6} aria-hidden="true" />
                </span>
                <div>
                  <p className="text-[11px] font-extrabold uppercase tracking-[0.2em] text-marigold">
                    Open every day
                  </p>
                  <div className="mt-2">
                    <OpenBadge
                      openMin={site.hours.openMin}
                      closeMin={site.hours.closeMin}
                      openLabel={site.hours.openLabel}
                      closeLabel={site.hours.closeLabel}
                      fallback={site.hours.label}
                    />
                  </div>
                  <p className="mt-2 text-sm font-semibold text-cream/80">
                    11:30 AM – 9:30 PM · All seven days
                  </p>
                </div>
              </li>
            </FadeUp>

            <FadeUp delay={0.16}>
              <li className="flex gap-4">
                <span className="mt-0.5 flex h-12 w-12 shrink-0 -rotate-2 items-center justify-center rounded-2xl border-2 border-ink bg-pink text-ink shadow-[3px_3px_0_0_#fff4dd]">
                  <Phone className="h-5 w-5" strokeWidth={2.6} aria-hidden="true" />
                </span>
                <div>
                  <p className="text-[11px] font-extrabold uppercase tracking-[0.2em] text-marigold">
                    Call or WhatsApp
                  </p>
                  <a
                    href={`tel:${site.phone.tel}`}
                    className="mt-1 inline-block font-display text-2xl font-black tracking-tight text-cream underline decoration-marigold decoration-4 underline-offset-[6px] transition-colors hover:text-marigold"
                  >
                    {site.phone.display}
                  </a>
                </div>
              </li>
            </FadeUp>
          </ul>

          <FadeUp delay={0.18}>
            <p className="mt-7 flex items-start gap-2.5 rounded-2xl border-2 border-ink bg-teal-deep px-4 py-3.5 text-sm font-medium leading-relaxed text-cream/90 shadow-[4px_4px_0_0_#1e120b]">
              <Info className="mt-0.5 h-4 w-4 shrink-0 text-marigold" aria-hidden="true" />
              {visit.note}
            </p>
          </FadeUp>

          <FadeUp delay={0.2}>
            <div className="mt-7 flex flex-wrap items-center gap-3.5">
              <a
                href={whatsappLink(site.phone.whatsapp, visit.whatsappMessage)}
                target="_blank"
                rel="noopener noreferrer"
                className="press group inline-flex items-center gap-2.5 rounded-full border-2 border-ink bg-[#25d366] px-6 py-3.5 text-sm font-extrabold text-ink shadow-[4px_4px_0_0_#fff4dd] hover:bg-[#4be38a]"
              >
                <WhatsAppIcon className="h-5 w-5 transition-transform duration-300 group-hover:scale-110" />
                Chat on WhatsApp
              </a>
              <a
                href={`tel:${site.phone.tel}`}
                className="press inline-flex items-center gap-2 rounded-full border-2 border-ink bg-cream px-6 py-3.5 text-sm font-extrabold text-ink shadow-[4px_4px_0_0_#f8a81a] hover:bg-marigold"
              >
                <Phone className="h-4 w-4" aria-hidden="true" />
                {visit.callLabel}: {site.phone.display}
              </a>
            </div>
          </FadeUp>

          {/* Real storefront in a tilted poster frame */}
          <FadeUp delay={0.1} className="mt-10">
            <div className="-rotate-[1deg] rounded-[28px] border-[3px] border-ink bg-paper p-2 shadow-[8px_8px_0_0_#f8a81a]">
              <ImageReveal className="relative aspect-[3/2] rounded-[20px]">
                <Image
                  src="/images/story-exterior.jpg"
                  alt="Cafe Corner storefront at night — the red neon sign glowing above the glass windows on North Andar Street"
                  fill
                  sizes="(min-width: 1024px) 560px, 100vw"
                  className="photo-rich object-cover"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-ink/80 via-ink/10 to-transparent"
                />
                <span className="absolute left-4 top-4 -rotate-2 rounded-full border-2 border-ink bg-tomato px-3.5 py-1.5 text-[10px] font-extrabold uppercase tracking-[0.18em] text-cream shadow-[3px_3px_0_0_#1e120b]">
                  Real storefront
                </span>
                <p className="absolute inset-x-5 bottom-4 font-display text-lg font-black italic text-cream sm:text-xl">
                  Look for the glow on North Andar Street.
                </p>
              </ImageReveal>
            </div>
          </FadeUp>
        </div>

        {/* Right: lazy map in a chunky poster frame */}
        <div className="lg:col-span-6">
          <FadeUp delay={0.1} className="lg:sticky lg:top-24">
            <div className="rotate-[0.6deg] rounded-[30px] border-[3px] border-ink bg-paper p-2 shadow-[8px_8px_0_0_#f8a81a]">
              <div className="relative h-[430px] overflow-hidden rounded-[21px] border-2 border-ink bg-[#f6e8cf] sm:h-[520px] lg:h-[628px]">
                {mapLoaded ? (
                  <iframe
                    src={site.links.mapEmbed}
                    title={visit.mapTitle}
                    loading="lazy"
                    allowFullScreen
                    referrerPolicy="no-referrer-when-downgrade"
                    className="absolute inset-0 h-full w-full border-0"
                  />
                ) : (
                  <div className="absolute inset-0 flex flex-col items-center justify-center gap-4 p-8 text-center text-ink">
                    {/* Stylised poster map backdrop */}
                    <div
                      aria-hidden="true"
                      className="absolute inset-0 opacity-80"
                      style={{
                        backgroundImage:
                          "linear-gradient(rgba(30,18,11,0.08) 1.5px, transparent 1.5px), linear-gradient(90deg, rgba(30,18,11,0.08) 1.5px, transparent 1.5px)",
                        backgroundSize: "46px 46px",
                      }}
                    />
                    <div
                      aria-hidden="true"
                      className="absolute -left-10 top-1/3 h-12 w-[130%] -rotate-12 border-y-2 border-ink/25 bg-paper/90"
                    />
                    <div
                      aria-hidden="true"
                      className="absolute left-1/4 top-0 h-[130%] w-9 rotate-[18deg] border-x-2 border-ink/15 bg-teal/20"
                    />
                    <div
                      aria-hidden="true"
                      className="absolute -right-8 bottom-10 h-32 w-32 rounded-full border-2 border-ink/20 bg-pistachio/70"
                    />
                    <div
                      aria-hidden="true"
                      className="absolute inset-0 bg-[radial-gradient(circle_at_50%_42%,rgba(248,168,26,0.35),transparent_58%)]"
                    />

                    <div className="relative">
                      <span className="relative mx-auto flex h-16 w-16 items-center justify-center rounded-full border-2 border-ink bg-tomato text-cream shadow-[4px_4px_0_0_#1e120b]">
                        <span
                          aria-hidden="true"
                          className="ping-dot absolute inset-0 rounded-full bg-tomato/50"
                        />
                        <MapPin className="relative h-7 w-7" strokeWidth={2.6} aria-hidden="true" />
                      </span>
                      <p className="mt-5 text-[11px] font-extrabold uppercase tracking-[0.24em] text-tomato-deep">
                        You’ll find us here
                      </p>
                      <p className="mt-2 font-display text-2xl font-black tracking-tight text-ink">
                        Cafe Corner
                      </p>
                      <p className="mx-auto mt-1.5 max-w-[260px] text-sm font-medium leading-relaxed text-ink/70">
                        {site.address.full}
                      </p>

                      <div className="mt-6 flex flex-col items-center justify-center gap-3 sm:flex-row">
                        <button
                          type="button"
                          onClick={() => setMapLoaded(true)}
                          className="press inline-flex items-center gap-2 rounded-full border-2 border-ink bg-ink px-5 py-3 text-sm font-extrabold text-cream shadow-[3px_3px_0_0_#f8a81a] hover:bg-tomato-deep"
                        >
                          <MapPin className="h-4 w-4 text-marigold" aria-hidden="true" />
                          Load interactive map
                        </button>
                        <a
                          href={site.links.directions}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="press group inline-flex items-center gap-1.5 rounded-full border-2 border-ink bg-cream px-5 py-3 text-sm font-extrabold text-ink shadow-[3px_3px_0_0_#1e120b] hover:bg-marigold"
                        >
                          Get directions
                          <ExternalLink
                            className="h-4 w-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                            aria-hidden="true"
                          />
                        </a>
                      </div>
                    </div>
                  </div>
                )}

                {mapLoaded && (
                  <div className="pointer-events-none absolute inset-x-3 bottom-3 flex flex-wrap items-center justify-between gap-3 rounded-2xl border-2 border-ink bg-paper/95 px-4 py-3 text-ink shadow-[4px_4px_0_0_#1e120b] backdrop-blur-md sm:inset-x-4 sm:bottom-4">
                    <div className="min-w-0">
                      <p className="font-display text-base font-black leading-tight text-ink">
                        Cafe Corner
                      </p>
                      <p className="truncate text-xs font-medium text-ink/65">{site.address.full}</p>
                    </div>
                    <a
                      href={site.links.directions}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="press pointer-events-auto inline-flex items-center gap-1.5 rounded-full border-2 border-ink bg-ink px-4 py-2.5 text-xs font-extrabold text-cream shadow-[3px_3px_0_0_#f8a81a] hover:bg-tomato-deep"
                    >
                      Directions
                      <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </a>
                  </div>
                )}
              </div>
            </div>
          </FadeUp>
        </div>
      </div>
    </section>
  );
}
