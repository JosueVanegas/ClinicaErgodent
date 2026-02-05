"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import Image from "next/image";
import { TbArrowLeft, TbArrowRight } from "react-icons/tb";

const promos = [
  { id: 1, image: "/promo/consulta.png", alt: "Consulta" },
  { id: 2, image: "/promo/protesis.png", alt: "Prótesis" },
  { id: 3, image: "/promo/ortodoncia.png", alt: "Ortodoncia" },
];

export default function PromoBannerCarousel() {
  const [index, setIndex] = useState(0);

  const next = () => setIndex((i) => (i + 1) % promos.length);
  const prev = () => setIndex((i) => (i - 1 + promos.length) % promos.length);

  return (
    <section className="py-16 px-6 bg-white">
      <div className="max-w-6xl mx-auto relative">

        {/* Texto que te gustaba */}
        <div className="flex flex-col items-center justify-center mb-6">
          <p className="text-primary text-sm font-medium uppercase">
            no te pierdas nuestras
          </p>
          <h2 className="text-4xl md:text-5xl font-bold text-black mt-3">
            Promociones
          </h2>
        </div>

        {/* Banner */}
        <div className="relative overflow-hidden">
          <AnimatePresence mode="wait">
            <motion.div
              key={promos[index].id}
              initial={{ opacity: 0.2 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0.2 }}
              transition={{ duration: 0.3 }}
              className="
                relative 
                w-full 
                h-[250px]
                sm:h-[450px]
                md:h-[520px]
                flex 
                items-center 
                justify-center
              "
            >
              <Image
                src={promos[index].image}
                alt={promos[index].alt}
                fill
                className="object-contain"
                priority
              />
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Controles minimalistas */}
             
<div className="flex justify-center gap-4 my-10">
        <button
          onClick={prev}
          className="p-3 rounded-full bg-gray-200 hover:bg-gray-300 transition cursor-pointer"
        >
          <TbArrowLeft size={20} />
        </button>
        <button
          onClick={next}
          className="p-3 rounded-full bg-primary text-white hover:bg-primary/80 transition cursor-pointer"
        >
          <TbArrowRight size={20} />
        </button>
      </div>

      </div>
    </section>
  );
}