import * as React from "react";
import Link from "next/link";
import { cn } from "@/lib/utils";
import { ThemeToggle } from "../ThemeToggle";
// import { Icons } from "../shared/icons";

export default function SiteFooter({ className }: React.HTMLAttributes<HTMLElement>) {
  const footerLinks = [
    {
      title: "Quick Links",
      items: [
        { title: "Home", href: "/" },
        { title: "Doctors", href: "/doctors" },
        { title: "Videos", href: "/videos" },
        { title: "Gallery", href: "/gallery" },
      ],
    },
    {
      title: "Our Specialists",
      items: [
        { title: "Neurologist", href: "/neurologist-in-ranchi" },
        { title: "Ophthalmologist", href: "/ophthalmologist-in-ranchi" },
        { title: "Eye Specialist", href: "/eye-doctor-in-ranchi" },
        { title: "Retina Specialist", href: "/retina-specialist-in-ranchi" },
      ],
    },
    {
      title: "Neuro Conditions",
      items: [
        { title: "Migraine", href: "/migraine-treatment-in-ranchi" },
        { title: "Epilepsy", href: "/epilepsy-treatment-in-ranchi" },
        { title: "Stroke", href: "/stroke-rehabilitation-in-ranchi" },
        { title: "Spine & Back Pain", href: "/spine-treatment-in-ranchi" },
        { title: "Parkinson's Disease", href: "/parkinsons-disease-treatment-in-ranchi" },
        { title: "Neuropathy", href: "/neuropathy-treatment-in-ranchi" },
      ],
    },
    {
      title: "Eye Conditions",
      items: [
        { title: "Cataract", href: "/cataract-surgery-in-ranchi" },
        { title: "Glaucoma", href: "/glaucoma-treatment-in-ranchi" },
        { title: "Diabetic Retinopathy", href: "/diabetic-retinopathy-treatment-in-ranchi" },
        { title: "Retinal Detachment", href: "/retinal-detachment-surgery-in-ranchi" },
        { title: "Macular Degeneration", href: "/macular-degeneration-treatment-in-ranchi" },
      ],
    },
    {
      title: "Company",
      items: [
        { title: "Neurology", href: "/neurology" },
        { title: "Ophthalmology", href: "/ophthalmology" },
        { title: "Privacy Policy", href: "/privacy" },
        { title: "Terms of Service", href: "/terms" },
      ],
    },
  ];

  return (
    <footer
      className={cn(
        "border-t  border-border", // layout → colors → borders
        className
      )}
    >
      <div className="container max-w-6xl mx-auto px-4 grid grid-cols-2 gap-8 py-14 sm:grid-cols-3 lg:grid-cols-6">
        {footerLinks.map((section) => (
          <div key={section.title}>
            <span className="text-sm font-semibold text-foreground">
              {section.title}
            </span>
            <ul className="mt-4 list-inside space-y-3">
              {section.items?.map((link) => (
                <li key={link.title}>
                  <Link
                    href={link.href}
                    className="text-sm text-muted-foreground transition-all hover:underline hover:text-primary" // typography → colors → transitions → interactivity
                  >
                    {link.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        ))}
        <div className="col-span-2 sm:col-span-3 lg:col-span-1">
          <h3 className="text-sm font-semibold text-foreground">
            Neurovision Clinic
          </h3>
          <div className="mt-2 flex gap-2">
            <Link
              href="https://maps.app.goo.gl/PD9U5XX71NtYhjDFA"
              target="_blank"
              rel="noopener noreferrer"
              className="text-sm text-muted-foreground hover:text-primary transition-colors"
            >
              1st floor, above DCB Bank, Vikas Sadar, Neori, Ranchi, Jharkhand 835217
            </Link>
          </div>
          <div className="mt-2 flex items-center gap-2">
            <a
              href="tel:+919955707207"
              className="text-sm text-muted-foreground hover:text-primary transition-colors"
            >
              +91 99557 07207
            </a>
          </div>

        </div>
      </div>

      <div className="py-6 border-t border-border"> {/* spacing → borders */}
        <div className="container max-w-5xl mx-auto px-4 flex flex-col items-center gap-4 sm:flex-row sm:justify-between">
          <p className="text-sm text-center text-muted-foreground sm:text-left">
            © {new Date().getFullYear()} Neurovision Clinic, Ranchi.
          </p>
          <div className="flex items-center gap-4">
            <ThemeToggle />
          </div>
        </div>
      </div>
    </footer>
  );
}