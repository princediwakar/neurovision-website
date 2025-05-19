import { getGalleryImages } from "@/utils/getGalleryImages";
import GalleryPage from "./Gallery";

export default async function Page() {
  const images = await getGalleryImages();
  return <GalleryPage images={images} />;
}