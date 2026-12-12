import { BUSINESS_HOURS } from "@/config/business-hours";
import { addDays, fromDateKey, minutesToTime, timeToMinutes, toDateKey } from "@/utils/date-key";

import type { Booking } from "./types";

export interface BookingDay {
  date: string;
  isOpen: boolean;
}

export function isOpenDay(dateKey: string): boolean {
  return !BUSINESS_HOURS.closedWeekdays.includes(fromDateKey(dateKey).getDay());
}

/** Os próximos 14 dias a partir de hoje, marcando os fechados (domingo). */
export function getBookingDays(today: Date): BookingDay[] {
  return Array.from({ length: BUSINESS_HOURS.bookingWindowDays }, (_, index) => {
    const date = toDateKey(addDays(today, index));
    return { date, isOpen: isOpenDay(date) };
  });
}

function overlaps(booking: Booking, startMinutes: number, durationInMinutes: number): boolean {
  const bookingStart = timeToMinutes(booking.startTime);
  const bookingEnd = bookingStart + booking.durationInMinutes;
  return startMinutes < bookingEnd && bookingStart < startMinutes + durationInMinutes;
}

/** O barbeiro está livre neste intervalo? Serve também para serviços de 60 min (dois blocos). */
export function isBarberFree(
  bookings: Booking[],
  barberId: string,
  startMinutes: number,
  durationInMinutes: number,
): boolean {
  return !bookings.some(
    (booking) =>
      booking.barberId === barberId && overlaps(booking, startMinutes, durationInMinutes),
  );
}

export interface SlotQuery {
  date: string;
  durationInMinutes: number;
  /** id do barbeiro, ou "any" para "sem preferência" */
  barberChoice: string;
  barberIds: string[];
  /** Reservas já existentes naquele dia */
  bookings: Booking[];
  /** Agora: esconde horários de hoje que já passaram */
  now: Date;
}

/** Primeiro barbeiro livre naquele horário (respeita a escolha, ou "any"). */
export function pickBarber(query: SlotQuery, startTime: string): string | null {
  const startMinutes = timeToMinutes(startTime);
  const candidates = query.barberChoice === "any" ? query.barberIds : [query.barberChoice];
  return (
    candidates.find((barberId) =>
      isBarberFree(query.bookings, barberId, startMinutes, query.durationInMinutes),
    ) ?? null
  );
}

export interface DaySlot {
  time: string;
  isFree: boolean;
}

/** Todos os horários do dia, livres e ocupados, em blocos de 30 min, sem ultrapassar o fechamento. */
export function getDaySlots(query: SlotQuery): DaySlot[] {
  if (!isOpenDay(query.date)) return [];

  const { openMinutes, closeMinutes, slotMinutes } = BUSINESS_HOURS;
  const isToday = query.date === toDateKey(query.now);
  const nowMinutes = query.now.getHours() * 60 + query.now.getMinutes();
  const slots: DaySlot[] = [];

  for (
    let start = openMinutes;
    start + query.durationInMinutes <= closeMinutes;
    start += slotMinutes
  ) {
    if (isToday && start <= nowMinutes) continue;
    const time = minutesToTime(start);
    slots.push({ time, isFree: pickBarber(query, time) !== null });
  }

  return slots;
}

/** Só os horários de início livres. */
export function getAvailableSlots(query: SlotQuery): string[] {
  return getDaySlots(query)
    .filter((slot) => slot.isFree)
    .map((slot) => slot.time);
}
