import Link from "next/link";
import BookAppointmentBtn from "../BookAppointmentBtn";

export const Navbar = () => {
  return (
    <div className="h-16 fixed top-0 left-0 right-0 z-50 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <header className="flex justify-between items-center max-w-5xl p-4 mx-auto">
        <nav className="flex items-center space-x-8">
          {/* Logo */}
          <Link href="/" className="flex gap-2 hover:opacity-80 transition-opacity">
            <h1 className="text-3xl font-bold">Neurovision</h1>
          </Link>
          {/* Navigation Links */}
          {/* <Link href="/" className="hover:opacity-80 transition-opacity">
            Home
          </Link>
          <Link href="/about" className="hover:opacity-80 transition-opacity">
            About
          </Link>
          <Link href="/services" className="hover:opacity-80 transition-opacity">
            Services
          </Link>
          <Link href="/contact" className="hover:opacity-80 transition-opacity">
            Contact
          </Link> */}
        </nav>
        <div className="flex items-center space-x-4">
          
          <BookAppointmentBtn buttonText="Consult with Us"/>
        </div>
      </header>
    </div>
  );
};

Navbar.displayName = "Navbar";