"use client";

import { useState } from "react";

import { SERVICES } from "@/config/services";
import { formatCurrency } from "@/utils/format-currency";

import { OptionCard } from "./option-card";
import { StepFrame } from "./step-frame";

interface StepServiceProps {
  value: string;
  shouldFocus: boolean;
  onNext: (serviceId: string) => void;
}

export function StepService({ value, shouldFocus, onNext }: StepServiceProps) {
  const [selected, setSelected] = useState(value);

  return (
    <StepFrame
      step={1}
      title="Escolha o serviço"
      shouldFocus={shouldFocus}
      onSubmit={() => onNext(selected)}
    >
      <fieldset className="grid min-w-0 gap-3">
        <legend className="sr-only">Serviço</legend>
        {SERVICES.map((service) => (
          <OptionCard
            key={service.id}
            name="service"
            value={service.id}
            checked={selected === service.id}
            onChange={setSelected}
            title={service.name}
            description={`${service.durationInMinutes} min`}
            aside={formatCurrency(service.priceInCents)}
          />
        ))}
      </fieldset>
    </StepFrame>
  );
}
