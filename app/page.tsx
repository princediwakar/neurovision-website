import HeroSection from '@/components/sections/hero-section'
import Services from '@/components/sections/services'
import Doctors from '@/components/sections/doctors'
import Testimonials from '@/components/sections/testimonials'
import CTA from '@/components/sections/cta'
import Benefits from '@/components/sections/benefits'

const HomePage = () => {
  return (
    <div>
      <HeroSection />
      <Services />
      <Doctors />
      <Benefits />
      {/* <BentoGrid /> */}
      <Testimonials />
      <CTA />
      {/* <SiteFooter /> */}
    </div>
  )
}

export default HomePage