import { Reveal } from "./reveal";
import { ScrollLine } from "./scroll-line";

interface RitualStep {
  title: string;
  description: string;
}

const RITUAL_STEPS: RitualStep[] = [
  {
    title: "Conversa",
    description: "Antes da tesoura, a gente escuta como você usa o cabelo e a barba no dia a dia.",
  },
  {
    title: "Preparo",
    description: "Lavagem ou toalha quente, para o fio e a pele ficarem prontos.",
  },
  {
    title: "Ofício",
    description: "Tesoura, máquina e navalha, cada uma no seu momento.",
  },
  {
    title: "Acabamento",
    description: "Conferência no espelho, finalização e uma dica para manter em casa.",
  },
];

export function Ritual() {
  return (
    <section id="ritual" className="mx-auto w-full max-w-6xl scroll-mt-16 px-4 py-24">
      <h2 className="font-heading text-4xl md:text-5xl">O ritual</h2>
      <p className="mt-4 text-lg text-muted-foreground">
        Quatro etapas, sem pressa, do primeiro papo ao último ajuste.
      </p>
      <div className="mt-16">
        <ScrollLine>
          <ol className="space-y-20">
            {RITUAL_STEPS.map((step, index) => (
              <li key={step.title}>
                <Reveal className="grid gap-3 md:grid-cols-[8rem_1fr] md:gap-8">
                  <span aria-hidden className="font-heading text-5xl text-primary md:text-7xl">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <div>
                    <h3 className="font-heading text-3xl">{step.title}</h3>
                    <p className="mt-3 max-w-md text-lg text-muted-foreground">
                      {step.description}
                    </p>
                  </div>
                </Reveal>
              </li>
            ))}
          </ol>
        </ScrollLine>
      </div>
    </section>
  );
}
