import { BookOpen, ArrowUpRight } from "lucide-react";
import { WhatsAppButton } from "@/components/journey/WhatsAppButton";
export function Footer() {
  return (
    <>
      <section className="final-call py-24 text-center">
        <div className="mx-auto max-w-3xl px-5">
          <p className="eyebrow">365 DIAS. UM NOVO CAPÍTULO NA SUA VIDA.</p>
          <h2 className="section-title mt-4">
            A próxima página
            <br />
            começa com você.
          </h2>
          <p className="mx-auto mt-5 max-w-lg text-muted-foreground">
            Separe sua Bíblia. Abra espaço na rotina. Entre na comunidade e venha viver a Jornada
            Bíblica 2027.
          </p>
          <div className="mt-9">
            <WhatsAppButton label="Sim, eu quero viver essa jornada" />
          </div>
          <p className="mt-5 text-xs text-muted-foreground">
            Início em 1º de janeiro · 100% online · No seu ritmo
          </p>
        </div>
      </section>
      <footer className="border-t border-border py-8">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-5 px-5">
          <a href="#topo" className="flex items-center gap-2 text-sm">
            <BookOpen className="size-5 text-primary" /> Jornada Bíblica 2027
          </a>
          <p className="text-xs text-muted-foreground">
            A Bíblia toda em um ano. Um dia de cada vez.
          </p>
          <a href="#plano" className="flex items-center gap-1 text-xs text-muted-foreground">
            Plano de leitura <ArrowUpRight className="size-3.5" />
          </a>
        </div>
      </footer>
    </>
  );
}
