"use client";

import { motion, AnimatePresence } from "framer-motion";

interface Props {
  open: boolean;
  onClose: () => void;
}

export default function CalendarModal({ open, onClose }: Props) {
  return (
    <AnimatePresence>
      {open && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 z-40 bg-black/40 backdrop-blur-md"
          />

          {/* Modal wrapper */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 40 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-50 flex items-end md:items-center justify-center  p-0 md:p-4"
          >
            <div
              className="
                relative w-full 
                h-dvh md:h-[85vh]
                max-w-full md:max-w-4xl
                rounded-t-2xl md:rounded-2xl pt-5
                bg-white shadow-xl overflow-hidden
              "
            >
              {/* Header */}
              <div className="sticky top-0 z-10 flex items-center justify-between px-4 py-3 border-b bg-white">
                <h2 className="text-base md:text-lg font-semibold">
                  Reserva tu cita
                </h2>
                <button
                  onClick={onClose}
                  className="rounded-lg px-4 py-2 text-sm bg-neutral-100 hover:bg-neutral-200 transition"
                >
                  Cerrar
                </button>
              </div>

              {/* Calendar */}
              <iframe
                src="https://calendar.app.google/S3NDBStN6AY19fEC7"
                className="w-full h-[calc(100%-56px)] border-0"
                loading="lazy"
              />
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
