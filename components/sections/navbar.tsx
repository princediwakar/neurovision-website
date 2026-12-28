"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useTranslations } from "next-intl";
import BookAppointmentBtn from "../BookAppointmentBtn";
import OnlineBookingBtn from "../OnlineBookingBtn";
import { ThemeToggle } from "../ThemeToggle";
import { useState, useEffect } from "react";
import { Menu, X, Phone } from "lucide-react";
import { BrandLogo } from "../shared/brand-logo";
import LanguageSwitcher from "../shared/language-switcher";

type NavKey = "doctors" | "neurology" | "ophthalmology" | "videos";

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

  const navLinks: NavKey[] = ["doctors", "neurology", "ophthalmology", "videos"];

  // Handle body scroll lock robustly
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "unset";
    }
    return () => {
      document.body.style.overflow = "unset";
    };
  }, [isOpen]);

  // Close mobile menu on route change
  useEffect(() => {
    setIsOpen(false);
  }, [pathname]);

  return (
    <>
      {/* 1. THE HEADER SHELL */}
      <header
        className={`fixed top-0 left-0 w-full z-50 transition-colors duration-300 border-b ${
          isOpen
            ? "bg-background border-border/60"
            : "bg-background/95 backdrop-blur-sm border-border/60"
        }`}
      >
        <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-[72px]">
            
            {/* Logo - Force layout protection with flex-shrink-0 */}
            <Link 
              href={lang === "hi" ? "/hi" : "/"} 
              className="flex flex-shrink-0 items-center z-50 relative" 
              aria-label="Neurovision Clinic"
            >
              <BrandLogo eager className="h-9 w-auto sm:h-11 lg:h-[46px]" />
            </Link>

            {/* Desktop Navigation */}
            <div className="hidden lg:flex items-center gap-6">
              <div className="flex items-center gap-8" role="navigation" aria-label="Main navigation">
                {navLinks.map((href) => (
                  <Link
                    key={href}
                    href={`${prefix}/${href}`}
                    className={`text-sm font-medium hover:text-primary transition-colors ${
                      isActive(`/${href}`) ? "text-primary" : "text-muted-foreground"
                    }`}
                  >
                    {t(href)}
                  </Link>
                ))}
              </div>
              <div className="flex items-center gap-4">
                <LanguageSwitcher currentLang={lang} enHref={enHref} hiHref={hiHref} />
                <ThemeToggle />
                <a 
                  href="tel:+919955707207" 
                  className="inline-flex items-center gap-2 px-4 py-2 bg-primary/10 text-primary hover:bg-primary hover:text-primary-foreground text-sm font-semibold rounded-full transition-all duration-300 shadow-sm"
                >
                  <Phone className="h-4 w-4" />
                  <span>99557 07207</span>
                </a>
                <OnlineBookingBtn buttonText={cta("bookShort")} className="!px-4 !py-2 !text-sm" />
              </div>
            </div>

            {/* Mobile Language Switcher + Hamburger */}
            <div className="lg:hidden flex items-center gap-2 z-50 relative">
              <LanguageSwitcher
                currentLang={lang}
                enHref={enHref}
                hiHref={hiHref}
              />
              <button
                onClick={() => setIsOpen(!isOpen)}
                className="flex-shrink-0 inline-flex items-center justify-center min-h-[44px] min-w-[44px] -mr-1 rounded-md text-foreground hover:bg-muted transition-colors"
                aria-expanded={isOpen}
                aria-label="Toggle menu"
              >
                {isOpen ? (
                  <X className="h-6 w-6" aria-hidden="true" />
                ) : (
                  <Menu className="h-6 w-6" aria-hidden="true" />
                )}
              </button>
            </div>
          </div>
        </nav>
      </header>

      {/* 2. THE MOBILE MENU OVERLAY */}
      {isOpen && (
        <div 
          className="fixed inset-0 top-[72px] z-40 bg-background lg:hidden overflow-y-auto"
          aria-modal="true"
          role="dialog"
        >
          <div className="flex flex-col items-center px-4 py-8 space-y-8 min-h-full">
            <div className="flex flex-col items-center space-y-6 w-full">
              {navLinks.map((href) => (
                <Link
                  key={href}
                  href={`${prefix}/${href}`}
                  className={`min-h-[44px] flex items-center text-2xl font-medium hover:text-primary transition-colors ${
                    isActive(`/${href}`) ? "text-primary" : "text-foreground"
                  }`}
                  onClick={() => setIsOpen(false)}
                >
                  {t(href)}
                </Link>
              ))}
            </div>

            <div className="w-full h-px bg-border max-w-[200px]" />

            <div className="flex flex-col items-center space-y-6 w-full pb-12">
              <LanguageSwitcher currentLang={lang} enHref={enHref} hiHref={hiHref} />
              <ThemeToggle />
              <div className="w-full max-w-[280px] flex flex-col gap-3">
                <OnlineBookingBtn buttonText={cta("bookOnline")} className="w-full" />
                <BookAppointmentBtn buttonText={cta("whatsappUs")} className="w-full" />
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

Navbar.displayName = "Navbar";