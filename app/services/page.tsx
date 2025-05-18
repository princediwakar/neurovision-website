import { Metadata } from "next";
import MaxWidthWrapper from "@/components/shared/max-width-wrapper";
import { HeaderSection } from "@/components/shared/page-header";
import { Icons } from "@/components/shared/icons";
import CTA from "@/components/sections/cta";

export const metadata: Metadata = {
  title: "Our Services - Neurovision Clinic",
  description: "Explore the comprehensive neurology and ophthalmology services offered by Neurovision Clinic in Ranchi, Jharkhand.",
};

const services = [
  {
    title: "Neurology Services",
    description: "Our neurology services are designed to diagnose and treat a wide range of brain, spine, and nerve conditions. We use advanced diagnostic tools and personalized treatment plans to ensure the best outcomes for our patients.",
    icon: "brain",
    services: [
      {
        name: "Migraine Management",
        details: "Effective treatment plans for chronic migraines, including medication and lifestyle modifications.",
        benefits: [
          "Reduced frequency and severity of migraines",
          "Personalized treatment plans",
          "Improved quality of life",
        ],
        icon: "activity", // Valid icon key
      },
      {
        name: "Epilepsy Care",
        details: "Comprehensive care for epilepsy, including diagnosis, medication management, and surgical options.",
        benefits: [
          "Accurate diagnosis with EEG and imaging",
          "Customized medication plans",
          "Surgical options for refractory cases",
        ],
        icon: "alertCircle", // Valid icon key
      },
      {
        name: "Stroke Rehabilitation",
        details: "Specialized rehabilitation programs to help patients recover from strokes and regain independence.",
        benefits: [
          "Physical and occupational therapy",
          "Speech and language therapy",
          "Support for emotional and mental health",
        ],
        icon: "heart", // Valid icon key
      },
      {
        name: "Parkinson’s Disease Treatment",
        details: "Advanced treatments and therapies to manage Parkinson’s disease and improve quality of life.",
        benefits: [
          "Medication management",
          "Deep brain stimulation (DBS)",
          "Physical and speech therapy",
        ],
        icon: "user", // Valid icon key
      },
    ],
  },
  {
    title: "Ophthalmology Services",
    description: "Our ophthalmology services focus on providing advanced eye care, from routine eye exams to complex retinal surgeries. We are committed to preserving and improving your vision.",
    icon: "eye",
    services: [
      {
        name: "Cataract Surgery",
        details: "State-of-the-art cataract removal and lens replacement surgery to restore clear vision.",
        benefits: [
          "Quick and painless procedure",
          "Improved vision within days",
          "Customized intraocular lenses (IOLs)",
        ],
        icon: "eye", // Valid icon key
      },
      {
        name: "Glaucoma Management",
        details: "Early detection and treatment of glaucoma to prevent vision loss.",
        benefits: [
          "Regular eye pressure monitoring",
          "Laser and surgical treatments",
          "Personalized care plans",
        ],
        icon: "eye", // Valid icon key
      },
      {
        name: "Diabetic Retinopathy Care",
        details: "Specialized care for diabetic retinopathy, including laser treatment and surgery.",
        benefits: [
          "Early detection through retinal imaging",
          "Laser treatment to prevent progression",
          "Surgical options for advanced cases",
        ],
        icon: "eye", // Valid icon key
      },
      {
        name: "Retinal Detachment Surgery",
        details: "Advanced surgical techniques to repair retinal detachments and restore vision.",
        benefits: [
          "High success rates",
          "Minimally invasive procedures",
          "Quick recovery time",
        ],
        icon: "eye", // Valid icon key
      },
    ],
  },
  {
    title: "Diagnostic Services",
    description: "We offer a range of diagnostic services to accurately identify and monitor neurological and ophthalmological conditions. Our advanced technology ensures precise and timely diagnoses.",
    icon: "search",
    services: [
      {
        name: "MRI and CT Scans",
        details: "High-resolution imaging for detailed brain and spine analysis.",
        benefits: [
          "Non-invasive and painless",
          "Detailed images for accurate diagnosis",
          "Quick results for timely treatment",
        ],
        icon: "scan", // Valid icon key
      },
      {
        name: "Electroencephalogram (EEG)",
        details: "Monitoring brain activity to diagnose epilepsy and other neurological disorders.",
        benefits: [
          "Non-invasive and safe",
          "Accurate diagnosis of seizure disorders",
          "Customized treatment plans",
        ],
        icon: "activity", // Valid icon key
      },
      {
        name: "Optical Coherence Tomography (OCT)",
        details: "Non-invasive imaging for detailed retina and optic nerve analysis.",
        benefits: [
          "High-resolution images",
          "Early detection of eye diseases",
          "Quick and painless procedure",
        ],
        icon: "eye", // Valid icon key
      },
      {
        name: "Visual Field Testing",
        details: "Assessing peripheral vision to detect glaucoma and other eye conditions.",
        benefits: [
          "Early detection of vision loss",
          "Customized treatment plans",
          "Non-invasive and quick",
        ],
        icon: "eye", // Valid icon key
      },
    ],
  },
];

export default function ServicesPage() {
  return (
    <section className="bg-background py-12 sm:py-16 lg:py-20">
      <MaxWidthWrapper>
        {/* Heading Section */}
        <HeaderSection
          label="Our Services"
          title="Comprehensive Neurology and Ophthalmology Care"
          subtitle="At Neurovision Clinic, we provide advanced care for brain, eye, spine, and nerve conditions, serving patients from Ranchi, Jharkhand, Bihar, West Bengal, and Chhattisgarh."
        />

        {/* Timeline Layout for Services */}
        <div className="mt-12 space-y-12">
          {services.map((service, index) => {
            const Icon = Icons[service.icon as keyof typeof Icons];
            return (
              <div key={index} className="relative">
                {/* Timeline Line */}
                <div className="absolute left-5 top-0 h-full w-0.5 bg-border" aria-hidden="true"></div>

                {/* Service Card */}
                <div className="relative pl-16">
                  {/* Icon */}
                  <div className="absolute left-0 top-0 flex h-10 w-10 items-center justify-center rounded-full bg-primary/10">
                    <Icon className="h-6 w-6 text-primary" />
                  </div>

                  {/* Title and Description */}
                  <h2 className="text-2xl font-bold text-foreground">{service.title}</h2>
                  <p className="mt-2 text-muted-foreground">{service.description}</p>

                  {/* Sub-Services */}
                  <div className="mt-6 space-y-4">
                    {service.services.map((subService, subIndex) => {
                      const SubIcon = Icons[subService.icon as keyof typeof Icons] || Icons.arrowRight; // Fallback to a default icon
                      return (
                        <div
                          key={subIndex}
                          className="p-6 bg-card rounded-lg shadow-sm hover:shadow-md transition-shadow border border-border hover:border-primary/50"
                        >
                          <div className="flex items-center gap-4">
                            <div className="p-2 bg-primary/10 rounded-lg">
                              <SubIcon className="h-5 w-5 text-primary" />
                            </div>
                            <h3 className="text-xl font-semibold text-foreground">{subService.name}</h3>
                          </div>
                          <p className="mt-2 text-muted-foreground">{subService.details}</p>
                          <div className="mt-4 space-y-2">
                            <h4 className="text-lg font-semibold text-foreground">Key Benefits:</h4>
                            <ul className="list-disc list-inside text-muted-foreground">
                              {subService.benefits.map((benefit, benefitIndex) => (
                                <li key={benefitIndex}>{benefit}</li>
                              ))}
                            </ul>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
        <CTA />
      </MaxWidthWrapper>
    </section>
  );
}