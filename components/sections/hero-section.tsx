"use client"
import Image from "next/image";
import BookAppointmentBtn from "../BookAppointmentBtn";
import { Carousel, CarouselContent, CarouselItem, CarouselApi } from "@/components/ui/carousel";
import { useEffect, useState } from "react";
import { useTranslations } from "next-intl";

export default function HeroLanding({ lang }: { lang?: string }) {
  const t = useTranslations("sections.hero");
  const images = [
    "/_static/illustrations/hero1.jpg",
    "/_static/illustrations/hero2.jpg",
    "/_static/illustrations/hero3.jpg",
  ];

  const [api, setApi] = useState<CarouselApi>();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    const raf = requestAnimationFrame(() => {
      setMounted(true);
    });
    return () => cancelAnimationFrame(raf);
  }, []);

  useEffect(() => {
    if (!api) return;
    const interval = setInterval(() => {
      api.scrollNext();
    }, 4500);
    return () => clearInterval(interval);
  }, [api]);

  const heading = t.rich("heading", {
    highlight: (chunks) => <span className="text-primary">{chunks}</span>
  });

  const slideLabels = [t("slideLabels.0"), t("slideLabels.1"), t("slideLabels.2")];

  return (
    <section className="relative py-12 sm:py-16 lg:py-20">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 grid grid-cols-2 -space-x-52 opacity-40 dark:opacity-20"
      >
        <div className="blur-[106px] h-56 bg-gradient-to-br from-blue-500 to-green-400 dark:from-blue-800"></div>
        <div className="blur-[106px] h-32 bg-gradient-to-r from-yellow-400 to-orange-500 dark:to-yellow-600"></div>
      </div>
      <div className="mx-auto w-full max-w-5xl flex flex-col items-center gap-6 lg:flex-row lg:gap-8 lg:items-center px-4 sm:px-6 lg:px-8">
        <div className="space-y-8 lg:w-1/2">
          <h1 className="text-3xl font-extrabold tracking-tight text-foreground sm:text-4xl md:text-5xl lg:text-6xl break-words">
            {heading}
          </h1>
          <p className="max-w-lg text-base text-muted-foreground sm:text-lg">
            {t("description")}
          </p>
          <p className="max-w-lg text-sm text-foreground sm:text-base">
            {t("trustBadge")}
          </p>
          <div className="flex flex-col gap-3 sm:flex-row sm:gap-4">
            <BookAppointmentBtn buttonText={t("bookButton")}/>
          </div>
        </div>
        <div className="w-full max-w-md lg:w-1/2 lg:max-w-none">
          {mounted ? (
            <Carousel
              setApi={setApi}
              opts={{
                align: "start",
                loop: true,
              }}
              className="w-full"
            >
              <CarouselContent>
                {images.map((src, index) => (
                  <CarouselItem key={index}>
                    <div className="relative">
                      <Image
                        src={src}
                        alt={`Neurovision Clinic ${index + 1}`}
                        width={500}
                        height={500}
                        className="rounded-xl shadow-lg aspect-square object-cover"
                        priority={index === 0}
                        sizes="(max-width: 1023px) 100vw, 50vw"
                      />
                      <div className="absolute bottom-0 left-0 right-0 bg-black/50 text-white text-center py-2 rounded-b-xl">
                        {slideLabels[index]}
                      </div>
                    </div>
                  </CarouselItem>
                ))}
              </CarouselContent>
            </Carousel>
          ) : (
            <div className="relative">
              <Image
                src={images[0]}
                alt="Neurovision Clinic 1"
                width={500}
                height={500}
                className="rounded-xl shadow-lg aspect-square object-cover"
                priority
                sizes="(max-width: 1023px) 100vw, 50vw"
              />
              <div className="absolute bottom-0 left-0 right-0 bg-black/50 text-white text-center py-2 rounded-b-xl">
                {slideLabels[0]}
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
