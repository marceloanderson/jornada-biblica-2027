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
          "mx-auto flex max-w-6xl items-center justify-between gap-3 rounded-full px-3 py-2 pl-4 transition-all duration-300",
          scrolled
            ? "glass bg-background/85 shadow-sm border-border text-foreground"
            : "border border-white/12 bg-black/25 text-white backdrop-blur-md",
        )}
      >
        <a href="#topo" className="flex min-w-0 items-center gap-2">
          <span className="grid size-8 shrink-0 place-items-center rounded-full bg-gradient-warm text-primary-foreground">
            <BookOpen className="size-4" />
          </span>
          <span className="truncate text-xs sm:text-sm font-semibold">{siteConfig.name}</span>
        </a>
        <ul
          className={cn(
            "hidden items-center gap-6 text-sm md:flex",
            scrolled ? "text-muted-foreground" : "text-white/80",
          )}
        >
          {LINKS.map((l) => (
            <li key={l.href}>
              <a
                href={l.href}
                className={cn(
                  "transition-colors",
                  scrolled ? "hover:text-foreground" : "hover:text-white",
                )}
              >
                {l.label}
              </a>
            </li>
          ))}
        </ul>
        <div className="flex shrink-0 items-center gap-2">
          <a
            href="#hoje"
            className={cn(
              "hidden rounded-full px-3 py-1.5 text-xs font-medium tabular-nums sm:block",
              scrolled ? "bg-surface-strong text-muted-foreground" : "bg-white/15 text-white/90",
            )}
            title="Seu progresso"
          >
            <span className={scrolled ? "text-foreground" : "text-white"}>
              {hydrated ? stats.completedCount : 0}
            </span>
            /365
          </a>
          <WhatsAppButton
            label="Grupo da Leitura"
            pulse={false}
            className="min-h-9 px-3 py-2 text-xs"
          />
        </div>
      </nav>
    </header>
  );
}
