import { Barbers } from "./_components/barbers";
import { Header } from "./_components/header";
import { Hero } from "./_components/hero";
import { Ritual } from "./_components/ritual";
import { Services } from "./_components/services";

export default function HomePage() {
  return (
    <>
      <Header />
      <main className="flex-1">
        <Hero />
        <Services />
        <Ritual />
        <Barbers />
      </main>
    </>
  );
}
