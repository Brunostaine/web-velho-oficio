import { BUSINESS_HOURS } from "@/config/business-hours";
import { siteConfig } from "@/config/site";

import { buildWhatsAppUrl } from "./booking/whatsapp";

const openHour = BUSINESS_HOURS.openMinutes / 60;
const closeHour = BUSINESS_HOURS.closeMinutes / 60;

// Textos de contato em um só lugar: a localização e o rodapé mostram sempre o mesmo.
export const ADDRESS_LABEL = `${siteConfig.address.street} · ${siteConfig.address.district}, ${siteConfig.address.city}`;
export const HOURS_LABEL = `Segunda a sábado, das ${openHour}h às ${closeHour}h`;
export const CLOSED_LABEL = "Domingo: fechado";

export const BUDGET_WHATSAPP_URL = buildWhatsAppUrl(
  "Olá! Vi o projeto Velho Ofício e gostaria de fazer um orçamento para a minha barbearia.",
);
