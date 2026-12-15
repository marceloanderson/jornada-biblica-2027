import { Quote, Heart } from "lucide-react";
import { siteConfig } from "@/config/siteConfig";
export function Host() {
  return (
    <section className="section-band py-24">
      <div className="mx-auto grid max-w-6xl gap-10 px-5 md:grid-cols-[.8fr_1.2fr] md:items-center">
        <div className="host-photo">
          {siteConfig.host.photoUrl ? (
            <img
              src={siteConfig.host.photoUrl}
              alt={siteConfig.host.name || "Idealizadora da Jornada Bíblica"}
              loading="lazy"
              width={840}
              height={1080}
              className="h-full w-full object-cover"
            />
          ) : (
            <div className="flex h-full flex-col items-center justify-center gap-5">
              <Heart className="size-12 text-primary" />
              <span className="font-display text-3xl text-center">
                Um propósito.
                <br />
                Muitas vidas.
              </span>
              <span className="text-xs text-muted-foreground">Idealizadora da Jornada</span>
            </div>
          )}
        </div>
        <div>
          <p className="eyebrow">O CORAÇÃO POR TRÁS DA JORNADA</p>
          <h2 className="section-title mt-3">
            Um convite para
            <br />
            não caminhar sozinho.
          </h2>
          <p className="mt-6 leading-relaxed text-muted-foreground">
            A Jornada nasceu do desejo de aproximar pessoas da Palavra, com uma rota clara e
            companhia em cada etapa. Não é sobre correr para terminar. É sobre permitir que cada
            leitura encontre espaço na vida.
          </p>
          <blockquote className="mt-7 border-l-2 border-primary/40 pl-5">
            <Quote className="mb-2 size-5 text-primary" />
            <p className="font-display text-2xl">
              Que 2027 seja o ano em que a Palavra deixe de ser uma meta e se torne um encontro
              diário.
            </p>
          </blockquote>
          <p className="mt-6 text-sm font-medium">
            {siteConfig.host.name || "Equipe Jornada Bíblica 2027"}
          </p>
          <p className="mt-1 text-xs text-muted-foreground">{siteConfig.host.role}</p>
        </div>
      </div>
    </section>
  );
}
