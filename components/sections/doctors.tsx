import MaxWidthWrapper from "@/components/shared/max-width-wrapper";
import Image from "next/image";
import { HeaderSection } from "../shared/header-section";
import BookAppointmentBtn from "../BookAppointmentBtn";

export default function MeetTheDoctors() {
  const doctors = [
    {
      name: "Dr. Yuvraj Lahre",
      credentials: "MBBS, MD Medicine (RIMS Ranchi), DM Neurology (AIIMS Bhubaneswar), Gold Medalist",
      image: "/_static/illustrations/yuvraj.png",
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
              className="group relative overflow-hidden rounded-2xl border bg-card p-8 transition-all hover:shadow-lg hover:border-primary/70"
            >
              <div className="flex flex-col items-center text-center">
                {/* Large Circular Profile Image */}
                <div className="relative size-48 rounded-full border-4 border-primary/10 overflow-hidden">
                  <Image
                    src={doctor.image}
                    alt={doctor.name}
                    width={192}
                    height={192}
                    className="object-cover object-center w-full h-full" // Ensure the image fills the circle and is centered
                  />
                </div>
                {/* Doctor Name (Prominent) */}
                <h3 className="mt-8 text-3xl font-bold text-foreground">{doctor.name}</h3>
                {/* Credentials (Secondary) */}
                <p className="mt-2 text-sm text-muted-foreground">{doctor.credentials}</p>
                {/* Description (Secondary) */}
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