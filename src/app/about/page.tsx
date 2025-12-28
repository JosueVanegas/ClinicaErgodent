"use client "
import { GiLoveInjection } from "react-icons/gi"; 

import { AiFillStar } from "react-icons/ai"; 
import { HiIdentification } from "react-icons/hi"; 
import { GiDoctorFace } from "react-icons/gi"; 

import GalleryCarrousel from "@/components/sections/GalleryCarrousel";
   
export default function AboutPage() {
    return (
        <div className="h-screen">
            <style>{`
                @import url('https://fonts.googleapis.com/css2?family=Poppins:ital,wght@0,100;0,200;0,300;0,400;0,500;0,600;0,700;0,800;0,900;1,100;1,200;1,300;1,400;1,500;1,600;1,700;1,800;1,900&display=swap');
            
                * {
                    font-family: 'Poppins', sans-serif;
                }
            `}</style>
            <h1 className="text-3xl font-semibold text-center mx-auto">Sobre nosotros</h1>
            <p className="text-sm text-slate-500 text-center mt-2 max-w-md mx-auto">
                Te contamos un poco de nuestra trayectoria & experiencia adquirida en todos estos años
            </p>
            <div className="max-w-4xl mx-auto flex flex-col md:flex-row items-center justify-center gap-8 px-4 md:px-0 py-10">
                <img className="max-w-sm w-full rounded-xl h-auto"
                    src="https://images.pexels.com/photos/3663999/pexels-photo-3663999.jpeg"
                    alt="" />
                <div>
                    <h1 className="text-3xl font-semibold">¿ Quienes somos ?</h1>
                    <p className="text-sm text-slate-500 mt-2">
                        Ship Beautiful Frontends Without the Overhead — Customizable, Scalable and Developer-Friendly UI
                        Components.
                    </p>
            
                    <div className="flex flex-col gap-10 mt-6">
                        <div className="flex items-center gap-4">
                            <div className="size-9 p-2 bg-indigo-50 border border-indigo-200 rounded">
                               <HiIdentification />
                            </div>
                            <div>
                                <h3 className="text-base font-medium text-slate-600">Profecionales calificados</h3>
                                <p className="text-sm text-slate-500">Built with speed — minimal load times and optimized.</p>
                            </div>
                        </div>
                        <div className="flex items-center gap-4">
                            <div className="size-9 p-2 bg-indigo-50 border border-indigo-200 rounded">
                               <GiLoveInjection />
                            </div>
                            <div>
                                <h3 className="text-base font-medium text-slate-600">Cuidado</h3>
                                <p className="text-sm text-slate-500">Modern, pixel-perfect UI components ready for any project.</p>
                            </div>
                        </div>
                        <div className="flex items-center gap-4">
                            <div className="size-9 p-2 bg-indigo-50 border border-indigo-200 rounded">
                              <AiFillStar />
                            </div>
                            <div>
                                <h3 className="text-base font-medium text-slate-600">Servicio de calidad</h3>
                                <p className="text-sm text-slate-500">Simple setup with support for React, Next.js and Tailwind css.</p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
                 <GalleryCarrousel></GalleryCarrousel>
        </div>
    );
};