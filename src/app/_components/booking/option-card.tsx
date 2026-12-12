import type { ReactNode } from "react";

interface OptionCardProps {
  name: string;
  value: string;
  checked: boolean;
  onChange: (value: string) => void;
  title: string;
  description: string;
  aside?: ReactNode;
}

// Rádio nativo escondido + cartão: setas do teclado e leitor de tela funcionam sem código extra.
export function OptionCard({
  name,
  value,
  checked,
  onChange,
  title,
  description,
  aside,
}: OptionCardProps) {
  return (
    <label className="group flex min-h-16 cursor-pointer items-center gap-4 rounded-lg border border-input px-4 py-4 transition-colors hover:border-primary/60 has-[:checked]:border-primary has-[:checked]:bg-secondary has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-ring">
      <input
        type="radio"
        name={name}
        value={value}
        checked={checked}
        onChange={() => onChange(value)}
        className="sr-only"
      />
      <span
        aria-hidden
        className="flex size-5 shrink-0 items-center justify-center rounded-full border border-muted-foreground transition-colors group-has-[:checked]:border-primary"
      >
        <span className="size-2.5 scale-0 rounded-full bg-primary transition-transform duration-300 group-has-[:checked]:scale-100" />
      </span>
      <span className="flex min-w-0 flex-1 flex-wrap items-center justify-between gap-x-4 gap-y-1">
        <span>
          <span className="block text-lg">{title}</span>
          <span className="block text-sm text-muted-foreground">{description}</span>
        </span>
        {aside && <span className="font-heading text-xl text-primary">{aside}</span>}
      </span>
    </label>
  );
}
