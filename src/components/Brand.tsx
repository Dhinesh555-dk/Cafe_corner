import type { ReactNode } from "react";

/** Chunky sticker label used above every section heading. */
const EYEBROW_TONES = {
  dark: "border-ink bg-marigold text-ink shadow-[3px_3px_0_0_#1e120b]",
  light: "border-ink bg-marigold text-ink shadow-[3px_3px_0_0_#fff4dd]",
  teal: "border-ink bg-pistachio text-ink shadow-[3px_3px_0_0_#1e120b]",
  tomato: "border-ink bg-cream text-ink shadow-[3px_3px_0_0_#1e120b]",
} as const;

export function Eyebrow({
  children,
  tone = "dark",
  className = "",
}: {
  children: ReactNode;
  tone?: keyof typeof EYEBROW_TONES;
  className?: string;
}) {
  return (
    <p
      className={`inline-flex w-fit max-w-full items-center gap-2 rounded-full border-2 px-3.5 py-1.5 text-[10.5px] font-extrabold uppercase leading-none tracking-[0.2em] ${EYEBROW_TONES[tone]} ${className}`}
    >
      <span aria-hidden="true" className="text-[9px] leading-none">
        ★
      </span>
      {children}
    </p>
  );
}

/**
 * Renders a heading from `site.ts`, wrapping one phrase in accent styling
 * (e.g. italic tomato) so the copy stays in one place without losing the look.
 */
export function Accent({
  text,
  phrase,
  className = "italic text-tomato",
}: {
  text: string;
  phrase: string;
  className?: string;
}) {
  const at = text.indexOf(phrase);
  if (at < 0) return <>{text}</>;
  return (
    <>
      {text.slice(0, at)}
      <span className={className}>{phrase}</span>
      {text.slice(at + phrase.length)}
    </>
  );
}

/**
 * Indian-menu diet mark: green dot in a square for vegetarian, red-brown
 * triangle for non-vegetarian. Always paired with a visible legend or badge.
 */
export function DietMark({
  nonVeg = false,
  className = "",
}: {
  nonVeg?: boolean;
  className?: string;
}) {
  const color = nonVeg ? "#b4281c" : "#1f7a3d";
  return (
    <span
      role="img"
      aria-label={nonVeg ? "Non-vegetarian" : "Vegetarian"}
      className={`inline-flex h-[18px] w-[18px] shrink-0 items-center justify-center rounded-[4px] border-2 bg-paper ${className}`}
      style={{ borderColor: color }}
    >
      {nonVeg ? (
        <svg viewBox="0 0 10 10" className="h-[9px] w-[9px]" aria-hidden="true">
          <path d="M5 1.2 9.2 8.8H0.8z" fill={color} />
        </svg>
      ) : (
        <span
          aria-hidden="true"
          className="block h-[8px] w-[8px] rounded-full"
          style={{ backgroundColor: color }}
        />
      )}
    </span>
  );
}

/** WhatsApp glyph (uses currentColor). */
export function WhatsAppIcon({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className={className}>
      <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2 22l5.25-1.38a9.9 9.9 0 0 0 4.79 1.22h.01c5.46 0 9.91-4.45 9.91-9.91C21.96 6.45 17.5 2 12.04 2zm0 18.15h-.01a8.2 8.2 0 0 1-4.19-1.15l-.3-.18-3.12.82.83-3.04-.2-.31a8.2 8.2 0 0 1-1.26-4.38c0-4.54 3.7-8.24 8.25-8.24 2.2 0 4.27.86 5.83 2.42a8.19 8.19 0 0 1 2.41 5.83c0 4.54-3.7 8.23-8.24 8.23zm4.52-6.16c-.25-.13-1.47-.72-1.69-.8-.23-.09-.39-.13-.56.12-.16.25-.64.8-.78.97-.14.16-.29.18-.54.06-.25-.13-1.05-.39-1.99-1.23-.74-.66-1.23-1.47-1.38-1.72-.14-.25-.01-.38.11-.51.11-.11.25-.29.37-.43.12-.14.16-.25.25-.41.08-.17.04-.31-.02-.43-.06-.12-.56-1.34-.76-1.84-.2-.48-.41-.42-.56-.43h-.48c-.17 0-.43.06-.66.31-.23.25-.87.85-.87 2.07 0 1.22.89 2.4 1.01 2.56.13.17 1.75 2.67 4.23 3.74.59.26 1.05.41 1.41.52.59.19 1.13.16 1.56.1.47-.07 1.47-.6 1.67-1.18.21-.58.21-1.07.15-1.18-.06-.1-.23-.16-.48-.29z" />
    </svg>
  );
}

