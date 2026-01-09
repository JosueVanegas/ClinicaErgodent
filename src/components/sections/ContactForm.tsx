"use client"; 
import { CiStethoscope } from "react-icons/ci"; 
import { AiOutlineUser,AiOutlineCalendar,AiOutlineClockCircle,AiOutlineMessage ,AiOutlineMail} from "react-icons/ai"; 
import { useState } from "react";

export default function ContactForm() {
  const clinicEmail = "clinicaergodent@gmail.com"; // CAMBIA ESTE EMAIL

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    service: "",
     serviceOther: "",
    date: "",
    time: "",
    message: "",
    terms: false,
  });

  const [errors, setErrors] = useState<Record<string, string>>({});
  const [availableTimes, setAvailableTimes] = useState<string[]>([]);

  // Horarios por día (1=Lunes, 2=Martes, etc.)
  const scheduleByDay: Record<number, string[]> = {
    1: [ // LUNES
      "10:00", "10:30", "11:00", "11:30", "12:00", "12:30", "13:00",
      "15:00", "15:30", "16:00", "16:30", "17:00", "17:30", "18:00",
      "18:30", "19:00", "19:30", "20:00",
    ],
    2: [ // MARTES
      "09:00", "09:30", "10:00", "10:30", "11:00", "11:30", "12:00",
      "16:00", "16:30", "17:00", "17:30", "18:00",
    ],
    3: [ // MIÉRCOLES
      "10:00", "10:30", "11:00", "11:30", "12:00",
      "15:00", "15:30", "16:00", "16:30", "17:00", "17:30",
    ],
    4: [ // JUEVES
      "09:00", "09:30", "10:00", "10:30", "11:00", "11:30", "12:00",
      "16:00", "16:30", "17:00", "17:30", "18:00",
    ],
    5: [ // VIERNES
      "10:00", "10:30", "11:00", "11:30", "12:00", "12:30",
    ],
  };

  // Obtener fecha mínima (mañana)
  const getMinDate = () => {
    const tomorrow = new Date();
    tomorrow.setDate(tomorrow.getDate() + 1);
    return tomorrow.toISOString().split('T')[0];
  };

  // Validar y manejar cambio de fecha
  const handleDateChange = (value: string) => {
    const newErrors = { ...errors };
    delete newErrors.date;
    delete newErrors.time;

    if (!value) {
      setErrors(newErrors);
      setFormData({ ...formData, date: "", time: "" });
      setAvailableTimes([]);
      return;
    }

    const selected = new Date(value + 'T00:00:00');
    const day = selected.getDay();

    // Validar que sea de lunes a viernes
    if (day === 0 || day === 6) {
      setErrors({ ...newErrors, date: "Solo atendemos de lunes a viernes" });
      setAvailableTimes([]);
      setFormData({ ...formData, date: "", time: "" });
      return;
    }

    // Cargar horarios disponibles
    const times = scheduleByDay[day] || [];
    setAvailableTimes(times);
    setFormData({ ...formData, date: value, time: "" });
    setErrors(newErrors);
  };

  // Manejar cambios en el formulario
  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value, type } = e.target;
    const newValue = type === "checkbox" ? (e.target as HTMLInputElement).checked : value;
    
    setFormData({ ...formData, [name]: newValue });
    
    // Limpiar error del campo
    if (errors[name]) {
      const newErrors = { ...errors };
      delete newErrors[name];
      setErrors(newErrors);
    }
  };

  // Validar formulario
  const validateForm = () => {
    const newErrors: Record<string, string> = {};

    if (!formData.name.trim()) newErrors.name = "El nombre es obligatorio";
    if (!formData.email.trim()) newErrors.email = "El email es obligatorio";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) newErrors.email = "Email inválido";
    if (!formData.date) newErrors.date = "Selecciona una fecha";
    if (!formData.time) newErrors.time = "Selecciona una hora";
    if (!formData.message.trim()) newErrors.message = "Escribe un mensaje";
    if (!formData.terms) newErrors.terms = "Debes aceptar los términos";
