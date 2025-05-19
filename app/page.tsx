import HeroSection from '@/components/sections/hero-section'
import Services from '@/components/sections/services'
import Doctors from '@/components/sections/doctors'
import Testimonials from '@/components/sections/testimonials'
import CTA from '@/components/sections/cta'
import Benefits from '@/components/sections/benefits'
import FAQSection from '@/components/sections/faq'
import ClinicMap from '@/components/sections/clinic-map'

const HomePage = () => {
  return (
    <div>
      <HeroSection />
      <Services />
      <Doctors />
      <Benefits />
      <Testimonials />
      <FAQSection />
      <ClinicMap />
      <CTA />
      {/* <SiteFooter /> */}
    </div>
  )
}

export default HomePage