import type { Metadata } from "next";
import { PageHero } from "@/components/layout/page-hero";
import { Section } from "@/components/ui/section";
import { AppointmentBooking } from "./appointments-client";

export const metadata: Metadata = {
  title: "Appointment Booking",
  description:
    "Book online consultations, clinic and hospital visits with live slots, calendar sync, reminders and a smart queue system.",
};

export default function AppointmentsPage() {
  return (
    <>
      <PageHero
        eyebrow="Book in seconds"
        title="Appointments that fit your life"
        description="Live availability, instant confirmation, reminders and Google Calendar sync — for online consults, clinic and hospital visits."
      />
      <Section>
        <AppointmentBooking />
      </Section>
    </>
  );
}
