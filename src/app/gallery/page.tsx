"use client";

import { useState } from "react";
import CallToAction from "@/components/sections/CallToAction";

const gallerySections = [
  {
    type: "single",
    images: [
      {
        src: "/gallery/gallery-001.jpeg",
        alt: "Coastal cliffs and ocean view",
        className: "rounded-box aspect-5/4 min-h-121.75 object-cover cursor-pointer",
      },
    ],
  },
  {
    type: "grid2x2",
    images: [
      {
        src: "/gallery/gallery-010.jpeg",
        alt: "Silhouettes on beach",
         className: "",
      },
      {
        src: "/gallery/gallery-003.jpeg",
        alt: "Snowy mountain peaks",
         className: "",
      },
      {
        src: "/gallery/gallery-004.jpeg",
        alt: "Rolling green hills",
         className: "",
      },
      {
        src: "/gallery/gallery-005.jpeg",
        alt: "Sunset landscape",
         className: "",
      },
    ],
  },
  {
    type: "grid2x2",
    images: [
      {
        src: "/gallery/gallery-006.jpeg",
        alt: "Silhouettes on beach",
        className: "",
      },
      {
        src: "/gallery/gallery-007.jpeg",
        alt: "Snowy mountain peaks",
        className: "",
      },
      {
        src: "/gallery/gallery-008.jpeg",
        alt: "Rolling green hills",
        className: "",
      },
      {
        src: "/gallery/gallery-009.jpeg",
        alt: "Sunset landscape",
        className: "",
      },
    ],
  },
  {
    type: "single",
    images: [
      {
        src: "/gallery/gallery-002.jpeg",
        alt: "Sunset landscape",
        className: "h-[500px] w-full  object-cover cursor-pointer",
      },
    ],
  },
];

const GallleryPage = () => {
  const [selectedImage, setSelectedImage] = useState(null);

  return (
    <div className="bg-base-100 mt-10 py-8 sm:py-16 lg:py-18">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">

        {/* Header */}
        <div className="flex items-center justify-center flex-col mb-12 space-y-1 text-center sm:mb-16 lg:mb-24">
          <h1 className="text-7xl  font-bold">Galería</h1>
          <p className="text-gray-500 text-sm max-w-md text-center">
            Hecha un vistazo a momentos en nuestra clínica
          </p>
        </div>

        {/* GRID */}
        <div className="grid gap-6 md:grid-cols-2">
          {gallerySections.map((section, index) => (
            <div key={index}>
              {section.type === "single" && (
                <img
                  src={section.images[0].src}
                  alt={section.images[0].alt}
                  className={section.images[0].className}
                  onClick={() => setSelectedImage(section.images[0])}
                />
              )}

              {section.type === "grid2x2" && (
                <div className="grid grid-cols-2 gap-6">
                  {section.images.map((img, i) => (
                    <img
                      key={i}
                      src={img.src}
                      alt={img.alt}
                      className="rounded-box aspect-5/4 min-h-57.75 object-cover cursor-pointer"
                      onClick={() => setSelectedImage(img)}
                    />
                  ))}
                </div>
              )}
            </div>
          ))}
        </div>
      </div>

      <CallToAction />

      {/* MODAL */}
     {selectedImage && (
  <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-md p-4">
    <div className="relative max-w-4xl w-auto">
      
      {/* Botón cerrar */}
      <button
        onClick={() => setSelectedImage(null)}
        className="btn btn-circle absolute -top-4 -right-4 bg-base-100"
      >
        ✕
      </button>

      {/* Imagen ampliada */}
      <img
        src={selectedImage.src}
        alt={selectedImage.alt}
        className="max-h-[90vh] max-w-[90vw] object-contain rounded-xl shadow-xl"
      />
    </div>

    {/* Cerrar al click fuera */}
    <div
      className="absolute inset-0"
      onClick={() => setSelectedImage(null)}
    ></div>
  </div>
)}

    </div>
  );
};

export default GallleryPage;