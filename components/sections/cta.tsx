import MaxWidthWrapper from "@/components/shared/max-width-wrapper";
import BookAppointmentBtn from "../BookAppointmentBtn";

export default function CTA() {
  return (
    <section className="bg-background py-12 sm:py-16 lg:py-20">
      <MaxWidthWrapper className="text-center space-y-6">
        <h2 className="text-3xl font-heading text-foreground md:text-4xl lg:text-5xl">
          Book Your Visit Today
        </h2>
        <p className="text-lg text-muted-foreground">
          Message us on WhatsApp or call to book your brain or eye visit. We provide in-person or online care for Ranchi, Jharkhand, Bihar, West Bengal, and Chhattisgarh, with flexible scheduling. Easily reachable from Patna, Durgapur, Raipur, and more. Reply within 2 hours.
        </p>
        <div className="flex flex-col gap-4 sm:flex-row sm:justify-center">
          <BookAppointmentBtn />
          {/* <Link
            href="/services"
            className="inline-block rounded-full border border-primary bg-transparent px-6 py-3 text-primary font-semibold transition-all hover:bg-primary/10"
          >
            Explore Our Services
          </Link> */}
        </div>
      </MaxWidthWrapper>
    </section>
  );
}