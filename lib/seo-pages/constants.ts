import type { Clinician } from "./types";

export const CLINIC = {
  name: "Neurovision Clinic",
  alternateName: "Neurovision Hospital",
  url: "https://www.neurovisionhospital.com",
  logo: "https://www.neurovisionhospital.com/logo.svg",
  email: "hello@neurovisionhospital.com",
  phone: "+91 99557 07207",
  phoneDisplay: "+91 99557 07207",
  telHref: "tel:+919955707207",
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
    latitude: 23.4423,
    longitude: 85.4287,
  },
  mapsUrl: "https://maps.app.goo.gl/GsXUfQdjPbV964Wm8",
  placeId: "ChIJV1q_-yvh9DkRimUJu3R20fI",
  booking: {
    clinic: "https://www.doxxy.in/c/neurovision-clinic",
    lahre: "https://www.doxxy.in/c/neurovision-clinic/doctors/yuvraj-lahre",
    prabha: "https://www.doxxy.in/c/neurovision-clinic/doctors/dr-dibya-prabha",
  },
  maps: {
    lahre: "https://maps.app.goo.gl/GsXUfQdjPbV964Wm8",
    prabha: "https://maps.app.goo.gl/UxPFiaNHaTU71ERa7",
    clinic: "https://maps.app.goo.gl/GsXUfQdjPbV964Wm8",
    lahrePlaceId: "ChIJV1q_-yvh9DkRimUJu3R20fI",
    prabhaPlaceId: "ChIJqUX6OePl9DkR4D6kkVGPmjg",
  },
  mapsEmbedUrl:
    "https://maps.google.com/maps?q=23.4423,85.4287&z=16&output=embed",
  reviewUrl:
    "https://search.google.com/local/writereview?placeid=ChIJV1q_-yvh9DkRimUJu3R20fI",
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
    image: "/_static/illustrations/dibya.jpeg",
    qualifications:
      "MBBS, MS Ophthalmology (RIMS Ranchi), FICO, Fellow - Retina & Vitreous (LV Prasad Eye Institute, Hyderabad)",
    shortBio:
      "Dr. Dibya Prabha is an expert ophthalmologist and retina specialist with fellowship training from the prestigious LV Prasad Eye Institute, Hyderabad. She provides advanced eye care including retinal surgery, cataract surgery, and management of complex retinal diseases.",
    education: [
      { degree: "MBBS", institution: "MGM Jamshedpur" },
      { degree: "MS Ophthalmology", institution: "RIMS Ranchi" },
      { degree: "Fellow - Retina & Vitreous", institution: "LV Prasad Eye Institute, Hyderabad" },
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

export function getClinicianName(clinician: Clinician, lang: string): string {
  if (clinician === "dr-lahre") return lang === "hi" ? "डॉ. युवराज लाहरे" : DOCTORS.lahre.name;
  if (clinician === "dr-prabha") return lang === "hi" ? "डॉ. दिब्या प्रभा" : DOCTORS.prabha.name;
  return lang === "hi" ? "न्यूरोविज़न क्लिनिक" : CLINIC.name;
}

export function getWhatsAppUrl(message?: string): string {
  if (!message) return CLINIC.whatsapp;
  return `${CLINIC.whatsapp}?text=${encodeURIComponent(message)}`;
}

export function getDoxxyBookingUrl(clinician?: Clinician): string {
  if (clinician === "dr-lahre") return CLINIC.booking.lahre;
  if (clinician === "dr-prabha") return CLINIC.booking.prabha;
  return CLINIC.booking.clinic;
}
