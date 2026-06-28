import { Construction } from "lucide-react";
import { PageHero } from "@/components/layout/page-hero";
import { Section } from "@/components/ui/section";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

/**
 * Placeholder for secondary routes scheduled in later phases.
 * Keeps navigation links functional and the experience cohesive.
 */
export function ComingSoon({
  title,
  description,
}: {
  title: string;
  description: string;
}) {
  return (
    <>
      <PageHero eyebrow="Coming soon" title={title} description={description} />
      <Section>
        <Card className="mx-auto max-w-xl p-10 text-center">
          <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-brand/10 text-brand">
            <Construction className="h-7 w-7" />
          </div>
          <h2 className="mt-5 text-xl font-bold">This page is on the roadmap</h2>
          <p className="mt-2 text-sm text-muted-foreground">
            It is part of an upcoming MYDR24 phase. Meanwhile, explore the core
            services that are already live.
          </p>
          <div className="mt-6 flex flex-wrap justify-center gap-3">
            <Button href="/consultation">Book a doctor</Button>
            <Button href="/remote-monitoring" variant="outline">
              View RPM dashboard
            </Button>
          </div>
        </Card>
      </Section>
    </>
  );
}
