import MaxWidthWrapper from "@/components/shared/max-width-wrapper";

export default function BentoGrid() {
  return (
    <section className="py-32">
      <MaxWidthWrapper>
        <h2 className="text-center font-heading text-2xl text-foreground md:text-4xl lg:text-[40px] mb-12">
          Why Neurovision Excels
        </h2>
        <div className="relative z-10 grid grid-cols-6 gap-6">
          {/* Card 1: Unmatched Expertise */}
          <div className="group relative col-span-full overflow-hidden rounded-2xl border bg-card p-8 transition-all hover:shadow-lg hover:border-primary/70 lg:col-span-2">
            <div className="relative m-auto size-fit">
              <div className="relative mx-auto flex aspect-square size-32 rounded-full border border-border before:absolute before:-inset-2 before:rounded-full before:border before:bg-muted/20 dark:before:bg-muted/10">
                <svg
                  className="m-auto h-fit w-24 text-muted-foreground/30 transition-colors group-hover:text-primary/50"
                  viewBox="0 0 100 100"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  {/* Brain Icon */}
                  <path
                    d="M20 40 Q30 20 50 20 Q70 20 80 40 Q70 60 50 60 Q30 60 20 40 Z"
                    stroke="currentColor"
                    strokeWidth="4"
                    fill="none"
                  />
                  {/* Spine Icon */}
                  <path
                    d="M50 20 V80"
                    stroke="currentColor"
                    strokeWidth="4"
                  />
                  {/* Eye Icon */}
                  <circle cx="70" cy="50" r="10" stroke="currentColor" strokeWidth="4" fill="none" />
                  <circle cx="70" cy="50" r="4" fill="currentColor" />
                </svg>
              </div>
              <h3 className="mt-6 text-center font-semibold text-xl text-foreground">Unmatched Expertise</h3>
              <p className="mt-2 text-center text-muted-foreground">
                Our doctors, trained at AIIMS and LVP Eye Institute, bring world-class neurology and retina care.
              </p>
            </div>
          </div>

          {/* Card 2: Comprehensive Care */}
          <div className="group relative col-span-full overflow-hidden rounded-2xl border bg-card p-8 transition-all hover:shadow-lg hover:border-primary/70 sm:col-span-3 lg:col-span-2">
            <div>
              <div className="relative mx-auto flex aspect-square size-32 rounded-full border border-border before:absolute before:-inset-2 before:rounded-full before:border before:bg-muted/20 dark:before:bg-muted/10">
                <svg
                  className="m-auto h-fit w-24 text-muted-foreground/30 transition-colors group-hover:text-secondary/50"
                  viewBox="0 0 100 100"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <circle cx="50" cy="50" r="40" stroke="currentColor" strokeWidth="6" />
                  <path d="M50 20 V50 L70 60" stroke="hsl(var(--primary))" strokeWidth="6" strokeLinecap="round" />
                </svg>
              </div>
              <div className="relative z-10 mt-8 space-y-2 text-center">
                <h3 className="text-xl font-semibold text-foreground">Comprehensive Care</h3>
                <p className="text-muted-foreground">
                  A rare clinic combining advanced brain, spine, and eye care in one place.
                </p>
              </div>
            </div>
          </div>

          {/* Card 3: Cutting-Edge Diagnostics */}
          <div className="group relative col-span-full overflow-hidden rounded-2xl border bg-card p-8 transition-all hover:shadow-lg hover:border-primary/70 sm:col-span-3 lg:col-span-2">
            <div>
              <div className="relative mx-auto flex aspect-square size-32 rounded-full border border-border before:absolute before:-inset-2 before:rounded-full before:border before:bg-muted/20 dark:before:bg-muted/10">
                <svg
                  className="m-auto h-fit w-24 text-muted-foreground/30 transition-colors group-hover:text-secondary/50"
                  viewBox="0 0 100 100"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  {/* Scanner Icon */}
                  <rect x="20" y="20" width="60" height="60" rx="10" stroke="currentColor" strokeWidth="4" fill="none" />
                  {/* Scanning Lines */}
                  <line x1="20" y1="40" x2="80" y2="40" stroke="hsl(var(--primary))" strokeWidth="4" strokeLinecap="round" />
                  <line x1="20" y1="60" x2="80" y2="60" stroke="hsl(var(--primary))" strokeWidth="4" strokeLinecap="round" />
                  {/* Central Dot */}
                  <circle cx="50" cy="50" r="5" fill="hsl(var(--primary))" />
                </svg>
              </div>
              <div className="relative z-10 mt-8 space-y-2 text-center">
                <h3 className="text-xl font-semibold text-foreground">Cutting-Edge Diagnostics</h3>
                <p className="text-muted-foreground">
                  State-of-the-art technology for precise brain, spine, and eye assessments.
                </p>
              </div>
            </div>
          </div>

          {/* Horizontal Card: Accessible for All */}
          <div className="group relative col-span-full overflow-hidden rounded-2xl border bg-card p-6 transition-all hover:shadow-lg hover:border-primary/70 lg:col-span-6 h-[250px]">
            <div className="grid sm:grid-cols-2 gap-4 h-full">
              <div className="flex flex-col justify-center space-y-2">
                <h3 className="text-xl font-semibold text-foreground">Accessible for All</h3>
                <p className="text-sm text-muted-foreground">
                  Seamless WhatsApp or phone booking with flexible in-person or online visits.
                </p>
                <p className="text-sm text-muted-foreground">
                  Easily reachable from Patna, Durgapur, Raipur, and more.
                </p>
              </div>
              <div className="relative flex items-center justify-center sm:ml-4 h-full">
              <svg
  className="w-full h-full max-h-40 text-primary/60 transition-colors group-hover:text-primary/80"
  viewBox="0 0 100 100"
  fill="none"
  xmlns="http://www.w3.org/2000/svg"
>
  {/* Globe Icon with Detailed Connectivity */}
  <circle cx="50" cy="50" r="40" stroke="currentColor" strokeWidth="4" fill="none" />
  {/* Connectivity Lines with Arrows */}
  <path
    d="M10 50 L30 50 M30 50 L20 45 M30 50 L20 55"
    stroke="hsl(var(--primary))"
    strokeWidth="4"
    strokeLinecap="round"
  />
  <path
    d="M90 50 L70 50 M70 50 L80 45 M70 50 L80 55"
    stroke="hsl(var(--primary))"
    strokeWidth="4"
    strokeLinecap="round"
  />
  <path
    d="M50 10 L50 30 M50 30 L45 20 M50 30 L55 20"
    stroke="hsl(var(--primary))"
    strokeWidth="4"
    strokeLinecap="round"
  />
  <path
    d="M50 90 L50 70 M50 70 L45 80 M50 70 L55 80"
    stroke="hsl(var(--primary))"
    strokeWidth="4"
    strokeLinecap="round"
  />
  {/* Central Hub with Detailed Design */}
  <circle cx="50" cy="50" r="10" fill="hsl(var(--primary))" />
  <circle cx="50" cy="50" r="6" fill="hsl(var(--background))" />
  {/* Additional Details: Waves for Connectivity */}
  <path
    d="M50 60 Q55 65 60 60 T70 60"
    stroke="hsl(var(--primary))"
    strokeWidth="2"
    strokeLinecap="round"
    fill="none"
  />
  <path
    d="M50 40 Q55 35 60 40 T70 40"
    stroke="hsl(var(--primary))"
    strokeWidth="2"
    strokeLinecap="round"
    fill="none"
  />
  {/* Icons for Accessibility */}
  <path
    d="M40 70 Q45 75 50 70 T60 70"
    stroke="hsl(var(--primary))"
    strokeWidth="2"
    strokeLinecap="round"
    fill="none"
  />
  <path
    d="M40 30 Q45 25 50 30 T60 30"
    stroke="hsl(var(--primary))"
    strokeWidth="2"
    strokeLinecap="round"
    fill="none"
  />
</svg>
              </div>
            </div>
          </div>
        </div>
      </MaxWidthWrapper>
    </section>
  );
}