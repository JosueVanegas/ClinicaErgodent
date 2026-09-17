import type { Metadata } from "next";
import "./globals.css";
import Navbar from "@/components/global/Navbar";
import Footer from "@/components/global/Footer";
import CookieBanner from "@/components/global/CookieBanner";
import { Plus_Jakarta_Sans } from "next/font/google";
import Chat from "@/components/bot/Chat";

const plusJakartaSans = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-sans",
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
  icons: ["/logo.png"],
  alternates: { canonical: "https://clinicaergodent.es" },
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
        url: "/logo.png",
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
    images: ["/logo.png"],
  },
  robots: { index: true, follow: true },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const schema = {
    "@context": "https://schema.org",
    "@type": "Dentist",
    name: "Clínica Dental Ergodent",
    image: "https://clinicaergodent.es/logo.png",
    url: "https://clinicaergodent.es",
    telephone: "34 638 66 24 85",
    email: "clinicaergodent@gmail.com",
    address: {
      "@type": "PostalAddress",
      streetAddress: "C. Real, 34, Plta. 1 Of. 7",
      addressLocality: "Collado Villalba",
      postalCode: "28400",
      addressRegion: "Madrid",
      addressCountry: "ES",
    },
    openingHoursSpecification: [
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
        opens: "10:00",
        closes: "20:00",
      },
    ],
    priceRange: "$$",
    logo: "https://clinicaergodent.es/logo.png",
    sameAs: [
      "https://www.google.com/maps/place/C.+Real,+34,+Plta.+1+Of.+7,+28400+Collado+Villalba,+Madrid",
    ],
  };

  return (
    <html lang="es">
      <head>
        {/* JSON-LD global para la clínica */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "Dentist",
              name: "Clínica Dental Ergodont",
              url: "https://tudominio.es",
              telephone: "+34638662485",
              email: "clinicaergodent@gmail.com",
              address: {
                "@type": "PostalAddress",
                streetAddress: "C. Real, 34, Planta 1 oficina 7",
                addressLocality: "Collado Villalba",
                addressRegion: "Madrid",
                postalCode: "28400",
                addressCountry: "ES",
              },
              openingHoursSpecification: [
                {
                  "@type": "OpeningHoursSpecification",
                  dayOfWeek: ["Monday", "Tuesday", "Thursday"],
                  opens: "10:00",
                  closes: "20:00",
                },
                {
                  "@type": "OpeningHoursSpecification",
                  dayOfWeek: ["Wednesday", "Friday"],
                  opens: "10:00",
                  closes: "18:00",
                },
              ],
              priceRange: "€€",
              medicalSpecialty: [
                "Dentistry",
                "Orthodontics",
                "CosmeticDentistry",
              ],
            }),
          }}
        />
      </head>
      <body className={`${plusJakartaSans.variable} antialiased`}>
        <Navbar />
        <div className="pt-20">{children}</div>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
        />
        <Chat />
        <CookieBanner />
        <Footer />
      </body>
    </html>
  );
}
