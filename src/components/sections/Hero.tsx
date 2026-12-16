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
            <span className="size-2 shrink-0 rounded-full bg-accent animate-pulse" /> INÍCIO EM 1º DE JANEIRO ·
            GRUPO ABERTO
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
            <span>3 grandes atos</span>
          </div>
        </motion.div>
        <div className="hero-bottom mt-12 flex flex-wrap items-end justify-between gap-6">
          <a href="#metodologia" className="flex items-center gap-3 text-xs text-muted-foreground">
            <span className="scroll-circle">
              <ArrowDown className="size-4" />
            </span>
            Uma jornada. Três atos. Um propósito.
          </a>
          <div className="hero-preview">
            <div className="flex items-center justify-between gap-5">
              <div>
                <p className="text-[10px] uppercase text-muted-foreground">
                  {!hydrated || isPreview ? "SUA PRIMEIRA LEITURA" : "HOJE NA JORNADA"}
                </p>
                <p className="mt-1 font-display text-2xl">{day.reference}</p>
                <p className="mt-1 text-[10px] text-muted-foreground">
                  Dia {day.day} · Ato {act.number} · ~{day.minutes} min
                </p>
              </div>
              <Button asChild variant="ghost" size="icon">
                <a href="#hoje" aria-label="Abrir leitura do dia">
                  <ArrowUpRight />
                </a>
              </Button>
            </div>
            {(!hydrated || isPreview) && (
              <div className="mt-4 border-t border-border pt-3">
                <p className="mb-2 text-[9px] uppercase text-muted-foreground">
                  CONTAGEM REGRESSIVA PARA 2027
                </p>
                <Countdown />
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
