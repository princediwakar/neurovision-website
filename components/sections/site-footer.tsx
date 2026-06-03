import * as React from "react";
import Link from "next/link";
import { cn } from "@/lib/utils";
import { ThemeToggle } from "../ThemeToggle";
import { resolveSlug } from "@/lib/seo-pages/registry";

interface FooterLink {
  title: string;
  href: string;
}

interface FooterSection {
  title: string;
  items: FooterLink[];
}

function resolve(lang: string, slug: string) {
  return lang === "hi" ? resolveSlug(slug, "hi") : slug;
}

export default function SiteFooter({ className, lang }: React.HTMLAttributes<HTMLElement> & { lang: string }) {
  const prefix = lang === "hi" ? "/hi" : "";

  const footerLinks: FooterSection[] = [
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
        { title: "Neurologist", href: `/${resolve(lang, "neurologist-in-ranchi")}` },
        { title: "Ophthalmologist", href: `/${resolve(lang, "ophthalmologist-in-ranchi")}` },
        { title: "Eye Specialist", href: `/${resolve(lang, "eye-doctor-in-ranchi")}` },
        { title: "Retina Specialist", href: `/${resolve(lang, "retina-specialist-in-ranchi")}` },
      ],
    },
    {
      title: "Neuro Conditions",
      items: [
        { title: "Migraine", href: `/${resolve(lang, "migraine-treatment-in-ranchi")}` },
        { title: "Epilepsy", href: `/${resolve(lang, "epilepsy-treatment-in-ranchi")}` },
        { title: "Stroke", href: `/${resolve(lang, "stroke-rehabilitation-in-ranchi")}` },
        { title: "Spine & Back Pain", href: `/${resolve(lang, "spine-treatment-in-ranchi")}` },
        { title: "Parkinson's Disease", href: `/${resolve(lang, "parkinsons-disease-treatment-in-ranchi")}` },
        { title: "Neuropathy", href: `/${resolve(lang, "neuropathy-treatment-in-ranchi")}` },
      ],
    },
    {
      title: "Eye Conditions",
      items: [
        { title: "Cataract", href: `/${resolve(lang, "cataract-surgery-in-ranchi")}` },
        { title: "Glaucoma", href: `/${resolve(lang, "glaucoma-treatment-in-ranchi")}` },
        { title: "Diabetic Retinopathy", href: `/${resolve(lang, "diabetic-retinopathy-treatment-in-ranchi")}` },
        { title: "Retinal Detachment", href: `/${resolve(lang, "retinal-detachment-surgery-in-ranchi")}` },
        { title: "Macular Degeneration", href: `/${resolve(lang, "macular-degeneration-treatment-in-ranchi")}` },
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
        "border-t  border-border",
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
                    href={`${prefix}${link.href}`}
                    className="text-sm text-muted-foreground transition-all hover:underline hover:text-primary"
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

      <div className="py-6 border-t border-border">
        <div className="container max-w-5xl mx-auto px-4 flex flex-col items-center gap-4 sm:flex-row sm:justify-between">
          <p className="text-sm text-center text-muted-foreground sm:text-left">
            &copy; {new Date().getFullYear()} Neurovision Clinic, Ranchi.
          </p>
          <div className="flex items-center gap-4">
            <ThemeToggle />
          </div>
        </div>
      </div>
    </footer>
  );
}
