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
