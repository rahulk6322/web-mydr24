import { Section, SectionHeading } from "@/components/ui/section";
import { Reveal } from "@/components/ui/reveal";
import { howItWorks } from "@/lib/mock-data";

export function HowItWorks() {
  return (
    <Section className="bg-card/50">
      <SectionHeading
        eyebrow="How it works"
        title="From request to recovery"
        description="A frictionless journey designed around the moments that matter most."
      />

      <div className="relative mt-16 grid gap-8 lg:grid-cols-4">
        <div className="absolute left-0 right-0 top-7 hidden h-px bg-gradient-to-r from-transparent via-border to-transparent lg:block" />
        {howItWorks.map((item, i) => (
          <Reveal key={item.step} delay={i * 0.08}>
            <div className="relative text-center lg:text-left">
              <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-brand-gradient font-display text-lg font-bold text-white shadow-glow lg:mx-0">
                {item.step}
              </div>
              <h3 className="mt-5 text-lg font-semibold">{item.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                {item.description}
              </p>
            </div>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}
