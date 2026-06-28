import type { Metadata } from "next";
import { Check, HeartPulse } from "lucide-react";
import { PageHero } from "@/components/layout/page-hero";
import { Section, SectionHeading } from "@/components/ui/section";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { carePlans } from "@/lib/mock-data";
import { formatCurrency } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Long-Term Home Care",
  description:
    "ICU at home, elder care, post-surgery, palliative and mother & baby care with nursing, nutrition and medication management.",
};

const inclusions = [
  "Dedicated care manager",
  "Trained nursing staff",
  "Medication management",
  "Physiotherapy & nutrition",
  "24×7 emergency escalation",
  "Family dashboard access",
];

export default function HomeCarePlansPage() {
  return (
    <>
      <PageHero
        tone="medical"
        eyebrow="Long-term & critical care"
        title="Hospital-grade care, at home"
        description="From ICU setups to elder and post-surgery care, our subscription plans combine skilled professionals, equipment and continuous monitoring."
      />

      <Section>
        <div className="grid gap-6 lg:grid-cols-4">
          {carePlans.map((plan, i) => (
            <Card
              key={plan.id}
              className={
                i === 2
                  ? "relative border-brand p-6 shadow-glow"
                  : "p-6"
              }
            >
              {i === 2 ? (
                <Badge tone="brand" className="absolute -top-3 left-6">
                  Most comprehensive
                </Badge>
              ) : null}
              <HeartPulse className="h-7 w-7 text-medical" />
              <h3 className="mt-4 text-lg font-semibold">{plan.name}</h3>
              <p className="text-sm text-muted-foreground">{plan.tagline}</p>
              <p className="mt-4">
                <span className="text-3xl font-bold">
                  {formatCurrency(plan.price)}
                </span>
                <span className="text-sm text-muted-foreground">/{plan.period}</span>
              </p>
              <Button className="mt-5 w-full" variant={i === 2 ? "primary" : "outline"}>
                Get started
              </Button>
            </Card>
          ))}
        </div>

        <Card className="mt-10 p-8">
          <SectionHeading
            align="left"
            eyebrow="Every plan includes"
            title="Comprehensive, coordinated care"
          />
          <ul className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {inclusions.map((item) => (
              <li key={item} className="flex items-center gap-3 text-sm">
                <span className="flex h-6 w-6 items-center justify-center rounded-full bg-medical/15 text-medical">
                  <Check className="h-4 w-4" />
                </span>
                {item}
              </li>
            ))}
          </ul>
        </Card>
      </Section>
    </>
  );
}
