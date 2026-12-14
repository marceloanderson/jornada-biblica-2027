import { useEffect, useState } from "react";

const TARGET = new Date(2027, 0, 1, 0, 0, 0).getTime();

function parts(ms: number) {
  const s = Math.max(0, Math.floor(ms / 1000));
  return { dias: Math.floor(s / 86400), horas: Math.floor((s % 86400) / 3600), min: Math.floor((s % 3600) / 60), seg: s % 60 };
}

export function Countdown() {
  const [now, setNow] = useState<number | null>(null);
  useEffect(() => {
    setNow(Date.now());
    const id = window.setInterval(() => setNow(Date.now()), 1000);
    return () => window.clearInterval(id);
  }, []);
  const p = parts(now === null ? 0 : TARGET - now);
  return (
    <div className="grid grid-cols-4 gap-2" aria-label="Contagem regressiva para 1º de janeiro de 2027">
      {Object.entries(p).map(([k, v]) => (
        <div key={k} className="rounded-xl bg-surface-strong px-2 py-2.5 text-center">
          <div className="font-display text-2xl tabular-nums text-foreground">{now === null ? "--" : String(v).padStart(2, "0")}</div>
          <div className="text-[10px] uppercase tracking-widest text-muted-foreground">{k}</div>
        </div>
      ))}
    </div>
  );
}
