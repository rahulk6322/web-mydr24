"use client";

import * as React from "react";
import { MessageSquare, Phone, Sparkles, Video } from "lucide-react";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { DoctorCard } from "@/components/doctor-card";
import { doctors, specialties } from "@/lib/mock-data";
import { cn } from "@/lib/utils";

const modes = [
  { key: "video", label: "Video", icon: Video },
  { key: "voice", label: "Voice", icon: Phone },
  { key: "chat", label: "Chat", icon: MessageSquare },
] as const;

export function ConsultationFinder() {
  const [specialty, setSpecialty] = React.useState<string>("All");
  const [mode, setMode] = React.useState<string>("video");

  const filtered = React.useMemo(
    () =>
      specialty === "All"
        ? doctors
        : doctors.filter((d) => d.specialty === specialty),
    [specialty],
  );

  return (
    <div className="grid gap-8 lg:grid-cols-[280px_1fr]">
      {/* Sidebar */}
      <aside className="space-y-6">
        <Card className="border-brand/30 bg-brand/5 p-5">
          <div className="flex items-center gap-2 text-brand">
            <Sparkles className="h-5 w-5" />
            <span className="text-sm font-semibold">AI Smart Triage</span>
          </div>
          <p className="mt-2 text-sm text-muted-foreground">
            Describe your symptoms and our AI suggests the right specialist in
            seconds.
          </p>
          <textarea
            rows={3}
            placeholder="e.g. chest tightness and shortness of breath"
            className="mt-3 w-full resize-none rounded-xl border border-border bg-background p-3 text-sm outline-none focus:ring-2 focus:ring-brand/40"
          />
          <button className="mt-3 w-full rounded-full bg-brand py-2.5 text-sm font-semibold text-white transition-colors hover:bg-brand-600">
            Analyze symptoms
          </button>
        </Card>

        <div>
          <p className="mb-2 text-sm font-semibold">Consultation mode</p>
          <div className="grid grid-cols-3 gap-2">
            {modes.map((m) => {
              const Icon = m.icon;
              return (
                <button
                  key={m.key}
                  onClick={() => setMode(m.key)}
                  className={cn(
                    "flex flex-col items-center gap-1 rounded-xl border p-3 text-xs font-medium transition-colors",
                    mode === m.key
                      ? "border-brand bg-brand/10 text-brand"
                      : "border-border text-muted-foreground hover:bg-muted",
                  )}
                >
                  <Icon className="h-5 w-5" />
                  {m.label}
                </button>
              );
            })}
          </div>
        </div>

        <div>
          <p className="mb-2 text-sm font-semibold">Specialty</p>
          <div className="flex flex-wrap gap-2">
            {["All", ...specialties].map((s) => (
              <button
                key={s}
                onClick={() => setSpecialty(s)}
                className={cn(
                  "rounded-full px-3 py-1.5 text-xs font-medium transition-colors",
                  specialty === s
                    ? "bg-brand text-white"
                    : "bg-muted text-muted-foreground hover:bg-border",
                )}
              >
                {s}
              </button>
            ))}
          </div>
        </div>
      </aside>

      {/* Results */}
      <div>
        <div className="mb-4 flex items-center justify-between">
          <p className="text-sm text-muted-foreground">
            <span className="font-semibold text-foreground">{filtered.length}</span>{" "}
            doctors available for{" "}
            <Badge tone="brand" className="ml-1">
              {mode}
            </Badge>
          </p>
        </div>
        <div className="grid gap-5 sm:grid-cols-2">
          {filtered.map((d) => (
            <DoctorCard key={d.id} doctor={d} />
          ))}
        </div>
      </div>
    </div>
  );
}
