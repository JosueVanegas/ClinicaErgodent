"use client";

import { motion } from "framer-motion";
import { useState } from "react";

export const VelocityText = () => {
  const [slow, setSlow] = useState(false);

  const text =
    "LIMPIEZA DENTAL * BLANQUEAMIENTO * ORTODONCIA * IMPLANTES * ENDODONCIA * CARILLAS * EXTRACCIONES * PRÓTESIS * PERIODONCIA * ESTÉTICA DENTAL * ";

  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8, ease: "easeOut" }}
    >
      <section className="w-full py-2 overflow-hidden">
        <div className="relative flex items-center">
          <motion.div
            className="flex whitespace-nowrap text-8xl font-black uppercase text-primary"
            onMouseEnter={() => setSlow(true)}
            onMouseLeave={() => setSlow(false)}
            animate={{
              x: ["0%", "-2%"], // ← mueve dos bloques completos
            }}
            transition={{
              duration: slow ? 25 : 12,
              ease: "linear",
              repeat: Infinity,
            }}
          >
            {/* Bloque 1 */}
            <span>{text.repeat(3)}</span>

            {/* Bloque 2 (duplicado para efecto infinito real) */}
            <span>{text.repeat(3)}</span>
          </motion.div>
        </div>
      </section>
    </motion.div>
  );
};