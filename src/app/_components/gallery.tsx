import Image from "next/image";

import { GALLERY_PHOTOS } from "@/config/gallery";

import { Reveal } from "./reveal";

export function Gallery() {
  return (
    <section id="galeria" className="mx-auto w-full max-w-6xl scroll-mt-16 px-4 py-24">
      <h2 className="font-heading text-4xl md:text-5xl">O espaço e os detalhes</h2>
      <p className="mt-4 text-lg text-muted-foreground">
        Fotos de exemplo, para mostrar o clima que a casa terá.
      </p>
      <ul className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {GALLERY_PHOTOS.map((photo, index) => (
          <li key={photo.id}>
            <Reveal delay={(index % 3) * 0.12}>
              {/* Mesmo quadro para todas: object-cover recorta as bordas em vez de esticar a foto. */}
              <div className="group relative aspect-[4/3] overflow-hidden rounded-lg border border-border transition-colors duration-500 hover:border-primary">
                <Image
                  src={photo.src}
                  alt={photo.alt}
                  fill
                  sizes="(min-width: 1024px) 370px, (min-width: 640px) 50vw, 100vw"
                  className="object-cover transition-transform duration-700 ease-out motion-safe:group-hover:scale-110"
                />
              </div>
            </Reveal>
          </li>
        ))}
      </ul>
      <p className="mt-6 text-sm text-muted-foreground">
        Fotos: {GALLERY_PHOTOS.map((photo) => `${photo.credit} (${photo.source})`).join(", ")}.
      </p>
    </section>
  );
}
