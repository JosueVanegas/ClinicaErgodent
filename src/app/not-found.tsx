import Link from "next/link";

export default function NotFound() {
    return (
        <div className="flex flex-col items-center justify-center text-sm max-md:px-4  h-screen">
            <h1 className="text-8xl md:text-9xl font-bold text-primary">404</h1>
            <div className="h-1 w-16 rounded bg-primary my-5 md:my-7"></div>
            <p className="text-2xl md:text-3xl font-bold text-gray-800">Página no encontrada</p>
            <p className="text-sm md:text-base mt-4 text-gray-500 max-w-md text-center">Lo sentimos la página que buscas no esta disponible.</p>
            <div className="flex items-center gap-4 mt-6">
                <Link href="/" className="bg-primary hover:bg-primary/60 px-7 py-2.5 text-white rounded-md active:scale-95 transition-all">
                    Volver a inicio
                </Link>
                <Link href="mailto:info@kioko.es" className="border border-gray-300 px-7 py-2.5 text-gray-800 rounded-md active:scale-95 transition-all">
                    Contactar soporte tecnico
                </Link>
            </div>
        </div>
    );
};