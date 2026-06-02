import { InfoSeoPage } from "@/lib/seo-pages/types";
import { DOCTORS } from "@/lib/seo-pages/constants";
import RelatedPages from "@/components/seo/related-pages";

const iconMap: Record<string, string> = {
  Brain: "🧠",
  Eye: "👁️",
  Heart: "❤️",
  Activity: "📊",
  Shield: "🛡️",
  Scan: "🔬",
  Pill: "💊",
  Hand: "🤝",
  Zap: "⚡",
  Camera: "📷",
  Target: "🎯",
  Syringe: "💉",
  Scalpel: "🔪",
  Clock: "⏰",
  Stethoscope: "🩺",
  Clipboard: "📋",
};

export default function InfoTemplate({ page }: { page: InfoSeoPage }) {
  const doctorName = page.clinician === "dr-lahre" ? DOCTORS.lahre.name : page.clinician === "dr-prabha" ? DOCTORS.prabha.name : `Dr. Yuvraj Lahre & Dr. Dibya Prabha`;
  return (
    <main>
      {/* Hero */}
      <section className="bg-card text-foreground py-16 px-4">
        <div className="max-w-6xl mx-auto text-center">
          <span className="text-sm font-semibold tracking-wider uppercase text-primary/80">{page.hero.label}</span>
          <h1 className="text-3xl md:text-5xl font-bold mt-4 mb-6">{page.hero.title}</h1>
          <p className="text-lg text-muted-foreground max-w-3xl mx-auto">{page.hero.subtitle}</p>
        </div>
      </section>

      {/* Content sections */}
      <div className="max-w-4xl mx-auto px-4 py-10 space-y-10">
        {page.sections.map((section, i) => (
          <section key={i} className={i % 2 === 0 ? "" : "bg-muted -mx-4 px-4 py-8 rounded-lg"}>
            <h2 className="text-2xl font-bold mb-4 flex items-center gap-3">
              {section.icon && iconMap[section.icon] && <span>{iconMap[section.icon]}</span>}
              {section.heading}
            </h2>
            <p className="text-foreground leading-relaxed text-lg">{section.content}</p>
          </section>
        ))}
      </div>

      {/* CTA */}
      <section className="bg-primary text-primary-foreground py-12 px-4 text-center">
        <div className="max-w-2xl mx-auto">
          <h2 className="text-2xl font-bold mb-4">{page.callToAction}</h2>
          <p className="text-primary-foreground/90 mb-6">Consult {doctorName} at Neurovision Clinic, Ranchi.</p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a href={`tel:${"+91 99557 07207"}`} className="bg-primary-foreground text-primary px-6 py-3 rounded-lg font-semibold hover:bg-primary-foreground/90 transition-colors">Call +91 99557 07207</a>
            <a href="https://wa.me/919955707207" className="bg-green-500 text-white px-6 py-3 rounded-lg font-semibold hover:bg-green-600 dark:bg-green-600 dark:hover:bg-green-500 transition-colors">WhatsApp Us</a>
          </div>
        </div>
      </section>

      {/* Related pages */}
      <RelatedPages slugs={page.relatedPages} />
    </main>
  );
}
