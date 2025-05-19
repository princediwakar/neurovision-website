import { ThemeProvider } from "@/components/theme-provider";
import { Metadata } from "next";

import "./globals.css";
import { Navbar } from "@/components/sections/navbar";
import SiteFooter from "@/components/sections/site-footer";

export const metadata: Metadata = {
  title: {
    default: "Neurovision Clinic | Neurology & Ophthalmology Experts in Ranchi",
    template: "%s - Neurovision Clinic", // Appends clinic name to page titles
  },
  description:
    "Neurovision Clinic offers world-class neurology and ophthalmology care in Ranchi, Jharkhand. Book your appointment today for expert brain, spine, and eye care.",
  icons: {
    icon: "/favicon.ico", // Update with clinic-specific favicon if available
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body>
        <ThemeProvider
          attribute="class"
          defaultTheme="system"
          enableSystem
          disableTransitionOnChange
        >
          <Navbar />
          <div className="max-w-5xl mx-auto pt-16 px-6 md:px-12 xl:px-6">
            {children}
          </div>
          <SiteFooter />
        </ThemeProvider>
      </body>
    </html>
  );
}