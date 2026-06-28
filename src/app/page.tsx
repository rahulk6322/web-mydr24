import { Hero } from "@/components/sections/hero";
import { LiveStats } from "@/components/sections/live-stats";
import { ServicesGrid } from "@/components/sections/services-grid";
import { HowItWorks } from "@/components/sections/how-it-works";
import { Features } from "@/components/sections/features";
import { Testimonials } from "@/components/sections/testimonials";
import { CTA } from "@/components/sections/cta";

export default function HomePage() {
  return (
    <>
      <Hero />
      <LiveStats />
      <ServicesGrid />
      <HowItWorks />
      <Features />
      <Testimonials />
      <CTA />
    </>
  );
}
