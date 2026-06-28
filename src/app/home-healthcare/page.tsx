import type { Metadata } from "next";
import {
  CalendarClock,
  CheckCircle2,
  MapPin,
  ShieldCheck,
  Stethoscope,
  Star,
} from "lucide-react";
import { PageHero } from "@/components/layout/page-hero";
import { Section, SectionHeading } from "@/components/ui/section";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { homeServices } from "@/lib/mock-data";
import { formatCurrency } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Home Visit & Healthcare",
  description:
    "Doctor and nurse home visits, diagnostics, physiotherapy and vaccinations at your doorstep with verified, OTP-secured professionals.",
};

const flow = [
  { icon: Stethoscope, label: "Choose service" },
  { icon: MapPin, label: "Set location" },
  { icon: CalendarClock, label: "Pick a time" },
  { icon: ShieldCheck, label: "OTP verified arrival" },
  { icon: CheckCircle2, label: "Service & rating" },
];

const categoryTone = {
  Doctor: "brand",
  Nurse: "medical",
  Diagnostics: "neutral",
  Therapy: "success",
} as const;

export default function HomeHealthcarePage() {
  return (
    <>
      <PageHero
        tone="medical"
        eyebrow="Care at your doorstep"
        title="Bring the clinic home"
        description="Verified doctors, nurses and diagnostics that come to you — booked in seconds, tracked in real time and secured with OTP verification."
      />

      <Section>
        <SectionHeading
          align="left"
          eyebrow="Simple booking flow"
          title="From request to rating in 5 steps"
        />
        <div className="mt-10 grid gap-4 sm:grid-cols-3 lg:grid-cols-5">
          {flow.map((f, i) => {
            const Icon = f.icon;
            return (
              <Card key={f.label} className="p-5 text-center">
                <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-xl bg-medical/10 text-medical">
                  <Icon className="h-6 w-6" />
                </div>
                <p className="mt-3 text-xs font-semibold uppercase tracking-wide text-muted-foreground">
                  Step {i + 1}
                </p>
                <p className="mt-1 text-sm font-medium">{f.label}</p>
              </Card>
            );
          })}
        </div>
      </Section>

      <Section className="bg-card/50">
        <SectionHeading
          align="left"
          eyebrow="Popular services"
          title="Book a home visit"
        />
        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {homeServices.map((s) => (
            <Card key={s.id} className="flex flex-col p-6">
              <div className="flex items-start justify-between">
                <h3 className="text-lg font-semibold">{s.name}</h3>
                <Badge tone={categoryTone[s.category]}>{s.category}</Badge>
              </div>
              <p className="mt-2 text-sm text-muted-foreground">
                Duration · {s.duration}
              </p>
              <div className="mt-4 flex items-center gap-1 text-xs text-muted-foreground">
                <Star className="h-3.5 w-3.5 fill-amber-400 text-amber-400" />
                4.9 · 2,000+ visits
              </div>
              <div className="mt-5 flex items-center justify-between border-t border-border pt-4">
                <p className="text-lg font-bold">{formatCurrency(s.price)}</p>
                <Button size="sm" variant="medical">
                  Book now
                </Button>
              </div>
            </Card>
          ))}
        </div>
      </Section>
    </>
  );
}
