"use client";
import React from "react";

export default function GalleryCarrousel() {
  const cardData = [
    { image: "https://images.pexels.com/photos/287237/pexels-photo-287237.jpeg" },
    { image: "https://images.pexels.com/photos/3663999/pexels-photo-3663999.jpeg" },
    { image: "https://images.pexels.com/photos/3845729/pexels-photo-3845729.jpeg" },
    { image: "https://images.pexels.com/photos/305564/pexels-photo-305564.jpeg" },
    { image: "https://images.pexels.com/photos/3845759/pexels-photo-3845759.jpeg" },
  ];

  return (
    <>
      <style>{`
        .marquee-inner {
          animation: marqueeScroll 18s linear infinite;
          will-change: transform;
        }

        @keyframes marqueeScroll {
          0% {
            transform: translateX(0%);
          }
          100% {
            transform: translateX(-50%);
          }
        }
      `}</style>

      <div className="overflow-hidden w-full relative max-w-6xl mx-auto pt-20">
        <div className="absolute left-0 top-0 h-full w-20 z-10 pointer-events-none bg-gradient-to-r from-white to-transparent" />

        <div className="marquee-inner flex w-fit">
          <div className="flex">
            {[...cardData, ...cardData].map((card, index) => (
              <div
                key={index}
                className="w-56 mx-4 h-[10rem] relative group transition-all duration-300"
              >
                <img
                  src={card.image}
                  alt="card"
                  className="w-full h-full object-cover"
                />
              </div>
            ))}
          </div>
        </div>

        <div className="absolute right-0 top-0 h-full w-20 md:w-40 z-10 pointer-events-none bg-gradient-to-l from-white to-transparent" />
      </div>
    </>
  );
}