export interface Service {
  id: string;
  name: string;
  description: string;
  durationInMinutes: number;
  priceInCents: number;
  isHighlighted?: boolean;
}

export const SERVICES: Service[] = [
  {
    id: "corte",
    name: "Corte",
    description: "Tesoura ou máquina, com lavagem e finalização.",
    durationInMinutes: 30,
    priceInCents: 5500,
  },
  {
    id: "barba",
    name: "Barba",
    description: "Toalha quente, navalha e hidratação.",
    durationInMinutes: 30,
    priceInCents: 4500,
  },
  {
    id: "corte-e-barba",
    name: "Corte e barba",
    description: "O serviço completo, em uma só visita.",
    durationInMinutes: 60,
    priceInCents: 9000,
    isHighlighted: true,
  },
  {
    id: "acabamento",
    name: "Acabamento",
    description: "Contorno e pezinho para manter o corte em dia.",
    durationInMinutes: 30,
    priceInCents: 2500,
  },
];
