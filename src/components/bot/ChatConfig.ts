// ============================================================
//  chatConfig.ts — Clínica Ergodent
//  Edita aquí TODO: textos, servicios, doctores, horarios...
//  Desarrollado por kioko.es
// ============================================================

export const CONFIG = {
  // ── WhatsApp ─────────────────────────────────────────────
  whatsappNumber: "34638662485",

  // ── Doctoralia ───────────────────────────────────────────
  doctoraliaUrl:
    "https://www.doctoralia.es/clinicas/clinica-ergodent?prevent-patient-app-banner=true&rwg_token=AFd1xnF5QmDgz7c2sEdBEjl2XidUXWEdqyKRHD75Vb3SpQjTqM1y5mxxqjYk4GdbZKhlPxQzuZex57MoVyo3Ev4nBjRuPtG7mA%3D%3D#highlight-calendar",

  // ── Datos de contacto ────────────────────────────────────
  phone: "+34 638 66 24 85",
  email: "clinicaergodent@gmail.com",
  address: "C. Real, 34, Plta. 1 of. 7\n28400 Collado Villalba, Madrid",
  mapsUrl: "https://maps.app.goo.gl/htzk51C8WjvFvF7M9",

  // ── Identidad del widget ──────────────────────────────────
  brand: {
    name: "Clínica Ergodent",
    avatar: "ER",
    status: "En línea · Clínica Ergodent",
  },

  // ── Hint flotante (aparece a los 2s) ────────────────────
  hintText: "¿Necesitas mi ayuda? 👋",

  // ── Menú principal ────────────────────────────────────────
  mainMenu: [
    { id: "servicios", label: "🦷 Servicios" },
    { id: "doctores", label: "👨‍⚕️ Especialistas" },
    { id: "horario", label: "🕐 Horario" },
    { id: "ubicacion", label: "📍 Cómo llegar" },
    { id: "cita", label: "📅 Pedir cita" },
    { id: "whatsapp", label: "💬 Hablar con nosotros" },
  ],

  // ── Respuestas FAQ ────────────────────────────────────────
  faq: {
    horario: {
      text:
        "🕐 Nuestro horario:\n\n" +
        "• Lunes: 10:00–13:00 y 15:00–20:00\n" +
        "• Martes: 10:00–13:00 y 15:00–20:00\n" +
        "• Miércoles: 10:00–18:00\n" +
        "• Jueves: 10:00–13:00 y 15:00–20:00\n" +
        "• Viernes: 10:00–18:00\n" +
        "• Sábado y domingo: Cerrado",
      buttons: [
        { id: "cita", label: "📅 Pedir cita" },
        { id: "ubicacion", label: "📍 Cómo llegar" },
        { id: "menu", label: "↩ Menú principal" },
      ],
    },

    ubicacion: {
      text:
        "📍 Nos encontramos en:\n\n" +
        "C. Real, 34, Planta 1, Oficina 7\n" +
        "28400 Collado Villalba, Madrid",
      maps: true,
      buttons: [
        { id: "horario", label: "🕐 Ver horario" },
        { id: "cita", label: "📅 Pedir cita" },
        { id: "menu", label: "↩ Menú principal" },
      ],
    },

    // ── Servicios ─────────────────────────────────────────
    servicios: {
      text: "¿Sobre qué servicio quieres saber más?",
      buttons: [
        { id: "srv_estetica", label: "✨ Estética dental" },
        { id: "srv_ortodoncia", label: "😁 Ortodoncia" },
        { id: "srv_implantes", label: "🦷 Implantes dentales" },
        { id: "srv_periodoncia", label: "🔬 Periodoncia" },
        { id: "srv_laser", label: "⚡ Láser dental" },
        { id: "srv_protesis", label: "🦷 Prótesis dentales" },
        { id: "menu", label: "↩ Menú principal" },
      ],
    },

    srv_estetica: {
      text:
        "✨ Estética dental\n" +
        "Ideal para mejorar la apariencia de tu sonrisa.\n\n" +
        "• Carillas de porcelana y composite\n" +
        "• Blanqueamiento dental\n" +
        "• Diseño digital de sonrisa (DSD)\n" +
        "• Coronas estéticas libres de metal\n" +
        "• Cierre de diastemas\n" +
        "• Remodelación gingival\n" +
        "• Reconstrucciones con resinas compuestas",
      buttons: [
        { id: "cita", label: "📅 Pedir cita" },
        { id: "servicios", label: "↩ Servicios" },
        { id: "menu", label: "↩ Menú principal" },
      ],
    },

    srv_ortodoncia: {
      text:
        "😁 Ortodoncia\n" +
        "Para alinear dientes y mejorar tu mordida.\n\n" +
        "• Ortodoncia invisible (alineadores)\n" +
        "• Brackets de zafiro o cerámicos\n" +
        "• Ortodoncia lingual\n" +
        "• Ortodoncia infantil interceptiva\n" +
        "• Expansión maxilar\n" +
        "• Planificación digital 3D\n" +
        "• Retenedores y mantenimiento",
      buttons: [
        { id: "cita", label: "📅 Pedir cita" },
        { id: "servicios", label: "↩ Servicios" },
        { id: "menu", label: "↩ Menú principal" },
      ],
    },

    srv_implantes: {
      text:
        "🦷 Implantes dentales\n" +
        "Solución definitiva para dientes perdidos.\n\n" +
        "• Implante unitario y múltiples implantes\n" +
        "• Rehabilitación completa sobre implantes\n" +
        "• Prótesis fija o sobredentaduras\n" +
        "• Regeneración ósea guiada (GBR)\n" +
        "• Elevación de seno maxilar\n" +
        "• Injertos óseos\n" +
        "• Revisión de implantes previos",
      buttons: [
        { id: "cita", label: "📅 Pedir cita" },
        { id: "servicios", label: "↩ Servicios" },
        { id: "menu", label: "↩ Menú principal" },
      ],
    },

    srv_periodoncia: {
      text:
        "🔬 Periodoncia\n" +
        "Tratamiento de encías y tejidos de soporte.\n\n" +
        "• Diagnóstico periodontal completo\n" +
        "• Limpieza profesional (profilaxis)\n" +
        "• Tratamiento de gingivitis y periodontitis\n" +
        "• Cirugía periodontal regenerativa\n" +
        "• Injertos de encía\n" +
        "• Seguimiento con láser dental\n" +
        "• Mantenimiento periodontal periódico",
      buttons: [
        { id: "cita", label: "📅 Pedir cita" },
        { id: "servicios", label: "↩ Servicios" },
        { id: "menu", label: "↩ Menú principal" },
      ],
    },

    srv_laser: {
      text:
        "⚡ Láser dental\n" +
        "Tecnología mínimamente invasiva.\n\n" +
        "• Tratamientos periodontales sin cirugía\n" +
        "• Eliminación de bacterias\n" +
        "• Desinfección de bolsas periodontales\n\n" +
        "Menos molestias y recuperación más rápida.",
      buttons: [
        { id: "cita", label: "📅 Pedir cita" },
        { id: "servicios", label: "↩ Servicios" },
        { id: "menu", label: "↩ Menú principal" },
      ],
    },

    srv_protesis: {
      text:
        "🦷 Prótesis dentales\n" +
        "Recupera función y estética con prótesis a medida.\n\n" +
        "• Prótesis removibles parciales o completas\n" +
        "• Prótesis fijas sobre dientes naturales\n" +
        "• Prótesis fijas sobre implantes",
      buttons: [
        { id: "cita", label: "📅 Pedir cita" },
        { id: "servicios", label: "↩ Servicios" },
        { id: "menu", label: "↩ Menú principal" },
      ],
    },

    // ── Doctores ──────────────────────────────────────────
    doctores: {
      text: "👨‍⚕️ Nuestro equipo de especialistas:",
      buttons: [
        { id: "doc_juan", label: "Dr. Juan A. Mendiguren" },
        { id: "doc_miriam", label: "Dra. Miriam Garelli" },
        { id: "doc_inaki", label: "Iñaki Mendiguren" },
        { id: "menu", label: "↩ Menú principal" },
      ],
    },

    doc_juan: {
      text:
        "👨‍⚕️ Dr. Juan Alfonso Mendiguren\n" +
        "Periodoncia e Implantología\n\n" +
        "• Odontólogo – Univ. de Buenos Aires\n" +
        "• Máster en Periodoncia, Madrid\n" +
        "• Máster Implantología – ESORIB, París\n" +
        "• Postgrado Cirugía – Univ. Pittsburgh, EE.UU.",
      buttons: [
        { id: "cita", label: "📅 Pedir cita" },
        { id: "doctores", label: "↩ Especialistas" },
        { id: "menu", label: "↩ Menú principal" },
      ],
    },

    doc_miriam: {
      text:
        "👩‍⚕️ Dra. Miriam Garelli\n" +
        "Estética y Ortodoncia\n\n" +
        "• Odontóloga – Univ. de Buenos Aires\n" +
        "• Especialización en Ortodoncia, Madrid\n" +
        "• Máster Estética Dental – Univ. Dallas, EE.UU.\n" +
        "• Odontología General, Estética y Ortodoncia",
      buttons: [
        { id: "cita", label: "📅 Pedir cita" },
        { id: "doctores", label: "↩ Especialistas" },
        { id: "menu", label: "↩ Menú principal" },
      ],
    },

    doc_inaki: {
      text:
        "👨‍⚕️ Iñaki Mendiguren\n" +
        "Cirugía y Prostodoncia\n\n" +
        "• Odontología – Egas Moniz, Portugal\n" +
        "• Odontología – CEU San Pablo, Madrid\n" +
        "• Más de 10 años de experiencia",
      buttons: [
        { id: "cita", label: "📅 Pedir cita" },
        { id: "doctores", label: "↩ Especialistas" },
        { id: "menu", label: "↩ Menú principal" },
      ],
    },
  },

  // ── Flujo de cita (sin calendario: el usuario escribe libremente) ──
  appointmentSteps: [
    {
      id: "nombre",
      question: "Para empezar, ¿me dices tu nombre y apellido?",
      placeholder: "Ej: María García López",
      optional: false,
      validate: (v: string) =>
        v.trim().split(" ").filter(Boolean).length >= 2
          ? null
          : "Por favor, escribe tu nombre y apellido completos.",
    },
    {
      id: "fecha",
      question:
        "¿Qué día y hora te viene mejor? (aproximado, lo confirmamos nosotros)",
      placeholder: "Ej: Martes por la mañana, o el 10 de marzo...",
      optional: false,
      validate: (_v: string) => null,
    },
    {
      id: "motivo",
      question: "¿Cuál es el motivo de la consulta? (opcional)",
      placeholder: "Ej: Revisión, ortodoncia, implante...",
      optional: true,
      validate: (_v: string) => null,
    },
  ],

  // ── Mensaje que se envía por WhatsApp al confirmar ────────
  whatsappMessage: (data: Record<string, string>) =>
    `Hola, soy ${data.nombre}. Me gustaría pedir una cita.\n\n` +
    `📅 Día preferido: ${data.fecha}` +
    (data.motivo ? `\n📝 Motivo: ${data.motivo}` : "") +
    `\n\nQuedo a la espera, ¡gracias!`,

  // ── Marca de agua ─────────────────────────────────────────
  poweredBy: {
    text: "Desarrollado por",
    brand: "kioko.es",
    url: "https://kioko.es",
  },
};

export type FaqKey = keyof typeof CONFIG.faq;
