import { Barbers } from "./_components/barbers";
import { BookingSection } from "./_components/booking/booking-section";
import { Footer } from "./_components/footer";
import { Gallery } from "./_components/gallery";
import { Header } from "./_components/header";
import { Hero } from "./_components/hero";
import { Location } from "./_components/location";
import { Ritual } from "./_components/ritual";
import { Services } from "./_components/services";
import { Testimonials } from "./_components/testimonials";

export default function HomePage() {
  return (
    <>
      <a
        href="#conteudo"
        className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-[60] focus:rounded-lg focus:bg-primary focus:px-4 focus:py-3 focus:text-sm focus:font-medium focus:text-primary-foreground"
      >
        Pular para o conteúdo
      </a>
      <Header />
      <main id="conteudo" tabIndex={-1} className="flex-1 outline-none">
        <Hero />
        <Services />
        <Ritual />
        <Barbers />
        <Gallery />
        <Testimonials />
        <BookingSection />
        <Location />
      </main>
      <Footer />
    </>
  );
}
