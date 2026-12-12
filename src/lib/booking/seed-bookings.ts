import { BARBERS } from "@/config/barbers";
import { BUSINESS_HOURS } from "@/config/business-hours";
import { fromDateKey, minutesToTime } from "@/utils/date-key";

import { isOpenDay } from "./availability";
import type { Booking } from "./types";

const BOOKINGS_PER_BARBER = 3;
const TOTAL_SLOTS = (BUSINESS_HOURS.closeMinutes - BUSINESS_HOURS.openMinutes) / 30;

/**
 * Reservas de exemplo para o dia, para a demonstração ter horários ocupados.
 * Sem sorteio: a conta usa só a data, então o servidor e o navegador chegam ao mesmo resultado.
 */
export function buildSeedBookings(date: string): Booking[] {
  if (!isOpenDay(date)) return [];

  const day = fromDateKey(date);
  const seed = day.getDate() * 7 + (day.getMonth() + 1) * 3;
  const taken = new Set<number>();
  const bookings: Booking[] = [];

  BARBERS.forEach((barber, barberIndex) => {
    for (let item = 0; item < BOOKINGS_PER_BARBER; item += 1) {
      const startBlock = (seed + barberIndex * 5 + item * 4) % (TOTAL_SLOTS - 1);
      const blocks = (seed + item) % 3 === 0 ? 2 : 1;
      const needed = Array.from({ length: blocks }, (_, offset) => startBlock + offset);
      if (needed.some((block) => taken.has(barberIndex * TOTAL_SLOTS + block))) continue;
      needed.forEach((block) => taken.add(barberIndex * TOTAL_SLOTS + block));

      bookings.push({
        id: `exemplo-${date}-${barber.id}-${item}`,
        serviceId: blocks === 2 ? "corte-e-barba" : "corte",
        barberId: barber.id,
        date,
        startTime: minutesToTime(BUSINESS_HOURS.openMinutes + startBlock * 30),
        durationInMinutes: blocks * 30,
        customerName: "Horário reservado",
        customerPhone: "",
      });
    }
  });

  return bookings;
}
