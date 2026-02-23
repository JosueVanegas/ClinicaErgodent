"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import ToothModel from "../animates/Tooth3D";

export default function Hero() {
  return (
    <section className="relative w-full overflow-hidden  text-sm text-gray-500">
      <div className="max-w-7xl mx-auto px-10 md:pb-4 flex xl:flex-row flex-col items-center gap-2 md:gap-20 overflow-hidden">
        {/* Texto */}
        <motion.div
          className="flex-1 "
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, ease: "easeOut" }}
        >
          <h1 className="text-6xl md:text-7xl md:text-start text-center font-bold text-black ">
            40 años cuidando sonrisas
          </h1>
          <p className="text-accent text-sm my-2 md:text-start text-center">
            Primera valoración sin compromiso.
          </p>
          <p className=" text-sm text-gray-600 leading-relaxed md:text-start text-center">
            Odontología de confianza con experiencia real, tecnología avanzada y
            un trato humano que marca la diferencia.
          </p>

          <div className="mt-10 flex items-center md:justify-start justify-center gap-4">
            <Link
              href="/cita"
              className="px-8 py-4 bg-primary text-white rounded-full text-md font-semibold shadow-lg hover:bg-primary/80 transition"
            >
              Pide cita
            </Link>

            <Link
              href="tel:+34638662485"
              className="px-8 py-4 border border-primary text-primary rounded-full text-md font-semibold hover:bg-blue-50 transition"
            >
              Llámanos
            </Link>
          </div>
        </motion.div>

        {/* Imagen / Diente 3D */}
        <div className="flex-1 flex justify-center items-center">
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
