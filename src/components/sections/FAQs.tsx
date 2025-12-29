"use client";
import { AiOutlinePlus } from "react-icons/ai"; 
import { AiOutlineMinus } from "react-icons/ai"; 
import { useState } from "react";
import faqs from "@/lib/constants/faqs";
export default function FAQAccordion() {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  const toggle = (index: number) => {
    setActiveIndex((prev) => (prev === index ? null : index));
  };

  return (
    <div className="bg-base-100 py-8 sm:py-16 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">

        {/* HEADER */}
        <div className="mb-12 space-y-4 text-center sm:mb-16 lg:mb-24">
          <h2 className="text-base-content text-2xl font-semibold  lg:text-4xl">
           Preguntas frecuentes
          </h2>
          <p className="text-slate-500  text-sm">
            Algunas preguntas que hacen nuestros clientes
          </p>
        </div>

        {/* ACCORDION */}
        <div className="accordion divide-gray-200 w-full divide-y">
          {faqs.map((faq, index) => {
            const isOpen = index === activeIndex;

            return (
              <div key={index} className="accordion-item">
                <button
                  onClick={() => toggle(index)}
                  className="accordion-toggle inline-flex items-center justify-between w-full py-4 text-start"
                >
                  <span className=" font-semibold text-md">
                    {faq.question}
                  </span>

               
                  <AiOutlinePlus
                    className={`icon-[tabler--plus] cursor-pointer text-base-content size-5 transition ${
                      isOpen ? "hidden" : "block"
                    }`}
               />
                  <AiOutlineMinus 
                    className={`icon-[tabler--minus] cursor-pointer text-base-content size-5 transition ${
                      isOpen ? "block" : "hidden"
                    }`}
                  />
                </button>

                {/* CONTENT */}
                <div
                  className={`accordion-content overflow-hidden transition-all duration-300 ${
                    isOpen ? "max-h-40 opacity-100" : "max-h-0 opacity-0"
                  }`}
                >
                  <div className="px-5 pb-4">
                    <p className="text-slate-500 text-sm">{faq.answer}</p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

      </div>
    </div>
  );
}