"use client";

import { useState, useEffect, useRef, useCallback } from "react";
import { CONFIG } from "./ChatConfig";

type MsgType = "bot" | "user" | "buttons" | "whatsapp" | "maps" | "doctoralia" | "loading";

interface Btn {
  id: string;
  label: string;
}
interface Msg {
  type: MsgType;
  text?: string;
  buttons?: Btn[];
  url?: string;
  btnLabel?: string;
  used?: boolean;
}

type BotState = "menu" | "faq" | "booking" | "booking_confirm" | "done";

interface Session {
  state: BotState;
  bookingData: Record<string, string>;
  bookingStep: number;
}

const IcWA = ({ size = 26 }: { size?: number }) => (
  <svg viewBox="0 0 32 32" fill="currentColor" width={size} height={size}>
    <path d="M16 0C7.163 0 0 7.163 0 16c0 2.833.737 5.489 2.027 7.8L0 32l8.44-2.012A15.93 15.93 0 0016 32c8.837 0 16-7.163 16-16S24.837 0 16 0zm0 29.333a13.27 13.27 0 01-6.773-1.853l-.485-.287-5.009 1.194 1.216-4.875-.315-.5A13.27 13.27 0 012.667 16C2.667 8.636 8.636 2.667 16 2.667S29.333 8.636 29.333 16 23.364 29.333 16 29.333zm7.27-9.927c-.398-.2-2.355-1.162-2.72-1.294-.366-.133-.633-.2-.9.2-.267.398-1.033 1.294-1.266 1.56-.233.267-.466.3-.865.1-.398-.2-1.682-.62-3.203-1.978-1.184-1.057-1.983-2.362-2.215-2.76-.233-.398-.025-.613.175-.811.18-.178.398-.466.597-.699.2-.233.266-.4.4-.666.133-.267.066-.5-.033-.699-.1-.2-.9-2.167-1.233-2.967-.325-.78-.655-.674-.9-.687-.233-.012-.5-.015-.766-.015s-.7.1-1.066.5c-.366.4-1.4 1.367-1.4 3.333s1.433 3.867 1.633 4.133c.2.267 2.82 4.3 6.833 6.033.955.413 1.7.659 2.282.843.959.304 1.833.261 2.523.158.77-.115 2.355-.963 2.688-1.893.333-.93.333-1.727.233-1.893-.1-.167-.366-.267-.765-.467z" />
  </svg>
);
const IcX = () => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2.5"
    width="15"
    height="15"
  >
    <line x1="18" y1="6" x2="6" y2="18" />
    <line x1="6" y1="6" x2="18" y2="18" />
  </svg>
);
const IcSend = () => (
  <svg viewBox="0 0 24 24" fill="currentColor" width="15" height="15">
    <path d="M2.01 21L23 12 2.01 3 2 10l15 2-15 2z" />
  </svg>
);
const IcMap = () => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    width="13"
    height="13"
  >
    <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7z" />
    <circle cx="12" cy="9" r="2.5" />
  </svg>
);
const IcChev = () => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2.5"
    width="11"
    height="11"
  >
    <polyline points="9 18 15 12 9 6" />
  </svg>
);

