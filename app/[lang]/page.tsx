import HeroSection from '@/components/sections/hero-section'
import StatsBar from '@/components/sections/stats-bar'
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
import { getTranslations } from 'next-intl/server'
import Image from 'next/image'

const HomePage = async ({ params }: { params: Promise<{ lang: string }> }) => {
  const { lang } = await params;
  const images = await getGalleryImages();
  const featuredConditions = getFeaturedHomepageConditions(lang);
  const t = await getTranslations("homepage");

  return (
    <div>
      <HeroSection lang={lang} />
      <StatsBar lang={lang} />
      <Services lang={lang} />
      <Doctors lang={lang} />
      <section className="py-12 sm:py-16 lg:py-20">
        <MaxWidthWrapper>
          <HeaderSection
            label={t("conditionsLabel")}
            title={t("conditionsTitle")}
            subtitle={t("conditionsSubtitle")}
          />
          {/* Section visual */}
          <div className="mt-10 relative h-40 sm:h-48 lg:h-56 rounded-2xl overflow-hidden bg-secondary/50">
            <Image
              src="/_static/illustrations/care.jpg"
              alt=""
              fill
              className="object-cover opacity-60"
              sizes="(max-width: 768px) 100vw, (max-width: 1200px) 90vw, 1200px"
            />
          </div>
          <div className="mt-12 space-y-10">
            {[
              { dept: "neurology" as const, labelKey: "neuroHeading" },
              { dept: "ophthalmology" as const, labelKey: "eyeHeading" },
            ].map(({ dept, labelKey }) => {
              const group = featuredConditions.filter((c) => c.department === dept);
              return (
                <div key={dept}>
                  <h3 className="text-sm font-semibold text-muted-foreground uppercase tracking-wider mb-4">
                    {t(labelKey)}
                  </h3>
                  <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
                    {group.map((c) => (
                      <ConditionGlowCard key={c.slug} {...c} lang={lang} />
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        </MaxWidthWrapper>
      </section>
      <Benefits lang={lang} />
      <Testimonials lang={lang} />
      <GalleryCarousel images={images} lang={lang} />
      <FAQSection lang={lang} />
      <MapAddress lang={lang} />
      <CTA lang={lang} />
    </div>
  )
}

export default HomePage
