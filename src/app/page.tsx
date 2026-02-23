import Brands from "@/components/sections/Brands";
import FAQAccordion from "@/components/sections/FAQs";
import Hero from "@/components/sections/Hero";
import ServicesHero from "@/components/sections/ServicesHero";
import StatsSection from "@/components/sections/Stats";
import TestimonialsSection from "@/components/sections/Testimonials";
import { VelocityText } from "@/components/sections/VelocityText";
import AboutSection from "@/components/sections/About";
import CertificatesSection from "@/components/sections/CertificatesSection";
import Team from "@/components/sections/Team";
import Promos from "@/components/sections/Promos";
import EmergencyCTA from "@/components/sections/EmergencyCTA";
import ContactHero from "@/components/sections/ContactHero";
import ContactForm from "@/components/sections/ContactForm";

/* SEO METADATA */
export const metadata = {
  title:
    "Clínica Dental en Collado villalba - madrid | Implantes, Ortodoncia y Estética Dental",
  description:
    "Clínica dental en Collado villalba - madrid especializada en implantes dentales, ortodoncia invisible, carillas y blanqueamiento dental. Atención profesional y personalizada.",
};

export default function Home() {
  return (
    <main className="min-h-screen">
      {/* H1 SEO – OCULTO VISUALMENTE */}
      <section className="sr-only">
        <h1>
          Clínica dental en Collado villalba - madrid especializada en implantes
          dentales, ortodoncia y estética dental
        </h1>
      </section>

      <Hero />

      <StatsSection />

      <VelocityText />

      {/* SERVICIOS – SEO */}
      <section className="sr-only">
        <h2>Tratamientos dentales en Collado villalba - madrid</h2>
      </section>
      <ServicesHero />

      <Promos />

      {/* ABOUT + AUTORIDAD – SEO */}
      <section className="sr-only">
        <h2>
          Dentistas en Collado villalba - madrid con atención personalizada
        </h2>
        <p>
          En nuestra clínica dental en Collado villalba - madrid ofrecemos
          tratamientos de implantes dentales, ortodoncia invisible, estética
          dental y urgencias con tecnología avanzada y un trato cercano.
        </p>
      </section>

      <div className="h-full py-5 md:py-20">
        <AboutSection />
        <StatsSection />
        <CertificatesSection />
      </div>

      {/* EQUIPO – SEO */}
      <section className="sr-only">
        <h2>Equipo de dentistas profesionales en Collado villalba - madrid</h2>
      </section>
      <Team />

      <EmergencyCTA />

      <Brands />

      {/* CONTACTO – SEO */}
      <section className="sr-only">
        <h2>
          Pide cita en nuestra clínica dental en Collado villalba - madrid
        </h2>
      </section>
      <ContactForm />
      <ContactHero />

      <TestimonialsSection />

      <FAQAccordion />

      {/* SCHEMA DENTIST */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Dentist",
            name: "NOMBRE_CLINICA",
            url: "https://tudominio.es",
            telephone: "+34XXXXXXXXX",
            address: {
              "@type": "PostalAddress",
              streetAddress: "DIRECCIÓN",
              addressLocality: "Collado villalba - madrid",
              addressRegion: "PROVINCIA",
              postalCode: "00000",
              addressCountry: "ES",
            },
            priceRange: "€€",
            medicalSpecialty: [
              "Dentistry",
              "Orthodontics",
              "CosmeticDentistry",
            ],
          }),
        }}
      />

      {/* SCHEMA FAQ */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "FAQPage",
            mainEntity: [
              {
                "@type": "Question",
                name: "¿Cuánto tarda en cicatrizar un implante dental?",
                acceptedAnswer: {
                  "@type": "Answer",
                  text: "La cicatrización de un implante dental suele tardar entre 2 y 3 meses, dependiendo del caso.",
                },
              },
              {
                "@type": "Question",
                name: "¿Puedo ponerme ortodoncia siendo adulto?",
                acceptedAnswer: {
                  "@type": "Answer",
                  text: "Sí, la ortodoncia es efectiva a cualquier edad si las encías están sanas.",
                },
              },
            ],
          }),
        }}
      />
    </main>
  );
}
