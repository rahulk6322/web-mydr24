"use client";

import * as React from "react";
import { motion } from "framer-motion";
import { Building2, Calendar, Check, MonitorSmartphone, Stethoscope } from "lucide-react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { doctors } from "@/lib/mock-data";
import { cn } from "@/lib/utils";

const visitTypes = [
  { key: "online", label: "Online Consultation", icon: MonitorSmartphone },
  { key: "clinic", label: "Clinic Visit", icon: Stethoscope },
  { key: "hospital", label: "Hospital Visit", icon: Building2 },
];

const days = ["Mon 30", "Tue 31", "Wed 01", "Thu 02", "Fri 03"];
const slots = ["09:00", "09:30", "10:30", "11:00", "14:00", "15:30", "16:00", "18:30"];

export function AppointmentBooking() {
  const [type, setType] = React.useState("online");
  const [doctorId, setDoctorId] = React.useState(doctors[0].id);
  const [day, setDay] = React.useState(days[0]);
  const [slot, setSlot] = React.useState<string | null>(null);
  const [confirmed, setConfirmed] = React.useState(false);

  const doctor = doctors.find((d) => d.id === doctorId)!;

  if (confirmed) {
    return (
      <motion.div
        initial={{ opacity: 0, scale: 0.96 }}
        animate={{ opacity: 1, scale: 1 }}
      >
        <Card className="mx-auto max-w-lg p-8 text-center">
          <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-medical/15 text-medical">
            <Check className="h-8 w-8" />
          </div>
          <h3 className="mt-5 text-xl font-bold">Appointment confirmed</h3>
          <p className="mt-2 text-sm text-muted-foreground">
            {visitTypes.find((v) => v.key === type)?.label} with{" "}
            <span className="font-semibold text-foreground">{doctor.name}</span> on{" "}
            <span className="font-semibold text-foreground">{day}</span> at{" "}
            <span className="font-semibold text-foreground">{slot}</span>.
          </p>
          <p className="mt-1 text-xs text-muted-foreground">
            A reminder and calendar invite have been sent to you.
          </p>
          <div className="mt-6 flex justify-center gap-3">
            <Button variant="outline" onClick={() => setConfirmed(false)}>
              Book another
            </Button>
            <Button href="/remote-monitoring">Go to dashboard</Button>
          </div>
        </Card>
      </motion.div>
    );
  }

  return (
    <div className="grid gap-6 lg:grid-cols-[1fr_360px]">
      <div className="space-y-6">
        <Card className="p-6">
          <p className="text-sm font-semibold">1 · Visit type</p>
          <div className="mt-3 grid gap-3 sm:grid-cols-3">
            {visitTypes.map((v) => {
              const Icon = v.icon;
              return (
                <button
                  key={v.key}
                  onClick={() => setType(v.key)}
                  className={cn(
                    "flex flex-col items-center gap-2 rounded-xl border p-4 text-sm font-medium transition-colors",
                    type === v.key
                      ? "border-brand bg-brand/10 text-brand"
                      : "border-border text-muted-foreground hover:bg-muted",
                  )}
                >
                  <Icon className="h-6 w-6" />
                  {v.label}
                </button>
              );
            })}
          </div>
        </Card>

        <Card className="p-6">
          <p className="text-sm font-semibold">2 · Choose doctor</p>
          <div className="mt-3 space-y-2">
            {doctors.slice(0, 4).map((d) => (
              <button
                key={d.id}
                onClick={() => setDoctorId(d.id)}
                className={cn(
                  "flex w-full items-center justify-between rounded-xl border p-3 text-left transition-colors",
                  doctorId === d.id ? "border-brand bg-brand/5" : "border-border hover:bg-muted",
                )}
              >
                <div>
                  <p className="text-sm font-semibold">{d.name}</p>
                  <p className="text-xs text-muted-foreground">{d.specialty}</p>
                </div>
                {doctorId === d.id ? (
                  <span className="flex h-6 w-6 items-center justify-center rounded-full bg-brand text-white">
                    <Check className="h-4 w-4" />
                  </span>
                ) : null}
              </button>
            ))}
          </div>
        </Card>

        <Card className="p-6">
          <p className="text-sm font-semibold">3 · Pick a slot</p>
          <div className="mt-3 flex gap-2 overflow-x-auto pb-1">
            {days.map((d) => (
              <button
                key={d}
                onClick={() => setDay(d)}
                className={cn(
                  "shrink-0 rounded-xl border px-4 py-2 text-sm font-medium transition-colors",
                  day === d ? "border-brand bg-brand text-white" : "border-border hover:bg-muted",
                )}
              >
                {d}
              </button>
            ))}
          </div>
          <div className="mt-4 grid grid-cols-4 gap-2">
            {slots.map((s) => (
              <button
                key={s}
                onClick={() => setSlot(s)}
                className={cn(
                  "rounded-lg border py-2 text-sm font-medium tabular-nums transition-colors",
                  slot === s
                    ? "border-medical bg-medical text-white"
                    : "border-border hover:bg-muted",
                )}
              >
                {s}
              </button>
            ))}
          </div>
        </Card>
      </div>

      {/* Summary */}
      <div className="lg:sticky lg:top-24 lg:self-start">
        <Card className="p-6">
          <p className="text-sm font-semibold">Booking summary</p>
          <dl className="mt-4 space-y-3 text-sm">
            <Row label="Type" value={visitTypes.find((v) => v.key === type)?.label ?? "—"} />
            <Row label="Doctor" value={doctor.name} />
            <Row label="Specialty" value={doctor.specialty} />
            <Row label="Date" value={day} />
            <Row label="Time" value={slot ?? "Select a slot"} />
          </dl>
          <div className="mt-4 flex items-center justify-between border-t border-border pt-4">
            <span className="text-sm text-muted-foreground">Consultation fee</span>
            <span className="text-lg font-bold">₹{doctor.fee}</span>
          </div>
          <Button
            className="mt-5 w-full"
            onClick={() => setConfirmed(true)}
            {...(!slot ? { disabled: true } : {})}
          >
            <Calendar className="h-4 w-4" /> Confirm appointment
          </Button>
          {!slot ? (
            <p className="mt-2 text-center text-xs text-muted-foreground">
              Choose a time slot to continue
            </p>
          ) : (
            <Badge tone="success" className="mt-3 w-full justify-center">
              Slot held for 5 minutes
            </Badge>
          )}
        </Card>
      </div>
    </div>
  );
}

function Row({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex items-center justify-between gap-4">
      <dt className="text-muted-foreground">{label}</dt>
      <dd className="text-right font-medium">{value}</dd>
    </div>
  );
}
