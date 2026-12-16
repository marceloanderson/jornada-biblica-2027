import { BellRing, Headphones, HeartHandshake, ShieldCheck } from "lucide-react";
import { Reveal, RevealItem } from "@/components/journey/Reveal";
import { SpotlightCard } from "@/components/journey/SpotlightCard";
import { WhatsAppButton } from "@/components/journey/WhatsAppButton";
const BENEFITS = [
  {
    icon: BellRing,
    title: "A Palavra antes do mundo.",
    text: "Todos os dias, às 5h, a leitura é postada no grupo do WhatsApp. Um convite para começar o dia com o que realmente importa.",
    tag: "LEMBRETE DIÁRIO",
  },
  {
    icon: Headphones,
    title: "Mais do que capítulos.",
    text: "Áudios e reflexões semanais da liderança para aprofundar o que você está lendo.",
    tag: "REFLEXÕES SEMANAIS",
  },
  {
    icon: HeartHandshake,
    title: "Ninguém fica para trás.",
    text: "Acompanhamento, encorajamento e pessoas que entendem os desafios de manter um hábito.",
    tag: "UMA COMUNIDADE DE VERDADE",
  },
  {
    icon: ShieldCheck,
    title: "Silêncio para o que importa.",
    text: "Sem spam. Apenas avisos, conteúdos oficiais e janelas organizadas de conversa.",
    tag: "UM AMBIENTE ACOLHEDOR",
  },
];
export function Community() {
  return (
    <section id="comunidade" className="py-24">
      <div className="mx-auto max-w-6xl px-5">
        <div className="max-w-2xl">
          <p className="eyebrow">JUNTOS, ATÉ A ÚLTIMA PÁGINA</p>
          <h2 className="section-title mt-3">
            A jornada é sua.
            <br />A caminhada é nossa.
          </h2>
          <p className="mt-4 text-muted-foreground">
            Um grupo no WhatsApp para transformar intenção em constância.
          </p>
        </div>
        <Reveal className="mt-10 grid gap-4 sm:grid-cols-2">
          {BENEFITS.map((b) => (
            <RevealItem key={b.title}>
              <SpotlightCard className="h-full p-7">
                <b.icon className="size-6 text-primary" />
                <p className="mt-6 text-[10px] uppercase text-muted-foreground">{b.tag}</p>
                <h3 className="mt-2 font-display text-3xl">{b.title}</h3>
                <p className="mt-3 max-w-md text-sm leading-relaxed text-muted-foreground">
                  {b.text}
                </p>
              </SpotlightCard>
            </RevealItem>
          ))}
        </Reveal>
        <div className="mt-9">
          <WhatsAppButton label="Quero caminhar com a comunidade" pulse={false} />
        </div>
      </div>
    </section>
  );
}
