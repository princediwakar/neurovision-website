"use client";

import Image from "next/image";
import { useEffect, useState } from "react";

interface HeroCarouselProps {
  images: string[];
  slideLabels: string[];
}

export default function HeroCarousel({ images, slideLabels }: HeroCarouselProps) {
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrent((prev) => (prev + 1) % images.length);
    }, 4500);
    return () => clearInterval(interval);
  }, [images.length]);

  return (
    <div className="relative">
      {images.map((src, index) => (
        <div
          key={index}
          className={
            index === current
              ? "relative opacity-100 transition-opacity duration-700"
              : "absolute inset-0 opacity-0 transition-opacity duration-700 pointer-events-none"
          }
        >
          <Image
            src={src}
            alt={`Neurovision Clinic ${index + 1}`}
            width={500}
            height={500}
            className="rounded-xl shadow-lg aspect-square object-cover"
            priority={index === 0}
            fetchPriority={index === 0 ? "high" : undefined}
            sizes="(max-width: 1023px) 100vw, 50vw"
          />
          <div className="absolute bottom-0 left-0 right-0 bg-black/50 text-white text-center py-2 rounded-b-xl">
            {slideLabels[index]}
          </div>
        </div>
      ))}
    </div>
  );
}
