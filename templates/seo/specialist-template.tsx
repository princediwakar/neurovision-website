import { SpecialistSeoPage } from "@/lib/seo-pages/types";
import { DOCTORS, CLINIC } from "@/lib/seo-pages/constants";
import RelatedPages from "@/components/seo/related-pages";
import DoctorHighlightCard from "@/components/seo/doctor-highlight-card";
import ConditionCard from "@/components/seo/condition-card";
import ServiceCard from "@/components/seo/service-card";
import WarningSigns from "@/components/seo/warning-signs";

export default function SpecialistTemplate({ page }: { page: SpecialistSeoPage }) {
  const doctorData = page.clinician === "dr-lahre" ? DOCTORS.lahre : DOCTORS.prabha;
  return (
    <main>
      {/* Hero */}
      <section className="bg-gradient-to-br from-slate-900 to-slate-800 text-white py-16 px-4">
        <div className="max-w-6xl mx-auto text-center">
          <span className="text-sm font-semibold tracking-wider uppercase text-blue-400">{page.hero.label}</span>
          <h1 className="text-3xl md:text-5xl font-bold mt-4 mb-6">{page.hero.title}</h1>
          <p className="text-lg text-slate-300 max-w-3xl mx-auto">{page.hero.subtitle}</p>
        </div>
      </section>

      {/* Doctor highlight */}
      <section className="max-w-6xl mx-auto px-4 py-12">
        <DoctorHighlightCard page={page} />
      </section>

      {/* Specialist Intro */}
      <section className="max-w-4xl mx-auto px-4 py-8">
        <h2 className="text-2xl font-bold mb-4">What is a {page.specialistType}?</h2>
        <p className="text-gray-700 leading-relaxed text-lg">{page.specialistIntro}</p>
      </section>

      {/* Conditions treated */}
      <section className="max-w-6xl mx-auto px-4 py-8">
        <h2 className="text-2xl font-bold mb-6">Conditions Treated</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {page.conditionsTreated.map((c) => (
            <ConditionCard key={c.slug} condition={c} />
          ))}
        </div>
      </section>

      {/* Services offered */}
      <section className="bg-gray-50 py-12">
        <div className="max-w-6xl mx-auto px-4">
          <h2 className="text-2xl font-bold mb-6">Services Offered</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {page.servicesOffered.map((s) => (
              <ServiceCard key={s.name} service={s} />
            ))}
          </div>
        </div>
      </section>

      {/* Why choose us */}
      <section className="max-w-4xl mx-auto px-4 py-12">
        <h2 className="text-2xl font-bold mb-4">Why Choose {doctorData.name} at {CLINIC.name}?</h2>
        <div className="space-y-3">
          {page.whyChooseUs.map((reason, i) => (
            <div key={i} className="flex items-start gap-3 p-4 bg-blue-50 rounded-lg border border-blue-100">
              <span className="text-blue-600 font-bold mt-0.5 shrink-0">✓</span>
              <span className="text-gray-700">{reason}</span>
            </div>
          ))}
        </div>
      </section>

      {/* Related pages */}
      <RelatedPages slugs={page.relatedPages} />
    </main>
  );
}
