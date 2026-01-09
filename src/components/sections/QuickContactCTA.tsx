import { BsWhatsapp
  , BsFillTelephoneFill } from "react-icons/bs";
import Link from "next/link";

export default function QuickContactButtons() {
  const phone = "34638662485"; // CAMBIA ESTO
  const whatsappMessage = "Hola, quiero hacer una consulta rápida";

  return (
    <div className="flex flex-col sm:flex-row gap-4 justify-center mb-20">
      {/* WhatsApp */}
      <Link
        href={`https://wa.me/${phone}?text=${encodeURIComponent(
          whatsappMessage
        )}`}
        target="_blank"
        className="flex items-center justify-center gap-3 px-6 py-3 rounded-2xl bg-green-500 text-white font-medium hover:bg-green-600 transition"
      >
        <BsWhatsapp size={18} />
        WhatsApp
      </Link>

      {/* Llamada */}
      <Link
        href={`tel:+${phone}`}
        className="flex items-center justify-center gap-3 px-6 py-3 rounded-2xl bg-blue-600 text-white font-medium hover:bg-blue-700 transition"
      >
        <BsFillTelephoneFill size={18} />
        Llamar
      </Link>
    </div>
  );
}
