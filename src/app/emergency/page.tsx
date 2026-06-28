import type { Metadata } from "next";
import { Ambulance, Clock, HeartPulse, PhoneCall } from "lucide-react";
import { PageHero } from "@/components/layout/page-hero";
import { Section } from "@/components/ui/section";
import { Card } from "@/components/ui/card";
import { EmergencyDispatch } from "./emergency-client";

export const metadata: Metadata = {
  title: "Emergency Medical Services",
  description:
    "One tap dispatches the nearest medical team with live GPS tracking, ETA and automatic emergency-contact alerts.",
};

const features = [
  { icon: Clock, title: "8-minute average response", text: "Optimized dispatch routing gets help to you fast." },
  { icon: Ambulance, title: "Live ambulance tracking", text: "Watch your medical team approach in real time." },
  { icon: HeartPulse, title: "Medical history shared", text: "Responders arrive already knowing your history." },
  { icon: PhoneCall, title: "Auto contact alerts", text: "Loved ones are notified the moment you request help." },
];

export default function EmergencyPage() {
  return (
    <>
      <PageHero
        tone="emergency"
        eyebrow="Emergency · Always on"
        title="Help, the moment you need it most"
        description="Like calling an ambulance, reinvented. One tap shares your location, dispatches the nearest team and keeps everyone informed with live status."
      />

      <Section>
        <EmergencyDispatch />

        <div className="mt-16 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {features.map((f) => {
            const Icon = f.icon;
            return (
              <Card key={f.title} className="p-6">
                <Icon className="h-7 w-7 text-emergency" />
                <h3 className="mt-4 font-semibold">{f.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                  {f.text}
                </p>
              </Card>
            );
          })}
        </div>
      </Section>
    </>
  );
}
