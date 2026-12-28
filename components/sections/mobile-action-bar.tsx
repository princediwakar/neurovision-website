"use client";

import { CalendarCheck, MessageCircle, Phone } from "lucide-react";
import { useTranslations } from "next-intl";
import { CLINIC, getWhatsAppUrl } from "@/lib/seo-pages/constants";

export default function MobileActionBar({ lang }: { lang: string }) {
  const cta = useTranslations("cta");
  const waMsg =
    lang === "hi"
      ? "नमस्ते, मुझे रांची स्थित न्यूरोविज़न क्लिनिक में अपॉइंटमेंट बुक करना है।"
      : "Hi, I want to book an appointment at Neurovision Clinic, Ranchi.";

  return (
    <div
      className="fixed bottom-0 inset-x-0 z-40 md:hidden border-t border-border bg-background/95 backdrop-blur-sm shadow-[0_-4px_20px_rgba(0,0,0,0.08)]"
      role="region"
      aria-label="Quick clinic actions"
    >
      <div className="grid grid-cols-3 gap-2 px-3 py-2 pb-[calc(0.5rem+env(safe-area-inset-bottom))]">
        <a
          href={CLINIC.booking.clinic}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex min-h-[48px] items-center justify-center gap-1.5 rounded-lg bg-primary px-2 text-xs font-semibold text-primary-foreground shadow-sm active:scale-[0.98]"
        >
          <CalendarCheck className="size-4 shrink-0" />
          <span className="truncate">{cta("bookShort")}</span>
        </a>
        <a
          href={CLINIC.telHref}
          className="inline-flex min-h-[48px] items-center justify-center gap-1.5 rounded-lg border border-primary/40 bg-primary/10 px-2 text-xs font-semibold text-primary shadow-sm active:scale-[0.98]"
        >
          <Phone className="size-4 shrink-0" />
          <span className="truncate">{cta("callNow")}</span>
        </a>
        <a
          href={getWhatsAppUrl(waMsg)}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex min-h-[48px] items-center justify-center gap-1.5 rounded-lg bg-green-700 px-2 text-xs font-semibold text-white shadow-sm active:scale-[0.98]"
        >
          <MessageCircle className="size-4 shrink-0" />
          <span className="truncate">WhatsApp</span>
        </a>
      </div>
    </div>
  );
}
