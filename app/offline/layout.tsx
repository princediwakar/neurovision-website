import type { Metadata, Viewport } from "next";
import { ThemeProvider } from "@/components/theme-provider";
import { notoSans } from "@/app/fonts";
import { metadata as baseMetadata } from "@/app/metadata";

import "../globals.css";

export const metadata: Metadata = {
  title: "Offline | Neurovision Clinic",
  icons: baseMetadata.icons,
  manifest: baseMetadata.manifest,
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#ffffff" },
    { media: "(prefers-color-scheme: dark)", color: "#0a0a0a" },
  ],
};

export default function OfflineLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={notoSans.variable} suppressHydrationWarning>
      <body>
        <ThemeProvider
          attribute="class"
          defaultTheme="system"
          enableSystem
          disableTransitionOnChange
        >
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}
