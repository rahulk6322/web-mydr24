import type { Metadata } from "next";
import {
  Activity,
  Bell,
  Droplets,
  Heart,
  Thermometer,
  TriangleAlert,
  Wind,
} from "lucide-react";
import { PageHero } from "@/components/layout/page-hero";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { vitals } from "@/lib/mock-data";
import { cn } from "@/lib/utils";
import { VitalsChart } from "./vitals-chart";
import { Sparkline } from "./sparkline";

export const metadata: Metadata = {
  title: "Remote Patient Monitoring",
  description:
    "Enterprise RPM with wearable integration, AI health score, predictive alerts and dashboards for patient, doctor and family.",
};

const statusTone = {
  normal: "success",
  watch: "brand",
  alert: "emergency",
} as const;

const statusColor = {
  normal: "#22C55E",
  watch: "#2563EB",
  alert: "#EF4444",
} as const;

const iconMap: Record<string, typeof Heart> = {
  hr: Heart,
  bp: Activity,
  spo2: Droplets,
  temp: Thermometer,
  resp: Wind,
  glucose: Droplets,
};

const alerts = [
  { level: "alert" as const, text: "Blood sugar trending high (142 mg/dL) over last 3 readings", time: "12 min ago" },
  { level: "watch" as const, text: "Systolic BP slightly elevated this afternoon", time: "1 hr ago" },
  { level: "normal" as const, text: "Daily step goal achieved", time: "3 hr ago" },
];

export default function RemoteMonitoringPage() {
  return (
    <>
      <PageHero
        eyebrow="Enterprise RPM"
        title="Every vital, in real time"
        description="Continuous monitoring from wearables and IoT devices, an AI health score and predictive alerts — for patients, doctors and families."
      />

      <section className="container py-12">
        {/* Top row: health score + chart */}
        <div className="grid gap-6 lg:grid-cols-[320px_1fr]">
          <Card className="flex flex-col items-center justify-center p-8 text-center">
            <p className="text-sm font-medium text-muted-foreground">AI Health Score</p>
            <div className="relative mt-4 flex h-40 w-40 items-center justify-center">
              <svg className="h-full w-full -rotate-90" viewBox="0 0 100 100">
                <circle cx="50" cy="50" r="44" fill="none" stroke="hsl(var(--muted))" strokeWidth="8" />
                <circle
                  cx="50"
                  cy="50"
                  r="44"
                  fill="none"
                  stroke="#16C784"
                  strokeWidth="8"
                  strokeLinecap="round"
                  strokeDasharray={`${2 * Math.PI * 44}`}
                  strokeDashoffset={`${2 * Math.PI * 44 * (1 - 0.92)}`}
                />
              </svg>
              <div className="absolute flex flex-col items-center">
                <span className="font-display text-4xl font-bold">92</span>
                <span className="text-xs text-muted-foreground">/ 100</span>
              </div>
            </div>
            <Badge tone="success" className="mt-4">Excellent</Badge>
            <p className="mt-3 text-xs text-muted-foreground">
              Based on 6 vitals · updated continuously
            </p>
          </Card>

          <Card className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="text-lg font-semibold">24-hour trends</h3>
                <p className="text-sm text-muted-foreground">Heart rate & systolic BP</p>
              </div>
              <Badge tone="brand">
                <span className="h-2 w-2 animate-pulse rounded-full bg-brand" /> Live
              </Badge>
            </div>
            <div className="mt-4">
              <VitalsChart />
            </div>
          </Card>
        </div>

        {/* Vitals grid */}
        <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {vitals.map((v) => {
            const Icon = iconMap[v.key] ?? Activity;
            return (
              <Card key={v.key} className="p-5">
                <div className="flex items-start justify-between">
                  <div className="flex items-center gap-2">
                    <span
                      className={cn(
                        "flex h-9 w-9 items-center justify-center rounded-lg",
                        v.status === "alert"
                          ? "bg-emergency/10 text-emergency"
                          : v.status === "watch"
                            ? "bg-brand/10 text-brand"
                            : "bg-medical/10 text-medical",
                      )}
                    >
                      <Icon className="h-5 w-5" />
                    </span>
                    <span className="text-sm font-medium text-muted-foreground">
                      {v.label}
                    </span>
                  </div>
                  <Badge tone={statusTone[v.status]}>{v.status}</Badge>
                </div>
                <div className="mt-4 flex items-end justify-between">
                  <p className="font-display text-3xl font-bold">
                    {v.value}
                    <span className="ml-1 text-sm font-medium text-muted-foreground">
                      {v.unit}
                    </span>
                  </p>
                  <Sparkline data={v.trend} color={statusColor[v.status]} />
                </div>
              </Card>
            );
          })}
        </div>

        {/* Alerts */}
        <Card className="mt-6 p-6">
          <div className="flex items-center gap-2">
            <Bell className="h-5 w-5 text-brand" />
            <h3 className="text-lg font-semibold">Predictive alerts</h3>
          </div>
          <ul className="mt-4 divide-y divide-border">
            {alerts.map((a, i) => (
              <li key={i} className="flex items-center gap-3 py-3">
                <span
                  className={cn(
                    "flex h-8 w-8 shrink-0 items-center justify-center rounded-full",
                    a.level === "alert"
                      ? "bg-emergency/10 text-emergency"
                      : a.level === "watch"
                        ? "bg-brand/10 text-brand"
                        : "bg-medical/10 text-medical",
                  )}
                >
                  <TriangleAlert className="h-4 w-4" />
                </span>
                <p className="flex-1 text-sm">{a.text}</p>
                <span className="text-xs text-muted-foreground">{a.time}</span>
              </li>
            ))}
          </ul>
        </Card>
      </section>
    </>
  );
}
