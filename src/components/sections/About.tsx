"use client"
import { motion } from "framer-motion";
import Image from "next/image";
import { FaTooth } from "react-icons/fa"; 

export default function AboutSection(){
    return(
        <div className="bg-base-100 py-4">
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
      <div className="flex flex-col items-center justify-between gap-6 lg:flex-row lg:gap-20">
       
        <div className="w-full max-w-lg">
          <div className="space-y-4">
            <p className="text-primary text-sm font-medium uppercase">¿ Quines somos ?</p>
            <h2 className="text-base-content text-6xl font-bold ">
                Clínica Dental <div className="hidden   md:block">
  <span className="text-accent font-bold">ergo</span><span className="text-gray-800  font-bold pl-1">dent</span>
</div>
            </h2>
            <p className="text-slate-500  text-sm">
           Ergodent es una clínica dental con más de 35 años de experiencia en el cuidado bucal. Nos preocupamos por la salud y la estética dental de nuestros pacientes, ofreciendo tratamientos personalizados y de calidad.
            </p>
          </div>

          <div className="mt-11 flex flex-col gap-6">
            <ul className="text-base-content space-y-6 text-lg font-medium">
              <li className="flex flex-col items-start space-x-2">
                <span className="icon-[tabler--circle-check] size-6 rtl:rotate-y-180"></span>
                <span className="flex items-center gap-2"><FaTooth className="text-xs text-primary/80" />Siempre disponibles </span>
                <p className="text-xs text-slate-500">De lunes a viernes, de 10 a 20h sin interrupción. Y si hay una urgencia, te atendemos en el día. También puedes escribirnos por WhatsApp: respondemos.</p>
              </li>
        <li className="flex flex-col items-start space-x-2">
                <span className="icon-[tabler--circle-check] size-6 rtl:rotate-y-180"></span>
                <span className="flex items-center gap-2"><FaTooth className="text-xs text-primary/80" />Un ambiente que da confianza </span>
                <p className="text-xs text-slate-500">Desde la entrada hasta el sillón, aquí se respira calma. Te recibimos con cercanía, sin protocolos fríos, porque queremos que te sientas en buenas manos.
</p>
              </li>
              <li className="flex flex-col items-start space-x-2">
                <span className="icon-[tabler--circle-check] size-6 rtl:rotate-y-180"></span>
                <span className="flex items-center gap-2"><FaTooth className="text-xs text-primary/80" />Atención que no corre </span>
                <p className="text-xs text-slate-500">No hacemos tratamientos en serie. Nos tomamos el tiempo que necesitas, aunque eso signifique alargar una visita o darte una explicación más.</p>
              </li>
            </ul>
          </div>
        </div>


        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}

          className="w-full max-w-lg"
        >
          <Image
            src="/gallery/gallery-001.jpeg"
            alt="Porque nosotros"
            width={500}
            height={200}
            className="w-full h-[520px] object-cover rounded-lg"
          />
        </motion.div>
      </div>
    </div>
  </div>
    )
}