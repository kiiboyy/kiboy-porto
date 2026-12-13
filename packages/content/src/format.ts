import type { Period } from "./schemas.js";

export function formatPeriod(p: Period): string {
  return p.end && p.end !== p.start ? `${p.start} – ${p.end}` : p.start;
}

const MONTHS = [
  "Januari", "Februari", "Maret", "April", "Mei", "Juni",
  "Juli", "Agustus", "September", "Oktober", "November", "Desember",
];

/** "2004-06-03" -> "03 Juni 2004" */
export function formatDateId(iso: string): string {
  const [y, m, d] = iso.split("-");
  const month = MONTHS[Number(m) - 1];
  if (!y || !d || !month) return iso;
  return `${d} ${month} ${y}`;
}
