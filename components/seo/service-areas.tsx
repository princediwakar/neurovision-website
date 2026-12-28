import Link from "next/link";
import { MapPin } from "lucide-react";
import { getPagesByCategory } from "@/lib/seo-pages/registry";
import type { LocationSeoPage } from "@/lib/seo-pages/types";

interface ServiceAreasProps {
  lang: string;
  clinician: "dr-lahre" | "dr-prabha";
  heading: string;
  subtitle: string;
}

export default function ServiceAreas({
  lang,
  clinician,
  heading,
  subtitle,
}: ServiceAreasProps) {
  const isHi = lang === "hi";
  const prefix = isHi ? "/hi" : "";
  const locations = (getPagesByCategory("location", lang) as LocationSeoPage[]).filter(
    (p) => p.clinician === clinician
  );

  if (locations.length === 0) return null;

  return (
    <section aria-labelledby={`service-areas-${clinician}`}>
      <h2
        id={`service-areas-${clinician}`}
        className="text-2xl sm:text-3xl font-bold text-foreground text-center"
      >
        {heading}
      </h2>
      <p className="mt-3 text-muted-foreground text-center max-w-2xl mx-auto">
        {subtitle}
      </p>
      <div className="mt-8 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3">
        {locations.map((loc) => {
          const distanceLabel =
            isHi && loc.distanceFromRanchi === "Located in Ranchi"
              ? "रांची में स्थित"
              : loc.distanceFromRanchi;
          return (
            <Link
              key={loc.slug}
              href={`${prefix}/${loc.slug}`}
              className="flex items-start gap-2.5 p-4 bg-card border border-border rounded-xl hover:border-primary/50 hover:shadow-sm transition-all group"
            >
              <MapPin
                className="size-4 text-primary shrink-0 mt-0.5"
                aria-hidden="true"
              />
              <div className="min-w-0">
                <span className="block text-sm font-semibold text-foreground group-hover:text-primary transition-colors truncate">
                  {loc.targetCity}
                </span>
                {distanceLabel && (
                  <span className="block text-xs text-muted-foreground mt-0.5 truncate">
                    {distanceLabel}
                  </span>
                )}
              </div>
            </Link>
          );
        })}
      </div>
    </section>
  );
}
