import { Reveal } from "../reveal";
import { BookingWizard } from "./booking-wizard";

export function BookingSection() {
  return (
    <section id="agendar" className="mx-auto w-full max-w-6xl scroll-mt-16 px-4 py-24">
      <h2 className="font-heading text-4xl md:text-5xl">Agende seu horário</h2>
      <p className="mt-4 text-lg text-muted-foreground">
        Cinco passos rápidos, direto do celular, sem ligar.
      </p>
      <div className="mt-12">
        <Reveal>
          <BookingWizard />
        </Reveal>
      </div>
    </section>
  );
}
