"use client";

import Link from "next/link";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { TbArrowRight } from "react-icons/tb";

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
    whatsappText: "Hola, tengo sensibilidad dental y me gustaría saber cómo tratarla.",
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
    whatsappText: "Hola, necesito extraer las muelas del juicio. ¿Podrían valorar mi caso?",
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
    whatsappText: "Hola, tengo un diente roto y me gustaría saber cómo pueden repararlo.",
  },
];

const getRelatedServices = (serviceIds: string[]) =>
  serviceIds.map((id) => ServiceData.find((s) => s.id === id)).filter(Boolean);

const ServicesHero = () => {
  const [activeId, setActiveId] = useState(PatientProblems[0].id);
  const active =
    PatientProblems.find((p) => p.id === activeId) ?? PatientProblems[0];
  const relatedServices = getRelatedServices(active.relatedServiceIds);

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

      {/* SELECTOR */}
      <div className="w-full max-w-5xl mt-10 grid md:grid-cols-[280px_1fr] gap-6">
        {/* LISTA DE SÍNTOMAS */}
        <div className="flex md:flex-col gap-2 overflow-x-auto md:overflow-visible pb-2 md:pb-0 md:max-h-[420px] md:pr-2">
          {PatientProblems.map((problem) => (
            <button
              key={problem.id}
              onClick={() => setActiveId(problem.id)}
              className={`shrink-0 text-left px-4 py-3 rounded-xl text-sm font-medium transition-colors whitespace-nowrap md:whitespace-normal ${
                activeId === problem.id
                  ? "bg-primary text-white shadow-md"
                  : "bg-gray-50 text-gray-700 hover:bg-gray-100"
              }`}
            >
              {problem.title}
            </button>
          ))}
        </div>

        {/* DETALLE */}
        <div className="relative overflow-hidden bg-white rounded-2xl border border-gray-100 shadow-md p-8 min-h-80">
          <AnimatePresence mode="wait">
            <motion.div
              key={active.id}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.25 }}
            >
              <h2 className="font-semibold text-2xl text-black mb-4">
                {active.title}
              </h2>

              <p className="text-sm text-zinc-600 leading-relaxed">
                {active.description}
              </p>

              <div className="mt-6 space-y-3">
                <p className="text-xs font-semibold text-primary uppercase tracking-wide">
                  Soluciones disponibles:
                </p>
                <div className="flex flex-wrap gap-2">
                  {relatedServices.map((service) => (
                    <span
                      key={service!.id}
                      className="text-sm text-zinc-700 bg-primary/5 rounded-full px-4 py-2"
                    >
                      {service!.name}
                    </span>
                  ))}
                </div>
              </div>

              <a
                href={`${WHATSAPP_BASE}${encodeURIComponent(active.whatsappText)}`}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-8 inline-flex items-center gap-2 px-5 py-3 rounded-full bg-primary text-white text-sm font-medium hover:bg-primary/90 transition-all duration-300 hover:shadow-lg hover:scale-105"
              >
                Consultar este caso
                <TbArrowRight className="w-4 h-4" />
              </a>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>

      {/* GLOBAL CTA */}
      <motion.div
        initial={{ y: 20 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.6, delay: 0.4 }}
        className="flex gap-4 pt-14"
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
