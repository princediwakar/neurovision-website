import { Metadata } from "next";
import MaxWidthWrapper from "@/components/shared/max-width-wrapper";
import { PageHeader } from "@/components/shared/page-header";
import { Icons } from "@/components/shared/icons";
import CTA from "@/components/sections/cta";

export const metadata: Metadata = {
  title: {
    absolute: "Neurology Department - Neurovision Clinic",
  },
  description: "Explore our advanced neurology services at Neurovision Clinic, offering expert care for brain, spine, and nerve conditions in Ranchi, Jharkhand.",
};

const services = [
  {
    title: "Neurology",
    description: "The Neurology Department at Neurovision Clinic is dedicated to providing comprehensive care for a wide range of neurological conditions. Our team of highly skilled neurologists and specialists, led by Dr. Yuvraj Lahre, utilize state-of-the-art diagnostic tools and cutting-edge treatments to address disorders of the brain, spine, and nervous system. From managing chronic conditions like migraines and epilepsy to offering advanced rehabilitation for stroke patients, we are committed to improving the quality of life for our patients. Located in Ranchi, Jharkhand, we serve as a leading center for neurology care in the region. Our services include:",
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
        icon: "activity",
      },
      {
        name: "Epilepsy Care",
        details: "Comprehensive care for epilepsy, including diagnosis, medication management, and surgical options.",
        benefits: [
          "Accurate diagnosis with EEG and imaging",
          "Customized medication plans",
          "Surgical options for refractory cases",
        ],
        icon: "alertCircle",
      },
      {
        name: "Stroke Rehabilitation",
        details: "Specialized rehabilitation programs to help patients recover from strokes and regain independence.",
        benefits: [
          "Physical and occupational therapy",
          "Speech and language therapy",
          "Support for emotional and mental health",
        ],
        icon: "heart",
      },
      {
        name: "Parkinson’s Disease Treatment",
        details: "Advanced treatments and therapies to manage Parkinson’s disease and improve quality of life.",
        benefits: [
          "Medication management",
          "Deep brain stimulation (DBS)",
          "Physical and speech therapy",
        ],
        icon: "user",
      },
    ],
  },
  {
    title: "Diagnostic Services",
    description: "We offer a range of diagnostic services to accurately identify and monitor neurological conditions. Our advanced technology ensures precise and timely diagnoses.",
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
        icon: "scan",
      },
      {
        name: "Electroencephalogram (EEG)",
        details: "Monitoring brain activity to diagnose epilepsy and other neurological disorders.",
        benefits: [
          "Non-invasive and safe",
          "Accurate diagnosis of seizure disorders",
          "Customized treatment plans",
        ],
        icon: "activity",
      },
    ],
  },
];

export default function NeurologyPage() {
  return (
    <section className="">
      <MaxWidthWrapper className="py-12 sm:py-16 space-y-24 lg:py-20">
      <PageHeader
          label="Neurology Services"
          title="Expert Care for Brain, Spine, and Nerve Conditions"
          subtitle="At Neurovision Clinic, we provide advanced neurology services to diagnose and treat a wide range of neurological disorders, serving patients from Ranchi, Jharkhand, and beyond."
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