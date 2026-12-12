"use client";

import { useRef, useState, type FormEvent } from "react";

import { Field, inputClassName } from "@/components/shared/field";
import { PhoneInput } from "@/components/shared/phone-input";
import { isValidPhone } from "@/utils/phone";

import { StepFrame } from "./step-frame";

export interface CustomerDetails {
  name: string;
  phone: string;
}

interface StepDetailsProps {
  value: CustomerDetails;
  shouldFocus: boolean;
  onConfirm: (details: CustomerDetails) => void | Promise<void>;
  onBack: (details: CustomerDetails) => void;
}

interface Errors {
  name?: string;
  phone?: string;
}

export function StepDetails({ value, shouldFocus, onConfirm, onBack }: StepDetailsProps) {
  const [name, setName] = useState(value.name);
  const [phone, setPhone] = useState(value.phone);
  const [errors, setErrors] = useState<Errors>({});
  const nameRef = useRef<HTMLInputElement>(null);
  const phoneRef = useRef<HTMLInputElement>(null);

  function handleSubmit() {
    const nextErrors: Errors = {};
    if (name.trim() === "") nextErrors.name = "Digite seu nome.";
    if (!isValidPhone(phone)) {
      nextErrors.phone = "Telefone incompleto. Digite o DDD e o número, ex.: (61) 91234-5678.";
    }
    setErrors(nextErrors);

    // Leva o foco ao primeiro campo com erro.
    if (nextErrors.name) return nameRef.current?.focus();
    if (nextErrors.phone) return phoneRef.current?.focus();

    return onConfirm({ name: name.trim(), phone });
  }

  return (
    <StepFrame
      step={5}
      title="Seus dados"
      shouldFocus={shouldFocus}
      onSubmit={handleSubmit}
      submitLabel="Ver resumo"
      onBack={() => onBack({ name, phone })}
    >
      <div className="grid gap-6">
        <Field
          id="customer-name"
          label="Nome"
          hint="Como você quer ser chamado."
          error={errors.name}
        >
          {(controlProps) => (
            <input
              {...controlProps}
              ref={nameRef}
              type="text"
              autoComplete="name"
              placeholder="ex.: João Silva"
              value={name}
              onChange={(event: FormEvent<HTMLInputElement>) => setName(event.currentTarget.value)}
              className={inputClassName}
            />
          )}
        </Field>
        <Field id="customer-phone" label="Telefone (WhatsApp)" error={errors.phone}>
          {(controlProps) => (
            <PhoneInput
              {...controlProps}
              ref={phoneRef}
              placeholder="ex.: (61) 91234-5678"
              value={phone}
              onValueChange={setPhone}
              className={inputClassName}
            />
          )}
        </Field>
      </div>
    </StepFrame>
  );
}
