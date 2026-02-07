import { useState } from "react";


import front from "../assets/front.jpg.jpg";
import acRoom from "../assets/ac.jpg.jpeg";
import nonAcRoom from "../assets/nonac.png";
import restaurant from "../assets/restaurant.png";
import hero from "../assets/hero.png";
import hero1 from "../assets/hero1.png";

const images = [
  front,
  acRoom,
  nonAcRoom,
  restaurant,
  hero,
  hero1,
];

export default function Gallery() {
  const [selectedImg, setSelectedImg] = useState(null);

  return (
    <section
      id="gallery"
      className="py-24 px-4 bg-gradient-to-b from-white to-yellow-50"
    >
      {/* Heading */}
      <div className="text-center mb-16">
        <span className="inline-block bg-yellow-100 text-yellow-700 text-xs font-semibold px-4 py-1.5 rounded-full mb-4">
          Our Hotel
        </span>
        <h2 className="text-4xl font-extrabold text-gray-900">
          Photo <span className="text-yellow-500">Gallery</span>
        </h2>
        <p className="mt-4 text-gray-600 max-w-xl mx-auto">
          Take a look at our rooms, restaurant, and comfortable spaces.
        </p>
      </div>

      {/* Gallery Grid */}
      <div className="max-w-7xl mx-auto grid grid-cols-2 md:grid-cols-3 gap-6">
        {images.map((img, index) => (
          <div
            key={index}
            onClick={() => setSelectedImg(img)}
            className="group cursor-pointer overflow-hidden rounded-3xl shadow-lg bg-white"
          >
            {/* Aspect ratio wrapper */}
            <div className="relative w-full aspect-4/3 overflow-hidden">
              <img
                src={img}
                alt={`Hotel gallery ${index + 1}`}
                className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
              />
            </div>
          </div>
        ))}
      </div>

      {/* Lightbox Modal */}
      {selectedImg && (
        <div
          className="fixed inset-0 bg-black/80 backdrop-blur-sm flex items-center justify-center z-50"
          onClick={() => setSelectedImg(null)}
        >
          <img
            src={selectedImg}
            alt="Preview"
            className="max-w-[90%] max-h-[85%] rounded-2xl shadow-2xl"
          />
        </div>
      )}
    </section>
  );
}
