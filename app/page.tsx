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
import MaxWidthWrapper from '@/components/shared/max-width-wrapper'
import { HeaderSection } from '@/components/shared/header-section'
import { getFeaturedHomepageConditions } from '@/lib/seo-pages/featured-pages'
import ConditionGlowCard from '@/components/seo/condition-glow-card'

const HomePage = async () => {
  const images = await getGalleryImages();
  const featuredConditions = getFeaturedHomepageConditions();
  return (
    <div>
      <HeroSection />
      <Services />
      <Doctors />
      <section className="py-12 sm:py-16 lg:py-20">
        <MaxWidthWrapper>
          <HeaderSection
            label="We Can Help"
            title="Conditions We Treat"
            subtitle="From migraines to retinal disorders, our specialists provide expert care for a wide range of neurological and ophthalmological conditions."
          />
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5">
            {featuredConditions.map((c) => (
              <ConditionGlowCard key={c.slug} {...c} />
            ))}
          </div>
        </MaxWidthWrapper>
      </section>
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