/* eslint-disable @next/next/no-img-element */
import { Clock, Languages, Star } from "lucide-react";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { formatCurrency } from "@/lib/utils";
import type { Doctor } from "@/lib/mock-data";

export function DoctorCard({ doctor }: { doctor: Doctor }) {
  return (
    <Card className="flex h-full flex-col p-5">
      <div className="flex items-start gap-4">
        <img
          src={doctor.avatar}
          alt={doctor.name}
          className="h-16 w-16 rounded-2xl object-cover"
        />
        <div className="min-w-0 flex-1">
          <div className="flex items-center justify-between gap-2">
            <h3 className="truncate font-semibold">{doctor.name}</h3>
            <Badge tone={doctor.available ? "success" : "neutral"}>
              {doctor.available ? "Available" : "Busy"}
            </Badge>
          </div>
          <p className="text-sm text-muted-foreground">{doctor.specialty}</p>
          <div className="mt-1 flex items-center gap-3 text-xs text-muted-foreground">
            <span className="flex items-center gap-1">
              <Star className="h-3.5 w-3.5 fill-amber-400 text-amber-400" />
              {doctor.rating} ({doctor.reviews})
            </span>
            <span>{doctor.experience} yrs exp</span>
          </div>
        </div>
      </div>

      <div className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-muted-foreground">
        <span className="flex items-center gap-1">
          <Clock className="h-3.5 w-3.5" /> {doctor.nextSlot}
        </span>
        <span className="flex items-center gap-1">
          <Languages className="h-3.5 w-3.5" /> {doctor.languages.join(", ")}
        </span>
      </div>

      <div className="mt-5 flex items-center justify-between border-t border-border pt-4">
        <div>
          <p className="text-lg font-bold">{formatCurrency(doctor.fee)}</p>
          <p className="text-xs text-muted-foreground">Consultation fee</p>
        </div>
        <Button
          href={`/consultation?doctor=${doctor.id}`}
          variant={doctor.available ? "primary" : "outline"}
          size="sm"
        >
          {doctor.available ? "Consult now" : "Book slot"}
        </Button>
      </div>
    </Card>
  );
}
