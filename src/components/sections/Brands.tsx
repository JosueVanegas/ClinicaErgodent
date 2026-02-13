"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { TbCreditCard, TbShieldCheck, TbCalendar } from "react-icons/tb";

export default function Brands() {
  return (
    <section className="py-20 px-4 bg-gradient-to-b from-blue-50/30 to-white">
      <div className="max-w-7xl mx-auto">
        {/* Header Principal */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-black">
            Facilidades de pago
          </h2>
          <p className="text-slate-600 mt-4 max-w-2xl mx-auto">
            Trabajamos con seguros dentales y ofrecemos opciones de financiación
            flexibles
          </p>
          <div className="w-20 h-1 bg-primary rounded-full mx-auto mt-6" />
        </motion.div>

        <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto">
          {/* Card de Seguros */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="bg-white rounded-2xl border-2 border-blue-100 p-8 shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-1"
          >
            <div className="flex items-center gap-3 mb-6">
              <div className="w-12 h-12 rounded-full bg-blue-100 flex items-center justify-center">
                <TbShieldCheck className="w-6 h-6 text-primary" />
              </div>
              <h3 className="text-2xl font-bold text-black">
                Seguros dentales
              </h3>
            </div>

            <p className="text-sm text-slate-600 mb-8">
              Trabajamos con los principales seguros dentales. Consulta tu
              cobertura con nosotros.
            </p>

            {/* Logos de seguros */}
            <div className="space-y-4">
              <div className="bg-gray-50 rounded-xl p-6 flex items-center justify-center hover:bg-gray-100 transition-colors border border-gray-200">
                <div className="relative h-16 w-48">
                  <Image
                    src="/brands/giradental.png"
                    alt="Gira Dental"
                    fill
                    className="object-contain"
                  />
                </div>
              </div>

              <div className="bg-gray-50 rounded-xl p-6 flex items-center justify-center hover:bg-gray-100 transition-colors border border-gray-200">
                <div className="relative h-16 w-48">
                  <Image
                    src="/brands/segurosatocha.png"
                    alt="Seguros Atocha"
                    fill
                    className="object-contain"
                  />
                </div>
              </div>
            </div>
          </motion.div>

          {/* Card de Financiación */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="bg-gradient-to-br from-primary to-primary rounded-2xl p-8 shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-1 text-white"
          >
            <div className="flex items-center gap-3 mb-6">
              <div className="w-12 h-12 rounded-full bg-white/20 flex items-center justify-center">
                <TbCreditCard className="w-6 h-6 text-white" />
              </div>
              <h3 className="text-2xl font-bold">Financiación</h3>
            </div>

            <div className="mb-8">
              <p className="text-3xl font-bold mb-2">
                Hasta 24 meses
                <span className="block text-xl font-normal mt-1 text-white/90">
                  sin intereses
                </span>
              </p>
            </div>

            <div className="space-y-4">
              <div className="flex items-start gap-3 bg-white/10 rounded-lg p-4 backdrop-blur-sm">
                <TbCalendar className="w-5 h-5 shrink-0 mt-0.5" />
                <div>
                  <p className="font-semibold text-sm">
                    Financia tu tratamiento
                  </p>
                  <p className="text-sm text-white/80 mt-1">
                    Paga cómodamente en cuotas mensuales
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3 bg-white/10 rounded-lg p-4 backdrop-blur-sm">
                <TbShieldCheck className="w-5 h-5 shrink-0 mt-0.5" />
                <div>
                  <p className="font-semibold text-sm">Sin sorpresas</p>
                  <p className="text-sm text-white/80 mt-1">
                    0% de interés en financiaciones hasta 24 meses
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3 bg-white/10 rounded-lg p-4 backdrop-blur-sm">
                <TbCreditCard className="w-5 h-5 shrink-0 mt-0.5" />
                <div>
                  <p className="font-semibold text-sm">Aprobación rápida</p>
                  <p className="text-sm text-white/80 mt-1">
                    Respuesta inmediata a tu solicitud
                  </p>
                </div>
              </div>
            </div>

            <div className="mt-6 pt-6 border-t border-white/20">
              <p className="text-xs text-white/70 text-center">
                Consulta condiciones y disponibilidad en clínica
              </p>
            </div>
          </motion.div>
        </div>

        {/* Footer informativo */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="text-center mt-12"
        >
          <p className="text-sm text-slate-500">
            ¿Tienes dudas sobre pagos o seguros?{" "}
            <a
              href={`https://wa.me/34638662485?text=${encodeURIComponent(
                "Hola, me gustaría información sobre opciones de pago y seguros.",
              )}`}
              target="_blank"
              rel="noopener noreferrer"
              className="text-primary font-semibold hover:underline"
            >
              Contáctanos
            </a>
          </p>
        </motion.div>
      </div>
    </section>
  );
}
