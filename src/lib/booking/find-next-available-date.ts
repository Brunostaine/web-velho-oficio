import { BARBERS } from "@/config/barbers";

import { getAvailableSlots, getBookingDays } from "./availability";
import type { BookingRepository } from "./types";

interface FindNextAvailableDateParams {
  repository: BookingRepository;
  afterDate: string;
  durationInMinutes: number;
  barberChoice: string;
  now: Date;
}

/** Próximo dia, dentro dos 14 dias, que ainda tem algum horário livre. */
export async function findNextAvailableDate({
  repository,
  afterDate,
  durationInMinutes,
  barberChoice,
  now,
}: FindNextAvailableDateParams): Promise<string | null> {
  const nextDays = getBookingDays(now).filter((day) => day.isOpen && day.date > afterDate);

  for (const day of nextDays) {
    const bookings = await repository.listByDate(day.date);
    const slots = getAvailableSlots({
      date: day.date,
      durationInMinutes,
      barberChoice,
      barberIds: BARBERS.map((barber) => barber.id),
      bookings,
      now,
    });
    if (slots.length > 0) return day.date;
  }

  return null;
}
