"use client";
import { FaImages } from "react-icons/fa"; 
import { MdMedicalServices } from "react-icons/md";
import { AiFillInfoCircle, AiFillHome } from "react-icons/ai";
import { motion } from "framer-motion";
import { useState, useRef } from "react";
import Link from "next/link";
import Image from "next/image";
export default function Navbar() {
  const [active, setActive] = useState("home");
  const [cursor, setCursor] = useState({ left: 0, width: 0, opacity: 0 });

  const navItems = [
    { id: "home", label: "Inicio" ,href: "/"},
    
    { id: "servicios", label: "Servicios",href: "/service" },
    { id: "galería", label: "Galería" ,href: "/gallery"},
    { id: "nosotros", label: "Nosotros",href: "/about" },
  ];

  const mobileItems = [
    { id: "home", label: "Inicio",href: "/", icon: <AiFillHome size={22} /> },
    { id: "servicios", label: "Servicios",href: "/service", icon: <MdMedicalServices size={22} /> },
    { id: "galería", label: "Galería",href: "/gallery", icon: <FaImages  size={22} /> },
    { id: "nosotros", label: "Nosotros",href: "/about", icon: <AiFillInfoCircle size={22} /> },
  ];

  return (
    <>
      {/* DESKTOP NAVBAR */}
      <motion.nav
        className="
          flex 
          w-full px-8 py-4  z-50
           bg-white 
          items-center justify-between 
        "
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.2 }}
      >
        {/* Logo */}
       <Image
  src="/logo.jpg"
  alt="Logo"
  width={60}
  height={60}
  className=" object-cover"
/>

        {/* NAV CENTRADO CON SLIDE EFFECT */}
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
              active={active === item.id}
              onClick={() => setActive(item.id)}
            />
          ))}

          {/* Cursor animado */}
          <motion.li
            animate={{ ...cursor }}
            className="absolute z-0 h-8 rounded-full bg-primary"
          />
        </ul>

        {/* Botón Agendar */}
        <Link
          href="/contact"
          className="
            px-10 py-2 rounded-md text-white font-semibold
            bg-primary hover:bg-primary/80 transition shadow-md
          "
        >
          Agendar
        </Link>
      </motion.nav>

      {/* MOBILE TOP BAR */}
      <div
        className="
          md:hidden fixed top-0 left-0 w-full z-50
          bg-white 
          flex justify-between items-center px-10 py-3
        "
      >
        <img
          src="/logo.jpg"
          alt="Logo"
          className="w-12 h-12  object-cover"
        />

        <Link
          href="/contact"
          className="
            px-5 py-2 rounded-md text-white font-semibold
            bg-primary hover:bg-primary/80 transition shadow-md
          "
        >
          Agendar
        </Link>
      </div>

      {/* MOBILE BOTTOM NAV */}
      <nav
        className="
          md:hidden fixed bottom-0 left-0 w-full z-50
          bg-white  border-t border-gray-200
          flex justify-around py-3
        "
      >
        {mobileItems.map((item) => (
         <Link
         key={item.id}
  href={item.href}
  onClick={() => setActive(item.id)}
  className="flex flex-col items-center gap-1 text-gray-600"
          >
            <motion.div
              animate={{
                scale: active === item.id ? 1.2 : 1,
              color: active === item.id ? "#004353" : "#bdbdbd",
              }}
            >
              {item.icon}
            </motion.div>
            <span
              className={`text-xs ${
                active === item.id ? "text-primary" : "text-gray-500"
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
  onClick,
}: {
  label: string;
  href: string;
  onHover: (cursor: any) => void;
  active: boolean;
  onClick: () => void;
}) {
  const ref = useRef(null);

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
        relative z-10 rounded-2xl cursor-pointer px-4 py-1 text-md font-medium
        transition delay-75 ${active ? "text-white bg-primary " : "text-primary hover:text-white"}
      `}
    >
      <Link
        href={href}
        onClick={onClick}
        className="block w-full h-full"
      >
        {label}
      </Link>
    </li>
  );
}