const STYLES = `
  @import url('https://fonts.googleapis.com/css2?family=Nunito:wght@400;500;600;700&display=swap');

  .erg-widget * { box-sizing: border-box; font-family: 'Nunito', sans-serif; }

  /* ── Ventana ── */
  .erg-window {
    position: fixed; bottom: 88px; right: 22px;
    width: 344px; max-height: 570px;
    border-radius: 24px; overflow: hidden;
    display: flex; flex-direction: column;
    box-shadow: 0 28px 70px rgba(0,0,0,.2), 0 4px 20px rgba(0,0,0,.1);
    z-index: 9999;
    transform-origin: bottom right;
    transition: transform .38s cubic-bezier(0.34,1.56,0.64,1), opacity .3s;
    transform: scale(0.78) translateY(22px); opacity: 0; pointer-events: none;
  }
  .erg-window.open {
    transform: scale(1) translateY(0); opacity: 1; pointer-events: all;
  }

  /* ── Header ── */
  .erg-header {
    background: linear-gradient(135deg, #064e45, #0f766e);
    padding: 13px 16px; display: flex; align-items: center; gap: 11px; flex-shrink: 0;
  }
  .erg-avatar {
    width: 42px; height: 42px; border-radius: 50%;
    background: linear-gradient(135deg, #25D366, #0d9488);
    display: flex; align-items: center; justify-content: center;
    color: white; font-weight: 700; font-size: 13px; letter-spacing: .5px;
    position: relative; flex-shrink: 0; border: 2px solid rgba(255,255,255,.22);
  }
  .erg-avatar-dot {
    position: absolute; bottom: 1px; right: 1px;
    width: 10px; height: 10px; background: #4ade80;
    border-radius: 50%; border: 2px solid #064e45;
    animation: erg-pdot 2.2s ease-in-out infinite;
  }
  @keyframes erg-pdot {
    0%,100% { box-shadow: 0 0 0 0 rgba(74,222,128,.6); }
    55%      { box-shadow: 0 0 0 5px rgba(74,222,128,0); }
  }
  .erg-hname   { color: white; font-weight: 700; font-size: 14.5px; line-height: 1.2; }
  .erg-hstatus { color: rgba(255,255,255,.65); font-size: 11px; margin-top: 2px; display: flex; align-items: center; gap: 4px; }
  .erg-hstatus-dot { width: 5px; height: 5px; background: #4ade80; border-radius: 50%; }
  .erg-xbtn {
    background: rgba(255,255,255,.13); border: none; cursor: pointer; color: white;
    width: 28px; height: 28px; border-radius: 50%;
    display: flex; align-items: center; justify-content: center;
    flex-shrink: 0; transition: background .2s; margin-left: auto;
  }
  .erg-xbtn:hover { background: rgba(255,255,255,.25); }

  /* ── Mensajes ── */
  .erg-msgs {
    flex: 1; overflow-y: auto; padding: 14px 12px;
    background: #ECE5DD;
    background-image: url("data:image/svg+xml,%3Csvg width='52' height='52' viewBox='0 0 52 52' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='%23b9ada0' fill-opacity='0.16'%3E%3Ccircle cx='10' cy='10' r='1.5'/%3E%3Ccircle cx='30' cy='10' r='1.5'/%3E%3Ccircle cx='50' cy='10' r='1.5'/%3E%3Ccircle cx='10' cy='30' r='1.5'/%3E%3Ccircle cx='30' cy='30' r='1.5'/%3E%3Ccircle cx='50' cy='50' r='1.5'/%3E%3C/g%3E%3C/svg%3E");
    scroll-behavior: smooth;
  }
  .erg-msgs::-webkit-scrollbar { width: 3px; }
  .erg-msgs::-webkit-scrollbar-thumb { background: rgba(0,0,0,.15); border-radius: 4px; }

  /* ── Burbujas ── */
  .erg-bot-bub {
    display: flex; flex-direction: column; align-items: flex-start; margin-bottom: 8px;
    animation: erg-pop .22s ease;
  }
  .erg-bot-bub > div {
    background: white; border-radius: 14px 14px 14px 3px;
    padding: 9px 13px; font-size: 13.5px; color: #1a1a1a; line-height: 1.56;
    max-width: 90%; white-space: pre-line; box-shadow: 0 1px 4px rgba(0,0,0,.1);
  }
  .erg-user-bub {
    display: flex; justify-content: flex-end; margin-bottom: 8px;
    animation: erg-pop .22s ease;
  }
  .erg-user-bub > div {
    background: #dcf8c6; border-radius: 14px 14px 3px 14px;
    padding: 9px 13px; font-size: 13.5px; color: #1a1a1a; line-height: 1.56;
    max-width: 80%; box-shadow: 0 1px 4px rgba(0,0,0,.08);
  }
  @keyframes erg-pop { from { opacity:0; transform:translateY(6px); } to { opacity:1; transform:translateY(0); } }

  /* ── Typing ── */
  .erg-typing {
    display: flex; margin-bottom: 8px;
  }
  .erg-typing > div {
    background: white; border-radius: 14px 14px 14px 3px;
    padding: 12px 14px; display: flex; gap: 4px; align-items: center;
    box-shadow: 0 1px 4px rgba(0,0,0,.1);
  }
  .erg-typing span {
    width: 7px; height: 7px; background: #c5c5c5; border-radius: 50%; display: inline-block;
  }
  .erg-typing span:nth-child(1) { animation: erg-bounce 1.2s infinite; }
  .erg-typing span:nth-child(2) { animation: erg-bounce 1.2s .2s infinite; }
  .erg-typing span:nth-child(3) { animation: erg-bounce 1.2s .4s infinite; }
  @keyframes erg-bounce { 0%,60%,100% { transform:translateY(0); } 30% { transform:translateY(-5px); } }

  /* ── Botones de opción ── */
  .erg-btns { display: flex; flex-direction: column; gap: 6px; margin-bottom: 10px; align-items: flex-start; animation: erg-pop .28s ease; }
  .erg-btn {
    background: white; border: 1.5px solid #25D366; border-radius: 20px;
    padding: 7px 13px; font-size: 13px; color: #064e45; cursor: pointer;
    font-weight: 600; font-family: 'Nunito', sans-serif;
    transition: all .18s; display: flex; align-items: center; gap: 5px;
  }
  .erg-btn:hover:not(:disabled) { background: #25D366; color: white; transform: translateX(3px); }
  .erg-btn:disabled { opacity: .3; cursor: default; }

  /* ── Link WhatsApp ── */
  .erg-wa-btn {
    display: inline-flex; align-items: center; gap: 8px;
    background: linear-gradient(135deg, #25D366, #128C7E);
    color: white; text-decoration: none;
    padding: 10px 18px; border-radius: 24px;
    font-size: 13.5px; font-weight: 700;
    box-shadow: 0 4px 14px rgba(37,211,102,.4);
    transition: transform .2s, box-shadow .2s;
    margin-bottom: 8px; display: inline-flex;
  }
  .erg-wa-btn:hover { transform: translateY(-1px); box-shadow: 0 6px 18px rgba(37,211,102,.5); }

  /* ── Doctoralia ── */
  .erg-doctoralia-btn {
    display: inline-flex; align-items: center; gap: 8px;
    background: linear-gradient(135deg, #0f766e, #064e45);
    color: white; text-decoration: none;
    padding: 10px 18px; border-radius: 24px;
    font-size: 13.5px; font-weight: 700;
    box-shadow: 0 4px 14px rgba(15,118,110,.35);
    transition: transform .2s, box-shadow .2s;
    margin-bottom: 8px;
  }
  .erg-doctoralia-btn:hover { transform: translateY(-1px); box-shadow: 0 6px 18px rgba(15,118,110,.5); }

  /* ── Maps ── */
  .erg-maps-btn {
    display: inline-flex; align-items: center; gap: 6px;
    background: #f0fdf9; border: 1.5px solid #6ee7b7;
    border-radius: 20px; padding: 7px 13px;
    font-size: 13px; color: #047857; font-weight: 600;
    text-decoration: none; font-family: 'Nunito', sans-serif;
    margin-bottom: 6px; transition: all .18s;
  }
  .erg-maps-btn:hover { background: #d1fae5; }

  /* ── Footer / input ── */
  /* ✅ CORREGIDO: font-size ahora es 16px para evitar zoom en móviles */
  .erg-footer { background: #f3f3f3; border-top: 1px solid #e0e0e0; padding: 8px 10px; flex-shrink: 0; }
  .erg-input-hint { font-size: 11.5px; color: #0f766e; font-weight: 600; margin-bottom: 5px; padding-left: 3px; }
  .erg-input-row { display: flex; gap: 7px; align-items: flex-end; }
  .erg-input {
    flex: 1; border: none; border-radius: 20px; padding: 9px 13px;
    font-size: 16px; background: white; outline: none; resize: none;
    font-family: 'Nunito', sans-serif; color: #1a1a1a; line-height: 1.4;
    max-height: 72px; box-shadow: 0 1px 3px rgba(0,0,0,.08);
    transition: box-shadow .2s;
  }
  .erg-input:focus { box-shadow: 0 1px 3px rgba(0,0,0,.08), 0 0 0 2px rgba(37,211,102,.25); }
  .erg-input::placeholder { color: #c8c8c8; }
  .erg-input:disabled { opacity: .38; cursor: not-allowed; background: #efefef; }
  .erg-send {
    width: 36px; height: 36px; border-radius: 50%;
    background: linear-gradient(135deg, #25D366, #0f766e);
    border: none; cursor: pointer; display: flex; align-items: center; justify-content: center;
    color: white; flex-shrink: 0; box-shadow: 0 2px 8px rgba(37,211,102,.4);
    transition: all .2s;
  }
  .erg-send:hover:not(:disabled) { transform: scale(1.08); }
  .erg-send:disabled { opacity: .35; cursor: not-allowed; }
  .erg-powered { text-align: center; padding: 5px 0 2px; font-size: 10.5px; color: #c0c0c0; }
  .erg-powered a { color: #0f766e; text-decoration: none; font-weight: 700; }
  .erg-powered a:hover { text-decoration: underline; }

  /* ── FAB ── */
  .erg-fab {
    position: fixed; bottom: 22px; right: 22px; z-index: 9999;
    width: 58px; height: 58px; border-radius: 50%;
    background: linear-gradient(135deg, #25D366, #064e45);
    border: none; cursor: pointer; display: flex; align-items: center; justify-content: center;
    color: white;
    box-shadow: 0 4px 22px rgba(37,211,102,.48), 0 2px 8px rgba(0,0,0,.2);
    transition: transform .3s cubic-bezier(0.34,1.56,0.64,1), box-shadow .2s;
  }
  .erg-fab:hover { transform: scale(1.1); box-shadow: 0 6px 28px rgba(37,211,102,.6); }
  .erg-fab:active { transform: scale(0.95); }
  .erg-fab-ring {
    position: absolute; inset: -5px; border-radius: 50%;
    border: 2px solid rgba(37,211,102,.4);
    animation: erg-ring 2.8s ease-out infinite;
  }
  @keyframes erg-ring { 0% { transform:scale(1); opacity:.8; } 100% { transform:scale(1.6); opacity:0; } }
  .erg-badge {
    position: absolute; top: -3px; right: -3px;
    background: #ef4444; color: white; width: 19px; height: 19px;
    border-radius: 50%; font-size: 10px; font-weight: 700;
    display: flex; align-items: center; justify-content: center;
    border: 2px solid white; animation: erg-bpop .4s cubic-bezier(0.34,1.56,0.64,1);
  }
  @keyframes erg-bpop { from { transform:scale(0); } to { transform:scale(1); } }

  /* ── Hint ── */
  .erg-hint {
    position: fixed; bottom: 88px; right: 90px;
    background: white; border-radius: 16px 16px 2px 16px;
    padding: 9px 14px; font-size: 13px; color: #1a1a1a;
    box-shadow: 0 4px 20px rgba(0,0,0,.14);
    z-index: 9998; white-space: nowrap;
    animation: erg-hin .4s cubic-bezier(0.34,1.56,0.64,1);
    pointer-events: none; display: flex; align-items: center; gap: 4px;
  }
  @keyframes erg-hin { from { transform:scale(.7) translateY(10px); opacity:0; } to { transform:scale(1) translateY(0); opacity:1; } }
  .erg-hint span {
    width: 6px; height: 6px; background: #ccc; border-radius: 50%; display: inline-block;
  }
  .erg-hint span:nth-child(1) { animation: erg-bounce 1.2s infinite; }
  .erg-hint span:nth-child(2) { animation: erg-bounce 1.2s .2s infinite; }
  .erg-hint span:nth-child(3) { animation: erg-bounce 1.2s .4s infinite; }

  @media (max-width: 780px) {
    .erg-window {
      right: 40px !important;
      bottom: 190px !important; /* subido 100px */
      width: 70vw !important;
      max-height: calc(82vh - 125px) !important;
      border-radius: 22px 22px 22px 22px !important;
      transform-origin: bottom center !important;
    }
    .erg-fab   { bottom: 125px !important; right: 32px !important; }
    .erg-hint  { bottom: 190px !important; right: 80px !important; } /* hint también subido */
  }
`;

