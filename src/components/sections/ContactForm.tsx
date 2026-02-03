"use client";

import { AiOutlineUser, AiOutlineMail, AiOutlinePhone, AiOutlineMessage } from "react-icons/ai";
import { useState } from "react";

export default function ContactForm() {
  const clinicEmail = "clinicaergodent@gmail.com";

  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    email: "",
    message: "",
  });

  const [errors, setErrors] = useState<Record<string, string>>({});

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;

    setFormData({ ...formData, [name]: value });

    if (errors[name]) {
      const newErrors = { ...errors };
      delete newErrors[name];
      setErrors(newErrors);
    }
  };

  const validateForm = () => {
    const newErrors: Record<string, string> = {};

    if (!formData.name.trim()) newErrors.name = "El nombre es obligatorio";
    if (!formData.phone.trim()) newErrors.phone = "El móvil es obligatorio";
    if (!formData.email.trim()) newErrors.email = "El email es obligatorio";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email))
      newErrors.email = "Email inválido";
    if (!formData.message.trim()) newErrors.message = "Escribe un mensaje";

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validateForm()) return;

    const subject = "Nuevo mensaje desde clinicaergodent.es";
    const body = `
Nombre: ${formData.name}
Móvil: ${formData.phone}
Email: ${formData.email}

Mensaje:
${formData.message}
`;

    const mailtoUrl = `mailto:${clinicEmail}?subject=${encodeURIComponent(
      subject
    )}&body=${encodeURIComponent(body)}`;

    window.location.href = mailtoUrl;
  };

  return (
    <section className="min-h-screen py-5 md:py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto">

        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-5xl font-bold text-gray-900 mb-3">
            Contacto
          </h1>
          <p className="text-sm text-gray-600 max-w-md mx-auto">
            Escríbenos y te responderemos lo antes posible.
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
                className="w-full px-4 py-3 border-b-2 border-gray-500 focus:ring-2 focus:ring-cyan-500 focus:border-transparent transition"
                placeholder="Tu nombre"
              />
              {errors.name && <p className="text-red-500 text-sm mt-1">{errors.name}</p>}
            </div>

            {/* Móvil */}
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                <AiOutlinePhone className="w-4 h-4 inline mr-2" />
                Móvil
              </label>
              <input
                type="tel"
                name="phone"
                value={formData.phone}
                onChange={handleChange}
                className="w-full px-4 py-3 border-b-2 border-gray-500 focus:ring-2 focus:ring-cyan-500 focus:border-transparent transition"
                placeholder="600 000 000"
              />
              {errors.phone && <p className="text-red-500 text-sm mt-1">{errors.phone}</p>}
            </div>

            {/* Email */}
            <div className="md:col-span-2">
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                <AiOutlineMail className="w-4 h-4 inline mr-2" />
                Correo electrónico
              </label>
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                className="w-full px-4 py-3 border-b-2 border-gray-500 focus:ring-2 focus:ring-cyan-500 focus:border-transparent transition"
                placeholder="tu@email.com"
              />
              {errors.email && <p className="text-red-500 text-sm mt-1">{errors.email}</p>}
            </div>
          </div>

          {/* Mensaje */}
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">
              <AiOutlineMessage className="w-4 h-4 inline mr-2" />
              Mensaje
            </label>
            <textarea
              name="message"
              value={formData.message}
              onChange={handleChange}
              rows={4}
              className="w-full px-4 py-3 border-b-2 border-gray-500 focus:ring-2 focus:ring-cyan-500 focus:border-transparent transition resize-none"
              placeholder="Escribe tu mensaje..."
            />
            {errors.message && <p className="text-red-500 text-sm mt-1">{errors.message}</p>}
          </div>

          {/* Botón */}
          <div className="flex items-center justify-center">
            <button
              type="submit"
              className="mt-8 max-w-2xl px-10 py-3 rounded-lg font-semibold transition bg-primary text-white hover:bg-primary/80 cursor-pointer"
            >
              Enviar mensaje
            </button>
          </div>
        </form>

        {/* Info */}
        <div className="mt-8 text-center text-sm text-gray-600">
          <p>Al enviar el formulario se abrirá tu cliente de correo.</p>
        </div>
      </div>
    </section>
  );
}
