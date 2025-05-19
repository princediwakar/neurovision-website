import MaxWidthWrapper from "@/components/shared/max-width-wrapper";
import Image from "next/image";
import BookAppointmentBtn from "../BookAppointmentBtn";
import { HeaderSection } from "../shared/header-section";

export default function MeetTheDoctors() {
  const doctors = [
    {
      name: "Dr. Yuvraj Lahre",
      credentials: "MBBS, MD Medicine (RIMS Ranchi), DM Neurology (AIIMS Bhubaneswar), Gold Medalist",
      image: "/_static/illustrations/yuvraj.jpeg",
      description: "Specializes in neurology, providing expert care for brain, spine, and nerve conditions.",
    },
    {
      name: "Dr. Dibya Prabha",
      credentials: "MBBS, MS Ophthalmology, FICO, Fellow - Retina & Vitreous (LV Prasad Eye Institute, Hyderabad)",
      image: "/_static/illustrations/dibya.png",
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
        <div className="mt-12 grid grid-cols-1 gap-12 sm:grid-cols-2 lg:grid-cols-2">
          {doctors.map((doctor, index) => (
            <div
              key={index}
              className="group relative overflow-hidden rounded-2xl border bg-card transition-all hover:shadow-lg hover:border-primary/70"
            >
              {/* Upper Half: Image */}
              <div className="relative h-72 w-full overflow-hidden">
                <Image
                  src={doctor.image}
                  alt={doctor.name}
                  fill
                  className="object-cover object-top"
                />
              </div>
              {/* Lower Half: Details */}
              <div className="p-6">
                <h3 className="text-2xl font-bold text-foreground">{doctor.name}</h3>
                <p className="mt-2 text-sm text-muted-foreground">{doctor.credentials}</p>
                <p className="mt-4 text-base text-muted-foreground leading-relaxed">{doctor.description}</p>
              </div>
            </div>
          ))}
        </div>
        {/* Book Appointment Button */}
        <div className="mt-12 text-center">
          <BookAppointmentBtn buttonText="Consult with Us" />
        </div>
      </MaxWidthWrapper>
    </section>
  );
}