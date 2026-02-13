"use client";
import { BiPhoneCall } from "react-icons/bi";
import { FaImages } from "react-icons/fa";
import { MdMedicalServices } from "react-icons/md";
import { AiFillInfoCircle, AiFillHome } from "react-icons/ai";
import { motion } from "framer-motion";
import { useState, useRef } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";

export default function Navbar() {
  const pathname = usePathname();

  const navItems = [
    { id: "home", label: "Inicio", href: "/" },
    { id: "Tratamientos", label: "Tratamientos", href: "/service" },
    { id: "galería", label: "Galería", href: "/gallery" },
    { id: "nosotros", label: "Nosotros", href: "/about" },
  ];

  const mobileItems = [
    { id: "home", label: "Inicio", href: "/", icon: <AiFillHome size={22} /> },
    {
      id: "Tratamientos",
      label: "Tratamientos",
      href: "/service",
      icon: <MdMedicalServices size={22} />,
    },
    {
      id: "galería",
      label: "Galería",
      href: "/gallery",
      icon: <FaImages size={22} />,
    },
    {
      id: "nosotros",
      label: "Nosotros",
      href: "/about",
      icon: <AiFillInfoCircle size={22} />,
    },
    {
      id: "contacto",
      label: "Contacto",
      href: "/contact",
      icon: <BiPhoneCall size={22} />,
    },
  ];

  // Detectar cuál tab está activo según la URL
  const current = navItems.find((item) => item.href === pathname)?.id || "home";

  const [cursor, setCursor] = useState({ left: 0, width: 0, opacity: 0 });

  return (
    <>
      {/* DESKTOP NAVBAR */}
      <motion.nav
        className="flex w-full px-8 py-4 z-50  bg-white items-center justify-between"
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.2 }}
      >
        {/* Logo */}
        <Link href="/" className="flex items-center gap-2">
          <Image
            src="/favicon.svg"
            alt="Logo"
            width={60}
            height={60}
            className="object-contain hidden md:block"
          />
          <div className="hidden md:block">
            <span className="text-accent text-4xl font-bold">ergo</span>
            <span className="text-gray-800 text-4xl font-bold pl-1">dent</span>
          </div>
        </Link>

        {/* NAV CENTRADO */}
        <ul
          className="relative flex items-center gap-1 px-4 py-2 rounded-full bg-white/40 border border-white/50"
          onMouseLeave={() => setCursor((p) => ({ ...p, opacity: 0 }))}
        >
          {navItems.map((item) => (
            <DesktopTab
              key={item.id}
              label={item.label}
              href={item.href}
              onHover={setCursor}
              active={current === item.id}
            />
          ))}

          {/* Cursor animado */}
          <motion.li
            animate={{ ...cursor }}
            className="absolute z-0 h-8 rounded-full bg-primary"
          />
        </ul>

        {/* Botón Contactar */}
        <Link
          href="/cita"
          className="px-10 py-4 rounded-full text-white font-semibold bg-primary hover:bg-primary/80 transition shadow-md hidden md:block"
        >
          Pedir cita
        </Link>
      </motion.nav>

      {/* MOBILE TOP BAR */}
      <div className="md:hidden fixed top-0 left-0 w-full z-50 bg-white flex justify-between items-center px-10 py-4">
        <Link href="/" className="flex items-center gap-2">
          <Image
            src="/favicon.svg"
            alt="Logo"
            width={40}
            height={40}
            className="object-contain"
          />
          <div>
            <span className="text-accent text-2xl font-bold">ergo</span>
            <span className="text-gray-800 text-2xl font-bold pl-1">dent</span>
          </div>
        </Link>

        <Link
          href="/cita"
          className="px-4 py-2 text-sm rounded-full text-white font-semibold bg-primary hover:bg-primary/80 transition shadow-md"
        >
          Pedir cita
        </Link>
      </div>

      {/* MOBILE BOTTOM NAV */}
      <nav className="lg:hidden fixed bottom-0 left-0 w-full z-50 bg-white border-t border-gray-200 flex justify-around py-6">
        {mobileItems.map((item) => (
          <Link
            key={item.id}
            href={item.href}
            className="flex flex-col items-center gap-1 text-gray-600"
          >
            <motion.div
              animate={{
                scale: current === item.id ? 1.2 : 1,
                color: current === item.id ? "#004353" : "#bdbdbd",
              }}
            >
              {item.icon}
            </motion.div>
            <span
              className={`text-xs ${
                current === item.id ? "text-primary" : "text-gray-500"
              }`}
            >
              {item.label}
            </span>
          </Link>
        ))}
      </nav>
    </>
  );
}

/* COMPONENTE PARA TABS DESKTOP */
function DesktopTab({
  label,
  href,
  onHover,
  active,
}: {
  label: string;
  href: string;
  onHover: (cursor: any) => void;
  active: boolean;
}) {
  const ref = useRef<HTMLLIElement>(null);

  return (
    <li
      ref={ref}
      onMouseEnter={() => {
        if (!ref.current) return;
        const { width } = ref.current.getBoundingClientRect();
        onHover({
          left: ref.current.offsetLeft,
          width,
          opacity: 1,
        });
      }}
      className={`
        relative z-10 rounded-2xl cursor-pointer px-4 py-1 text-md font-medium hidden lg:block
        transition delay-75 ${
          active ? "text-white bg-primary" : "text-primary hover:text-white"
        }
      `}
    >
      <Link href={href} className="block w-full h-full">
        {label}
      </Link>
    </li>
  );
}
