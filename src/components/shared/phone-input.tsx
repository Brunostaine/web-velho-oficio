import type { ComponentProps } from "react";

import { formatPhone } from "@/utils/phone";

interface PhoneInputProps extends Omit<ComponentProps<"input">, "onChange" | "value"> {
  value: string;
  onValueChange: (value: string) => void;
}

/** Campo de telefone brasileiro com máscara: (61) 91234-5678. */
export function PhoneInput({ value, onValueChange, ...props }: PhoneInputProps) {
  return (
    <input
      type="tel"
      inputMode="tel"
      autoComplete="tel"
      value={formatPhone(value)}
      onChange={(event) => onValueChange(formatPhone(event.target.value))}
      {...props}
    />
  );
}
