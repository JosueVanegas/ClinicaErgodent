"use client";
import { FaTooth } from "react-icons/fa";
import data from "@/lib/constants/services";
import { motion } from "framer-motion";
export const Timeline = () => {
  return (
    <section className="relative max-w-4xl mx-auto">
      {/* Línea vertical */}
      <div className="absolute left-1/2 top-0 h-full w-0.75 bg-primary/20 transform -translate-x-1/2"></div>

      <div className="space-y-20">
        {data.map((service, i) => {
          const isLeft = i % 2 === 0;

          return (
            <motion.article
              key={i}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className={`relative flex items-center ${
                isLeft ? "justify-start" : "justify-end"
              }`}
            >
              {/* SEO por servicio (oculto) */}
              <section className="sr-only">
                <h2>{service.name} en CIUDAD</h2>
                <p>{service.description}</p>
              </section>

              {/* Tarjeta visual */}
              <div className="bg-white p-8 rounded-2xl shadow-md border border-gray-100 w-full md:w-[45%]">
                <h3 className="text-xl font-semibold text-gray-900 mb-2">
                  {service.name}
                </h3>
                <p className="text-gray-600 text-sm mb-4">
                  {service.description}
                </p>

                <ul className="text-xs text-gray-700 space-y-2 pl-4 border-l-2 border-primary/30">
                  {service.features.map((f, idx) => (
                    <li key={idx}>{f}</li>
                  ))}
                </ul>
              </div>

              {/* Icono */}
              <div className="absolute left-1/2 transform -translate-x-1/2 bg-primary text-white w-12 h-12 rounded-full hidden xl:flex items-center justify-center shadow-lg text-lg font-bold">
                <FaTooth />
              </div>
            </motion.article>
          );
        })}
      </div>
    </section>
  );
};

export default Timeline;
