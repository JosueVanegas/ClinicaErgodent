import Promos from "@/components/sections/Promos";
import EmergencyCTA from "@/components/sections/EmergencyCTA";
import Timeline from "@/components/sections/Timeline";

export const metadata = {
  title:
    "Tratamientos Dentales en Collado villalba - Madrid | Implantes, Ortodoncia y Estética",
  description:
    "Descubre nuestros tratamientos dentales en Collado villalba - Madrid: implantes dentales, ortodoncia invisible, estética dental y urgencias. Atención profesional y personalizada.",
};

export default function ServicesPage() {
  return (
    <main className="py-5 md:py-20 px-6 md:px-20">
      {/* H1 SEO OCULTO */}
      <section className="sr-only">
        <h1>Tratamientos dentales en Collado villalba - Madrid</h1>
        <p>
          Clínica dental especializada en implantes dentales, ortodoncia
          invisible, estética dental y urgencias odontológicas en Collado
          villalba - Madrid.
        </p>
      </section>

      {/* HEADER VISUAL */}
      <section className="text-center mb-20">
        <h3 className="text-sm text-primary font-semibold uppercase tracking-wide">
          Servicios
        </h3>
        <h2 className="text-5xl md:text-7xl font-bold text-gray-900 mt-1">
          Tratamientos especializados
        </h2>
        <p className="text-gray-500 mt-3 max-w-xl mx-auto text-sm">
          Soluciones integrales para tu salud y estética dental.
        </p>
      </section>

      {/* TIMELINE */}
      <Timeline />

      {/* CTA */}
      <section className="sr-only">
        <h2>
          Pide cita para tratamientos dentales en Collado villalba - Madrid
        </h2>
      </section>

      <Promos />
      <EmergencyCTA />
    </main>
  );
}
