"use client"
import Image from "next/image";
import BookAppointmentBtn from "../BookAppointmentBtn";
import { Carousel, CarouselContent, CarouselItem, CarouselApi } from "@/components/ui/carousel";
import { useEffect, useState } from "react";

export default function HeroLanding() {
  const images = [
    "/_static/illustrations/hero1.jpg",
    "/_static/illustrations/hero2.jpg",
    "/_static/illustrations/hero3.jpg",
  ];

  const [api, setApi] = useState<CarouselApi>(); // Use CarouselApi type instead of any

  useEffect(() => {
    if (!api) return;

    const interval = setInterval(() => {
      api.scrollNext();
    }, 4500); // Change slide every 4.5 seconds

    return () => clearInterval(interval);
  }, [api]);

  return (
    <section className="relative py-12 sm:py-16 lg:py-20">
      <div
				aria-hidden="true"
				className="pointer-events-none absolute inset-0 grid grid-cols-2 -space-x-52 opacity-40 dark:opacity-20"
			>
				<div className="blur-[106px] h-56 bg-gradient-to-br from-blue-500 to-green-400 dark:from-blue-800"></div>
				<div className="blur-[106px] h-32 bg-gradient-to-r from-yellow-400 to-orange-500 dark:to-yellow-600"></div>
			</div>
      <div className="container flex max-w-5xl flex-col items-center gap-6 lg:flex-row lg:gap-8 lg:items-center">
        <div className="space-y-8 lg:w-1/2">
          <h1 className="text-3xl font-extrabold tracking-tight text-foreground sm:text-4xl md:text-5xl lg:text-6xl">
            Expert Care for <span className="text-primary">Brain, Eyes & Spine</span> in Ranchi
          </h1>
          <p className="max-w-lg text-base text-muted-foreground sm:text-lg">
            Neurovision’s trusted specialists deliver world-class neurology and ophthalmology care in <strong>Ranchi, Jharkhand</strong>, serving patients from Jharkhand, Bihar, West Bengal, and Chhattisgarh. Book instantly on WhatsApp.
          </p>
          <p className="max-w-lg text-sm text-foreground sm:text-base">
            Trusted Across the Region | Board-Certified Specialists
          </p>
          <div className="flex flex-col gap-3 sm:flex-row sm:gap-4">
            <BookAppointmentBtn buttonText="Book Appointment"/>
          </div>
        </div>
        <div className="w-full max-w-md lg:w-1/2 lg:max-w-none">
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
                      priority
                    />
                    <div className="absolute bottom-0 left-0 right-0 bg-black/50 text-white text-center py-2 rounded-b-xl">
                      {index === 0 && "Brain"}
                      {index === 1 && "Eye"}
                      {index === 2 && "Spine"}
                    </div>
                  </div>
                </CarouselItem>
              ))}
            </CarouselContent>
            {/* <CarouselPrevious />
            <CarouselNext /> */}
          </Carousel>
        </div>
      </div>
    </section>
  );
}