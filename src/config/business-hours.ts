// Horário assumido (a confirmar): segunda a sábado, das 9h às 19h. Domingo fechado.
export const BUSINESS_HOURS = {
  openMinutes: 9 * 60,
  closeMinutes: 19 * 60,
  slotMinutes: 30,
  bookingWindowDays: 14,
  // 0 = domingo, como em Date.getDay()
  closedWeekdays: [0],
};
