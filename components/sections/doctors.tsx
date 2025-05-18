import MaxWidthWrapper from "@/components/shared/max-width-wrapper";
import Image from "next/image";
import { HeaderSection } from "../shared/header-section";
import BookAppointmentBtn from "../BookAppointmentBtn";

export default function MeetTheDoctors() {
  const doctors = [
    {
      name: "Dr. Yuvraj Lahre",
      credentials: "MBBS, MD Medicine (Ranchi), DM Neurology (AIIMS), Gold Medalist",
      image: "/_static/avatars/shadcn.jpeg",
      description: "Specializes in neurology, providing expert care for brain, spine, and nerve conditions.",
    },
    {
      name: "Dr. Dibya Prabha",
      credentials: "MBBS, MS Ophthalmology, FICO, Fellow - Retina & Vitreous (LVP Eye Institute, Hyderabad)",
      image: "/_static/avatars/mickasmt.png",
      description: "Specializes in ophthalmology, offering advanced care for eye and retina conditions.",
    },
  ];

  return (
    <section className="bg-background py-12 sm:py-16 lg:py-20">
      <MaxWidthWrapper>
      <HeaderSection
          label="Our Specialists"
          title="Meet the Doctors"
          subtitle="Our specialists provide advanced care for brain, eye, spine, and nerve conditions, helping patients across Jharkhand, Bihar, West Bengal, and Chhattisgarh live healthier."
        />
        <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-2">
          {doctors.map((doctor, index) => (
            <div
              key={index}
              className="group relative overflow-hidden rounded-2xl border bg-card p-6 transition-all hover:shadow-lg hover:border-primary/70"
            >
              <div className="flex flex-col items-center text-center">
                <div className="relative size-40 rounded-full border-4 border-primary/10 overflow-hidden">
                  <Image
                    src={doctor.image}
                    alt={doctor.name}
                    width={160}
                    height={160}
                    className="object-cover"
                  />
                </div>
                <h3 className="mt-6 text-xl font-semibold text-foreground">{doctor.name}</h3>
                <p className="mt-2 text-sm text-muted-foreground">{doctor.credentials}</p>
                <p className="mt-4 text-base text-muted-foreground">{doctor.description}</p>
                
              </div>
            </div>
          ))}
        </div>
        <div className="mt-12 text-center">
          <BookAppointmentBtn buttonText="Consult with Us"/>
        </div>
      </MaxWidthWrapper>
    </section>
  );
}