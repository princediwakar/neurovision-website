import Image from "next/image";

interface PageHeaderProps {
  label: string;
  title: string;
  subtitle: string;
}

// ... existing code ...
export const PageHeader = ({ label, title, subtitle }: PageHeaderProps) => {
  return (
    <div className="relative h-[250px] sm:h-[300px] flex items-center justify-center text-center rounded-2xl overflow-hidden">
      {/* Background Image */}
      <Image
        src="/_static/illustrations/clinic.jpg"
        alt="Neurovision Clinic"
        fill
        sizes="100vw"
        className="object-cover"
        priority
      />

      {/* Gradient Overlay */}
      <div className="absolute inset-0 bg-gradient-to-b from-background/50 to-background/90" />

      {/* Content */}
      <div className="relative z-10 space-y-2 px-4"> {/* Reduced space-y for tighter spacing */}
        {/* Label */}
        <span className="inline-block bg-primary text-primary-foreground px-3 py-1 rounded-full text-xs sm:text-sm font-medium"> {/* Adjusted padding and font size */}
          {label}
        </span>

        {/* Title */}
        <h1 className="text-2xl sm:text-4xl font-bold text-foreground mt-2"> {/* Reduced font size for mobile */}
          {title}
        </h1>

        {/* Subtitle */}
        <p className="text-sm sm:text-lg text-muted-foreground max-w-2xl mx-auto"> {/* Reduced font size for mobile */}
          {subtitle}
        </p>
      </div>
    </div>
  );
};