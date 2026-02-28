"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import Link from "next/link";
const CLINIC_HOURS: Record<number, { start: string; end: string }[]> = {
  1: [
    // Lunes
    { start: "10:00", end: "13:00" },
    { start: "15:00", end: "20:00" },
  ],
  2: [
    // Martes
    { start: "10:00", end: "13:00" },
    { start: "15:00", end: "20:00" },
  ],
  3: [
    // Miércoles
    { start: "10:00", end: "16:00" },
  ],
  4: [
    // Jueves
    { start: "10:00", end: "13:00" },
    { start: "15:00", end: "20:00" },
  ],
  5: [
    // Viernes
    { start: "10:00", end: "16:00" },
  ],
  // 0 Domingo ❌
  // 6 Sábado ❌
};

export default function Cita() {
  const WHATSAPP_NUMBER = "34638662485";
  const [availableTimes, setAvailableTimes] = useState<string[]>([]);

  const [form, setForm] = useState({
    name: "",
    email: "",
    date: "",
    time: "",
    message: "",
  });

  const handleChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
    >,
  ) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!form.name || !form.email || !form.date || !form.time) return;

    const text = `
🦷 *Solicitud de cita – Clínica Ergodent*

👤 Nombre: ${form.name}
📞 Teléfono: ${form.email}

📅 Fecha deseada: ${form.date}
⏰ Hora aproximada: ${form.time}

💬 Mensaje:
${form.message || "—"}
`;

    const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
      text,
    )}`;

    window.open(url, "_blank");
  };
  const generateTimeSlots = (date: string) => {
    if (!date) return [];

    const day = new Date(date).getDay();
    const ranges = CLINIC_HOURS[day];
    if (!ranges) return [];

    const slots: string[] = [];

    ranges.forEach(({ start, end }) => {
      let [h, m] = start.split(":").map(Number);
      const [endH, endM] = end.split(":").map(Number);

      while (h < endH || (h === endH && m < endM)) {
        slots.push(
          `${h.toString().padStart(2, "0")}:${m.toString().padStart(2, "0")}`,
        );
        m += 30;
        if (m === 60) {
          m = 0;
          h++;
        }
      }
    });

    return slots;
  };

  return (
    <>
      <section className="px-4 mt-10 mb-32 md:mt-20 flex justify-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="max-w-6xl w-full grid md:grid-cols-2 gap-14 items-center"
        >
          {/* Texto */}
          <div>
            <h1 className="text-4xl md:text-6xl font-bold text-primary">
              Solicita tu cita
            </h1>

            <p className="mt-4 text-gray-600 text-lg">
              Indícanos cuándo te gustaría venir y
              <br />
              te confirmaremos disponibilidad por WhatsApp.
            </p>

            <ul className="mt-6 space-y-2 text-sm text-gray-500">
              <li>✔ Sin reservas automáticas</li>
              <li>✔ Confirmación personalizada</li>
              <li>✔ Atención cercana y flexible</li>
            </ul>

            <p className="mt-4 text-xs text-gray-400">
              La fecha y hora indicadas son orientativas. Nuestro equipo
              confirmará la disponibilidad.
            </p>
          </div>

          {/* Formulario */}
          <form
            onSubmit={handleSubmit}
            className="bg-white rounded-3xl shadow-xl p-8 space-y-5"
          >
            <input
              type="text"
              name="name"
              placeholder="Nombre completo"
              value={form.name}
              onChange={handleChange}
              className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:ring-2 focus:ring-primary"
              required
            />

            <input
              type="email"
              name="email"
              placeholder="Correo electrónico"
              value={form.email}
              onChange={handleChange}
              className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:ring-2 focus:ring-primary"
              required
            />

            <div className="grid grid-cols-2 gap-4">
              <input
                type="date"
                name="date"
                value={form.date}
                onChange={(e) => {
                  handleChange(e);
                  setAvailableTimes(generateTimeSlots(e.target.value));
                }}
                className="px-4 py-3 rounded-xl border border-gray-300 focus:ring-2 focus:ring-primary"
                required
              />

              <select
                name="time"
                value={form.time}
                onChange={handleChange}
                className="px-4 py-3 rounded-xl border border-gray-300 focus:ring-2 focus:ring-primary"
                required
              >
                <option value="">Hora deseada</option>
                {availableTimes.map((time) => (
                  <option key={time} value={time}>
                    {time}
                  </option>
                ))}
              </select>
            </div>
            <p className="mt-4 text-xs text-red-400">
              *Sábados y Domingos no disponibles.
            </p>
            <textarea
              name="message"
              rows={3}
              placeholder="Motivo de la consulta (opcional)"
              value={form.message}
              onChange={handleChange}
              className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:ring-2 focus:ring-primary resize-none"
            />

            <div className="flex flex-col justify-between gap-1">
              <button
                type="submit"
                className="w-full mt-4 py-4 rounded-full bg-primary text-white font-semibold hover:bg-primary/80 transition"
              >
                Enviar solicitud por WhatsApp
              </button>
              <p className="text-xs text-center text-gray-400">
                Se abrirá WhatsApp con tu solicitud preparada.
              </p>
              <Link
                href="https://calendar.app.google/7Vz26Rf56fRGDkoCA"
                type="button"
                className="w-full text-center mt-4 py-4 rounded-full bg-white text-primary border border-primary font-semibold "
              >
                Citarme por mi cuenta
              </Link>
              <p className="text-xs text-center text-gray-400">
                Se abrirá Google Calendar (necesitas una cuenta de Google).
              </p>
            </div>
          </form>
        </motion.div>
      </section>
    </>
  );
}
