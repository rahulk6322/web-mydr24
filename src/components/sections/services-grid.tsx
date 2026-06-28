import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Card } from "@/components/ui/card";
import { Section, SectionHeading } from "@/components/ui/section";
import { Reveal } from "@/components/ui/reveal";
import { services } from "@/lib/site";
import { cn } from "@/lib/utils";

const accentMap = {
  brand: "bg-brand/10 text-brand",
  medical: "bg-medical/10 text-medical",
  emergency: "bg-emergency/10 text-emergency",
} as const;

export function ServicesGrid() {
  return (
    <Section id="services">
      <SectionHeading
        eyebrow="One platform, complete care"
        title="Everything you need, intelligently connected"
        description="From a life-threatening emergency to long-term home care — MYDR24 covers the full spectrum of healthcare in a single, premium experience."
      />

      <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {services.map((service, i) => {
          const Icon = service.icon;
          return (
            <Reveal key={service.slug} delay={i * 0.06}>
              <Link href={`/${service.slug}`} className="group block h-full">
                <Card className="h-full p-6 hover:-translate-y-1 hover:shadow-elevated">
                  <div
                    className={cn(
                      "inline-flex h-12 w-12 items-center justify-center rounded-xl",
                      accentMap[service.accent],
                    )}
                  >
                    <Icon className="h-6 w-6" />
                  </div>
                  <h3 className="mt-5 text-lg font-semibold tracking-tight">
                    {service.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                    {service.description}
                  </p>
                  <ul className="mt-4 flex flex-wrap gap-2">
                    {service.highlights.slice(0, 3).map((h) => (
                      <li
                        key={h}
                        className="rounded-full bg-muted px-2.5 py-1 text-xs text-muted-foreground"
                      >
                        {h}
                      </li>
                    ))}
                  </ul>
                  <span className="mt-5 inline-flex items-center gap-1 text-sm font-semibold text-brand">
                    Explore
                    <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                  </span>
                </Card>
              </Link>
            </Reveal>
          );
        })}
      </div>
    </Section>
  );
}