if (!formData.service) {
  newErrors.service = "Selecciona un servicio";
} else if (formData.service === "Otra" && !formData.serviceOther.trim()) {
  newErrors.serviceOther = "Especifica tu motivo";
}

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  // Enviar formulario
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!validateForm()) {
      return;
    }

    const subject = "Nueva solicitud desde clinicaergodent.es";
    const body = `
Nueva solicitud desde la web de clinicaergodent.es

Nombre: ${formData.name}
Email: ${formData.email}
Motivo de consulta: ${formData.service === "Otra" ? formData.serviceOther : formData.service}
Fecha preferida: ${formData.date}
Hora preferida: ${formData.time}

Mensaje:
${formData.message}
`;

    const mailtoUrl = `mailto:${clinicEmail}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    window.location.href = mailtoUrl;
  };

  return (
    <section className="min-h-screen py-16 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-gray-900 mb-3">
            Agenda tu consulta
          </h1>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Selecciona una fecha y hora disponibles. Atendemos de lunes a viernes.
          </p>
        </div>

        {/* Formulario */}
        <form onSubmit={handleSubmit} className="bg-white rounded-2xl shadow-xl p-8 space-y-6">
          <div className="grid md:grid-cols-2 gap-6">
            {/* Nombre */}
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                <AiOutlineUser className="w-4 h-4 inline mr-2" />
                Nombre completo
              </label>
              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleChange}
                className="w-full px-4 py-3 border-b-2 border-black focus:ring-2 focus:ring-cyan-500 focus:border-transparent transition"
                placeholder="Tu nombre"
              />
              {errors.name && <p className="text-red-500 text-sm mt-1">{errors.name}</p>}
            </div>

            {/* Email */}
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">
               <AiOutlineMail  className="w-4 h-4 inline mr-2" />
                Correo electrónico
              </label>
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                className="w-full px-4 py-3 border-b-2 border-black focus:ring-2 focus:ring-cyan-500 focus:border-transparent transition"
                placeholder="tu@email.com"
              />
              {errors.email && <p className="text-red-500 text-sm mt-1">{errors.email}</p>}
            </div>

            {/* Servicio */}
          <div className="md:col-span-2">
  <label className="block text-sm font-semibold text-gray-700 mb-2">
    <CiStethoscope className="w-4 h-4 inline mr-2" />
    Motivo de consulta
  </label>
  <select
    name="service"
    value={formData.service}
    onChange={handleChange}
    className="w-full px-4 py-3 border-b-2 border-black focus:ring-2 focus:ring-cyan-500 focus:border-transparent transition"
  >
    <option value="">Selecciona motivo de consulta</option>
    <option value="Limpieza dental">Limpieza dental</option>
    <option value="Revisión general">Revisión general</option>
    <option value="Dolor o molestia">Dolor o molestia</option>
    <option value="Estética dental">Estética dental</option>
    <option value="Ortodoncia">Ortodoncia (brackets o alineadores)</option>
    <option value="Implantes dentales">Implantes dentales</option>
    <option value="Periodoncia">Periodoncia (encías)</option>
    <option value="Láser dental">Láser dental</option>
    <option value="Prótesis dentales">Prótesis dentales</option>
    <option value="Blanqueamiento">Blanqueamiento dental</option>
    <option value="Otra">Otra (especificar)</option>
  </select>
  {formData.service === "Otra" && (
    <input
      type="text"
      name="serviceOther"
      placeholder="Especifica tu motivo"
      value={formData.serviceOther || ""}
      onChange={handleChange}
      className="mt-2 w-full px-4 py-2 border-b-2 border-black focus:ring-2 focus:ring-cyan-500 focus:border-transparent transition"
    />
  )}
  {errors.service && (
    <p className="text-red-500 text-sm mt-1">{errors.service}</p>
  )}
  {errors.serviceOther && <p className="text-red-500 text-sm mt-1">{errors.serviceOther}</p>}

</div>


            {/* Fecha */}
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">
               <AiOutlineCalendar  className="w-4 h-4 inline mr-2" />
                Fecha preferida
              </label>
              <input
                type="date"
                name="date"
                value={formData.date}
                onChange={(e) => handleDateChange(e.target.value)}
                min={getMinDate()}
                className="w-full px-4 py-3 border-b-2 border-black focus:ring-2 focus:ring-cyan-500 focus:border-transparent transition"
              />
              {errors.date && <p className="text-red-500 text-sm mt-1">{errors.date}</p>}
            </div>

            {/* Hora */}
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">
               <AiOutlineClockCircle className="w-4 h-4 inline mr-2" />
                Hora preferida
              </label>
              <select
                name="time"
                value={formData.time}
                onChange={handleChange}
                disabled={!formData.date || availableTimes.length === 0}
                className="w-full px-4 py-3 border-b-2 border-black focus:ring-2 focus:ring-cyan-500 focus:border-transparent transition disabled:bg-gray-100 disabled:cursor-not-allowed"
              >
                <option value="">
                  {formData.date ? "Selecciona una hora" : "Primero selecciona una fecha"}
                </option>
                {availableTimes.map((time) => (
                  <option key={time} value={time}>
                    {time}
                  </option>
                ))}
              </select>
              {errors.time && <p className="text-red-500 text-sm mt-1">{errors.time}</p>}
              {formData.date && availableTimes.length > 0 && (
                <p className="text-sm text-cyan-600 mt-1">
                  {availableTimes.length} horarios disponibles
                </p>
              )}
            </div>
          </div>

          {/* Mensaje */}
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">
              <AiOutlineMessage  className="w-4 h-4 inline mr-2" />
              Mensaje o comentarios
            </label>
            <textarea
              name="message"
              value={formData.message}
              onChange={handleChange}
              rows={4}
              className="w-full px-4 py-3 border-b-2 border-black focus:ring-2 focus:ring-cyan-500 focus:border-transparent transition resize-none"
              placeholder="Cuéntanos el motivo de tu consulta..."
            />
            {errors.message && <p className="text-red-500 text-sm mt-1">{errors.message}</p>}
          </div>

          {/* Términos */}
          <div>
            <label className="flex items-start gap-3 cursor-pointer">
              <input
                type="checkbox"
                name="terms"
                checked={formData.terms}
                onChange={handleChange}
                className="mt-1 w-5 h-5 text-cyan-500 border-gray-300 rounded focus:ring-cyan-500"
              />
              <span className="text-sm text-gray-600">
                Acepto los términos y condiciones y la política de privacidad. Consiento el tratamiento de mis datos para gestionar mi solicitud.
              </span>
            </label>
            {errors.terms && <p className="text-red-500 text-sm mt-1">{errors.terms}</p>}
          </div>

          {/* Botón */}
         <div  className="flex items-center justify-center">
           <button
            type="submit"
            className={`mt-8 max-w-2xl px-10 py-3 rounded-lg font-semibold transition bg-primary text-white hover:bg-primary/80 cursor-pointer`}
          >
            Enviar por email
          </button>
         </div>
        </form>

        {/* Info adicional */}
        <div className="mt-8 text-center text-sm text-gray-600">
          <p>Al enviar el formulario se abrirá tu cliente de correo.</p>
          <p className="mt-1">Te contactaremos pronto para confirmar tu cita.</p>
        </div>
      </div>
    </section>
  );
}