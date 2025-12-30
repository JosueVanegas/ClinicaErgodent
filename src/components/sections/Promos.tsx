"use client"
import Link from "next/link";
import { motion } from "framer-motion";

export default function Promos() {
  const colectivos = [
    "Familias numerosas",
    "Jubilados y personas mayores",
    "Bomberos y policías",
    "Personal vinculado al Ayuntamiento",
  ];

  return (
    <section className="py-24 px-6 md:px-20 bg-white">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.4 }}
        className="max-w-4xl mx-auto text-start"
      >
        <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
          ¿Perteneces a alguno de estos colectivos?
        </h2>

        <p className="text-gray-600 text-sm md:text-base mb-10">
          Contamos con condiciones especiales para:
        </p>

        <ul className="space-y-3 text-gray-800 text-lg font-medium mb-12">
          {colectivos.map((c, i) => (
            <li key={i} className="flex justify-start items-center gap-2">
              <span className="w-2 h-2 bg-primary rounded-full"></span>
              {c}
            </li>
          ))}
        </ul>

        <Link
          href="/contact?discount=colectivos"
          className="inline-block px-10 py-3 bg-primary text-white rounded-lg font-semibold hover:bg-primary/80 transition shadow-md"
        >
          Solicitar descuento
        </Link>
      </motion.div>
    </section>
  );
}