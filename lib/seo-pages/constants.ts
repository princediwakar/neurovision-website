export const CLINIC = {
  name: "Neurovision Clinic",
  alternateName: "Neurovision Hospital",
  url: "https://www.neurovisionhospital.com",
  logo: "https://www.neurovisionhospital.com/logo.svg",
  email: "hello@neurovisionhospital.com",
  phone: "+91 99557 07207",
  phoneDisplay: "+91 99557 07207",
  whatsapp: "https://wa.me/919955707207",
  address: {
    street: "1st Floor, Above DCB Bank, Vikas Sadar, Neori",
    city: "Ranchi",
    state: "Jharkhand",
    postalCode: "835217",
    country: "IN",
    full: "1st Floor, Above DCB Bank, Vikas Sadar, Neori, Ranchi, Jharkhand 835217",
  },
  geo: {
    latitude: 23.3441,
    longitude: 85.3096,
  },
  mapsUrl: "https://maps.app.goo.gl/PD9U5XX71NtYhjDFA",
  maps: {
    lahre: "https://share.google/RKYcHWMq8fWQUB7cV",
    prabha: "https://share.google/vgzSXWnbULqZp7EBT",
    clinic: "https://maps.app.goo.gl/PD9U5XX71NtYhjDFA",
  },
  mapsEmbedUrl:
    "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3662.671533841147!2d85.30730931501328!3d23.34409948480258!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x39f4e10b6f2b3b6b%3A0x9e6b8b9b9b9b9b9b!2sNeurovision%20Clinic!5e0!3m2!1sen!2sin!4v1620000000000!5m2!1sen!2sin",
  hours: {
    mondayToSaturday: "9:00 AM – 8:00 PM",
    sunday: "Closed",
    full: "Mon–Sat: 9:00 AM – 8:00 PM | Sun: Closed",
  },
  social: {
    facebook: "https://www.facebook.com/neurovisionhospital",
    instagram: "https://www.instagram.com/neurovisionhospital",
  },
  serviceRegions: [
    "Ranchi",
    "Jamshedpur",
    "Dhanbad",
    "Bokaro",
    "Patna",
    "Rourkela",
    "Jharkhand",
    "Bihar",
    "West Bengal",
    "Chhattisgarh",
  ],
  pressMentions: [] as {
    outlet: string;
    title: string;
    url: string;
    date: string;
    doctor: "lahre" | "prabha";
  }[],
} as const;

export const DOCTORS = {
  lahre: {
    name: "Dr. Yuvraj Lahre",
    slug: "dr-yuvraj-lahre-neurologist-ranchi",
    title: "Neurologist",
    image: "/_static/illustrations/yuvraj.jpeg",
    qualifications: "MBBS, MD Medicine, DM Neurology (AIIMS Bhubaneswar), Gold Medalist",
    shortBio:
      "Dr. Yuvraj Lahre is a highly skilled neurologist with training from AIIMS Bhubaneswar. He specializes in diagnosing and treating complex neurological disorders including migraines, epilepsy, stroke, Parkinson's disease, and peripheral nerve conditions.",
    education: [
      { degree: "MBBS", institution: "GMC Nagpur" },
      { degree: "MD Medicine", institution: "RIMS Ranchi" },
      { degree: "DM Neurology", institution: "AIIMS Bhubaneswar" },
    ],
    specializations: [
      "Migraine and Headache Disorders",
      "Epilepsy Management",
      "Stroke Care and Rehabilitation",
      "Parkinson's Disease and Movement Disorders",
      "Neuropathy and Nerve Disorders",
      "Spine and Back Pain Management",
    ],
  },
  prabha: {
    name: "Dr. Dibya Prabha",
    slug: "dr-dibya-prabha-ophthalmologist-ranchi",
    title: "Ophthalmologist & Retina Specialist",
    image: "/_static/illustrations/dibya.png",
    qualifications:
      "MBBS, MS Ophthalmology (RIMS Ranchi), FICO, Fellow - Retina & Vitreous (LVP Eye Institute, Hyderabad)",
    shortBio:
      "Dr. Dibya Prabha is an expert ophthalmologist and retina specialist with fellowship training from the prestigious LVP Eye Institute, Hyderabad. She provides advanced eye care including retinal surgery, cataract surgery, and management of complex retinal diseases.",
    education: [
      { degree: "MBBS", institution: "MGM Jamshedpur" },
      { degree: "MS Ophthalmology", institution: "RIMS Ranchi" },
      { degree: "Fellow - Retina & Vitreous", institution: "LVP Eye Institute, Hyderabad" },
    ],
    specializations: [
      "Retinal Detachment Surgery",
      "Diabetic Retinopathy Management",
      "Cataract Surgery",
      "Macular Degeneration Treatment",
      "Glaucoma Management",
      "Ocular Oncology",
    ],
  },
} as const;
