"use client";

import { useEffect, useRef } from "react";

import { buttonVariants } from "@/components/ui/button";
import { BARBERS } from "@/config/barbers";
import { SERVICES } from "@/config/services";
import { buildBudgetMessage, buildWhatsAppUrl } from "@/lib/booking/whatsapp";
import type { Booking } from "@/lib/booking/types";
import { cn } from "@/lib/utils";
import { formatCurrency } from "@/utils/format-currency";
import { formatDateLabel, formatLongDate } from "@/utils/format-date";

import { StepProgress } from "./step-progress";
import { TOTAL_STEPS } from "./step-frame";

interface BookingSummaryProps {
  booking: Booking;
  onRestart: () => void;
}

export function BookingSummary({ booking, onRestart }: BookingSummaryProps) {
  const headingRef = useRef<HTMLHeadingElement>(null);
  const service = SERVICES.find((item) => item.id === booking.serviceId) ?? SERVICES[0];
  const barber = BARBERS.find((item) => item.id === booking.barberId) ?? BARBERS[0];

  useEffect(() => {
    headingRef.current?.focus();
  }, []);

  const whatsappUrl = buildWhatsAppUrl(
    buildBudgetMessage({
      service: `${service.name} (${service.durationInMinutes} min)`,
      barber: barber.name,
      date: formatLongDate(booking.date),
      time: booking.startTime,
      name: booking.customerName,
    }),
  );

  const rows = [
    ["Serviço", `${service.name} · ${service.durationInMinutes} min`],
    ["Barbeiro", barber.name],
    ["Data", formatDateLabel(booking.date)],
    ["Horário", booking.startTime],
    ["Nome", booking.customerName],
    ["Telefone", booking.customerPhone],
  ];

  return (
    <div>
      <h3 ref={headingRef} tabIndex={-1} className="font-heading text-3xl outline-none md:text-4xl">
        Resumo do agendamento
      </h3>
      <StepProgress step={TOTAL_STEPS} totalSteps={TOTAL_STEPS} />

      <p className="mt-6 text-lg text-muted-foreground">Horário reservado nesta sessão.</p>

      <dl className="mt-6 rounded-lg border border-border bg-background/40 p-5">
        {rows.map(([label, value]) => (
          <div key={label} className="flex justify-between gap-4 py-2">
            <dt className="text-sm text-muted-foreground">{label}</dt>
            <dd className="text-right">{value}</dd>
          </div>
        ))}
        <div className="mt-2 flex items-baseline justify-between gap-4 border-t border-border pt-4">
          <dt>Total</dt>
          <dd className="font-heading text-3xl text-primary">
            {formatCurrency(service.priceInCents)}
          </dd>
        </div>
      </dl>

      <p className="mt-8 text-lg">Gostou do projeto? Peça um orçamento para a sua barbearia.</p>
      <p className="mt-1 text-sm text-muted-foreground">A mensagem já vai pronta; é só enviar.</p>

      <div className="mt-6 grid gap-3">
        <a
          href={whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          className={cn(
            buttonVariants(),
            "h-auto min-h-12 px-4 py-3 text-center text-base whitespace-normal",
          )}
        >
          Pedir orçamento pelo WhatsApp
          <span className="sr-only"> (abre em uma nova aba)</span>
        </a>
        <button
          type="button"
          onClick={onRestart}
          className={cn(buttonVariants({ variant: "outline" }), "h-12 px-6 text-base")}
        >
          Novo agendamento
        </button>
      </div>
    </div>
  );
}
