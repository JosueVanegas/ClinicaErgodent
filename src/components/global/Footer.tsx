"use client";
import Link from "next/link";
import { AiFillInstagram } from "react-icons/ai";
import Image from "next/image";
export const footerData = {
  brand: "Clínica Familiar Ergodent",
  menu: [
    { label: "Inicio", href: "/" },
    { label: "Especialidades", href: "/service" },
    { label: "Galería", href: "/gallery" },
    { label: "Nosotros", href: "/about" },
    { label: "Contacto", href: "/contact" },
    { label: "Cita online", href: "/cita" },
  ],
  social: [
    {
      label: "Instagram",
      href: "https://www.instagram.com/clinicaergodent/",
      icon: "instagram",
    },
    {
      label: "Google maps",
      href: "https://maps.app.goo.gl/v1rSNXqDsU75eCMP6",
      icon: "Google Maps",
    },
  ],
  legal: [
    { label: "Política de privacidad", href: "/legal/privacy" },
    { label: "Política de Cookies", href: "/legal/cookies" },
    { label: "Aviso legal", href: "/legal/terms" },
  ],
  website: "clinicaergodent.es",
};

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="relative lg:pb-0 pb-32 pt-40">
      <div className="mx-auto w-full max-w-7xl p-4 py-6 lg:py-8">
        <div className="lg:flex lg:justify-between">
          {/* BRAND */}
          <div className="mb-6 lg:mb-0">
            <Link href="/" className="flex items-center">
              <div className="flex items-center gap-2">
                <Image
                  src="/favicon.svg"
                  alt="Logo"
                  width={60}
                  height={60}
                  className="object-contain hidden lg:block"
                />
                <div className="hidden lg:block">
                  <span className="text-accent text-4xl font-bold">ergo</span>
                  <span className="text-gray-800 text-4xl font-bold pl-1">
                    dent
                  </span>
                </div>
              </div>
            </Link>
            <div>
              <p className="font-semibold text-black mt-4 md:block hidden ">
                Horario:
              </p>
              <div className="space-y-1 text-xs  md:block hidden">
                <p>Lunes — 10:00 a 13:00 • 15:00 a 20:00</p>
                <p>Martes — 10:00 a 13:00 • 15:00 a 20:00</p>
                <p>Miércoles — 10:00 a 16:00</p>
                <p>Jueves — 10:00 a 13:00 • 15:00 a 20:00</p>
                <p>Viernes — 10:00 a 16:00</p>
                <p className="text-gray-500 italic mt-2">
                  Sábados y domingos cerrado
                </p>
              </div>
            </div>
          </div>

          {/* GRID */}
          <div className="grid grid-cols-2 gap-8 sm:gap-6 sm:grid-cols-3">
            {/* MENU */}
            <div>
              <h2 className="mb-6 text-sm font-semibold uppercase">Menú</h2>
              <ul className="font-medium">
                {footerData.menu.map((item, i) => (
                  <li key={i} className="mb-4">
                    <Link href={item.href} className="hover:underline">
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* SOCIAL */}
            <div>
              <h2 className="mb-6 text-sm font-semibold uppercase">Síguenos</h2>
              <ul className="font-medium">
                {footerData.social.map((item, i) => (
                  <li key={i} className="mb-4">
                    <a
                      target="_blank"
                      href={item.href}
                      className="hover:underline"
                    >
                      {item.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* LEGAL */}
            <div>
              <h2 className="mb-6 text-sm font-semibold uppercase">Legal</h2>
              <ul className="font-medium">
                {footerData.legal.map((item, i) => (
                  <li key={i}>
                    <Link href={item.href} className="hover:underline">
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        {/* DIVIDER */}
        <hr className="my-6 sm:mx-auto border-gray-700 lg:my-8" />

        {/* COPYRIGHT */}
        <div className="sm:flex sm:items-center sm:justify-between">
          <span className="text-sm sm:text-center">
            ©{year}{" "}
            <Link href="/" className="hover:underline">
              {footerData.website}
            </Link>{" "}
            | Todos los derechos reservados.
          </span>

          {/* SOCIAL ICONS */}
          <div className="flex mt-4 sm:justify-center sm:mt-0">
            {footerData.social.map((item, i) => (
              <a
                key={i}
                href={item.href}
                target="_blank"
                className="hover:text-primary"
              >
                {item.icon === "instagram" && (
                  <AiFillInstagram className="text-4xl" />
                )}
                <span className="sr-only">{item.label}</span>
              </a>
            ))}
          </div>
        </div>
      </div>
      {/* SIGNATURE */}
      <div className="text-center pt-5">
        <a className="text-[10px]" href="https://kioko.es">
          hecho con ❤️ <span className="text-accent">@kioko</span>
        </a>
      </div>
    </footer>
  );
}
