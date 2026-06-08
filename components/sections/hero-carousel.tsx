"use client";

import Image from "next/image";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  type CarouselApi,
} from "@/components/ui/carousel";

interface HeroCarouselProps {
  images: string[];
  slideLabels: string[];
  onApiReady: (api: CarouselApi) => void;
}

export default function HeroCarousel({
  images,
  slideLabels,
  onApiReady,
}: HeroCarouselProps) {
  return (
    <Carousel
      setApi={onApiReady}
      opts={{ align: "start", loop: true }}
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
  );
}
