import { Header } from "./_components/header";

export default function HomePage() {
  return (
    <>
      <Header />
      <main id="inicio" className="flex flex-1 items-center justify-center">
        <h1 className="font-heading text-4xl">Hello, world!</h1>
      </main>
    </>
  );
}
