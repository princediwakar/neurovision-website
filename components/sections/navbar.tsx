"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import BookAppointmentBtn from "../BookAppointmentBtn";
import { useState } from "react";
import { Icons } from "../shared/icons";
import Image from "next/image";

export const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const pathname = usePathname();

  const isActive = (href: string) => pathname === href;

  return (
    <header className="fixed top-0 left-0 w-full z-50 backdrop-blur-lg">
      <nav className="max-w-7xl mx-auto px-6 md:px-12 xl:px-6">
        <div className="flex flex-wrap items-center justify-between py-4 gap-6 md:gap-0">
          {/* Logo */}
          <div className="relative z-20 w-full flex justify-between lg:w-max">
            <Link href="/" className="flex items-center space-x-2" aria-label="logo">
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
                <Link
                  href="/neurology"
                  className={`flex items-center gap-2 text-xl font-medium hover:text-primary transition-colors ${isActive("/neurology") ? "text-primary" : ""}`}
                  onClick={() => setIsOpen(false)}
                >
                  <Icons.brain className="h-4 w-4" />
                  Neurology
                </Link>
                <Link
                  href="/ophthalmology"
                  className={`flex items-center gap-2 text-xl font-medium hover:text-primary transition-colors ${isActive("/ophthalmology") ? "text-primary" : ""}`}
                  onClick={() => setIsOpen(false)}
                >
                  <Icons.eye className="h-4 w-4" />
                  Ophthalmology
                </Link>
                <Link
                  href="/doctors"
                  className={`text-xl font-medium hover:text-primary transition-colors ${isActive("/doctors") ? "text-primary" : ""}`}
                  onClick={() => setIsOpen(false)}
                >
                  Doctors
                </Link>
                <Link
                  href="/videos"
                  className={`text-xl font-medium hover:text-primary transition-colors ${isActive("/videos") ? "text-primary" : ""}`}
                  onClick={() => setIsOpen(false)}
                >
                  Videos
                </Link>

                <div className="mt-6">
                  <BookAppointmentBtn buttonText="Book Appointment" />
                </div>
              </div>
            </div>
          )}

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center gap-8">
            <nav className="flex items-center gap-8" role="navigation" aria-label="Main navigation">
              <Link
                href="/neurology"
                className={`flex items-center gap-1 text-sm font-medium hover:text-primary transition-colors ${isActive("/neurology") ? "text-primary" : ""}`}
              >
                <Icons.brain className="h-4 w-4" />
                Neurology
              </Link>
              <Link
                href="/ophthalmology"
                className={`flex items-center gap-1 text-sm font-medium hover:text-primary transition-colors ${isActive("/ophthalmology") ? "text-primary" : ""}`}
              >
                <Icons.eye className="h-4 w-4" />
                Ophthalmology
              </Link>
              <Link
                href="/doctors"
                className={`text-sm font-medium hover:text-primary transition-colors ${isActive("/doctors") ? "text-primary" : ""}`}
              >
                Doctors
              </Link>
              <Link
                href="/videos"
                className={`text-sm font-medium hover:text-primary transition-colors ${isActive("/videos") ? "text-primary" : ""}`}
              >
                Videos
              </Link>
            </nav>
            <BookAppointmentBtn buttonText="Contact Us" />
          </div>
        </div>
      </nav>
    </header>
  );
};

Navbar.displayName = "Navbar";
