/**
 * Mock data for the MYDR24 Phase 1 frontend.
 * In later phases this is replaced by API calls (TanStack Query) backed by
 * Prisma/PostgreSQL. Keep shapes stable so the swap is mechanical.
 */

export type Doctor = {
  id: string;
  name: string;
  specialty: string;
  rating: number;
  reviews: number;
  experience: number;
  fee: number;
  available: boolean;
  nextSlot: string;
  languages: string[];
  avatar: string;
};

export const doctors: Doctor[] = [
  {
    id: "d1",
    name: "Dr. Ananya Rao",
    specialty: "Cardiologist",
    rating: 4.9,
    reviews: 1284,
    experience: 14,
    fee: 699,
    available: true,
    nextSlot: "Today, 6:30 PM",
    languages: ["English", "Hindi", "Telugu"],
    avatar: "https://i.pravatar.cc/160?img=47",
  },
  {
    id: "d2",
    name: "Dr. Marcus Lee",
    specialty: "General Physician",
    rating: 4.8,
    reviews: 2041,
    experience: 9,
    fee: 399,
    available: true,
    nextSlot: "In 2 minutes",
    languages: ["English", "Mandarin"],
    avatar: "https://i.pravatar.cc/160?img=12",
  },
  {
    id: "d3",
    name: "Dr. Priya Menon",
    specialty: "Pediatrician",
    rating: 5.0,
    reviews: 967,
    experience: 11,
    fee: 549,
    available: false,
    nextSlot: "Tomorrow, 10:00 AM",
    languages: ["English", "Hindi", "Malayalam"],
    avatar: "https://i.pravatar.cc/160?img=32",
  },
  {
    id: "d4",
    name: "Dr. James Okafor",
    specialty: "Dermatologist",
    rating: 4.7,
    reviews: 1530,
    experience: 12,
    fee: 599,
    available: true,
    nextSlot: "Today, 7:15 PM",
    languages: ["English"],
    avatar: "https://i.pravatar.cc/160?img=15",
  },
  {
    id: "d5",
    name: "Dr. Sofia Garcia",
    specialty: "Psychiatrist",
    rating: 4.9,
    reviews: 842,
    experience: 16,
    fee: 899,
    available: true,
    nextSlot: "Today, 8:00 PM",
    languages: ["English", "Spanish"],
    avatar: "https://i.pravatar.cc/160?img=45",
  },
  {
    id: "d6",
    name: "Dr. Aarav Sharma",
    specialty: "Orthopedic Surgeon",
    rating: 4.8,
    reviews: 1102,
    experience: 18,
    fee: 799,
    available: false,
    nextSlot: "Tomorrow, 12:30 PM",
    languages: ["English", "Hindi"],
    avatar: "https://i.pravatar.cc/160?img=51",
  },
];

export const specialties = [
  "General Physician",
  "Cardiologist",
  "Pediatrician",
  "Dermatologist",
  "Psychiatrist",
  "Orthopedic Surgeon",
  "Gynecologist",
  "ENT Specialist",
];

export type EmergencyStep = {
  key: string;
  label: string;
  description: string;
  time: string;
};

export const emergencyTimeline: EmergencyStep[] = [
  { key: "created", label: "Request Created", description: "Your emergency request was received", time: "0:00" },
  { key: "assigned", label: "Medical Team Assigned", description: "Dr. team + paramedic dispatched", time: "0:42" },
  { key: "enroute", label: "Medical Team En Route", description: "Ambulance is on the way to you", time: "1:10" },
  { key: "reached", label: "Reached Location", description: "Team has arrived at your location", time: "7:55" },
  { key: "treatment", label: "Treatment Started", description: "On-site care in progress", time: "9:20" },
  { key: "completed", label: "Completed", description: "Care complete, summary shared", time: "—" },
];

export type HomeService = {
  id: string;
  name: string;
  price: number;
  duration: string;
  category: "Doctor" | "Nurse" | "Diagnostics" | "Therapy";
};

