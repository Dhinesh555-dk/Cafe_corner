import { ArrowRight, Star } from "lucide-react";
import { coffeeSpotlight, site } from "@/content/site";
import { menuSections } from "@/content/menu";
import { Accent, Eyebrow, IrishCup, ShapeFill } from "./Brand";
import { FadeUp } from "./Reveal";

const HOT_SECTION = menuSections.find((section) => section.id === "hot-beverages");
const IRISH_COFFEE = HOT_SECTION?.items.find((item) => item.name === "Irish Coffee");

/**
 * Poster band for the Irish Coffee (₹50) from the Hot Beverages section,
 * between Our Story and Menu Highlights. Prices and copy come from menu.ts.
 */
export default function CoffeeBand() {
  if (!HOT_SECTION || !IRISH_COFFEE) return null;
  const hotAnchor = `${site.links.menu}#${HOT_SECTION.id}`;

  return (
    <section
      id="coffee"
      aria-labelledby="coffee-heading"
      className="relative overflow-hidden border-y-[3px] border-ink bg-pistachio py-16 text-ink sm:py-20"
    >
      <div aria-hidden="true" className="bg-dots pointer-events-none absolute inset-0 opacity-30" />

      {/* Filled poster shapes */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-16 top-8 hidden h-56 w-56 rounded-full border-2 border-ink bg-marigold sm:block"
      >
        <ShapeFill pattern="rings" tone="ink">
          <span className="translate-x-8 -rotate-12 select-none font-display text-4xl font-black uppercase italic leading-none tracking-tight text-ink/35">
            Hot
          </span>
        </ShapeFill>
      </div>
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-14 bottom-8 hidden h-52 w-52 rotate-6 rounded-[36px] border-2 border-ink bg-pink sm:block"
      >
        <ShapeFill pattern="stripes" tone="ink">
          <span className="-translate-x-10 rotate-6 select-none font-display text-3xl font-black uppercase italic leading-none tracking-tight text-ink/35">
            Creamy
          </span>
        </ShapeFill>
      </div>

      <div className="relative mx-auto grid w-full max-w-6xl items-center gap-12 px-5 sm:px-8 lg:grid-cols-12 lg:gap-10">
        {/* Animated Irish Coffee poster card */}
        <FadeUp className="lg:col-span-5">
          <div className="relative mx-auto w-full max-w-md sm:max-w-lg lg:max-w-none">
            <div className="relative -rotate-[2deg] rounded-[34px] border-[3px] border-ink bg-cream p-4 shadow-pop-lg sm:p-5">
              <div className="bg-dots relative flex items-center justify-center overflow-hidden rounded-[24px] border-2 border-ink bg-marigold py-9 sm:py-11">
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -right-10 -top-10 h-32 w-32 rounded-full border-2 border-ink bg-pistachio"
                >
                  <ShapeFill pattern="dots" tone="ink" />
                </div>
                <div className="animate-float-slow relative">
                  <IrishCup className="h-44 w-36 drop-shadow-[6px_6px_0_0_#1e120b] sm:h-56 sm:w-44" />
                </div>
                <span className="absolute left-4 top-4 inline-flex -rotate-3 items-center rounded-full border-2 border-ink bg-cream px-3.5 py-1.5 font-display text-2xl font-black leading-none text-ink shadow-[3px_3px_0_0_#1e120b]">
                  ₹{IRISH_COFFEE.price}
                </span>
                <span className="absolute bottom-4 right-4 inline-flex rotate-2 items-center gap-1.5 rounded-full border-2 border-ink bg-tomato px-3.5 py-1.5 text-[10px] font-extrabold uppercase tracking-[0.16em] text-cream shadow-[3px_3px_0_0_#1e120b]">
                  <Star className="h-3 w-3 fill-marigold text-ink" aria-hidden="true" />
                  {coffeeSpotlight.priceLabel}
                </span>
              </div>
              <p className="mt-4 flex items-center justify-between gap-3 px-1 font-display text-xl font-black leading-none tracking-tight text-ink sm:text-2xl">
                Irish Coffee
                <span className="rounded-full border-2 border-ink bg-pistachio px-3 py-1 text-[10px] font-sans font-extrabold uppercase tracking-[0.16em] text-ink shadow-[2px_2px_0_0_#1e120b]">
                  Hot Beverages
                </span>
              </p>
            </div>
          </div>
        </FadeUp>

        {/* Copy + CTA */}
        <div className="relative lg:col-span-7">
          <FadeUp>
            <Eyebrow tone="teal">{coffeeSpotlight.eyebrow}</Eyebrow>
          </FadeUp>
          <FadeUp delay={0.05}>
            <h2
              id="coffee-heading"
              className="mt-5 max-w-xl font-display text-[2.6rem] font-black leading-[0.92] tracking-tight text-ink sm:text-5xl lg:text-[3.5rem]"
            >
              <Accent
                text={coffeeSpotlight.heading}
                phrase={coffeeSpotlight.accent}
                className="italic text-tomato text-shadow-pop-sm"
              />
            </h2>
          </FadeUp>
          <FadeUp delay={0.1}>
            <p className="mt-5 max-w-lg text-[16px] font-semibold leading-relaxed text-ink/80 sm:text-[17px]">
              {IRISH_COFFEE.description}
            </p>
          </FadeUp>
          <FadeUp delay={0.14}>
            <div className="mt-6 flex flex-wrap items-center gap-2.5 text-[12px] font-extrabold text-ink">
              <span className="inline-flex items-center gap-1.5 rounded-full border-2 border-ink bg-cream px-3.5 py-1.5 shadow-[3px_3px_0_0_#1e120b]">
                <strong className="font-black">₹{IRISH_COFFEE.price}</strong> per cup
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-full border-2 border-ink bg-marigold px-3.5 py-1.5 shadow-[3px_3px_0_0_#1e120b]">
                {HOT_SECTION.items.length} hot drinks
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-full border-2 border-ink bg-cream px-3.5 py-1.5 shadow-[3px_3px_0_0_#1e120b]">
                On the full menu
              </span>
            </div>
          </FadeUp>
          <FadeUp delay={0.18}>
            <div className="mt-8 flex flex-wrap items-center gap-3.5">
              <a
                href={hotAnchor}
                className="press group inline-flex items-center gap-2 rounded-full border-2 border-ink bg-ink px-6 py-3.5 text-sm font-extrabold text-cream shadow-[4px_4px_0_0_#fff4dd] hover:bg-tomato-deep"
              >
                {coffeeSpotlight.cta}
                <ArrowRight
                  className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5"
                  aria-hidden="true"
                />
              </a>
              <a
                href={site.links.menu}
                className="press inline-flex items-center gap-1.5 rounded-full border-2 border-ink bg-cream px-5 py-3.5 text-sm font-extrabold text-ink shadow-[4px_4px_0_0_#f8a81a] hover:bg-marigold"
              >
                Full menu
              </a>
            </div>
          </FadeUp>
        </div>
      </div>
    </section>
  );
}
