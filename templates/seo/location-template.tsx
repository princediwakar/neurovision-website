import { LocationSeoPage } from "@/lib/seo-pages/types";
import { DOCTORS, CLINIC } from "@/lib/seo-pages/constants";
import RelatedPages from "@/components/seo/related-pages";

export default function LocationTemplate({ page }: { page: LocationSeoPage }) {
  const doctorName = page.clinician === "dr-lahre" ? DOCTORS.lahre.name : DOCTORS.prabha.name;
  const doctorTitle = page.clinician === "dr-lahre" ? "Neurologist" : "Ophthalmologist & Retina Specialist";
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

      {/* Overview */}
      <section className="max-w-4xl mx-auto px-4 py-10">
        <h2 className="text-2xl font-bold mb-4">{doctorTitle} Serving {page.targetCity}</h2>
        <p className="text-gray-700 text-lg mb-4">
          Neurovision Clinic in Ranchi, led by {doctorName} ({doctorTitle}), provides specialized
          {" "}{page.clinician === "dr-lahre" ? "neurological" : "ophthalmology and retinal"} care to patients from{" "}
          {page.targetCity}, {page.targetState}, and the surrounding region. Located just{" "}
          {page.distanceFromRanchi} from {page.targetCity}, our clinic offers accessible, high-quality care
          that may not be readily available in your city.
        </p>
      </section>

      {/* Travel info */}
      <section className="bg-gray-50 py-10">
        <div className="max-w-4xl mx-auto px-4">
          <h2 className="text-2xl font-bold mb-4">Travel Information — {page.targetCity} to Ranchi</h2>
          <p className="text-gray-700 text-lg">{page.travelInfo}</p>
        </div>
      </section>

      {/* Services available */}
      <section className="max-w-4xl mx-auto px-4 py-10">
        <h2 className="text-2xl font-bold mb-4">Services Available for {page.targetCity} Patients</h2>
        <ul className="space-y-2">
          {page.servicesOffered.map((s, i) => (
            <li key={i} className="flex items-start gap-3">
              <span className="text-blue-600 font-bold mt-0.5 shrink-0">✓</span>
              <span className="text-gray-700">{s}</span>
            </li>
          ))}
        </ul>
      </section>

      {/* Serving regions */}
      <section className="bg-gray-50 py-10">
        <div className="max-w-4xl mx-auto px-4">
          <h2 className="text-2xl font-bold mb-4">Areas We Serve Around {page.targetCity}</h2>
          <div className="flex flex-wrap gap-2">
            {page.servingRegions.map((region) => (
              <span key={region} className="px-3 py-1.5 bg-white text-gray-700 rounded-full text-sm border border-gray-200">
                {region}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-gradient-to-r from-blue-600 to-blue-700 text-white py-12 px-4 text-center">
        <div className="max-w-2xl mx-auto">
          <h2 className="text-2xl font-bold mb-4">Visiting from {page.targetCity}?</h2>
          <p className="text-blue-100 mb-6">
            Call us to plan your visit. We&apos;ll help coordinate your appointment and provide any travel guidance you need.
          </p>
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
