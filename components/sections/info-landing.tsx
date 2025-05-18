import { Icons } from "@/components/shared/icons";
import MaxWidthWrapper from "@/components/shared/max-width-wrapper";
import Link from "next/link";

export default function WhyNeurovisionExcels() {
  const strengths = [
    {
      icon: "star",
      title: "Unmatched Expertise",
      description: "Our specialists are board-certified and bring years of experience in neurology and ophthalmology.",
    },
    {
      icon: "heart",
      title: "Comprehensive Care",
      description: "We provide end-to-end care for brain, eye, spine, and nerve conditions, ensuring holistic treatment.",
    },
    {
      icon: "activity",
      title: "Cutting-Edge Diagnostics",
      description: "We use the latest technology for accurate diagnosis and effective treatment plans.",
    },
    {
      icon: "users",
      title: "Accessible for All",
      description: "Our services are designed to be inclusive, catering to patients from urban and rural areas alike.",
    },
  ];

  return (
    <section className="bg-background py-12 sm:py-16 lg:py-20">
      <MaxWidthWrapper>
        <h2 className="text-center font-heading text-2xl text-foreground md:text-4xl lg:text-[40px] mb-12">
          Why Neurovision Excels
        </h2>
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {strengths.map((strength, index) => {
            const Icon = Icons[strength.icon as keyof typeof Icons] || Icons.arrowRight;
            return (
              <div
                key={index}
                className="group relative overflow-hidden rounded-2xl border bg-card p-6 transition-all hover:shadow-lg hover:border-primary/70"
              >
                <div className="relative">
                  <div className="relative flex size-14 rounded-xl border border-border bg-background shadow-sm transition-all group-hover:rotate-6">
                    <Icon className="relative m-auto size-7 text-primary transition-colors group-hover:text-secondary" />
                  </div>
                  <h3 className="mt-6 text-xl font-semibold text-foreground">{strength.title}</h3>
                  <p className="mt-2 text-muted-foreground leading-relaxed">{strength.description}</p>
                </div>
              </div>
            );
          })}
        </div>
        <div className="mt-12 text-center">
          <Link
            href="https://wa.me/[ClinicNumber]?text=Hi,%20I%20want%20to%20book%20an%20appointment%20for%20neurology%20or%20eye%20care."
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center px-6 py-3 bg-primary text-primary-foreground rounded-full transition-all hover:bg-primary/90"
          >
            Book on WhatsApp
            <Icons.arrowRight className="ml-2 size-4" />
          </Link>
        </div>
      </MaxWidthWrapper>
    </section>
  );
}