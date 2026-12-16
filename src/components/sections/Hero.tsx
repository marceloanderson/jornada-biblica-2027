import { motion } from "framer-motion";
import { ArrowDown, ArrowUpRight, BookOpen, Clock3 } from "lucide-react";
import heroAsset from "@/assets/bible-hero.png";
import { getAct, getDay } from "@/data/readingPlan2027";
import { useReadingProgress } from "@/hooks/useReadingProgress";
import { Countdown } from "@/components/journey/Countdown";
import { WhatsAppButton } from "@/components/journey/WhatsAppButton";
import { Button } from "@/components/ui/button";
export function Hero() {
  const { todayDay, isPreview, hydrated } = useReadingProgress();
  const day = getDay(todayDay ?? 1);
  const act = getAct(day.act);
  return (
    <section id="topo" className="journey-hero">
      <img
        src={heroAsset}
        alt="Bíblia aberta diante da luz do amanhecer"
        className="hero-photo"
        fetchPriority="high"
      />
      <div className="hero-shade" aria-hidden="true" />
      <div className="relative mx-auto max-w-6xl px-5">
        <motion.div
          className="hero-copy"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.7 }}
        >
          <div className="status-tag">
            <span className="size-2 shrink-0 rounded-full bg-accent animate-pulse" /> INÍCIO EM 1º
            DE JANEIRO · GRUPO ABERTO
          </div>
          <p className="mt-8 text-sm text-primary">JORNADA BÍBLICA 2027</p>
          <h1 className="hero-title mt-3">
            A Bíblia toda.
            <br />
            <span className="italic text-gradient">Um ano de transformação.</span>
          </h1>
          <p className="mt-6 max-w-lg text-base leading-relaxed text-muted-foreground">
            Uma rota pensada para você não desistir no meio do caminho. 365 dias na Palavra, com
            Jesus no centro e uma comunidade ao seu lado.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <WhatsAppButton />
            <Button asChild variant="glass" size="lg">
              <a href="#plano">
                Explorar Leituras de 2027 <ArrowUpRight />
              </a>
            </Button>
          </div>
          <div className="hero-facts mt-8 flex flex-wrap gap-x-6 gap-y-3">
            <span>
              <BookOpen className="size-3.5" />
              1.189 capítulos
            </span>
            <span>
              <Clock3 className="size-3.5" />
              ~15 min por dia
            </span>
            <span>3 grandes fases</span>
          </div>
        </motion.div>
        <div className="hero-bottom mt-12">
          <div className="hero-preview">
            <div className="grid gap-6 md:grid-cols-[1fr_auto_1.15fr] md:items-center">
              <div>
                <div className="flex items-center gap-2">
                  <span className="size-2 shrink-0 rounded-full bg-primary" />
                  <p className="text-[10px] font-semibold uppercase tracking-widest text-primary">
                    {!hydrated || isPreview ? "Sua primeira leitura" : "Hoje na jornada"}
                  </p>
                </div>
                <div className="mt-2 flex items-center justify-between gap-4">
                  <div className="min-w-0">
                    <p className="font-display text-3xl sm:text-4xl">{day.reference}</p>
                    <p className="mt-1 text-xs text-muted-foreground">
                      Dia {day.day} de 365 · Fase {act.number}: {act.title} · ~{day.minutes} min
                    </p>
                  </div>
                  <Button
                    asChild
                    variant="glass"
                    size="icon"
                    className="size-11 shrink-0 rounded-full transition-transform hover:scale-105 hover:border-primary/50 hover:bg-primary/20"
                  >
                    <a href="#hoje" aria-label="Abrir leitura do dia">
                      <ArrowUpRight className="size-5" />
                    </a>
                  </Button>
                </div>
              </div>

              {(!hydrated || isPreview) && (
                <div aria-hidden="true" className="hidden h-16 w-px bg-border/60 md:block" />
              )}

              {(!hydrated || isPreview) && (
                <div className="border-t border-border/60 pt-4 md:border-t-0 md:pt-0">
                  <div className="mb-2.5 flex items-center justify-between">
                    <p className="text-[10px] font-semibold uppercase tracking-widest text-muted-foreground">
                      Contagem regressiva para 2027
                    </p>
                    <span className="text-[10px] font-medium text-primary">
                      Início em 1º de Janeiro
                    </span>
                  </div>
                  <Countdown />
                </div>
              )}
            </div>
          </div>

          <div className="mt-8 flex justify-center">
            <Button
              asChild
              variant="glass"
              className="h-auto rounded-full px-5 py-2.5 text-xs font-medium transition-transform hover:scale-105 hover:border-primary/50 hover:bg-primary/20"
            >
              <a href="#metodologia" className="inline-flex items-center gap-2.5">
                <span className="grid size-6 place-items-center rounded-full bg-primary/20 text-primary">
                  <ArrowDown className="size-3.5" />
                </span>
                <span>Uma jornada. Três fases. Um propósito.</span>
              </a>
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
