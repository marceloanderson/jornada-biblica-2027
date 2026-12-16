import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
const FAQ = [
  [
    "E se eu atrasar um dia?",
    "Não desista por causa de um dia. Retome de onde parou e distribua as leituras pendentes ao longo da semana. O objetivo é constância, não perfeição. Seu progresso fica salvo neste dispositivo.",
  ],
  [
    "Qual tradução da Bíblia usar?",
    "Use a tradução que você compreende melhor. NVI, NAA, ARA e NVT são boas opções. O plano segue os livros e os 1.189 capítulos do cânon protestante, independentemente da tradução.",
  ],
  [
    "O grupo é gratuito?",
    "A proposta da Jornada é uma comunidade gratuita de leitura e encorajamento. Você só precisa da sua Bíblia e do desejo de caminhar com a gente.",
  ],
  [
    "Quanto tempo por dia preciso?",
    "Em geral, reserve de 10 a 15 minutos. Cada dia mostra uma estimativa conforme os capítulos. Trechos maiores podem pedir mais tempo; leia no seu ritmo.",
  ],
  [
    "Por que começar pelo Novo Testamento?",
    "Conhecer Jesus primeiro dá a lente para entender toda a história da redenção. Depois, o Antigo Testamento ganha profundidade, e o ano termina com Salmos e Provérbios.",
  ],
];
export function Faq() {
  return (
    <section id="faq" className="scroll-mt-24 py-24">
      <div className="mx-auto max-w-3xl px-5">
        <div className="text-center">
          <p className="eyebrow">ANTES DO PRIMEIRO PASSO</p>
          <h2 className="section-title mt-3">Suas dúvidas, acolhidas.</h2>
        </div>
        <Accordion type="single" collapsible className="mt-10">
          {FAQ.map(([question, answer], i) => (
            <AccordionItem value={`faq-${i}`} key={question}>
              <AccordionTrigger className="py-6 text-base">{question}</AccordionTrigger>
              <AccordionContent className="leading-relaxed text-muted-foreground">
                {answer}
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
    </section>
  );
}
