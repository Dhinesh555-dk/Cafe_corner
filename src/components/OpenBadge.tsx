"use client";

import { useEffect, useState } from "react";
import { getOpenStatus, type OpenStatus } from "@/lib/openStatus";

type UseOpenStatusOptions = {
  openMin: number;
  closeMin: number;
  openLabel: string;
  closeLabel: string;
};

/** Returns null on the server / first paint, then the live IST status. */
export function useOpenStatus({ openMin, closeMin, openLabel, closeLabel }: UseOpenStatusOptions) {
  const [status, setStatus] = useState<OpenStatus | null>(null);

  useEffect(() => {
    const update = () =>
      setStatus(getOpenStatus(new Date(), openMin, closeMin, openLabel, closeLabel));
    update();
    const id = window.setInterval(update, 60_000);
    return () => window.clearInterval(id);
  }, [openMin, closeMin, openLabel, closeLabel]);

  return status;
}

type OpenBadgeProps = UseOpenStatusOptions & {
  /** Shown before the live status is known (also good for no-JS). */
  fallback: string;
  tone?: "light" | "dark";
  className?: string;
};

/**
 * Poster pill showing "Open now · until 9:30 PM" or "Closed · opens at 11:30 AM".
 * Tone "dark" is for use on ink / photo backgrounds.
 */
export default function OpenBadge({
  openMin,
  closeMin,
  openLabel,
  closeLabel,
  fallback,
  tone = "light",
  className = "",
}: OpenBadgeProps) {
  const status = useOpenStatus({ openMin, closeMin, openLabel, closeLabel });
  const isOpen = status?.open;
  const label = status?.label ?? fallback;

  const toneClasses =
    tone === "dark"
      ? "border-cream bg-ink/85 text-cream shadow-[3px_3px_0_0_#f8a81a] backdrop-blur-md"
      : "border-ink bg-paper text-ink shadow-[3px_3px_0_0_#1e120b]";

  const dotColor =
    isOpen === undefined
      ? "bg-marigold"
      : isOpen
        ? tone === "dark"
          ? "bg-pistachio"
          : "bg-[#1f7a3d]"
        : "bg-tomato";

  return (
    <span
      className={`inline-flex items-center gap-2.5 rounded-full border-2 px-3.5 py-1.5 text-xs font-extrabold tracking-wide sm:text-[13px] ${toneClasses} ${className}`}
    >
      <span className="relative flex h-2 w-2 shrink-0" aria-hidden="true">
        <span className={`ping-dot absolute inline-flex h-full w-full rounded-full opacity-70 ${dotColor}`} />
        <span className={`relative inline-flex h-2 w-2 rounded-full ${dotColor}`} />
      </span>
      <span>{label}</span>
    </span>
  );
}
