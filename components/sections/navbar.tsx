"use client";
import Link from "next/link";
import BookAppointmentBtn from "../BookAppointmentBtn";
import { useState } from "react";
import { Icons } from "../shared/icons";

export const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <header className="fixed top-0 left-0 w-full z-50 backdrop-blur-lg">
      <nav className="max-w-7xl mx-auto px-6 md:px-12 xl:px-6">
        <div className="flex flex-wrap items-center justify-between py-4 gap-6 md:gap-0">
          {/* Logo */}
          <div className="relative z-20 w-full flex justify-between lg:w-max">
            <Link href="/" className="flex items-center space-x-2" aria-label="logo">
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
            <div className="fixed inset-0 h-screen w-screen bg-white/95 backdrop-blur-lg lg:hidden z-10">
              <div className="flex flex-col items-center justify-center h-full space-y-6">
                {/* Close Button */}
                <button
                  onClick={() => setIsOpen(false)}
                  className="absolute top-4 right-4 p-2 rounded-md hover:bg-primary/10 transition-colors"
                  aria-label="Close menu"
                >
                  <Icons.x className="h-6 w-6 text-foreground" aria-hidden="true" />
                </button>

                {/* Navigation Links (Mobile) */}
                <Link href="/about" className="text-xl font-medium hover:text-primary transition-colors" onClick={() => setIsOpen(false)}>
                  About
                </Link>
                <Link href="/services" className="text-xl font-medium hover:text-primary transition-colors" onClick={() => setIsOpen(false)}>
                  Services
                </Link>

                {/* Book Appointment Button (Mobile) */}
                <div className="mt-6">
                  <BookAppointmentBtn buttonText="Consult with Us" />
                </div>
              </div>
            </div>
          )}

          {/* Desktop Navigation Links and Book Appointment Button */}
          <div className="hidden lg:flex items-center gap-8">
            <nav className="flex items-center gap-8" role="navigation" aria-label="Main navigation">
              <Link href="/about" className="text-sm font-medium hover:text-primary transition-colors">
                About
              </Link>
              <Link href="/services" className="text-sm font-medium hover:text-primary transition-colors">
                Services
              </Link>
            </nav>
            <BookAppointmentBtn buttonText="Consult with Us" />
          </div>
        </div>
      </nav>
    </header>
  );
};

Navbar.displayName = "Navbar";