import Brands from "@/components/sections/Brands";
import CallToAction from "@/components/sections/CallToAction";
import FAQAccordion from "@/components/sections/FAQs";
import Hero from "@/components/sections/Hero";
import ServicesHero from "@/components/sections/ServicesHero";
import StatsSection from "@/components/sections/Stats";
import TestimonialsSection from "@/components/sections/Testimonials";
import { VelocityText } from "@/components/sections/VelocityText";
import WhyChooseUs from "@/components/sections/WhySection";
import Team from "@/components/sections/Team";
import Promos from "@/components/sections/Promos";
import EmergencyCTA from "@/components/sections/EmergencyCTA";
import ContactHero from "@/components/sections/ContactHero";
import ContactForm from "@/components/sections/ContactForm";
export default function Home() {
  return (
    <main className="min-h-screen">
      <Hero />
      <StatsSection />
      <VelocityText />
      <ServicesHero />
      <Promos />
      <WhyChooseUs />
      <Team />
      <EmergencyCTA />
      <Brands />
      <ContactForm />
      <ContactHero />
      <TestimonialsSection />
      <FAQAccordion />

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
                  text: "La cicatrización completa de un implante dental suele tardar entre 2 y 3 meses, dependiendo de la calidad del hueso y del caso clínico.",
                },
              },
              {
                "@type": "Question",
                name: "¿Es normal que me sangren las encías?",
                acceptedAnswer: {
                  "@type": "Answer",
                  text: "No. El sangrado de encías suele indicar inflamación, gingivitis o acumulación de placa. Es recomendable acudir a una revisión para evitar que avance a periodontitis.",
                },
              },
              {
                "@type": "Question",
                name: "¿Cuánto dura un tratamiento de ortodoncia?",
                acceptedAnswer: {
                  "@type": "Answer",
                  text: "La duración de un tratamiento de ortodoncia suele estar entre 12 y 24 meses, dependiendo del tipo de ortodoncia y de la complejidad del caso.",
                },
              },
              {
                "@type": "Question",
                name: "¿Puedo ponerme ortodoncia siendo adulto?",
                acceptedAnswer: {
                  "@type": "Answer",
                  text: "Sí. Cada vez más adultos optan por ortodoncia estética o invisible para alinear su sonrisa. No hay límite de edad siempre que las encías estén sanas.",
                },
              },
              {
                "@type": "Question",
                name: "¿Las carillas dañan los dientes?",
                acceptedAnswer: {
                  "@type": "Answer",
                  text: "No. Las carillas bien realizadas requieren un tallado mínimo y conservan la estructura dental. Son un tratamiento seguro cuando lo realiza un profesional.",
                },
              },
              {
                "@type": "Question",
                name: "¿Cuánto dura un blanqueamiento dental?",
                acceptedAnswer: {
                  "@type": "Answer",
                  text: "Un blanqueamiento dental profesional puede durar entre 1 y 3 años, dependiendo de los hábitos del paciente como consumo de café, té o tabaco.",
                },
              },
              {
                "@type": "Question",
                name: "¿Qué tipo de carillas es mejor: composite o porcelana?",
                acceptedAnswer: {
                  "@type": "Answer",
                  text: "Las carillas de porcelana ofrecen mayor durabilidad y estética, mientras que las de composite son más económicas y fáciles de reparar. La elección depende del caso y del objetivo estético.",
                },
              },
              {
                "@type": "Question",
                name: "¿Cada cuánto debo hacerme una limpieza dental profesional?",
                acceptedAnswer: {
                  "@type": "Answer",
                  text: "Se recomienda realizar una limpieza dental profesional cada 6 meses para mantener las encías sanas y prevenir enfermedades periodontales.",
                },
              },
              {
                "@type": "Question",
                name: "¿Cómo sé si tengo gingivitis?",
                acceptedAnswer: {
                  "@type": "Answer",
                  text: "Los síntomas más comunes de la gingivitis son sangrado al cepillarse, inflamación, enrojecimiento y sensibilidad en las encías. Es importante tratarla a tiempo para evitar complicaciones.",
                },
              },
            ],
          }),
        }}
      />
    </main>
  );
}
