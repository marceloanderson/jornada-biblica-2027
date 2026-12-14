import { useCallback, useEffect, useMemo, useState } from "react";
import { journeyDayFor } from "@/data/readingPlan2027";
import { computeStats } from "@/lib/progress";
import type { UserProgress } from "@/types/readingPlan";

const STORAGE_KEY = "jornada-biblica-2027:progress";

function load(): Set<number> {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return new Set();
    const parsed = JSON.parse(raw) as Partial<UserProgress>;
    return new Set((parsed.completed ?? []).filter((n) => Number.isInteger(n) && n >= 1 && n <= 365));
  } catch {
    return new Set();
  }
}

export function useReadingProgress() {
  const [completed, setCompleted] = useState<Set<number>>(() => new Set());
  const [hydrated, setHydrated] = useState(false);
  const [todayDay, setTodayDay] = useState<number | null>(null);
  const [now, setNow] = useState<Date | null>(null);

  useEffect(() => {
    setCompleted(load());
    const d = new Date();
    setNow(d);
    setTodayDay(journeyDayFor(d));
    setHydrated(true);
    const onStorage = (e: StorageEvent) => {
      if (e.key === STORAGE_KEY) setCompleted(load());
    };
    window.addEventListener("storage", onStorage);
    return () => window.removeEventListener("storage", onStorage);
  }, []);

  const persist = useCallback((next: Set<number>) => {
    const data: UserProgress = { completed: [...next].sort((a, b) => a - b) };
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
    window.dispatchEvent(new CustomEvent("jornada:progress"));
  }, []);

  useEffect(() => {
    const sync = () => setCompleted(load());
    window.addEventListener("jornada:progress", sync);
    return () => window.removeEventListener("jornada:progress", sync);
  }, []);

  const toggle = useCallback(
    (day: number) => {
      setCompleted((prev) => {
        const next = new Set(prev);
        if (next.has(day)) next.delete(day);
        else next.add(day);
        persist(next);
        return next;
      });
    },
    [persist],
  );

  const reset = useCallback(() => {
    const next = new Set<number>();
    persist(next);
    setCompleted(next);
  }, [persist]);

  const referenceDay = todayDay ?? 1;
  const stats = useMemo(() => computeStats(completed, referenceDay), [completed, referenceDay]);

  return { completed, toggle, reset, stats, hydrated, todayDay, isPreview: hydrated && todayDay === null, now };
}
