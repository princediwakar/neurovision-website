import React from "react";
import { CalendarCheck } from "lucide-react";
import { getDoxxyBookingUrl } from "@/lib/seo-pages/constants";
import type { Clinician } from "@/lib/seo-pages/types";

interface OnlineBookingBtnProps {
  buttonText?: string;
  clinician?: Clinician;
  className?: string;
  variant?: "primary" | "inverted";
}

export default function OnlineBookingBtn({
  buttonText = "Book Online Slot",
  clinician,
  className = "",
  variant = "primary",
}: OnlineBookingBtnProps) {
  const styles =
    variant === "inverted"
      ? "bg-white text-blue-700 hover:bg-blue-50 shadow-sm"
      : "bg-primary text-primary-foreground hover:bg-primary/90 shadow-sm";

  return (
    <a
      href={getDoxxyBookingUrl(clinician)}
      target="_blank"
      rel="noopener noreferrer"
      className={`inline-flex items-center justify-center gap-2 px-4 py-2 sm:px-6 sm:py-3 rounded-full transition-all text-sm sm:text-base font-semibold ${styles} ${className}`}
    >
      <CalendarCheck className="size-4 sm:size-5 shrink-0" />
      <span>{buttonText}</span>
    </a>
  );
}
