import { Metadata } from "next";

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_BASE_URL || "https://www.neurovisionhospital.com"),
  title: "Neurovision Clinic | Neurology & Ophthalmology Experts",
  description:
    "Neurovision Clinic offers world-class neurology and ophthalmology care in Ranchi, Jharkhand. Book your appointment today for expert brain, spine, and eye care.",
  keywords: [
    "neurologist Ranchi",
    "eye specialist Jharkhand",
    "retina care Bihar",
    "spine doctor West Bengal",
    "brain specialist Chhattisgarh",
  ],
  icons: {
    icon: [
      { url: "/_static/favicons/icon.svg", type: "image/svg+xml" },
      { url: "/_static/favicons/favicon-32x32.png", sizes: "32x32", type: "image/png" },
      { url: "/_static/favicons/favicon-16x16.png", sizes: "16x16", type: "image/png" },
    ],
    apple: [
      { url: "/_static/favicons/apple-touch-icon.png", sizes: "180x180", type: "image/png" },
    ],
  },
  manifest: "/_static/favicons/site.webmanifest",
  openGraph: {
    title: "Neurovision Clinic | Neurology & Ophthalmology Experts",
    description:
      "Neurovision Clinic offers world-class neurology and ophthalmology care in Ranchi, Jharkhand. Book your appointment today for expert brain, spine, and eye care.",
    url: process.env.NEXT_PUBLIC_BASE_URL,
    siteName: "Neurovision Clinic",
    images: [
      {
        url: `${process.env.NEXT_PUBLIC_BASE_URL}/_static/illustrations/hero1.jpg`,
        width: 1200,
        height: 630,
      },
    ],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Neurovision Clinic | Neurology & Ophthalmology Experts",
    description:
      "Neurovision Clinic offers world-class neurology and ophthalmology care in Ranchi, Jharkhand. Book your appointment today for expert brain, spine, and eye care.",
    images: [
      `${process.env.NEXT_PUBLIC_BASE_URL}/_static/illustrations/hero1.jpg`,
    ],
  },
};