export interface Barber {
  id: string;
  name: string;
  initials: string;
  specialty: string;
  quote: string;
}

export const BARBERS: Barber[] = [
  {
    id: "antonio",
    name: "Antônio Ferraz",
    initials: "AF",
    specialty: "Navalha e barba",
    quote: "Barba bem feita começa no preparo.",
  },
  {
    id: "caio",
    name: "Caio Nogueira",
    initials: "CN",
    specialty: "Degradê e máquina",
    quote: "O degradê bom é o que não mostra onde começa.",
  },
  {
    id: "davi",
    name: "Davi Sampaio",
    initials: "DS",
    specialty: "Corte na tesoura",
    quote: "Cada cabelo pede um caminho.",
  },
];
