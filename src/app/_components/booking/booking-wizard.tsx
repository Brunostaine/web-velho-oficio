"use client";

import { MotionConfig, motion } from "motion/react";
import { useState } from "react";

import { BARBERS } from "@/config/barbers";
import { SERVICES } from "@/config/services";
import { pickBarber } from "@/lib/booking/availability";
import { InMemoryBookingRepository } from "@/lib/booking/in-memory-booking-repository";
import { SlotUnavailableError, type Booking } from "@/lib/booking/types";

import { BookingSummary } from "./booking-summary";
import { StepBarber, ANY_BARBER } from "./step-barber";
import { StepDate } from "./step-date";
import { StepDetails, type CustomerDetails } from "./step-details";
import { StepService } from "./step-service";
import { StepTime } from "./step-time";

const EASE = [0.22, 1, 0.36, 1] as const;

interface Choices {
  serviceId: string;
  barberChoice: string;
  date: string | null;
  startTime: string | null;
}

const INITIAL_CHOICES: Choices = {
  serviceId: SERVICES[0].id,
  barberChoice: ANY_BARBER,
  date: null,
  startTime: null,
};

const EMPTY_CUSTOMER: CustomerDetails = { name: "", phone: "" };

export function BookingWizard() {
  const [step, setStep] = useState(1);
  const [choices, setChoices] = useState<Choices>(INITIAL_CHOICES);
  const [customer, setCustomer] = useState<CustomerDetails>(EMPTY_CUSTOMER);
  const [booking, setBooking] = useState<Booking | null>(null);
  const [notice, setNotice] = useState<string | null>(null);
  // Uma instância por visitante, só na memória do navegador. Nunca no servidor.
  const [repository] = useState(() => new InMemoryBookingRepository());
  // Só mexe no foco e anima depois que o visitante interage, para não roubar o foco ao abrir a página.
  const [hasInteracted, setHasInteracted] = useState(false);

  function goTo(nextStep: number, update: Partial<Choices> = {}) {
    setChoices((current) => ({ ...current, ...update }));
    setStep(nextStep);
    setHasInteracted(true);
  }

  async function handleConfirm(details: CustomerDetails) {
    const { serviceId, barberChoice, date, startTime } = choices;
    if (!date || !startTime) return goTo(3);

    const service = SERVICES.find((item) => item.id === serviceId) ?? SERVICES[0];
    const bookings = await repository.listByDate(date);
    const barberId = pickBarber(
      {
        date,
        durationInMinutes: service.durationInMinutes,
        barberChoice,
        barberIds: BARBERS.map((barber) => barber.id),
        bookings,
        now: new Date(),
      },
      startTime,
    );

    try {
      if (!barberId) throw new SlotUnavailableError();
      const created = await repository.create({
        serviceId,
        barberId,
        date,
        startTime,
        durationInMinutes: service.durationInMinutes,
        customerName: details.name,
        customerPhone: details.phone,
      });
      setCustomer(details);
      setBooking(created);
      setNotice(null);
      setStep(6);
      setHasInteracted(true);
    } catch (error) {
      if (!(error instanceof SlotUnavailableError)) throw error;
      setCustomer(details);
      setNotice(`Atenção: ${startTime} já foi reservado. Escolha outro horário.`);
      goTo(4, { startTime: null });
    }
  }

  function handleRestart() {
    setChoices(INITIAL_CHOICES);
    setCustomer(EMPTY_CUSTOMER);
    setBooking(null);
    setNotice(null);
    goTo(1);
  }

  return (
    <div className="mx-auto w-full max-w-2xl rounded-lg border border-border bg-card p-6 md:p-10">
      {/* "user": quem pediu menos movimento no sistema vê só o surgimento, sem deslocamento. */}
      <MotionConfig reducedMotion="user">
        <motion.div
          key={step}
          initial={hasInteracted ? { opacity: 0, x: 16 } : false}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.4, ease: EASE }}
        >
          {step === 1 && (
            <StepService
              value={choices.serviceId}
              shouldFocus={hasInteracted}
              onNext={(serviceId) => goTo(2, { serviceId })}
            />
          )}
          {step === 2 && (
            <StepBarber
              value={choices.barberChoice}
              shouldFocus={hasInteracted}
              onNext={(barberChoice) => goTo(3, { barberChoice })}
              onBack={(barberChoice) => goTo(1, { barberChoice })}
            />
          )}
          {step === 3 && (
            <StepDate
              value={choices.date}
              shouldFocus={hasInteracted}
              onNext={(date) => goTo(4, { date })}
              onBack={(date) => goTo(2, { date })}
            />
          )}
          {step === 4 && choices.date && (
            <StepTime
              repository={repository}
              serviceId={choices.serviceId}
              barberChoice={choices.barberChoice}
              date={choices.date}
              value={choices.startTime}
              notice={notice}
              shouldFocus={hasInteracted}
              onNext={(startTime) => {
                setNotice(null);
                goTo(5, { startTime });
              }}
              onBack={() => goTo(3)}
            />
          )}
          {step === 5 && (
            <StepDetails
              value={customer}
              shouldFocus={hasInteracted}
              onConfirm={handleConfirm}
              onBack={(details) => {
                setCustomer(details);
                goTo(4);
              }}
            />
          )}
          {step === 6 && booking && <BookingSummary booking={booking} onRestart={handleRestart} />}
        </motion.div>
      </MotionConfig>
    </div>
  );
}
