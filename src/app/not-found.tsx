import { Button } from "@/components/ui/button";

export default function NotFound() {
  return (
    <section className="container flex min-h-[70vh] flex-col items-center justify-center text-center">
      <p className="font-display text-7xl font-bold text-gradient">404</p>
      <h1 className="mt-4 text-2xl font-bold">Page not found</h1>
      <p className="mt-2 max-w-md text-muted-foreground">
        The page you are looking for may have moved. Let&apos;s get you back to
        better health.
      </p>
      <div className="mt-6 flex gap-3">
        <Button href="/">Back home</Button>
        <Button href="/emergency" variant="emergency">
          Emergency help
        </Button>
      </div>
    </section>
  );
}
