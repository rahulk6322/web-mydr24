"use client";

import { motion } from "framer-motion";
import { Activity, HeartPulse, MapPin, Navigation } from "lucide-react";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

/**
 * Animated, interactive-looking dashboard preview for the hero.
 * Pure presentational mock — no real data fetching.
 */
export function HeroDashboard() {
  return (
    <div className="relative mx-auto w-full max-w-md">
      {/* Floating vitals card */}
      <motion.div
        animate={{ y: [0, -10, 0] }}
        transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
        className="absolute -left-6 top-8 z-20 hidden sm:block"
      >
        <Card glass className="w-44 p-4">
          <div className="flex items-center gap-2 text-emergency">
            <HeartPulse className="h-5 w-5 animate-heartbeat" />
            <span className="text-2xl font-bold text-foreground">72</span>
            <span className="text-xs text-muted-foreground">bpm</span>
          </div>
          <p className="mt-1 text-xs text-muted-foreground">Heart rate · live</p>
        </Card>
      </motion.div>

      {/* Floating AI score */}
      <motion.div
        animate={{ y: [0, 12, 0] }}
        transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
        className="absolute -right-4 bottom-12 z-20 hidden sm:block"
      >
        <Card glass className="w-40 p-4">
          <p className="text-xs text-muted-foreground">AI Health Score</p>
          <p className="mt-1 text-3xl font-bold text-gradient">92</p>
          <Badge tone="success" className="mt-2">Excellent</Badge>
        </Card>
      </motion.div>

      {/* Main panel */}
      <Card className="overflow-hidden p-0 shadow-elevated">
        <div className="flex items-center justify-between bg-brand-gradient p-5 text-white">
          <div>
            <p className="text-xs/none opacity-80">Emergency dispatch</p>
            <p className="mt-1 text-lg font-semibold">Medical team en route</p>
          </div>
          <Badge className="bg-white/20 text-white ring-white/30">
            <Navigation className="h-3.5 w-3.5" /> 4 min
          </Badge>
        </div>

        <div className="relative h-44 bg-muted">
          {/* Faux map */}
          <div className="absolute inset-0 bg-hero-grid [background-size:24px_24px] opacity-70" />
          <svg className="absolute inset-0 h-full w-full" viewBox="0 0 400 180" fill="none">
            <motion.path
              d="M40 150 C 120 120, 160 60, 280 50"
              stroke="#2563EB"
              strokeWidth="4"
              strokeLinecap="round"
              strokeDasharray="6 10"
              initial={{ pathLength: 0 }}
              animate={{ pathLength: 1 }}
              transition={{ duration: 2.4, repeat: Infinity, ease: "easeInOut" }}
            />
          </svg>
          <div className="absolute left-6 bottom-6 flex h-8 w-8 items-center justify-center rounded-full bg-emergency text-white shadow-lg">
            <MapPin className="h-4 w-4" />
          </div>
          <motion.div
            animate={{ left: ["62%", "64%", "62%"], top: ["24%", "26%", "24%"] }}
            transition={{ duration: 4, repeat: Infinity }}
            className="absolute flex h-9 w-9 items-center justify-center rounded-full bg-brand text-white shadow-lg"
          >
            <Activity className="h-4 w-4" />
          </motion.div>
        </div>

        <div className="grid grid-cols-3 divide-x divide-border border-t border-border text-center">
          {[
            { label: "SpO2", value: "98%" },
            { label: "BP", value: "120/80" },
            { label: "Temp", value: "98.4°" },
          ].map((m) => (
            <div key={m.label} className="p-4">
              <p className="text-lg font-bold">{m.value}</p>
              <p className="text-xs text-muted-foreground">{m.label}</p>
            </div>
          ))}
        </div>
      </Card>
    </div>
  );
}
