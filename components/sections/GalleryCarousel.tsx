"use client";
import { Carousel, CarouselContent, CarouselItem, CarouselApi, CarouselPrevious, CarouselNext } from "@/components/ui/carousel";
import Image from "next/image";
import { useEffect, useState } from "react";
import Link from "next/link";
import { Button } from "@/components/ui/button";

// Define the type for the image object
interface ImageType {
  src: string;
  alt: string;
  width: number;
  height: number;
  createdAt: Date;

}

// Define the props for the GalleryPage component
interface GalleryPageProps {
  images: ImageType[];
}

export default function GalleryCarousel({ images }: GalleryPageProps) {
  const [api, setApi] = useState<CarouselApi>();

  // Sort images by createdAt descending (latest first)
  const sortedImages = [...images].sort((a, b) => b.createdAt.getTime() - a.createdAt.getTime());

  useEffect(() => {
    if (!api) return;

    const interval = setInterval(() => {
      api.scrollNext();
    }, 4500); // Change slide every 4.5 seconds

    return () => clearInterval(interval);
  }, [api]);

  return (
    <section className="py-12 sm:py-16 lg:py-20 ">
      <div className="container max-w-5xl">
        <div className="text-center mb-12">
          <h2 className="text-5xl font-bold text-foreground">Gallery</h2>
          <p className="mt-4 text-lg text-muted-foreground">
            Explore the state-of-the-art facilities at Neurovision, designed to provide the best care for our patients.
          </p>
        </div>
        <Carousel
          setApi={setApi}
          opts={{
            align: "start",
            loop: true,
          }}
          className="w-full"
        >
          <CarouselContent>
            {sortedImages.map((image, index) => (
              <CarouselItem key={index} className="md:basis-1/2 lg:basis-1/3">
                <div className="relative h-[400px]">
                  <Image
                    src={image.src}
                    alt={image.alt}
                    width={800}
                    height={400}
                    className="rounded-xl shadow-lg object-cover w-full h-full"
                    priority
                  />

                </div>
              </CarouselItem>
            ))}
          </CarouselContent>
          <CarouselPrevious />
          <CarouselNext />
        </Carousel>
        <div className="flex justify-center mt-8">
          <Link href="/gallery">
            <Button variant="outline" className="text-lg px-8 py-6 rounded-4xl cursor-pointer">
              View All Images
            </Button>
          </Link>
        </div>
      </div>
    </section>
  );
} 