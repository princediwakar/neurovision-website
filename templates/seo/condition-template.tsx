import { ConditionSeoPage } from "@/lib/seo-pages/types";
import { DOCTORS, CLINIC } from "@/lib/seo-pages/constants";
import RelatedPages from "@/components/seo/related-pages";
import ConditionCard from "@/components/seo/condition-card";
import ProcedureSteps from "@/components/seo/procedure-steps";
import WarningSigns from "@/components/seo/warning-signs";

export default function ConditionTemplate({ page }: { page: ConditionSeoPage }) {
  const doctorName = page.parentDepartment === "neurology" ? DOCTORS.lahre.name : DOCTORS.prabha.name;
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

      {/* What is it */}
      <section className="max-w-4xl mx-auto px-4 py-10">
        <h2 className="text-2xl font-bold mb-4">What is {page.conditionName}?</h2>
        <p className="text-gray-700 leading-relaxed text-lg">{page.whatIsIt}</p>
      </section>

      {/* Symptoms */}
      <section className="bg-gray-50 py-10">
        <div className="max-w-4xl mx-auto px-4">
          <h2 className="text-2xl font-bold mb-4">Symptoms of {page.conditionName}</h2>
          <ul className="space-y-2">
            {page.symptoms.map((s, i) => (
              <li key={i} className="flex items-start gap-3">
                <span className="text-blue-600 font-bold mt-0.5 shrink-0">•</span>
                <span className="text-gray-700">{s}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Causes */}
      <section className="max-w-4xl mx-auto px-4 py-10">
        <h2 className="text-2xl font-bold mb-4">Causes & Risk Factors</h2>
        <ul className="space-y-2">
          {page.causes.map((c, i) => (
            <li key={i} className="flex items-start gap-3">
              <span className="text-blue-600 font-bold mt-0.5 shrink-0">•</span>
              <span className="text-gray-700">{c}</span>
            </li>
          ))}
        </ul>
      </section>

      {/* Diagnostic tests */}
      <section className="bg-gray-50 py-10">
        <div className="max-w-4xl mx-auto px-4">
          <h2 className="text-2xl font-bold mb-4">Diagnostic Tests</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {page.diagnosticTests.map((test) => (
              <ConditionCard key={test.slug} condition={test} />
            ))}
          </div>
        </div>
      </section>

      {/* Treatment approach */}
      <section className="max-w-4xl mx-auto px-4 py-10">
        <h2 className="text-2xl font-bold mb-4">Treatment Approach</h2>
        <p className="text-gray-700 mb-6">{page.treatmentApproach.intro}</p>
        <div className="space-y-4">
          {page.treatmentApproach.methods.map((m, i) => (
            <div key={i} className="border border-gray-200 rounded-lg p-5">
              <h3 className="text-lg font-semibold mb-2 text-blue-800">{m.name}</h3>
              <p className="text-gray-600">{m.description}</p>
            </div>
          ))}
        </div>
      </section>

      {/* When to see doctor */}
      <WarningSigns items={page.whenToSeeDoctor} title="When to See a Doctor" />

      {/* Related pages */}
      <RelatedPages slugs={page.relatedPages} />
    </main>
  );
}
