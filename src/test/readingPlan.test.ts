import { describe, expect, it } from "vitest";
import { READING_PLAN, getDay, journeyDayFor } from "@/data/readingPlan2027";
import { computeStreak } from "@/lib/progress";

describe("plano de leitura 2027", () => {
  it("tem 365 dias cobrindo os 1.189 capítulos", () => {
    expect(READING_PLAN).toHaveLength(365);
    // Salmo 119 é lido em 2 partes (dias 344 e 345), totalizando 1.190 leituras diárias de capítulos
    expect(READING_PLAN.reduce((s, d) => s + d.chapterCount, 0)).toBe(1190);
    expect(READING_PLAN.every((d) => d.chapterCount > 0)).toBe(true);
  });

  it("segue a ordem NT (1–80) → AT (81–308) → Salmos/Provérbios (309–365)", () => {
    expect(getDay(1).reference).toBe("Mateus 1–4");
    expect(getDay(80).reference).toBe("Apocalipse 20–22");
    expect(getDay(80).act).toBe("nt");

    expect(getDay(81).reference).toBe("Gênesis 1–4");
    expect(getDay(81).act).toBe("at");
    expect(getDay(308).reference).toBe("Malaquias 1–4");
    expect(getDay(308).act).toBe("at");

    expect(getDay(309).reference).toBe("Salmos 1–3");
    expect(getDay(309).act).toBe("sabedoria");
    expect(getDay(365).reference).toBe("Provérbios 29–31");
    expect(getDay(365).act).toBe("sabedoria");

    const at = READING_PLAN.filter((d) => d.act === "at");
    expect(at.some((d) => d.reference.includes("Salmos") || d.reference.includes("Provérbios"))).toBe(false);
  });

  it("mapeia datas e referências exatas conforme o PDF revisado", () => {
    // Exemplos pedidos pelo usuário:
    expect(getDay(1).reference).toBe("Mateus 1–4");
    expect(getDay(1).dateLabel).toBe("1 de Janeiro");
    expect(getDay(1).theme).toBe("Jesus, o Rei prometido, anuncia o Reino dos céus.");

    expect(getDay(58).reference).toBe("1 Timóteo 1–3");
    expect(getDay(58).dateLabel).toBe("27 de Fevereiro");
    expect(getDay(58).theme).toBe("Cuidando da casa de Deus com fidelidade.");

    expect(getDay(344).reference).toBe("Salmos 119: 1 ao 88");
    expect(getDay(344).dateLabel).toBe("10 de Dezembro");

    expect(getDay(345).reference).toBe("Salmos 119: 89 ao 176");
    expect(getDay(345).dateLabel).toBe("11 de Dezembro");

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
