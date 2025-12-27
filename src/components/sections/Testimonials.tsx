"use client";

import { motion, useInView, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";

export default function TestimonialsSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  const testimonials = [
    {
      name: "María López",
      text: "Un trato excepcional. Me explicaron todo con claridad y el resultado fue mejor de lo que esperaba.",
    },
    {
      name: "Carlos Fernández",
      text: "Profesionales de verdad. La clínica es moderna, limpia y el servicio impecable.",
    },
    {
      name: "Ana García",
      text: "Tenía miedo al dentista, pero aquí me sentí segura desde el primer momento. 100% recomendados.",
    },
    {
      name: "María López",
      text: "Un trato excepcional. Me explicaron todo con claridad y el resultado fue mejor de lo que esperaba.",
    },
    {
      name: "Carlos Fernández",
      text: "Profesionales de verdad. La clínica es moderna, limpia y el servicio impecable.",
    },
    {
      name: "Ana García",
      text: "Tenía miedo al dentista, pero aquí me sentí segura desde el primer momento. 100% recomendados.",
    },
  ];

  return (
    <section className="w-full py-28" ref={ref}>
      <div className="max-w-6xl mx-auto px-6 text-center">
        
        {/* Título */}
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-4xl md:text-5xl font-bold text-primary"
        >
          Lo que dicen nuestros pacientes
        </motion.h2>

        <motion.p
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ delay: 0.2 }}
          className="mt-4 text-gray-600 text-lg"
        >
          Experiencias reales, resultados reales.
        </motion.p>

        {/* Grid con efecto parallax */}
        <div className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-10">
          {testimonials.map((t, i) => (
            <ParallaxCard key={i} index={i} isInView={isInView} {...t} />
          ))}
        </div>
      </div>
    </section>
  );
}

/* Tarjeta con efecto parallax */
function ParallaxCard({ name, text, index, isInView }:{name:string,text:string,index:number,isInView:boolean}) {
  const cardRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: cardRef,
    offset: ["start end", "end start"],
  });

  // Movimiento vertical suave
  const y = useTransform(scrollYProgress, [0, 1], [30, -30]);

  return (
    <motion.div
      ref={cardRef}
      style={{ y }}
      initial={{ opacity: 0, y: 40 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.6, delay: index * 0.2 }}
      className="
        bg-white/80 backdrop-blur-xl border border-white/60 
        shadow-lg rounded-2xl p-8 text-left
      "
    >
      <p className="text-gray-700 leading-relaxed">{text}</p>

      <div className="mt-6 flex items-center gap-3">
        <div className="w-12 h-12 rounded-full bg-primary/20 flex items-center justify-center text-primary font-bold">
          {name.charAt(0)}
        </div>
        <span className="font-semibold text-primary">{name}</span>
      </div>
    </motion.div>
  );
}