export const homeServices: HomeService[] = [
  { id: "h1", name: "Doctor Home Visit", price: 1299, duration: "30–45 min", category: "Doctor" },
  { id: "h2", name: "Nurse Home Visit", price: 699, duration: "45–60 min", category: "Nurse" },
  { id: "h3", name: "Blood Sample Collection", price: 299, duration: "15 min", category: "Diagnostics" },
  { id: "h4", name: "ECG at Home", price: 599, duration: "20 min", category: "Diagnostics" },
  { id: "h5", name: "Physiotherapy Session", price: 899, duration: "45 min", category: "Therapy" },
  { id: "h6", name: "Vaccination", price: 499, duration: "15 min", category: "Nurse" },
];

export const carePlans = [
  { id: "c1", name: "Elder Care", tagline: "Companionship + medical", price: 24999, period: "month" },
  { id: "c2", name: "Post-Surgery Care", tagline: "Recovery at home", price: 34999, period: "month" },
  { id: "c3", name: "ICU at Home", tagline: "Critical care setup", price: 79999, period: "month" },
  { id: "c4", name: "Mother & Baby Care", tagline: "Newborn + postnatal", price: 29999, period: "month" },
];

export type Vital = {
  key: string;
  label: string;
  value: number;
  unit: string;
  status: "normal" | "watch" | "alert";
  trend: number[];
};

export const vitals: Vital[] = [
  { key: "hr", label: "Heart Rate", value: 72, unit: "bpm", status: "normal", trend: [70, 74, 71, 73, 69, 72, 72] },
  { key: "bp", label: "Blood Pressure", value: 128, unit: "mmHg", status: "watch", trend: [120, 124, 130, 126, 128, 131, 128] },
  { key: "spo2", label: "SpO2", value: 98, unit: "%", status: "normal", trend: [97, 98, 98, 99, 98, 97, 98] },
  { key: "temp", label: "Temperature", value: 98.4, unit: "°F", status: "normal", trend: [98.2, 98.4, 98.6, 98.3, 98.4, 98.5, 98.4] },
  { key: "resp", label: "Respiratory", value: 16, unit: "rpm", status: "normal", trend: [15, 16, 17, 16, 15, 16, 16] },
  { key: "glucose", label: "Blood Sugar", value: 142, unit: "mg/dL", status: "alert", trend: [110, 120, 135, 128, 140, 145, 142] },
];

export const vitalsSeries = Array.from({ length: 24 }, (_, i) => ({
  time: `${i}:00`,
  heartRate: 64 + Math.round(12 * Math.sin(i / 3) + (i % 4)),
  spo2: 96 + (i % 3),
  systolic: 118 + Math.round(8 * Math.sin(i / 4) + (i % 3)),
}));

export const testimonials = [
  {
    quote:
      "I pressed the emergency button and a team reached my father in under 8 minutes. The live tracking kept our whole family calm.",
    name: "Neha Kapoor",
    role: "Daughter & caregiver",
    avatar: "https://i.pravatar.cc/120?img=20",
  },
  {
    quote:
      "Booked a video consult at midnight, had a prescription in 12 minutes. MYDR24 feels like the future of healthcare.",
    name: "David Chen",
    role: "Patient",
    avatar: "https://i.pravatar.cc/120?img=14",
  },
  {
    quote:
      "The RPM dashboard lets me monitor 40 post-discharge patients with predictive alerts. It has genuinely changed our workflow.",
    name: "Dr. Lakshmi Iyer",
    role: "Internal Medicine",
    avatar: "https://i.pravatar.cc/120?img=41",
  },
];

export const howItWorks = [
  { step: "01", title: "Tell us what you need", description: "Emergency, consult, appointment or home care — start in one tap with AI triage." },
  { step: "02", title: "Get matched instantly", description: "Our engine matches you to the nearest verified professional with live ETA." },
  { step: "03", title: "Receive care", description: "Video, in-person or at home — with secure records and digital prescriptions." },
  { step: "04", title: "Stay monitored", description: "Follow-ups, reminders and remote monitoring keep recovery on track." },
];
