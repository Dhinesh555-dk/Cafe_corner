import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { site } from "@/content/site";
import { CupMark } from "./Brand";
import OpenBadge from "./OpenBadge";

/** Compact ink header for the /menu page — logo + live status + way home. */
export default function MenuHeader() {
  return (
    <header className="relative z-30 border-b-[3px] border-marigold bg-ink text-cream">
      <div className="mx-auto flex h-[72px] w-full max-w-6xl items-center justify-between gap-3 px-5 sm:px-8">
        <Link
          href="/"
          className="group flex shrink-0 items-center gap-2.5"
          aria-label="Cafe Corner — back to home"
        >
          <CupMark
            tone="light"
            className="h-10 w-10 transition-transform duration-500 group-hover:-rotate-6"
          />
          <span className="flex flex-col leading-none">
            <span className="font-display text-[21px] font-black tracking-tight sm:text-[22px]">
              Cafe Corner
            </span>
            <span className="mt-1 text-[9px] font-extrabold uppercase tracking-[0.26em] text-marigold">
              Trichy · Est. 2024
            </span>
          </span>
        </Link>

        <div className="flex items-center gap-2.5">
          <div className="hidden sm:block">
            <OpenBadge
              openMin={site.hours.openMin}
              closeMin={site.hours.closeMin}
              openLabel={site.hours.openLabel}
              closeLabel={site.hours.closeLabel}
              fallback={site.hours.label}
              tone="dark"
            />
          </div>
          <Link
            href="/"
            className="press inline-flex items-center gap-1.5 rounded-full border-2 border-cream bg-cream/10 px-4 py-2.5 text-[13px] font-extrabold text-cream shadow-[3px_3px_0_0_#f8a81a] transition-colors hover:border-ink hover:bg-marigold hover:text-ink"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            Back to home
          </Link>
        </div>
      </div>
    </header>
  );
}
