import { DoctorSeoPage } from "@/lib/seo-pages/types";
import { CLINIC } from "@/lib/seo-pages/constants";
import RelatedPages from "@/components/seo/related-pages";

export default function DoctorTemplate({ page }: { page: DoctorSeoPage }) {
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

      {/* Doctor profile */}
      <section className="max-w-4xl mx-auto px-4 py-10">
        <div className="flex flex-col md:flex-row gap-8 items-start">
          <div className="shrink-0">
            <img
              src={page.doctorImage}
              alt={page.doctorName}
              className="w-48 h-48 rounded-2xl object-cover shadow-lg"
            />
          </div>
          <div>
            <h2 className="text-2xl font-bold mb-2">{page.doctorName}</h2>
            <p className="text-blue-700 font-medium mb-4">{page.qualifications}</p>
            <p className="text-gray-700 leading-relaxed">{page.bio}</p>
          </div>
        </div>
      </section>

      {/* Education */}
      <section className="bg-gray-50 py-10">
        <div className="max-w-4xl mx-auto px-4">
          <h2 className="text-2xl font-bold mb-6">Education & Training</h2>
          <div className="space-y-4">
            {page.education.map((edu, i) => (
              <div key={i} className="flex items-center gap-4 bg-white p-4 rounded-lg border border-gray-100">
                <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center text-blue-600 font-bold shrink-0">
                  {edu.degree.includes("MBBS") ? "🎓" : edu.degree.includes("MD") || edu.degree.includes("MS") ? "📚" : edu.degree.includes("DM") || edu.degree.includes("Fellow") ? "🔬" : "🏥"}
                </div>
                <div>
                  <h3 className="font-semibold text-gray-900">{edu.degree}</h3>
                  <p className="text-gray-600">{edu.institution}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Specializations */}
      <section className="max-w-4xl mx-auto px-4 py-10">
        <h2 className="text-2xl font-bold mb-6">Specializations & Expertise</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          {page.specializations.map((spec, i) => (
            <div key={i} className="flex items-center gap-3 p-3 bg-blue-50 rounded-lg border border-blue-100">
              <span className="text-blue-600 font-bold shrink-0">✦</span>
              <span className="text-gray-700">{spec}</span>
            </div>
          ))}
        </div>
      </section>

      {/* Achievements */}
      <section className="bg-gray-50 py-10">
        <div className="max-w-4xl mx-auto px-4">
          <h2 className="text-2xl font-bold mb-6">Achievements & Recognition</h2>
          <div className="space-y-4">
            {page.achievements.map((achievement, i) => (
              <div key={i} className="bg-white border border-gray-200 rounded-lg p-5">
                <h3 className="text-lg font-semibold text-blue-800 mb-2">{achievement.title}</h3>
                <p className="text-gray-600">{achievement.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-gradient-to-r from-blue-600 to-blue-700 text-white py-12 px-4 text-center">
        <div className="max-w-2xl mx-auto">
          <h2 className="text-2xl font-bold mb-4">Book an Appointment with {page.doctorName}</h2>
          <p className="text-blue-100 mb-6">Visit {CLINIC.name}, Ranchi. Open Mon–Sat, 9 AM – 8 PM.</p>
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
