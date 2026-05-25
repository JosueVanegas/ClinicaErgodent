import Team from "@/components/sections/Team";
import EmergencyCTA from "@/components/sections/EmergencyCTA";
import ContactHero from "@/components/sections/ContactHero";
import DoctoraliaBooking from "@/components/sections/DoctoraliaBooking";

/* SEO METADATA */
export const metadata = {
  title: "Pedir Cita en Clínica Dental en Collado Villalba | Ergodont",
  description:
    "Pide cita online en Clínica Ergodent a través de Doctoralia. Elige tu horario al instante. Implantes, ortodoncia y estética dental en Collado Villalba.",
};

const CitaPage = () => {
  return (
    <main>
      {/* SEO OCULTO – H1 */}
      <section className="sr-only">
        <h1>Pedir cita en clínica dental en Collado Villalba</h1>
        <p>
          Solicita tu cita en nuestra clínica dental en Collado Villalba,
          Madrid. Especialistas en implantes dentales, ortodoncia y estética
          dental con atención personalizada.
        </p>
      </section>

      {/* SEO OCULTO – CONTACTO */}
      <section className="sr-only">
        <h2>Información de contacto clínica dental Ergodont</h2>
        <p>
          Dirección: C. Real, 34, Planta 1 oficina 7, 28400 Collado Villalba,
          Madrid.
        </p>
        <p>Teléfono: +34 638 66 24 85</p>
        <p>Email: clinicaergodent@gmail.com</p>
      </section>

      {/* SEO OCULTO – HORARIO */}
      <section className="sr-only">
        <h2>Horario clínica dental en Collado Villalba</h2>
        <ul>
          <li>Lunes: 10:00 a 13:00 y 15:00 a 20:00</li>
          <li>Martes: 10:00 a 13:00 y 15:00 a 20:00</li>
          <li>Miércoles: 10:00 a 18:00</li>
          <li>Jueves: 10:00 a 13:00 y 15:00 a 20:00</li>
          <li>Viernes: 10:00 a 18:00</li>
          <li>Sábados y domingos: cerrado</li>
        </ul>
      </section>

      {/* CONTENIDO VISUAL */}
      <DoctoraliaBooking />
      <Team />
      <EmergencyCTA />
      <ContactHero />

      {/* SCHEMA DENTIST + LOCAL SEO */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Dentist",
            name: "Clínica Dental Ergodont",
            url: "https://tudominio.es/cita",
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
    </main>
  );
};

export default CitaPage;