/**
 * Chunky poster coffee-cup mark used in the nav, menu header and footer.
 * "light" = marigold disc for dark backgrounds; "dark" = cream disc for light bars.
 */
export function CupMark({
  className = "",
  tone = "dark",
}: {
  className?: string;
  tone?: "dark" | "light";
}) {
  const disc = tone === "light" ? "#f8a81a" : "#fffbf2";
  const cup = tone === "light" ? "#fffbf2" : "#f8a81a";
  return (
    <svg viewBox="0 0 44 44" fill="none" aria-hidden="true" className={className}>
      <circle cx="22" cy="22" r="20.5" fill={disc} stroke="#1e120b" strokeWidth="2.2" />
      <g stroke="#e8452c" strokeWidth="2" strokeLinecap="round">
        <path d="M16.5 16.2c-1-1.6 1-2.6 0-4.4" />
        <path d="M22 15.2c-1-1.8 1-2.8 0-4.8" />
        <path d="M27.5 16.2c-1-1.6 1-2.6 0-4.4" />
      </g>
      <path
        d="M12.8 21h18.4v4.3c0 4.9-3.9 8.8-9.2 8.8s-9.2-3.9-9.2-8.8V21z"
        fill={cup}
        stroke="#1e120b"
        strokeWidth="2.1"
        strokeLinejoin="round"
      />
      <path
        d="M31.2 23.2h1.7c2.1 0 3.6 1.4 3.6 3.1s-1.5 3.1-3.6 3.1h-2.4"
        stroke="#1e120b"
        strokeWidth="2.1"
        strokeLinecap="round"
      />
      <path d="M9.5 37h25" stroke="#1e120b" strokeWidth="2.2" strokeLinecap="round" />
    </svg>
  );
}

/**
 * Fills a decorative poster shape with a bold pattern plus optional sticker
 * content (a word or icon) so every shape feels designed, not empty.
 * Place inside a positioned shape with a rounded-* class (`rounded-[inherit]` clips it).
 */
export function ShapeFill({
  pattern = "dots",
  tone = "ink",
  className = "",
  children,
}: {
  pattern?: "dots" | "stripes" | "rings";
  tone?: "ink" | "cream";
  className?: string;
  children?: ReactNode;
}) {
  return (
    <span
      aria-hidden="true"
      className={`pointer-events-none absolute inset-0 flex items-center justify-center overflow-hidden rounded-[inherit] ${className}`}
    >
      <span
        className={`absolute inset-0 ${
          tone === "cream" ? "shape-fill-cream" : "shape-fill-ink"
        } fill-${pattern}`}
      />
      {children}
    </span>
  );
}

/** Steaming cup of Irish coffee — animated wisps + poster colours for the hero and coffee band. */
export function IrishCup({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 120 136" fill="none" aria-hidden="true" className={className}>
      <g stroke="#e8452c" strokeWidth="5" strokeLinecap="round">
        <path className="steam" d="M42 46c-6-8 6-13 0-23" />
        <path className="steam steam-2" d="M60 42c-6-9 6-14 0-25" />
        <path className="steam steam-3" d="M78 46c-6-8 6-13 0-23" />
      </g>
      <ellipse
        cx="60"
        cy="119"
        rx="46"
        ry="10"
        fill="#f8a81a"
        stroke="#1e120b"
        strokeWidth="4"
      />
      <path
        d="M92 74h5c10 0 17 6.5 17 15s-7 15-17 15h-7"
        stroke="#1e120b"
        strokeWidth="4.5"
        strokeLinecap="round"
      />
      <path
        d="M22 62h70v18c0 19-15 32-35 32S22 99 22 80V62z"
        fill="#fffbf2"
        stroke="#1e120b"
        strokeWidth="4.5"
        strokeLinejoin="round"
      />
      <ellipse
        cx="57"
        cy="63"
        rx="33"
        ry="8"
        fill="#8a4a22"
        stroke="#1e120b"
        strokeWidth="4"
      />
      <path d="M45 63.5c6-4 16-4 22 0" stroke="#fff4dd" strokeWidth="3" strokeLinecap="round" />
      <circle cx="57" cy="91" r="9" fill="#f8a81a" stroke="#1e120b" strokeWidth="3.5" />
      <path d="M57 87.5c1.8 2.3 3 3.8 3 5.6a3 3 0 0 1-6 0c0-1.8 1.2-3.3 3-5.6z" fill="#e8452c" />
    </svg>
  );
}
