"use client";
import Employees from "@/lib/constants/Employees";
import { useState } from "react";
import { TbArrowRight, TbArrowLeft } from "react-icons/tb";

export default function Team() {
 

  const [index, setIndex] = useState(0);

  const next = () => setIndex((prev) => (prev + 1) % Employees.length);
  const prev = () => setIndex((prev) => (prev - 1 + Employees.length) % Employees.length);

  return (
    <section className="py-10 ">
      <div className="text-center mb-10">
        <h3 className="text-sm text-primary/80 font-semibold uppercase tracking-wide">
          Nuestro equipo de
        </h3>
        <h1 className="text-5xl font-bold text-black mt-1">
           Odontólogos
        </h1>
        <p className="text-gray-500 mt-3 max-w-xl mx-auto text-sm">
          Profesionales con experiencia.
        </p>
      </div>

      <div className="relative w-full h-100 py-10 flex justify-center items-center overflow-hidden">
        {Employees.map((doc, i) => {
          const isActive = i === index;
          const isPrev = i === (index - 1 + Employees.length) % Employees.length;
          const isNext = i === (index + 1) % Employees.length;

          let position = "translate-x-[200%] opacity-0 scale-75 z-0";

          if (isPrev) position = "-translate-x-40 opacity-80 scale-90 z-10";
          if (isNext) position = "translate-x-40 opacity-80 scale-90 z-10";
          if (isActive) position = "translate-x-0 opacity-100 scale-110 z-20";

          return (
            <div
              key={i}
              className={`
                absolute transition-all duration-500 ease-[cubic-bezier(.4,0,.2,1)]
                ${position}
              `}
            >
              <div className="bg-white rounded-2xl p-6 w-72 h-88 shadow-md border border-blue-100">
                <img
                  src={doc.image}
                  alt={doc.name}
                  className="w-24 h-24 mx-auto rounded-full object-cover shadow-sm mb-3"
                />
                <h2 className="text-lg font-semibold text-gray-900 text-center">
                  {doc.name}
                </h2>
                <p className="text-primary/80 text-xs font-medium text-center mb-4">
                  {doc.title}
                </p>

                <div className="space-y-2 text-xs text-gray-600">
                  {doc.recognitions.slice(0, 3).map((rec, k) => (
                    <p key={k} className="flex items-center gap-2">
                      <span className="size-2 rounded-full bg-primary flex items-center justify-center shrink-0"></span>
                      {rec}
                    </p>
                  ))}
                </div>
              </div>
            </div>
          );
        })}
      </div>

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
    </section>
  );
}
