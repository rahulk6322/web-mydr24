"use client";

import Link from "next/link";
import { Ambulance } from "lucide-react";

/**
 * Persistent floating emergency action — always one tap from help.
 */
export function EmergencyButton() {
  return (
    <Link
      href="/emergency"
      aria-label="Emergency — get help now"
      className="group fixed bottom-6 right-6 z-40 inline-flex items-center gap-3 rounded-full bg-emergency px-5 py-4 text-white shadow-[0_12px_40px_-8px_rgba(239,68,68,0.6)] transition-transform hover:scale-105"
    >
      <span className="relative flex h-6 w-6 items-center justify-center">
        <span className="absolute inline-flex h-full w-full animate-pulse-ring rounded-full bg-white/60" />
        <Ambulance className="relative h-6 w-6" />
      </span>
      <span className="max-w-0 overflow-hidden whitespace-nowrap text-sm font-semibold opacity-0 transition-all duration-300 group-hover:max-w-[120px] group-hover:opacity-100">
        Get Help Now
      </span>
    </Link>
  );
}
