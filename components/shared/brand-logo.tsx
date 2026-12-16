import Image from "next/image";
import { cn } from "@/lib/utils";

interface BrandLogoProps {
  className?: string;
  alt?: string;
  variant?: "full" | "mark";
  eager?: boolean;
}

/**
 * Renders the official Neurovision Clinic logo with automatic light/dark mode support.
 */
export function BrandLogo({
  className,
  alt = "Neurovision Clinic — Brain, Eye, Retina, Spine & Nerve",
  variant = "full",
  eager = false,
}: BrandLogoProps) {
  const loading = eager ? "eager" : undefined;

  if (variant === "mark") {
    return (
      <Image
        src="/logo-mark.svg"
        alt={alt}
        width={128}
        height={128}
        loading={loading}
        unoptimized
        className={cn("shrink-0", className)}
      />
    );
  }

  return (
    <>
      <Image
        src="/logo.svg"
        alt={alt}
        width={908}
        height={198}
        loading={loading}
        unoptimized
        className={cn("dark:hidden shrink-0", className)}
      />
      <Image
        src="/logo-dark.svg"
        alt={alt}
        width={908}
        height={198}
        loading={loading}
        unoptimized
        className={cn("hidden dark:block shrink-0", className)}
      />
    </>
  );
}
