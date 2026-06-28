import type { Metadata } from "next";
import { PageHero } from "@/components/layout/page-hero";
import { Section } from "@/components/ui/section";
import { DoctorCard } from "@/components/doctor-card";
import { doctors } from "@/lib/mock-data";

export const metadata: Metadata = {
  title: "Find a Doctor",
  description:
    "Browse 18,500+ verified doctors across specialties. Check ratings, experience and availability, then consult in minutes.",
};

export default function DoctorsPage() {
  return (
    <>
      <PageHero
        eyebrow="18,500+ verified doctors"
        title="Find your doctor"
        description="Every doctor on MYDR24 is identity-verified and rated by real patients. Browse by specialty and consult in minutes."
      />
      <Section>
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {doctors.map((d) => (
            <DoctorCard key={d.id} doctor={d} />
          ))}
        </div>
      </Section>
    </>
  );
}
