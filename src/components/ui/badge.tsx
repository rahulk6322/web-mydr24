import * as React from "react";
import { cn } from "@/lib/utils";

type Tone = "brand" | "medical" | "emergency" | "neutral" | "success";

const tones: Record<Tone, string> = {
  brand: "bg-brand/10 text-brand-700 dark:text-brand-100 ring-brand/20",
  medical: "bg-medical/10 text-medical-600 dark:text-medical-500 ring-medical/20",
  emergency: "bg-emergency/10 text-emergency-600 dark:text-emergency-500 ring-emergency/20",
  success: "bg-success/10 text-success ring-success/20",
  neutral: "bg-muted text-muted-foreground ring-border",
};

export function Badge({
  className,
  tone = "brand",
  ...props
}: React.HTMLAttributes<HTMLSpanElement> & { tone?: Tone }) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-medium ring-1 ring-inset",
        tones[tone],
        className,
      )}
      {...props}
    />
  );
}
