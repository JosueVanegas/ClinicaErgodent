"use client";

import { FaWhatsapp } from "react-icons/fa";
import { motion, AnimatePresence } from "framer-motion";
import { useEffect, useState } from "react";

const WhatsAppButton = () => {
  const [showInitialTip, setShowInitialTip] = useState(true);
  const [hovered, setHovered] = useState(false);

  useEffect(() => {
    // Ocultar tooltip inicial después de 3 segundos
    const timer = setTimeout(() => setShowInitialTip(false), 3000);
    return () => clearTimeout(timer);
  }, []);

  return (
    <div className="fixed md:bottom-6 bottom-28 right-6 z-50">
      <motion.a
        href="https://wa.me/34638662485"
        target="_blank"
        rel="noopener noreferrer"
        className="relative flex items-center justify-center w-14 h-14 md:w-18 md:h-18 bg-[#25D366] text-white rounded-full shadow-lg"
        onHoverStart={() => setHovered(true)}
        onHoverEnd={() => setHovered(false)}
        initial={{ scale: 1 }}
        whileHover={{ scale: 1.1 }}
      >
        {/* Tooltip inicial animado */}
        <AnimatePresence>
          {showInitialTip && (
            <motion.div
              key="initial"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 20 }}
              transition={{ duration: 0.6 }}
              className="absolute right-full top-1/2 -translate-y-1/2 mr-4 px-4 py-2 rounded-lg bg-black text-white text-sm whitespace-nowrap shadow-lg"
            >
              ¿dudas? ¡Escríbenos!
            </motion.div>
          )}
        </AnimatePresence>

        {/* Tooltip al hover después del inicial */}
        {!showInitialTip && hovered && (
          <motion.div
            key="hover"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: 20 }}
            transition={{ duration: 0.3 }}
            className="absolute right-full top-1/2 -translate-y-1/2 mr-4 px-4 py-2 rounded-lg bg-black text-white text-sm whitespace-nowrap shadow-lg pointer-events-none"
          >
            Escríbenos
          </motion.div>
        )}

        {/* Icono WhatsApp */}
        <div
          className="flex items-center justify-center"
        >
          <FaWhatsapp className="md:text-5xl text-4xl" />
        </div>
      </motion.a>
    </div>
  );
};

export default WhatsAppButton;
