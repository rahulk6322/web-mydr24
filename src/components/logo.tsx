import * as React from "react";
import Link from "next/link";
import { cn } from "@/lib/utils";

/**
 * MYDR24 wordmark + cross-pulse glyph.
 * Replace the SVG glyph with the official uploaded logo asset when available
 * (drop it in /public and swap the <svg> for next/image, preserving clear space).
 */
export function Logo({
  className,
  showWordmark = true,
}: {
  className?: string;
  showWordmark?: boolean;
}) {
  return (
    <Link
      href="/"
      aria-label="MYDR24 home"
      className={cn("group inline-flex items-center gap-2.5", className)}
    >
      <span className="relative inline-flex h-9 w-9 items-center justify-center rounded-xl bg-brand-gradient shadow-glow">
        <svg
          viewBox="0 0 24 24"
          className="h-5 w-5 text-white"
          fill="none"
          aria-hidden="true"
        >
          <path
            d="M10 3h4v7h7v4h-7v7h-4v-7H3v-4h7V3z"
            fill="currentColor"
          />
        </svg>
        <span className="absolute inset-0 rounded-xl ring-2 ring-white/40 transition-transform duration-500 group-hover:scale-110" />
      </span>
      {showWordmark ? (
        <span className="font-display text-xl font-bold tracking-tight">
          MY<span className="text-gradient">DR24</span>
        </span>
      ) : null}
    </Link>
  );
}
