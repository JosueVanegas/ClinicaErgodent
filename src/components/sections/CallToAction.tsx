import Link from "next/link";

export default function CallToAction() {
    return (
        <>
            <style>{`
                @import url('https://fonts.googleapis.com/css2?family=Poppins:ital,wght@0,100;0,200;0,300;0,400;0,500;0,600;0,700;0,800;0,900;1,100;1,200;1,300;1,400;1,500;1,600;1,700;1,800;1,900&display=swap');
            
                * {
                    font-family: 'Poppins', sans-serif;
                }
            `}</style>
            
            <div className="max-w-7xl my-10 px-8 py-16 md:w-full mx-2 md:mx-auto flex flex-col items-center justify-center text-center bg-linear-to-r from-[#003d3f] to-[#000e1f] rounded-2xl p-10 text-white">

                   
                
                <h1 className="text-4xl md:text-5xl md:leading-[60px] font-medium max-w-2xl mt-5">
                  Contáctanos
                  
                </h1>
                <p className="text-white text-sm mt-2 max-w-sm">Estamos aquí para ayudarte a lograr la sonrisa que siempre has deseado.</p>
                <Link href="/contact" className="px-12 py-2.5 mt-6 rounded-full text-sm   active:scale-95 transition-all bg-white  text-primary">
                    Contactar
                </Link>
            </div>
        </>
    );
};