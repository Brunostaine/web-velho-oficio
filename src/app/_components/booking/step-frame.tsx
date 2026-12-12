"use client";

import { useEffect, useRef, type FormEvent, type ReactNode } from "react";

import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";

import { StepProgress } from "./step-progress";

export const TOTAL_STEPS = 5;

interface StepFrameProps {
  step: number;
  title: string;
  /** Se faltar, o passo não mostra o botão Continuar. */
  onSubmit?: () => void | Promise<void>;
  submitLabel?: string;
  isSubmitDisabled?: boolean;
  onBack?: () => void;
  /** Leva o foco ao título quando o passo muda, para teclado e leitor de tela acompanharem. */
  shouldFocus: boolean;
  children: ReactNode;
}

export function StepFrame({
  step,
  title,
  onSubmit,
  submitLabel = "Continuar",
  isSubmitDisabled = false,
  onBack,
  shouldFocus,
  children,
}: StepFrameProps) {
  const headingRef = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    if (shouldFocus) headingRef.current?.focus();
  }, [shouldFocus]);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    onSubmit?.();
  }

  return (
    <form onSubmit={handleSubmit}>
      <p aria-hidden className="text-xs tracking-[0.2em] text-primary uppercase">
        Passo {step} de {TOTAL_STEPS}
      </p>
      <h3
        ref={headingRef}
        tabIndex={-1}
        className="mt-3 font-heading text-3xl outline-none md:text-4xl"
      >
        <span className="sr-only">
          Passo {step} de {TOTAL_STEPS}:{" "}
        </span>
        {title}
      </h3>
      <StepProgress step={step} totalSteps={TOTAL_STEPS} />

      <div className="mt-8">{children}</div>

      <div className="mt-8 flex flex-wrap gap-3">
        {onBack && (
          <button
            type="button"
            onClick={onBack}
            className={cn(buttonVariants({ variant: "outline" }), "h-12 flex-1 px-6 text-base")}
          >
            Voltar
          </button>
        )}
        {onSubmit && (
          <button
            type="submit"
            disabled={isSubmitDisabled}
            className={cn(buttonVariants(), "h-12 flex-1 px-6 text-base")}
          >
            {submitLabel}
          </button>
        )}
      </div>
    </form>
  );
}
