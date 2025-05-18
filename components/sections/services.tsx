import { HeaderSection } from "@/components/shared/header-section";
import { Icons } from "@/components/shared/icons";
import MaxWidthWrapper from "@/components/shared/max-width-wrapper";
import BookAppointmentBtn from "../BookAppointmentBtn";

export default function Services() {
  const services = [
    {
      title: "Brain Care",
      description: "Expert diagnosis and treatment for brain conditions, including migraines, epilepsy, stroke, and Parkinson’s disease.",
      icon: "brain",
      conditions: ["Migraines", "Epilepsy", "Stroke Recovery", "Parkinson’s"],
    },
    {
      title: "Eye Care",
      description: "Comprehensive eye care for conditions like glaucoma, cataracts, and diabetic eye issues.",
      icon: "eye",
      conditions: ["Glaucoma", "Cataracts", "Diabetic Eye Issues", "Retinal Disorders"],
    },
    {
      title: "Nerve Care",
      description: "Advanced treatment for nerve-related conditions, including neuropathy, sciatica, and carpal tunnel syndrome.",
      icon: "activity",
      conditions: ["Neuropathy", "Sciatica", "Carpal Tunnel Syndrome", "Nerve Pain"],
    },
    {
      title: "Retina Care",
      description: "Specialized care for retinal conditions, including retinal detachment, macular degeneration, and diabetic retinopathy.",
      icon: "eyeOff",
      conditions: ["Retinal Detachment", "Macular Degeneration", "Diabetic Retinopathy"],
    },
    {
      title: "Spine Care",
      description: "Expert care for spine conditions, including back pain, herniated discs, and spinal injuries.",
      icon: "bone",
      conditions: ["Back Pain", "Herniated Discs", "Spinal Injuries", "Scoliosis"],
    },
  ];

  return (
    <section className="bg-background py-12 sm:py-16 lg:py-20">
      <MaxWidthWrapper>
        <HeaderSection
          label="What We Do"
          title="Our Services"
          subtitle="Our specialists provide advanced care for brain, eye, spine, and nerve conditions, helping patients across Jharkhand, Bihar, West Bengal, and Chhattisgarh live healthier."
        />
        {/* Top Row: 2 Cards */}
        <div className="mt-12 grid gap-6 sm:grid-cols-2">
          {services.slice(0, 2).map((service) => {
            const Icon = Icons[service.icon as keyof typeof Icons] || Icons.arrowRight;
            return (
              <div
                className="group relative overflow-hidden rounded-2xl border bg-card p-6 transition-all hover:shadow-lg hover:border-primary/70"
                key={service.title}
              >
                <div
                  aria-hidden="true"
                  className="absolute inset-0 -translate-y-1/2 rounded-full border bg-gradient-to-b from-primary/40 to-card opacity-15 blur-2xl transition-all duration-300 group-hover:-translate-y-1/4 group-hover:opacity-25 dark:from-primary/20 dark:to-card dark:opacity-10 dark:group-hover:opacity-20"
                />
                <div className="relative">
                <div className="relative flex size-14 rounded-xl border border-border bg-background shadow-sm transition-all group-hover:rotate-6">
  <Icon className="relative m-auto size-7 text-primary transition-colors group-hover:text-secondary" />
</div>
                  <h3 className="mt-6 text-xl font-semibold text-foreground">{service.title}</h3>
                  <p className="mt-2 text-muted-foreground leading-relaxed">{service.description}</p>
                  <div className="mt-4">
                    <h4 className="text-sm font-semibold text-foreground">Conditions We Treat:</h4>
                    <ul className="mt-2 space-y-1">
                      {service.conditions.map((condition, index) => (
                        <li key={index} className="text-sm text-muted-foreground">
                          • {condition}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
        {/* Bottom Row: 3 Cards */}
        <div className="mt-6 grid gap-6 sm:grid-cols-3">
          {services.slice(2).map((service) => {
            const Icon = Icons[service.icon as keyof typeof Icons] || Icons.arrowRight;
            return (
              <div
                className="group relative overflow-hidden rounded-2xl border bg-card p-6 transition-all hover:shadow-lg hover:border-primary/70"
                key={service.title}
              >
                <div
                  aria-hidden="true"
                  className="absolute inset-0 -translate-y-1/2 rounded-full border bg-gradient-to-b from-primary/40 to-card opacity-15 blur-2xl transition-all duration-300 group-hover:-translate-y-1/4 group-hover:opacity-25 dark:from-primary/20 dark:to-card dark:opacity-10 dark:group-hover:opacity-20"
                />
                <div className="relative">
                  <div className="relative flex size-14 rounded-xl border border-border bg-background shadow-sm transition-all group-hover:rotate-6">
                    <Icon className="relative m-auto size-7 text-primary transition-colors group-hover:text-secondary" />
                  </div>
                  <h3 className="mt-6 text-xl font-semibold text-foreground">{service.title}</h3>
                  <p className="mt-2 text-muted-foreground leading-relaxed">{service.description}</p>
                  <div className="mt-4">
                    <h4 className="text-sm font-semibold text-foreground">Conditions We Treat:</h4>
                    <ul className="mt-2 space-y-1">
                      {service.conditions.map((condition, index) => (
                        <li key={index} className="text-sm text-muted-foreground">
                          • {condition}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
        {/* Book Appointment Button */}
        <div className="mt-12 text-center">
          <BookAppointmentBtn buttonText="Book Appointment" />
        </div>
      </MaxWidthWrapper>
    </section>
  );
}