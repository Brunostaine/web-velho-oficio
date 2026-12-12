import { fromDateKey } from "./date-key";

const WEEKDAYS = ["dom", "seg", "ter", "qua", "qui", "sex", "sáb"];
const WEEKDAYS_LONG = [
  "domingo",
  "segunda-feira",
  "terça-feira",
  "quarta-feira",
  "quinta-feira",
  "sexta-feira",
  "sábado",
];

/** "2026-12-15" -> "ter, 15/12" */
export function formatShortDate(dateKey: string): string {
  const date = fromDateKey(dateKey);
  const day = String(date.getDate()).padStart(2, "0");
  const month = String(date.getMonth() + 1).padStart(2, "0");
  return `${WEEKDAYS[date.getDay()]}, ${day}/${month}`;
}

/** "2026-12-15" -> "terça-feira, 15/12/2026" */
export function formatLongDate(dateKey: string): string {
  const date = fromDateKey(dateKey);
  const day = String(date.getDate()).padStart(2, "0");
  const month = String(date.getMonth() + 1).padStart(2, "0");
  return `${WEEKDAYS_LONG[date.getDay()]}, ${day}/${month}/${date.getFullYear()}`;
}

const MONTHS = [
  "janeiro",
  "fevereiro",
  "março",
  "abril",
  "maio",
  "junho",
  "julho",
  "agosto",
  "setembro",
  "outubro",
  "novembro",
  "dezembro",
];

/** "2026-12-15" -> "ter" */
export function formatWeekdayShort(dateKey: string): string {
  return WEEKDAYS[fromDateKey(dateKey).getDay()];
}

/** "2026-12-05" -> "5" */
export function formatDayOfMonth(dateKey: string): string {
  return String(fromDateKey(dateKey).getDate());
}

/** "2026-12-15" -> "Dezembro de 2026" */
export function formatMonthYear(dateKey: string): string {
  const date = fromDateKey(dateKey);
  const month = MONTHS[date.getMonth()];
  return `${month.charAt(0).toUpperCase()}${month.slice(1)} de ${date.getFullYear()}`;
}

const WEEKDAY_LABELS = ["Domingo", "Segunda", "Terça", "Quarta", "Quinta", "Sexta", "Sábado"];

/** "2026-12-14" -> "Segunda, 14/12" */
export function formatDateLabel(dateKey: string): string {
  const date = fromDateKey(dateKey);
  const day = String(date.getDate()).padStart(2, "0");
  const month = String(date.getMonth() + 1).padStart(2, "0");
  return `${WEEKDAY_LABELS[date.getDay()]}, ${day}/${month}`;
}
