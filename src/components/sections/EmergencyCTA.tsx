import { BsFillTelephoneFill } from "react-icons/bs"; 
import Link from "next/link";

export default function EmergencyCTA() {
  return (
    <section className="max-w-7xl mx-auto my-4 px-6">
      <div className="relative overflow-hidden rounded-2xl bg-gradient-to-r from-[#003d3f] to-[#000e1f] px-8 py-16 text-center text-white shadow-xl">

        {/* Glow decorativo */}
        <div className="absolute inset-0 bg-white/5 blur-3xl pointer-events-none" />

        {/* Badge */}
        <span className="inline-block rounded-full bg-white/10 px-4 py-1 text-xs tracking-wide uppercase">
          Atención inmediata
        </span>

        {/* Headline */}
        <h2 className="mt-6 text-3xl md:text-5xl font-semibold leading-tight max-w-3xl mx-auto">
          Emergencias dentales <br className="hidden md:block" />
          <span className="text-teal-300">24 horas</span>
        </h2>

        {/* Subcopy */}
        <p className="mt-4 text-white/80 max-w-xl mx-auto text-base">
          Dolor intenso, fracturas o infecciones.  
          Nuestro equipo está listo para atenderte de inmediato.
        </p>

        {/* CTA */}
        <Link
          href="tel:+34638662485"
          className="inline-flex items-center gap-3 mt-8 rounded-full bg-white px-10 py-3 text-sm font-medium text-[#003d3f] shadow-lg transition-all hover:scale-105 active:scale-95"
        >
          <BsFillTelephoneFill  size={18} />
          Llamar ahora
        </Link>

        {/* Nota de confianza */}
        <p className="mt-4 text-xs text-white/60">
          Respuesta rápida · Atención profesional · Sin esperas
        </p>
      </div>
    </section>
  );
}
