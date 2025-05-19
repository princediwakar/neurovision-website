import MaxWidthWrapper from "@/components/shared/max-width-wrapper";
import { PageHeader } from "@/components/shared/page-header";
import Image from "next/image";
import CTA from "@/components/sections/cta";

export default function DoctorsPage() {
  return (
    <section className="bg-background ">
      {/* Hero Section */}
      <MaxWidthWrapper className="py-12 sm:py-16 space-y-24 lg:py-20">
      <PageHeader
          label="Our Specialists"
          title="Meet the Doctors"
          subtitle="Our specialists provide advanced care for brain, eye, spine, and nerve conditions, helping patients across Jharkhand, Bihar, West Bengal, and Chhattisgarh live healthier."
          />
        {/* Mission Section */}
        <div className="mt-12 grid gap-8 sm:grid-cols-2">
          <div className="space-y-6">
            <h2 className="text-3xl font-bold text-foreground">Our Mission</h2>
            <p className="text-muted-foreground leading-relaxed">
              At Neurovision Clinic, we are committed to providing world-class care for brain, eye, spine, and nerve conditions. Our mission is to improve the quality of life for our patients through advanced diagnostics, personalized treatment plans, and compassionate care.
            </p>
            <p className="text-muted-foreground leading-relaxed">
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
                src="/_static/illustrations/yuvraj.jpeg"
                alt="Dr. Yuvraj Lahre"
                fill
                className="object-cover"
              />
            </div>
            {/* Name and Details on the Right */}
            <div className="space-y-6">
              <h2 className="text-3xl font-bold text-foreground">Dr. Yuvraj Lahre</h2>
              <p className="text-muted-foreground">MBBS, MD Medicine, DM Neurology (AIIMS), Gold Medalist</p>

              {/* Education & Training Section */}
              <div className="space-y-4">
                <h4 className="text-xl font-semibold text-foreground">Education & Training</h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="p-4 bg-card rounded-lg border border-border">
                    <h5 className="font-medium text-foreground">MBBS</h5>
                    <p className="text-sm text-muted-foreground">GMC Nagpur</p>
                  </div>
                  <div className="p-4 bg-card rounded-lg border border-border">
                    <h5 className="font-medium text-foreground">MD in Medicine</h5>
                    <p className="text-sm text-muted-foreground">RIMS Ranchi</p>
                  </div>
                  <div className="p-4 bg-card rounded-lg border border-border">
                    <h5 className="font-medium text-foreground">DM in Neurology</h5>
                    <p className="text-sm text-muted-foreground">AIIMS, Bhubaneswar</p>
                  </div>
                  <div className="p-4 bg-card rounded-lg border border-border">
                    <h5 className="font-medium text-foreground">Gold Medalist</h5>
                    <p className="text-sm text-muted-foreground">Neurology during DM training</p>
                  </div>
                </div>
              </div>

              {/* Achievements Section */}
              <div className="space-y-4">
                <h4 className="text-xl font-semibold text-foreground">Achievements</h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="p-4 bg-card rounded-lg border border-border">
                    <h5 className="font-medium text-foreground">Research Publications</h5>
                    <p className="text-sm text-muted-foreground">Published over 20 research papers in national and international journals</p>
                  </div>
                  <div className="p-4 bg-card rounded-lg border border-border">
                    <h5 className="font-medium text-foreground">Conference Speaker</h5>
                    <p className="text-sm text-muted-foreground">Regular speaker at national neurology conferences</p>
                  </div>
                </div>
              </div>

              {/* Description */}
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

      {/* Education & Training Section */}
      <div className="space-y-4">
        <h4 className="text-xl font-semibold text-foreground">Education & Training</h4>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="p-4 bg-card rounded-lg border border-border">
            <h5 className="font-medium text-foreground">MBBS</h5>
            <p className="text-sm text-muted-foreground">MGM Jamshedpur</p>
          </div>
          <div className="p-4 bg-card rounded-lg border border-border">
            <h5 className="font-medium text-foreground">MD in Ophthalmology</h5>
            <p className="text-sm text-muted-foreground">RIMS Ranchi</p>
          </div>
          <div className="p-4 bg-card rounded-lg border border-border">
            <h5 className="font-medium text-foreground">Fellowship</h5>
            <p className="text-sm text-muted-foreground">LVP Eye Institute, Hyderabad</p>
          </div>
        </div>
      </div>

      {/* Specializations Section */}
      <div className="space-y-4">
        <h4 className="text-xl font-semibold text-foreground">Specializations</h4>
        <ul className="list-disc list-inside text-muted-foreground">
          <li>Diabetic Retinopathy</li>
          <li>Retinal Detachment</li>
          <li>Endophthalmitis</li>
          <li>Macular Hole</li>
          <li>ARMD (Age-Related Macular Degeneration)</li>
          <li>Ocular Oncology</li>
        </ul>
      </div>

      {/* Description */}
      <p className="text-muted-foreground leading-relaxed">
        Dr. Dibya Prabha is dedicated to providing cutting-edge eye care to the people of Ranchi and nearby regions. She is known for her compassionate approach and commitment to patient well-being.
      </p>
    </div>
  </div>
</div>

        {/* Call-to-Action Section */}
      </MaxWidthWrapper>
        <CTA />
    </section>
  );
}