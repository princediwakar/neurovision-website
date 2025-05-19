import * as React from "react";
import Link from "next/link";
import { cn } from "@/lib/utils";
import { ThemeToggle } from "../ThemeToggle";
import { Icons } from "../shared/icons";

export default function SiteFooter({ className }: React.HTMLAttributes<HTMLElement>) {
  const footerLinks = [
    {
      title: "Quick Links",
      items: [
        { title: "Home", href: "/" },
        { title: "Doctors", href: "/doctors" },
        { title: "Resources", href: "/resources" },
      ],
    },
    {
      title: "Departments",
      items: [
        { title: "Neurology", href: "/neurology" },
        { title: "Opthalmology", href: "/ophthalmology" },
      ],
    },
    {
      title: "Legal",
      items: [
        { title: "Privacy Policy", href: "/privacy" },
        { title: "Terms of Service", href: "/terms" },
      ],
    },
  ];

  return (
    <footer
      className={cn(
        "border-t bg-background border-border", // layout → colors → borders
        className
      )}
    >
      <div className="container max-w-5xl mx-auto px-4 grid grid-cols-1 gap-8 py-14 sm:grid-cols-2 lg:grid-cols-5">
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
        <div className="col-span-1 sm:col-span-2 lg:col-span-2"> {/* Adjusted column span */}
          <h3 className="text-sm font-semibold text-foreground">
            Neurovision Clinic
          </h3>
          <div className="mt-2 flex items-center gap-2">
            <Icons.mapPin className="h-4 w-4 text-muted-foreground" />
            <Link
              href="https://maps.app.goo.gl/PD9U5XX71NtYhjDFA"
              target="_blank"
              rel="noopener noreferrer"
              className="text-sm text-muted-foreground hover:text-primary transition-colors"
            >
              1st floor, above DCB Bank, Vikas Sadar, <br />Neori, Ranchi, Jharkhand 835217
            </Link>
          </div>
          <div className="mt-2 flex items-center gap-2">
            <Icons.phone className="h-4 w-4 text-muted-foreground" />
            <a
              href="tel:+919955707207"
              className="text-sm text-muted-foreground hover:text-primary transition-colors"
            >
              +91 99557 07207
            </a>
          </div>
          <div className="mt-2 flex items-center gap-2">
            <Icons.mail className="h-4 w-4 text-muted-foreground" />
            <a
              href="mailto:hello@neurovision.app"
              className="text-sm text-muted-foreground hover:text-primary transition-colors"
            >
              hello@neurovision.app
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