import BookAppointmentBtn from "@/components/BookAppointmentBtn";
import { BrandLogo } from "@/components/shared/brand-logo";
import { ThemeProvider } from "@/components/theme-provider";
import { notoSans } from "@/app/fonts";
import "./globals.css";

export default function NotFound() {
  return (
    <html lang="en" className={notoSans.variable} suppressHydrationWarning>
      <body>
        <ThemeProvider
          attribute="class"
          defaultTheme="system"
          enableSystem
          disableTransitionOnChange
        >
          <div className="flex flex-col items-center justify-center p-4 min-h-screen">
            <div className="max-w-md w-full space-y-6">
              <div className="text-center space-y-3">
                <h1 className="text-6xl font-bold text-primary">404</h1>
                <h2 className="text-2xl font-semibold text-foreground">Page Not Found</h2>
                <p className="text-muted-foreground">
                  Oops! The page you&apos;re looking for doesn&apos;t exist. Let&apos;s get you back on track.
                </p>
              </div>

              <div className="flex justify-center">
                <BrandLogo eager className="w-60 sm:w-72 h-auto" />
              </div>

              <div className="flex flex-col gap-3 sm:flex-row sm:justify-center">
                <BookAppointmentBtn buttonText="Book a visit today" />
              </div>
            </div>
          </div>
        </ThemeProvider>
      </body>
    </html>
  );
}
