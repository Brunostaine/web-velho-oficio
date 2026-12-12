"use client";

import { useEffect, useState } from "react";

import { BARBERS } from "@/config/barbers";
import { SERVICES } from "@/config/services";
import { getDaySlots } from "@/lib/booking/availability";
import { findNextAvailableDate } from "@/lib/booking/find-next-available-date";
import type { Booking, BookingRepository } from "@/lib/booking/types";
import { cn } from "@/lib/utils";
import { formatDateLabel } from "@/utils/format-date";

import { StepFrame } from "./step-frame";

const BARBER_IDS = BARBERS.map((barber) => barber.id);

interface StepTimeProps {
  repository: BookingRepository;
  serviceId: string;
  barberChoice: string;
  date: string;
  value: string | null;
  /** Aviso vindo da confirmação, por exemplo "09:30 já foi reservado". */
  notice: string | null;
  shouldFocus: boolean;
  onNext: (startTime: string) => void;
  onBack: () => void;
}

interface LoadedDay {
  date: string;
  bookings: Booking[];
  nextDate: string | null;
}

export function StepTime({
  repository,
  serviceId,
  barberChoice,
  date,
  value,
  notice,
  shouldFocus,
  onNext,
  onBack,
}: StepTimeProps) {
  const service = SERVICES.find((item) => item.id === serviceId) ?? SERVICES[0];
  // "Agora" só é lido aqui, no navegador, depois que o visitante chega a este passo.
  const [now] = useState(() => new Date());
  const [loaded, setLoaded] = useState<LoadedDay | null>(null);
  const [selected, setSelected] = useState<string | null>(value);

  useEffect(() => {
    let isCancelled = false;

    async function load() {
      const bookings = await repository.listByDate(date);
      const hasFreeSlot = getDaySlots({
        date,
        durationInMinutes: service.durationInMinutes,
        barberChoice,
        barberIds: BARBER_IDS,
        bookings,
        now,
      }).some((slot) => slot.isFree);
      const nextDate = hasFreeSlot
        ? null
        : await findNextAvailableDate({
            repository,
            afterDate: date,
            durationInMinutes: service.durationInMinutes,
            barberChoice,
            now,
          });
      if (!isCancelled) setLoaded({ date, bookings, nextDate });
    }

    load();
    return () => {
      isCancelled = true;
    };
  }, [repository, date, service.durationInMinutes, barberChoice, now]);

  const isLoading = loaded === null || loaded.date !== date;
  const slots = isLoading
    ? []
    : getDaySlots({
        date,
        durationInMinutes: service.durationInMinutes,
        barberChoice,
        barberIds: BARBER_IDS,
        bookings: loaded.bookings,
        now,
      });
  const freeSlots = slots.filter((slot) => slot.isFree);
  // Se o horário guardado não serve mais (outro serviço, outro barbeiro), usa o primeiro livre.
  const current =
    selected && freeSlots.some((slot) => slot.time === selected)
      ? selected
      : (freeSlots[0]?.time ?? null);
  const hasNoSlots = !isLoading && freeSlots.length === 0;
  const summary = `${formatDateLabel(date)} · ${service.name} · ${service.durationInMinutes} min`;

  return (
    <StepFrame
      step={4}
      title="Escolha o horário"
      shouldFocus={shouldFocus}
      onSubmit={current ? () => onNext(current) : undefined}
      isSubmitDisabled={current === null}
      onBack={onBack}
    >
      <p aria-live="polite" className="text-sm text-muted-foreground">
        {summary}
        {isLoading && " · carregando horários…"}
      </p>

      {notice && (
        <p
          role="alert"
          className="mt-4 rounded-lg border border-destructive px-4 py-3 text-sm text-foreground"
        >
          {notice}
        </p>
      )}

      {hasNoSlots && (
        <div className="mt-4 rounded-lg border border-border p-6">
          <h4 className="font-heading text-2xl">Sem horários livres neste dia</h4>
          <p className="mt-3 text-muted-foreground">
            Todos os horários de {formatDateLabel(date)} já foram reservados.{" "}
            {loaded?.nextDate
              ? `O próximo dia com vaga é ${formatDateLabel(loaded.nextDate)}.`
              : "Não há vaga nos próximos dias para esta combinação: tente outro barbeiro."}
          </p>
          <button
            type="button"
            onClick={onBack}
            className="mt-5 inline-flex h-12 w-full items-center justify-center rounded-lg border border-border px-6 text-base transition-colors hover:bg-muted"
          >
            Escolher outra data
          </button>
        </div>
      )}

      {slots.length > 0 && (
        <fieldset className="mt-4">
          <legend className="sr-only">Horário</legend>
          <div className="grid grid-cols-3 gap-2 sm:grid-cols-4">
            {slots.map((slot) => (
              <label
                key={slot.time}
                className={cn(
                  "flex min-h-12 items-center justify-center rounded-lg border border-border px-2 text-base transition-colors has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-ring",
                  slot.isFree
                    ? "cursor-pointer hover:border-primary/60 has-[:checked]:border-primary has-[:checked]:bg-primary has-[:checked]:text-primary-foreground"
                    : "cursor-not-allowed bg-muted/40 text-muted-foreground line-through",
                )}
              >
                <input
                  type="radio"
                  name="time"
                  value={slot.time}
                  checked={current === slot.time}
                  disabled={!slot.isFree}
                  onChange={() => setSelected(slot.time)}
                  className="sr-only"
                />
                {slot.time}
                {!slot.isFree && <span className="sr-only"> (ocupado)</span>}
              </label>
            ))}
          </div>
          <p className="mt-4 text-sm text-muted-foreground">Riscado: horário já ocupado.</p>
        </fieldset>
      )}
    </StepFrame>
  );
}
