import * as React from "react";
import { Badge } from "@/components/ui/badge";

export function PageHero({
  eyebrow,
  title,
  description,
  tone = "brand",
  children,
}: {
  eyebrow?: string;
  title: React.ReactNode;
  description?: React.ReactNode;
  tone?: "brand" | "medical" | "emergency";
  children?: React.ReactNode;
}) {
  return (
    <section className="relative overflow-hidden border-b border-border">
      <div className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute inset-0 bg-hero-grid [background-size:32px_32px] opacity-50" />
        <div className="absolute -left-24 -top-24 h-80 w-80 rounded-full bg-brand/15 blur-3xl" />
        <div className="absolute -right-24 top-10 h-80 w-80 rounded-full bg-medical/15 blur-3xl" />
      </div>
      <div className="container py-16 sm:py-20">
        <div className="max-w-2xl">
          {eyebrow ? <Badge tone={tone}>{eyebrow}</Badge> : null}
          <h1 className="mt-5 font-display text-4xl font-bold leading-[1.08] tracking-tight sm:text-5xl">
            {title}
          </h1>
          {description ? (
            <p className="mt-5 text-lg leading-relaxed text-muted-foreground">
              {description}
            </p>
          ) : null}
        </div>
        {children}
      </div>
    </section>
  );
}