// ─────────────────────────────────────────────────────────────
//  MOTOR DEL BOT (lógica pura, dentro del mismo archivo)
// ─────────────────────────────────────────────────────────────
function initialSession(): Session {
  return { state: "menu", bookingData: {}, bookingStep: 0 };
}

function openWhatsApp(data: Record<string, string>) {
  const text = CONFIG.whatsappMessage(data);
  window.open(
    `https://wa.me/${CONFIG.whatsappNumber}?text=${encodeURIComponent(text)}`,
    "_blank",
  );
}

/** Genera los mensajes del bot al hacer clic en un botón */
function handleButton(
  id: string,
  session: Session,
): { messages: Msg[]; session: Session } {
  const msgs: Msg[] = [];
  let s = { ...session };

  // ── Menú principal ───────────────────────────────────────
  if (id === "menu") {
    s = initialSession();
    msgs.push({ type: "bot", text: "¿En qué más puedo ayudarte?" });
    msgs.push({ type: "buttons", buttons: [...CONFIG.mainMenu], used: false });
    return { messages: msgs, session: s };
  }

  // ── WhatsApp directo ─────────────────────────────────────
  if (id === "whatsapp") {
    msgs.push({
      type: "whatsapp",
      url: `https://wa.me/${CONFIG.whatsappNumber}`,
      btnLabel: "Abrir WhatsApp",
    });
    msgs.push({
      type: "buttons",
      buttons: [{ id: "menu", label: "↩ Menú principal" }],
      used: false,
    });
    return { messages: msgs, session: s };
  }

  // ── Pedir cita: mostrar opciones ─────────────────────────
  if (id === "cita") {
    s.state = "faq";
    msgs.push({
      type: "bot",
      text: "¿Cómo prefieres pedir tu cita?",
    });
    msgs.push({
      type: "buttons",
      buttons: [
        { id: "cita_doctoralia", label: "🗓️ Reservar en Doctoralia" },
        { id: "cita_whatsapp", label: "💬 Solicitar por WhatsApp" },
        { id: "menu", label: "↩ Menú principal" },
      ],
      used: false,
    });
    return { messages: msgs, session: s };
  }

  // ── Reservar en Doctoralia ───────────────────────────────
  if (id === "cita_doctoralia") {
    msgs.push({
      type: "doctoralia",
      url: CONFIG.doctoraliaUrl,
      btnLabel: "Abrir agenda en Doctoralia",
    });
    msgs.push({
      type: "bot",
      text: "Te abrimos la agenda de la clínica. Elige el día y hora que mejor te venga 🗓️",
    });
    msgs.push({
      type: "buttons",
      buttons: [{ id: "menu", label: "↩ Menú principal" }],
      used: false,
    });
    return { messages: msgs, session: s };
  }

  // ── Iniciar cita por WhatsApp ────────────────────────────
  if (id === "cita_whatsapp") {
    s.state = "booking";
    s.bookingStep = 0;
    s.bookingData = {};
    const step = CONFIG.appointmentSteps[0];
    msgs.push({
      type: "bot",
      text: "¡Con mucho gusto! Necesito algunos datos para gestionar tu cita.",
    });
    msgs.push({ type: "bot", text: step.question });
    return { messages: msgs, session: s };
  }

  // ── Ubicación (con mapa) ─────────────────────────────────
  if (id === "ubicacion") {
    const faq = CONFIG.faq.ubicacion;
    s.state = "faq";
    msgs.push({ type: "bot", text: faq.text });
    msgs.push({
      type: "maps",
      url: CONFIG.mapsUrl,
      btnLabel: "Abrir en Google Maps",
    });
    msgs.push({ type: "buttons", buttons: [...faq.buttons], used: false });
    return { messages: msgs, session: s };
  }

  // ── Resto de FAQs ────────────────────────────────────────
  const faq = (
    CONFIG.faq as Record<
      string,
      { text: string; buttons: Btn[]; submenu?: Btn[] }
    >
  )[id];
  if (faq) {
    s.state = "faq";
    msgs.push({ type: "bot", text: faq.text });
    const btns = faq.submenu ?? faq.buttons;
    msgs.push({ type: "buttons", buttons: [...btns], used: false });
    return { messages: msgs, session: s };
  }

  // Fallback
  msgs.push({ type: "bot", text: "¿En qué puedo ayudarte?" });
  msgs.push({ type: "buttons", buttons: [...CONFIG.mainMenu], used: false });
  return { messages: msgs, session: s };
}

