import Image from "next/image";

import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";

import heroImage from "../_assets/hero-barbeiro.jpg";
import { Magnetic } from "./magnetic";
import { RevealTitle } from "./reveal-title";

export function Hero() {
  return (
    <section
      id="inicio"
      className="mx-auto grid min-h-[calc(100svh-4rem)] w-full max-w-6xl items-center gap-12 px-4 py-16 lg:grid-cols-[7fr_5fr]"
    >
      <div>
        <p className="text-sm tracking-[0.2em] text-primary uppercase">Barbearia · Corte e barba</p>
        <RevealTitle
          text="Tradição na navalha, hora marcada."
          className="mt-4 font-heading text-5xl leading-[1.05] text-balance md:text-6xl"
        />
        <p className="mt-6 max-w-xl text-lg text-pretty text-muted-foreground">
          Corte e barba feitos com calma e técnica atual. Escolha o horário pelo celular, sem ligar
          e sem esperar resposta.
        </p>
        <div className="mt-10 flex flex-col gap-3 sm:flex-row">
          <Magnetic>
            <a href="#agendar" className={cn(buttonVariants(), "h-12 flex-1 px-7 text-base")}>
              Agendar horário
            </a>
          </Magnetic>
          <a
            href="#servicos"
            className={cn(buttonVariants({ variant: "outline" }), "h-12 px-7 text-base")}
          >
            Ver serviços
          </a>
        </div>
      </div>
      <div className="relative aspect-[4/5] w-full overflow-hidden rounded-lg">
        <Image
          src={heroImage}
          alt="Barbeiro de colete e chapéu atendendo um cliente em frente ao espelho"
          fill
          preload
          placeholder="blur"
          sizes="(min-width: 1024px) 460px, 100vw"
          className="object-cover object-top"
        />
      </div>
    </section>
  );
}
