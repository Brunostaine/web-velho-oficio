const productionUrl = process.env.VERCEL_PROJECT_PRODUCTION_URL;

export const siteConfig = {
  name: "Velho Ofício Barbearia",
  shortName: "Velho Ofício",
  description: "Projeto conceitual: landing page de barbearia com agendamento online.",
  // Contato que recebe a mensagem do agendamento (formato internacional, só números).
  whatsappNumber: "5561999687967",
  // Endereço fictício (marca fictícia): não existe de verdade.
  address: {
    street: "CLS 408, Bloco A, Loja 15",
    district: "Asa Sul",
    city: "Brasília – DF",
  },
  url: productionUrl ? `https://${productionUrl}` : "http://localhost:3000",
};
