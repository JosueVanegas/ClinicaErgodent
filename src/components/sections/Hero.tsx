"use client";

import { motion } from "framer-motion";
import Link from "next/link";

export default function Hero() {
  return (
    <section className="relative w-full overflow-hidden  md:mt-18">
      <div className="max-w-7xl mx-auto px-10 md:pb-10 pb-0 pt-24 flex md:flex-row flex-col items-center gap-2 md:gap-20">
        
        {/* Texto */}
        <motion.div
          className="flex-1 max-w-xl "
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
        >
          <h1 className="text-5xl md:text-8xl font-bold text-gray-900 ">
            Sonrisas perfectas,<br />
            
          </h1>
<span className="text-accent text-5xl py-2">cuidado profesional.</span>
          <p className="mt-6 text-lg text-gray-600 leading-relaxed">
            Tecnología avanzada y atención personalizada para transformar tu salud dental 
            con resultados naturales, seguros y duraderos.
          </p>

          <div className="mt-10 flex items-center gap-4">
            <Link
              href="/reservar-cita"
              className="px-8 py-4 bg-primary text-white rounded-xl text-lg font-semibold shadow-lg hover:bg-primary/80 transition"
            >
              Reservar cita
            </Link>

            <Link
             
              href="/tratamientos"
              className="px-8 py-4 border border-primary text-primary rounded-xl text-lg font-semibold hover:bg-blue-50 transition"
            >
              Ver tratamientos
            </Link>
          </div>
        </motion.div>

        {/* Imagen / Diente 3D */}
        <motion.div
          className="flex-1 flex justify-center items-center"
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, ease: "easeOut" }}
        >
          <motion.img
            src="/tooth.svg"
            alt="Diente 3D"
            className="w-105 h-105 object-contain drop-shadow-xl"
            animate={{
              y: [0, -12, 0], // flotando
            }}
            transition={{
              duration: 4,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          />
        </motion.div>

      </div>
 
            
   
 
   
    </section>
  );
}