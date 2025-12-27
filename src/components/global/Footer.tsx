import { AiFillInstagram } from "react-icons/ai";
import Link from "next/link";

const Footer = () => {
  const year = new Date(Date.now()).getFullYear().toString();

  return (
    <footer className="relative   md:pb-0 pb-32 pt-40">
           
      <div className="mx-auto w-full max-w-7xl p-4 py-6 lg:py-8">
        <div className="md:flex md:justify-between">
          <div className="mb-6 md:mb-0">
            <Link href="/" className="flex items-center">
              <span className="self-center text-lg tracking-[2px] font-semibold whitespace-nowrap ">
                Clinica familiar Ergodent
              </span>
            </Link>
             <div className="mt-12 text-start">
 
 
  
  
</div>
          </div>
          <div className="grid grid-cols-2 gap-8 sm:gap-6 sm:grid-cols-3">
            <div>
              <h2 className="mb-6 text-sm font-semibold  uppercase ">Menú</h2>
              <ul className="  font-medium">
                <li className="mb-4">
                  <Link href="/" className="hover:underline">
                    Inicio
                  </Link>
                </li>
                <li className="mb-4">
                  <Link href="/Process" className="hover:underline">
                Proceso
                  </Link>
                </li>
                   <li className="mb-4">
                  <Link href="/portfolio" className="hover:underline">
                    Portfolio
                  </Link>
                </li>
                <li className="mb-4">
                  <Link href="/contact" className="hover:underline">
                    Contactar
                  </Link>
                </li>
              </ul>
            </div>
            <div>
              <h2 className="mb-6 text-sm font-semibold  uppercase ">
                Siguenos
              </h2>
              <ul className="  font-medium">
                <li className="mb-4">
                  <Link
                    href="https://www.instagram.com/kioko.es/"
                    className="hover:underline "
                  >
                    Instagram
                  </Link>
                </li>
              </ul>
            </div>
            <div>
              <h2 className="mb-6 text-sm font-semibold  uppercase ">Legal</h2>
              <ul className="  font-medium">
                <li >
                  <Link href="/legal/privacy" className="hover:underline">
                    Politica de privacidad
                  </Link>
                </li>
                 <li>
                  <Link href="/legal/serviceconditions" className="hover:underline">
                     Condiciones de servicio
                  </Link>
                </li>
                <li>
                  <Link href="/legal/cookies" className="hover:underline">
                    Politica de Cookies
                  </Link>
                </li>
                <li>
                  <Link href="/legal/terms" className="hover:underline">
                    Aviso legal
                  </Link>
                </li>
                 
              
              </ul>
            </div>
          </div>
        </div>
        <hr className="my-6  sm:mx-auto border-gray-700 lg:my-8" />
        <div className="sm:flex sm:items-center sm:justify-between">
          <span className="text-sm  sm:text-center ">
            ©{year}{" "}
            <Link href="/" className="hover:underline">
              clinicaergodent.com 
            </Link>
            | Todos los derechos reservados.
          </span>
          <div className="flex mt-4 sm:justify-center sm:mt-0">
            <Link
              href="https://www.instagram.com/kioko.es/"
              className=" hover:text-primary"
            >
              <AiFillInstagram className="text-4xl" />
              <span className="sr-only">instagram</span>
            </Link>
          </div>
        </div>
      </div>
      <div className="text-center pt-5">
        <a className="text-[10px]" href="https://github.com/JosueVanegas">
          hecho con ❤️ <span className="text-accent">@kioko by JosueVanegas</span>
        </a>
      </div>
    </footer>
  );
};

export default Footer;