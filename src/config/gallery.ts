export interface GalleryPhoto {
  id: string;
  src: string;
  alt: string;
  credit: string;
  source: "Unsplash" | "Pexels";
}

// Imagens por link (sem baixar): os endereços liberados estão em next.config.ts.
// O ?w=1600 evita buscar a foto original, que é enorme.
const UNSPLASH = "https://images.unsplash.com";
const UNSPLASH_QUERY = "?auto=format&fit=max&w=1600&q=80";
const PEXELS = "https://images.pexels.com/photos";
const PEXELS_QUERY = "?auto=compress&cs=tinysrgb&w=1600";

export const GALLERY_PHOTOS: GalleryPhoto[] = [
  {
    id: "cadeiras-douradas",
    src: `${UNSPLASH}/photo-1792523227995-9ac04cf1d94d${UNSPLASH_QUERY}`,
    alt: "Duas cadeiras de barbeiro estofadas, com detalhes dourados, diante de espelhos com moldura iluminada",
    credit: "Mustafa Sheikhmouss",
    source: "Unsplash",
  },
  {
    id: "estacao-madeira",
    src: `${UNSPLASH}/photo-1790009419892-f6f3fd516fb2${UNSPLASH_QUERY}`,
    alt: "Estação de trabalho com cadeira preta, espelho redondo iluminado e painéis de madeira",
    credit: "Stefan Vibes",
    source: "Unsplash",
  },
  {
    id: "salao-espelhos",
    src: `${UNSPLASH}/photo-1792735207211-a96ca7e6ea77${UNSPLASH_QUERY}`,
    alt: "Salão com cadeiras de barbeiro em fila e grandes espelhos de moldura de madeira",
    credit: "Waves Barbershop",
    source: "Unsplash",
  },
  {
    id: "cadeira-antiga",
    src: `${UNSPLASH}/photo-1775494165568-42c0fbb4c782${UNSPLASH_QUERY}`,
    alt: "Cadeira de barbeiro antiga ao lado de uma porta aberta, com luz entrando pela janela",
    credit: "Ten",
    source: "Unsplash",
  },
  {
    id: "salao-amplo",
    src: `${PEXELS}/9146943/pexels-photo-9146943.jpeg${PEXELS_QUERY}`,
    alt: "Salão amplo de barbearia com cadeiras pretas e espelhos nas paredes de tijolo branco",
    credit: "gromakova",
    source: "Pexels",
  },
  {
    id: "navalhas-pincel",
    src: `${PEXELS}/1319459/pexels-photo-1319459.jpeg${PEXELS_QUERY}`,
    alt: "Pincel de barba em uma tigela de metal, navalhas e pentes sobre uma toalha escura",
    credit: "nickoloui",
    source: "Pexels",
  },
];
