import {
  Ambulance,
  Stethoscope,
  CalendarCheck,
  Home,
  HeartPulse,
  Activity,
  type LucideIcon,
} from "lucide-react";

export const siteConfig = {
  name: "MYDR24",
  tagline: "Open Doors To Better Health",
  description:
    "MYDR24 is an AI-powered healthcare ecosystem for emergency medical services, instant doctor consultation, appointment booking, home healthcare and remote patient monitoring.",
  url: "https://mydr24.com",
};

export type Service = {
  slug: string;
  title: string;
  short: string;
  description: string;
  icon: LucideIcon;
  accent: "brand" | "medical" | "emergency";
  highlights: string[];
};

export const services: Service[] = [
  {
    slug: "emergency",
    title: "Emergency Medical Services",
    short: "Get help now",
    description:
      "One tap dispatches the nearest medical team with live GPS tracking, ETA and automatic emergency-contact alerts.",
    icon: Ambulance,
    accent: "emergency",
    highlights: ["GPS dispatch", "Live tracking", "Auto contact alerts", "Medical history shared"],
  },
  {
    slug: "consultation",
    title: "Quick Doctor Consultation",
    short: "See a doctor in 2 min",
    description:
      "AI smart triage routes you to the right specialist for an instant video, voice or chat consult with a digital prescription.",
    icon: Stethoscope,
    accent: "brand",
    highlights: ["AI triage", "Video / voice / chat", "Digital prescription", "Insurance ready"],
  },
  {
    slug: "appointments",
    title: "Appointment Booking",
    short: "Book online or in-clinic",
    description:
      "Live slots, calendar sync, reminders and a smart queue system for online consults, clinic and hospital visits.",
    icon: CalendarCheck,
    accent: "brand",
    highlights: ["Live slots", "Google Calendar sync", "Reminders", "Queue system"],
  },
  {
    slug: "home-healthcare",
    title: "Home Visit & Healthcare",
    short: "Care at your doorstep",
    description:
      "Doctor and nurse home visits, diagnostics, physiotherapy and long-term home care plans with verified professionals.",
    icon: Home,
    accent: "medical",
    highlights: ["Doctor & nurse visits", "Blood collection & ECG", "OTP verified", "Care subscriptions"],
  },
  {
    slug: "home-care-plans",
    title: "Long-Term Home Care",
    short: "ICU at home & elder care",
    description:
      "Post-surgery, palliative, mother & baby and critical care plans with nursing, nutrition and medication management.",
    icon: HeartPulse,
    accent: "medical",
    highlights: ["ICU at home", "Elder & post-surgery", "Care plans", "Medication management"],
  },
  {
    slug: "remote-monitoring",
    title: "Remote Patient Monitoring",
    short: "Real-time vitals",
    description:
      "Enterprise RPM with wearable integration, an AI health score, predictive alerts and dashboards for patient, doctor and family.",
    icon: Activity,
    accent: "brand",
    highlights: ["Wearable IoT", "AI health score", "Predictive alerts", "Family dashboard"],
  },
];

export type NavGroup = {
  label: string;
  items: { label: string; href: string; description?: string }[];
};

export const megaMenu: NavGroup[] = [
  {
    label: "Services",
    items: [
      { label: "Emergency Services", href: "/emergency", description: "Ambulance & rapid response" },
      { label: "Doctor Consultation", href: "/consultation", description: "Instant video / chat" },
      { label: "Appointments", href: "/appointments", description: "Book clinic & hospital visits" },
      { label: "Home Healthcare", href: "/home-healthcare", description: "Care at your doorstep" },
      { label: "Remote Monitoring", href: "/remote-monitoring", description: "Real-time vitals & RPM" },
    ],
  },
  {
    label: "Company",
    items: [
      { label: "About", href: "/about", description: "Our mission & story" },
      { label: "How It Works", href: "/how-it-works", description: "From request to recovery" },
      { label: "Pricing", href: "/pricing", description: "Plans for everyone" },
      { label: "Enterprise", href: "/enterprise", description: "Corporate healthcare" },
    ],
  },
];

export const mainNav = [
  { label: "Doctors", href: "/doctors" },
  { label: "How It Works", href: "/how-it-works" },
  { label: "Pricing", href: "/pricing" },
  { label: "Enterprise", href: "/enterprise" },
];

export const footerNav: { title: string; links: { label: string; href: string }[] }[] = [
  {
    title: "Services",
    links: [
      { label: "Emergency", href: "/emergency" },
      { label: "Consultation", href: "/consultation" },
      { label: "Appointments", href: "/appointments" },
      { label: "Home Healthcare", href: "/home-healthcare" },
      { label: "Remote Monitoring", href: "/remote-monitoring" },
    ],
  },
  {
    title: "Company",
    links: [
      { label: "About", href: "/about" },
      { label: "Careers", href: "/careers" },
      { label: "Partners", href: "/partners" },
      { label: "Investors", href: "/investors" },
      { label: "Blog", href: "/blog" },
    ],
  },
  {
    title: "For Business",
    links: [
      { label: "Enterprise", href: "/enterprise" },
      { label: "Corporate Healthcare", href: "/enterprise#corporate" },
      { label: "Insurance", href: "/insurance" },
      { label: "Pricing", href: "/pricing" },
    ],
  },
  {
    title: "Support",
    links: [
      { label: "Help Center", href: "/help" },
      { label: "Contact", href: "/contact" },
      { label: "Privacy", href: "/privacy" },
      { label: "Terms", href: "/terms" },
    ],
  },
];

export const liveStats: {
  label: string;
  value: number;
  suffix: string;
  decimals?: number;
}[] = [
  { label: "Patients served", value: 1_200_000, suffix: "+" },
  { label: "Verified doctors", value: 18_500, suffix: "+" },
  { label: "Cities covered", value: 240, suffix: "+" },
  { label: "Avg. response", value: 8, suffix: " min", decimals: 0 },
];
