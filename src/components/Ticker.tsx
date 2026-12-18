import type { CSSProperties } from "react";
import { tickerItems } from "@/content/site";

/** Tilted marigold ribbon of menu favourites; pauses on hover, static for reduced motion. */
export default function Ticker() {
  return (
    <div className="relative z-20 -my-3 overflow-hidden py-1 sm:-my-2">
      <div
        className="marquee -ml-[2%] w-[104%] -rotate-[1.2deg] border-y-2 border-ink bg-marigold py-3.5 text-ink sm:py-4"
        role="region"
        aria-label="A taste of what we serve"
      >
        <div className="marquee-track" style={{ "--marquee-duration": "40s" } as CSSProperties}>
          {[0, 1].map((group) => (
            <div
              key={group}
              aria-hidden={group === 1 ? "true" : undefined}
              className={`flex shrink-0 items-center ${group === 1 ? "marquee-dup" : ""}`}
            >
              {tickerItems.map((item, index) => (
                <span key={`${group}-${item}`} className="flex items-center">
                  <span
                    className={`whitespace-nowrap px-5 font-display text-xl font-black uppercase tracking-tight text-ink sm:px-7 sm:text-[26px] ${
                      index % 2 === 1 ? "italic" : ""
                    }`}
                  >
                    {item}
                  </span>
                  <span className="text-base text-tomato" aria-hidden="true">
                    ★
                  </span>
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
