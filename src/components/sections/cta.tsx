import { ArrowRight, Phone } from "lucide-react";
import { Button } from "@/components/ui/button";

export function CTA() {
  return (
    <section className="py-20 sm:py-28">
      <div className="container">
        <div className="relative overflow-hidden rounded-3xl bg-brand-gradient px-8 py-16 text-center text-white shadow-elevated sm:px-16">
          <div className="pointer-events-none absolute inset-0 bg-hero-grid [background-size:28px_28px] opacity-20" />
          <div className="pointer-events-none absolute -right-16 -top-16 h-64 w-64 rounded-full bg-white/10 blur-2xl" />
          <h2 className="relative font-display text-3xl font-bold tracking-tight sm:text-4xl">
            Better health is one tap away
          </h2>
          <p className="relative mx-auto mt-4 max-w-xl text-base text-white/85">
            Join over a million people who trust MYDR24 for emergencies,
            consultations and everyday care.
          </p>
          <div className="relative mt-8 flex flex-wrap justify-center gap-3">
            <Button href="/emergency" variant="glass" size="lg" className="text-white">
              <Phone className="h-5 w-5" /> Get Help Now
            </Button>
            <Button
              href="/consultation"
              size="lg"
              className="bg-white text-brand hover:bg-white/90"
            >
              Book a Doctor <ArrowRight className="h-5 w-5" />
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
