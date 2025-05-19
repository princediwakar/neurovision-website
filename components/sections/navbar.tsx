"use client";
import Link from "next/link";
import { usePathname } from "next/navigation"; // Import usePathname
import BookAppointmentBtn from "../BookAppointmentBtn";
import { useState } from "react";
import { Icons } from "../shared/icons";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import Image from "next/image";

export const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [isDepartmentsOpen, setIsDepartmentsOpen] = useState(false);
  const pathname = usePathname(); // Get the current path

  // Function to check if a link is active
  const isActive = (href: string) => pathname === href;

  // Function to check if any dropdown item is active
  const isDepartmentsActive = () => {
    const departmentRoutes = ["/neurology", "/ophthalmology"];
    return departmentRoutes.some((route) => pathname === route);
  };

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
                {/* Navigation Links (Mobile) */}
                <div className="w-full flex flex-col items-center">
                  <button
                    onClick={() => setIsDepartmentsOpen(!isDepartmentsOpen)}
                    className={`text-xl font-medium hover:text-primary transition-colors ${isDepartmentsActive() ? "text-primary" : ""}`}
                  >
                    Departments
                    <Icons.chevronDown className={`h-4 w-4 transition-transform ${isDepartmentsOpen ? "rotate-180" : ""}`} />
                  </button>
                  {isDepartmentsOpen && (
                    <div className="mt-2 space-y-2 w-full flex flex-col items-center">
                      <Link
                        href="/neurology"
                        className={`text-lg font-medium hover:text-primary transition-colors ${isActive("/neurology") ? "text-primary" : ""}`}
                        onClick={() => { setIsOpen(false); setIsDepartmentsOpen(false); }}
                      >
                        <div className="flex items-center gap-2">
                          <Icons.brain className="h-4 w-4" />
                          Neurology
                        </div>
                      </Link>
                      <Link
                        href="/ophthalmology"
                        className={`text-lg font-medium hover:text-primary transition-colors ${isActive("/ophthalmology") ? "text-primary" : ""}`}
                        onClick={() => { setIsOpen(false); setIsDepartmentsOpen(false); }}
                      >
                        <div className="flex items-center gap-2">
                          <Icons.eye className="h-4 w-4" />
                          Ophthalmology
                        </div>
                      </Link>
                    </div>
                  )}
                </div>
                <Link
                  href="/doctors"
                  className={`text-xl font-medium hover:text-primary transition-colors ${isActive("/doctors") ? "text-primary" : ""}`}
                  onClick={() => setIsOpen(false)}
                >
                  Doctors
                </Link>
                <Link
                  href="/resources"
                  className={`text-xl font-medium hover:text-primary transition-colors ${isActive("/resources") ? "text-primary" : ""}`}
                  onClick={() => setIsOpen(false)}
                >
                  Resources
                </Link>

                {/* Book Appointment Button (Mobile) */}
                <div className="mt-6">
                  <BookAppointmentBtn buttonText="Book Appointment" />
                </div>
              </div>
            </div>
          )}

          {/* Desktop Navigation Links and Book Appointment Button */}
          <div className="hidden lg:flex items-center gap-8">
            <nav className="flex items-center gap-8" role="navigation" aria-label="Main navigation">
              <DropdownMenu>
                <DropdownMenuTrigger
                  className={`text-sm font-medium hover:text-primary transition-colors flex items-center gap-1 cursor-pointer focus:none ${isDepartmentsActive() ? "text-primary" : ""}`}
                >
                  Departments
                  <Icons.chevronDown className="h-4 w-4" />
                </DropdownMenuTrigger>
                <DropdownMenuContent>
                  <DropdownMenuItem asChild>
                    <Link
                      href="/neurology"
                      className={`flex items-center gap-2 w-full cursor-pointer ${isActive("/neurology") ? "text-primary" : ""}`}
                      onClick={() => setIsDepartmentsOpen(false)}
                    >
                      <Icons.brain className="h-4 w-4" />
                      Neurology
                    </Link>
                  </DropdownMenuItem>
                  <DropdownMenuItem asChild>
                    <Link
                      href="/ophthalmology"
                      className={`flex items-center gap-2 w-full cursor-pointer ${isActive("/ophthalmology") ? "text-primary" : ""}`}
                      onClick={() => setIsDepartmentsOpen(false)}
                    >
                      <Icons.eye className="h-4 w-4" />
                      Ophthalmology
                    </Link>
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
              <Link
                href="/doctors"
                className={`text-sm font-medium hover:text-primary transition-colors ${isActive("/doctors") ? "text-primary" : ""}`}
              >
                Doctors
              </Link>
              <Link
                href="/resources"
                className={`text-sm font-medium hover:text-primary transition-colors ${isActive("/resources") ? "text-primary" : ""}`}
              >
                Resources
              </Link>
              {/* <Link
                href="/gallery"
                className={`text-sm font-medium hover:text-primary transition-colors ${isActive("/gallery") ? "text-primary" : ""}`}
              >
                Gallery
              </Link> */}
            </nav>
            <BookAppointmentBtn buttonText="Book Appointment" />
          </div>
        </div>
      </nav>
    </header>
  );
};

Navbar.displayName = "Navbar";