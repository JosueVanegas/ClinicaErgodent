
import { AiFillStar } from "react-icons/ai"; 
import Link from "next/link";
import { FcGoogle } from "react-icons/fc"; 

export default function TestimonialsSection ()  {
    const cardsData = [
        {
            image: 'https://lh3.googleusercontent.com/a/ACg8ocJPTJm0RlcjB52ECFtj9d3PdMjh11q1uygi8URTnbIrzdUUKQ=w36-h36-p-rp-mo-ba4-br100',
            name: 'Aitor',
            comment: "lo recomiendo 100% y espero que sigan muchos años más con este negocio familiar que tan bien trato tiene.",
            date: 'Nov 20, 2025'
        },
        {
            image: 'https://lh3.googleusercontent.com/a-/ALV-UjV5iPN9fgYAyEFdCVI6Y1WS10Zvh9dN_CiS6lXFVUHJ8mO0TEFn=w72-h72-p-rp-mo-ba3-br100',
            name: 'Masterix',
            comment: "Buena atencion recibida en una urgencia medica, muy amables y buenos precios!, se preocupan por el paciente lo cual es de agradecer, muy recomendable",
            date: 'Jul 10, 2025'
        },
        {
            image: 'https://lh3.googleusercontent.com/a/ACg8ocJw6bUf_gXiYxN91urZ4qBEyWUvvSApv5TzDlVeQVn_lDF5WQ=w36-h36-p-rp-mo-br100',
            name: 'Andrea Martín',
            comment: "Llevo siendo paciente de esta Clinica toda la vida, al igual que mis padres. Tanto Juan, Miriam como Iñaki son muy buenos profesionales, atentos y siempre tienen un trato estupendo con nosotros, tanto personal como profesional. Lo recomendamos al 100%",
            date: 'Dic 2, 2025'
        },
        {
            image: 'https://lh3.googleusercontent.com/a-/ALV-UjV80rS1X-FfxEwGF4BNVmrAPxnYAh8DiTbU9xKOLkXpOUbVoMgb=w36-h36-p-rp-mo-br100',
            name: 'Don douglas',
            comment: "Toda mi familia se atiende aquí. Mi experiencia personal es un tratamiento adecuado con buenos consejos y ninguna intención de cobrar nada que no fuera necesario. Siempre muy amables y muy satisfecho con el trabajo realizado.",
            date: 'May 10, 2025'
        },
        {
            image: 'https://lh3.googleusercontent.com/a-/ALV-UjXp3ISm4ngRpF8AYKE5RG3G-sJEBjF795Ce6jBsCVM1EQVBEP7g=w36-h36-p-rp-mo-ba2-br100',
            name: 'Maria jose Saenz',
            comment: "Es la clínica dental donde va mi familia desde siempre, muchos años de experiencia, amabilidad y confianza. Los dentistas son un matrimonio encantador. ",
            date: 'Ene 5, 2024'
        },
        {
            image: 'https://lh3.googleusercontent.com/a-/ALV-UjV39h1o3k4V-gZSSPAeHr2erZxbq4NmHFQX_1vqm8_PCjIAto-Mqg=w36-h36-p-rp-mo-ba4-br100',
            name: 'Patricia O.S',
            comment: "Muy buen trato, súper profesionales, mi familia y yo llevamos toda la vida con ellos (Miriam y Juan) y la verdad que estamos encantados.No podríamos haber elegido mejor clínica dental. Nuestra experiencia es muy positiva en todos los aspectos, tanto profesional como personal.",
            date: 'Oct 19, 2024'
        }
    ];

    // Dividir testimonios en dos filas
    const mid = Math.ceil(cardsData.length / 2);
    const firstRow = cardsData.slice(0, mid);
    const secondRow = cardsData.slice(mid);

    const CreateCard = ({ card }) => (
        <div className="p-4 rounded-lg mx-4 shadow hover:shadow-lg transition-all duration-200 w-72 shrink-0">
            <div className="flex gap-2">
                <img className="size-11 rounded-full" src={card.image} alt="User Image" />
                <div className="flex flex-col">
                    <div className="flex items-center gap-1">
                        <p>{card.name}</p>
                        <svg className="mt-0.5" width="12" height="12" viewBox="0 0 12 12" fill="none" xmlns="http://www.w3.org/2000/svg">
                            <path fillRule="evenodd" clipRule="evenodd" d="M4.555.72a4 4 0 0 1-.297.24c-.179.12-.38.202-.59.244a4 4 0 0 1-.38.041c-.48.039-.721.058-.922.129a1.63 1.63 0 0 0-.992.992c-.071.2-.09.441-.129.922a4 4 0 0 1-.041.38 1.6 1.6 0 0 1-.245.59 3 3 0 0 1-.239.297c-.313.368-.47.551-.56.743-.213.444-.213.96 0 1.404.09.192.247.375.56.743.125.146.187.219.24.297.12.179.202.38.244.59.018.093.026.189.041.38.039.48.058.721.129.922.163.464.528.829.992.992.2.071.441.09.922.129.191.015.287.023.38.041.21.042.411.125.59.245.078.052.151.114.297.239.368.313.551.47.743.56.444.213.96.213 1.404 0 .192-.09.375-.247.743-.56.146-.125.219-.187.297-.24.179-.12.38-.202.59-.244a4 4 0 0 1 .38-.041c.48-.039.721-.058.922-.129.464-.163.829-.528.992-.992.071-.2.09-.441.129-.922a4 4 0 0 1 .041-.38c.042-.21.125-.411.245-.59.052-.078.114-.151.239-.297.313-.368.47-.551.56-.743.213-.444.213-.96 0-1.404-.09-.192-.247-.375-.56-.743a4 4 0 0 1-.24-.297 1.6 1.6 0 0 1-.244-.59 3 3 0 0 1-.041-.38c-.039-.48-.058-.721-.129-.922a1.63 1.63 0 0 0-.992-.992c-.2-.071-.441-.09-.922-.129a4 4 0 0 1-.38-.041 1.6 1.6 0 0 1-.59-.245A3 3 0 0 1 7.445.72C7.077.407 6.894.25 6.702.16a1.63 1.63 0 0 0-1.404 0c-.192.09-.375.247-.743.56m4.07 3.998a.488.488 0 0 0-.691-.69l-2.91 2.91-.958-.957a.488.488 0 0 0-.69.69l1.302 1.302c.19.191.5.191.69 0z" fill="#2196F3" />
                        </svg>
                    </div>
                    <div className="flex">
                        {Array.from({ length: 5 }).map((_, index) => (
                            <AiFillStar key={index} className="text-yellow-400 size-4" />
                        ))}
                    </div>
                </div>
            </div>
            <p className="text-sm py-4 text-gray-800">{card.comment}</p>
            <div className="flex items-center justify-between text-slate-500 text-xs">
                <div className="flex items-center gap-1">
                    <span>Reseña de google maps</span>
                    <FcGoogle />
                </div>
                <p>{card.date}</p>
            </div>
        </div>
    );

    return (
        <>
            <style>{`
                @keyframes marqueeScroll {
                    0% { transform: translateX(0%); }
                    100% { transform: translateX(-50%); }
                }
                .marquee-inner {
                    animation: marqueeScroll 25s linear infinite;
                }
                .marquee-reverse {
                    animation-direction: reverse;
                }
            `}</style>
            <section className="flex flex-col items-start px-8 pt-20 text-sm max-w-7xl mx-auto">
              
                <p className="flex items-center justify-center gap-4 text-primary text-sm font-medium uppercase">  <FcGoogle className="text-2xl" /> lo que dicen nuestros pacientes</p>
                <h1 className="flex text-6xl font-bold text-black mt-4">   Reseñas</h1>
                <p className="text-slate-500 text-sm mt-4 max-w-2xl">
                    Siempre buscamos maneras de mejorar. Si has tenido una experiencia positiva, nos encantaría que dejaras tu reseña.
                </p>
                <div className="flex items-start w-full">
                    <Link href="https://g.page/r/CbyIROmlreyPEBM/review" className="bg-primary px-10 py-2 text-white rounded-full text-sm my-10">Dejar reseña</Link>
                </div>

                {/* Primera fila */}
                <div className="marquee-row w-full mx-auto max-w-5xl overflow-hidden relative">
                    <div className="absolute left-0 top-0 h-full w-20 z-10 pointer-events-none bg-gradient-to-r from-white to-transparent"></div>
                    <div className="marquee-inner flex transform-gpu min-w-[200%] pt-10 pb-5">
                        {[...firstRow, ...firstRow].map((card, index) => (
                            <CreateCard key={index} card={card} />
                        ))}
                    </div>
                    <div className="absolute right-0 top-0 h-full w-20 md:w-40 z-10 pointer-events-none bg-gradient-to-l from-white to-transparent"></div>
                </div>

                {/* Segunda fila */}
                <div className="marquee-row w-full mx-auto max-w-5xl overflow-hidden relative">
                    <div className="absolute left-0 top-0 h-full w-20 z-10 pointer-events-none bg-gradient-to-r from-white to-transparent"></div>
                    <div className="marquee-inner marquee-reverse flex transform-gpu min-w-[200%] pt-10 pb-5">
                        {[...secondRow, ...secondRow].map((card, index) => (
                            <CreateCard key={index} card={card} />
                        ))}
                    </div>
                    <div className="absolute right-0 top-0 h-full w-20 md:w-40 z-10 pointer-events-none bg-gradient-to-l from-white to-transparent"></div>
                </div>
            </section>
        </>
    );
}
