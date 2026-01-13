"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import CalendarModal from "@/components/global/Calendar";

export default function Cita() {
  const [open, setOpen] = useState(false);
  const [showInfo, setShowInfo] = useState(false);

  const handleShare = async () => {
    const shareData = {
      title: "Agenda tu cita dental",
      text: "Agenda tu cita dental de forma rápida y sencilla.",
      url: window.location.href,
    };

    try {
      if (navigator.share) {
        await navigator.share(shareData);
      } else {
        await navigator.clipboard.writeText(shareData.url);
        alert("Enlace copiado. Puedes compartirlo cuando quieras.");
      }
    } catch (error) {
      console.error("Error al compartir", error);
    }
  };

  return (
    <>
      <section className="flex items-center justify-center bg-white px-6 my-10 md:my-28">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="w-full max-w-xl rounded-2xl bg-white p-10 shadow-xl text-center"
        >
          <h1 className="md:text-6xl text-4xl font-bold text-primary">
            Agenda tu cita dental
          </h1>

          <p className="mt-4 text-gray-600 text-lg">
            Cuida tu sonrisa con nuestros especialistas.
            <br />
            Reserva tu cita en menos de un minuto.
          </p>

          <ul className="mt-6 space-y-2 text-gray-500 text-sm">
            <li>✔ Atención profesional</li>
            <li>✔ Horarios flexibles</li>
            <li>✔ Confirmación inmediata</li>
          </ul>

          {/* Reservar */}
          <button
            onClick={() => {
              setOpen(true);
              setShowInfo(false);
            }}
            className="mt-8 w-full rounded-xl bg-primary px-8 py-4 text-white font-semibold hover:bg-primary/80 cursor-pointer transition"
          >
            Reservar cita
          </button>

          {/* Compartir */}
          <button
            onClick={handleShare}
            className="mt-3 w-full rounded-xl border border-primary px-8 py-3 text-primary font-semibold hover:bg-primary/5 transition"
          >
            Invitar / Compartir
          </button>

          {/* Info previa */}
          <p className="mt-4 text-sm text-gray-500">
            Al finalizar la reserva recibirás un correo de confirmación.
          </p>

          {/* Info posterior */}
          {showInfo && (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="mt-6 rounded-xl bg-green-50 border border-green-200 p-4 text-sm text-green-800"
            >
              📧 Si completaste la reserva, revisa tu correo para confirmar tu cita.
              <br />
              Si no lo ves, revisa la carpeta de spam.
            </motion.div>
          )}
        </motion.div>
      </section>

      <CalendarModal
        open={open}
        onClose={() => {
          setOpen(false);
          setShowInfo(true);
        }}
      />
    </>
  );
}
