"use client";

import { motion } from "framer-motion";
import { useForm } from "react-hook-form";

export default function ContactForm() {
  const phoneNumber = "34638662485"; // ← Cambia por el número de ergodent

  const {
    register,
    handleSubmit,
    watch,
    formState: { errors },
  } = useForm();

  // --- Fecha mínima: mañana ---
  const today = new Date();
  const tomorrow = new Date(today);
  tomorrow.setDate(today.getDate() + 1);

  const minDate = tomorrow.toISOString().split("T")[0];

  // --- Validación personalizada: no fines de semana ---
  const validateDate = (value: string) => {
    const date = new Date(value);
    const day = date.getDay(); // 0 = domingo, 6 = sábado

    if (day === 0 || day === 6) {
      return "No se permiten citas en fin de semana";
    }

    return true;
  };

  const onSubmit = (data: any) => {
   const text = `
*** Nueva solicitud desde la web de clinicaergodent.es ***

> Nombre: ${data.name}
> Email: ${data.email}
> Servicio: ${data.service}
> Fecha preferida: ${data.date}

Mensaje:
${data.message}

-------------------------
Formulario web Ergodent
`;


    const url = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(text)}`;
    window.open(url, "_blank");
  };

  return (
    <section className="py-24 px-6 md:px-20">
      {/* Header */}
      <div className="text-center mb-16">
        <h3 className="text-sm text-primary font-semibold uppercase tracking-wide">
          Contacto
        </h3>
        <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mt-1">
          Agenda tu consulta
        </h1>
        <p className="text-gray-500 mt-3 max-w-xl mx-auto text-sm">
          Estamos aquí para ayudarte. Envíanos tu consulta o solicita una cita.
        </p>
      </div>

      {/* Formulario */}
      <motion.form
        onSubmit={handleSubmit(onSubmit)}
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
        className="max-w-3xl mx-auto bg-white p-10 rounded-2xl shadow-md border border-gray-100"
      >
        <div className="grid md:grid-cols-2 gap-6">
          {/* Nombre */}
          <div>
            <label className="text-sm font-medium text-gray-700">Nombre</label>
            <input
              type="text"
              {...register("name", { required: "El nombre es obligatorio" })}
              className="w-full mt-1 p-3 border-b focus:border-b-primary"
              placeholder="Tu nombre"
            />
            {errors.name && (
              <p className="text-red-500 text-xs mt-1">{`${errors.name.message}`}</p>
            )}
          </div>

          {/* Email */}
          <div>
            <label className="text-sm font-medium text-gray-700">Email</label>
            <input
              type="email"
              {...register("email", {
                required: "El email es obligatorio",
                pattern: {
                  value: /\S+@\S+\.\S+/,
                  message: "Email inválido",
                },
              })}
              className="w-full mt-1 p-3 border-b focus:border-b-primary"
              placeholder="tu@email.com"
            />
            {errors.email && (
              <p className="text-red-500 text-xs mt-1">{`${errors.email.message}`}</p>
            )}
          </div>

          {/* Servicio */}
          <div>
            <label className="text-sm font-medium text-gray-700">Servicio</label>
            <select
              {...register("service", { required: "Selecciona un servicio" })}
              className="w-full mt-1 p-3 border-b focus:border-b-primary"
            >
              <option value="">Selecciona un servicio</option>
              <option>Estética dental</option>
              <option>Ortodoncia</option>
              <option>Implantes dentales</option>
              <option>Periodoncia</option>
              <option>Láser dental</option>
              <option>Otra (especificar)</option>
            </select>
            {errors.service && (
              <p className="text-red-500 text-xs mt-1">{`${errors.service.message}`}</p>
            )}
          </div>

          {/* Fecha */}
          <div>
            <label className="text-sm font-medium text-gray-700">
              Fecha preferida
            </label>
            <input
              type="date"
              min={minDate}
              {...register("date", {
                required: "Selecciona una fecha",
                validate: validateDate,
              })}
              className="w-full mt-1 p-3 border-b focus:border-b-primary"
            />
            {errors.date && (
              <p className="text-red-500 text-xs mt-1">{`${errors.date.message}`}</p>
            )}
          </div>
        </div>

        {/* Mensaje */}
        <div className="mt-6">
          <label className="text-sm font-medium text-gray-700">Mensaje</label>
          <textarea
            {...register("message", { required: "Escribe un mensaje" })}
            rows={5}
            className="w-full mt-1 p-3 border-b focus:border-b-primary"
            placeholder="Cuéntanos cómo podemos ayudarte"
          />
          {errors.message && (
            <p className="text-red-500 text-xs mt-1">{`${errors.message.message}`}</p>
          )}
        </div>

        {/* Botón */}
        <button
          type="submit"
          className="mt-8 w-full py-3 bg-primary text-white font-semibold rounded-lg hover:bg-primary/80 transition"
        >
          Enviar por WhatsApp
        </button>
      </motion.form>
    </section>
  );
}