"use client";

import { motion } from "framer-motion";
import { useState } from "react";

export const VelocityText = () => {
  const [slow, setSlow] = useState(false);

  return (
     <motion.div

          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
        >
    <section className="w-full py-10 overflow-hidden">
      <div className="relative flex items-center">
        <motion.div
          onMouseEnter={() => setSlow(true)}
          onMouseLeave={() => setSlow(false)}
          animate={{
            x: ["0%", "-10%"], // ← solo recorre la mitad para que sea más lento
          }}
          transition={{
            duration: slow ? 25 : 12, // ← velocidad normal vs lenta
            ease: "linear",
            repeat: Infinity,
          }}
          className="whitespace-nowrap text-5xl md:text-7xl font-black uppercase text-primary"
        >
          LIMPIEZA DENTAL — BLANQUEAMIENTO — ORTODONCIA — IMPLANTES — ENDODONCIA — CARILLAS — EXTRACCIONES — PRÓTESIS — PERIODONCIA — ESTÉTICA DENTAL — LIMPIEZA DENTAL — BLANQUEAMIENTO — ORTODONCIA — IMPLANTES — ENDODONCIA — CARILLAS — EXTRACCIONES — PRÓTESIS — PERIODONCIA — ESTÉTICA DENTAL —
        </motion.div>
      </div>
    </section>
    </motion.div>
  );
};