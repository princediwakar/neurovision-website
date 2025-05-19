"use client"; // Mark the component as a Client Component
import { useState } from "react";
import Image from "next/image";
import { PageHeader } from "@/components/shared/page-header";
import MaxWidthWrapper from "@/components/shared/max-width-wrapper";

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

export default function GalleryPage({ images }: GalleryPageProps) {
  const [visibleImages, setVisibleImages] = useState(6); // Initially show 6 images

  const loadMoreImages = () => {
    setVisibleImages((prev) => prev + 6); // Load 6 more images
  };

  return (
    <section className="bg-background">
      {/* Page Header and Gallery Content */}
      <MaxWidthWrapper className="py-12 sm:py-16 space-y-24 lg:py-20">
        <PageHeader
          label="Gallery"
          title="Explore Our Gallery"
          subtitle="Discover the latest events, patient interactions, and state-of-the-art facilities at Neurovision Clinic. From medical conferences to patient care, we're dedicated to providing world-class neurology and ophthalmology services in Ranchi."
        />

        {/* Gallery Content */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
          {images.slice(0, visibleImages).map((image, index) => (
            <div
              key={index}
              className="relative rounded-lg overflow-hidden shadow-lg hover:shadow-xl transition-shadow duration-300"
              style={{ width: "100%", height: "400px" }} // Fixed height and width
            >
              <Image
                src={image.src}
                alt={image.alt}
                width={600} // Fixed width
                height={400} // Fixed height
                className="w-full h-full object-cover"
                priority={index < 3} // Prioritize loading the first 3 images
              />
            </div>
          ))}
        </div>
        {visibleImages < images.length && (
          <div className="flex justify-center mt-12">
            <button
              onClick={loadMoreImages}
              className="px-6 py-3 bg-primary text-white rounded-full hover:bg-primary/90 transition-colors"
            >
              Load More Images
            </button>
          </div>
        )}
      </MaxWidthWrapper>
    </section>
  );
} 