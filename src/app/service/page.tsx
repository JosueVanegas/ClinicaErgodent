"use client";
import { FaTooth } from "react-icons/fa"; 
import { motion } from "framer-motion";
import data from "@/lib/constants/services"
import Promos from "@/components/sections/Promos";
import EmergencyCTA from "@/components/sections/EmergencyCTA";


export default function ServicesPage() {
  return (
    <section className="py-5 md:py-20 px-6 md:px-20 ">
      {/* Header */}
      <div className="text-center mb-20">
        <h3 className="text-sm text-primary font-semibold uppercase tracking-wide">
          Servicios
        </h3>
        <h1 className="text-5xl md:text-7xl font-bold text-gray-900 mt-1">
          Tratamientos especializados
        </h1>
        <p className="text-gray-500 mt-3 max-w-xl mx-auto text-sm">
          Soluciones integrales para tu salud y estética dental.
        </p>
      </div>

      {/* Timeline */}
      <div className="relative max-w-4xl mx-auto">
        {/* Línea vertical */}
        <div className="absolute left-1/2 top-0 h-full w-[3px] bg-primary/20 transform -translate-x-1/2"></div>

        <div className="space-y-20">
          {data.map((service, i) => {
            const isLeft = i % 2 === 0;

            return (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5 }}
                className={`relative flex items-center ${
                  isLeft ? "justify-start" : "justify-end"
                }`}
              >
                {/* Tarjeta */}
                <div
                  className={`bg-white p-8 rounded-2xl shadow-md border border-gray-100 w-full md:w-[45%] `}
                >
                  <h2 className="text-xl font-semibold text-gray-900 mb-2">
                    {service.name}
                  </h2>
                  <p className="text-gray-600 text-sm mb-4">
                    {service.description}
                  </p>

                  <ul
                    className={`text-xs text-gray-700 space-y-2  pl-4 border-l-2 border-primary/30`}
                  >
                    {service.features.map((f, idx) => (
                      <li key={idx}>{f}</li>
                    ))}
                  </ul>
                </div>

                {/* Icono central */}
                <div className="absolute left-1/2 transform -translate-x-1/2 bg-primary text-white w-12 h-12 rounded-full hidden xl:flex items-center justify-center shadow-lg text-lg font-bold">
                  <FaTooth />
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
       <Promos/>
            <EmergencyCTA></EmergencyCTA>
    </section>
  );
}