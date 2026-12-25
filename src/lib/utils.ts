/** Join conditional class names. */
export function cn(...parts: Array<string | false | null | undefined>): string {
  return parts.filter(Boolean).join(" ");
}

/** Convert western digits to Devanagari numerals (e.g. 1 → १). */
export function toDevanagari(value: number | string): string {
  const map = ["०", "१", "२", "३", "४", "५", "६", "७", "८", "९"];
  return String(value).replace(/\d/g, (d) => map[Number(d)]);
}

export function formatReadTime(minutes: number): string {
  return `${toDevanagari(minutes)} MIN READ`;
}

/** "2026-12-14" → "DEC २०२६" */
export function formatCardDate(isoDate: string): string {
  const date = new Date(`${isoDate}T00:00:00Z`);
  const month = date.toLocaleString("en-US", { month: "short", timeZone: "UTC" }).toUpperCase();
  return `${month} ${toDevanagari(date.getUTCFullYear())}`;
}

/** "2026-12-14" → "December १४, २०२६" */
export function formatLongDate(isoDate: string): string {
  const date = new Date(`${isoDate}T00:00:00Z`);
  const month = date.toLocaleString("en-US", { month: "long", timeZone: "UTC" });
  const day = toDevanagari(date.getUTCDate());
  return `${month} ${day}, ${toDevanagari(date.getUTCFullYear())}`;
}

/** Sanitise free-form text for safe single-line display. */
export function toSingleLine(value: string): string {
  return value.replace(/\s+/g, " ").trim();
}
