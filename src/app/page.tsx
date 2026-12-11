import { Header } from "./_components/header";
import { Hero } from "./_components/hero";

export default function HomePage() {
  return (
    <>
      <Header />
      <main className="flex-1">
        <Hero />
      </main>
    </>
  );
}
