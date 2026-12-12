import { siteConfig } from "@/config/site";

/** Link do WhatsApp com a mensagem já escrita; o visitante só precisa enviar. */
export function buildWhatsAppUrl(message: string): string {
  return `https://wa.me/${siteConfig.whatsappNumber}?text=${encodeURIComponent(message)}`;
}

interface BudgetMessageParams {
  service: string;
  barber: string;
  date: string;
  time: string;
  name: string;
}

export function buildBudgetMessage({ service, barber, date, time, name }: BudgetMessageParams) {
  return [
    "Olá! Vi o projeto Velho Ofício e gostaria de fazer um orçamento para a minha barbearia.",
    "",
    "Fiz um agendamento de teste no site:",
    `• Serviço: ${service}`,
    `• Barbeiro: ${barber}`,
    `• Data: ${date}`,
    `• Horário: ${time}`,
    `• Nome: ${name}`,
  ].join("\n");
}
