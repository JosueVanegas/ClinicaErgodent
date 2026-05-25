"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import {
  FaCalendarCheck,
  FaWhatsapp,
  FaShieldAlt,
  FaStar,
  FaUserMd,
  FaExternalLinkAlt,
} from "react-icons/fa";

const DOCTORALIA_URL =
  "https://www.doctoralia.es/clinicas/clinica-ergodent?prevent-patient-app-banner=true&rwg_token=AFd1xnF5QmDgz7c2sEdBEjl2XidUXWEdqyKRHD75Vb3SpQjTqM1y5mxxqjYk4GdbZKhlPxQzuZex57MoVyo3Ev4nBjRuPtG7mA%3D%3D#highlight-calendar";
const WHATSAPP_NUMBER = "34638662485";

const benefits = [
  {
    icon: <FaCalendarCheck />,
    text: "Confirmación instantánea de tu cita",
  },
  {
    icon: <FaShieldAlt />,
    text: "Plataforma segura y verificada",
  },
  {
    icon: <FaStar />,
    text: "Lee opiniones de otros pacientes",
  },
  {
    icon: <FaUserMd />,
    text: "Elige especialista y horario disponible",
  },
];

export default function DoctoraliaBooking() {
  return (
    <section className="px-4 mt-10 mb-32 md:mt-20 flex justify-center">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="max-w-6xl w-full grid md:grid-cols-2 gap-14 items-center"
      >
        {/* Texto */}
        <div>
          <h1 className="text-4xl md:text-6xl font-bold text-primary">
            Solicita tu cita
          </h1>

          <p className="mt-4 text-gray-600 text-lg leading-relaxed">
            Reserva en tiempo real a través de{" "}
            <span className="text-primary font-semibold">Doctoralia</span>, la
            plataforma de salud más usada en España. Elige el horario que mejor
            te venga sin esperas.
          </p>

          <ul className="mt-8 space-y-4">
            {benefits.map((b, i) => (
              <motion.li
                key={i}
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.15 * i + 0.3 }}
                className="flex items-center gap-3 text-gray-600"
              >
                <span className="text-primary text-lg flex-shrink-0">
                  {b.icon}
                </span>
                <span className="text-sm">{b.text}</span>
              </motion.li>
            ))}
          </ul>

          <p className="mt-6 text-xs text-gray-400">
            La disponibilidad mostrada en Doctoralia está sincronizada con la
            agenda real de la clínica.
          </p>
        </div>

        {/* Tarjeta de reserva */}
        <div className="bg-white rounded-3xl shadow-xl p-8 space-y-6">
          <div className="text-center space-y-2">
            <div className="w-16 h-16 bg-primary/10 rounded-2xl flex items-center justify-center mx-auto">
              <FaCalendarCheck className="text-primary text-2xl" />
            </div>
            <h2 className="text-2xl font-bold text-gray-800">
              Reservar cita online
            </h2>
            <p className="text-gray-500 text-sm">
              Selecciona tu horario directamente en el calendario de la clínica
            </p>
          </div>

          {/* Badge Doctoralia */}
          <div className="flex items-center justify-center gap-2 bg-emerald-50 border border-emerald-200 rounded-xl py-3 px-4">
            <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
            <span className="text-emerald-700 text-sm font-medium">
              Agenda disponible en Doctoralia
            </span>
          </div>

          <Link
            href={DOCTORALIA_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-center gap-2 w-full py-4 rounded-full bg-primary text-white font-semibold hover:bg-primary/80 transition shadow-md"
          >
            <FaCalendarCheck />
            Pedir cita en Doctoralia
            <FaExternalLinkAlt className="text-xs opacity-70" />
          </Link>

          <div className="relative">
            <div className="absolute inset-0 flex items-center">
              <div className="w-full border-t border-gray-200" />
            </div>
            <div className="relative flex justify-center text-sm">
              <span className="px-4 bg-white text-gray-400">
                o si prefieres hablar con nosotros
              </span>
            </div>
          </div>

          <Link
            href={`https://wa.me/${WHATSAPP_NUMBER}`}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-center gap-2 w-full py-4 rounded-full bg-white text-gray-700 border border-gray-300 font-semibold hover:bg-gray-50 transition"
          >
            <FaWhatsapp className="text-green-500 text-xl" />
            Contactar por WhatsApp
          </Link>

          <p className="text-xs text-center text-gray-400">
            Atendemos por WhatsApp en horario de clínica.
          </p>
        </div>
      </motion.div>
    </section>
  );
}
