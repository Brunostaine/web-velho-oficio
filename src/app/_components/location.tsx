import { buttonVariants } from "@/components/ui/button";
import { siteConfig } from "@/config/site";
import { ADDRESS_LABEL, BUDGET_WHATSAPP_URL, HOURS_LABEL } from "@/lib/business-info";
import { cn } from "@/lib/utils";

import { Reveal } from "./reveal";

const INFO = [
  { label: "Endereço", value: ADDRESS_LABEL },
  { label: "Horário", value: HOURS_LABEL },
  { label: "Domingo", value: "Fechado" },
];

export function Location() {
  return (
    <section id="localizacao" className="mx-auto w-full max-w-6xl scroll-mt-16 px-4 py-24">
      <h2 className="font-heading text-4xl md:text-5xl">Onde estamos</h2>
      <p className="mt-4 text-lg text-muted-foreground">
        Endereço e horário ilustrativos, para este projeto conceitual.
      </p>
      <div className="mt-12 grid gap-4 lg:grid-cols-[2fr_3fr]">
        <Reveal className="h-full">
          <div className="flex h-full flex-col rounded-lg border border-border bg-card p-6">
            <dl className="grid gap-5">
              {INFO.map((item) => (
                <div key={item.label}>
                  <dt className="text-xs tracking-[0.2em] text-primary uppercase">{item.label}</dt>
                  <dd className="mt-1 text-lg">{item.value}</dd>
                </div>
              ))}
            </dl>
            <a
              href={BUDGET_WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className={cn(
                buttonVariants({ variant: "outline" }),
                "mt-8 h-12 w-full px-6 text-base",
              )}
            >
              Chamar no WhatsApp
              <span className="sr-only"> (abre em uma nova aba)</span>
            </a>
          </div>
        </Reveal>
        <Reveal className="h-full" delay={0.12}>
          <div className="relative h-72 overflow-hidden rounded-lg border border-border bg-card lg:h-full lg:min-h-80">
            {/* Ilustração, não um mapa real: sem API, sem chave, sem custo. */}
            <svg
              role="img"
              aria-label={`Mapa ilustrado: a barbearia fica na ${siteConfig.address.street}, ${siteConfig.address.district}, ${siteConfig.address.city}`}
              viewBox="0 0 600 320"
              preserveAspectRatio="xMidYMid slice"
              className="absolute inset-0 size-full"
            >
              <rect x="0" y="150" width="600" height="18" className="fill-secondary" />
              <rect x="0" y="262" width="600" height="8" className="fill-muted" />
              <rect x="395" y="0" width="18" height="320" className="fill-secondary" />
              <rect x="140" y="0" width="8" height="320" className="fill-muted" />
              <circle cx="404" cy="159" r="16" className="fill-background" />
              <circle cx="404" cy="159" r="10" className="fill-primary" />
            </svg>
            <span className="absolute bottom-3 left-4 text-sm text-muted-foreground">
              Mapa ilustrado
            </span>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
