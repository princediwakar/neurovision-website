import { SpecialistSeoPage } from "@/lib/seo-pages/types";
import { DOCTORS, CLINIC } from "@/lib/seo-pages/constants";

export default function DoctorHighlightCard({ page }: { page: SpecialistSeoPage }) {
  const doctor = page.clinician === "dr-lahre" ? DOCTORS.lahre : DOCTORS.prabha;
  return (
    <div className="bg-white border border-gray-200 rounded-2xl p-6 md:p-8 shadow-sm">
      <div className="flex flex-col md:flex-row gap-6 items-center md:items-start">
        <img
          src={page.doctorImage}
          alt={page.doctorName}
          className="w-32 h-32 md:w-40 md:h-40 rounded-2xl object-cover shadow-md shrink-0"
        />
        <div className="text-center md:text-left">
          <h3 className="text-xl font-bold text-gray-900">{page.doctorName}</h3>
          <div className="flex flex-wrap gap-1.5 mt-2 justify-center md:justify-start">
            {page.doctorQualifications.map((q, i) => (
              <span key={i} className="text-xs bg-blue-50 text-blue-700 px-2 py-0.5 rounded-full font-medium">
                {q}
              </span>
            ))}
          </div>
          <p className="text-gray-600 mt-4 text-sm leading-relaxed max-w-xl">
            {doctor.shortBio || page.specialistIntro.slice(0, 200) + "..."}
          </p>
        </div>
      </div>
    </div>
  );
}
