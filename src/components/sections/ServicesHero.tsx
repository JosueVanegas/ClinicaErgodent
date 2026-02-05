"use client"
import Link from "next/link";
import React from "react";

const ServicesHero = () => {
   

    const pricingData = [
        { 
            name: 'Estética dental  ',
            description: 'Ideal para quienes buscan mejorar la apariencia de su sonrisa.',
          
            features: [
              '  Carillas dentales de porcelana',
'Carillas de composite',
'Blanqueamiento dental',


            ]
        },
        {
            name: 'Ortodoncia',
            
            description: 'Para pacientes que desean alinear sus dientes y mejorar su mordida.',
            features: [
'Ortodoncia invisible (alineadores transparentes)',
'Ortodoncia lingual',
'Ortodoncia estética (brackets de zafiro o cerámicos)',

            ]
        },
        {
            name: 'Implantes dentales',
                 
            description: 'Solución para reemplazar dientes perdidos con prótesis fijas.',
            features: [
               'Implante dental unitario',
'Múltiples implantes dentales',
'Rehabilitación completa con implantes',
       
            ]
        },
          {
            name: 'Periodoncia',
                
            description: 'Tratamiento de enfermedades de las encías y tejidos de soporte dental.',
            features: [
               'Diagnóstico y estudio periodontal completo',
'Limpieza bucal profesional (profilaxis)',
'Tratamiento de gingivitis',
       
            ]
        },
         {
    name: 'Láser dental',
  
    description: 'Tecnología láser avanzada para realizar tratamientos mínimamente invasivos, reduciendo molestias y acelerando la recuperación.',
    features: [
        'Tratamientos periodontales con láser',
        'Eliminación de bacterias sin cirugía',
        'Desinfección de bolsas periodontales',
    ]
},{
    name: 'Prótesis dentales',
    description: 'Reemplazo de dientes perdidos mediante prótesis removibles o fijas para recuperar función y estética.',
    features: [
        'Prótesis removibles parciales',
        'Prótesis removibles completas',
        'Prótesis fijas sobre dientes',
        'Prótesis fijas sobre implantes',
    ]
}

        
    ];

    return (
        <>
            <style>
                {`
                    @import url("https://fonts.googleapis.com/css2?family=Poppins:ital,wght@0,100;0,200;0,300;0,400;0,500;0,600;0,700;0,800;0,900;1,100;1,200;1,300;1,400;1,500;1,600;1,700;1,800;1,900&display=swap");

                    *{
                        font-family: "Poppins", sans-serif;
                    }`
                }
            </style>
            <section className='flex items-center justify-center flex-col py-20 px-4'>
                <h1 className='font-bold text-5xl md:text-[52px] text-black text-center'>
       Lo que ofrecemos 
                </h1>
                <p className='text-base/7 text-slate-500 max-w-2xl text-center mt-4'>
                   Desde el primer contacto hasta el final del tratamiento, queremos que te sientas acompañado.
                </p>


                <div className='mt-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-7xl px-8'>
                    {pricingData.map((item, index) => (
                        <div key={index} className="flex flex-col h-full">
    <div className="flex-1">
        <h1 className='font-medium text-3xl mt-1'>{item.name}</h1>
        <p className='text-sm mt-2 text-zinc-500'>{item.description}</p>

        <div className='w-full mt-8 space-y-2.5 pb-4'>
            {item.features.map((feature, index) => (
                <p key={index} className='flex items-center gap-3 text-xs'>
                    <span className='size-2 rounded-full bg-primary flex items-center justify-center shrink-0'></span>
                    {feature}
                </p>
            ))}
        </div>
    </div>

   
</div>
                    ))}
                </div>
                 <Link
        href="/service"
        className=' px-4 py-3 w-32 text-center rounded-full cursor-pointer text-white text-sm mt-8 bg-primary'
    >
        ver todos
    </Link>
            </section>
        </>
    )
}

export default ServicesHero;
