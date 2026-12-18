import { Sofa, Sparkles, Wallet, Wifi, type LucideIcon } from "lucide-react";
import { amenities } from "@/content/site";
import { Accent, Eyebrow, ShapeFill } from "./Brand";
import { FadeUp, Stagger, StaggerItem } from "./Reveal";

const ICONS: Record<string, LucideIcon> = {
  sofa: Sofa,
  wifi: Wifi,
  sparkles: Sparkles,
  wallet: Wallet,
};

/** Deep ink band between the menu and the party space, with oversized numbered circles. */
export default function Amenities() {
  return (
    <section
      aria-labelledby="amenities-heading"
      className="relative overflow-hidden bg-ink py-16 text-cream sm:py-20"
    >
      <div aria-hidden="true" className="bg-dots-light pointer-events-none absolute inset-0 opacity-20" />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 -top-24 h-80 w-80 rounded-full border-[3px] border-marigold/40"
      >
        <ShapeFill pattern="rings" tone="cream" className="opacity-70">
          <span className="-translate-x-8 translate-y-8 -rotate-12 select-none font-display text-4xl font-black uppercase italic leading-none text-cream/15">
            Corner
          </span>
        </ShapeFill>
      </div>
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-16 -left-16 h-52 w-52 rounded-full border-[3px] border-tomato/50"
      >
        <ShapeFill pattern="dots" tone="cream" className="opacity-70" />
      </div>

      <div className="relative mx-auto w-full max-w-6xl px-5 sm:px-8">
        <div className="flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
          <div>
            <FadeUp>
              <Eyebrow tone="light">{amenities.eyebrow}</Eyebrow>
            </FadeUp>
            <FadeUp delay={0.05}>
              <h2
                id="amenities-heading"
                className="mt-5 max-w-xl font-display text-4xl font-black leading-[0.95] tracking-tight text-cream sm:text-5xl"
              >
                <Accent
                  text={amenities.heading}
                  phrase="Student-friendly prices."
                  className="italic text-marigold"
                />
              </h2>
            </FadeUp>
          </div>
          <FadeUp delay={0.1}>
            <p className="max-w-sm text-sm font-medium leading-relaxed text-cream/70 md:text-right">
              Everything you need for a slow afternoon, a study session or a celebration with
              your people.
            </p>
          </FadeUp>
        </div>

        <Stagger className="mt-11 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {amenities.items.map((item, index) => {
            const Icon = ICONS[item.icon] ?? Sparkles;
            return (
              <StaggerItem key={item.title} className="group h-full">
                <div className="flex h-full flex-col rounded-[22px] border-2 border-cream/20 bg-roast/70 p-5 transition-all duration-300 hover:-translate-y-1.5 hover:border-marigold hover:bg-roast">
                  <div className="flex items-start justify-between">
                    <span className="flex h-14 w-14 items-center justify-center rounded-full border-2 border-ink bg-marigold font-display text-xl font-black leading-none tracking-tight text-ink shadow-[4px_4px_0_0_#fff4dd] transition-transform duration-300 group-hover:-rotate-6">
                      0{index + 1}
                    </span>
                    <span className="flex h-11 w-11 items-center justify-center rounded-xl border-2 border-ink bg-cream text-ink transition-colors duration-300 group-hover:bg-tomato group-hover:text-cream">
                      <Icon className="h-5 w-5" strokeWidth={2.4} aria-hidden="true" />
                    </span>
                  </div>
                  <h3 className="mt-5 font-display text-[22px] font-black leading-tight tracking-tight text-cream">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm font-medium leading-relaxed text-cream/70">
                    {item.text}
                  </p>
                </div>
              </StaggerItem>
            );
          })}
        </Stagger>
      </div>
    </section>
  );
}
