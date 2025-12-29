"use client";
import { useEffect, useState } from "react";

export default function CookieBanner() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const accepted = localStorage.getItem("cookies-accepted");
    if (!accepted) setVisible(true);
  }, []);

  const acceptCookies = () => {
    localStorage.setItem("cookies-accepted", "true");
    setVisible(false);
  };

  if (!visible) return null;

  return (
    <div className="fixed bottom-4 left-4 right-4 md:left-1/2 md:-translate-x-1/2 md:w-[600px] bg-white shadow-xl border border-gray-200 p-6 rounded-xl z-[9999]">
      <h3 className="text-lg font-semibold text-gray-900 mb-2">
        Cookies en este sitio
      </h3>
      <p className="text-sm text-gray-600 mb-4">
        Usamos cookies técnicas necesarias para el funcionamiento del sitio. No
        utilizamos cookies de seguimiento ni publicidad.
      </p>

      <button
        onClick={acceptCookies}
        className="px-6 py-2 bg-primary text-white rounded-lg hover:bg-primary/80 transition"
      >
        Aceptar
      </button>
    </div>
  );
}