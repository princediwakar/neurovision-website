"use client"
import { HeaderSection } from "@/components/shared/header-section";
import { Icons } from "@/components/shared/icons";
import Link from "next/link";
import { useTranslations } from "next-intl";

export default function MapAddress({ lang }: { lang?: string }) {
  const t = useTranslations("sections.map");
  const common = useTranslations("common");

  return (
    <section className="py-16 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-blue-50/20 to-teal-50/10">
      <div className="container max-w-7xl mx-auto">
        <HeaderSection
          label={t("label")}
          title={t("title")}
          subtitle={t("subtitle")}
        />
        <div className="mt-8 flex flex-col items-center gap-6">
          <div className="rounded-lg overflow-hidden shadow-lg w-full max-w-4xl">
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3660.502930579721!2d85.4261107544202!3d23.44231659735228!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x39f4e5e339fa45a9%3A0x389a8f5191a43ee0!2sDr%20Dibya%20Prabha%20(%20Neurovision)!5e0!3m2!1sen!2sin!4v1747646973353!5m2!1sen!2sin&t=m"
              width="100%"
              height="450"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="Neurovision Clinic Location"
            ></iframe>
          </div>
          <Link
            href="https://maps.app.goo.gl/PD9U5XX71NtYhjDFA"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-6 py-3 bg-primary text-white rounded-full transition-all hover:bg-primary/90"
          >
            <Icons.mapPin className="h-5 w-5" />
            <span>{common("getDirections")}</span>
          </Link>
        </div>
      </div>
    </section>
  );
}
