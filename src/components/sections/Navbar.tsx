import { BookOpen } from "lucide-react";
import { useEffect, useState } from "react";
import { siteConfig } from "@/config/siteConfig";
import { useReadingProgress } from "@/hooks/useReadingProgress";
import { cn } from "@/lib/utils";
import { WhatsAppButton } from "@/components/journey/WhatsAppButton";

const LINKS = [
  { href: "#metodologia", label: "A Metodologia" },
  { href: "#plano", label: "Plano 2027" },
  { href: "#hoje", label: "Hoje" },
  { href: "#faq", label: "FAQ" },
];

export function Navbar() {
  const { stats, hydrated } = useReadingProgress();
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 12);
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);
  return (
    <header className="fixed inset-x-0 top-3 z-50 px-3">
      <nav
        aria-label="Principal"
        className={cn(
          "mx-auto flex max-w-6xl items-center justify-between gap-3 rounded-full px-3 py-2 pl-4 transition-all",
          scrolled ? "glass bg-background/70 shadow-lg" : "border border-transparent",
        )}
      >
        <a href="#topo" className="flex min-w-0 items-center gap-2">
          <span className="grid size-8 shrink-0 place-items-center rounded-full bg-gradient-warm text-primary-foreground">
            <BookOpen className="size-4" />
          </span>
          <span className="truncate text-xs sm:text-sm font-semibold">
            {siteConfig.name}
          </span>
        </a>
        <ul className="hidden items-center gap-6 text-sm text-muted-foreground md:flex">
          {LINKS.map((l) => (
            <li key={l.href}>
              <a href={l.href} className="transition-colors hover:text-foreground">{l.label}</a>
            </li>
          ))}
        </ul>
        <div className="flex shrink-0 items-center gap-2">
          <a href="#hoje" className="hidden rounded-full bg-surface-strong px-3 py-1.5 text-xs font-medium tabular-nums text-muted-foreground sm:block" title="Seu progresso">
            <span className="text-foreground">{hydrated ? stats.completedCount : 0}</span>/365
          </a>
          <WhatsAppButton label="Grupo VIP" pulse={false} className="min-h-9 px-3 py-2 text-xs" />
        </div>
      </nav>
    </header>
  );
}
