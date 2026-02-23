"use client";
import { motion } from "framer-motion";
import { FaCalendarCheck } from "react-icons/fa";
import { SiRescuetime } from "react-icons/si";
import { MdSpatialAudioOff } from "react-icons/md";
import Link from "next/link";
export default function WhyChooseUs() {
  return (
    <div className="bg-base-100 py-8 sm:py-16 lg:py-10  overflow-hidden">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col items-center justify-between gap-6 lg:flex-row lg:gap-20">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="w-full max-w-lg "
          >
            <img src="/whyus.png" alt="Porque nosotros" className="w-full " />
          </motion.div>
          <div className="w-full max-w-lg">
            <div className="space-y-2">
              <p className="text-primary text-sm font-medium uppercase">
                ¿ Porque escogernos ?
              </p>
              <h2 className="text-base-content text-5xl font-bold ">
                Los mejores en nuestro campo
              </h2>
              <p className="text-slate-500  text-sm">
                En Clínica Dental Ergodent no solo cuidamos bocas, también
                cuidamos personas. Y eso se siente. Nos conocen porque
                explicamos sin prisas, porque estamos cuando hace falta y porque
                aquí siempre te vas sabiendo que te han escuchado.
              </p>
            </div>

            <div className="mt-11 flex flex-col gap-2">
              <ul className="text-base-content  text-lg font-medium">
                <li className="flex flex-col items-start space-x-2">
                  <span className="icon-[tabler--circle-check] size-6 rtl:rotate-y-180"></span>
                  <span className="flex items-center gap-2">
                    <FaCalendarCheck className="text-xs text-primary/80" />
                    Siempre disponibles{" "}
                  </span>
                  <p className="text-xs text-slate-500">
                    De lunes a viernes, de 10 a 20h sin interrupción. Y si hay
                    una urgencia, te atendemos en el día. También puedes
                    escribirnos por WhatsApp: respondemos.
                  </p>
                </li>
                <li className="flex flex-col items-start space-x-2">
                  <span className="icon-[tabler--circle-check] size-6 rtl:rotate-y-180"></span>
                  <span className="flex items-center gap-2">
                    <MdSpatialAudioOff className="text-md text-primary/80" />
                    Un ambiente que da confianza{" "}
                  </span>
                  <p className="text-xs text-slate-500">
                    Desde la entrada hasta el sillón, aquí se respira calma. Te
                    recibimos con cercanía, sin protocolos fríos, porque
                    queremos que te sientas en buenas manos.
                  </p>
                </li>
                <li className="flex flex-col items-start space-x-2">
                  <span className="icon-[tabler--circle-check] size-6 rtl:rotate-y-180"></span>
                  <span className="flex items-center gap-2">
                    <SiRescuetime className="text-xs text-primary/80" />
                    Atención que no corre{" "}
                  </span>
                  <p className="text-xs text-slate-500">
                    No hacemos tratamientos en serie. Nos tomamos el tiempo que
                    necesitas, aunque eso signifique alargar una visita o darte
                    una explicación más.
                  </p>
                </li>
              </ul>
              <Link
                href="/about"
                className="px-4 mt-4 py-3.5 rounded-full border-2 border-primary text-primary text-sm font-medium hover:bg-primary hover:text-white  text-center"
              >
                Saber más
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
