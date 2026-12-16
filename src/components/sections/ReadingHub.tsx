import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import {
  ArrowLeft,
  ArrowRight,
  Check,
  Clock3,
  Flame,
  BookOpen,
  RotateCcw,
  Share2,
} from "lucide-react";
import { ACTS, MONTHS, READING_PLAN, getAct, getDay } from "@/data/readingPlan2027";
import { useReadingProgress } from "@/hooks/useReadingProgress";
import { Button } from "@/components/ui/button";
import { Celebration } from "@/components/journey/Celebration";
import { cn } from "@/lib/utils";

export function ReadingHub() {
  const { completed, toggle, reset, stats, hydrated, todayDay, isPreview } = useReadingProgress();
  const [selected, setSelected] = useState(1);
  const [celebrate, setCelebrate] = useState(false);
  const reduced = useReducedMotion();
  useEffect(() => {
    if (hydrated) setSelected(todayDay ?? 1);
  }, [hydrated, todayDay]);
  useEffect(() => {
    if (!celebrate) return;
    const timer = setTimeout(() => setCelebrate(false), 1000);
    return () => clearTimeout(timer);
  }, [celebrate]);
  const day = getDay(selected);
  const act = getAct(day.act);
  const monthDays = READING_PLAN.filter((d) => d.month === day.month);
  const read = completed.has(day.day);
  const navigate = (d: number) => setSelected(Math.max(1, Math.min(365, d)));
  const [dayDraft, setDayDraft] = useState("1");
  useEffect(() => {
    setDayDraft(String(selected));
  }, [selected]);
  const share = `https://wa.me/?text=${encodeURIComponent(`Estou no Dia ${day.day} do Plano Bíblico 2027! Hoje a leitura é ${day.reference}. Vamos caminhar juntos? ${typeof window === "undefined" ? "" : window.location.origin}`)}`;
  return (
    <section id="plano" className="section-band scroll-mt-24 py-24">
      <div className="mx-auto max-w-6xl px-5">
        <div className="flex flex-wrap items-end justify-between gap-5">
          <div>
            <p className="eyebrow">SEU ENCONTRO DIÁRIO COM A PALAVRA</p>
            <h2 className="section-title mt-3">Um dia de cada vez.</h2>
            <p className="mt-4 text-muted-foreground">
              365 pequenos passos. Uma história que transforma a sua.
            </p>
          </div>
          <span className="status-tag">
            <span className="size-1.5 rounded-full bg-primary" />
            {isPreview || !hydrated ? "PREVIEW INTERATIVO · 2027" : "JORNADA EM ANDAMENTO"}
          </span>
        </div>
        <div id="hoje" className="hub-shell mt-10 scroll-mt-28">
          <div className="grid gap-0 lg:grid-cols-[280px_minmax(0,1fr)]">
            <aside className="hub-sidebar p-6">
              <div className="flex justify-between text-sm">
                <span className="text-muted-foreground">Sua jornada</span>
                <BookOpen className="size-4 text-primary" />
              </div>
              <p className="mt-4 text-3xl font-medium tabular-nums">
                {stats.completedCount}
                <span className="text-base text-muted-foreground"> / 365 dias</span>
              </p>
              <div className="progress-track mt-4">
                <motion.div
                  className="progress-fill"
                  animate={{ width: `${stats.percent}%` }}
                  transition={{ duration: reduced ? 0 : 0.5 }}
                />
              </div>
              <div className="mt-3 flex justify-between text-xs text-muted-foreground">
                <span>{stats.percent}% concluído</span>
                <span className="flex items-center gap-1 text-primary">
                  <Flame className="size-3.5" /> {stats.streak} dias seguidos
                </span>
              </div>
              <p className="mt-8 text-[11px] uppercase text-muted-foreground">As três fases</p>
              <div className="mt-3 space-y-2">
                {ACTS.map((a) => (
                  <Button
                    key={a.id}
                    variant={a.id === day.act ? "actActive" : "act"}
                    className="h-auto w-full justify-start py-3"
                    onClick={() => navigate(a.startDay)}
                    aria-pressed={a.id === day.act}
                  >
                    <span className="act-number">0{a.number}</span>
                    <span className="min-w-0 flex-1 text-left">
                      <span className="block text-xs">{a.title}</span>
                      <span className="mt-1 block text-[10px] font-normal opacity-70">
                        {stats.byAct[a.id].done}/{stats.byAct[a.id].total} dias ·{" "}
                        {stats.byAct[a.id].percent}%
                      </span>
                    </span>
                  </Button>
                ))}
              </div>
              <Button
                variant="ghost"
                size="sm"
                className="mt-6 text-muted-foreground"
                onClick={() => {
                  if (window.confirm("Apagar todo o seu progresso de leitura?")) reset();
                }}
              >
                <RotateCcw /> Reiniciar progresso
              </Button>
            </aside>
            <div className="min-w-0 p-5 sm:p-8">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <label className="flex items-center gap-2 text-xs text-muted-foreground">
                  Mês
                  <select
                    aria-label="Selecionar mês"
                    className="journey-select"
                    value={day.month}
                    onChange={(e) =>
                      navigate(
                        READING_PLAN.find((d) => d.month === Number(e.target.value))?.day ?? 1,
                      )
                    }
                  >
                    {MONTHS.map((m, i) => (
                      <option key={m} value={i}>
                        {m}
                      </option>
                    ))}
                  </select>
                </label>
                <div className="flex items-center gap-2">
                  <Button variant="ghost" size="sm" onClick={() => navigate(todayDay ?? 1)}>
                    Hoje
                  </Button>
                  <label className="flex items-center gap-2 text-xs text-muted-foreground">
                    Ir ao dia
                    <input
                      aria-label="Ir ao dia"
                      className="journey-input"
                      type="number"
                      inputMode="numeric"
                      min={1}
                      max={365}
                      value={dayDraft}
                      onChange={(e) => {
                        const v = e.target.value;
                        setDayDraft(v);
                        const n = parseInt(v, 10);
                        if (v !== "" && Number.isInteger(n) && n >= 1 && n <= 365) setSelected(n);
                      }}
                      onBlur={() => setDayDraft(String(selected))}
                      onKeyDown={(e) => {
                        if (e.key === "Enter") {
                          const n = parseInt(dayDraft, 10);
                          navigate(Number.isInteger(n) ? n : selected);
                        }
                      }}
                    />
                  </label>
                </div>
              </div>
              <div
                className="mt-5 grid grid-cols-7 gap-1.5 sm:grid-cols-11"
                aria-label="Dias do mês"
              >
                {monthDays.map((d) => (
                  <Button
                    key={d.day}
                    size="sm"
                    variant={
                      d.day === selected ? "dayActive" : completed.has(d.day) ? "dayDone" : "day"
                    }
                    className={cn(
                      "h-8 px-0 tabular-nums transition-all",
                      d.day === selected &&
                        "ring-2 ring-primary ring-offset-1 ring-offset-background font-bold",
                    )}
                    aria-label={`Dia ${d.day}, ${d.dateLabel}${completed.has(d.day) ? ", concluído" : ""}`}
                    aria-pressed={d.day === selected}
                    onClick={() => navigate(d.day)}
                  >
                    {Number(d.isoDate.slice(-2))}
                  </Button>
                ))}
              </div>
              <div className="reading-detail relative mt-7 min-h-[265px]">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={day.day}
                    initial={{ opacity: 0, y: reduced ? 0 : 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: reduced ? 0 : -8 }}
                    transition={{ duration: 0.15 }}
                  >
                    <div className="flex flex-wrap justify-between gap-2">
                      <p className="text-xs text-muted-foreground">
                        Dia {day.day} de 365 <span className="mx-1">·</span> {day.dateLabel}
                      </p>
                      <span className="text-xs text-primary">
                        FASE {act.number} · {act.title}
                      </span>
                    </div>
                    <h3 className="mt-5 font-display text-4xl sm:text-5xl">{day.reference}</h3>
                    <p className="mt-4 max-w-xl text-sm leading-relaxed text-muted-foreground">
                      {day.theme}
                    </p>
                    <div className="mt-5 flex gap-5 text-xs text-muted-foreground">
                      <span className="flex items-center gap-1.5">
                        <Clock3 className="size-3.5" /> ~{day.minutes} min
                      </span>
                      <span>{day.chapterCount} capítulos</span>
                    </div>
                  </motion.div>
                </AnimatePresence>
                <div className="mt-6 flex flex-wrap gap-3">
                  <Button
                    style={{ display: "none" }}
                    variant={read ? "completed" : "warm"}
                    size="lg"
                    disabled={!hydrated}
                    onClick={() => {
                      if (!read && !reduced) setCelebrate(true);
                      toggle(day.day);
                    }}
                    aria-pressed={read}
                  >
                    <Check />
                    {read ? "Leitura concluída" : "Concluir Leitura de Hoje"}
                  </Button>
                  <Button asChild variant="outline" size="lg">
                    <a
                      href={share}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label="Compartilhar leitura no WhatsApp"
                    >
                      <Share2 /> Compartilhar
                    </a>
                  </Button>
                </div>
                <Celebration show={celebrate} />
                <p className="sr-only" aria-live="polite">
                  {read
                    ? `Dia ${day.day} concluído. ${stats.completedCount} de 365 dias lidos.`
                    : ""}
                </p>
              </div>
              <div className="mt-7 flex items-center justify-between border-t border-border pt-4">
                <Button
                  variant="ghost"
                  size="sm"
                  disabled={selected === 1}
                  onClick={() => navigate(selected - 1)}
                >
                  <ArrowLeft /> Anterior
                </Button>
                <span className="text-[11px] text-muted-foreground">{day.day} / 365</span>
                <Button
                  variant="ghost"
                  size="sm"
                  disabled={selected === 365}
                  onClick={() => navigate(selected + 1)}
                >
                  Próximo <ArrowRight />
                </Button>
              </div>
              <input
                type="range"
                min={1}
                max={365}
                value={selected}
                aria-label="Navegar pelos 365 dias"
                onChange={(e) => navigate(Number(e.target.value))}
                className="journey-range mt-3 w-full"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
