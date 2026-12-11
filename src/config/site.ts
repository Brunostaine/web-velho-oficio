const productionUrl = process.env.VERCEL_PROJECT_PRODUCTION_URL;

export const siteConfig = {
  name: "Velho Ofício Barbearia",
  shortName: "Velho Ofício",
  description: "Projeto conceitual: landing page de barbearia com agendamento online.",
  url: productionUrl ? `https://${productionUrl}` : "http://localhost:3000",
};
