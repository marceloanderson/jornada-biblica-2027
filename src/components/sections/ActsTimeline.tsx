import { ACTS } from "@/data/readingPlan2027";
import { Reveal, RevealItem } from "@/components/journey/Reveal";
import { SpotlightCard } from "@/components/journey/SpotlightCard";

const WHY = [
  "Tração imediata: você conhece Jesus primeiro e ganha motivação para seguir.",
  "Profundidade histórica: o Antigo Testamento ganha sentido com Cristo no centro.",
  "Final em adoração: dezembro é coroado com louvor e sabedoria prática.",
];

export function ActsTimeline() {
  return (
    <section id="metodologia" className="scroll-mt-24 py-24">
      <div className="mx-auto max-w-6xl px-5">
        <Reveal className="max-w-2xl">
          <RevealItem>
            <p className="text-sm font-medium uppercase tracking-widest text-primary">
              A Metodologia
            </p>
          </RevealItem>
          <RevealItem>
            <h2 className="mt-3 font-display text-4xl sm:text-5xl">
              Por que essa ordem é diferente?
            </h2>
          </RevealItem>
          <RevealItem>
            <p className="mt-4 text-muted-foreground">
              A maioria dos planos começa em Gênesis e perde leitores em março. A Jornada foi
              desenhada em 3 fases para manter você em movimento o ano inteiro.
            </p>
          </RevealItem>
        </Reveal>

        <Reveal className="relative mt-14 grid gap-5 md:grid-cols-3" stagger={0.15}>
          <div
            aria-hidden="true"
            className="absolute top-8 right-0 left-0 hidden h-px bg-gradient-warm opacity-40 md:block"
          />
          {ACTS.map((act, i) => {
            const days = act.endDay - act.startDay + 1;
            return (
              <RevealItem key={act.id}>
                <SpotlightCard className="h-full p-6">
                  <div className="flex items-center gap-3">
                    <span className="grid size-10 place-items-center rounded-full bg-gradient-warm font-display text-lg text-primary-foreground">
                      {act.number}
                    </span>
                    <span className="text-xs uppercase tracking-widest text-muted-foreground">
                      Fase {act.number} • {act.period}
                    </span>
                  </div>
                  <h3 className="mt-5 font-display text-3xl">{act.title}</h3>
                  <p className="text-sm text-primary">{act.subtitle}</p>
                  <p className="mt-4 text-sm text-muted-foreground">{act.description}</p>
                  <div className="mt-6 space-y-2 text-xs text-muted-foreground">
                    <div className="flex justify-between">
                      <span>{act.totalChapters} capítulos</span>
                      <span>
                        Dias {act.startDay}–{act.endDay}
                      </span>
                    </div>
                    <div className="h-1.5 overflow-hidden rounded-full bg-surface-strong">
                      <div
                        className="h-full rounded-full bg-gradient-warm"
                        style={{ width: `${(days / 365) * 100}%` }}
                      />
                    </div>
                    <p>
                      {days} dias • {(act.totalChapters / days).toFixed(1)} cap/dia
                    </p>
                  </div>
                  <p className="mt-5 border-t border-border pt-4 text-sm">{WHY[i]}</p>
                </SpotlightCard>
              </RevealItem>
            );
          })}
        </Reveal>
      </div>
    </section>
  );
}
