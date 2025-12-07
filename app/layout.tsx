import { ThemeProvider } from "@/components/theme-provider";
import { Metadata } from "next";
import Script from "next/script";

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

const GTM_ID = process.env.NEXT_PUBLIC_GTM_ID || "GTM-T6K2PGHS";

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        {/* Google Tag Manager Script */}
        <Script
          id="gtm-script"
          strategy="afterInteractive"
          dangerouslySetInnerHTML={{
            __html: `
              (function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':
              new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],
              j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src=
              'https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);
              })(window,document,'script','dataLayer','${GTM_ID}');
            `,
          }}
        />
      </head>
      <body>
        {/* Google Tag Manager (noscript) */}
        <noscript>
          <iframe
            src={`https://www.googletagmanager.com/ns.html?id=${GTM_ID}`}
            height="0"
            width="0"
            style={{ display: "none", visibility: "hidden" }}
          />
        </noscript>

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