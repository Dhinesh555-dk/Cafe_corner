import { ArrowRight, ArrowUpRight, MapPin, Phone } from "lucide-react";
import { navLinks, site, visit, whatsappLink } from "@/content/site";
import { CupMark, ShapeFill, WhatsAppIcon } from "./Brand";

/**
 * @param homeBase Prefix for homepage anchors — pass "/" on other pages
 *   (e.g. /menu) so links such as "#visit" resolve to "/#visit".
 */
export default function Footer({ homeBase = "" }: { homeBase?: string }) {
  return (
    <footer className="relative overflow-hidden bg-ink text-cream">
      {/* Colour stripe along the top edge */}
      <div aria-hidden="true" className="flex h-3 w-full border-b-2 border-ink">
        <span className="flex-1 bg-marigold" />
        <span className="flex-1 bg-tomato" />
        <span className="flex-1 bg-teal" />
        <span className="flex-1 bg-pistachio" />
        <span className="flex-1 bg-pink" />
      </div>

      <div aria-hidden="true" className="bg-dots-light pointer-events-none absolute inset-0 opacity-15" />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 top-24 hidden h-60 w-60 rounded-full border-2 border-marigold/30 min-[1400px]:block"
      >
        <ShapeFill pattern="rings" tone="cream">
          <span className="-translate-x-12 -rotate-12 select-none font-display text-4xl font-black uppercase italic leading-none tracking-tight text-cream/20">
            Hello!
          </span>
        </ShapeFill>
      </div>
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-16 bottom-24 h-48 w-48 rotate-12 rounded-[36px] border-2 border-tomato/30"
      >
        <ShapeFill pattern="dots" tone="cream" />
      </div>

      <div className="relative mx-auto w-full max-w-6xl px-5 pb-8 pt-16 sm:px-8 sm:pt-20">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-8">
          {/* Brand */}
          <div className="lg:col-span-5">
            <a
              href={`${homeBase}#top`}
              className="group inline-flex items-center gap-3"
              aria-label={homeBase ? "Cafe Corner — home" : "Cafe Corner — back to top"}
            >
              <CupMark
                tone="light"
                className="h-12 w-12 transition-transform duration-500 group-hover:-rotate-6"
              />
              <span className="flex flex-col leading-none">
                <span className="font-display text-2xl font-black tracking-tight text-cream">
                  Cafe Corner
                </span>
                <span className="mt-1.5 text-[9px] font-extrabold uppercase tracking-[0.26em] text-marigold">
                  Trichy · Est. 2024
                </span>
              </span>
            </a>
            <p className="mt-7 max-w-md font-display text-3xl font-black leading-[1.05] tracking-tight text-cream sm:text-4xl">
              See you at <span className="italic text-marigold">the corner.</span>
            </p>
            <p className="mt-4 max-w-sm text-sm font-medium leading-relaxed text-cream/65">
              {site.tagline}. Filter coffee, good food and warm hospitality on North Andar
              Street, Trichy.
            </p>
          </div>

          {/* Explore */}
          <div className="lg:col-span-3">
            <h3 className="inline-flex -rotate-1 items-center gap-1.5 rounded-full border-2 border-ink bg-marigold px-3 py-1 text-[10px] font-extrabold uppercase tracking-[0.22em] text-ink shadow-[3px_3px_0_0_#fff4dd]">
              Explore
            </h3>
            <ul className="mt-5 space-y-3 text-[15px] font-bold">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <a
                    href={`${homeBase}${link.href}`}
                    className="text-cream/80 transition-colors hover:text-marigold"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
              <li>
                <a
                  href={site.links.menu}
                  className="inline-flex items-center gap-1 text-marigold transition-colors hover:text-cream"
                >
                  Full menu
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              </li>
            </ul>
          </div>

          {/* Visit */}
          <div className="lg:col-span-4">
            <h3 className="inline-flex rotate-1 items-center gap-1.5 rounded-full border-2 border-ink bg-pistachio px-3 py-1 text-[10px] font-extrabold uppercase tracking-[0.22em] text-ink shadow-[3px_3px_0_0_#fff4dd]">
              Visit us
            </h3>
            <ul className="mt-5 space-y-3.5 text-sm font-semibold text-cream/80">
              <li className="flex gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-marigold" aria-hidden="true" />
                <span>
                  {site.address.line1}, {site.address.line2}, {site.address.line3}
                </span>
              </li>
              <li className="flex gap-2.5">
                <Phone className="mt-0.5 h-4 w-4 shrink-0 text-marigold" aria-hidden="true" />
                <a href={`tel:${site.phone.tel}`} className="transition-colors hover:text-marigold">
                  {site.phone.display}
                </a>
              </li>
              <li className="pl-[26px] text-cream/60">{site.hours.label}</li>
            </ul>

            <div className="mt-5 flex flex-wrap gap-2.5">
              <a
                href={site.links.googleReviews}
                target="_blank"
                rel="noopener noreferrer"
                className="press inline-flex items-center gap-1.5 rounded-full border-2 border-cream/30 bg-cream/5 px-4 py-2 text-xs font-extrabold text-cream transition-colors hover:border-marigold hover:bg-marigold hover:text-ink"
              >
                Rate us on Google
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
              <a
                href={whatsappLink(site.phone.whatsapp, visit.whatsappMessage)}
                target="_blank"
                rel="noopener noreferrer"
                className="press inline-flex items-center gap-1.5 rounded-full border-2 border-cream/30 bg-cream/5 px-4 py-2 text-xs font-extrabold text-cream transition-colors hover:border-marigold hover:bg-marigold hover:text-ink"
              >
                <WhatsAppIcon className="h-3.5 w-3.5" />
                WhatsApp
              </a>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-14 flex flex-col gap-3 border-t-2 border-dashed border-cream/20 pt-6 text-[13px] font-medium text-cream/60 sm:flex-row sm:flex-wrap sm:items-center sm:justify-between">
          <p>© 2026 Cafe Corner · 114, North Andar Street, Trichy – 620012</p>
          <p>
            Powered by{" "}
            <a
              href={site.links.credit.url}
              target="_blank"
              rel="noopener noreferrer"
              className="font-extrabold text-cream/85 underline decoration-marigold decoration-2 underline-offset-4 transition-colors hover:text-marigold"
            >
              {site.links.credit.name}
            </a>
          </p>
        </div>
      </div>

      {/* Oversized poster wordmark */}
      <div
        aria-hidden="true"
        className="pointer-events-none select-none overflow-hidden text-center"
      >
        <p className="whitespace-nowrap pb-[0.06em] font-display text-[16vw] font-black leading-[0.84] tracking-[-0.055em] text-marigold">
          Cafe <span className="italic text-tomato">Corner</span>
        </p>
      </div>
    </footer>
  );
}
