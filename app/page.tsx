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
      <Testimonials />
      <CTA />
      {/* Map Section */}
      <section className="py-12 px-4 sm:px-6 lg:px-8 bg-background">
        <div className="container max-w-7xl mx-auto">
          <h2 className="text-3xl font-bold text-center mb-8">Our Location</h2>
          <div className="rounded-lg overflow-hidden shadow-lg">
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3660.502930579721!2d85.4261106544202!3d23.44231659735228!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x39f4e5e339fa45a9%3A0x389a8f5191a43ee0!2sDr%20Dibya%20Prabha%20(%20Neurovision)!5e0!3m2!1sen!2sin!4v1747646973353!5m2!1sen!2sin&t=m"
              width="100%"
              height="450"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="Neurovision Clinic Location"
            ></iframe>
          </div>
        </div>
      </section>
      {/* <SiteFooter /> */}
    </div>
  )
}

export default HomePage