import Image from "next/image";
import BookAppointmentBtn from "../BookAppointmentBtn";

export default function HeroLanding() {
  return (
    <section className="py-12 sm:py-16 lg:py-20 bg-background">
      <div className="container flex max-w-5xl flex-col items-center gap-6 lg:flex-row lg:gap-8 lg:items-center">
        <div className="space-y-4 lg:w-1/2">
          <h1 className="text-3xl font-extrabold tracking-tight text-foreground sm:text-4xl md:text-5xl lg:text-6xl">
            Expert Care for Brain, Eyes, Spine
          </h1>
          <p className="max-w-lg text-base text-muted-foreground sm:text-lg">
            Neurovision’s trusted specialists deliver world-class neurology and ophthalmology care in Ranchi for Jharkhand, Bihar, West Bengal, and Chhattisgarh. Book instantly on WhatsApp.
          </p>
          <p className="max-w-lg text-sm text-foreground sm:text-base">
            Trusted Across the Region | Board-Certified Specialists
          </p>
          <div className="flex flex-col gap-3 sm:flex-row sm:gap-4">
            <BookAppointmentBtn />
            {/* <Link
              href="/services"
              className={cn(
                buttonVariants({ variant: "secondary", size: "lg" }),
                "transition-all"
              )}
            >
              Our Services
            </Link> */}
          </div>
        </div>
        <div className="w-full max-w-md lg:w-1/2 lg:max-w-none">
          <Image
            src="/_static/avatars/shadcn.jpeg"
            alt="Neurovision Clinic exterior"
            width={600}
            height={450}
            className="rounded-xl shadow-lg"
            priority
          />
        </div>
      </div>
    </section>
  );
}