import MaxWidthWrapper from "@/components/shared/max-width-wrapper";
import { HeaderSection } from "@/components/shared/page-header";
import Image from "next/image";
import CTA from "@/components/sections/cta";

export default function AboutPage() {
  return (
    <section className="bg-background">
      {/* Hero Section */}
      <MaxWidthWrapper className="py-12 sm:py-16 lg:py-20">
        <HeaderSection
          label="About Us"
          title="Welcome to Neurovision Clinic"
          subtitle="Your trusted partner in neurology and ophthalmology care in Ranchi, Jharkhand."
        />

        {/* Mission Section */}
        <div className="mt-12 grid gap-8 sm:grid-cols-2">
          <div className="space-y-6">
            <h2 className="text-3xl font-bold text-foreground">Our Mission</h2>
            <p className="text-muted-foreground leading-relaxed">
              At Neurovision Clinic, we are committed to providing world-class care for brain, eye, spine, and nerve conditions. Our mission is to improve the quality of life for our patients through advanced diagnostics, personalized treatment plans, and compassionate care.
            </p>
            <p className="text极muted-foreground leading-relaxed">
              We serve patients from Ranchi, Jharkhand, Bihar, West Bengal, and Chhattisgarh, ensuring accessible and inclusive healthcare for all.
            </p>
          </div>
          <div className="relative h-64 sm:h-96 rounded-lg overflow-hidden">
            <Image
              src="/_static/illustrations/care.jpg"
              alt="Neurovision Clinic Exterior"
              fill
              className="object-cover"
            />
          </div>
        </div>

        {/* Dr. Yuvraj Lahre Section */}
        <div className="mt-16">
          <div className="grid gap-8 sm:grid-cols-2">
            {/* Image on the Left */}
            <div className="relative h-full rounded-lg overflow-hidden">
              <Image
                src="/_static/illustrations/yuvraj.png"
                alt="Dr. Yuvraj Lahre"
                fill
                className="object-cover"
              />
            </div>
            {/* Name and Details on the Right */}
            <div className="space-y-6">
              <h2 className="text-3xl font-bold text-foreground">Dr. Yuvraj Lahre</h2>
              <p className="text-muted-foreground">MBBS, MD Medicine, DM Neurology (AIIMS), Gold Medalist</p>
              <div className="space-y-4">
                <h4 className="text-xl font-semibold text-foreground">Education & Training</h4>
                <ul className="list-disc list-inside text-muted-foreground">
                  <li>MBBS from Rajendra Institute of Medical Sciences, Ranchi</li>
                  <li>MD in Medicine from All India Institute of Medical Sciences (AIIMS), New Delhi</li>
                  <li>DM in Neurology from A极IIMS, New Delhi</li>
                  <li>Gold Medalist in Neurology during DM training</li>
                </ul>
              </div>
              <div className="space-y-4">
                <h4 className="text-xl font-semibold text-foreground">Achievements</h4>
                <ul className="list-disc list-inside text-muted-foreground">
                  <li>Published over 20 research papers in national and international journals</li>
                  <li>Regular speaker at national neurology conferences</li>
                </ul>
              </div>
              <p className="text-muted-foreground leading-relaxed">
                Dr. Yuvraj Lahre is passionate about bringing advanced neurology care to Ranchi and surrounding areas. He believes in treating each patient with empathy and understanding, ensuring they receive the best possible care.
              </p>
            </div>
          </div>
        </div>

        {/* Dr. Dibya Prabha Section */}
        <div className="mt-16">
          <div className="grid gap-8 sm:grid-cols-2">
            {/* Image on the Left */}
            <div className="relative h-full rounded-lg overflow-hidden">
              <Image
                src="/_static/illustrations/dibya.png"
                alt="Dr. Dibya Prabha"
                fill
                className="object-cover"
              />
            </div>
            {/* Name and Details on the Right */}
            <div className="space-y-6">
              <h2 className="text-3xl font-bold text-foreground">Dr. Dibya Prabha</h2>
              <p className="text-muted-foreground">MBBS, MS Ophthalmology, FICO, Fellow - Retina & Vitreous</p>
              <div className="space-y-4">
                <h4 className="text-xl font-semibold text-foreground">Education & Training</h4>
                <ul className="list-disc list-inside text-muted-foreground">
                  <li>MBBS from MGM Medical College, Jamshedpur</li>
                  <li>MS in Ophthalmology from LVP Eye Institute, Hyderabad</li>
                  <li>Fellowship in Retina & Vitreous from LVP Eye Institute, Hyderabad</li>
                  <li>FICO (Fellow of the International Council of Ophthalmology)</li>
                </ul>
              </div>
              <div className="space-y-4">
                <h4 className="text-xl font-semibold text-foreground">Achievements</h4>
                <ul className="list-disc list-inside text-muted-foreground">
                  <li>Performed over 1,000 retinal surgeries with a 95% success rate</li>
                  <li>Published research on advanced retinal treatments in international journals</li>
                </ul>
              </div>
              <p className="text-muted-foreground leading-relaxed">
                Dr. Dibya Prabha is dedicated to providing cutting-edge eye care to the people of Ranchi and nearby regions. She is known for her compassionate approach and commitment to patient well-being.
              </p>
            </div>
          </div>
        </div>

        {/* Call-to-Action Section */}
        <CTA />
      </MaxWidthWrapper>
    </section>
  );
}