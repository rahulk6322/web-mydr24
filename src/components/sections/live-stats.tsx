import { AnimatedCounter } from "@/components/ui/animated-counter";
import { liveStats } from "@/lib/site";

export function LiveStats() {
  return (
    <section className="border-y border-border bg-card/50">
      <div className="container grid grid-cols-2 gap-8 py-12 lg:grid-cols-4">
        {liveStats.map((stat) => (
          <div key={stat.label} className="text-center">
            <p className="font-display text-4xl font-bold text-gradient sm:text-5xl">
              <AnimatedCounter
                value={stat.value}
                suffix={stat.suffix}
                decimals={stat.decimals ?? 0}
              />
            </p>
            <p className="mt-2 text-sm font-medium text-muted-foreground">
              {stat.label}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}
