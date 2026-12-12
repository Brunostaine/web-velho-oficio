import { buttonVariants } from "@/components/ui/button";
import { NAV_LINKS } from "@/config/navigation";
import { siteConfig } from "@/config/site";
import { ADDRESS_LABEL, BUDGET_WHATSAPP_URL, CLOSED_LABEL, HOURS_LABEL } from "@/lib/business-info";
import { cn } from "@/lib/utils";

import { CurrentYear } from "./current-year";

const linkClassName =
  "inline-flex min-h-11 items-center text-muted-foreground transition-colors hover:text-foreground";

export function Footer() {
  return (
    <footer className="border-t border-border bg-card/40">
      <div className="mx-auto grid w-full max-w-6xl gap-12 px-4 py-16 md:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1.4fr]">
        <div>
          <p className="font-heading text-3xl">{siteConfig.shortName}</p>
          <p className="mt-4 max-w-sm text-muted-foreground">
            Tradição na navalha, hora marcada. Corte e barba com calma e técnica atual.
          </p>
          <a href="#agendar" className={cn(buttonVariants(), "mt-6 h-12 px-7 text-base")}>
            Agendar horário
          </a>
        </div>

        <nav aria-label="Rodapé">
          <h2 className="text-xs tracking-[0.2em] text-primary uppercase">Navegação</h2>
          <ul className="mt-4">
            {NAV_LINKS.map((link) => (
              <li key={link.href}>
                <a href={link.href} className={linkClassName}>
                  {link.label}
                </a>
              </li>
            ))}
            <li>
              <a href="#agendar" className={linkClassName}>
                Agendar
              </a>
            </li>
          </ul>
        </nav>

        <div>
          <h2 className="text-xs tracking-[0.2em] text-primary uppercase">Visite</h2>
          <address className="mt-4 not-italic">
            <p>{ADDRESS_LABEL}</p>
            <p className="mt-3 text-muted-foreground">{HOURS_LABEL}</p>
            <p className="text-muted-foreground">{CLOSED_LABEL}</p>
          </address>
          <a
            href={BUDGET_WHATSAPP_URL}
            target="_blank"
            rel="noopener noreferrer"
            className={cn(linkClassName, "mt-3 text-foreground underline underline-offset-4")}
          >
            Falar no WhatsApp
            <span className="sr-only"> (abre em uma nova aba)</span>
          </a>
        </div>
      </div>

      <div className="border-t border-border">
        <div className="mx-auto flex w-full max-w-6xl flex-col gap-3 px-4 py-6 text-sm text-muted-foreground md:flex-row md:items-start md:justify-between">
          <p>
            © <CurrentYear /> {siteConfig.name}. Todos os direitos reservados.
          </p>
          <a href="#inicio" className="inline-flex min-h-11 items-center hover:text-foreground">
            Voltar ao topo
          </a>
        </div>
      </div>
    </footer>
  );
}
