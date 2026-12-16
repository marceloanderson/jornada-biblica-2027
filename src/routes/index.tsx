import { createFileRoute } from "@tanstack/react-router";
import heroAsset from "@/assets/bible-hero.png.asset.json";
import { Navbar } from "@/components/sections/Navbar";
import { Hero } from "@/components/sections/Hero";
import { ActsTimeline } from "@/components/sections/ActsTimeline";
import { ReadingHub } from "@/components/sections/ReadingHub";
import { Community } from "@/components/sections/Community";
import { Host } from "@/components/sections/Host";
import { Faq } from "@/components/sections/Faq";
import { Footer } from "@/components/sections/Footer";
const title = "Jornada Bíblica 2027 — A Bíblia Toda em Um Ano";
const description =
  "Leia os 1.189 capítulos da Bíblia em 365 dias. Explore o plano em três fases, acompanhe seu progresso e caminhe com a comunidade no WhatsApp.";
export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
      ...(heroAsset.url.startsWith("https://")
        ? [
            { property: "og:image", content: heroAsset.url },
            { name: "twitter:image", content: heroAsset.url },
          ]
        : []),
    ],
  }),
  component: Index,
});
function Index() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <ActsTimeline />
        <ReadingHub />
        <Community />
        <Host />
        <Faq />
      </main>
      <Footer />
    </>
  );
}
