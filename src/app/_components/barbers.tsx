import { BARBERS } from "@/config/barbers";

import { Reveal } from "./reveal";

export function Barbers() {
  return (
    <section id="barbeiros" className="mx-auto w-full max-w-6xl scroll-mt-16 px-4 py-24">
      <h2 className="font-heading text-4xl md:text-5xl">Quem cuida de você</h2>
      <p className="mt-4 text-lg text-muted-foreground">
        Escolha seu barbeiro ou deixe o horário decidir.
      </p>
      <ul className="mt-12 grid gap-4 md:grid-cols-3">
        {BARBERS.map((barber, index) => (
          <li key={barber.id}>
            <Reveal className="h-full" delay={index * 0.12}>
              <figure className="group flex h-full flex-col items-center rounded-lg border border-border bg-card px-6 py-10 text-center transition duration-300 hover:border-primary">
                <span
                  aria-hidden
                  className="flex size-28 items-center justify-center rounded-full border border-primary font-heading text-3xl text-primary transition-colors duration-300 group-hover:bg-primary group-hover:text-primary-foreground"
                >
                  {barber.initials}
                </span>
                <figcaption className="mt-6">
                  <h3 className="font-heading text-2xl">{barber.name}</h3>
                  <p className="mt-2 text-xs tracking-[0.2em] text-primary uppercase">
                    {barber.specialty}
                  </p>
                </figcaption>
                <blockquote className="mt-5 text-muted-foreground italic">
                  “{barber.quote}”
                </blockquote>
              </figure>
            </Reveal>
          </li>
        ))}
      </ul>
    </section>
  );
}