/** Procesa texto libre del usuario (solo en flujo de cita) */
function handleText(
  text: string,
  session: Session,
): { messages: Msg[]; session: Session } {
  const msgs: Msg[] = [];
  let s = { ...session };

  if (s.state === "booking") {
    const step = CONFIG.appointmentSteps[s.bookingStep];
    const val = text.trim();

    // Validar
    if (!val && !step.optional) {
      msgs.push({
        type: "bot",
        text: "Por favor, escribe una respuesta para continuar.",
      });
      return { messages: msgs, session: s };
    }
    const err = step.validate(val);
    if (err) {
      msgs.push({ type: "bot", text: err });
      return { messages: msgs, session: s };
    }

    // Guardar valor
    s.bookingData[step.id] = val || "(sin especificar)";
    const nextIdx = s.bookingStep + 1;

    if (nextIdx < CONFIG.appointmentSteps.length) {
      // Siguiente pregunta
      s.bookingStep = nextIdx;
      const next = CONFIG.appointmentSteps[nextIdx];
      msgs.push({ type: "bot", text: next.question });
      if (next.optional) {
        msgs.push({
          type: "buttons",
          buttons: [{ id: "_skip", label: "Saltar →" }],
          used: false,
        });
      }
    } else {
      // Todos los datos recogidos → mostrar resumen y confirmar
      s.state = "booking_confirm";
      const { nombre, fecha, motivo } = s.bookingData;
      const resumen =
        `Resumen de tu solicitud:\n\n` +
        `• Nombre: ${nombre}\n` +
        `• Fecha preferida: ${fecha}` +
        (motivo && motivo !== "(sin especificar)"
          ? `\n• Motivo: ${motivo}`
          : "") +
        `\n\n¿Confirmas el envío por WhatsApp?`;
      msgs.push({ type: "bot", text: resumen });
      msgs.push({
        type: "buttons",
        buttons: [
          { id: "_confirm_yes", label: "✅ Sí, enviar por WhatsApp" },
          { id: "_confirm_no", label: "✗ No, empezar de nuevo" },
        ],
        used: false,
      });
    }
    return { messages: msgs, session: s };
  }

  // Fuera de flujo de cita: ignorar texto y recordar usar botones
  msgs.push({
    type: "bot",
    text: "Usa los botones para navegar. Si quieres volver al menú:",
  });
  msgs.push({
    type: "buttons",
    buttons: [{ id: "menu", label: "↩ Menú principal" }],
    used: false,
  });
  return { messages: msgs, session: s };
}

