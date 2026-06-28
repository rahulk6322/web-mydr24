import {
  Bot,
  Globe,
  Lock,
  Bell,
  CreditCard,
  Accessibility,
  Wifi,
  LineChart,
} from "lucide-react";
import { Section, SectionHeading } from "@/components/ui/section";
import { Card } from "@/components/ui/card";
import { Reveal } from "@/components/ui/reveal";

const features = [
  { icon: Bot, title: "AI Health Assistant", text: "Smart triage and recommendations that route you to the right care, fast." },
  { icon: LineChart, title: "Predictive Analytics", text: "AI health scores and early-warning alerts from continuous monitoring." },
  { icon: Lock, title: "Enterprise Security", text: "End-to-end encryption, audit trails and HIPAA-ready architecture." },
  { icon: CreditCard, title: "Seamless Payments", text: "Wallet, subscriptions, insurance, GST invoices and instant refunds." },
  { icon: Bell, title: "Real-time Notifications", text: "Live status, push, WhatsApp and SMS so you never miss an update." },
  { icon: Globe, title: "Multi-language", text: "Localized experience with language switching across the platform." },
  { icon: Accessibility, title: "WCAG AA+ Accessible", text: "Designed for everyone, with full keyboard and screen-reader support." },
  { icon: Wifi, title: "Wearable & IoT", text: "Connect devices for continuous vitals straight into your dashboard." },
];

export function Features() {
  return (
    <Section>
      <SectionHeading
        eyebrow="Built for trust & scale"
        title="Premium features, enterprise foundations"
        description="Every detail is engineered for speed, safety and a delightfully human experience."
      />
      <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {features.map((f, i) => {
          const Icon = f.icon;
          return (
            <Reveal key={f.title} delay={(i % 4) * 0.06}>
              <Card className="h-full p-6">
                <Icon className="h-7 w-7 text-brand" />
                <h3 className="mt-4 font-semibold">{f.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                  {f.text}
                </p>
              </Card>
            </Reveal>
          );
        })}
      </div>
    </Section>
  );
}
