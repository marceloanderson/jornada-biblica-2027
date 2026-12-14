import { ACTS } from "@/data/readingPlan2027";
import type { ActId, ProgressStats } from "@/types/readingPlan";

/** Dias seguidos concluídos terminando no dia de referência (ou no anterior, se o de hoje ainda não foi lido). */
export function computeStreak(completed: ReadonlySet<number>, referenceDay: number): number {
  let day = completed.has(referenceDay) ? referenceDay : referenceDay - 1;
  let streak = 0;
  while (day >= 1 && completed.has(day)) {
    streak++;
    day--;
  }
  return streak;
}

export function computeStats(completed: ReadonlySet<number>, referenceDay: number): ProgressStats {
  const byAct = {} as ProgressStats["byAct"];
  for (const act of ACTS) {
    const total = act.endDay - act.startDay + 1;
    let done = 0;
    for (let d = act.startDay; d <= act.endDay; d++) if (completed.has(d)) done++;
    byAct[act.id as ActId] = { done, total, percent: Math.round((done / total) * 100) };
  }
  return {
    completedCount: completed.size,
    percent: Math.round((completed.size / 365) * 1000) / 10,
    streak: computeStreak(completed, referenceDay),
    byAct,
  };
}