// ─────────────────────────────────────────────────────────────
//  COMPONENTE PRINCIPAL
//  ✅ CORREGIDO: Control de estado isTyping para evitar parpadeo
// ─────────────────────────────────────────────────────────────
export default function Chat() {
  const [open, setOpen] = useState(false);
  const [badge, setBadge] = useState(true);
  const [hint, setHint] = useState(false);
  const [hintTxt, setHintTxt] = useState(false);
  const [msgs, setMsgs] = useState<Msg[]>([]);
  const [inp, setInp] = useState("");
  const [session, setSession] = useState<Session>(initialSession);
  const [loading, setLoading] = useState(false);
  const [started, setStarted] = useState(false);
  const [isTyping, setIsTyping] = useState(false); // ✅ NUEVO: controlar si el usuario está escribiendo

  const endRef = useRef<HTMLDivElement>(null);
  const inpRef = useRef<HTMLTextAreaElement>(null);

  // ✅ CORREGIDO: Scroll automático solo cuando no estamos escribiendo
  useEffect(() => {
    if (!isTyping) {
      endRef.current?.scrollIntoView({ behavior: "smooth" });
    }
  }, [msgs, isTyping]);

  // Hint flotante: typing → texto
  useEffect(() => {
    const t1 = setTimeout(() => setHint(true), 1800);
    const t2 = setTimeout(() => setHintTxt(true), 3400);
    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
    };
  }, []);

  // Al abrir: saludo inicial
  useEffect(() => {
    if (!open) return;
    setBadge(false);
    setHint(false);
    if (!started) {
      setStarted(true);
      setTimeout(() => {
        appendWithDelay([
          {
            type: "bot",
            text: "¡Hola! Bienvenido a Clínica Ergodent. ¿En qué puedo ayudarte?",
          },
          { type: "buttons", buttons: [...CONFIG.mainMenu], used: false },
        ]);
      }, 300);
    }
    setTimeout(() => inpRef.current?.focus(), 400);
  }, [open]);

  // Añadir mensajes con pequeño delay entre ellos
  const appendWithDelay = useCallback((newMsgs: Msg[]) => {
    setLoading(true);
    // Indicador de typing
    setMsgs((prev) => [...prev, { type: "loading" }]);
    let acc = 350;
    newMsgs.forEach((m, i) => {
      acc += m.type === "buttons" ? 200 : 480;
      setTimeout(() => {
        setMsgs((prev) => {
          const clean = prev.filter((x) => x.type !== "loading");
          const next = [...clean, m];
          if (i === newMsgs.length - 1) setLoading(false);
          return next;
        });
      }, acc);
    });
  }, []);

  // Bloquear los botones de mensajes anteriores
  const lockButtons = useCallback(() => {
    setMsgs((prev) =>
      prev.map((m) => (m.type === "buttons" ? { ...m, used: true } : m)),
    );
  }, []);

  // Clic en botón
  const onButton = useCallback(
    (id: string) => {
      lockButtons();

      // Acciones especiales sin texto de usuario
      if (id === "_confirm_yes") {
        setMsgs((prev) => [...prev, { type: "user", text: "✅ Confirmar" }]);
        openWhatsApp(session.bookingData);
        const ns = initialSession();
        setSession(ns);
        appendWithDelay([
          {
            type: "bot",
            text: "¡Perfecto! Te hemos abierto WhatsApp con el mensaje listo. La cita se confirma cuando nuestro equipo lo gestione.",
          },
          {
            type: "buttons",
            buttons: [{ id: "menu", label: "↩ Volver al menú" }],
            used: false,
          },
        ]);
        return;
      }
      if (id === "_confirm_no") {
        setMsgs((prev) => [
          ...prev,
          { type: "user", text: "Empezar de nuevo" },
        ]);
        const ns = initialSession();
        setSession(ns);
        appendWithDelay([
          { type: "bot", text: "Sin problema. ¿En qué puedo ayudarte?" },
          { type: "buttons", buttons: [...CONFIG.mainMenu], used: false },
        ]);
        return;
      }
      if (id === "_skip") {
        setMsgs((prev) => [...prev, { type: "user", text: "Saltar" }]);
        const { messages, session: ns } = handleText("", session);
        setSession(ns);
        if (ns.state === "booking") {
          appendWithDelay(messages);
        } else {
          appendWithDelay(messages);
          if (ns.state === "booking_confirm")
            setTimeout(() => inpRef.current?.blur(), 100);
        }
        return;
      }

      // Botones de navegación / FAQ
      const labelMap: Record<string, string> = {};
      CONFIG.mainMenu.forEach((b) => {
        labelMap[b.id] = b.label;
      });
      const label = labelMap[id] ?? id;
      if (id !== "menu")
        setMsgs((prev) => [...prev, { type: "user", text: label }]);

      const { messages, session: ns } = handleButton(id, session);
      setSession(ns);
      appendWithDelay(messages);

      if (ns.state === "booking")
        setTimeout(() => inpRef.current?.focus(), 700);
    },
    [session, lockButtons, appendWithDelay],
  );

  // Enviar texto
  const onSend = useCallback(() => {
    const text = inp.trim();
    if (!text || loading || session.state === "menu" || session.state === "faq")
      return;
    setInp("");
    setIsTyping(false); // ✅ Ya no estamos escribiendo
    setMsgs((prev) => [...prev, { type: "user", text }]);
    const { messages, session: ns } = handleText(text, session);
    setSession(ns);
    appendWithDelay(messages);
  }, [inp, loading, session, appendWithDelay]);

  const onKey = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      onSend();
    }
  };

  // ✅ NUEVO: Detectar cuando el usuario empieza/termina de escribir
  const onInputChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    setInp(e.target.value);
    setIsTyping(true);
  };

  const onInputFocus = () => {
    setIsTyping(true);
  };

  const onInputBlur = () => {
    // Pequeño delay para que el scroll se ejecute después de terminar de escribir
    setTimeout(() => setIsTyping(false), 100);
  };

  // Input activo solo en flujo de cita
  const inputActive = session.state === "booking";
  const placeholder = inputActive
    ? (CONFIG.appointmentSteps[session.bookingStep]?.placeholder ??
      "Escribe aquí...")
    : "Usa los botones para navegar";

  // ─── Render ───────────────────────────────────────────────
  return (
    <div className="erg-widget">
      {/* Inyectar estilos */}
      <style dangerouslySetInnerHTML={{ __html: STYLES }} />

      {/* Hint flotante */}
      {hint && !open && (
        <div className="erg-hint">
          {hintTxt ? (
            CONFIG.hintText
          ) : (
            <>
              <span />
              <span />
              <span />
            </>
          )}
        </div>
      )}

      {/* Ventana del chat */}
      <div className={`erg-window ${open ? "open" : ""}`}>
        {/* Header */}
        <div className="erg-header">
          <div
            className="erg-avatar"
            style={{ padding: 0, overflow: "hidden" }}
          >
            <img
              src="/favicon.png"
              alt="Logo"
              style={{ width: "100%", height: "100%", objectFit: "cover" }}
            />
          </div>
          <div style={{ flex: 1 }}>
            <div className="erg-hname">{"ErgoBOT "}</div>
            <div className="erg-hstatus">
              <span className="erg-hstatus-dot" />
              {CONFIG.brand.status}
            </div>
          </div>
          <button className="erg-xbtn" onClick={() => setOpen(false)}>
            <IcX />
          </button>
        </div>

        {/* Mensajes */}
        <div className="erg-msgs">
          {msgs.map((m, i) => {
            if (m.type === "loading")
              return (
                <div key={i} className="erg-typing">
                  <div>
                    <span />
                    <span />
                    <span />
                  </div>
                </div>
              );
            if (m.type === "bot")
              return (
                <div key={i} className="erg-bot-bub">
                  <div>{m.text}</div>
                </div>
              );
            if (m.type === "user")
              return (
                <div key={i} className="erg-user-bub">
                  <div>{m.text}</div>
                </div>
              );
            if (m.type === "buttons")
              return (
                <div key={i} className="erg-btns">
                  {m.buttons!.map((b) => (
                    <button
                      key={b.id}
                      className="erg-btn"
                      disabled={m.used}
                      onClick={() => onButton(b.id)}
                    >
                      {b.label}
                      {!m.used && <IcChev />}
                    </button>
                  ))}
                </div>
              );
            if (m.type === "whatsapp")
              return (
                <div key={i}>
                  <a
                    href={m.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="erg-wa-btn"
                  >
                    <IcWA size={18} />
                    {m.btnLabel}
                  </a>
                </div>
              );
            if (m.type === "maps")
              return (
                <div key={i}>
                  <a
                    href={m.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="erg-maps-btn"
                  >
                    <IcMap />
                    {m.btnLabel}
                  </a>
                </div>
              );
            if (m.type === "doctoralia")
              return (
                <div key={i}>
                  <a
                    href={m.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="erg-doctoralia-btn"
                  >
                    🗓️ {m.btnLabel}
                  </a>
                </div>
              );
            return null;
          })}
          <div ref={endRef} />
        </div>

        {/* Footer */}
        <div className="erg-footer">
          {inputActive && (
            <div className="erg-input-hint">✏️ Escribe tu respuesta:</div>
          )}
          <div className="erg-input-row">
            <textarea
              ref={inpRef}
              className="erg-input"
              rows={1}
              placeholder={placeholder}
              value={inp}
              disabled={!inputActive || loading}
              onChange={onInputChange}
              onFocus={onInputFocus}
              onBlur={onInputBlur}
              onKeyDown={onKey}
            />
            <button
              className="erg-send"
              onClick={onSend}
              disabled={!inp.trim() || !inputActive || loading}
            >
              <IcSend />
            </button>
          </div>
          <div className="erg-powered">
            {CONFIG.poweredBy.text}{" "}
            <a
              href={CONFIG.poweredBy.url}
              target="_blank"
              rel="noopener noreferrer"
            >
              {CONFIG.poweredBy.brand}
            </a>
          </div>
        </div>
      </div>

      {/* FAB */}
      <button
        className="erg-fab"
        onClick={() => setOpen((o) => !o)}
        aria-label="Chat Ergodent"
      >
        {!open && <div className="erg-fab-ring" />}
        {badge && !open && <div className="erg-badge">1</div>}
        {open ? <IcX /> : <IcWA />}
      </button>
    </div>
  );
}
