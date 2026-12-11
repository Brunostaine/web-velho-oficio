import { SERVICES } from "@/config/services";
import { cn } from "@/lib/utils";
import { formatCurrency } from "@/utils/format-currency";

import { Reveal } from "./reveal";

export function Services() {
  return (
    <section id="servicos" className="mx-auto w-full max-w-6xl scroll-mt-16 px-4 py-24">
      <h2 className="font-heading text-4xl md:text-5xl">Serviços</h2>
      <p className="mt-4 text-lg text-muted-foreground">
        Preço e duração à vista, antes de você marcar.
      </p>
      <ul className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {SERVICES.map((service, index) => (
          <li key={service.id}>
            <Reveal className="h-full" delay={index * 0.12}>
              <div
                className={cn(
                  "flex h-full flex-col rounded-lg border border-border bg-card p-6 transition duration-300 hover:border-primary motion-safe:hover:-translate-y-2",
                  service.isHighlighted && "border-primary",
                )}
              >
                {service.isHighlighted && (
                  <span className="mb-3 text-xs tracking-[0.2em] text-primary uppercase">
                    Completo
                  </span>
                )}
                <h3 className="font-heading text-2xl">{service.name}</h3>
                <p className="mt-3 text-sm text-muted-foreground">{service.description}</p>
                <div className="mt-auto flex items-end justify-between pt-8">
                  <span className="font-heading text-3xl text-primary">
                    {formatCurrency(service.priceInCents)}
                  </span>
                  <span className="text-sm text-muted-foreground">
                    {service.durationInMinutes} min
                  </span>
                </div>
              </div>
            </Reveal>
          </li>
        ))}
      </ul>
    </section>
  );
}
