"use client"
export const footerData = {
  brand: "Clínica Familiar Ergodent",
  menu: [
    { label: "Inicio", href: "/" },
    { label: "Servicios", href: "/service" },
    { label: "Nosotros", href: "/about" },
    { label: "Contacto", href: "/contact" },
  ],
  social: [
    {
      label: "Instagram",
      href: "https://www.instagram.com/ergodent/",
      icon: "instagram",
    },
  ],
  legal: [
    { label: "Política de privacidad", href: "/legal/privacy" },
    { label: "Condiciones de servicio", href: "/legal/serviceconditions" },
    { label: "Política de Cookies", href: "/legal/cookies" },
    { label: "Aviso legal", href: "/legal/terms" },
  ],
  website: "clinicaergodent.com",
};


import Link from "next/link";
import { AiFillInstagram } from "react-icons/ai";

interface FooterProps {
  brand: string;
  menu: { label: string; href: string }[];
  social: { label: string; href: string; icon: string }[];
  legal: { label: string; href: string }[];
  website: string;
}

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="relative md:pb-0 pb-32 pt-40">
      <div className="mx-auto w-full max-w-7xl p-4 py-6 lg:py-8">
        <div className="md:flex md:justify-between">
          {/* BRAND */}
          <div className="mb-6 md:mb-0">
            <Link href="/" className="flex items-center">
              <span className="self-center text-lg tracking-[2px] font-semibold whitespace-nowrap">
                {footerData.brand}
              </span>
            </Link>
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
              <h2 className="mb-6 text-sm font-semibold uppercase">
                Síguenos
              </h2>
              <ul className="font-medium">
                {footerData.social.map((item, i) => (
                  <li key={i} className="mb-4">
                    <Link href={item.href} className="hover:underline">
                      {item.label}
                    </Link>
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
              <Link
                key={i}
                href={item.href}
                className="hover:text-primary"
              >
                {item.icon === "instagram" && (
                  <AiFillInstagram className="text-4xl" />
                )}
                <span className="sr-only">{item.label}</span>
              </Link>
            ))}
          </div>
        </div>
      </div>

      {/* SIGNATURE */}
      <div className="text-center pt-5">
        <a
          className="text-[10px]"
          href="https://github.com/JosueVanegas"
        >
          hecho con ❤️ <span className="text-accent">@kioko by JosueVanegas</span>
        </a>
      </div>
    </footer>
  );
}