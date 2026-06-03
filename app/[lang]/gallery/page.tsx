import { getGalleryImages } from "@/utils/getGalleryImages";
import GalleryPage from "./Gallery";

export default async function Page({ params }: { params: Promise<{ lang: string }> }) {
  const images = await getGalleryImages();
  return <GalleryPage images={images} />;
}