"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import CalendarModal from "@/components/global/Calendar";
import Link from "next/link";
import ContactHero from "@/components/sections/ContactHero";
import Team from "@/components/sections/Team";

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
      <section className="flex items-center justify-center  px-6 my-5 md:my-10 ">

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="flex flex-col justify-center gap-10  max-w-7xl   text-start mb-20"
        >
         <div>
           <h1 className="md:text-7xl text-4xl font-bold text-primary">
            Agenda tu cita 
          </h1>

          <p className="mt-4 text-gray-600 text-lg">
            Cuida tu sonrisa con nuestros especialistas.
            <br />
            Reserva tu cita en menos de un minuto.
          </p>

          <ul className="mt-6 space-y-2 text-gray-500 text-start text-sm">
            <li>✔ Atención profesional</li>
            <li>✔ Horarios flexibles</li>
            <li>✔ Confirmación inmediata</li>
          </ul>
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
         </div>
          {/* Reservar */}
     
         <div className="flex flex-col items-center justify-end gap-2 max-w-lg">
            <button
            onClick={() => {
              setOpen(true);
              setShowInfo(false);
            }}
            className=" w-full rounded-xl bg-primary px-16 py-4 text-white font-semibold hover:bg-primary/80 cursor-pointer transition"
          >
            Reservar cita
          </button>
 <Link
            href="https://wa.me/34638662485?text=Hola,%20quiero%20pedir%20cita%20dental."
            className=" w-full rounded-xl bg-green-500 border border-green-500 text-center px-16 py-4 text-primary font-semibold hover:bg-green-500/80 transition"
          >
            pedir cita por whatsapp
          </Link>
          {/* Compartir */}
          <button
            onClick={handleShare}
            className=" w-full rounded-xl border border-primary px-16 py-4 text-primary font-semibold hover:bg-primary/5 transition"
          >
            Invitar / Compartir
          </button>
        </div>
        </motion.div>
      </section>
      <Team></Team>
            <ContactHero></ContactHero>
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
