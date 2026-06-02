import { SymptomSeoPage } from "@/lib/seo-pages/types";
import { DOCTORS } from "@/lib/seo-pages/constants";
import RelatedPages from "@/components/seo/related-pages";
import WarningSigns from "@/components/seo/warning-signs";

export default function SymptomTemplate({ page }: { page: SymptomSeoPage }) {
  const doctorName = page.clinician === "dr-lahre" ? DOCTORS.lahre.name : DOCTORS.prabha.name;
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

      {/* When to worry */}
      <WarningSigns items={page.whenToWorry} title="When to Worry" />

      {/* Possible causes */}
      <section className="max-w-4xl mx-auto px-4 py-10">
        <h2 className="text-2xl font-bold mb-4">Possible Causes</h2>
        <div className="space-y-4">
          {page.possibleCauses.map((c, i) => (
            <div key={i} className="border border-gray-200 rounded-lg p-5">
              <h3 className="text-lg font-semibold mb-2 text-blue-800">{c.cause}</h3>
              <p className="text-gray-600">{c.description}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Which specialist to see */}
      <section className="bg-blue-50 py-10">
        <div className="max-w-4xl mx-auto px-4">
          <h2 className="text-2xl font-bold mb-4">Which Specialist Should You See?</h2>
          <p className="text-gray-700 text-lg">{page.whichSpecialistToSee}</p>
        </div>
      </section>

      {/* Diagnostic approach */}
      <section className="max-w-4xl mx-auto px-4 py-10">
        <h2 className="text-2xl font-bold mb-4">Diagnostic Approach</h2>
        <p className="text-gray-700 leading-relaxed text-lg">{page.diagnosticApproach}</p>
      </section>

      {/* CTA */}
      <section className="bg-gradient-to-r from-blue-600 to-blue-700 text-white py-12 px-4 text-center">
        <div className="max-w-2xl mx-auto">
          <h2 className="text-2xl font-bold mb-4">Experiencing {page.symptomName}?</h2>
          <p className="text-blue-100 mb-6">Don&apos;t ignore your symptoms. Get expert evaluation from {doctorName} at Neurovision Clinic, Ranchi.</p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a href={`tel:${"+91 99557 07207"}`} className="bg-white text-blue-700 px-6 py-3 rounded-lg font-semibold hover:bg-blue-50 transition-colors">Call +91 99557 07207</a>
            <a href="https://wa.me/919955707207" className="bg-green-500 text-white px-6 py-3 rounded-lg font-semibold hover:bg-green-600 transition-colors">WhatsApp Us</a>
          </div>
        </div>
      </section>

      {/* Related pages */}
      <RelatedPages slugs={page.relatedPages} />
    </main>
  );
}
