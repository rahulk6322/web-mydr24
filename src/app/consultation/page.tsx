import type { Metadata } from "next";
import { PageHero } from "@/components/layout/page-hero";
import { Section } from "@/components/ui/section";
import { ConsultationFinder } from "./consultation-client";

export const metadata: Metadata = {
  title: "Quick Doctor Consultation",
  description:
    "AI smart triage routes you to the right specialist for an instant video, voice or chat consult with a digital prescription in minutes.",
};

export default function ConsultationPage() {
  return (
    <>
      <PageHero
        eyebrow="Consult in under 2 minutes"
        title="See the right doctor, instantly"
        description="AI triage, your choice of video, voice or chat, digital prescriptions and follow-ups — all in one secure consultation experience."
      />
      <Section>
        <ConsultationFinder />
      </Section>
    </>
  );
}
