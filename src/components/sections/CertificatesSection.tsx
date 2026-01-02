"use client";

import { motion, AnimatePresence, useInView } from "framer-motion";
import { useRef, useState } from "react";
import Image from "next/image";

const certificates = [
  {
    title: "Colegio Oficial de Odontólogos",
    image: "/gallery/gallery-012.jpeg",
  },
  {
    title: "ISO 9001 – Gestión de Calidad",
    image: "/gallery/gallery-011.jpeg",
  },
];

export default function CertificatesSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });
  const [activeCert, setActiveCert] = useState<null | typeof certificates[0]>(null);

  return (
    <>
      <section className="w-full  py-16">
        <div className="max-w-6xl mx-auto px-6">
          
          {/* Título */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6 }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl font-semibold text-gray-900">
              Certificaciones y Acreditaciones
            </h2>
            <p className="text-gray-600 mt-3">
              Garantía de calidad, seguridad y profesionalismo
            </p>
          </motion.div>

          {/* Grid */}
          <div
            ref={ref}
            className="grid grid-cols-2 md:grid-cols-4 gap-8"
          >
            {certificates.map((cert, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={isInView ? { opacity: 1, scale: 1 } : {}}
                transition={{ delay: index * 0.15, duration: 0.4 }}
                whileHover={{ scale: 1.05 }}
                onClick={() => setActiveCert(cert)}
                className="cursor-pointer bg-white rounded-2xl shadow-sm p-6 flex flex-col items-center hover:shadow-md transition"
              >
                <div className="relative w-24 h-24 mb-4">
                  <Image
                    src={cert.image}
                    alt={cert.title}
                    fill
                    className="object-contain"
                  />
                </div>
              
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* MODAL FULLSCREEN */}
      <AnimatePresence>
        {activeCert && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center"
            onClick={() => setActiveCert(null)}
          >
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.8, opacity: 0 }}
              transition={{ duration: 0.3 }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-w-4xl w-full mx-6 bg-white rounded-2xl p-6"
            >
              {/* Botón cerrar */}
              <button
                onClick={() => setActiveCert(null)}
                className="absolute top-4 right-4 text-gray-600 hover:text-gray-900 text-xl"
              >
                ✕
              </button>

              {/* Imagen */}
              <div className="relative w-full h-[70vh]">
                <Image
                  src={activeCert.image}
                  alt={activeCert.title}
                  fill
                  className="object-contain"
                />
              </div>

           
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

/*
  <p className="text-sm font-medium text-gray-800 text-center">
                  {cert.title}
                </p>

              <p className="mt-4 text-center text-lg font-medium text-gray-900">
                {activeCert.title}
              </p>
*/