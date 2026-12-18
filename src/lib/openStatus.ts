/** Live open/closed status computed in Indian Standard Time (Asia/Kolkata). */

export type OpenStatus = {
  open: boolean;
  label: string;
};

const istFormatter = new Intl.DateTimeFormat("en-GB", {
  timeZone: "Asia/Kolkata",
  hour: "2-digit",
  minute: "2-digit",
  hour12: false,
});

export function getISTMinutes(date: Date): number {
  const parts = istFormatter.formatToParts(date);
  const hour = Number(parts.find((p) => p.type === "hour")?.value ?? "0");
  const minute = Number(parts.find((p) => p.type === "minute")?.value ?? "0");
  return hour * 60 + minute;
}

export function getOpenStatus(
  now: Date,
  openMin: number,
  closeMin: number,
  openLabel: string,
  closeLabel: string,
): OpenStatus {
  const minutes = getISTMinutes(now);
  if (minutes >= openMin && minutes < closeMin) {
    return { open: true, label: `Open now · until ${closeLabel}` };
  }
  if (minutes < openMin) {
    return { open: false, label: `Closed · opens at ${openLabel}` };
  }
  return { open: false, label: `Closed · opens tomorrow at ${openLabel}` };
}
