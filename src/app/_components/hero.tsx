import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export function Hero() {
  return (
    <section
      id="inicio"
      className="mx-auto flex min-h-[calc(100svh-4rem)] w-full max-w-6xl flex-col justify-center px-4 py-16"
    >
      <p className="text-sm tracking-[0.2em] text-primary uppercase">Barbearia · Corte e barba</p>
      <h1 className="mt-4 max-w-3xl font-heading text-5xl leading-[1.05] text-balance md:text-7xl">
        Tradição na navalha, hora marcada.
      </h1>
      <p className="mt-6 max-w-xl text-lg text-pretty text-muted-foreground">
        Corte e barba feitos com calma e técnica atual. Escolha o horário pelo celular, sem ligar e
        sem esperar resposta.
      </p>
      <div className="mt-10 flex flex-col gap-3 sm:flex-row">
        <a href="#agendar" className={cn(buttonVariants(), "h-12 px-7 text-base")}>
          Agendar horário
        </a>
        <a
          href="#servicos"
          className={cn(buttonVariants({ variant: "outline" }), "h-12 px-7 text-base")}
        >
          Ver serviços
        </a>
      </div>
    </section>
  );
}
