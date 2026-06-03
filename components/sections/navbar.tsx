"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useTranslations } from "next-intl";
import BookAppointmentBtn from "../BookAppointmentBtn";
import { ThemeToggle } from "../ThemeToggle";
import { useState } from "react";
import { Icons } from "../shared/icons";
import Image from "next/image";
import LanguageSwitcher from "../shared/language-switcher";

export const Navbar = ({
  lang,
  enHref,
  hiHref,
}: {
  lang: string;
  enHref?: string;
  hiHref?: string;
}) => {
  const [isOpen, setIsOpen] = useState(false);
  const pathname = usePathname();
  const t = useTranslations("nav");
  const cta = useTranslations("cta");

  const prefix = lang === "hi" ? "/hi" : "";

  const isActive = (href: string) => {
    if (lang === "hi") return pathname === `/hi${href}` || pathname === href;
    return pathname === href;
  };

  const navLinks = [
    { href: "/neurology", icon: Icons.brain },
    { href: "/ophthalmology", icon: Icons.eye },
    { href: "/doctors", icon: null },
    { href: "/videos", icon: null },
  ];

  return (
    <header className="fixed top-0 left-0 w-full z-50 backdrop-blur-lg">
      <nav className="max-w-7xl mx-auto px-6 md:px-12 xl:px-6">
        <div className="flex flex-wrap items-center justify-between py-4 gap-6 md:gap-0">
          {/* Logo */}
          <div className="relative z-20 w-full flex justify-between lg:w-max">
            <Link href={lang === "hi" ? "/hi" : "/"} className="flex items-center space-x-2" aria-label="logo">
              <Image src="/logo.svg" alt="Neurovision Logo" width={36} height={36} />
              <h1 className="text-3xl font-bold">Neurovision</h1>
            </Link>

            {/* Hamburger Icon for Mobile */}
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="lg:hidden p-2 rounded-md hover:bg-primary/10 transition-colors"
              aria-label="Toggle menu"
            >
              {isOpen ? (
                <Icons.x className="h-6 w-6 text-foreground" aria-hidden="true" />
              ) : (
                <Icons.menu className="h-6 w-6 text-foreground" aria-hidden="true" />
              )}
            </button>
          </div>

          {/* Mobile Menu Overlay */}
          {isOpen && (
            <div className="fixed inset-0 h-screen w-screen bg-secondary backdrop-blur-lg lg:hidden z-10">
              <div className="flex flex-col items-center justify-center h-full space-y-6">
                {navLinks.map(({ href, icon: Icon }) => (
                  <Link
                    key={href}
                    href={`${prefix}${href}`}
                    className={`flex items-center gap-2 text-xl font-medium hover:text-primary transition-colors ${isActive(href) ? "text-primary" : ""}`}
                    onClick={() => setIsOpen(false)}
                  >
                    {Icon && <Icon className="h-4 w-4" />}
                    {t(href.slice(1) as "neurology" | "ophthalmology" | "doctors" | "videos")}
                  </Link>
                ))}

                <div className="mt-4">
                  <ThemeToggle />
                </div>
                <div className="mt-4">
                  <LanguageSwitcher currentLang={lang} enHref={enHref} hiHref={hiHref} />
                </div>
                <div className="mt-4">
                  <BookAppointmentBtn buttonText={cta("bookAppointment")} />
                </div>
              </div>
            </div>
          )}

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center gap-6">
            <nav className="flex items-center gap-8" role="navigation" aria-label="Main navigation">
              {navLinks.map(({ href, icon: Icon }) => (
                <Link
                  key={href}
                  href={`${prefix}${href}`}
                  className={`flex items-center gap-1 text-sm font-medium hover:text-primary transition-colors ${isActive(href) ? "text-primary" : ""}`}
                >
                  {Icon && <Icon className="h-4 w-4" />}
                  {t(href.slice(1) as "neurology" | "ophthalmology" | "doctors" | "videos")}
                </Link>
              ))}
            </nav>
            <LanguageSwitcher currentLang={lang} enHref={enHref} hiHref={hiHref} />
            <ThemeToggle />
            <BookAppointmentBtn buttonText={cta("contactUs")} />
          </div>
        </div>
      </nav>
    </header>
  );
};

Navbar.displayName = "Navbar";
