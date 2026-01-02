import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/global/Navbar";
import Footer from "@/components/global/Footer";
import CookieBanner from "@/components/global/CookieBanner";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://clinicaergodent.es"),

  title: {
    default: "Clínica Dental Ergodent",
    template: "%s | Clínica Dental Ergodent",
  },

  description:
    "Tu salud empieza por tu boca en Clínica Dental Ergodent. Tratamientos dentales de alta calidad con tecnología avanzada y atención personalizada en Madrid.",

  keywords: [
    "dentista en Madrid",
    "clínica dental",
    "implantes dentales",
    "ortodoncia",
    "estética dental",
    "periodoncia",
    "ergodent",
  ],

  alternates: {
    canonical: "https://clinicaergodent.es",
  },

  openGraph: {
    title: "Clínica Dental Ergodent",
    description:
      "Tratamientos dentales avanzados en Madrid. Implantes, estética dental, ortodoncia e higiene profesional.",
    url: "https://clinicaergodent.es",
    siteName: "Ergodent",
    locale: "es_ES",
    type: "website",
    images: [
      {
        url: "/logo.svg",
        width: 1200,
        height: 630,
        alt: "Clínica Dental Ergodent",
      },
    ],
  },

  twitter: {
    card: "summary_large_image",
    title: "Clínica Dental Ergodent",
    description:
      "Tratamientos dentales avanzados en Madrid. Implantes, estética dental, ortodoncia e higiene profesional.",
    images: ["/logo.svg"],
  },

  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-snippet": -1,
      "max-image-preview": "large",
      "max-video-preview": -1,
    },
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  const schema = {
    "@context": "https://schema.org",
    "@type": "Dentist",
    "name": "Clínica Dental Ergodent",
    "image": "https://clinicaergodent.es/logo.svg",
    "url": "https://clinicaergodent.es",
    "telephone": "34 638 66 24 85",
    "email": "clinicaergodent@gmail.com",
    "address": {
      "@type": "PostalAddress",
      "streetAddress": "C. Real, 34, Plta. 1 Of. 7",
      "addressLocality": "Collado Villalba",
      "postalCode": "28400",
      "addressRegion": "Madrid",
      "addressCountry": "ES"
    },
    "openingHoursSpecification": [
      {
        "@type": "OpeningHoursSpecification",
        "dayOfWeek": [
          "Monday",
          "Tuesday",
          "Wednesday",
          "Thursday",
          "Friday"
        ],
        "opens": "10:00",
        "closes": "20:00"
      }
    ],
    "priceRange": "$$",
    "logo": "https://clinicaergodent.es/logo.svg",
    "sameAs": [
      "https://www.google.com/maps/place/C.+Real,+34,+Plta.+1+Of.+7,+28400+Collado+Villalba,+Madrid"
    ]
  };

  return (
    <html lang="es">
      <body className={`${geistSans.variable} ${geistMono.variable} antialiased`}>
        <Navbar />
        {children}

        {/* JSON-LD LocalBusiness */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
        />

        <CookieBanner />
        <Footer />
      </body>
    </html>
  );
}