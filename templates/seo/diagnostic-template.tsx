import { DiagnosticSeoPage } from "@/lib/seo-pages/types";
import { DOCTORS } from "@/lib/seo-pages/constants";
import RelatedPages from "@/components/seo/related-pages";
import ProcedureSteps from "@/components/seo/procedure-steps";
import WarningSigns from "@/components/seo/warning-signs";

export default function DiagnosticTemplate({ page }: { page: DiagnosticSeoPage }) {
  const doctorName = page.parentDepartment === "neurology" ? DOCTORS.lahre.name : page.parentDepartment === "ophthalmology" ? DOCTORS.prabha.name : `Dr. Yuvraj Lahre & Dr. Dibya Prabha`;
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
        <h2 className="text-2xl font-bold mb-4">What is {page.testName}?</h2>
        <p className="text-gray-700 leading-relaxed text-lg">{page.whatIsIt}</p>
      </section>

      {/* Why it is done */}
      <section className="bg-gray-50 py-10">
        <div className="max-w-4xl mx-auto px-4">
          <h2 className="text-2xl font-bold mb-4">Why is {page.testName} Done?</h2>
          <ul className="space-y-2">
            {page.whyItIsDone.map((reason, i) => (
              <li key={i} className="flex items-start gap-3">
                <span className="text-blue-600 font-bold mt-0.5 shrink-0">•</span>
                <span className="text-gray-700">{reason}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Procedure steps */}
      <ProcedureSteps steps={page.procedureSteps} title={`How ${page.testName} is Performed`} />

      {/* Preparation */}
      <section className="bg-gray-50 py-10">
        <div className="max-w-4xl mx-auto px-4">
          <h2 className="text-2xl font-bold mb-4">How to Prepare</h2>
          <ul className="space-y-2">
            {page.preparation.map((p, i) => (
              <li key={i} className="flex items-start gap-3">
                <span className="text-blue-600 font-bold mt-0.5 shrink-0">•</span>
                <span className="text-gray-700">{p}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Related conditions */}
      {page.relatedConditions.length > 0 && (
        <section className="max-w-4xl mx-auto px-4 py-10">
          <h2 className="text-2xl font-bold mb-4">Related Conditions</h2>
          <p className="text-gray-700 mb-4">{page.testName} helps diagnose and monitor these conditions. Explore our condition pages for more detailed information about each.</p>
          <div className="flex flex-wrap gap-2">
            {page.relatedConditions.map((slug) => (
              <a key={slug} href={`/${slug}`} className="px-3 py-1.5 bg-blue-50 text-blue-700 rounded-full text-sm hover:bg-blue-100 transition-colors border border-blue-200">
                {slug.replace(/-/g, " ").replace(/\b\w/g, (c) => c.toUpperCase()).replace(" In Ranchi", " in Ranchi")}
              </a>
            ))}
          </div>
        </section>
      )}

      {/* Related pages */}
      <RelatedPages slugs={page.relatedPages} />
    </main>
  );
}
