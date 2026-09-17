"use client";
import { IconType } from "react-icons";
import { TbAlignCenter, TbBolt, TbDentalOff, TbShieldHeart, TbSparkles } from "react-icons/tb";
import { GiScrew } from "react-icons/gi";
import { motion } from "framer-motion";
import data from "@/lib/constants/services";

const ICONS: Record<string, IconType> = {
  "Estética dental": TbSparkles,
  "Ortodoncia": TbAlignCenter,
  "Implantes dentales": GiScrew,
  "Periodoncia": TbShieldHeart,
  "Láser dental": TbBolt,
  "Prótesis dentales": TbDentalOff,
};

export const Timeline = () => {
  return (
    <section className="max-w-7xl mx-auto">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
        {data.map((service, i) => {
          const Icon = ICONS[service.name] ?? TbSparkles;
          const previewFeatures = service.features.slice(0, 4);
          const remaining = service.features.length - previewFeatures.length;

          return (
            <motion.article
              key={i}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: i * 0.05 }}
              className="flex flex-col h-full bg-white p-8 rounded-2xl shadow-md border border-gray-100"
            >
              {/* SEO por servicio (oculto) */}
              <section className="sr-only">
                <h2>{service.name} en Collado Villalba - Madrid</h2>
                <p>{service.description}</p>
              </section>

              <div className="w-14 h-14 rounded-full bg-primary/10 text-primary flex items-center justify-center text-2xl mb-6">
                <Icon />
              </div>

              <h3 className="text-xl font-semibold text-gray-900 mb-2">
                {service.name}
              </h3>
              <p className="text-gray-600 text-sm mb-4">
                {service.description}
              </p>

              <ul className="mt-auto flex flex-wrap gap-2">
                {previewFeatures.map((f, idx) => (
                  <li
                    key={idx}
                    className="text-xs text-primary bg-primary/5 rounded-full px-3 py-1"
                  >
                    {f}
                  </li>
                ))}
                {remaining > 0 && (
                  <li className="text-xs text-gray-400 px-3 py-1">
                    +{remaining} más
                  </li>
                )}
              </ul>
            </motion.article>
          );
        })}
      </div>
    </section>
  );
};

export default Timeline;
