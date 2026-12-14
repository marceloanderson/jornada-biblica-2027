import { describe, expect, it } from "vitest";
import { READING_PLAN, getDay, journeyDayFor } from "@/data/readingPlan2027";
import { computeStreak } from "@/lib/progress";

describe("plano de leitura 2027", () => {
  it("tem 365 dias cobrindo os 1.189 capítulos", () => {
    expect(READING_PLAN).toHaveLength(365);
    expect(READING_PLAN.reduce((s, d) => s + d.chapterCount, 0)).toBe(1189);
    expect(READING_PLAN.every((d) => d.chapterCount > 0)).toBe(true);
  });
  it("segue a ordem NT (1–90) → AT (91–315) → Salmos/Provérbios (316–365)", () => {
    expect(getDay(1).reference.startsWith("Mateus 1")).toBe(true);
    expect(getDay(90).reference).toMatch(/Apocalipse (\d+–)?22$/);
    expect(getDay(91).reference.startsWith("Gênesis 1")).toBe(true);
    expect(getDay(315).reference).toMatch(/Malaquias (\d+–)?4$/);
    expect(getDay(316).reference.startsWith("Salmos 1")).toBe(true);
    expect(getDay(365).reference).toMatch(/Provérbios (\d+–)?31$/);
    const at = READING_PLAN.filter((d) => d.act === "at");
    expect(at.some((d) => d.reference.includes("Salmos") || d.reference.includes("Provérbios"))).toBe(false);
  });
  it("mapeia datas de 2027", () => {
    expect(getDay(91).isoDate).toBe("2027-04-01");
    expect(getDay(365).isoDate).toBe("2027-12-31");
    expect(journeyDayFor(new Date(2026, 11, 31))).toBeNull();
    expect(journeyDayFor(new Date(2027, 0, 14))).toBe(14);
  });
  it("calcula a ofensiva de dias seguidos", () => {
    expect(computeStreak(new Set([1, 2, 3, 5]), 5)).toBe(1);
    expect(computeStreak(new Set([1, 2, 3]), 4)).toBe(3);
    expect(computeStreak(new Set([1, 3]), 4)).toBe(1);
  });
});
