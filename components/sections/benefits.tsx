import MaxWidthWrapper from "@/components/shared/max-width-wrapper";
import { Icons } from "@/components/shared/icons";
import { HeaderSection } from "../shared/header-section";

export default function Benefits() {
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
    <section className=" py-12 sm:py-16 lg:py-20">
      <MaxWidthWrapper>
        <HeaderSection
          label="What We Do"
          title="Why Neurovision Excels"
          subtitle="Our specialists provide advanced care for brain, eye, spine, and nerve conditions, helping patients across Jharkhand, Bihar, West Bengal, and Chhattisgarh live healthier."
        />
        <div className="mt-12 relative z-10 grid grid-cols-6 gap-6">
          {strengths.map((strength, index) => {
            const Icon = Icons[strength.icon as keyof typeof Icons] || Icons.arrowRight;
            return (
              <div
                key={index}
                className="group relative col-span-full overflow-hidden rounded-2xl border bg-card p-8 transition-all hover:shadow-lg hover:border-primary/70 sm:col-span-3 lg:col-span-3"
              >
                <div
                  aria-hidden="true"
                  className="absolute inset-0 -translate-y-1/2 rounded-full border bg-gradient-to-b from-blue-500/20 to-teal-500/10 opacity-20 blur-2xl transition-all duration-300 group-hover:-translate-y-1/4 group-hover:opacity-30 dark:from-blue-500/10 dark:to-teal-500/5 dark:opacity-15 dark:group-hover:opacity-20"
                />
                <div className="relative">
                  <div className="relative flex size-14 rounded-xl border border-border shadow-sm transition-all group-hover:rotate-6">
                    <Icon className="relative m-auto size-7 text-primary" />
                  </div>
                  <h3 className="mt-6 text-xl font-semibold text-foreground">{strength.title}</h3>
                  <p className="mt-2 text-muted-foreground leading-relaxed">{strength.description}</p>
                </div>
              </div>
            );
          })}
        </div>
        {/* <div className="mt-12 text-center">
          <BookAppointmentBtn />
        </div> */}
      </MaxWidthWrapper>
    </section>
  );
}