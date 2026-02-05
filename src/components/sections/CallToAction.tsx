"use client";

import Link from "next/link";
import { motion } from "framer-motion";

export default function CallToAction() {
  return (
    <section className="max-w-7xl mx-auto px-6 my-20">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.4 }}
        className="relative overflow-hidden rounded-3xl"
      >
        {/* Imagen fija */}
        <div className="absolute inset-0">
          <img
            src="/gallery/gallery-008.jpeg" 
            alt="Contacto clínica"
            
            className="object-cover w-full h-full"
         
          />
        </div>

        {/* Overlay */}
        <div className="absolute inset-0 bg-linear-to-r from-black/70 via-black/50 to-black/30" />

        {/* Contenido */}
        <div className="relative z-10 flex flex-col items-center justify-center text-center px-8 py-20 text-white">
          <h2 className="text-3xl md:text-5xl font-semibold leading-tight max-w-2xl">
            Contáctanos y da el primer paso hacia tu mejor sonrisa
          </h2>

          <p className="mt-4 text-sm md:text-base text-white/80 max-w-md">
            Nuestro equipo está listo para asesorarte y resolver todas tus dudas.
          </p>

          <Link
            href="/contact"
            className="mt-8 inline-flex items-center justify-center px-12 py-3 rounded-full bg-white text-primary font-medium text-sm hover:scale-105 active:scale-95 transition-all shadow-lg"
          >
            Contactar ahora
          </Link>
        </div>
      </motion.div>
    </section>
  );
}
