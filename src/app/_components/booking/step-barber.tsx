"use client";

import { useState } from "react";

import { BARBERS } from "@/config/barbers";

import { OptionCard } from "./option-card";
import { StepFrame } from "./step-frame";

export const ANY_BARBER = "any";

interface StepBarberProps {
  value: string;
  shouldFocus: boolean;
  onNext: (barberChoice: string) => void;
  onBack: (barberChoice: string) => void;
}

export function StepBarber({ value, shouldFocus, onNext, onBack }: StepBarberProps) {
  const [selected, setSelected] = useState(value);

  return (
    <StepFrame
      step={2}
      title="Escolha o barbeiro"
      shouldFocus={shouldFocus}
      onSubmit={() => onNext(selected)}
      onBack={() => onBack(selected)}
    >
      <fieldset className="grid min-w-0 gap-3">
        <legend className="sr-only">Barbeiro</legend>
        <OptionCard
          name="barber"
          value={ANY_BARBER}
          checked={selected === ANY_BARBER}
          onChange={setSelected}
          title="Sem preferência"
          description="Deixe o horário decidir"
        />
        {BARBERS.map((barber) => (
          <OptionCard
            key={barber.id}
            name="barber"
            value={barber.id}
            checked={selected === barber.id}
            onChange={setSelected}
            title={barber.name}
            description={barber.specialty}
          />
        ))}
      </fieldset>
    </StepFrame>
  );
}
