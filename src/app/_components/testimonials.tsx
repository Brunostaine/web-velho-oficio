import { TESTIMONIALS } from "@/config/testimonials";

import { Reveal } from "./reveal";

export function Testimonials() {
  return (
    <section id="depoimentos" className="mx-auto w-full max-w-6xl scroll-mt-16 px-4 py-24">
      <h2 className="font-heading text-4xl md:text-5xl">Quem já sentou na cadeira</h2>
      <p className="mt-4 text-lg text-muted-foreground">
        Depoimentos de exemplo, escritos para mostrar como esta seção ficará.
      </p>
      <ul className="mt-12 grid gap-4 md:grid-cols-3">
        {TESTIMONIALS.map((testimonial, index) => (
          <li key={testimonial.id}>
            <Reveal className="h-full" delay={index * 0.12}>
              <figure className="flex h-full flex-col rounded-lg border border-border bg-card p-6 transition duration-300 hover:border-primary">
                <span className="mb-4 w-fit rounded-full border border-primary px-3 py-1 text-xs tracking-[0.2em] text-primary uppercase">
                  Exemplo
                </span>
                <blockquote className="text-lg text-pretty">
                  <p>“{testimonial.quote}”</p>
                </blockquote>
                <figcaption className="mt-auto pt-8 text-sm text-muted-foreground">
                  <span className="text-foreground">{testimonial.author}</span> ·{" "}
                  {testimonial.service}
                </figcaption>
              </figure>
            </Reveal>
          </li>
        ))}
      </ul>
    </section>
  );
}
