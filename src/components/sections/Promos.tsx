"use client";

import { useState, useEffect } from "react";
import { AnimatePresence, motion } from "framer-motion";
import Image from "next/image";
import { TbArrowLeft, TbArrowRight } from "react-icons/tb";

const promos = [
  { id: 1, image: "/promo/consulta.png", alt: "Consulta" },
  { id: 2, image: "/promo/protesis.png", alt: "Prótesis" },
  { id: 3, image: "/promo/ortodoncia.png", alt: "Ortodoncia" },
];

export default function PromoBannerCarousel() {
  const [index, setIndex] = useState(0);
  const [direction, setDirection] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  const next = () => {
    setDirection(1);
    setIndex((i) => (i + 1) % promos.length);
  };

  const prev = () => {
    setDirection(-1);
    setIndex((i) => (i - 1 + promos.length) % promos.length);
  };

  // Auto-advance cada 6 segundos
  useEffect(() => {
    if (isPaused) return;

    const interval = setInterval(() => {
      next();
    }, 6000);

    return () => clearInterval(interval);
  }, [isPaused, index]);

  const slideVariants = {
    enter: (direction: number) => ({
      x: direction > 0 ? "100%" : "-100%",
    }),
    center: {
      x: 0,
    },
    exit: (direction: number) => ({
      x: direction > 0 ? "-100%" : "100%",
    }),
  };

  return (
    <section className="py-8 pb-20 px-4">
      <div className="max-w-7xl mx-auto">
        {/* Header mejorado */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="flex flex-col items-center justify-center mb-12"
        >
          <p className="text-primary text-sm font-semibold uppercase tracking-wider">
            No te pierdas nuestras
          </p>
          <h2 className="text-4xl md:text-5xl font-bold text-black mt-2">
            Promociones
          </h2>
          <div className="w-20 h-1 bg-primary rounded-full mt-4" />
        </motion.div>

        {/* Carousel Container */}
        <div className="relative">
          <div
            className="relative"
            onMouseEnter={() => setIsPaused(true)}
            onMouseLeave={() => setIsPaused(false)}
          >
            {/* Banner con mejor frame */}
            <div className="relative overflow-hidden rounded-3xl bg-white">
              <AnimatePresence initial={false} custom={direction} mode="wait">
                <motion.div
                  key={promos[index].id}
                  custom={direction}
                  variants={slideVariants}
                  initial="enter"
                  animate="center"
                  exit="exit"
                  transition={{
                    type: "spring",
                    stiffness: 300,
                    damping: 30,
                  }}
                  className="relative w-full h-75 sm:h-122.5 md:h-130 flex items-center justify-center p-8"
                >
                  <Image
                    src={promos[index].image}
                    alt={promos[index].alt}
                    fill
                    className="object-contain"
                    priority
                  />
                </motion.div>
              </AnimatePresence>
            </div>

            {/* Progress bar - muestra el progreso del auto-advance */}
            {!isPaused && (
              <motion.div
                className="absolute bottom-0 left-0 h-1 bg-primary rounded-full"
                initial={{ width: "0%" }}
                animate={{ width: "100%" }}
                transition={{ duration: 6, ease: "linear" }}
                key={index}
              />
            )}
          </div>

          {/* Dots Indicator - Rediseñado */}
          <div className="flex justify-center items-center gap-3 mt-8">
            {promos.map((promo, i) => (
              <button
                key={promo.id}
                onClick={() => {
                  setDirection(i > index ? 1 : -1);
                  setIndex(i);
                }}
                className="group relative"
                aria-label={`Ir a promoción ${i + 1}`}
              >
                <div
                  className={`
                    h-2 rounded-full transition-all duration-300
                    ${
                      i === index
                        ? "w-12 bg-primary"
                        : "w-2 bg-gray-300 group-hover:bg-gray-400 group-hover:w-6"
                    }
                  `}
                />
                {/* Tooltip con el nombre */}
                <span className="absolute -top-10 left-1/2 -translate-x-1/2 bg-gray-900 text-white text-xs py-1 px-3 rounded opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap pointer-events-none">
                  {promo.alt}
                </span>
              </button>
            ))}
          </div>

          {/* Counter visual */}
          <div className="text-center mt-6">
            <p className="text-sm text-gray-500 font-medium">
              <span className="text-primary font-bold text-lg">
                {index + 1}
              </span>
              <span className="mx-2">/</span>
              <span className="text-gray-400">{promos.length}</span>
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
