"use client";

import Link from "next/link";
import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { TbArrowRight, TbArrowLeft } from "react-icons/tb";

const WHATSAPP_NUMBER = "34638662485";
const WHATSAPP_BASE = `https://wa.me/${WHATSAPP_NUMBER}?text=`;

// Definir los servicios disponibles
const ServiceData = [
  { id: "1", name: "Estética dental" },
  { id: "2", name: "Ortodoncia" },
  { id: "3", name: "Implantes dentales" },
  { id: "4", name: "Periodoncia" },
  { id: "5", name: "Láser dental" },
  { id: "6", name: "Prótesis dentales" },
  { id: "7", name: "Odontología conservadora" },
  { id: "8", name: "Cirugía oral" },
];

const ServicesHero = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [direction, setDirection] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  const PatientProblems = [
    {
      id: "1",
      title: "No me gusta mi sonrisa",
      description:
        "Si no te sientes cómodo al sonreír o evitas hacerlo, existen soluciones estéticas personalizadas para ti.",
      relatedServiceIds: ["1", "2"], // Estética dental, Ortodoncia
      whatsappText:
        "Hola, no me gusta mi sonrisa y me gustaría saber qué opciones tengo para mejorarla.",
    },
    {
      id: "2",
      title: "Me sangran las encías",
      description:
        "El sangrado o la inflamación de encías no es normal y conviene revisarlo cuanto antes.",
      relatedServiceIds: ["4", "5"], // Periodoncia, Láser dental
      whatsappText:
        "Hola, me sangran las encías y quisiera una valoración para saber qué tratamiento necesito.",
    },
    {
      id: "3",
      title: "Me duele un diente",
      description:
        "El dolor dental puede empeorar si no se trata a tiempo. Un diagnóstico temprano es clave.",
      relatedServiceIds: ["7", "8"], // Odontología conservadora, Cirugía oral
      whatsappText:
        "Hola, tengo dolor en un diente y me gustaría pedir una cita para revisarlo.",
    },
    {
      id: "4",
      title: "He perdido uno o varios dientes",
      description:
        "La ausencia de dientes afecta la masticación, la estética y la salud bucal general.",
      relatedServiceIds: ["3", "6"], // Implantes dentales, Prótesis dentales
      whatsappText:
        "Hola, he perdido uno o varios dientes y quisiera información sobre las posibles soluciones.",
    },
    {
      id: "5",
      title: "Quiero alinear mis dientes",
      description:
        "Corregir la posición dental mejora la estética, la mordida y la higiene bucal.",
      relatedServiceIds: ["2"], // Ortodoncia
      whatsappText:
        "Hola, quiero alinear mis dientes y me gustaría saber qué tipo de ortodoncia sería mejor para mí.",
    },
    {
      id: "6",
      title: "Tengo los dientes manchados o amarillos",
      description:
        "El color de tus dientes puede mejorarse con tratamientos seguros y efectivos.",
      relatedServiceIds: ["1"], // Estética dental
      whatsappText:
        "Hola, tengo los dientes manchados y me gustaría saber qué opciones de blanqueamiento ofrecen.",
    },
    {
      id: "7",
      title: "Tengo sensibilidad dental",
      description:
        "La sensibilidad al frío o al calor puede tener solución. No tienes que sufrir con esto.",
      relatedServiceIds: ["7", "4"], // Odontología conservadora, Periodoncia
      whatsappText:
        "Hola, tengo sensibilidad dental y me gustaría saber cómo tratarla.",
    },
    {
      id: "8",
      title: "Tengo miedo al dentista",
      description:
        "Trabajamos con técnicas modernas y un trato cercano para que tu experiencia sea lo más cómoda posible.",
      relatedServiceIds: ["5"], // Láser dental (menos invasivo)
      whatsappText:
        "Hola, tengo miedo al dentista pero necesito tratamiento. ¿Qué opciones suaves tienen?",
    },
    {
      id: "9",
      title: "Necesito extraer las muelas del juicio",
      description:
        "Las muelas del juicio pueden causar dolor e infecciones. La extracción es un procedimiento común y seguro.",
      relatedServiceIds: ["8"], // Cirugía oral
      whatsappText:
        "Hola, necesito extraer las muelas del juicio. ¿Podrían valorar mi caso?",
    },
    {
      id: "10",
      title: "Tengo mal aliento",
      description:
        "El mal aliento puede estar relacionado con problemas de encías o caries. Te ayudamos a identificar la causa.",
      relatedServiceIds: ["4", "7"], // Periodoncia, Odontología conservadora
      whatsappText:
        "Hola, tengo mal aliento persistente y me gustaría saber cuál puede ser la causa.",
    },
    {
      id: "11",
      title: "Tengo un diente roto o astillado",
      description:
        "Un diente dañado puede restaurarse de forma rápida y estética. No esperes a que empeore.",
      relatedServiceIds: ["1", "7"], // Estética dental, Odontología conservadora
      whatsappText:
        "Hola, tengo un diente roto y me gustaría saber cómo pueden repararlo.",
    },
  ];

  // Función para obtener servicios relacionados
  const getRelatedServices = (serviceIds: string[]) => {
    return serviceIds
      .map((id) => ServiceData.find((s) => s.id === id))
      .filter(Boolean);
  };

  // Calcular cuántas cards se muestran según el tamaño de pantalla
  const getCardsPerView = () => {
    if (typeof window === "undefined") return 3;
    if (window.innerWidth < 640) return 1;
    if (window.innerWidth < 1024) return 2;
    return 3;
  };

  const [cardsPerView, setCardsPerView] = useState(3);

  useEffect(() => {
    const handleResize = () => setCardsPerView(getCardsPerView());
    handleResize();
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  const maxIndex = Math.max(0, PatientProblems.length - cardsPerView);

  // Auto-scroll
  useEffect(() => {
    if (isPaused) return;

    const interval = setInterval(() => {
      setDirection(1);
      setCurrentIndex((prev) => (prev >= maxIndex ? 0 : prev + 1));
    }, 5000);

    return () => clearInterval(interval);
  }, [isPaused, maxIndex]);

  const handlePrev = () => {
    setDirection(-1);
    setCurrentIndex((prev) => (prev <= 0 ? maxIndex : prev - 1));
  };

  const handleNext = () => {
    setDirection(1);
    setCurrentIndex((prev) => (prev >= maxIndex ? 0 : prev + 1));
  };

  // Animación simple: solo slide horizontal sin opacidad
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
    <section className="flex flex-col items-center justify-center py-20 px-4 overflow-hidden">
      {/* HEADER */}
      <motion.h1
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="font-bold text-5xl md:text-[52px] text-black text-center"
      >
        ¿Qué te preocupa de tu salud dental?
      </motion.h1>

      <motion.p
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.2 }}
        className="text-base/7 text-slate-500 max-w-2xl text-center mt-4"
      >
        Cuéntanos qué te ocurre y te orientamos sin compromiso. Nuestro equipo
        cuenta con más de 40 años de experiencia clínica.
      </motion.p>

      {/* CAROUSEL CONTAINER */}
      <div className="relative w-full max-w-7xl mt-10 px-4">
        <div
          className="relative"
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
        >
          {/* NAVIGATION BUTTONS */}
          <button
            onClick={handlePrev}
            className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-4 z-10 bg-white hover:bg-gray-50 rounded-full p-2 shadow-lg border border-gray-200 transition-all duration-300 hover:scale-110 disabled:opacity-50 disabled:cursor-not-allowed"
            aria-label="Previous"
          >
            <TbArrowLeft className="w-6 h-6 text-gray-700" />
          </button>

          <button
            onClick={handleNext}
            className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-4 z-10 bg-white hover:bg-gray-50 rounded-full p-2 shadow-lg border border-gray-200 transition-all duration-300 hover:scale-110 disabled:opacity-50 disabled:cursor-not-allowed"
            aria-label="Next"
          >
            <TbArrowRight className="w-6 h-6 text-gray-700" />
          </button>

          {/* CAROUSEL TRACK */}
          <div className="overflow-hidden px-2">
            <AnimatePresence initial={false} custom={direction} mode="wait">
              <motion.div
                key={currentIndex}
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
                className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 px-6"
              >
                {PatientProblems.slice(
                  currentIndex,
                  currentIndex + cardsPerView,
                ).map((problem) => {
                  const relatedServices = getRelatedServices(
                    problem.relatedServiceIds,
                  );

                  return (
                    <div key={problem.id} className="flex flex-col h-90">
                      <div className="flex flex-col h-full bg-white   p-6  ">
                        <h2 className="font-semibold text-2xl text-black mb-4">
                          {problem.title}
                        </h2>

                        <p className="text-sm text-zinc-600 leading-relaxed">
                          {problem.description}
                        </p>

                        <div className="mt-6 space-y-3 flex-1">
                          <p className="text-xs font-semibold text-primary uppercase tracking-wide">
                            Soluciones disponibles:
                          </p>
                          {relatedServices.map((service) => (
                            <div
                              key={service!.id}
                              className="flex items-center gap-3"
                            >
                              <div className="w-1.5 h-1.5 rounded-full bg-primary shrink-0" />
                              <span className="text-sm text-zinc-700">
                                {service!.name}
                              </span>
                            </div>
                          ))}
                        </div>

                        <a
                          href={`${WHATSAPP_BASE}${encodeURIComponent(
                            problem.whatsappText,
                          )}`}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="mt-6 inline-block text-center px-5 py-3 rounded-full bg-primary text-white text-sm font-medium hover:bg-primary/90 transition-all duration-300 hover:shadow-lg hover:scale-105"
                        >
                          Consultar este caso
                        </a>
                      </div>
                    </div>
                  );
                })}
              </motion.div>
            </AnimatePresence>
          </div>

          {/* DOTS INDICATOR */}
          <div className="flex justify-center gap-2 mt-8">
            {Array.from({ length: maxIndex + 1 }).map((_, index) => (
              <button
                key={index}
                onClick={() => {
                  setDirection(index > currentIndex ? 1 : -1);
                  setCurrentIndex(index);
                }}
                className={`h-2 rounded-full transition-all duration-300 ${
                  index === currentIndex
                    ? "w-8 bg-primary"
                    : "w-2 bg-gray-300 hover:bg-gray-400"
                }`}
                aria-label={`Go to slide ${index + 1}`}
              />
            ))}
          </div>
        </div>
      </div>

      {/* GLOBAL CTA */}
      <motion.div
        initial={{ y: 20 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.6, delay: 0.4 }}
        className="flex  gap-4 pt-14"
      >
        <Link
          href="/service"
          className="px-4 py-3.5 rounded-full border-2 border-primary text-primary text-sm font-medium hover:bg-primary hover:text-white transition-all duration-300 hover:shadow-lg hover:scale-105 text-center"
        >
          Ver todos los tratamientos
        </Link>
      </motion.div>
    </section>
  );
};

export default ServicesHero;
