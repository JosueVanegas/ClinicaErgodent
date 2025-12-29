"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import ToothModel from "../animates/Tooth3D";

export default function Hero() {
  return (
    <section className="relative w-full overflow-hidden  text-sm text-gray-500">
      <div className="max-w-7xl mx-auto px-10 md:pb-10 pb-0 pt-12 flex md:flex-row flex-col items-center gap-2 md:gap-20 overflow-hidden">
        
        {/* Texto */}
        <motion.div
          className="flex-1 max-w-3xl"
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
        >
          <h1 className="text-5xl md:text-7xl  font-bold text-black ">
            Tu salud empieza por tu boca.<br />
            
          </h1>
<p className="text-accent text-2xl mt-5">Clínica dental Ergodent.</p>
          <p className="mt-6 text-sm text-gray-600 leading-relaxed">
            En ERGODENT combinamos experiencia clínica, innovación tecnológica
y un trato personalizado para ofrecer tratamientos dentales de máxima calidad,
cuidando cada detalle para que tu sonrisa refleje salud y confianza.
          </p>

          <div className="mt-10 flex items-center gap-4">
            <Link
              href="/contact"
              className="px-8 py-4 bg-primary text-white rounded-xl text-md font-semibold shadow-lg hover:bg-primary/80 transition"
            >
              Reservar cita
            </Link>

            <Link
             
              href="/services "
              className="px-8 py-4 border border-primary text-primary rounded-xl text-md font-semibold hover:bg-blue-50 transition"
            >
              Servicios
            </Link>
          </div>
        </motion.div>

        {/* Imagen / Diente 3D */}
        <div
          className="flex-1 flex justify-center items-center"

        >
          <ToothModel></ToothModel>
        </div>

      </div>
 
            
   
 
   
    </section>
  );
}
/*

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
*/