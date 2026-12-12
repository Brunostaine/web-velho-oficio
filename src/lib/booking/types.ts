export interface Booking {
  id: string;
  serviceId: string;
  barberId: string;
  /** "2026-12-15" */
  date: string;
  /** Início do atendimento, "09:30" */
  startTime: string;
  durationInMinutes: number;
  customerName: string;
  customerPhone: string;
}

export type NewBooking = Omit<Booking, "id">;

/** Quem usa o agendamento só conhece esta interface; trocar por um banco depois é criar outra classe. */
export interface BookingRepository {
  listByDate(date: string): Promise<Booking[]>;
  create(booking: NewBooking): Promise<Booking>;
}

export class SlotUnavailableError extends Error {
  constructor() {
    super("Este horário não está mais disponível.");
    this.name = "SlotUnavailableError";
  }
}
