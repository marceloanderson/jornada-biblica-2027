import { createFileRoute } from "@tanstack/react-router";
import shareImageAsset from "@/assets/share-image.jpg";
import { siteConfig } from "@/config/siteConfig";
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

const baseUrl = siteConfig.url.replace(/\/$/, "");
const ogImageUrl = baseUrl ? `${baseUrl}/share-image.jpg` : shareImageAsset;

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },

      // Open Graph / Facebook / WhatsApp
      { property: "og:site_name", content: siteConfig.name },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { property: "og:locale", content: "pt_BR" },
      ...(baseUrl ? [{ property: "og:url", content: baseUrl }] : []),
      { property: "og:image", content: ogImageUrl },
      { property: "og:image:secure_url", content: ogImageUrl },
      { property: "og:image:type", content: "image/jpeg" },
      { property: "og:image:width", content: "1254" },
      { property: "og:image:height", content: "1254" },
      {
        property: "og:image:alt",
        content: "Jornada Bíblica 2027 — Leitura Bíblica em 1 Ano — Salmos 119:105",
      },

      // Twitter / X Card
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: title },
      { name: "twitter:description", content: description },
      { name: "twitter:image", content: ogImageUrl },
      {
        name: "twitter:image:alt",
        content: "Jornada Bíblica 2027 — Leitura Bíblica em 1 Ano — Salmos 119:105",
      },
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
