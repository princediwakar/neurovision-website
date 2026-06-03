import { Metadata } from "next";
import MaxWidthWrapper from "@/components/shared/max-width-wrapper";
import { PageHeader } from "@/components/shared/page-header";
import { Icons } from "@/components/shared/icons";
import CTA from "@/components/sections/cta";

export const metadata: Metadata = {
  title: {
    absolute: "Ophthalmology Department - Neurovision Clinic",
  },
  description: "Explore our advanced ophthalmology services at Neurovision Clinic, offering expert care for eye conditions in Ranchi, Jharkhand.",
};

const services = [
  {
    title: "Ophthalmology Department",
    description: "The Ophthalmology Department at Neurovision Clinic is at the forefront of eye care, offering advanced diagnostics and personalized treatment plans for a wide range of conditions. Our team of experienced ophthalmologists, led by Dr. Dibya Prabha, specializes in managing complex disorders such as retinal diseases, cataracts, glaucoma, and ocular tumors. With a patient-centered approach, we aim to provide the highest standard of care, ensuring improved outcomes and enhanced quality of life for our patients. Serving Ranchi, Jharkhand, and beyond, we are committed to delivering excellence in ophthalmology. Our services include:",
    icon: "eye",
    services: [
      {
        name: "Retinal Injection",
        details: "Administering medications directly into the retina to treat conditions like macular degeneration and diabetic retinopathy.",
        benefits: [
          "Effective treatment for retinal diseases",
          "Minimally invasive procedure",
          "Quick recovery time",
        ],
        icon: "eye",
      },
      {
        name: "Retinal Laser",
        details: "Using laser technology to treat retinal conditions such as diabetic retinopathy and retinal tears.",
        benefits: [
          "Precise and targeted treatment",
          "Non-invasive procedure",
          "Prevents further vision loss",
        ],
        icon: "eye",
      },
      {
        name: "Complex Retinal Surgery",
        details: "Advanced surgical techniques to repair complex retinal conditions like retinal detachment and macular holes.",
        benefits: [
          "High success rates",
          "Restores vision in severe cases",
          "Minimally invasive options available",
        ],
        icon: "eye",
      },
      {
        name: "Cataract Surgery",
        details: "State-of-the-art cataract removal and lens replacement surgery to restore clear vision.",
        benefits: [
          "Quick and painless procedure",
          "Improved vision within days",
          "Customized intraocular lenses (IOLs)",
        ],
        icon: "eye",
      },
      {
        name: "Fundus Photograph",
        details: "High-resolution imaging of the retina to diagnose and monitor eye conditions.",
        benefits: [
          "Non-invasive and painless",
          "Detailed images for accurate diagnosis",
          "Quick results for timely treatment",
        ],
        icon: "eye",
      },
      {
        name: "OCT (Optical Coherence Tomography)",
        details: "Non-invasive imaging for detailed retina and optic nerve analysis.",
        benefits: [
          "High-resolution images",
          "Early detection of eye diseases",
          "Quick and painless procedure",
        ],
        icon: "eye",
      },
      {
        name: "OCTA (Optical Coherence Tomography Angiography)",
        details: "Advanced imaging to visualize blood flow in the retina and choroid.",
        benefits: [
          "Non-invasive and detailed",
          "Early detection of vascular eye diseases",
          "Quick and painless procedure",
        ],
        icon: "eye",
      },
      {
        name: "Retinal Detachment",
        details: "Specialized care for retinal detachment, including surgical repair.",
        benefits: [
          "High success rates",
          "Restores vision in severe cases",
          "Minimally invasive options available",
        ],
        icon: "eye",
      },
      {
        name: "Endophthalmitis",
        details: "Treatment for severe eye infections, including antibiotics and surgery.",
        benefits: [
          "Prevents vision loss",
          "Customized treatment plans",
          "Quick and effective care",
        ],
        icon: "eye",
      },
      {
        name: "Macular Hole",
        details: "Surgical repair of macular holes to restore central vision.",
        benefits: [
          "High success rates",
          "Restores central vision",
          "Minimally invasive options available",
        ],
        icon: "eye",
      },
      {
        name: "ARMD (Age-Related Macular Degeneration)",
        details: "Comprehensive care for ARMD, including medications and laser therapy.",
        benefits: [
          "Slows disease progression",
          "Preserves vision",
          "Personalized treatment plans",
        ],
        icon: "eye",
      },
      {
        name: "Ocular Oncology",
        details: "Specialized care for eye tumors, including diagnosis and treatment.",
        benefits: [
          "Accurate diagnosis",
          "Customized treatment plans",
          "Preserves vision and eye health",
        ],
        icon: "eye",
      },
    ],
  },
  {
    title: "Diagnostic Services",
    description: "We offer a range of diagnostic services to accurately identify and monitor ophthalmological conditions. Our advanced technology ensures precise and timely diagnoses.",
    icon: "search",
    services: [
      {
        name: "Optical Coherence Tomography (OCT)",
        details: "Non-invasive imaging for detailed retina and optic nerve analysis.",
        benefits: [
          "High-resolution images",
          "Early detection of eye diseases",
          "Quick and painless procedure",
        ],
        icon: "eye",
      },
      {
        name: "Visual Field Testing",
        details: "Assessing peripheral vision to detect glaucoma and other eye conditions.",
        benefits: [
          "Early detection of vision loss",
          "Customized treatment plans",
          "Non-invasive and quick",
        ],
        icon: "eye",
      },
    ],
  },
];

export default function OphthalmologyPage() {
  return (
    <section className="">
      <MaxWidthWrapper className="py-12 sm:py-16 space-y-24 lg:py-20">
      <PageHeader
          label="Ophthalmology Services"
          title="Expert Care for Eye Conditions"
          subtitle="At Neurovision Clinic, we provide advanced ophthalmology services to diagnose and treat a wide range of eye disorders, serving patients from Ranchi, Jharkhand, and beyond."
        />
        <div className="mt-12 space-y-12">
          {services.map((service, index) => {
            const Icon = Icons[service.icon as keyof typeof Icons];
            return (
              <div key={index} className="relative">
                <div className="absolute left-5 top-0 h-full w-0.5 bg-border" aria-hidden="true"></div>
                <div className="relative pl-16">
                  <div className="absolute left-0 top-0 flex h-10 w-10 items-center justify-center rounded-full bg-primary/10">
                    <Icon className="h-6 w-6 text-primary" />
                  </div>
                  <h2 className="text-2xl font-bold text-foreground">{service.title}</h2>
                  <p className="mt-2 text-muted-foreground">{service.description}</p>
                  <div className="mt-6 space-y-4">
                    {service.services.map((subService, subIndex) => {
                      const SubIcon = Icons[subService.icon as keyof typeof Icons] || Icons.arrowRight;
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
      </MaxWidthWrapper>
        <CTA />
    </section>
  );
}