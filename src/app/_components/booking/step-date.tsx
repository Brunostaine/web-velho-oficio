"use client";

import { useState } from "react";

import { getBookingDays } from "@/lib/booking/availability";
import { cn } from "@/lib/utils";
import {
  formatDayOfMonth,
  formatLongDate,
  formatMonthYear,
  formatWeekdayShort,
} from "@/utils/format-date";

import { StepFrame } from "./step-frame";

interface StepDateProps {
  value: string | null;
  shouldFocus: boolean;
  onNext: (date: string) => void;
  onBack: (date: string) => void;
}

export function StepDate({ value, shouldFocus, onNext, onBack }: StepDateProps) {
  // "Hoje" só é lido aqui, no navegador, depois que o visitante chega a este passo.
  const [days] = useState(() => getBookingDays(new Date()));
  const [selected, setSelected] = useState(
    () => value ?? days.find((day) => day.isOpen)?.date ?? days[0].date,
  );

  const firstDate = days[0].date;
  const lastDate = days[days.length - 1].date;
  const monthLabel =
    formatMonthYear(firstDate) === formatMonthYear(lastDate)
      ? formatMonthYear(firstDate)
      : `${formatMonthYear(firstDate)} · ${formatMonthYear(lastDate)}`;

  return (
    <StepFrame
      step={3}
      title="Escolha a data"
      shouldFocus={shouldFocus}
      onSubmit={() => onNext(selected)}
      onBack={() => onBack(selected)}
    >
      <fieldset>
        <legend className="mb-4 text-sm text-muted-foreground">{monthLabel}</legend>
        <div className="grid grid-cols-5 gap-2 sm:grid-cols-7">
          {days.map((day) => (
            <label
              key={day.date}
              className={cn(
                "group flex min-h-16 flex-col items-center justify-center rounded-lg border border-border px-1 py-2 transition-colors has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-ring",
                day.isOpen
                  ? "cursor-pointer hover:border-primary/60 has-[:checked]:border-primary has-[:checked]:bg-primary has-[:checked]:text-primary-foreground"
                  : "cursor-not-allowed text-muted-foreground",
              )}
            >
              <input
                type="radio"
                name="date"
                value={day.date}
                checked={selected === day.date}
                disabled={!day.isOpen}
                onChange={() => setSelected(day.date)}
                className="sr-only"
              />
              <span className="sr-only">
                {formatLongDate(day.date)}
                {day.isOpen ? "" : ", fechado"}
              </span>
              <span aria-hidden className="text-xs tracking-[0.15em] uppercase">
                {formatWeekdayShort(day.date)}
              </span>
              <span
                aria-hidden
                className={cn("font-heading text-2xl", !day.isOpen && "line-through")}
              >
                {formatDayOfMonth(day.date)}
              </span>
            </label>
          ))}
        </div>
      </fieldset>
      <p className="mt-4 text-sm text-muted-foreground">
        Domingo: fechado. Você pode agendar nos próximos 14 dias.
      </p>
    </StepFrame>
  );
}
