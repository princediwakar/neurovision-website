import HeroSection from '@/components/sections/hero-section'
import Services from '@/components/sections/services'
import Doctors from '@/components/sections/doctors'
import Testimonials from '@/components/sections/testimonials'
import CTA from '@/components/sections/cta'
import Benefits from '@/components/sections/benefits'
import FAQSection from '@/components/sections/faq'
import GalleryCarousel from '@/components/sections/GalleryCarousel'
import { getGalleryImages } from '@/utils/getGalleryImages'
import MapAddress from '@/components/sections/map-location'

const HomePage = async () => {
  const images = await getGalleryImages();
  return (
    <div>
      <HeroSection />
      <Services />
      <Doctors />
      <GalleryCarousel images={images}/>
      <Benefits />
      <Testimonials />
      <FAQSection />
      <MapAddress />
      <CTA />
      {/* <SiteFooter /> */}
    </div>
  )
}

export default HomePage