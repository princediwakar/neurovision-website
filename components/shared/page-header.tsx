import Image from "next/image";

interface PageHeaderProps {
  label: string;
  title: string;
  subtitle: string;
}

// ... existing code ...
export const PageHeader = ({ label, title, subtitle }: PageHeaderProps) => {
  return (
    <div className="relative h-[250px] sm:h-[300px] flex items-center justify-center text-center rounded-2xl overflow-hidden"> {/* Reduced height */}
      {/* Background Image */}
      <Image
        src="/_static/illustrations/clinic.jpg"
        alt="Neurovision Clinic"
        fill
        className="object-cover"
      />

      {/* Gradient Overlay */}
      <div className="absolute inset-0 bg-gradient-to-b from-background/50 to-background/90" />

      {/* Content */}
      <div className="relative z-10 space-y-4 px-4">
        {/* Label */}
        <span className="inline-block bg-primary/10 text-primary px-4 py-2 rounded-full text-sm font-medium">
          {label}
        </span>

        {/* Title */}
        <h1 className="text-4xl sm:text-5xl font-bold text-foreground mt-4">
          {title}
        </h1>

        {/* Subtitle */}
        <p className="text-lg sm:text-xl text-muted-foreground max-w-2xl mx-auto">
          {subtitle}
        </p>
      </div>
    </div>
  );
};