import { timeToMinutes } from "@/utils/date-key";

import { isBarberFree } from "./availability";
import { buildSeedBookings } from "./seed-bookings";
import {
  SlotUnavailableError,
  type Booking,
  type BookingRepository,
  type NewBooking,
} from "./types";

/**
 * Guarda as reservas só na memória de quem criou a instância (o navegador do visitante).
 * Crie-a dentro de um componente de cliente: uma instância global no servidor seria
 * compartilhada entre visitantes.
 */
export class InMemoryBookingRepository implements BookingRepository {
  private created: Booking[] = [];

  async listByDate(date: string): Promise<Booking[]> {
    return [...buildSeedBookings(date), ...this.created.filter((booking) => booking.date === date)];
  }

  async create(newBooking: NewBooking): Promise<Booking> {
    const sameDay = await this.listByDate(newBooking.date);
    const isFree = isBarberFree(
      sameDay,
      newBooking.barberId,
      timeToMinutes(newBooking.startTime),
      newBooking.durationInMinutes,
    );
    if (!isFree) throw new SlotUnavailableError();

    const booking: Booking = { ...newBooking, id: crypto.randomUUID() };
    this.created.push(booking);
    return booking;
  }
}
