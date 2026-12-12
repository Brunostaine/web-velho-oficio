"use client";

import { MotionConfig, motion } from "motion/react";
import { useState } from "react";

import { SERVICES } from "@/config/services";

import { ANY_BARBER, StepBarber } from "./step-barber";
import { StepDate } from "./step-date";
import { StepFrame } from "./step-frame";
import { StepService } from "./step-service";

const EASE = [0.22, 1, 0.36, 1] as const;

interface Choices {
  serviceId: string;
  barberChoice: string;
  date: string | null;
}

export function BookingWizard() {
  const [step, setStep] = useState(1);
  const [choices, setChoices] = useState<Choices>({
    serviceId: SERVICES[0].id,
    barberChoice: ANY_BARBER,
    date: null,
  });
  // Só mexe no foco e anima depois que o visitante interage, para não roubar o foco ao abrir a página.
  const [hasInteracted, setHasInteracted] = useState(false);

  function goTo(nextStep: number, update: Partial<Choices> = {}) {
    setChoices((current) => ({ ...current, ...update }));
    setStep(nextStep);
    setHasInteracted(true);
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
          {step === 4 && (
            // Temporário: o horário, os dados e o resumo chegam na próxima etapa.
            <StepFrame step={4} title="Escolha o horário" shouldFocus onBack={() => goTo(3)}>
              <p className="text-muted-foreground">Esta parte chega na próxima etapa.</p>
            </StepFrame>
          )}
        </motion.div>
      </MotionConfig>
    </div>
  );
}
