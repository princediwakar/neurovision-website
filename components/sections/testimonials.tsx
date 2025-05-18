import { HeaderSection } from "@/components/shared/header-section";
import { patientTestimonials } from "@/config/landing";

export default function Testimonials() {
  return (
    <section className="bg-background py-12 sm:py-16 lg:py-20">
      <div className="container flex max-w-6xl flex-col gap-10">
        <HeaderSection
          label="Patient Stories"
          title="Hear from Our Patients"
          subtitle="Discover how Neurovision has made a difference in the lives of our patients."
        />
        <div className="column-1 gap-6 space-y-6 md:columns-2 lg:columns-3">
          {patientTestimonials.map((item) => (
            <div className="break-inside-avoid" key={item.name}>
              <div className="group relative rounded-xl border bg-card p-6 transition-all hover:shadow-md hover:border-primary/50">
                <div className="flex flex-col">
                  <div className="relative mb-4 flex items-center gap-3">
                    {/* <span className="relative inline-flex size-10 shrink-0 items-center justify-center rounded-full transition-all group-hover:scale-105">
                      <Image
                        width={100}
                        height={100}
                        className="size-full rounded-full border border-border ring-2 ring-background transition-all group-hover:ring-primary"
                        src={item.image}
                        alt={item.name}
                      />
                    </span> */}
                    <div>
                      <p className="text-sm font-semibold text-foreground">
                        {item.name}
                      </p>
                      <p className="text-sm text-muted-foreground">
                        {item.location}
                      </p>
                    </div>
                  </div>
                  <q className="text-muted-foreground italic transition-all group-hover:text-foreground">{item.review}</q>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}