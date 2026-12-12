import { cn } from "@/lib/utils";

interface StepProgressProps {
  step: number;
  totalSteps: number;
}

// Só visual: quem usa leitor de tela ouve "Passo X de Y" no título.
export function StepProgress({ step, totalSteps }: StepProgressProps) {
  return (
    <div aria-hidden className="mt-5 flex gap-2">
      {Array.from({ length: totalSteps }, (_, index) => (
        <span
          key={index}
          className={cn(
            "h-1 flex-1 rounded-full transition-colors duration-500",
            index < step ? "bg-primary" : "bg-muted",
          )}
        />
      ))}
    </div>
  );
}
