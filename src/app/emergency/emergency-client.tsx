"use client";

import * as React from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Check, MapPin, Navigation, Phone, ShieldAlert, Users } from "lucide-react";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { emergencyTimeline } from "@/lib/mock-data";
import { cn } from "@/lib/utils";

export function EmergencyDispatch() {
  const [active, setActive] = React.useState(false);
  const [stepIndex, setStepIndex] = React.useState(-1);

  React.useEffect(() => {
    if (!active) return;
    setStepIndex(0);
    const timers = emergencyTimeline.map((_, i) =>
      setTimeout(() => setStepIndex(i), i * 1600),
    );
    return () => timers.forEach(clearTimeout);
  }, [active]);

  const reset = () => {
    setActive(false);
    setStepIndex(-1);
  };

  return (
    <div className="grid gap-6 lg:grid-cols-[1fr_1.1fr]">
      {/* Control / status panel */}
      <Card className="overflow-hidden p-0">
        <div className="bg-emergency p-6 text-white">
          <div className="flex items-center gap-2">
            <ShieldAlert className="h-5 w-5" />
            <span className="text-sm font-semibold uppercase tracking-wide">
              Emergency dispatch
            </span>
          </div>
          <p className="mt-2 text-2xl font-bold">
            {active ? "Help is on the way" : "Press for immediate help"}
          </p>
        </div>

        <div className="p-6">
          {!active ? (
            <div className="flex flex-col items-center py-6 text-center">
              <button
                onClick={() => setActive(true)}
                className="group relative flex h-40 w-40 items-center justify-center rounded-full bg-emergency text-white shadow-[0_16px_48px_-12px_rgba(239,68,68,0.7)] transition-transform hover:scale-105 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-emergency/40"
              >
                <span className="absolute inline-flex h-full w-full animate-pulse-ring rounded-full bg-emergency/50" />
                <span className="relative flex flex-col items-center">
                  <Phone className="h-10 w-10" />
                  <span className="mt-2 text-sm font-bold">SOS</span>
                </span>
              </button>
              <p className="mt-6 max-w-xs text-sm text-muted-foreground">
                Tapping shares your GPS location, medical history and alerts your
                emergency contacts automatically.
              </p>
            </div>
          ) : (
            <div className="space-y-4">
              <div className="flex items-center justify-between rounded-xl bg-muted p-4">
                <div className="flex items-center gap-3">
                  <span className="flex h-10 w-10 items-center justify-center rounded-full bg-medical/15 text-medical">
                    <Users className="h-5 w-5" />
                  </span>
                  <div>
                    <p className="text-sm font-semibold">City Medical Rapid Unit</p>
                    <p className="text-xs text-muted-foreground">Paramedic + ER doctor</p>
                  </div>
                </div>
                <Badge tone="medical">
                  <Navigation className="h-3.5 w-3.5" /> 4 min ETA
                </Badge>
              </div>

              <div className="flex items-center gap-3 rounded-xl border border-border p-4">
                <MapPin className="h-5 w-5 text-emergency" />
                <div className="text-sm">
                  <p className="font-medium">Sharing live location</p>
                  <p className="text-muted-foreground">12 MG Road · Bengaluru</p>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <Button variant="outline" className="w-full">
                  <Phone className="h-4 w-4" /> Call team
                </Button>
                <Button variant="ghost" className="w-full" onClick={reset}>
                  Cancel request
                </Button>
              </div>
            </div>
          )}
        </div>
      </Card>

      {/* Timeline */}
      <Card className="p-6">
        <h3 className="text-lg font-semibold">Emergency timeline</h3>
        <p className="mt-1 text-sm text-muted-foreground">
          Real-time status from request to recovery.
        </p>

        <ol className="mt-6 space-y-1">
          {emergencyTimeline.map((step, i) => {
            const done = i < stepIndex;
            const current = i === stepIndex;
            return (
              <li key={step.key} className="relative flex gap-4 pb-6 last:pb-0">
                {i < emergencyTimeline.length - 1 ? (
                  <span
                    className={cn(
                      "absolute left-[15px] top-8 h-full w-0.5",
                      done ? "bg-medical" : "bg-border",
                    )}
                  />
                ) : null}
                <span
                  className={cn(
                    "relative z-10 flex h-8 w-8 shrink-0 items-center justify-center rounded-full border-2 transition-colors",
                    done && "border-medical bg-medical text-white",
                    current && "border-emergency bg-emergency text-white",
                    !done && !current && "border-border bg-background text-muted-foreground",
                  )}
                >
                  {done ? (
                    <Check className="h-4 w-4" />
                  ) : (
                    <span className="text-xs font-bold">{i + 1}</span>
                  )}
                </span>
                <div className="flex-1">
                  <div className="flex items-center justify-between">
                    <p
                      className={cn(
                        "font-semibold transition-colors",
                        !done && !current && "text-muted-foreground",
                      )}
                    >
                      {step.label}
                    </p>
                    <span className="text-xs tabular-nums text-muted-foreground">
                      {step.time}
                    </span>
                  </div>
                  <AnimatePresence>
                    {(done || current) && (
                      <motion.p
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: "auto" }}
                        className="text-sm text-muted-foreground"
                      >
                        {step.description}
                      </motion.p>
                    )}
                  </AnimatePresence>
                </div>
              </li>
            );
          })}
        </ol>
      </Card>
    </div>
  );
}
