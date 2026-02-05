"use client";

import { useEffect, useState, useRef } from "react";
import { motion, useInView } from "framer-motion";

export default function StatsSection() {
  return (
    <section className="w-full bg-white py-10">
      <div className="max-w-6xl mx-auto px-6 grid grid-cols-1 md:grid-cols-2 gap-12 text-center">
        
        <StatItem prelabel="+ " number={40} label="Años de experiencia" />
        <StatItem number={100} postlabel="%" label="Clientes satisfechos" />
        <StatItem number={24} postlabel="/7" label="Atención de urgencias" />
<StatItem number={4} postlabel=".7/5" label="Puntuación media ⭐" />

      </div>
    </section>
  );
}

function StatItem({ prelabel, number, postlabel, label }: { prelabel?: string; number: number; postlabel?: string; label: string }) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true }); // ← solo una vez
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!isInView) return;

    let start = 0;
    const end = number;
    const duration = 1200; // 1.5s
    const increment = end / (duration / 16);

    const counter = setInterval(() => {
      start += increment;
      if (start >= end) {
        start = end;
        clearInterval(counter);
      }
      setCount(Math.floor(start));
    }, 16);

    return () => clearInterval(counter);
  }, [isInView, number]);

  return (
    <div ref={ref} className="flex flex-col items-center">
      <motion.span
        initial={{ opacity: 0, y: 20 }}
        animate={isInView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.6 }}
        className="text-7xl font-bold text-black"
      >
      {prelabel}{count}{postlabel}
      </motion.span>

      <motion.p
        initial={{ opacity: 0 }}
        animate={isInView ? { opacity: 1 } : {}}
        transition={{ delay: 0.3 }}
        className="mt-2 text-slate-500 text-lg font-medium"
      >
        {label}
      </motion.p>
    </div>
  );
}