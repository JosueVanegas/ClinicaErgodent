"use client";

import { useState } from "react";

const faqs = [
  {
    question: "¿Cuánto tarda en estar lista mi página web?",
    answer:
      "El tiempo depende del tipo de proyecto. Una web básica suele tardar entre 1 y 2 semanas. Una web profesional o con funcionalidades avanzadas puede tardar entre 5 y 7 semanas. Todo depende de la rapidez con la que recibamos el contenido y aprobaciones.",
  },
  {
    question: "¿Trabajas con WordPress o plantillas?",
    answer:
      "No. Todas las webs que desarrollo son 100% personalizadas y creadas desde cero. No uso WordPress, Wix ni plantillas. Esto garantiza velocidad, seguridad, diseño único y total flexibilidad.",
  },
  {
    question: "¿Qué incluye el precio de una web?",
    answer:
      "Incluye diseño personalizado, desarrollo a medida, adaptación a móviles, optimización de velocidad, SEO técnico básico, integración de formularios y publicación en tu dominio. También incluyo soporte inicial tras la entrega.",
  },
  {
    question: "¿Qué pagos recurrentes existen?",
    answer:
      "Toda web necesita hosting, base de datos, correo profesional y dominio. El hosting y los servicios técnicos se pagan mensualmente, y el dominio se renueva una vez al año. Yo gestiono todo para que no tengas que preocuparte por nada.",
  },
  {
    question: "¿Puedo pedir cambios una vez entregada la web?",
    answer:
      "Sí. Incluyo rondas de revisión durante el desarrollo. Una vez entregada, puedes solicitar cambios adicionales cuando los necesites, con coste según el tipo de modificación.",
  },
  {
    question: "¿Necesito tener textos o fotos preparados?",
    answer:
      "Si ya tienes textos y fotos, perfecto. Si no, puedo ayudarte con redacción, selección de imágenes o incluso branding completo. Todo depende de lo que necesite tu proyecto.",
  }
];

export default function FAQAccordion() {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  const toggle = (index: number) => {
    setActiveIndex((prev) => (prev === index ? null : index));
  };

  return (
    <div className="max-w-7xl mx-auto px-6 mt-10">
      <h2 className="text-4xl font-bold mb-8 text-center">Preguntas frecuentes</h2>
      <div className="space-y-1">
        {faqs.map((faq, index) => {
          const isOpen = index === activeIndex;
          return (
            <div key={index} className="border border-gray-200 rounded-md overflow-hidden">
              <button
                className="w-full text-left px-5 py-8 flex justify-between items-center bg-white hover:bg-gray-50 transition"
                onClick={() => toggle(index)}
              >
                <span className="text-gray-900 font-medium">{faq.question}</span>
                <svg
                  className={`w-5 h-5 transform transition-transform ${
                    isOpen ? "rotate-180" : ""
                  }`}
                  viewBox="0 0 20 20"
                  fill="currentColor"
                >
                  <path
                    fillRule="evenodd"
                    d="M5.23 7.21a.75.75 0 011.06.02L10 10.94l3.71-3.71a.75.75 0 111.06 1.06l-4.24 4.25a.75.75 0 01-1.06 0L5.21 8.27a.75.75 0 01.02-1.06z"
                    clipRule="evenodd"
                  />
                </svg>
              </button>

              <div
                className={`grid transition-all duration-300 text-sm text-gray-700 ${
                  isOpen ? "grid-rows-[1fr] py-3 px-5" : "grid-rows-[0fr] px-5"
                }`}
              >
                <div className="overflow-hidden">
                  <p>{faq.answer}</p>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}