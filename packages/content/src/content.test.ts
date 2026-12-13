import { describe, expect, it } from "vitest";
import { contactRequestSchema, formatDateId, formatPeriod, portfolio } from "./index.js";

describe("content", () => {
  it("data CV valid & terurut terbaru", () => {
    const years = portfolio.experience.map((e) => Number(e.period.start));
    expect(years).toEqual([...years].sort((a, b) => b - a));
  });

  it("format periode & tanggal", () => {
    expect(formatPeriod({ start: "2022", end: "2026" })).toBe("2022 – 2026");
    expect(formatPeriod({ start: "2025" })).toBe("2025");
    expect(formatDateId("2004-06-03")).toBe("03 Juni 2004");
  });

  it("schema kontak menolak honeypot terisi", () => {
    const base = { name: "Budi", email: "budi@mail.com", subject: "Halo", message: "Pesan cukup panjang" };
    expect(contactRequestSchema.safeParse(base).success).toBe(true);
    expect(contactRequestSchema.safeParse({ ...base, company: "spam" }).success).toBe(false);
  });
});
