import { siteConfig } from "@/config/siteConfig";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogTrigger,
  DialogContent,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog";
import { WhatsAppIcon } from "./WhatsAppIcon";
export function WhatsAppButton({
  label = "Entrar no Grupo de WhatsApp",
  className,
  pulse = true,
}: {
  label?: string;
  className?: string;
  pulse?: boolean;
}) {
  const content = (
    <>
      <WhatsAppIcon className="size-5" />
      {label}
    </>
  );
  const classes = cn(
    "h-auto min-h-11 rounded-full px-5 py-3 text-xs sm:text-sm whitespace-normal",
    pulse && "animate-pulse-ring",
    className,
  );
  if (siteConfig.whatsappGroupUrl)
    return (
      <Button asChild variant="whatsapp" className={classes}>
        <a href={siteConfig.whatsappGroupUrl} target="_blank" rel="noopener noreferrer">
          {content}
        </a>
      </Button>
    );
  return (
    <Dialog>
      <DialogTrigger asChild>
        <Button variant="whatsapp" className={classes}>
          {content}
        </Button>
      </DialogTrigger>
      <DialogContent>
        <DialogTitle>O convite oficial está chegando.</DialogTitle>
        <DialogDescription>
          O link da comunidade será disponibilizado aqui pela organização. Enquanto isso, você já
          pode explorar todas as leituras de 2027.
        </DialogDescription>
        <Button asChild variant="warm">
          <a href="#plano">Explorar o plano de leitura</a>
        </Button>
      </DialogContent>
    </Dialog>
  );
}
