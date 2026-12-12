export interface Testimonial {
  id: string;
  quote: string;
  author: string;
  service: string;
}

// Todos fictícios: a seção mostra o selo "exemplo" em cada um.
export const TESTIMONIALS: Testimonial[] = [
  {
    id: "pontualidade",
    quote:
      "Marquei pelo celular, cheguei na hora e fui atendido na hora. Sem espera, sem enrolação.",
    author: "Rafael M.",
    service: "Corte",
  },
  {
    id: "barba",
    quote:
      "A barba com toalha quente é outro nível. Saí de lá com a calma de quem passou o dia fora.",
    author: "Henrique S.",
    service: "Barba",
  },
  {
    id: "completo",
    quote: "O completo vale cada minuto. Preço claro antes de marcar, e o resultado fala por si.",
    author: "Thiago L.",
    service: "Corte e barba",
  },
];
